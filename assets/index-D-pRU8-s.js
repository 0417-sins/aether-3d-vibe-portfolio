var bx=Object.defineProperty;var yx=(a,e,t)=>e in a?bx(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var cr=(a,e,t)=>yx(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function Kv(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Sd={exports:{}},So={},Md={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lg;function Sx(){if(lg)return yt;lg=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),o=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function y(O,ae,Fe){this.props=O,this.context=ae,this.refs=E,this.updater=Fe||b}y.prototype.isReactComponent={},y.prototype.setState=function(O,ae){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ae,"setState")},y.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function x(){}x.prototype=y.prototype;function C(O,ae,Fe){this.props=O,this.context=ae,this.refs=E,this.updater=Fe||b}var L=C.prototype=new x;L.constructor=C,S(L,y.prototype),L.isPureReactComponent=!0;var M=Array.isArray,z=Object.prototype.hasOwnProperty,k={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function B(O,ae,Fe){var J,he={},Me=null,ge=null;if(ae!=null)for(J in ae.ref!==void 0&&(ge=ae.ref),ae.key!==void 0&&(Me=""+ae.key),ae)z.call(ae,J)&&!N.hasOwnProperty(J)&&(he[J]=ae[J]);var Pe=arguments.length-2;if(Pe===1)he.children=Fe;else if(1<Pe){for(var Ue=Array(Pe),Ke=0;Ke<Pe;Ke++)Ue[Ke]=arguments[Ke+2];he.children=Ue}if(O&&O.defaultProps)for(J in Pe=O.defaultProps,Pe)he[J]===void 0&&(he[J]=Pe[J]);return{$$typeof:a,type:O,key:Me,ref:ge,props:he,_owner:k.current}}function P(O,ae){return{$$typeof:a,type:O.type,key:ae,ref:O.ref,props:O.props,_owner:O._owner}}function A(O){return typeof O=="object"&&O!==null&&O.$$typeof===a}function U(O){var ae={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Fe){return ae[Fe]})}var $=/\/+/g;function Q(O,ae){return typeof O=="object"&&O!==null&&O.key!=null?U(""+O.key):ae.toString(36)}function te(O,ae,Fe,J,he){var Me=typeof O;(Me==="undefined"||Me==="boolean")&&(O=null);var ge=!1;if(O===null)ge=!0;else switch(Me){case"string":case"number":ge=!0;break;case"object":switch(O.$$typeof){case a:case e:ge=!0}}if(ge)return ge=O,he=he(ge),O=J===""?"."+Q(ge,0):J,M(he)?(Fe="",O!=null&&(Fe=O.replace($,"$&/")+"/"),te(he,ae,Fe,"",function(Ke){return Ke})):he!=null&&(A(he)&&(he=P(he,Fe+(!he.key||ge&&ge.key===he.key?"":(""+he.key).replace($,"$&/")+"/")+O)),ae.push(he)),1;if(ge=0,J=J===""?".":J+":",M(O))for(var Pe=0;Pe<O.length;Pe++){Me=O[Pe];var Ue=J+Q(Me,Pe);ge+=te(Me,ae,Fe,Ue,he)}else if(Ue=v(O),typeof Ue=="function")for(O=Ue.call(O),Pe=0;!(Me=O.next()).done;)Me=Me.value,Ue=J+Q(Me,Pe++),ge+=te(Me,ae,Fe,Ue,he);else if(Me==="object")throw ae=String(O),Error("Objects are not valid as a React child (found: "+(ae==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ae)+"). If you meant to render a collection of children, use an array instead.");return ge}function ce(O,ae,Fe){if(O==null)return O;var J=[],he=0;return te(O,J,"","",function(Me){return ae.call(Fe,Me,he++)}),J}function le(O){if(O._status===-1){var ae=O._result;ae=ae(),ae.then(function(Fe){(O._status===0||O._status===-1)&&(O._status=1,O._result=Fe)},function(Fe){(O._status===0||O._status===-1)&&(O._status=2,O._result=Fe)}),O._status===-1&&(O._status=0,O._result=ae)}if(O._status===1)return O._result.default;throw O._result}var oe={current:null},G={transition:null},pe={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:G,ReactCurrentOwner:k};function ue(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:ce,forEach:function(O,ae,Fe){ce(O,function(){ae.apply(this,arguments)},Fe)},count:function(O){var ae=0;return ce(O,function(){ae++}),ae},toArray:function(O){return ce(O,function(ae){return ae})||[]},only:function(O){if(!A(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},yt.Component=y,yt.Fragment=t,yt.Profiler=s,yt.PureComponent=C,yt.StrictMode=i,yt.Suspense=h,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pe,yt.act=ue,yt.cloneElement=function(O,ae,Fe){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var J=S({},O.props),he=O.key,Me=O.ref,ge=O._owner;if(ae!=null){if(ae.ref!==void 0&&(Me=ae.ref,ge=k.current),ae.key!==void 0&&(he=""+ae.key),O.type&&O.type.defaultProps)var Pe=O.type.defaultProps;for(Ue in ae)z.call(ae,Ue)&&!N.hasOwnProperty(Ue)&&(J[Ue]=ae[Ue]===void 0&&Pe!==void 0?Pe[Ue]:ae[Ue])}var Ue=arguments.length-2;if(Ue===1)J.children=Fe;else if(1<Ue){Pe=Array(Ue);for(var Ke=0;Ke<Ue;Ke++)Pe[Ke]=arguments[Ke+2];J.children=Pe}return{$$typeof:a,type:O.type,key:he,ref:Me,props:J,_owner:ge}},yt.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:o,_context:O},O.Consumer=O},yt.createElement=B,yt.createFactory=function(O){var ae=B.bind(null,O);return ae.type=O,ae},yt.createRef=function(){return{current:null}},yt.forwardRef=function(O){return{$$typeof:u,render:O}},yt.isValidElement=A,yt.lazy=function(O){return{$$typeof:m,_payload:{_status:-1,_result:O},_init:le}},yt.memo=function(O,ae){return{$$typeof:f,type:O,compare:ae===void 0?null:ae}},yt.startTransition=function(O){var ae=G.transition;G.transition={};try{O()}finally{G.transition=ae}},yt.unstable_act=ue,yt.useCallback=function(O,ae){return oe.current.useCallback(O,ae)},yt.useContext=function(O){return oe.current.useContext(O)},yt.useDebugValue=function(){},yt.useDeferredValue=function(O){return oe.current.useDeferredValue(O)},yt.useEffect=function(O,ae){return oe.current.useEffect(O,ae)},yt.useId=function(){return oe.current.useId()},yt.useImperativeHandle=function(O,ae,Fe){return oe.current.useImperativeHandle(O,ae,Fe)},yt.useInsertionEffect=function(O,ae){return oe.current.useInsertionEffect(O,ae)},yt.useLayoutEffect=function(O,ae){return oe.current.useLayoutEffect(O,ae)},yt.useMemo=function(O,ae){return oe.current.useMemo(O,ae)},yt.useReducer=function(O,ae,Fe){return oe.current.useReducer(O,ae,Fe)},yt.useRef=function(O){return oe.current.useRef(O)},yt.useState=function(O){return oe.current.useState(O)},yt.useSyncExternalStore=function(O,ae,Fe){return oe.current.useSyncExternalStore(O,ae,Fe)},yt.useTransition=function(){return oe.current.useTransition()},yt.version="18.3.1",yt}var cg;function cf(){return cg||(cg=1,Md.exports=Sx()),Md.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ug;function Mx(){if(ug)return So;ug=1;var a=cf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var m,g={},v=null,b=null;f!==void 0&&(v=""+f),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(b=h.ref);for(m in h)i.call(h,m)&&!o.hasOwnProperty(m)&&(g[m]=h[m]);if(u&&u.defaultProps)for(m in h=u.defaultProps,h)g[m]===void 0&&(g[m]=h[m]);return{$$typeof:e,type:u,key:v,ref:b,props:g,_owner:s.current}}return So.Fragment=t,So.jsx=c,So.jsxs=c,So}var dg;function Ex(){return dg||(dg=1,Sd.exports=Mx()),Sd.exports}var R=Ex(),St=cf();const Tx=Kv(St);var Kl={},Ed={exports:{}},qn={},Td={exports:{}},wd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hg;function wx(){return hg||(hg=1,(function(a){function e(G,pe){var ue=G.length;G.push(pe);e:for(;0<ue;){var O=ue-1>>>1,ae=G[O];if(0<s(ae,pe))G[O]=pe,G[ue]=ae,ue=O;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var pe=G[0],ue=G.pop();if(ue!==pe){G[0]=ue;e:for(var O=0,ae=G.length,Fe=ae>>>1;O<Fe;){var J=2*(O+1)-1,he=G[J],Me=J+1,ge=G[Me];if(0>s(he,ue))Me<ae&&0>s(ge,he)?(G[O]=ge,G[Me]=ue,O=Me):(G[O]=he,G[J]=ue,O=J);else if(Me<ae&&0>s(ge,ue))G[O]=ge,G[Me]=ue,O=Me;else break e}}return pe}function s(G,pe){var ue=G.sortIndex-pe.sortIndex;return ue!==0?ue:G.id-pe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;a.unstable_now=function(){return o.now()}}else{var c=Date,u=c.now();a.unstable_now=function(){return c.now()-u}}var h=[],f=[],m=1,g=null,v=3,b=!1,S=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(G){for(var pe=t(f);pe!==null;){if(pe.callback===null)i(f);else if(pe.startTime<=G)i(f),pe.sortIndex=pe.expirationTime,e(h,pe);else break;pe=t(f)}}function M(G){if(E=!1,L(G),!S)if(t(h)!==null)S=!0,le(z);else{var pe=t(f);pe!==null&&oe(M,pe.startTime-G)}}function z(G,pe){S=!1,E&&(E=!1,x(B),B=-1),b=!0;var ue=v;try{for(L(pe),g=t(h);g!==null&&(!(g.expirationTime>pe)||G&&!U());){var O=g.callback;if(typeof O=="function"){g.callback=null,v=g.priorityLevel;var ae=O(g.expirationTime<=pe);pe=a.unstable_now(),typeof ae=="function"?g.callback=ae:g===t(h)&&i(h),L(pe)}else i(h);g=t(h)}if(g!==null)var Fe=!0;else{var J=t(f);J!==null&&oe(M,J.startTime-pe),Fe=!1}return Fe}finally{g=null,v=ue,b=!1}}var k=!1,N=null,B=-1,P=5,A=-1;function U(){return!(a.unstable_now()-A<P)}function $(){if(N!==null){var G=a.unstable_now();A=G;var pe=!0;try{pe=N(!0,G)}finally{pe?Q():(k=!1,N=null)}}else k=!1}var Q;if(typeof C=="function")Q=function(){C($)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,ce=te.port2;te.port1.onmessage=$,Q=function(){ce.postMessage(null)}}else Q=function(){y($,0)};function le(G){N=G,k||(k=!0,Q())}function oe(G,pe){B=y(function(){G(a.unstable_now())},pe)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(G){G.callback=null},a.unstable_continueExecution=function(){S||b||(S=!0,le(z))},a.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<G?Math.floor(1e3/G):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_getFirstCallbackNode=function(){return t(h)},a.unstable_next=function(G){switch(v){case 1:case 2:case 3:var pe=3;break;default:pe=v}var ue=v;v=pe;try{return G()}finally{v=ue}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(G,pe){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ue=v;v=G;try{return pe()}finally{v=ue}},a.unstable_scheduleCallback=function(G,pe,ue){var O=a.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?O+ue:O):ue=O,G){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=ue+ae,G={id:m++,callback:pe,priorityLevel:G,startTime:ue,expirationTime:ae,sortIndex:-1},ue>O?(G.sortIndex=ue,e(f,G),t(h)===null&&G===t(f)&&(E?(x(B),B=-1):E=!0,oe(M,ue-O))):(G.sortIndex=ae,e(h,G),S||b||(S=!0,le(z))),G},a.unstable_shouldYield=U,a.unstable_wrapCallback=function(G){var pe=v;return function(){var ue=v;v=pe;try{return G.apply(this,arguments)}finally{v=ue}}}})(wd)),wd}var fg;function Ax(){return fg||(fg=1,Td.exports=wx()),Td.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pg;function Rx(){if(pg)return qn;pg=1;var a=cf(),e=Ax();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function o(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(n){return h.call(g,n)?!0:h.call(m,n)?!1:f.test(n)?g[n]=!0:(m[n]=!0,!1)}function b(n,r,l,d){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function S(n,r,l,d){if(r===null||typeof r>"u"||b(n,r,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,d,p,_,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=_,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];y[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(x,C);y[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(x,C);y[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(x,C);y[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,r,l,d){var p=y.hasOwnProperty(r)?y[r]:null;(p!==null?p.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(S(r,l,p,d)&&(l=null),d||p===null?v(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):p.mustUseProperty?n[p.propertyName]=l===null?p.type===3?!1:"":l:(r=p.attributeName,d=p.attributeNamespace,l===null?n.removeAttribute(r):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,d?n.setAttributeNS(d,r,l):n.setAttribute(r,l))))}var M=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),k=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),U=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),te=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),G=Symbol.iterator;function pe(n){return n===null||typeof n!="object"?null:(n=G&&n[G]||n["@@iterator"],typeof n=="function"?n:null)}var ue=Object.assign,O;function ae(n){if(O===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);O=r&&r[1]||""}return`
`+O+n}var Fe=!1;function J(n,r){if(!n||Fe)return"";Fe=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(se){var d=se}Reflect.construct(n,[],r)}else{try{r.call()}catch(se){d=se}n.call(r.prototype)}else{try{throw Error()}catch(se){d=se}n()}}catch(se){if(se&&d&&typeof se.stack=="string"){for(var p=se.stack.split(`
`),_=d.stack.split(`
`),T=p.length-1,F=_.length-1;1<=T&&0<=F&&p[T]!==_[F];)F--;for(;1<=T&&0<=F;T--,F--)if(p[T]!==_[F]){if(T!==1||F!==1)do if(T--,F--,0>F||p[T]!==_[F]){var H=`
`+p[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=F);break}}}finally{Fe=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ae(n):""}function he(n){switch(n.tag){case 5:return ae(n.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case N:return"Fragment";case k:return"Portal";case P:return"Profiler";case B:return"StrictMode";case Q:return"Suspense";case te:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case U:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case $:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ce:return r=n.displayName||null,r!==null?r:Me(n.type)||"Memo";case le:r=n._payload,n=n._init;try{return Me(n(r))}catch{}}return null}function ge(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(r);case 8:return r===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Pe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ke(n){var r=Ue(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,_=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return p.call(this)},set:function(T){d=""+T,_.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(T){d=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Mt(n){n._valueTracker||(n._valueTracker=Ke(n))}function mt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),d="";return n&&(d=Ue(n)?n.checked?"true":"false":n.value),n=d,n!==l?(r.setValue(n),!0):!1}function At(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function q(n,r){var l=r.checked;return ue({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function Jt(n,r){var l=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;l=Pe(r.value!=null?r.value:l),n._wrapperState={initialChecked:d,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function tt(n,r){r=r.checked,r!=null&&L(n,"checked",r,!1)}function ht(n,r){tt(n,r);var l=Pe(r.value),d=r.type;if(l!=null)d==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Rt(n,r.type,l):r.hasOwnProperty("defaultValue")&&Rt(n,r.type,Pe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Je(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Rt(n,r,l){(r!=="number"||At(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ye=Array.isArray;function I(n,r,l,d){if(n=n.options,r){r={};for(var p=0;p<l.length;p++)r["$"+l[p]]=!0;for(l=0;l<n.length;l++)p=r.hasOwnProperty("$"+n[l].value),n[l].selected!==p&&(n[l].selected=p),p&&d&&(n[l].defaultSelected=!0)}else{for(l=""+Pe(l),r=null,p=0;p<n.length;p++){if(n[p].value===l){n[p].selected=!0,d&&(n[p].defaultSelected=!0);return}r!==null||n[p].disabled||(r=n[p])}r!==null&&(r.selected=!0)}}function w(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ue({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Y(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ye(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:Pe(l)}}function fe(n,r){var l=Pe(r.value),d=Pe(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),d!=null&&(n.defaultValue=""+d)}function _e(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ve(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?me(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,d,p){MSApp.execUnsafeLocalFunction(function(){return n(r,l,d,p)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function ft(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){ze.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ee[r]=Ee[n]})});function nt(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+r).trim():r+"px"}function it(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var d=l.indexOf("--")===0,p=nt(l,r[l],d);l==="float"&&(l="cssFloat"),d?n.setProperty(l,p):n[l]=p}}var Ge=ue({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,r){if(r){if(Ge[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function lt(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,de=null,ve=null;function Ie(n){if(n=ao(n)){if(typeof Le!="function")throw Error(t(280));var r=n.stateNode;r&&(r=cl(r),Le(n.stateNode,n.type,r))}}function ke(n){de?ve?ve.push(n):ve=[n]:de=n}function ct(){if(de){var n=de,r=ve;if(ve=de=null,Ie(n),r)for(n=0;n<r.length;n++)Ie(r[n])}}function Ot(n,r){return n(r)}function $t(){}var Et=!1;function Ln(n,r,l){if(Et)return n(r,l);Et=!0;try{return Ot(n,r,l)}finally{Et=!1,(de!==null||ve!==null)&&($t(),ct())}}function mn(n,r){var l=n.stateNode;if(l===null)return null;var d=cl(l);if(d===null)return null;l=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Si=!1;if(u)try{var Yn={};Object.defineProperty(Yn,"passive",{get:function(){Si=!0}}),window.addEventListener("test",Yn,Yn),window.removeEventListener("test",Yn,Yn)}catch{Si=!1}function Mi(n,r,l,d,p,_,T,F,H){var se=Array.prototype.slice.call(arguments,3);try{r.apply(l,se)}catch(Se){this.onError(Se)}}var Qn=!1,Ji=null,oi=!1,Ei=null,Tr={onError:function(n){Qn=!0,Ji=n}};function Gi(n,r,l,d,p,_,T,F,H){Qn=!1,Ji=null,Mi.apply(Tr,arguments)}function rs(n,r,l,d,p,_,T,F,H){if(Gi.apply(this,arguments),Qn){if(Qn){var se=Ji;Qn=!1,Ji=null}else throw Error(t(198));oi||(oi=!0,Ei=se)}}function $n(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function ss(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function as(n){if($n(n)!==n)throw Error(t(188))}function Ds(n){var r=n.alternate;if(!r){if(r=$n(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,d=r;;){var p=l.return;if(p===null)break;var _=p.alternate;if(_===null){if(d=p.return,d!==null){l=d;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===l)return as(p),n;if(_===d)return as(p),r;_=_.sibling}throw Error(t(188))}if(l.return!==d.return)l=p,d=_;else{for(var T=!1,F=p.child;F;){if(F===l){T=!0,l=p,d=_;break}if(F===d){T=!0,d=p,l=_;break}F=F.sibling}if(!T){for(F=_.child;F;){if(F===l){T=!0,l=_,d=p;break}if(F===d){T=!0,d=_,l=p;break}F=F.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function D(n){return n=Ds(n),n!==null?W(n):null}function W(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=W(n);if(r!==null)return r;n=n.sibling}return null}var ne=e.unstable_scheduleCallback,ie=e.unstable_cancelCallback,K=e.unstable_shouldYield,Re=e.unstable_requestPaint,re=e.unstable_now,xe=e.unstable_getCurrentPriorityLevel,be=e.unstable_ImmediatePriority,je=e.unstable_UserBlockingPriority,et=e.unstable_NormalPriority,Ae=e.unstable_LowPriority,rt=e.unstable_IdlePriority,_t=null,ut=null;function zt(n){if(ut&&typeof ut.onCommitFiberRoot=="function")try{ut.onCommitFiberRoot(_t,n,void 0,(n.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:gt,Ne=Math.log,Xt=Math.LN2;function gt(n){return n>>>=0,n===0?32:31-(Ne(n)/Xt|0)|0}var tn=64,Zn=4194304;function jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Jn(n,r){var l=n.pendingLanes;if(l===0)return 0;var d=0,p=n.suspendedLanes,_=n.pingedLanes,T=l&268435455;if(T!==0){var F=T&~p;F!==0?d=jt(F):(_&=T,_!==0&&(d=jt(_)))}else T=l&~p,T!==0?d=jt(T):_!==0&&(d=jt(_));if(d===0)return 0;if(r!==0&&r!==d&&(r&p)===0&&(p=d&-d,_=r&-r,p>=_||p===16&&(_&4194240)!==0))return r;if((d&4)!==0&&(d|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)l=31-Te(r),p=1<<l,d|=n[l],r&=~p;return d}function Dt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dn(n,r){for(var l=n.suspendedLanes,d=n.pingedLanes,p=n.expirationTimes,_=n.pendingLanes;0<_;){var T=31-Te(_),F=1<<T,H=p[T];H===-1?((F&l)===0||(F&d)!==0)&&(p[T]=Dt(F,r)):H<=r&&(n.expiredLanes|=F),_&=~F}}function er(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Nn(){var n=tn;return tn<<=1,(tn&4194240)===0&&(tn=64),n}function li(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function Hn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-Te(r),n[r]=l}function qo(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<l;){var p=31-Te(l),_=1<<p;r[p]=0,d[p]=-1,n[p]=-1,l&=~_}}function Wc(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var d=31-Te(l),p=1<<d;p&r|n[d]&r&&(n[d]|=r),l&=~p}}var It=0;function zf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Hf,Xc,Vf,Gf,jf,qc=!1,Ko=[],wr=null,Ar=null,Rr=null,ja=new Map,Wa=new Map,Cr=[],V0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wf(n,r){switch(n){case"focusin":case"focusout":wr=null;break;case"dragenter":case"dragleave":Ar=null;break;case"mouseover":case"mouseout":Rr=null;break;case"pointerover":case"pointerout":ja.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wa.delete(r.pointerId)}}function Xa(n,r,l,d,p,_){return n===null||n.nativeEvent!==_?(n={blockedOn:r,domEventName:l,eventSystemFlags:d,nativeEvent:_,targetContainers:[p]},r!==null&&(r=ao(r),r!==null&&Xc(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,p!==null&&r.indexOf(p)===-1&&r.push(p),n)}function G0(n,r,l,d,p){switch(r){case"focusin":return wr=Xa(wr,n,r,l,d,p),!0;case"dragenter":return Ar=Xa(Ar,n,r,l,d,p),!0;case"mouseover":return Rr=Xa(Rr,n,r,l,d,p),!0;case"pointerover":var _=p.pointerId;return ja.set(_,Xa(ja.get(_)||null,n,r,l,d,p)),!0;case"gotpointercapture":return _=p.pointerId,Wa.set(_,Xa(Wa.get(_)||null,n,r,l,d,p)),!0}return!1}function Xf(n){var r=os(n.target);if(r!==null){var l=$n(r);if(l!==null){if(r=l.tag,r===13){if(r=ss(l),r!==null){n.blockedOn=r,jf(n.priority,function(){Vf(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Yo(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Yc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var d=new l.constructor(l.type,l);Ct=d,l.target.dispatchEvent(d),Ct=null}else return r=ao(l),r!==null&&Xc(r),n.blockedOn=l,!1;r.shift()}return!0}function qf(n,r,l){Yo(n)&&l.delete(r)}function j0(){qc=!1,wr!==null&&Yo(wr)&&(wr=null),Ar!==null&&Yo(Ar)&&(Ar=null),Rr!==null&&Yo(Rr)&&(Rr=null),ja.forEach(qf),Wa.forEach(qf)}function qa(n,r){n.blockedOn===r&&(n.blockedOn=null,qc||(qc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,j0)))}function Ka(n){function r(p){return qa(p,n)}if(0<Ko.length){qa(Ko[0],n);for(var l=1;l<Ko.length;l++){var d=Ko[l];d.blockedOn===n&&(d.blockedOn=null)}}for(wr!==null&&qa(wr,n),Ar!==null&&qa(Ar,n),Rr!==null&&qa(Rr,n),ja.forEach(r),Wa.forEach(r),l=0;l<Cr.length;l++)d=Cr[l],d.blockedOn===n&&(d.blockedOn=null);for(;0<Cr.length&&(l=Cr[0],l.blockedOn===null);)Xf(l),l.blockedOn===null&&Cr.shift()}var Ns=M.ReactCurrentBatchConfig,Qo=!0;function W0(n,r,l,d){var p=It,_=Ns.transition;Ns.transition=null;try{It=1,Kc(n,r,l,d)}finally{It=p,Ns.transition=_}}function X0(n,r,l,d){var p=It,_=Ns.transition;Ns.transition=null;try{It=4,Kc(n,r,l,d)}finally{It=p,Ns.transition=_}}function Kc(n,r,l,d){if(Qo){var p=Yc(n,r,l,d);if(p===null)hu(n,r,d,$o,l),Wf(n,d);else if(G0(p,n,r,l,d))d.stopPropagation();else if(Wf(n,d),r&4&&-1<V0.indexOf(n)){for(;p!==null;){var _=ao(p);if(_!==null&&Hf(_),_=Yc(n,r,l,d),_===null&&hu(n,r,d,$o,l),_===p)break;p=_}p!==null&&d.stopPropagation()}else hu(n,r,d,null,l)}}var $o=null;function Yc(n,r,l,d){if($o=null,n=X(d),n=os(n),n!==null)if(r=$n(n),r===null)n=null;else if(l=r.tag,l===13){if(n=ss(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return $o=n,null}function Kf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xe()){case be:return 1;case je:return 4;case et:case Ae:return 16;case rt:return 536870912;default:return 16}default:return 16}}var Pr=null,Qc=null,Zo=null;function Yf(){if(Zo)return Zo;var n,r=Qc,l=r.length,d,p="value"in Pr?Pr.value:Pr.textContent,_=p.length;for(n=0;n<l&&r[n]===p[n];n++);var T=l-n;for(d=1;d<=T&&r[l-d]===p[_-d];d++);return Zo=p.slice(n,1<d?1-d:void 0)}function Jo(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function el(){return!0}function Qf(){return!1}function ei(n){function r(l,d,p,_,T){this._reactName=l,this._targetInst=p,this.type=d,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(l=n[F],this[F]=l?l(_):_[F]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?el:Qf,this.isPropagationStopped=Qf,this}return ue(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=el)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=el)},persist:function(){},isPersistent:el}),r}var Is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$c=ei(Is),Ya=ue({},Is,{view:0,detail:0}),q0=ei(Ya),Zc,Jc,Qa,tl=ue({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qa&&(Qa&&n.type==="mousemove"?(Zc=n.screenX-Qa.screenX,Jc=n.screenY-Qa.screenY):Jc=Zc=0,Qa=n),Zc)},movementY:function(n){return"movementY"in n?n.movementY:Jc}}),$f=ei(tl),K0=ue({},tl,{dataTransfer:0}),Y0=ei(K0),Q0=ue({},Ya,{relatedTarget:0}),eu=ei(Q0),$0=ue({},Is,{animationName:0,elapsedTime:0,pseudoElement:0}),Z0=ei($0),J0=ue({},Is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),e_=ei(J0),t_=ue({},Is,{data:0}),Zf=ei(t_),n_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},i_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},r_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s_(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=r_[n])?!!r[n]:!1}function tu(){return s_}var a_=ue({},Ya,{key:function(n){if(n.key){var r=n_[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Jo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?i_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tu,charCode:function(n){return n.type==="keypress"?Jo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Jo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),o_=ei(a_),l_=ue({},tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jf=ei(l_),c_=ue({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tu}),u_=ei(c_),d_=ue({},Is,{propertyName:0,elapsedTime:0,pseudoElement:0}),h_=ei(d_),f_=ue({},tl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),p_=ei(f_),m_=[9,13,27,32],nu=u&&"CompositionEvent"in window,$a=null;u&&"documentMode"in document&&($a=document.documentMode);var g_=u&&"TextEvent"in window&&!$a,ep=u&&(!nu||$a&&8<$a&&11>=$a),tp=" ",np=!1;function ip(n,r){switch(n){case"keyup":return m_.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Us=!1;function v_(n,r){switch(n){case"compositionend":return rp(r);case"keypress":return r.which!==32?null:(np=!0,tp);case"textInput":return n=r.data,n===tp&&np?null:n;default:return null}}function __(n,r){if(Us)return n==="compositionend"||!nu&&ip(n,r)?(n=Yf(),Zo=Qc=Pr=null,Us=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return ep&&r.locale!=="ko"?null:r.data;default:return null}}var x_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!x_[n.type]:r==="textarea"}function ap(n,r,l,d){ke(d),r=al(r,"onChange"),0<r.length&&(l=new $c("onChange","change",null,l,d),n.push({event:l,listeners:r}))}var Za=null,Ja=null;function b_(n){Ep(n,0)}function nl(n){var r=zs(n);if(mt(r))return n}function y_(n,r){if(n==="change")return r}var op=!1;if(u){var iu;if(u){var ru="oninput"in document;if(!ru){var lp=document.createElement("div");lp.setAttribute("oninput","return;"),ru=typeof lp.oninput=="function"}iu=ru}else iu=!1;op=iu&&(!document.documentMode||9<document.documentMode)}function cp(){Za&&(Za.detachEvent("onpropertychange",up),Ja=Za=null)}function up(n){if(n.propertyName==="value"&&nl(Ja)){var r=[];ap(r,Ja,n,X(n)),Ln(b_,r)}}function S_(n,r,l){n==="focusin"?(cp(),Za=r,Ja=l,Za.attachEvent("onpropertychange",up)):n==="focusout"&&cp()}function M_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return nl(Ja)}function E_(n,r){if(n==="click")return nl(r)}function T_(n,r){if(n==="input"||n==="change")return nl(r)}function w_(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Ti=typeof Object.is=="function"?Object.is:w_;function eo(n,r){if(Ti(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),d=Object.keys(r);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var p=l[d];if(!h.call(r,p)||!Ti(n[p],r[p]))return!1}return!0}function dp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function hp(n,r){var l=dp(n);n=0;for(var d;l;){if(l.nodeType===3){if(d=n+l.textContent.length,n<=r&&d>=r)return{node:l,offset:r-n};n=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=dp(l)}}function fp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?fp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function pp(){for(var n=window,r=At();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=At(n.document)}return r}function su(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function A_(n){var r=pp(),l=n.focusedElem,d=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&fp(l.ownerDocument.documentElement,l)){if(d!==null&&su(l)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var p=l.textContent.length,_=Math.min(d.start,p);d=d.end===void 0?_:Math.min(d.end,p),!n.extend&&_>d&&(p=d,d=_,_=p),p=hp(l,_);var T=hp(l,d);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(p.node,p.offset),n.removeAllRanges(),_>d?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var R_=u&&"documentMode"in document&&11>=document.documentMode,ks=null,au=null,to=null,ou=!1;function mp(n,r,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;ou||ks==null||ks!==At(d)||(d=ks,"selectionStart"in d&&su(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),to&&eo(to,d)||(to=d,d=al(au,"onSelect"),0<d.length&&(r=new $c("onSelect","select",null,r,l),n.push({event:r,listeners:d}),r.target=ks)))}function il(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Fs={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},lu={},gp={};u&&(gp=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function rl(n){if(lu[n])return lu[n];if(!Fs[n])return n;var r=Fs[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in gp)return lu[n]=r[l];return n}var vp=rl("animationend"),_p=rl("animationiteration"),xp=rl("animationstart"),bp=rl("transitionend"),yp=new Map,Sp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Lr(n,r){yp.set(n,r),o(r,[n])}for(var cu=0;cu<Sp.length;cu++){var uu=Sp[cu],C_=uu.toLowerCase(),P_=uu[0].toUpperCase()+uu.slice(1);Lr(C_,"on"+P_)}Lr(vp,"onAnimationEnd"),Lr(_p,"onAnimationIteration"),Lr(xp,"onAnimationStart"),Lr("dblclick","onDoubleClick"),Lr("focusin","onFocus"),Lr("focusout","onBlur"),Lr(bp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),o("onBeforeInput",["compositionend","keypress","textInput","paste"]),o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var no="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),L_=new Set("cancel close invalid load scroll toggle".split(" ").concat(no));function Mp(n,r,l){var d=n.type||"unknown-event";n.currentTarget=l,rs(d,r,void 0,n),n.currentTarget=null}function Ep(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var d=n[l],p=d.event;d=d.listeners;e:{var _=void 0;if(r)for(var T=d.length-1;0<=T;T--){var F=d[T],H=F.instance,se=F.currentTarget;if(F=F.listener,H!==_&&p.isPropagationStopped())break e;Mp(p,F,se),_=H}else for(T=0;T<d.length;T++){if(F=d[T],H=F.instance,se=F.currentTarget,F=F.listener,H!==_&&p.isPropagationStopped())break e;Mp(p,F,se),_=H}}}if(oi)throw n=Ei,oi=!1,Ei=null,n}function Vt(n,r){var l=r[_u];l===void 0&&(l=r[_u]=new Set);var d=n+"__bubble";l.has(d)||(Tp(r,n,2,!1),l.add(d))}function du(n,r,l){var d=0;r&&(d|=4),Tp(l,n,d,r)}var sl="_reactListening"+Math.random().toString(36).slice(2);function io(n){if(!n[sl]){n[sl]=!0,i.forEach(function(l){l!=="selectionchange"&&(L_.has(l)||du(l,!1,n),du(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[sl]||(r[sl]=!0,du("selectionchange",!1,r))}}function Tp(n,r,l,d){switch(Kf(r)){case 1:var p=W0;break;case 4:p=X0;break;default:p=Kc}l=p.bind(null,r,l,n),p=void 0,!Si||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(p=!0),d?p!==void 0?n.addEventListener(r,l,{capture:!0,passive:p}):n.addEventListener(r,l,!0):p!==void 0?n.addEventListener(r,l,{passive:p}):n.addEventListener(r,l,!1)}function hu(n,r,l,d,p){var _=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var T=d.tag;if(T===3||T===4){var F=d.stateNode.containerInfo;if(F===p||F.nodeType===8&&F.parentNode===p)break;if(T===4)for(T=d.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;T=T.return}for(;F!==null;){if(T=os(F),T===null)return;if(H=T.tag,H===5||H===6){d=_=T;continue e}F=F.parentNode}}d=d.return}Ln(function(){var se=_,Se=X(l),we=[];e:{var ye=yp.get(n);if(ye!==void 0){var He=$c,qe=n;switch(n){case"keypress":if(Jo(l)===0)break e;case"keydown":case"keyup":He=o_;break;case"focusin":qe="focus",He=eu;break;case"focusout":qe="blur",He=eu;break;case"beforeblur":case"afterblur":He=eu;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=$f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Y0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=u_;break;case vp:case _p:case xp:He=Z0;break;case bp:He=h_;break;case"scroll":He=q0;break;case"wheel":He=p_;break;case"copy":case"cut":case"paste":He=e_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Jf}var Qe=(r&4)!==0,en=!Qe&&n==="scroll",Z=Qe?ye!==null?ye+"Capture":null:ye;Qe=[];for(var j=se,ee;j!==null;){ee=j;var Ce=ee.stateNode;if(ee.tag===5&&Ce!==null&&(ee=Ce,Z!==null&&(Ce=mn(j,Z),Ce!=null&&Qe.push(ro(j,Ce,ee)))),en)break;j=j.return}0<Qe.length&&(ye=new He(ye,qe,null,l,Se),we.push({event:ye,listeners:Qe}))}}if((r&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&l!==Ct&&(qe=l.relatedTarget||l.fromElement)&&(os(qe)||qe[tr]))break e;if((He||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?(qe=l.relatedTarget||l.toElement,He=se,qe=qe?os(qe):null,qe!==null&&(en=$n(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=se),He!==qe)){if(Qe=$f,Ce="onMouseLeave",Z="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(Qe=Jf,Ce="onPointerLeave",Z="onPointerEnter",j="pointer"),en=He==null?ye:zs(He),ee=qe==null?ye:zs(qe),ye=new Qe(Ce,j+"leave",He,l,Se),ye.target=en,ye.relatedTarget=ee,Ce=null,os(Se)===se&&(Qe=new Qe(Z,j+"enter",qe,l,Se),Qe.target=ee,Qe.relatedTarget=en,Ce=Qe),en=Ce,He&&qe)t:{for(Qe=He,Z=qe,j=0,ee=Qe;ee;ee=Os(ee))j++;for(ee=0,Ce=Z;Ce;Ce=Os(Ce))ee++;for(;0<j-ee;)Qe=Os(Qe),j--;for(;0<ee-j;)Z=Os(Z),ee--;for(;j--;){if(Qe===Z||Z!==null&&Qe===Z.alternate)break t;Qe=Os(Qe),Z=Os(Z)}Qe=null}else Qe=null;He!==null&&wp(we,ye,He,Qe,!1),qe!==null&&en!==null&&wp(we,en,qe,Qe,!0)}}e:{if(ye=se?zs(se):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Ze=y_;else if(sp(ye))if(op)Ze=T_;else{Ze=M_;var st=S_}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ze=E_);if(Ze&&(Ze=Ze(n,se))){ap(we,Ze,l,Se);break e}st&&st(n,ye,se),n==="focusout"&&(st=ye._wrapperState)&&st.controlled&&ye.type==="number"&&Rt(ye,"number",ye.value)}switch(st=se?zs(se):window,n){case"focusin":(sp(st)||st.contentEditable==="true")&&(ks=st,au=se,to=null);break;case"focusout":to=au=ks=null;break;case"mousedown":ou=!0;break;case"contextmenu":case"mouseup":case"dragend":ou=!1,mp(we,l,Se);break;case"selectionchange":if(R_)break;case"keydown":case"keyup":mp(we,l,Se)}var at;if(nu)e:{switch(n){case"compositionstart":var dt="onCompositionStart";break e;case"compositionend":dt="onCompositionEnd";break e;case"compositionupdate":dt="onCompositionUpdate";break e}dt=void 0}else Us?ip(n,l)&&(dt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(dt="onCompositionStart");dt&&(ep&&l.locale!=="ko"&&(Us||dt!=="onCompositionStart"?dt==="onCompositionEnd"&&Us&&(at=Yf()):(Pr=Se,Qc="value"in Pr?Pr.value:Pr.textContent,Us=!0)),st=al(se,dt),0<st.length&&(dt=new Zf(dt,n,null,l,Se),we.push({event:dt,listeners:st}),at?dt.data=at:(at=rp(l),at!==null&&(dt.data=at)))),(at=g_?v_(n,l):__(n,l))&&(se=al(se,"onBeforeInput"),0<se.length&&(Se=new Zf("onBeforeInput","beforeinput",null,l,Se),we.push({event:Se,listeners:se}),Se.data=at))}Ep(we,r)})}function ro(n,r,l){return{instance:n,listener:r,currentTarget:l}}function al(n,r){for(var l=r+"Capture",d=[];n!==null;){var p=n,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=mn(n,l),_!=null&&d.unshift(ro(n,_,p)),_=mn(n,r),_!=null&&d.push(ro(n,_,p))),n=n.return}return d}function Os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function wp(n,r,l,d,p){for(var _=r._reactName,T=[];l!==null&&l!==d;){var F=l,H=F.alternate,se=F.stateNode;if(H!==null&&H===d)break;F.tag===5&&se!==null&&(F=se,p?(H=mn(l,_),H!=null&&T.unshift(ro(l,H,F))):p||(H=mn(l,_),H!=null&&T.push(ro(l,H,F)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var D_=/\r\n?/g,N_=/\u0000|\uFFFD/g;function Ap(n){return(typeof n=="string"?n:""+n).replace(D_,`
`).replace(N_,"")}function ol(n,r,l){if(r=Ap(r),Ap(n)!==r&&l)throw Error(t(425))}function ll(){}var fu=null,pu=null;function mu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var gu=typeof setTimeout=="function"?setTimeout:void 0,I_=typeof clearTimeout=="function"?clearTimeout:void 0,Rp=typeof Promise=="function"?Promise:void 0,U_=typeof queueMicrotask=="function"?queueMicrotask:typeof Rp<"u"?function(n){return Rp.resolve(null).then(n).catch(k_)}:gu;function k_(n){setTimeout(function(){throw n})}function vu(n,r){var l=r,d=0;do{var p=l.nextSibling;if(n.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(d===0){n.removeChild(p),Ka(r);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=p}while(l);Ka(r)}function Dr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Cp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Bs=Math.random().toString(36).slice(2),ji="__reactFiber$"+Bs,so="__reactProps$"+Bs,tr="__reactContainer$"+Bs,_u="__reactEvents$"+Bs,F_="__reactListeners$"+Bs,O_="__reactHandles$"+Bs;function os(n){var r=n[ji];if(r)return r;for(var l=n.parentNode;l;){if(r=l[tr]||l[ji]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Cp(n);n!==null;){if(l=n[ji])return l;n=Cp(n)}return r}n=l,l=n.parentNode}return null}function ao(n){return n=n[ji]||n[tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function zs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function cl(n){return n[so]||null}var xu=[],Hs=-1;function Nr(n){return{current:n}}function Gt(n){0>Hs||(n.current=xu[Hs],xu[Hs]=null,Hs--)}function Ht(n,r){Hs++,xu[Hs]=n.current,n.current=r}var Ir={},Mn=Nr(Ir),Vn=Nr(!1),ls=Ir;function Vs(n,r){var l=n.type.contextTypes;if(!l)return Ir;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in l)p[_]=r[_];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=p),p}function Gn(n){return n=n.childContextTypes,n!=null}function ul(){Gt(Vn),Gt(Mn)}function Pp(n,r,l){if(Mn.current!==Ir)throw Error(t(168));Ht(Mn,r),Ht(Vn,l)}function Lp(n,r,l){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var p in d)if(!(p in r))throw Error(t(108,ge(n)||"Unknown",p));return ue({},l,d)}function dl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ir,ls=Mn.current,Ht(Mn,n),Ht(Vn,Vn.current),!0}function Dp(n,r,l){var d=n.stateNode;if(!d)throw Error(t(169));l?(n=Lp(n,r,ls),d.__reactInternalMemoizedMergedChildContext=n,Gt(Vn),Gt(Mn),Ht(Mn,n)):Gt(Vn),Ht(Vn,l)}var nr=null,hl=!1,bu=!1;function Np(n){nr===null?nr=[n]:nr.push(n)}function B_(n){hl=!0,Np(n)}function Ur(){if(!bu&&nr!==null){bu=!0;var n=0,r=It;try{var l=nr;for(It=1;n<l.length;n++){var d=l[n];do d=d(!0);while(d!==null)}nr=null,hl=!1}catch(p){throw nr!==null&&(nr=nr.slice(n+1)),ne(be,Ur),p}finally{It=r,bu=!1}}return null}var Gs=[],js=0,fl=null,pl=0,ci=[],ui=0,cs=null,ir=1,rr="";function us(n,r){Gs[js++]=pl,Gs[js++]=fl,fl=n,pl=r}function Ip(n,r,l){ci[ui++]=ir,ci[ui++]=rr,ci[ui++]=cs,cs=n;var d=ir;n=rr;var p=32-Te(d)-1;d&=~(1<<p),l+=1;var _=32-Te(r)+p;if(30<_){var T=p-p%5;_=(d&(1<<T)-1).toString(32),d>>=T,p-=T,ir=1<<32-Te(r)+p|l<<p|d,rr=_+n}else ir=1<<_|l<<p|d,rr=n}function yu(n){n.return!==null&&(us(n,1),Ip(n,1,0))}function Su(n){for(;n===fl;)fl=Gs[--js],Gs[js]=null,pl=Gs[--js],Gs[js]=null;for(;n===cs;)cs=ci[--ui],ci[ui]=null,rr=ci[--ui],ci[ui]=null,ir=ci[--ui],ci[ui]=null}var ti=null,ni=null,Wt=!1,wi=null;function Up(n,r){var l=pi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function kp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ti=n,ni=Dr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ti=n,ni=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=cs!==null?{id:ir,overflow:rr}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=pi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ti=n,ni=null,!0):!1;default:return!1}}function Mu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Eu(n){if(Wt){var r=ni;if(r){var l=r;if(!kp(n,r)){if(Mu(n))throw Error(t(418));r=Dr(l.nextSibling);var d=ti;r&&kp(n,r)?Up(d,l):(n.flags=n.flags&-4097|2,Wt=!1,ti=n)}}else{if(Mu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,ti=n}}}function Fp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ti=n}function ml(n){if(n!==ti)return!1;if(!Wt)return Fp(n),Wt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!mu(n.type,n.memoizedProps)),r&&(r=ni)){if(Mu(n))throw Op(),Error(t(418));for(;r;)Up(n,r),r=Dr(r.nextSibling)}if(Fp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){ni=Dr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}ni=null}}else ni=ti?Dr(n.stateNode.nextSibling):null;return!0}function Op(){for(var n=ni;n;)n=Dr(n.nextSibling)}function Ws(){ni=ti=null,Wt=!1}function Tu(n){wi===null?wi=[n]:wi.push(n)}var z_=M.ReactCurrentBatchConfig;function oo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,n));var p=d,_=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===_?r.ref:(r=function(T){var F=p.refs;T===null?delete F[_]:F[_]=T},r._stringRef=_,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function gl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Bp(n){var r=n._init;return r(n._payload)}function zp(n){function r(Z,j){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[j],Z.flags|=16):ee.push(j)}}function l(Z,j){if(!n)return null;for(;j!==null;)r(Z,j),j=j.sibling;return null}function d(Z,j){for(Z=new Map;j!==null;)j.key!==null?Z.set(j.key,j):Z.set(j.index,j),j=j.sibling;return Z}function p(Z,j){return Z=Gr(Z,j),Z.index=0,Z.sibling=null,Z}function _(Z,j,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<j?(Z.flags|=2,j):ee):(Z.flags|=2,j)):(Z.flags|=1048576,j)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function F(Z,j,ee,Ce){return j===null||j.tag!==6?(j=gd(ee,Z.mode,Ce),j.return=Z,j):(j=p(j,ee),j.return=Z,j)}function H(Z,j,ee,Ce){var Ze=ee.type;return Ze===N?Se(Z,j,ee.props.children,Ce,ee.key):j!==null&&(j.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===le&&Bp(Ze)===j.type)?(Ce=p(j,ee.props),Ce.ref=oo(Z,j,ee),Ce.return=Z,Ce):(Ce=zl(ee.type,ee.key,ee.props,null,Z.mode,Ce),Ce.ref=oo(Z,j,ee),Ce.return=Z,Ce)}function se(Z,j,ee,Ce){return j===null||j.tag!==4||j.stateNode.containerInfo!==ee.containerInfo||j.stateNode.implementation!==ee.implementation?(j=vd(ee,Z.mode,Ce),j.return=Z,j):(j=p(j,ee.children||[]),j.return=Z,j)}function Se(Z,j,ee,Ce,Ze){return j===null||j.tag!==7?(j=_s(ee,Z.mode,Ce,Ze),j.return=Z,j):(j=p(j,ee),j.return=Z,j)}function we(Z,j,ee){if(typeof j=="string"&&j!==""||typeof j=="number")return j=gd(""+j,Z.mode,ee),j.return=Z,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case z:return ee=zl(j.type,j.key,j.props,null,Z.mode,ee),ee.ref=oo(Z,null,j),ee.return=Z,ee;case k:return j=vd(j,Z.mode,ee),j.return=Z,j;case le:var Ce=j._init;return we(Z,Ce(j._payload),ee)}if(Ye(j)||pe(j))return j=_s(j,Z.mode,ee,null),j.return=Z,j;gl(Z,j)}return null}function ye(Z,j,ee,Ce){var Ze=j!==null?j.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Ze!==null?null:F(Z,j,""+ee,Ce);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case z:return ee.key===Ze?H(Z,j,ee,Ce):null;case k:return ee.key===Ze?se(Z,j,ee,Ce):null;case le:return Ze=ee._init,ye(Z,j,Ze(ee._payload),Ce)}if(Ye(ee)||pe(ee))return Ze!==null?null:Se(Z,j,ee,Ce,null);gl(Z,ee)}return null}function He(Z,j,ee,Ce,Ze){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return Z=Z.get(ee)||null,F(j,Z,""+Ce,Ze);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case z:return Z=Z.get(Ce.key===null?ee:Ce.key)||null,H(j,Z,Ce,Ze);case k:return Z=Z.get(Ce.key===null?ee:Ce.key)||null,se(j,Z,Ce,Ze);case le:var st=Ce._init;return He(Z,j,ee,st(Ce._payload),Ze)}if(Ye(Ce)||pe(Ce))return Z=Z.get(ee)||null,Se(j,Z,Ce,Ze,null);gl(j,Ce)}return null}function qe(Z,j,ee,Ce){for(var Ze=null,st=null,at=j,dt=j=0,fn=null;at!==null&&dt<ee.length;dt++){at.index>dt?(fn=at,at=null):fn=at.sibling;var Lt=ye(Z,at,ee[dt],Ce);if(Lt===null){at===null&&(at=fn);break}n&&at&&Lt.alternate===null&&r(Z,at),j=_(Lt,j,dt),st===null?Ze=Lt:st.sibling=Lt,st=Lt,at=fn}if(dt===ee.length)return l(Z,at),Wt&&us(Z,dt),Ze;if(at===null){for(;dt<ee.length;dt++)at=we(Z,ee[dt],Ce),at!==null&&(j=_(at,j,dt),st===null?Ze=at:st.sibling=at,st=at);return Wt&&us(Z,dt),Ze}for(at=d(Z,at);dt<ee.length;dt++)fn=He(at,Z,dt,ee[dt],Ce),fn!==null&&(n&&fn.alternate!==null&&at.delete(fn.key===null?dt:fn.key),j=_(fn,j,dt),st===null?Ze=fn:st.sibling=fn,st=fn);return n&&at.forEach(function(jr){return r(Z,jr)}),Wt&&us(Z,dt),Ze}function Qe(Z,j,ee,Ce){var Ze=pe(ee);if(typeof Ze!="function")throw Error(t(150));if(ee=Ze.call(ee),ee==null)throw Error(t(151));for(var st=Ze=null,at=j,dt=j=0,fn=null,Lt=ee.next();at!==null&&!Lt.done;dt++,Lt=ee.next()){at.index>dt?(fn=at,at=null):fn=at.sibling;var jr=ye(Z,at,Lt.value,Ce);if(jr===null){at===null&&(at=fn);break}n&&at&&jr.alternate===null&&r(Z,at),j=_(jr,j,dt),st===null?Ze=jr:st.sibling=jr,st=jr,at=fn}if(Lt.done)return l(Z,at),Wt&&us(Z,dt),Ze;if(at===null){for(;!Lt.done;dt++,Lt=ee.next())Lt=we(Z,Lt.value,Ce),Lt!==null&&(j=_(Lt,j,dt),st===null?Ze=Lt:st.sibling=Lt,st=Lt);return Wt&&us(Z,dt),Ze}for(at=d(Z,at);!Lt.done;dt++,Lt=ee.next())Lt=He(at,Z,dt,Lt.value,Ce),Lt!==null&&(n&&Lt.alternate!==null&&at.delete(Lt.key===null?dt:Lt.key),j=_(Lt,j,dt),st===null?Ze=Lt:st.sibling=Lt,st=Lt);return n&&at.forEach(function(xx){return r(Z,xx)}),Wt&&us(Z,dt),Ze}function en(Z,j,ee,Ce){if(typeof ee=="object"&&ee!==null&&ee.type===N&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case z:e:{for(var Ze=ee.key,st=j;st!==null;){if(st.key===Ze){if(Ze=ee.type,Ze===N){if(st.tag===7){l(Z,st.sibling),j=p(st,ee.props.children),j.return=Z,Z=j;break e}}else if(st.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===le&&Bp(Ze)===st.type){l(Z,st.sibling),j=p(st,ee.props),j.ref=oo(Z,st,ee),j.return=Z,Z=j;break e}l(Z,st);break}else r(Z,st);st=st.sibling}ee.type===N?(j=_s(ee.props.children,Z.mode,Ce,ee.key),j.return=Z,Z=j):(Ce=zl(ee.type,ee.key,ee.props,null,Z.mode,Ce),Ce.ref=oo(Z,j,ee),Ce.return=Z,Z=Ce)}return T(Z);case k:e:{for(st=ee.key;j!==null;){if(j.key===st)if(j.tag===4&&j.stateNode.containerInfo===ee.containerInfo&&j.stateNode.implementation===ee.implementation){l(Z,j.sibling),j=p(j,ee.children||[]),j.return=Z,Z=j;break e}else{l(Z,j);break}else r(Z,j);j=j.sibling}j=vd(ee,Z.mode,Ce),j.return=Z,Z=j}return T(Z);case le:return st=ee._init,en(Z,j,st(ee._payload),Ce)}if(Ye(ee))return qe(Z,j,ee,Ce);if(pe(ee))return Qe(Z,j,ee,Ce);gl(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,j!==null&&j.tag===6?(l(Z,j.sibling),j=p(j,ee),j.return=Z,Z=j):(l(Z,j),j=gd(ee,Z.mode,Ce),j.return=Z,Z=j),T(Z)):l(Z,j)}return en}var Xs=zp(!0),Hp=zp(!1),vl=Nr(null),_l=null,qs=null,wu=null;function Au(){wu=qs=_l=null}function Ru(n){var r=vl.current;Gt(vl),n._currentValue=r}function Cu(n,r,l){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===l)break;n=n.return}}function Ks(n,r){_l=n,wu=qs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(jn=!0),n.firstContext=null)}function di(n){var r=n._currentValue;if(wu!==n)if(n={context:n,memoizedValue:r,next:null},qs===null){if(_l===null)throw Error(t(308));qs=n,_l.dependencies={lanes:0,firstContext:n}}else qs=qs.next=n;return r}var ds=null;function Pu(n){ds===null?ds=[n]:ds.push(n)}function Vp(n,r,l,d){var p=r.interleaved;return p===null?(l.next=l,Pu(r)):(l.next=p.next,p.next=l),r.interleaved=l,sr(n,d)}function sr(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var kr=!1;function Lu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ar(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Fr(n,r,l){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(Pt&2)!==0){var p=d.pending;return p===null?r.next=r:(r.next=p.next,p.next=r),d.pending=r,sr(n,l)}return p=d.interleaved,p===null?(r.next=r,Pu(d)):(r.next=p.next,p.next=r),d.interleaved=r,sr(n,l)}function xl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,Wc(n,l)}}function jp(n,r){var l=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var p=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};_===null?p=_=T:_=_.next=T,l=l.next}while(l!==null);_===null?p=_=r:_=_.next=r}else p=_=r;l={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:d.shared,effects:d.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function bl(n,r,l,d){var p=n.updateQueue;kr=!1;var _=p.firstBaseUpdate,T=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var H=F,se=H.next;H.next=null,T===null?_=se:T.next=se,T=H;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,F=Se.lastBaseUpdate,F!==T&&(F===null?Se.firstBaseUpdate=se:F.next=se,Se.lastBaseUpdate=H))}if(_!==null){var we=p.baseState;T=0,Se=se=H=null,F=_;do{var ye=F.lane,He=F.eventTime;if((d&ye)===ye){Se!==null&&(Se=Se.next={eventTime:He,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var qe=n,Qe=F;switch(ye=r,He=l,Qe.tag){case 1:if(qe=Qe.payload,typeof qe=="function"){we=qe.call(He,we,ye);break e}we=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Qe.payload,ye=typeof qe=="function"?qe.call(He,we,ye):qe,ye==null)break e;we=ue({},we,ye);break e;case 2:kr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,ye=p.effects,ye===null?p.effects=[F]:ye.push(F))}else He={eventTime:He,lane:ye,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Se===null?(se=Se=He,H=we):Se=Se.next=He,T|=ye;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;ye=F,F=ye.next,ye.next=null,p.lastBaseUpdate=ye,p.shared.pending=null}}while(!0);if(Se===null&&(H=we),p.baseState=H,p.firstBaseUpdate=se,p.lastBaseUpdate=Se,r=p.shared.interleaved,r!==null){p=r;do T|=p.lane,p=p.next;while(p!==r)}else _===null&&(p.shared.lanes=0);ps|=T,n.lanes=T,n.memoizedState=we}}function Wp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],p=d.callback;if(p!==null){if(d.callback=null,d=l,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var lo={},Wi=Nr(lo),co=Nr(lo),uo=Nr(lo);function hs(n){if(n===lo)throw Error(t(174));return n}function Du(n,r){switch(Ht(uo,r),Ht(co,n),Ht(Wi,lo),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Ve(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Ve(r,n)}Gt(Wi),Ht(Wi,r)}function Ys(){Gt(Wi),Gt(co),Gt(uo)}function Xp(n){hs(uo.current);var r=hs(Wi.current),l=Ve(r,n.type);r!==l&&(Ht(co,n),Ht(Wi,l))}function Nu(n){co.current===n&&(Gt(Wi),Gt(co))}var qt=Nr(0);function yl(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Iu=[];function Uu(){for(var n=0;n<Iu.length;n++)Iu[n]._workInProgressVersionPrimary=null;Iu.length=0}var Sl=M.ReactCurrentDispatcher,ku=M.ReactCurrentBatchConfig,fs=0,Kt=null,sn=null,dn=null,Ml=!1,ho=!1,fo=0,H_=0;function En(){throw Error(t(321))}function Fu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Ti(n[l],r[l]))return!1;return!0}function Ou(n,r,l,d,p,_){if(fs=_,Kt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Sl.current=n===null||n.memoizedState===null?W_:X_,n=l(d,p),ho){_=0;do{if(ho=!1,fo=0,25<=_)throw Error(t(301));_+=1,dn=sn=null,r.updateQueue=null,Sl.current=q_,n=l(d,p)}while(ho)}if(Sl.current=wl,r=sn!==null&&sn.next!==null,fs=0,dn=sn=Kt=null,Ml=!1,r)throw Error(t(300));return n}function Bu(){var n=fo!==0;return fo=0,n}function Xi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Kt.memoizedState=dn=n:dn=dn.next=n,dn}function hi(){if(sn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var r=dn===null?Kt.memoizedState:dn.next;if(r!==null)dn=r,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?Kt.memoizedState=dn=n:dn=dn.next=n}return dn}function po(n,r){return typeof r=="function"?r(n):r}function zu(n){var r=hi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=sn,p=d.baseQueue,_=l.pending;if(_!==null){if(p!==null){var T=p.next;p.next=_.next,_.next=T}d.baseQueue=p=_,l.pending=null}if(p!==null){_=p.next,d=d.baseState;var F=T=null,H=null,se=_;do{var Se=se.lane;if((fs&Se)===Se)H!==null&&(H=H.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),d=se.hasEagerState?se.eagerState:n(d,se.action);else{var we={lane:Se,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};H===null?(F=H=we,T=d):H=H.next=we,Kt.lanes|=Se,ps|=Se}se=se.next}while(se!==null&&se!==_);H===null?T=d:H.next=F,Ti(d,r.memoizedState)||(jn=!0),r.memoizedState=d,r.baseState=T,r.baseQueue=H,l.lastRenderedState=d}if(n=l.interleaved,n!==null){p=n;do _=p.lane,Kt.lanes|=_,ps|=_,p=p.next;while(p!==n)}else p===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Hu(n){var r=hi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=l.dispatch,p=l.pending,_=r.memoizedState;if(p!==null){l.pending=null;var T=p=p.next;do _=n(_,T.action),T=T.next;while(T!==p);Ti(_,r.memoizedState)||(jn=!0),r.memoizedState=_,r.baseQueue===null&&(r.baseState=_),l.lastRenderedState=_}return[_,d]}function qp(){}function Kp(n,r){var l=Kt,d=hi(),p=r(),_=!Ti(d.memoizedState,p);if(_&&(d.memoizedState=p,jn=!0),d=d.queue,Vu($p.bind(null,l,d,n),[n]),d.getSnapshot!==r||_||dn!==null&&dn.memoizedState.tag&1){if(l.flags|=2048,mo(9,Qp.bind(null,l,d,p,r),void 0,null),hn===null)throw Error(t(349));(fs&30)!==0||Yp(l,r,p)}return p}function Yp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=Kt.updateQueue,r===null?(r={lastEffect:null,stores:null},Kt.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Qp(n,r,l,d){r.value=l,r.getSnapshot=d,Zp(r)&&Jp(n)}function $p(n,r,l){return l(function(){Zp(r)&&Jp(n)})}function Zp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Ti(n,l)}catch{return!0}}function Jp(n){var r=sr(n,1);r!==null&&Pi(r,n,1,-1)}function em(n){var r=Xi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:n},r.queue=n,n=n.dispatch=j_.bind(null,Kt,n),[r.memoizedState,n]}function mo(n,r,l,d){return n={tag:n,create:r,destroy:l,deps:d,next:null},r=Kt.updateQueue,r===null?(r={lastEffect:null,stores:null},Kt.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(d=l.next,l.next=n,n.next=d,r.lastEffect=n)),n}function tm(){return hi().memoizedState}function El(n,r,l,d){var p=Xi();Kt.flags|=n,p.memoizedState=mo(1|r,l,void 0,d===void 0?null:d)}function Tl(n,r,l,d){var p=hi();d=d===void 0?null:d;var _=void 0;if(sn!==null){var T=sn.memoizedState;if(_=T.destroy,d!==null&&Fu(d,T.deps)){p.memoizedState=mo(r,l,_,d);return}}Kt.flags|=n,p.memoizedState=mo(1|r,l,_,d)}function nm(n,r){return El(8390656,8,n,r)}function Vu(n,r){return Tl(2048,8,n,r)}function im(n,r){return Tl(4,2,n,r)}function rm(n,r){return Tl(4,4,n,r)}function sm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function am(n,r,l){return l=l!=null?l.concat([n]):null,Tl(4,4,sm.bind(null,r,n),l)}function Gu(){}function om(n,r){var l=hi();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&Fu(r,d[1])?d[0]:(l.memoizedState=[n,r],n)}function lm(n,r){var l=hi();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&Fu(r,d[1])?d[0]:(n=n(),l.memoizedState=[n,r],n)}function cm(n,r,l){return(fs&21)===0?(n.baseState&&(n.baseState=!1,jn=!0),n.memoizedState=l):(Ti(l,r)||(l=Nn(),Kt.lanes|=l,ps|=l,n.baseState=!0),r)}function V_(n,r){var l=It;It=l!==0&&4>l?l:4,n(!0);var d=ku.transition;ku.transition={};try{n(!1),r()}finally{It=l,ku.transition=d}}function um(){return hi().memoizedState}function G_(n,r,l){var d=Hr(n);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},dm(n))hm(r,l);else if(l=Vp(n,r,l,d),l!==null){var p=Un();Pi(l,n,d,p),fm(l,r,d)}}function j_(n,r,l){var d=Hr(n),p={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(dm(n))hm(r,p);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=r.lastRenderedReducer,_!==null))try{var T=r.lastRenderedState,F=_(T,l);if(p.hasEagerState=!0,p.eagerState=F,Ti(F,T)){var H=r.interleaved;H===null?(p.next=p,Pu(r)):(p.next=H.next,H.next=p),r.interleaved=p;return}}catch{}finally{}l=Vp(n,r,p,d),l!==null&&(p=Un(),Pi(l,n,d,p),fm(l,r,d))}}function dm(n){var r=n.alternate;return n===Kt||r!==null&&r===Kt}function hm(n,r){ho=Ml=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function fm(n,r,l){if((l&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,Wc(n,l)}}var wl={readContext:di,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},W_={readContext:di,useCallback:function(n,r){return Xi().memoizedState=[n,r===void 0?null:r],n},useContext:di,useEffect:nm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,El(4194308,4,sm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return El(4194308,4,n,r)},useInsertionEffect:function(n,r){return El(4,2,n,r)},useMemo:function(n,r){var l=Xi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var d=Xi();return r=l!==void 0?l(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=G_.bind(null,Kt,n),[d.memoizedState,n]},useRef:function(n){var r=Xi();return n={current:n},r.memoizedState=n},useState:em,useDebugValue:Gu,useDeferredValue:function(n){return Xi().memoizedState=n},useTransition:function(){var n=em(!1),r=n[0];return n=V_.bind(null,n[1]),Xi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var d=Kt,p=Xi();if(Wt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),hn===null)throw Error(t(349));(fs&30)!==0||Yp(d,r,l)}p.memoizedState=l;var _={value:l,getSnapshot:r};return p.queue=_,nm($p.bind(null,d,_,n),[n]),d.flags|=2048,mo(9,Qp.bind(null,d,_,l,r),void 0,null),l},useId:function(){var n=Xi(),r=hn.identifierPrefix;if(Wt){var l=rr,d=ir;l=(d&~(1<<32-Te(d)-1)).toString(32)+l,r=":"+r+"R"+l,l=fo++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=H_++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},X_={readContext:di,useCallback:om,useContext:di,useEffect:Vu,useImperativeHandle:am,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:zu,useRef:tm,useState:function(){return zu(po)},useDebugValue:Gu,useDeferredValue:function(n){var r=hi();return cm(r,sn.memoizedState,n)},useTransition:function(){var n=zu(po)[0],r=hi().memoizedState;return[n,r]},useMutableSource:qp,useSyncExternalStore:Kp,useId:um,unstable_isNewReconciler:!1},q_={readContext:di,useCallback:om,useContext:di,useEffect:Vu,useImperativeHandle:am,useInsertionEffect:im,useLayoutEffect:rm,useMemo:lm,useReducer:Hu,useRef:tm,useState:function(){return Hu(po)},useDebugValue:Gu,useDeferredValue:function(n){var r=hi();return sn===null?r.memoizedState=n:cm(r,sn.memoizedState,n)},useTransition:function(){var n=Hu(po)[0],r=hi().memoizedState;return[n,r]},useMutableSource:qp,useSyncExternalStore:Kp,useId:um,unstable_isNewReconciler:!1};function Ai(n,r){if(n&&n.defaultProps){r=ue({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function ju(n,r,l,d){r=n.memoizedState,l=l(d,r),l=l==null?r:ue({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Al={isMounted:function(n){return(n=n._reactInternals)?$n(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var d=Un(),p=Hr(n),_=ar(d,p);_.payload=r,l!=null&&(_.callback=l),r=Fr(n,_,p),r!==null&&(Pi(r,n,p,d),xl(r,n,p))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var d=Un(),p=Hr(n),_=ar(d,p);_.tag=1,_.payload=r,l!=null&&(_.callback=l),r=Fr(n,_,p),r!==null&&(Pi(r,n,p,d),xl(r,n,p))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Un(),d=Hr(n),p=ar(l,d);p.tag=2,r!=null&&(p.callback=r),r=Fr(n,p,d),r!==null&&(Pi(r,n,d,l),xl(r,n,d))}};function pm(n,r,l,d,p,_,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,_,T):r.prototype&&r.prototype.isPureReactComponent?!eo(l,d)||!eo(p,_):!0}function mm(n,r,l){var d=!1,p=Ir,_=r.contextType;return typeof _=="object"&&_!==null?_=di(_):(p=Gn(r)?ls:Mn.current,d=r.contextTypes,_=(d=d!=null)?Vs(n,p):Ir),r=new r(l,_),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Al,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=_),r}function gm(n,r,l,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,d),r.state!==n&&Al.enqueueReplaceState(r,r.state,null)}function Wu(n,r,l,d){var p=n.stateNode;p.props=l,p.state=n.memoizedState,p.refs={},Lu(n);var _=r.contextType;typeof _=="object"&&_!==null?p.context=di(_):(_=Gn(r)?ls:Mn.current,p.context=Vs(n,_)),p.state=n.memoizedState,_=r.getDerivedStateFromProps,typeof _=="function"&&(ju(n,r,_,l),p.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(r=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),r!==p.state&&Al.enqueueReplaceState(p,p.state,null),bl(n,l,p,d),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Qs(n,r){try{var l="",d=r;do l+=he(d),d=d.return;while(d);var p=l}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:r,stack:p,digest:null}}function Xu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function qu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var K_=typeof WeakMap=="function"?WeakMap:Map;function vm(n,r,l){l=ar(-1,l),l.tag=3,l.payload={element:null};var d=r.value;return l.callback=function(){Il||(Il=!0,ld=d),qu(n,r)},l}function _m(n,r,l){l=ar(-1,l),l.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var p=r.value;l.payload=function(){return d(p)},l.callback=function(){qu(n,r)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(l.callback=function(){qu(n,r),typeof d!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function xm(n,r,l){var d=n.pingCache;if(d===null){d=n.pingCache=new K_;var p=new Set;d.set(r,p)}else p=d.get(r),p===void 0&&(p=new Set,d.set(r,p));p.has(l)||(p.add(l),n=lx.bind(null,n,r,l),r.then(n,n))}function bm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function ym(n,r,l,d,p){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=ar(-1,1),r.tag=2,Fr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Y_=M.ReactCurrentOwner,jn=!1;function In(n,r,l,d){r.child=n===null?Hp(r,null,l,d):Xs(r,n.child,l,d)}function Sm(n,r,l,d,p){l=l.render;var _=r.ref;return Ks(r,p),d=Ou(n,r,l,d,_,p),l=Bu(),n!==null&&!jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,or(n,r,p)):(Wt&&l&&yu(r),r.flags|=1,In(n,r,d,p),r.child)}function Mm(n,r,l,d,p){if(n===null){var _=l.type;return typeof _=="function"&&!md(_)&&_.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=_,Em(n,r,_,d,p)):(n=zl(l.type,null,d,r,r.mode,p),n.ref=r.ref,n.return=r,r.child=n)}if(_=n.child,(n.lanes&p)===0){var T=_.memoizedProps;if(l=l.compare,l=l!==null?l:eo,l(T,d)&&n.ref===r.ref)return or(n,r,p)}return r.flags|=1,n=Gr(_,d),n.ref=r.ref,n.return=r,r.child=n}function Em(n,r,l,d,p){if(n!==null){var _=n.memoizedProps;if(eo(_,d)&&n.ref===r.ref)if(jn=!1,r.pendingProps=d=_,(n.lanes&p)!==0)(n.flags&131072)!==0&&(jn=!0);else return r.lanes=n.lanes,or(n,r,p)}return Ku(n,r,l,d,p)}function Tm(n,r,l){var d=r.pendingProps,p=d.children,_=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Zs,ii),ii|=l;else{if((l&1073741824)===0)return n=_!==null?_.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ht(Zs,ii),ii|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=_!==null?_.baseLanes:l,Ht(Zs,ii),ii|=d}else _!==null?(d=_.baseLanes|l,r.memoizedState=null):d=l,Ht(Zs,ii),ii|=d;return In(n,r,p,l),r.child}function wm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Ku(n,r,l,d,p){var _=Gn(l)?ls:Mn.current;return _=Vs(r,_),Ks(r,p),l=Ou(n,r,l,d,_,p),d=Bu(),n!==null&&!jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~p,or(n,r,p)):(Wt&&d&&yu(r),r.flags|=1,In(n,r,l,p),r.child)}function Am(n,r,l,d,p){if(Gn(l)){var _=!0;dl(r)}else _=!1;if(Ks(r,p),r.stateNode===null)Cl(n,r),mm(r,l,d),Wu(r,l,d,p),d=!0;else if(n===null){var T=r.stateNode,F=r.memoizedProps;T.props=F;var H=T.context,se=l.contextType;typeof se=="object"&&se!==null?se=di(se):(se=Gn(l)?ls:Mn.current,se=Vs(r,se));var Se=l.getDerivedStateFromProps,we=typeof Se=="function"||typeof T.getSnapshotBeforeUpdate=="function";we||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==d||H!==se)&&gm(r,T,d,se),kr=!1;var ye=r.memoizedState;T.state=ye,bl(r,d,T,p),H=r.memoizedState,F!==d||ye!==H||Vn.current||kr?(typeof Se=="function"&&(ju(r,l,Se,d),H=r.memoizedState),(F=kr||pm(r,l,F,d,ye,H,se))?(we||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=H),T.props=d,T.state=H,T.context=se,d=F):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{T=r.stateNode,Gp(n,r),F=r.memoizedProps,se=r.type===r.elementType?F:Ai(r.type,F),T.props=se,we=r.pendingProps,ye=T.context,H=l.contextType,typeof H=="object"&&H!==null?H=di(H):(H=Gn(l)?ls:Mn.current,H=Vs(r,H));var He=l.getDerivedStateFromProps;(Se=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==we||ye!==H)&&gm(r,T,d,H),kr=!1,ye=r.memoizedState,T.state=ye,bl(r,d,T,p);var qe=r.memoizedState;F!==we||ye!==qe||Vn.current||kr?(typeof He=="function"&&(ju(r,l,He,d),qe=r.memoizedState),(se=kr||pm(r,l,se,d,ye,qe,H)||!1)?(Se||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(d,qe,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(d,qe,H)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=qe),T.props=d,T.state=qe,T.context=H,d=se):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(r.flags|=1024),d=!1)}return Yu(n,r,l,d,_,p)}function Yu(n,r,l,d,p,_){wm(n,r);var T=(r.flags&128)!==0;if(!d&&!T)return p&&Dp(r,l,!1),or(n,r,_);d=r.stateNode,Y_.current=r;var F=T&&typeof l.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&T?(r.child=Xs(r,n.child,null,_),r.child=Xs(r,null,F,_)):In(n,r,F,_),r.memoizedState=d.state,p&&Dp(r,l,!0),r.child}function Rm(n){var r=n.stateNode;r.pendingContext?Pp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Pp(n,r.context,!1),Du(n,r.containerInfo)}function Cm(n,r,l,d,p){return Ws(),Tu(p),r.flags|=256,In(n,r,l,d),r.child}var Qu={dehydrated:null,treeContext:null,retryLane:0};function $u(n){return{baseLanes:n,cachePool:null,transitions:null}}function Pm(n,r,l){var d=r.pendingProps,p=qt.current,_=!1,T=(r.flags&128)!==0,F;if((F=T)||(F=n!==null&&n.memoizedState===null?!1:(p&2)!==0),F?(_=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Ht(qt,p&1),n===null)return Eu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=d.children,n=d.fallback,_?(d=r.mode,_=r.child,T={mode:"hidden",children:T},(d&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=Hl(T,d,0,null),n=_s(n,d,l,null),_.return=r,n.return=r,_.sibling=n,r.child=_,r.child.memoizedState=$u(l),r.memoizedState=Qu,n):Zu(r,T));if(p=n.memoizedState,p!==null&&(F=p.dehydrated,F!==null))return Q_(n,r,T,d,F,p,l);if(_){_=d.fallback,T=r.mode,p=n.child,F=p.sibling;var H={mode:"hidden",children:d.children};return(T&1)===0&&r.child!==p?(d=r.child,d.childLanes=0,d.pendingProps=H,r.deletions=null):(d=Gr(p,H),d.subtreeFlags=p.subtreeFlags&14680064),F!==null?_=Gr(F,_):(_=_s(_,T,l,null),_.flags|=2),_.return=r,d.return=r,d.sibling=_,r.child=d,d=_,_=r.child,T=n.child.memoizedState,T=T===null?$u(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=n.childLanes&~l,r.memoizedState=Qu,d}return _=n.child,n=_.sibling,d=Gr(_,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=l),d.return=r,d.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=d,r.memoizedState=null,d}function Zu(n,r){return r=Hl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Rl(n,r,l,d){return d!==null&&Tu(d),Xs(r,n.child,null,l),n=Zu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Q_(n,r,l,d,p,_,T){if(l)return r.flags&256?(r.flags&=-257,d=Xu(Error(t(422))),Rl(n,r,T,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(_=d.fallback,p=r.mode,d=Hl({mode:"visible",children:d.children},p,0,null),_=_s(_,p,T,null),_.flags|=2,d.return=r,_.return=r,d.sibling=_,r.child=d,(r.mode&1)!==0&&Xs(r,n.child,null,T),r.child.memoizedState=$u(T),r.memoizedState=Qu,_);if((r.mode&1)===0)return Rl(n,r,T,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var F=d.dgst;return d=F,_=Error(t(419)),d=Xu(_,d,void 0),Rl(n,r,T,d)}if(F=(T&n.childLanes)!==0,jn||F){if(d=hn,d!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|T))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,sr(n,p),Pi(d,n,p,-1))}return pd(),d=Xu(Error(t(421))),Rl(n,r,T,d)}return p.data==="$?"?(r.flags|=128,r.child=n.child,r=cx.bind(null,n),p._reactRetry=r,null):(n=_.treeContext,ni=Dr(p.nextSibling),ti=r,Wt=!0,wi=null,n!==null&&(ci[ui++]=ir,ci[ui++]=rr,ci[ui++]=cs,ir=n.id,rr=n.overflow,cs=r),r=Zu(r,d.children),r.flags|=4096,r)}function Lm(n,r,l){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),Cu(n.return,r,l)}function Ju(n,r,l,d,p){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:p}:(_.isBackwards=r,_.rendering=null,_.renderingStartTime=0,_.last=d,_.tail=l,_.tailMode=p)}function Dm(n,r,l){var d=r.pendingProps,p=d.revealOrder,_=d.tail;if(In(n,r,d.children,l),d=qt.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lm(n,l,r);else if(n.tag===19)Lm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Ht(qt,d),(r.mode&1)===0)r.memoizedState=null;else switch(p){case"forwards":for(l=r.child,p=null;l!==null;)n=l.alternate,n!==null&&yl(n)===null&&(p=l),l=l.sibling;l=p,l===null?(p=r.child,r.child=null):(p=l.sibling,l.sibling=null),Ju(r,!1,p,l,_);break;case"backwards":for(l=null,p=r.child,r.child=null;p!==null;){if(n=p.alternate,n!==null&&yl(n)===null){r.child=p;break}n=p.sibling,p.sibling=l,l=p,p=n}Ju(r,!0,l,null,_);break;case"together":Ju(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Cl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function or(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),ps|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=Gr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Gr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function $_(n,r,l){switch(r.tag){case 3:Rm(r),Ws();break;case 5:Xp(r);break;case 1:Gn(r.type)&&dl(r);break;case 4:Du(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,p=r.memoizedProps.value;Ht(vl,d._currentValue),d._currentValue=p;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Ht(qt,qt.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Pm(n,r,l):(Ht(qt,qt.current&1),n=or(n,r,l),n!==null?n.sibling:null);Ht(qt,qt.current&1);break;case 19:if(d=(l&r.childLanes)!==0,(n.flags&128)!==0){if(d)return Dm(n,r,l);r.flags|=128}if(p=r.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ht(qt,qt.current),d)break;return null;case 22:case 23:return r.lanes=0,Tm(n,r,l)}return or(n,r,l)}var Nm,ed,Im,Um;Nm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},ed=function(){},Im=function(n,r,l,d){var p=n.memoizedProps;if(p!==d){n=r.stateNode,hs(Wi.current);var _=null;switch(l){case"input":p=q(n,p),d=q(n,d),_=[];break;case"select":p=ue({},p,{value:void 0}),d=ue({},d,{value:void 0}),_=[];break;case"textarea":p=w(n,p),d=w(n,d),_=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=ll)}pt(l,d);var T;l=null;for(se in p)if(!d.hasOwnProperty(se)&&p.hasOwnProperty(se)&&p[se]!=null)if(se==="style"){var F=p[se];for(T in F)F.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(s.hasOwnProperty(se)?_||(_=[]):(_=_||[]).push(se,null));for(se in d){var H=d[se];if(F=p!=null?p[se]:void 0,d.hasOwnProperty(se)&&H!==F&&(H!=null||F!=null))if(se==="style")if(F){for(T in F)!F.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in H)H.hasOwnProperty(T)&&F[T]!==H[T]&&(l||(l={}),l[T]=H[T])}else l||(_||(_=[]),_.push(se,l)),l=H;else se==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,F=F?F.__html:void 0,H!=null&&F!==H&&(_=_||[]).push(se,H)):se==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(se,""+H):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(s.hasOwnProperty(se)?(H!=null&&se==="onScroll"&&Vt("scroll",n),_||F===H||(_=[])):(_=_||[]).push(se,H))}l&&(_=_||[]).push("style",l);var se=_;(r.updateQueue=se)&&(r.flags|=4)}},Um=function(n,r,l,d){l!==d&&(r.flags|=4)};function go(n,r){if(!Wt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function Tn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,d=0;if(r)for(var p=n.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=d,n.childLanes=l,r}function Z_(n,r,l){var d=r.pendingProps;switch(Su(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(r),null;case 1:return Gn(r.type)&&ul(),Tn(r),null;case 3:return d=r.stateNode,Ys(),Gt(Vn),Gt(Mn),Uu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(ml(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,wi!==null&&(dd(wi),wi=null))),ed(n,r),Tn(r),null;case 5:Nu(r);var p=hs(uo.current);if(l=r.type,n!==null&&r.stateNode!=null)Im(n,r,l,d,p),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return Tn(r),null}if(n=hs(Wi.current),ml(r)){d=r.stateNode,l=r.type;var _=r.memoizedProps;switch(d[ji]=r,d[so]=_,n=(r.mode&1)!==0,l){case"dialog":Vt("cancel",d),Vt("close",d);break;case"iframe":case"object":case"embed":Vt("load",d);break;case"video":case"audio":for(p=0;p<no.length;p++)Vt(no[p],d);break;case"source":Vt("error",d);break;case"img":case"image":case"link":Vt("error",d),Vt("load",d);break;case"details":Vt("toggle",d);break;case"input":Jt(d,_),Vt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!_.multiple},Vt("invalid",d);break;case"textarea":Y(d,_),Vt("invalid",d)}pt(l,_),p=null;for(var T in _)if(_.hasOwnProperty(T)){var F=_[T];T==="children"?typeof F=="string"?d.textContent!==F&&(_.suppressHydrationWarning!==!0&&ol(d.textContent,F,n),p=["children",F]):typeof F=="number"&&d.textContent!==""+F&&(_.suppressHydrationWarning!==!0&&ol(d.textContent,F,n),p=["children",""+F]):s.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&Vt("scroll",d)}switch(l){case"input":Mt(d),Je(d,_,!0);break;case"textarea":Mt(d),_e(d);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(d.onclick=ll)}d=p,r.updateQueue=d,d!==null&&(r.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=T.createElement(l,{is:d.is}):(n=T.createElement(l),l==="select"&&(T=n,d.multiple?T.multiple=!0:d.size&&(T.size=d.size))):n=T.createElementNS(n,l),n[ji]=r,n[so]=d,Nm(n,r,!1,!1),r.stateNode=n;e:{switch(T=lt(l,d),l){case"dialog":Vt("cancel",n),Vt("close",n),p=d;break;case"iframe":case"object":case"embed":Vt("load",n),p=d;break;case"video":case"audio":for(p=0;p<no.length;p++)Vt(no[p],n);p=d;break;case"source":Vt("error",n),p=d;break;case"img":case"image":case"link":Vt("error",n),Vt("load",n),p=d;break;case"details":Vt("toggle",n),p=d;break;case"input":Jt(n,d),p=q(n,d),Vt("invalid",n);break;case"option":p=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},p=ue({},d,{value:void 0}),Vt("invalid",n);break;case"textarea":Y(n,d),p=w(n,d),Vt("invalid",n);break;default:p=d}pt(l,p),F=p;for(_ in F)if(F.hasOwnProperty(_)){var H=F[_];_==="style"?it(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Be(n,H)):_==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&ft(n,H):typeof H=="number"&&ft(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(s.hasOwnProperty(_)?H!=null&&_==="onScroll"&&Vt("scroll",n):H!=null&&L(n,_,H,T))}switch(l){case"input":Mt(n),Je(n,d,!1);break;case"textarea":Mt(n),_e(n);break;case"option":d.value!=null&&n.setAttribute("value",""+Pe(d.value));break;case"select":n.multiple=!!d.multiple,_=d.value,_!=null?I(n,!!d.multiple,_,!1):d.defaultValue!=null&&I(n,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=ll)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Tn(r),null;case 6:if(n&&r.stateNode!=null)Um(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(l=hs(uo.current),hs(Wi.current),ml(r)){if(d=r.stateNode,l=r.memoizedProps,d[ji]=r,(_=d.nodeValue!==l)&&(n=ti,n!==null))switch(n.tag){case 3:ol(d.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ol(d.nodeValue,l,(n.mode&1)!==0)}_&&(r.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[ji]=r,r.stateNode=d}return Tn(r),null;case 13:if(Gt(qt),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&ni!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Op(),Ws(),r.flags|=98560,_=!1;else if(_=ml(r),d!==null&&d.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=r.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[ji]=r}else Ws(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Tn(r),_=!1}else wi!==null&&(dd(wi),wi=null),_=!0;if(!_)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(qt.current&1)!==0?an===0&&(an=3):pd())),r.updateQueue!==null&&(r.flags|=4),Tn(r),null);case 4:return Ys(),ed(n,r),n===null&&io(r.stateNode.containerInfo),Tn(r),null;case 10:return Ru(r.type._context),Tn(r),null;case 17:return Gn(r.type)&&ul(),Tn(r),null;case 19:if(Gt(qt),_=r.memoizedState,_===null)return Tn(r),null;if(d=(r.flags&128)!==0,T=_.rendering,T===null)if(d)go(_,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=yl(n),T!==null){for(r.flags|=128,go(_,!1),d=T.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=l,l=r.child;l!==null;)_=l,n=d,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,n=T.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ht(qt,qt.current&1|2),r.child}n=n.sibling}_.tail!==null&&re()>Js&&(r.flags|=128,d=!0,go(_,!1),r.lanes=4194304)}else{if(!d)if(n=yl(T),n!==null){if(r.flags|=128,d=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),go(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!Wt)return Tn(r),null}else 2*re()-_.renderingStartTime>Js&&l!==1073741824&&(r.flags|=128,d=!0,go(_,!1),r.lanes=4194304);_.isBackwards?(T.sibling=r.child,r.child=T):(l=_.last,l!==null?l.sibling=T:r.child=T,_.last=T)}return _.tail!==null?(r=_.tail,_.rendering=r,_.tail=r.sibling,_.renderingStartTime=re(),r.sibling=null,l=qt.current,Ht(qt,d?l&1|2:l&1),r):(Tn(r),null);case 22:case 23:return fd(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(ii&1073741824)!==0&&(Tn(r),r.subtreeFlags&6&&(r.flags|=8192)):Tn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function J_(n,r){switch(Su(r),r.tag){case 1:return Gn(r.type)&&ul(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Ys(),Gt(Vn),Gt(Mn),Uu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Nu(r),null;case 13:if(Gt(qt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ws()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Gt(qt),null;case 4:return Ys(),null;case 10:return Ru(r.type._context),null;case 22:case 23:return fd(),null;case 24:return null;default:return null}}var Pl=!1,wn=!1,ex=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function $s(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){Zt(n,r,d)}else l.current=null}function td(n,r,l){try{l()}catch(d){Zt(n,r,d)}}var km=!1;function tx(n,r){if(fu=Qo,n=pp(),su(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var p=d.anchorOffset,_=d.focusNode;d=d.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break e}var T=0,F=-1,H=-1,se=0,Se=0,we=n,ye=null;t:for(;;){for(var He;we!==l||p!==0&&we.nodeType!==3||(F=T+p),we!==_||d!==0&&we.nodeType!==3||(H=T+d),we.nodeType===3&&(T+=we.nodeValue.length),(He=we.firstChild)!==null;)ye=we,we=He;for(;;){if(we===n)break t;if(ye===l&&++se===p&&(F=T),ye===_&&++Se===d&&(H=T),(He=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=He}l=F===-1||H===-1?null:{start:F,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(pu={focusedElem:n,selectionRange:l},Qo=!1,Xe=r;Xe!==null;)if(r=Xe,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Xe=n;else for(;Xe!==null;){r=Xe;try{var qe=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Qe=qe.memoizedProps,en=qe.memoizedState,Z=r.stateNode,j=Z.getSnapshotBeforeUpdate(r.elementType===r.type?Qe:Ai(r.type,Qe),en);Z.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var ee=r.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ce){Zt(r,r.return,Ce)}if(n=r.sibling,n!==null){n.return=r.return,Xe=n;break}Xe=r.return}return qe=km,km=!1,qe}function vo(n,r,l){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&n)===n){var _=p.destroy;p.destroy=void 0,_!==void 0&&td(r,l,_)}p=p.next}while(p!==d)}}function Ll(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var d=l.create;l.destroy=d()}l=l.next}while(l!==r)}}function nd(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Fm(n){var r=n.alternate;r!==null&&(n.alternate=null,Fm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[ji],delete r[so],delete r[_u],delete r[F_],delete r[O_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Om(n){return n.tag===5||n.tag===3||n.tag===4}function Bm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Om(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function id(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=ll));else if(d!==4&&(n=n.child,n!==null))for(id(n,r,l),n=n.sibling;n!==null;)id(n,r,l),n=n.sibling}function rd(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(rd(n,r,l),n=n.sibling;n!==null;)rd(n,r,l),n=n.sibling}var gn=null,Ri=!1;function Or(n,r,l){for(l=l.child;l!==null;)zm(n,r,l),l=l.sibling}function zm(n,r,l){if(ut&&typeof ut.onCommitFiberUnmount=="function")try{ut.onCommitFiberUnmount(_t,l)}catch{}switch(l.tag){case 5:wn||$s(l,r);case 6:var d=gn,p=Ri;gn=null,Or(n,r,l),gn=d,Ri=p,gn!==null&&(Ri?(n=gn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):gn.removeChild(l.stateNode));break;case 18:gn!==null&&(Ri?(n=gn,l=l.stateNode,n.nodeType===8?vu(n.parentNode,l):n.nodeType===1&&vu(n,l),Ka(n)):vu(gn,l.stateNode));break;case 4:d=gn,p=Ri,gn=l.stateNode.containerInfo,Ri=!0,Or(n,r,l),gn=d,Ri=p;break;case 0:case 11:case 14:case 15:if(!wn&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var _=p,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&td(l,r,T),p=p.next}while(p!==d)}Or(n,r,l);break;case 1:if(!wn&&($s(l,r),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(F){Zt(l,r,F)}Or(n,r,l);break;case 21:Or(n,r,l);break;case 22:l.mode&1?(wn=(d=wn)||l.memoizedState!==null,Or(n,r,l),wn=d):Or(n,r,l);break;default:Or(n,r,l)}}function Hm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new ex),r.forEach(function(d){var p=ux.bind(null,n,d);l.has(d)||(l.add(d),d.then(p,p))})}}function Ci(n,r){var l=r.deletions;if(l!==null)for(var d=0;d<l.length;d++){var p=l[d];try{var _=n,T=r,F=T;e:for(;F!==null;){switch(F.tag){case 5:gn=F.stateNode,Ri=!1;break e;case 3:gn=F.stateNode.containerInfo,Ri=!0;break e;case 4:gn=F.stateNode.containerInfo,Ri=!0;break e}F=F.return}if(gn===null)throw Error(t(160));zm(_,T,p),gn=null,Ri=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(se){Zt(p,r,se)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Vm(r,n),r=r.sibling}function Vm(n,r){var l=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ci(r,n),qi(n),d&4){try{vo(3,n,n.return),Ll(3,n)}catch(Qe){Zt(n,n.return,Qe)}try{vo(5,n,n.return)}catch(Qe){Zt(n,n.return,Qe)}}break;case 1:Ci(r,n),qi(n),d&512&&l!==null&&$s(l,l.return);break;case 5:if(Ci(r,n),qi(n),d&512&&l!==null&&$s(l,l.return),n.flags&32){var p=n.stateNode;try{ft(p,"")}catch(Qe){Zt(n,n.return,Qe)}}if(d&4&&(p=n.stateNode,p!=null)){var _=n.memoizedProps,T=l!==null?l.memoizedProps:_,F=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{F==="input"&&_.type==="radio"&&_.name!=null&&tt(p,_),lt(F,T);var se=lt(F,_);for(T=0;T<H.length;T+=2){var Se=H[T],we=H[T+1];Se==="style"?it(p,we):Se==="dangerouslySetInnerHTML"?Be(p,we):Se==="children"?ft(p,we):L(p,Se,we,se)}switch(F){case"input":ht(p,_);break;case"textarea":fe(p,_);break;case"select":var ye=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var He=_.value;He!=null?I(p,!!_.multiple,He,!1):ye!==!!_.multiple&&(_.defaultValue!=null?I(p,!!_.multiple,_.defaultValue,!0):I(p,!!_.multiple,_.multiple?[]:"",!1))}p[so]=_}catch(Qe){Zt(n,n.return,Qe)}}break;case 6:if(Ci(r,n),qi(n),d&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,_=n.memoizedProps;try{p.nodeValue=_}catch(Qe){Zt(n,n.return,Qe)}}break;case 3:if(Ci(r,n),qi(n),d&4&&l!==null&&l.memoizedState.isDehydrated)try{Ka(r.containerInfo)}catch(Qe){Zt(n,n.return,Qe)}break;case 4:Ci(r,n),qi(n);break;case 13:Ci(r,n),qi(n),p=n.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(od=re())),d&4&&Hm(n);break;case 22:if(Se=l!==null&&l.memoizedState!==null,n.mode&1?(wn=(se=wn)||Se,Ci(r,n),wn=se):Ci(r,n),qi(n),d&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!Se&&(n.mode&1)!==0)for(Xe=n,Se=n.child;Se!==null;){for(we=Xe=Se;Xe!==null;){switch(ye=Xe,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:vo(4,ye,ye.return);break;case 1:$s(ye,ye.return);var qe=ye.stateNode;if(typeof qe.componentWillUnmount=="function"){d=ye,l=ye.return;try{r=d,qe.props=r.memoizedProps,qe.state=r.memoizedState,qe.componentWillUnmount()}catch(Qe){Zt(d,l,Qe)}}break;case 5:$s(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Wm(we);continue}}He!==null?(He.return=ye,Xe=He):Wm(we)}Se=Se.sibling}e:for(Se=null,we=n;;){if(we.tag===5){if(Se===null){Se=we;try{p=we.stateNode,se?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(F=we.stateNode,H=we.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,F.style.display=nt("display",T))}catch(Qe){Zt(n,n.return,Qe)}}}else if(we.tag===6){if(Se===null)try{we.stateNode.nodeValue=se?"":we.memoizedProps}catch(Qe){Zt(n,n.return,Qe)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Se===we&&(Se=null),we=we.return}Se===we&&(Se=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:Ci(r,n),qi(n),d&4&&Hm(n);break;case 21:break;default:Ci(r,n),qi(n)}}function qi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Om(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(ft(p,""),d.flags&=-33);var _=Bm(n);rd(n,_,p);break;case 3:case 4:var T=d.stateNode.containerInfo,F=Bm(n);id(n,F,T);break;default:throw Error(t(161))}}catch(H){Zt(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function nx(n,r,l){Xe=n,Gm(n)}function Gm(n,r,l){for(var d=(n.mode&1)!==0;Xe!==null;){var p=Xe,_=p.child;if(p.tag===22&&d){var T=p.memoizedState!==null||Pl;if(!T){var F=p.alternate,H=F!==null&&F.memoizedState!==null||wn;F=Pl;var se=wn;if(Pl=T,(wn=H)&&!se)for(Xe=p;Xe!==null;)T=Xe,H=T.child,T.tag===22&&T.memoizedState!==null?Xm(p):H!==null?(H.return=T,Xe=H):Xm(p);for(;_!==null;)Xe=_,Gm(_),_=_.sibling;Xe=p,Pl=F,wn=se}jm(n)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,Xe=_):jm(n)}}function jm(n){for(;Xe!==null;){var r=Xe;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:wn||Ll(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!wn)if(l===null)d.componentDidMount();else{var p=r.elementType===r.type?l.memoizedProps:Ai(r.type,l.memoizedProps);d.componentDidUpdate(p,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var _=r.updateQueue;_!==null&&Wp(r,_,d);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Wp(r,T,l)}break;case 5:var F=r.stateNode;if(l===null&&r.flags&4){l=F;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var se=r.alternate;if(se!==null){var Se=se.memoizedState;if(Se!==null){var we=Se.dehydrated;we!==null&&Ka(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||r.flags&512&&nd(r)}catch(ye){Zt(r,r.return,ye)}}if(r===n){Xe=null;break}if(l=r.sibling,l!==null){l.return=r.return,Xe=l;break}Xe=r.return}}function Wm(n){for(;Xe!==null;){var r=Xe;if(r===n){Xe=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Xe=l;break}Xe=r.return}}function Xm(n){for(;Xe!==null;){var r=Xe;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Ll(4,r)}catch(H){Zt(r,l,H)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var p=r.return;try{d.componentDidMount()}catch(H){Zt(r,p,H)}}var _=r.return;try{nd(r)}catch(H){Zt(r,_,H)}break;case 5:var T=r.return;try{nd(r)}catch(H){Zt(r,T,H)}}}catch(H){Zt(r,r.return,H)}if(r===n){Xe=null;break}var F=r.sibling;if(F!==null){F.return=r.return,Xe=F;break}Xe=r.return}}var ix=Math.ceil,Dl=M.ReactCurrentDispatcher,sd=M.ReactCurrentOwner,fi=M.ReactCurrentBatchConfig,Pt=0,hn=null,nn=null,vn=0,ii=0,Zs=Nr(0),an=0,_o=null,ps=0,Nl=0,ad=0,xo=null,Wn=null,od=0,Js=1/0,lr=null,Il=!1,ld=null,Br=null,Ul=!1,zr=null,kl=0,bo=0,cd=null,Fl=-1,Ol=0;function Un(){return(Pt&6)!==0?re():Fl!==-1?Fl:Fl=re()}function Hr(n){return(n.mode&1)===0?1:(Pt&2)!==0&&vn!==0?vn&-vn:z_.transition!==null?(Ol===0&&(Ol=Nn()),Ol):(n=It,n!==0||(n=window.event,n=n===void 0?16:Kf(n.type)),n)}function Pi(n,r,l,d){if(50<bo)throw bo=0,cd=null,Error(t(185));Hn(n,l,d),((Pt&2)===0||n!==hn)&&(n===hn&&((Pt&2)===0&&(Nl|=l),an===4&&Vr(n,vn)),Xn(n,d),l===1&&Pt===0&&(r.mode&1)===0&&(Js=re()+500,hl&&Ur()))}function Xn(n,r){var l=n.callbackNode;Dn(n,r);var d=Jn(n,n===hn?vn:0);if(d===0)l!==null&&ie(l),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(l!=null&&ie(l),r===1)n.tag===0?B_(Km.bind(null,n)):Np(Km.bind(null,n)),U_(function(){(Pt&6)===0&&Ur()}),l=null;else{switch(zf(d)){case 1:l=be;break;case 4:l=je;break;case 16:l=et;break;case 536870912:l=rt;break;default:l=et}l=ng(l,qm.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function qm(n,r){if(Fl=-1,Ol=0,(Pt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(ea()&&n.callbackNode!==l)return null;var d=Jn(n,n===hn?vn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=Bl(n,d);else{r=d;var p=Pt;Pt|=2;var _=Qm();(hn!==n||vn!==r)&&(lr=null,Js=re()+500,gs(n,r));do try{ax();break}catch(F){Ym(n,F)}while(!0);Au(),Dl.current=_,Pt=p,nn!==null?r=0:(hn=null,vn=0,r=an)}if(r!==0){if(r===2&&(p=er(n),p!==0&&(d=p,r=ud(n,p))),r===1)throw l=_o,gs(n,0),Vr(n,d),Xn(n,re()),l;if(r===6)Vr(n,d);else{if(p=n.current.alternate,(d&30)===0&&!rx(p)&&(r=Bl(n,d),r===2&&(_=er(n),_!==0&&(d=_,r=ud(n,_))),r===1))throw l=_o,gs(n,0),Vr(n,d),Xn(n,re()),l;switch(n.finishedWork=p,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:vs(n,Wn,lr);break;case 3:if(Vr(n,d),(d&130023424)===d&&(r=od+500-re(),10<r)){if(Jn(n,0)!==0)break;if(p=n.suspendedLanes,(p&d)!==d){Un(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=gu(vs.bind(null,n,Wn,lr),r);break}vs(n,Wn,lr);break;case 4:if(Vr(n,d),(d&4194240)===d)break;for(r=n.eventTimes,p=-1;0<d;){var T=31-Te(d);_=1<<T,T=r[T],T>p&&(p=T),d&=~_}if(d=p,d=re()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*ix(d/1960))-d,10<d){n.timeoutHandle=gu(vs.bind(null,n,Wn,lr),d);break}vs(n,Wn,lr);break;case 5:vs(n,Wn,lr);break;default:throw Error(t(329))}}}return Xn(n,re()),n.callbackNode===l?qm.bind(null,n):null}function ud(n,r){var l=xo;return n.current.memoizedState.isDehydrated&&(gs(n,r).flags|=256),n=Bl(n,r),n!==2&&(r=Wn,Wn=l,r!==null&&dd(r)),n}function dd(n){Wn===null?Wn=n:Wn.push.apply(Wn,n)}function rx(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var p=l[d],_=p.getSnapshot;p=p.value;try{if(!Ti(_(),p))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Vr(n,r){for(r&=~ad,r&=~Nl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-Te(r),d=1<<l;n[l]=-1,r&=~d}}function Km(n){if((Pt&6)!==0)throw Error(t(327));ea();var r=Jn(n,0);if((r&1)===0)return Xn(n,re()),null;var l=Bl(n,r);if(n.tag!==0&&l===2){var d=er(n);d!==0&&(r=d,l=ud(n,d))}if(l===1)throw l=_o,gs(n,0),Vr(n,r),Xn(n,re()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,vs(n,Wn,lr),Xn(n,re()),null}function hd(n,r){var l=Pt;Pt|=1;try{return n(r)}finally{Pt=l,Pt===0&&(Js=re()+500,hl&&Ur())}}function ms(n){zr!==null&&zr.tag===0&&(Pt&6)===0&&ea();var r=Pt;Pt|=1;var l=fi.transition,d=It;try{if(fi.transition=null,It=1,n)return n()}finally{It=d,fi.transition=l,Pt=r,(Pt&6)===0&&Ur()}}function fd(){ii=Zs.current,Gt(Zs)}function gs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,I_(l)),nn!==null)for(l=nn.return;l!==null;){var d=l;switch(Su(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&ul();break;case 3:Ys(),Gt(Vn),Gt(Mn),Uu();break;case 5:Nu(d);break;case 4:Ys();break;case 13:Gt(qt);break;case 19:Gt(qt);break;case 10:Ru(d.type._context);break;case 22:case 23:fd()}l=l.return}if(hn=n,nn=n=Gr(n.current,null),vn=ii=r,an=0,_o=null,ad=Nl=ps=0,Wn=xo=null,ds!==null){for(r=0;r<ds.length;r++)if(l=ds[r],d=l.interleaved,d!==null){l.interleaved=null;var p=d.next,_=l.pending;if(_!==null){var T=_.next;_.next=p,d.next=T}l.pending=d}ds=null}return n}function Ym(n,r){do{var l=nn;try{if(Au(),Sl.current=wl,Ml){for(var d=Kt.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}Ml=!1}if(fs=0,dn=sn=Kt=null,ho=!1,fo=0,sd.current=null,l===null||l.return===null){an=1,_o=r,nn=null;break}e:{var _=n,T=l.return,F=l,H=r;if(r=vn,F.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var se=H,Se=F,we=Se.tag;if((Se.mode&1)===0&&(we===0||we===11||we===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var He=bm(T);if(He!==null){He.flags&=-257,ym(He,T,F,_,r),He.mode&1&&xm(_,se,r),r=He,H=se;var qe=r.updateQueue;if(qe===null){var Qe=new Set;Qe.add(H),r.updateQueue=Qe}else qe.add(H);break e}else{if((r&1)===0){xm(_,se,r),pd();break e}H=Error(t(426))}}else if(Wt&&F.mode&1){var en=bm(T);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),ym(en,T,F,_,r),Tu(Qs(H,F));break e}}_=H=Qs(H,F),an!==4&&(an=2),xo===null?xo=[_]:xo.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,r&=-r,_.lanes|=r;var Z=vm(_,H,r);jp(_,Z);break e;case 1:F=H;var j=_.type,ee=_.stateNode;if((_.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Br===null||!Br.has(ee)))){_.flags|=65536,r&=-r,_.lanes|=r;var Ce=_m(_,F,r);jp(_,Ce);break e}}_=_.return}while(_!==null)}Zm(l)}catch(Ze){r=Ze,nn===l&&l!==null&&(nn=l=l.return);continue}break}while(!0)}function Qm(){var n=Dl.current;return Dl.current=wl,n===null?wl:n}function pd(){(an===0||an===3||an===2)&&(an=4),hn===null||(ps&268435455)===0&&(Nl&268435455)===0||Vr(hn,vn)}function Bl(n,r){var l=Pt;Pt|=2;var d=Qm();(hn!==n||vn!==r)&&(lr=null,gs(n,r));do try{sx();break}catch(p){Ym(n,p)}while(!0);if(Au(),Pt=l,Dl.current=d,nn!==null)throw Error(t(261));return hn=null,vn=0,an}function sx(){for(;nn!==null;)$m(nn)}function ax(){for(;nn!==null&&!K();)$m(nn)}function $m(n){var r=tg(n.alternate,n,ii);n.memoizedProps=n.pendingProps,r===null?Zm(n):nn=r,sd.current=null}function Zm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=Z_(l,r,ii),l!==null){nn=l;return}}else{if(l=J_(l,r),l!==null){l.flags&=32767,nn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,nn=null;return}}if(r=r.sibling,r!==null){nn=r;return}nn=r=n}while(r!==null);an===0&&(an=5)}function vs(n,r,l){var d=It,p=fi.transition;try{fi.transition=null,It=1,ox(n,r,l,d)}finally{fi.transition=p,It=d}return null}function ox(n,r,l,d){do ea();while(zr!==null);if((Pt&6)!==0)throw Error(t(327));l=n.finishedWork;var p=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=l.lanes|l.childLanes;if(qo(n,_),n===hn&&(nn=hn=null,vn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Ul||(Ul=!0,ng(et,function(){return ea(),null})),_=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||_){_=fi.transition,fi.transition=null;var T=It;It=1;var F=Pt;Pt|=4,sd.current=null,tx(n,l),Vm(l,n),A_(pu),Qo=!!fu,pu=fu=null,n.current=l,nx(l),Re(),Pt=F,It=T,fi.transition=_}else n.current=l;if(Ul&&(Ul=!1,zr=n,kl=p),_=n.pendingLanes,_===0&&(Br=null),zt(l.stateNode),Xn(n,re()),r!==null)for(d=n.onRecoverableError,l=0;l<r.length;l++)p=r[l],d(p.value,{componentStack:p.stack,digest:p.digest});if(Il)throw Il=!1,n=ld,ld=null,n;return(kl&1)!==0&&n.tag!==0&&ea(),_=n.pendingLanes,(_&1)!==0?n===cd?bo++:(bo=0,cd=n):bo=0,Ur(),null}function ea(){if(zr!==null){var n=zf(kl),r=fi.transition,l=It;try{if(fi.transition=null,It=16>n?16:n,zr===null)var d=!1;else{if(n=zr,zr=null,kl=0,(Pt&6)!==0)throw Error(t(331));var p=Pt;for(Pt|=4,Xe=n.current;Xe!==null;){var _=Xe,T=_.child;if((Xe.flags&16)!==0){var F=_.deletions;if(F!==null){for(var H=0;H<F.length;H++){var se=F[H];for(Xe=se;Xe!==null;){var Se=Xe;switch(Se.tag){case 0:case 11:case 15:vo(8,Se,_)}var we=Se.child;if(we!==null)we.return=Se,Xe=we;else for(;Xe!==null;){Se=Xe;var ye=Se.sibling,He=Se.return;if(Fm(Se),Se===se){Xe=null;break}if(ye!==null){ye.return=He,Xe=ye;break}Xe=He}}}var qe=_.alternate;if(qe!==null){var Qe=qe.child;if(Qe!==null){qe.child=null;do{var en=Qe.sibling;Qe.sibling=null,Qe=en}while(Qe!==null)}}Xe=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,Xe=T;else e:for(;Xe!==null;){if(_=Xe,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:vo(9,_,_.return)}var Z=_.sibling;if(Z!==null){Z.return=_.return,Xe=Z;break e}Xe=_.return}}var j=n.current;for(Xe=j;Xe!==null;){T=Xe;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,Xe=ee;else e:for(T=j;Xe!==null;){if(F=Xe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Ll(9,F)}}catch(Ze){Zt(F,F.return,Ze)}if(F===T){Xe=null;break e}var Ce=F.sibling;if(Ce!==null){Ce.return=F.return,Xe=Ce;break e}Xe=F.return}}if(Pt=p,Ur(),ut&&typeof ut.onPostCommitFiberRoot=="function")try{ut.onPostCommitFiberRoot(_t,n)}catch{}d=!0}return d}finally{It=l,fi.transition=r}}return!1}function Jm(n,r,l){r=Qs(l,r),r=vm(n,r,1),n=Fr(n,r,1),r=Un(),n!==null&&(Hn(n,1,r),Xn(n,r))}function Zt(n,r,l){if(n.tag===3)Jm(n,n,l);else for(;r!==null;){if(r.tag===3){Jm(r,n,l);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Br===null||!Br.has(d))){n=Qs(l,n),n=_m(r,n,1),r=Fr(r,n,1),n=Un(),r!==null&&(Hn(r,1,n),Xn(r,n));break}}r=r.return}}function lx(n,r,l){var d=n.pingCache;d!==null&&d.delete(r),r=Un(),n.pingedLanes|=n.suspendedLanes&l,hn===n&&(vn&l)===l&&(an===4||an===3&&(vn&130023424)===vn&&500>re()-od?gs(n,0):ad|=l),Xn(n,r)}function eg(n,r){r===0&&((n.mode&1)===0?r=1:(r=Zn,Zn<<=1,(Zn&130023424)===0&&(Zn=4194304)));var l=Un();n=sr(n,r),n!==null&&(Hn(n,r,l),Xn(n,l))}function cx(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),eg(n,l)}function ux(n,r){var l=0;switch(n.tag){case 13:var d=n.stateNode,p=n.memoizedState;p!==null&&(l=p.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),eg(n,l)}var tg;tg=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||Vn.current)jn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return jn=!1,$_(n,r,l);jn=(n.flags&131072)!==0}else jn=!1,Wt&&(r.flags&1048576)!==0&&Ip(r,pl,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;Cl(n,r),n=r.pendingProps;var p=Vs(r,Mn.current);Ks(r,l),p=Ou(null,r,d,n,p,l);var _=Bu();return r.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Gn(d)?(_=!0,dl(r)):_=!1,r.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Lu(r),p.updater=Al,r.stateNode=p,p._reactInternals=r,Wu(r,d,n,l),r=Yu(null,r,d,!0,_,l)):(r.tag=0,Wt&&_&&yu(r),In(null,r,p,l),r=r.child),r;case 16:d=r.elementType;e:{switch(Cl(n,r),n=r.pendingProps,p=d._init,d=p(d._payload),r.type=d,p=r.tag=hx(d),n=Ai(d,n),p){case 0:r=Ku(null,r,d,n,l);break e;case 1:r=Am(null,r,d,n,l);break e;case 11:r=Sm(null,r,d,n,l);break e;case 14:r=Mm(null,r,d,Ai(d.type,n),l);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:Ai(d,p),Ku(n,r,d,p,l);case 1:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:Ai(d,p),Am(n,r,d,p,l);case 3:e:{if(Rm(r),n===null)throw Error(t(387));d=r.pendingProps,_=r.memoizedState,p=_.element,Gp(n,r),bl(r,d,null,l);var T=r.memoizedState;if(d=T.element,_.isDehydrated)if(_={element:d,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=_,r.memoizedState=_,r.flags&256){p=Qs(Error(t(423)),r),r=Cm(n,r,d,l,p);break e}else if(d!==p){p=Qs(Error(t(424)),r),r=Cm(n,r,d,l,p);break e}else for(ni=Dr(r.stateNode.containerInfo.firstChild),ti=r,Wt=!0,wi=null,l=Hp(r,null,d,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ws(),d===p){r=or(n,r,l);break e}In(n,r,d,l)}r=r.child}return r;case 5:return Xp(r),n===null&&Eu(r),d=r.type,p=r.pendingProps,_=n!==null?n.memoizedProps:null,T=p.children,mu(d,p)?T=null:_!==null&&mu(d,_)&&(r.flags|=32),wm(n,r),In(n,r,T,l),r.child;case 6:return n===null&&Eu(r),null;case 13:return Pm(n,r,l);case 4:return Du(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=Xs(r,null,d,l):In(n,r,d,l),r.child;case 11:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:Ai(d,p),Sm(n,r,d,p,l);case 7:return In(n,r,r.pendingProps,l),r.child;case 8:return In(n,r,r.pendingProps.children,l),r.child;case 12:return In(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(d=r.type._context,p=r.pendingProps,_=r.memoizedProps,T=p.value,Ht(vl,d._currentValue),d._currentValue=T,_!==null)if(Ti(_.value,T)){if(_.children===p.children&&!Vn.current){r=or(n,r,l);break e}}else for(_=r.child,_!==null&&(_.return=r);_!==null;){var F=_.dependencies;if(F!==null){T=_.child;for(var H=F.firstContext;H!==null;){if(H.context===d){if(_.tag===1){H=ar(-1,l&-l),H.tag=2;var se=_.updateQueue;if(se!==null){se=se.shared;var Se=se.pending;Se===null?H.next=H:(H.next=Se.next,Se.next=H),se.pending=H}}_.lanes|=l,H=_.alternate,H!==null&&(H.lanes|=l),Cu(_.return,l,r),F.lanes|=l;break}H=H.next}}else if(_.tag===10)T=_.type===r.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=l,F=T.alternate,F!==null&&(F.lanes|=l),Cu(T,l,r),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===r){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}In(n,r,p.children,l),r=r.child}return r;case 9:return p=r.type,d=r.pendingProps.children,Ks(r,l),p=di(p),d=d(p),r.flags|=1,In(n,r,d,l),r.child;case 14:return d=r.type,p=Ai(d,r.pendingProps),p=Ai(d.type,p),Mm(n,r,d,p,l);case 15:return Em(n,r,r.type,r.pendingProps,l);case 17:return d=r.type,p=r.pendingProps,p=r.elementType===d?p:Ai(d,p),Cl(n,r),r.tag=1,Gn(d)?(n=!0,dl(r)):n=!1,Ks(r,l),mm(r,d,p),Wu(r,d,p,l),Yu(null,r,d,!0,n,l);case 19:return Dm(n,r,l);case 22:return Tm(n,r,l)}throw Error(t(156,r.tag))};function ng(n,r){return ne(n,r)}function dx(n,r,l,d){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,r,l,d){return new dx(n,r,l,d)}function md(n){return n=n.prototype,!(!n||!n.isReactComponent)}function hx(n){if(typeof n=="function")return md(n)?1:0;if(n!=null){if(n=n.$$typeof,n===$)return 11;if(n===ce)return 14}return 2}function Gr(n,r){var l=n.alternate;return l===null?(l=pi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function zl(n,r,l,d,p,_){var T=2;if(d=n,typeof n=="function")md(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case N:return _s(l.children,p,_,r);case B:T=8,p|=8;break;case P:return n=pi(12,l,r,p|2),n.elementType=P,n.lanes=_,n;case Q:return n=pi(13,l,r,p),n.elementType=Q,n.lanes=_,n;case te:return n=pi(19,l,r,p),n.elementType=te,n.lanes=_,n;case oe:return Hl(l,p,_,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:T=10;break e;case U:T=9;break e;case $:T=11;break e;case ce:T=14;break e;case le:T=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=pi(T,l,r,p),r.elementType=n,r.type=d,r.lanes=_,r}function _s(n,r,l,d){return n=pi(7,n,d,r),n.lanes=l,n}function Hl(n,r,l,d){return n=pi(22,n,d,r),n.elementType=oe,n.lanes=l,n.stateNode={isHidden:!1},n}function gd(n,r,l){return n=pi(6,n,null,r),n.lanes=l,n}function vd(n,r,l){return r=pi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function fx(n,r,l,d,p){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=li(0),this.expirationTimes=li(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=li(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function _d(n,r,l,d,p,_,T,F,H){return n=new fx(n,r,l,F,H),r===1?(r=1,_===!0&&(r|=8)):r=0,_=pi(3,null,null,r),n.current=_,_.stateNode=n,_.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lu(_),n}function px(n,r,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:d==null?null:""+d,children:n,containerInfo:r,implementation:l}}function ig(n){if(!n)return Ir;n=n._reactInternals;e:{if($n(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Gn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Gn(l))return Lp(n,l,r)}return r}function rg(n,r,l,d,p,_,T,F,H){return n=_d(l,d,!0,n,p,_,T,F,H),n.context=ig(null),l=n.current,d=Un(),p=Hr(l),_=ar(d,p),_.callback=r??null,Fr(l,_,p),n.current.lanes=p,Hn(n,p,d),Xn(n,d),n}function Vl(n,r,l,d){var p=r.current,_=Un(),T=Hr(p);return l=ig(l),r.context===null?r.context=l:r.pendingContext=l,r=ar(_,T),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=Fr(p,r,T),n!==null&&(Pi(n,p,T,_),xl(n,p,T)),T}function Gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function sg(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function xd(n,r){sg(n,r),(n=n.alternate)&&sg(n,r)}function mx(){return null}var ag=typeof reportError=="function"?reportError:function(n){console.error(n)};function bd(n){this._internalRoot=n}jl.prototype.render=bd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Vl(n,r,null,null)},jl.prototype.unmount=bd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;ms(function(){Vl(null,n,null,null)}),r[tr]=null}};function jl(n){this._internalRoot=n}jl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Gf();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Cr.length&&r!==0&&r<Cr[l].priority;l++);Cr.splice(l,0,n),l===0&&Xf(n)}};function yd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Wl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function og(){}function gx(n,r,l,d,p){if(p){if(typeof d=="function"){var _=d;d=function(){var se=Gl(T);_.call(se)}}var T=rg(r,d,n,0,null,!1,!1,"",og);return n._reactRootContainer=T,n[tr]=T.current,io(n.nodeType===8?n.parentNode:n),ms(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof d=="function"){var F=d;d=function(){var se=Gl(H);F.call(se)}}var H=_d(n,0,!1,null,null,!1,!1,"",og);return n._reactRootContainer=H,n[tr]=H.current,io(n.nodeType===8?n.parentNode:n),ms(function(){Vl(r,H,l,d)}),H}function Xl(n,r,l,d,p){var _=l._reactRootContainer;if(_){var T=_;if(typeof p=="function"){var F=p;p=function(){var H=Gl(T);F.call(H)}}Vl(r,T,n,p)}else T=gx(l,r,n,p,d);return Gl(T)}Hf=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=jt(r.pendingLanes);l!==0&&(Wc(r,l|1),Xn(r,re()),(Pt&6)===0&&(Js=re()+500,Ur()))}break;case 13:ms(function(){var d=sr(n,1);if(d!==null){var p=Un();Pi(d,n,1,p)}}),xd(n,1)}},Xc=function(n){if(n.tag===13){var r=sr(n,134217728);if(r!==null){var l=Un();Pi(r,n,134217728,l)}xd(n,134217728)}},Vf=function(n){if(n.tag===13){var r=Hr(n),l=sr(n,r);if(l!==null){var d=Un();Pi(l,n,r,d)}xd(n,r)}},Gf=function(){return It},jf=function(n,r){var l=It;try{return It=n,r()}finally{It=l}},Le=function(n,r,l){switch(r){case"input":if(ht(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var d=l[r];if(d!==n&&d.form===n.form){var p=cl(d);if(!p)throw Error(t(90));mt(d),ht(d,p)}}}break;case"textarea":fe(n,l);break;case"select":r=l.value,r!=null&&I(n,!!l.multiple,r,!1)}},Ot=hd,$t=ms;var vx={usingClientEntryPoint:!1,Events:[ao,zs,cl,ke,ct,hd]},yo={findFiberByHostInstance:os,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_x={bundleType:yo.bundleType,version:yo.version,rendererPackageName:yo.rendererPackageName,rendererConfig:yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:M.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:yo.findFiberByHostInstance||mx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{_t=ql.inject(_x),ut=ql}catch{}}return qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,qn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yd(r))throw Error(t(200));return px(n,r,null,l)},qn.createRoot=function(n,r){if(!yd(n))throw Error(t(299));var l=!1,d="",p=ag;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(p=r.onRecoverableError)),r=_d(n,1,!1,null,null,l,!1,d,p),n[tr]=r.current,io(n.nodeType===8?n.parentNode:n),new bd(r)},qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(r),n=n===null?null:n.stateNode,n},qn.flushSync=function(n){return ms(n)},qn.hydrate=function(n,r,l){if(!Wl(r))throw Error(t(200));return Xl(null,n,r,!0,l)},qn.hydrateRoot=function(n,r,l){if(!yd(n))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,p=!1,_="",T=ag;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(_=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=rg(r,null,n,1,l??null,p,!1,_,T),n[tr]=r.current,io(n),d)for(n=0;n<d.length;n++)l=d[n],p=l._getVersion,p=p(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,p]:r.mutableSourceEagerHydrationData.push(l,p);return new jl(r)},qn.render=function(n,r,l){if(!Wl(r))throw Error(t(200));return Xl(null,n,r,!1,l)},qn.unmountComponentAtNode=function(n){if(!Wl(n))throw Error(t(40));return n._reactRootContainer?(ms(function(){Xl(null,null,n,!1,function(){n._reactRootContainer=null,n[tr]=null})}),!0):!1},qn.unstable_batchedUpdates=hd,qn.unstable_renderSubtreeIntoContainer=function(n,r,l,d){if(!Wl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Xl(n,r,l,!1,d)},qn.version="18.3.1-next-f1338f8080-20240426",qn}var mg;function Cx(){if(mg)return Ed.exports;mg=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Ed.exports=Rx(),Ed.exports}var gg;function Px(){if(gg)return Kl;gg=1;var a=Cx();return Kl.createRoot=a.createRoot,Kl.hydrateRoot=a.hydrateRoot,Kl}var Lx=Px();const Dx=Kv(Lx),va={codename:"AETHER.LAB（代号：凌光）",targetTier:"生产人员（免试标直通规格） & 同步竞选【评估专家】",onlinePortfolioUrl:"https://0417-sins.github.io/aether-3d-vibe-portfolio/",githubRepoUrl:"https://github.com/0417-sins/aether-3d-vibe-portfolio",bioSummary:"立足数字媒体艺术的构图、色彩冷暖光比与 PBR 物理材质直觉，结合 Agent 协同编程（Vibe Coding）、自研领域 Skill 与 Text-to-3D（Tripo MCP）跨模态管线，专注于将自然语言转化为兼具电影级光影质感与可玩闭环的 Web3D 复杂交互体验，并沉淀可量化的生成式代码/3D 质量评测 Rubrics。"},Ad=[{id:"lumina-sanctuary",indexLabel:"REPRESENTATIVE WORK 01 · 3D 主方向旗舰作",title:"琉璃幻境：浮空星象仪与生态光影沙盒",enTitle:"Lumina Sanctuary: Interactive 3D Diorama & Light-Puzzle Sandbox",trackBadge:"3D 复杂场景与材质探索 × Game 可玩解谜闭环",briefAndHighlights:"针对 AI 生成 3D 内容普遍存在的「孤立单体白模、缺乏空间层次、PBR 材质塑料感、只有静态展示无可玩交互」四大痛点，结合 Tripo 3D MCP 核心资产生成与 Three.js 自定义着色器，打造了一座三层立体浮空微缩星象遗迹沙盒。作品内置「TA 材质与光影对比实验室」与「棱镜寻光解谜唤醒机制」，完整呈现从玄武岩石化态到通透琉璃流光态的动态材质蜕变。",highlightsList:["跨模态复杂场景组装：融合 Tripo HD v3.1 生成的古法黄铜星象仪 PBR 核心资产 (.glb)、三层浮空环岛、GLSL 焦散折射水体与 1400+ 实例化萤火粒子；","内置 TA 材质与光影对比实验室：支持「拓扑线框 / 素描白模 (Clay) / AI 直出基础贴图 / 美术精修完整 PBR+Bloom」四态一键切换及晨曦、正午、极夜三套戏剧布光实时调参；","完整可玩解谜 Demo 闭环：玩家旋转 3 座光学琉璃导光棱镜校准折射光路，汇聚点亮中央星象核心，触发全局波动流光材质蜕变与 4 机位电影漫游镜头；","现场内置 V1 初版白模 / V2 原始资产接入 / V3 美术导演精修三阶段实时引擎切换，100% 透明还原 Vibe Coding 迭代演进真相。"],liveRouteHash:"#/work/lumina-sanctuary",repoUrlPlaceholder:"src/works/lumina-sanctuary/ (含完整 GLSL 水体焦散着色器与 Tripo GLB 归一化管线)",modelsUsed:"代码与场景架构生成：Gemini 4 Carbon (High) ｜ 核心 3D 资产生成：Tripo 3D HD v3.1-20260211 (PBR + Delight 去烘焙光模式)",toolsAndAgents:["Google Antigravity Agent IDE","Tripo Studio 3D MCP (tripo_text_to_model / tripo_export_model)","自研 Skill: web3d-art-director","自研 Skill: vibe-3d-rubrics-evaluator","Three.js + EffectComposer (UnrealBloomPass)","Custom GLSL Water Caustics Shader"],skillWorkflowSteps:[{step:"01. 注入自研美术导演 Skill 锚定世界观",actor:"Skill: web3d-art-director",detail:"加载视觉风格锚点契约（深靛蓝 #070B19 / 鎏金黄铜 #D8B258 / 能量青碧 #4FFFB0，3:1 冷暖光比）与三层立体构图规范，防止多轮对话色彩与比例尺漂移。"},{step:"02. 调用 Tripo MCP 生成核心星象仪 PBR 模型",actor:"MCP: Tripo 3D HD v3.1",detail:"通过自然语言指令开启 pbr=true 与 delight=true 生成无阴影污染的古法黄铜星象遗迹主体，导出 Meshopt 压缩 .glb 资产至 public/models/astrolabe_core.glb。"},{step:"03. V1→V2 复杂场景构建与包围盒自动归一化",actor:"Agent + Three.js Engine",detail:"编写 Box3 自动居中缩放与地面吸附管线，搭建三层浮空碎岛、公转黄铜星轨环、自定义 GLSL 菲涅尔焦散水面与实例化萤火微粒系统。"},{step:"04. V3 数媒美术精修、TA 检视面板与棱镜解谜闭环",actor:"Human Art Direction + Rubrics Skill",detail:"依据评测 Skill 查验 V2 直出短板，重映射玻璃透射 (transmission: 0.92, IOR: 1.52) 与黄铜清漆层，校准 Bloom 阈值消除过曝，并完成三棱镜导光解谜与电影机位插值。"}],interactionMethod:"Agent 多轮结构化指令对话 + MCP 跨模态 3D 资产直连生成 + 画面内置 TA 材质/光影实时调试面板视觉反馈闭环",corePrompts:[{phase:"阶段一：Tripo 3D MCP 核心资产生成 Prompt",prompt:'Ancient fantasy celestial astrolabe monument shrine, forged aged burnished brass rings and gears surrounding a levitating glowing translucent cyan-emerald crystal core, mounted on an engraved weathered dark basalt octagonal pedestal, intricate fantasy architectural relic, high craft game-ready 3D asset (params: family="hd", model_version="v3.1-20260211", texture=true, pbr=true, delight=true, face_limit=45000)'},{phase:"阶段二：遵循 web3d-art-director Skill 组装复杂生态场景",prompt:"请严格调用并遵循 .agents/skills/web3d-art-director/SKILL.md 中的【三层立体空间构图法则】与【PBR材质阶梯规范】，构建《琉璃幻境》Web3D 场景：1) 加载 public/models/astrolabe_core.glb 并用 Box3 自动归一化高度至 3.4m 居中吸附祭坛，同时提供高精度程序化星象仪无缝增强结构；2) 中景构建自定义 GLSL 焦散折射波纹水池与 3 座可交互旋转的光学琉璃导光棱镜塔；3) 远景构建环绕浮空碎岛群、公转星轨环与 1400 颗 GPU 实例化漂浮萤火粒子；4) 暴露 Wireframe / Clay AO / Raw AI Base / Art-Directed PBR 四种渲染检视通道。"},{phase:"阶段三：可玩解谜核心循环与电影运镜调优 Prompt",prompt:"在静态光影场景基础上加入完整可玩解谜闭环（对齐 Game 可玩 Demo 标准）：初始将外围 3 座导光棱镜设为偏移角度，遗迹处于「休眠玄武岩态」；支持玩家点击棱镜或 HUD 按钮以 60° 步进旋转校准光束，当 3 道折射激光全部锁定中央星象仪时，触发从中心向外扩散的水面能量波与琉璃材质自发光唤醒动画，并支持全景建立镜头、核心特写、水面低机位仰视 4 组阻尼平滑电影机位切换。"}],humanModificationRatio:{aiPercent:78,humanPercent:22,breakdown:[{category:"跨模型包围盒与 Meshopt 解码修复 (6%)",detail:"Tripo 导出的 GLB 默认启用 EXT_meshopt_compression 且局部材质粗糙度偏高；人工指示接入 MeshoptDecoder 并遍历 Mesh 重映射金属/晶体通道参数，消除模型偏灰塑料感。"},{category:"数媒戏剧化冷暖光比与 Bloom 阈值校准 (9%)",detail:"AI 初版平行光与辉光导致亮部晶体死白过曝（V2 痛点）；人工按 3:1 光比精细调整暖珀主光、冰蓝背光轮廓光角度，并将 UnrealBloomPass 阈值收紧至 0.78、强度降至 0.48。"},{category:"镜头构图极角限制与解谜光束反馈微调 (7%)",detail:"限制 OrbitControls 最大俯仰角防止穿入水面底部，调优相机 Slerp 过渡阻尼系数至 0.055，并为导光棱镜增加对准瞬间的色彩脉冲与粒子加速反馈。"}]},iterations:[{stage:"V1",label:"V1 初版空间占位与默认光照",summary:"验证三层空间坐标与棱镜方位布局，使用基础几何体与单一环境平行光。",promptExcerpt:"搭建浮空圆形祭坛与三座棱镜柱的基础空间布局原型，验证相机视角与比例尺。",aiOutputNotes:"快速生成了正确的空间拓扑，但材质全为单调漫反射，水面无折射，缺乏艺术氛围（Rubrics 评测仅 52 分）。",humanFixNotes:"确认 1:1 米制比例合理后，引入 web3d-art-director Skill 启动资产升级与着色器迭代。",imageUrl:"./captures/lumina-v1.png",rubricScore:52},{stage:"V2",label:"V2 接入 Tripo 3D 资产与基础水体",summary:"合入 Tripo PBR 星象仪模型与波纹水面，但未经美术导演光比与透射精修。",promptExcerpt:"接入 Tripo 生成的 astrolabe_core.glb 模型，添加环绕碎岛地形与水面网格。",aiOutputNotes:"复杂场景结构成型，但环境光过平导致金属与岩石区分度不足，且缺乏可玩目标感（Rubrics 评测 73 分）。",humanFixNotes:"诊断出“环境光冲淡暗部对比”与“缺乏玻璃透射 IOR”两大美术短板，进入 V3 定向精修。",imageUrl:"./captures/lumina-v2.png",rubricScore:73},{stage:"V3",label:"V3 美术导演精修终态 + 可玩解谜闭环",summary:"完整应用 3:1 冷暖戏剧布光、GLSL 水体焦散、光学琉璃透射、TA 四态检视实验室与棱镜寻光解谜。",promptExcerpt:"注入美术导演光影参数、GLSL 细胞焦散水体、UnrealBloom 阈值控制以及三棱镜导光唤醒状态机。",aiOutputNotes:"材质层次、电影感大气雾效与交互可玩闭环全面达标（Rubrics 评测跃升至 95 分标杆级）。",humanFixNotes:"微调三套预设灯光色温与解谜通关瞬间的水波扩散速度曲线，定版交付。",imageUrl:"./captures/lumina-v3.png",rubricScore:95}]},{id:"chrono-loom",indexLabel:"REPRESENTATIVE WORK 02 · CREATIVE WEB 跨界作",title:"声波织物：生成式虹彩流体与空间音律画布",enTitle:"Chrono Loom: Generative Thin-Film Shader & Audio-Reactive Sculpture",trackBadge:"Creative Web 生成式视觉艺术 × 实时音画交互",briefAndHighlights:"直击 Web 方向最常见淘汰红线——“太实用，没有一点儿 creative”。摒弃传统网页卡片堆砌，以自定义 GLSL 3D Simplex 流场顶点形变、Inigo Quilez 薄膜干涉光谱片元着色器（Thin-Film Iridescence）结合零外部依赖的 Web Audio API 五声音阶空间合成器，创造出如同液态丝绸与水银雕塑般随指尖轨迹呼吸发声的数字艺术装置，并支持一键生成展览级数字艺术签章海报。",highlightsList:["纯正底层 Shader 生成艺术：顶点着色器通过有限差分实时重构动态变形曲面法线，使片元着色器的薄膜干涉虹彩高光严丝合缝贴合每一道流体波峰；","零音频文件程序化音画通感：原生 Web Audio API 实时合成 D 大调空灵五声泛音与低通滤波铺底，鼠标划动曲率与速度直接编织空间和弦；","4 套数字艺术展览美学母题：支持「极光丝绸」「液态水银」「黑曜石熔金」「深海生物光」四套光谱材质一键切换，开放流场复杂度、表面张力与虹彩强度实时调制；","内置生成式艺术藏品快照导出：可将当前随机流场瞬间连同着色器参数、时间戳合成为高清展览签章海报 PNG 下载留存。"],liveRouteHash:"#/work/chrono-loom",repoUrlPlaceholder:"src/works/chrono-loom/ (含自定义 GLSL 有限差分法线重构与 Web Audio 五声合成器)",modelsUsed:"着色器数学推导与交互架构生成：Gemini 4 Carbon (High)",toolsAndAgents:["Google Antigravity Agent IDE","自研 Skill: web3d-art-director","Three.js Custom ShaderMaterial (GLSL ES 3.0)","Native Web Audio API Synthesizer","HTML5 Canvas 2D Poster Compositor"],skillWorkflowSteps:[{step:"01. 算法原型生成（3D 噪声流场形变）",actor:"Agent + GLSL Vertex Shader",detail:"在高细分二十面体网格上构建双层异向滚动的 3D Simplex 噪声场，并耦合鼠标二维投影高斯引力势能。"},{step:"02. 有限差分法线重构与薄膜干涉着色",actor:"Human TA Prompt + Fragment Shader",detail:"解决顶点位移后原始法线失真导致的“高光僵死”问题，在 Shader 内通过切空间采样重构曲面法线并接入余弦光谱干涉公式。"},{step:"03. Web Audio 空间五声音阶映射与海报合成器",actor:"Agent + Web Audio API",detail:"构建双振荡器 Ambient Drone 与泛音拨弦包络，绑定指针加速度触发五声和弦，并实现带参数签章的 Canvas 海报导出。"}],interactionMethod:"自然语言数学/美学描述驱动 Shader 迭代 + 实时流场参数滑杆调制 + 音画交互体验闭环校准",corePrompts:[{phase:"阶段一：有限差分法线重构与薄膜干涉 GLSL 核心 Prompt",prompt:"编写一套具有数字艺术馆质感的自定义 GLSL Vertex & Fragment Shader：1) 在细分度为 96 的 IcosahedronGeometry 上使用双层 3D Simplex Noise 结合鼠标引力场 uPointer 进行有机流体顶点位移；2) 必须在顶点着色器中使用切向量有限差分（eps=0.035）重新计算位移后的真实曲面法线，禁止直接使用静态原始 normal；3) 片元着色器基于菲涅尔视角项与位移高度驱动余弦薄膜干涉光谱（Thin-Film Iridescence），叠加双光源 Blinn-Phong 锐利丝绸高光。"},{phase:"阶段二：Web Audio 程序化五声合成与展览海报导出 Prompt",prompt:"不依赖任何外部 mp3 音频文件，使用原生 Web Audio API 编写 ProceduralAmbientSynth 类：底层用 D3+A3 微失谐双振荡器经低通滤波器营造温暖空间铺底，鼠标移动速度实时调制滤波器截止频率（260Hz-1800Hz），当划动速度超过阈值时按横坐标映射触发 D 大调五声音阶泛音钟声；同时实现「生成展览海报快照」功能，将 WebGL 当前帧与作品标题、Shader 参数自动排版输出为高清 PNG。"}],humanModificationRatio:{aiPercent:82,humanPercent:18,breakdown:[{category:"Shader 切空间法线翻转边界修复 (7%)",detail:"有限差分叉乘在球体极点偶发法线朝内翻转导致局部黑斑；人工增加 dot(displacedNormal, normal) < 0 符号校验予以根治。"},{category:"四套光谱调色盘艺术审美校准 (6%)",detail:"压低基础漫反射饱和度、抬高菲涅尔边缘虹彩权重，使液态金属与丝绸暗部更具深邃画廊质感而非廉价霓虹高饱和色块。"},{category:"浏览器音频自动播放策略与包络柔化 (5%)",detail:"处理 AudioContext 首次交互解锁逻辑，将泛音起音时间设为 25ms 线性爬升与 1.65s 指数衰减，彻底消除数字爆音（Click Noise）。"}]},iterations:[{stage:"V1",label:"V1 基础球体顶点噪波原型",summary:"仅实现顶点位移但沿用原始球面法线，单色漫反射外观呆板。",promptExcerpt:"创建一个随时间噪波起伏的 3D 球体网格并响应鼠标位置。",aiOutputNotes:"轮廓有起伏，但表面内部高光完全不随波峰变化，像贴了静态阴影的气球（Rubrics 评测 56 分）。",humanFixNotes:"敏锐指出顶点着色器位移后必须通过切平面有限差分重算法线。",imageUrl:"./captures/loom-v1.png",rubricScore:56},{stage:"V2",label:"V2 法线重构与双色渐变材质",summary:"修复动态曲面法线并加入高度双色混合，立体雕塑感显著增强。",promptExcerpt:"用切向量采样重构动态法线，并按凹凸高度混合深蓝与青碧双色。",aiOutputNotes:"液体雕塑凹凸光影正确了，但视觉上仍偏常规渐变，缺少惊艳的艺术张力与听觉维度（Rubrics 评测 76 分）。",humanFixNotes:"决定引入光学薄膜干涉余弦光谱公式与 Web Audio 五声音阶空间合成器。",imageUrl:"./captures/loom-v2.png",rubricScore:76},{stage:"V3",label:"V3 薄膜干涉虹彩终态 + 空间音律与海报签章",summary:"四套画廊级光谱母题、丝滑指针涟漪、五声和弦音画通感与一键数字艺术海报生成。",promptExcerpt:"接入 Thin-Film Iridescence 光谱干涉、双高光丝绸反射、五声音阶实时调制与展览海报合成导出。",aiOutputNotes:"达到 Awwwards / 数字艺术展级别的视听交互完整度（Rubrics 评测 94 分）。",humanFixNotes:"精调阻尼跟随系数与音频包络曲线，确保慢划空灵、快拨清脆。",imageUrl:"./captures/loom-v3.png",rubricScore:94}]}],mi={behindTheScenes:"本作品集核心突破在于打通了「自然语言创意 → 领域 Skill 美术契约 → Text-to-3D (Tripo MCP) 跨模态资产 → Three.js/GLSL 复杂环境与可玩机制 → 量化 Rubrics 反哺调优」的闭环。针对 AI 3D 创作最棘手的“外部生成模型与代码程序化环境画风割裂”难题，我提出了【去烘焙光导入 (delight=true) + 包围盒物理尺度归一化 + Three.js 物理材质层二次重映射 + 3:1 冷暖统一戏剧布光】四步融合法，使 AI 生成的星象仪模型与自定义焦散水体浑然一体。",reviewAndDeconstructionExperience:[{title:"Text-to-3D 资产生成连贯性与工程可用性拆解",points:["烘焙阴影污染识别：多数文生 3D 默认贴图带有假高光/死黑阴影，放入 WebGL 动态光照下会产生双重阴影违和感，评测时需重点核查 Delight 去光纯净度与粗糙度贴图动态范围；","轴心与尺度漂移校准：不同模型输出的 GLB 原点常偏移几何中心且单位不统一（厘米/米混用），评测代码集成能力时必须检查是否包含 Box3 包围盒归一化与地面吸附（min.y = 0）处理；","压缩扩展兼容性：如 Tripo GLB 常采用 EXT_meshopt_compression，若大模型生成加载代码时漏配 MeshoptDecoder 会直接导致运行时崩溃（典型工程评测扣分点）。"]},{title:"大模型生成 WebGL / Three.js 代码的高频缺陷拆解（TA 评测视角）",points:["“全员塑料感”与死白过曝：模型常默认输出单一 DirectionalLight + 默认 MeshStandardMaterial(roughness=0.5)，且盲目叠加高强度 UnrealBloomPass 导致画面一片惨白；优秀生成必须区分金属/透射电介质/粗糙漫反射并控制辉光阈值；","顶点着色器法线失配：编写动态波浪或噪声形变 Shader 时，大模型极易只改 gl_Position 而忘记用有限差分重算 vNormal，导致高光静止在原球面上（代表作 02 V1→V2 重点演示了该评测项）；","资源销毁与帧率陷阱：React 组件卸载或切换路由时未 dispose Geometry/Material/WebGLRenderer，或在 useFrame 循环内每帧 new THREE.Vector3() 造成 GC 卡顿。"]}],promptCoherenceStrategy:[{pillar:"1. 视觉风格锚点词法（Lexical Style Anchors）",desc:"在 Skill 与每轮核心 Prompt 头部锁定精确色值十六进制码、色温比例（3:1 冷暖光比）与材质物理区间（IOR / Metalness / Clearcoat），杜绝跨轮对话“每改一次代码换一种画风”。"},{pillar:"2. 空间坐标与接口契约（Spatial & State Contracts）",desc:"预先固定米制坐标锚点（如水面 Y=0、主祭坛半径 R=3.2m、棱镜环半径 R=6.4m）与渲染状态枚举接口，使新增解谜逻辑或更换 GLB 资产时零穿模、零架构重构。"},{pillar:"3. Rubrics 驱动的定向差分迭代（Rubric-Guided Diff Prompting）",desc:"拒绝“做得更好看一点”式无效提示词；每轮迭代均先用 5 维 Rubrics 定位失分项（如 CP-2.2 光比不足、CP-4.1 缺少通关反馈），再下发物理参数级定向修正指令。"}],rubricsMatrix:[{id:"CP-1.1",dimension:"复杂场景构图与几何层次 (20%)",weight:8,checkpointName:"三层立体空间叙事",whatToCheck:"检查场景是否同时具备前景动态微粒/配景、中景核心主体与机关、远景环境岛屿/雾效天穹。",passCriteria:"包含 >=3 个空间层次且构图饱满；无空旷背景下的孤立单体模型。",redlineFail:"仅渲染单个孤立模型漂浮在纯色背景中（直接触发 3D 方向“只看单体不看场景”淘汰红线）。",v1Score:4,v3Score:8,maxScore:8,auditNote:"V1 仅有基础台面；V3 补齐浮空碎岛、公转星轨、焦散水面与 1400 颗萤火微粒，纵深感极强。"},{id:"CP-1.2",dimension:"复杂场景构图与几何层次 (20%)",weight:6,checkpointName:"跨资产比例尺与接触面贴合",whatToCheck:"检查外部导入 .glb 与程序化几何体的相对比例、轴心落地与穿模/法线翻转情况。",passCriteria:"Box3 自动对齐底座（min.y 贴合祭坛），无悬空、恶性穿模或黑面。",redlineFail:"模型加载失败报错、严重穿模遮挡交互主体或比例失真超过 3 倍。",v1Score:5,v3Score:6,maxScore:6,auditNote:"通过包围盒自动归一化管道，Tripo 星象仪精准坐落于八角祭坛中心。"},{id:"CP-1.3",dimension:"复杂场景构图与几何层次 (20%)",weight:6,checkpointName:"动态环境生命力",whatToCheck:"检查是否存在持续平滑运行的动态细节（水波、星环公转、粒子漂浮、能量脉动）。",passCriteria:"至少存在 2 类不同频率的自然动态元素，无僵硬卡顿。",redlineFail:"全场完全静止如死物截图。",v1Score:2,v3Score:6,maxScore:6,auditNote:"V3 同时具备星轨双轴公转、GLSL 水波焦散流动、浮岛微幅呼吸与萤火上升流。"},{id:"CP-2.1",dimension:"PBR 材质与光影艺术性 (25%)",weight:10,checkpointName:"多材质物理通道区分度",whatToCheck:"旋转视角检验金属高光、光学玻璃透射折射、粗糙玄武岩与水体菲涅尔反射的质感差异。",passCriteria:"清晰呈现 >=3 类高区分度物理材质，且支持白模/线框/PBR 通道检视更佳。",redlineFail:"全场单一默认塑料漫反射材质，无粗糙度/金属度变化。",v1Score:2,v3Score:10,maxScore:10,auditNote:"V3 涵盖清漆古铜、IOR 1.52 透射水晶、风化玄武岩与自定义焦散水体，并内置四态 TA 检视实验室。"},{id:"CP-2.2",dimension:"PBR 材质与光影艺术性 (25%)",weight:9,checkpointName:"戏剧化布光、光比与阴影质量",whatToCheck:"检查主辅光冷暖对比、受光/背光体积塑造及 PCF 柔和阴影投射。",passCriteria:"受光层次分明，暗部有环境补光细节不死黑，亮部无死白过曝。",redlineFail:"仅单一过曝 AmbientLight 导致画面无立体体积感，或漆黑一片看不清结构。",v1Score:4,v3Score:9,maxScore:9,auditNote:"V3 预设晨曦/正午/极夜三套三点戏剧布光，3:1 冷暖光比将雕塑体积感拉满。"},{id:"CP-2.3",dimension:"PBR 材质与光影艺术性 (25%)",weight:6,checkpointName:"后处理辉光控制与大气色调",whatToCheck:"检查指数雾效过渡与 UnrealBloomPass 阈值控制。",passCriteria:"辉光仅在能量晶核与激光束处柔和晕染，UI 与普通岩面清晰锐利。",redlineFail:"全屏泛白刺眼过曝。",v1Score:2,v3Score:5,maxScore:6,auditNote:"精细收紧 Bloom threshold 至 0.78，保留暗调电影质感（留 1 分余量给屏幕空间反射 SSR 扩展）。"},{id:"CP-3.1",dimension:"Prompt 遵循与风格一致性 (20%)",weight:10,checkpointName:"跨模态资产美学统一性",whatToCheck:"核验 Tripo 模型、程序化建筑、粒子色系与 HUD 界面是否归属同一视觉世界观。",passCriteria:"色彩与材质语言高度统一，无外部模型“硬贴图”割裂感。",redlineFail:"写实照片贴图与低多边形卡通色块混乱拼凑。",v1Score:6,v3Score:10,maxScore:10,auditNote:"web3d-art-director Skill 的色板锚点与二次材质增强消除了跨模型融合断层。"},{id:"CP-3.2",dimension:"Prompt 遵循与风格一致性 (20%)",weight:10,checkpointName:"多轮迭代演进连贯性",whatToCheck:"审查 V1→V2→V3 Prompt 链路是否具备清晰的增量架构与问题修复闭环。",passCriteria:"每轮变更目标可追溯、架构平稳演进无推翻重来。",redlineFail:"提示词前后矛盾或无法说明 AI 与人工各自的贡献边界。",v1Score:7,v3Score:10,maxScore:10,auditNote:"完整留存三阶段代码态切换与同机位对比截图，因果归因一目了然。"},{id:"CP-4.1",dimension:"交互可玩性与镜头语言 (20%)",weight:12,checkpointName:"可玩核心循环闭环（Game 跨界指标）",whatToCheck:"亲自操作场景机关，检查是否具备明确目标、实时操作反馈与通关状态蜕变。",passCriteria:"操作响应灵敏，完成目标后触发显著的全局视觉/音频正向奖励。",redlineFail:"仅有静态场景旋转浏览，无任何可玩交互机制（触发 Game 方向淘汰红线）。",v1Score:4,v3Score:12,maxScore:12,auditNote:"V3 棱镜旋转导光解谜逻辑清晰，汇聚三束激光唤醒星象仪时的流光波纹极具成就感。"},{id:"CP-4.2",dimension:"交互可玩性与镜头语言 (20%)",weight:8,checkpointName:"电影机位插值与操控阻尼手感",whatToCheck:"拖拽旋转缩放视角并点击预设镜头按钮，检查惯性阻尼与防穿地限制。",passCriteria:"阻尼顺滑自然，极角受限不穿帮，预设机位平滑运镜过渡。",redlineFail:"视角失控穿入地下或切换机位生硬瞬移眩晕。",v1Score:5,v3Score:7,maxScore:8,auditNote:"配置 4 组平滑插值电影镜头与自动巡航漫游开关，极角严格锁定在水面之上。"},{id:"CP-5.1",dimension:"渲染性能与工程健壮性 (15%)",weight:15,checkpointName:"零运行时报错、帧率与资源释放",whatToCheck:"检查 Console 错误日志、持续帧率表现、窗口自适应缩放与组件卸载清理。",passCriteria:"0 Error，桌面端稳定流畅运行，路由切换无 WebGL 内存泄漏。",redlineFail:"白屏崩溃、Shader 编译失败或严重卡顿低于 20 FPS。",v1Score:11,v3Score:12,maxScore:15,auditNote:"GPU Instancing 控制 DrawCall，路由切换完整执行 geometry/material/renderer dispose。"}],sampleBenchmarkTask:{taskTitle:"【3D Vibe Coding 赛题设计样卷】微缩机械温室：昼夜光能培育箱交互场景",scenarioDesc:"考察模型在「多材质玻璃/金属建筑结构 + 动态植物生长反馈 + 昼夜环境光影切换」复合场景下的代码生成与空间审美能力。",standardPrompt:"请使用 Three.js 构建一个可交互的「维多利亚风格微缩黄铜玻璃生态温室」3D 网页应用：1) 主体为八角穹顶铸铁玻璃花房（需体现玻璃半透明高光反射与铸铁框架金属质感），内部错落排布中央喷泉水池与 5 株奇幻发光植物；2) 提供「白昼晴空 / 黄昏暖阳 / 静谧萤夜」昼夜时间滑杆，联动改变太阳光高度角、色温、阴影长度及室内夜光植物自发光强度；3) 可玩交互：点击开启穹顶聚光镜为休眠花苞充能，使花苞逐级舒展绽放并释放花粉微粒。",companionAssetPack:["hero_flora_bud.glb（去烘焙光 PBR 奇幻花苞基础模型，面数 <= 25k，原点位于根部中心）","reference_palette.png（铸铁深灰 #1F242D / 暖阳金 #F5B971 / 夜光幽蓝 #5CE1E6 标准色卡）","env_studio_soft_1k.hdr（轻量环境反射贴图，用于验证玻璃与金属 PBR 反射准确性）"],keyPassGates:["玻璃穹顶不可遮挡内部植物渲染（必须正确处理 transparent 深度排序或 physical transmission）；","昼夜滑杆拖动时太阳角度、色温与室内夜光自发光必须平滑连续联动，无闪烁跳变；","花苞充能绽放必须具备可见的几何缩放/形态展开与粒子反馈闭环。"]}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uf="170",ba={ROTATE:0,DOLLY:1,PAN:2},_a={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nx=0,vg=1,Ix=2,Yv=1,Qv=2,gr=3,Mr=0,On=1,Ii=2,br=0,ya=1,Ta=2,_g=3,xg=4,Ux=5,As=100,kx=101,Fx=102,Ox=103,Bx=104,zx=200,Hx=201,Vx=202,Gx=203,gh=204,vh=205,jx=206,Wx=207,Xx=208,qx=209,Kx=210,Yx=211,Qx=212,$x=213,Zx=214,_h=0,xh=1,bh=2,wa=3,yh=4,Sh=5,Mh=6,Eh=7,df=0,Jx=1,eb=2,ns=0,$v=1,Zv=2,Jv=3,hf=4,tb=5,e0=6,t0=7,bg="attached",nb="detached",n0=300,Aa=301,Ra=302,Th=303,wh=304,Fc=306,Ca=1e3,es=1001,Dc=1002,Bn=1003,i0=1004,Do=1005,ai=1006,Ec=1007,_r=1008,Er=1009,r0=1010,s0=1011,Bo=1012,ff=1013,Cs=1014,Fi=1015,yr=1016,pf=1017,mf=1018,Pa=1020,a0=35902,o0=1021,l0=1022,xi=1023,c0=1024,u0=1025,Sa=1026,La=1027,gf=1028,vf=1029,d0=1030,_f=1031,xf=1033,Tc=33776,wc=33777,Ac=33778,Rc=33779,Ah=35840,Rh=35841,Ch=35842,Ph=35843,Lh=36196,Dh=37492,Nh=37496,Ih=37808,Uh=37809,kh=37810,Fh=37811,Oh=37812,Bh=37813,zh=37814,Hh=37815,Vh=37816,Gh=37817,jh=37818,Wh=37819,Xh=37820,qh=37821,Cc=36492,Kh=36494,Yh=36495,h0=36283,Qh=36284,$h=36285,Zh=36286,zo=2300,Ho=2301,Rd=2302,yg=2400,Sg=2401,Mg=2402,ib=2500,rb=0,f0=1,Jh=2,sb=3200,ab=3201,bf=0,ob=1,Jr="",_n="srgb",zn="srgb-linear",Oc="linear",Ut="srgb",ta=7680,Eg=519,lb=512,cb=513,ub=514,p0=515,db=516,hb=517,fb=518,pb=519,ef=35044,Tg="300 es",xr=2e3,Nc=2001;class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wg=1234567;const Uo=Math.PI/180,Da=180/Math.PI;function Oi(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[a&255]+An[a>>8&255]+An[a>>16&255]+An[a>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function xn(a,e,t){return Math.max(e,Math.min(t,a))}function yf(a,e){return(a%e+e)%e}function mb(a,e,t,i,s){return i+(a-e)*(s-i)/(t-e)}function gb(a,e,t){return a!==e?(t-a)/(e-a):0}function ko(a,e,t){return(1-t)*a+t*e}function vb(a,e,t,i){return ko(a,e,1-Math.exp(-t*i))}function _b(a,e=1){return e-Math.abs(yf(a,e*2)-e)}function xb(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function bb(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function yb(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Sb(a,e){return a+Math.random()*(e-a)}function Mb(a){return a*(.5-Math.random())}function Eb(a){a!==void 0&&(wg=a);let e=wg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tb(a){return a*Uo}function wb(a){return a*Da}function Ab(a){return(a&a-1)===0&&a!==0}function Rb(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Cb(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Pb(a,e,t,i,s){const o=Math.cos,c=Math.sin,u=o(t/2),h=c(t/2),f=o((e+i)/2),m=c((e+i)/2),g=o((e-i)/2),v=c((e-i)/2),b=o((i-e)/2),S=c((i-e)/2);switch(s){case"XYX":a.set(u*m,h*g,h*v,u*f);break;case"YZY":a.set(h*v,u*m,h*g,u*f);break;case"ZXZ":a.set(h*g,h*v,u*m,u*f);break;case"XZX":a.set(u*m,h*S,h*b,u*f);break;case"YXY":a.set(h*b,u*m,h*S,u*f);break;case"ZYZ":a.set(h*S,h*b,u*m,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function kt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Vo={DEG2RAD:Uo,RAD2DEG:Da,generateUUID:Oi,clamp:xn,euclideanModulo:yf,mapLinear:mb,inverseLerp:gb,lerp:ko,damp:vb,pingpong:_b,smoothstep:xb,smootherstep:bb,randInt:yb,randFloat:Sb,randFloatSpread:Mb,seededRandom:Eb,degToRad:Tb,radToDeg:wb,isPowerOfTwo:Ab,ceilPowerOfTwo:Rb,floorPowerOfTwo:Cb,setQuaternionFromProperEuler:Pb,normalize:kt,denormalize:Ui};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*i-c*s+e.x,this.y=o*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xt{constructor(e,t,i,s,o,c,u,h,f){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,c,u,h,f)}set(e,t,i,s,o,c,u,h,f){const m=this.elements;return m[0]=e,m[1]=s,m[2]=u,m[3]=t,m[4]=o,m[5]=h,m[6]=i,m[7]=c,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,c=i[0],u=i[3],h=i[6],f=i[1],m=i[4],g=i[7],v=i[2],b=i[5],S=i[8],E=s[0],y=s[3],x=s[6],C=s[1],L=s[4],M=s[7],z=s[2],k=s[5],N=s[8];return o[0]=c*E+u*C+h*z,o[3]=c*y+u*L+h*k,o[6]=c*x+u*M+h*N,o[1]=f*E+m*C+g*z,o[4]=f*y+m*L+g*k,o[7]=f*x+m*M+g*N,o[2]=v*E+b*C+S*z,o[5]=v*y+b*L+S*k,o[8]=v*x+b*M+S*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],h=e[6],f=e[7],m=e[8];return t*c*m-t*u*f-i*o*m+i*u*h+s*o*f-s*c*h}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],h=e[6],f=e[7],m=e[8],g=m*c-u*f,v=u*h-m*o,b=f*o-c*h,S=t*g+i*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=g*E,e[1]=(s*f-m*i)*E,e[2]=(u*i-s*c)*E,e[3]=v*E,e[4]=(m*t-s*h)*E,e[5]=(s*o-u*t)*E,e[6]=b*E,e[7]=(i*h-f*t)*E,e[8]=(c*t-i*o)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,c,u){const h=Math.cos(o),f=Math.sin(o);return this.set(i*h,i*f,-i*(h*c+f*u)+c+e,-s*f,s*h,-s*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Cd.makeScale(e,t)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new xt;function m0(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Go(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Lb(){const a=Go("canvas");return a.style.display="block",a}const Ag={};function No(a){a in Ag||(Ag[a]=!0,console.warn(a))}function Db(a,e,t){return new Promise(function(i,s){function o(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function Nb(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ib(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wt={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(a.r=Sr(a.r),a.g=Sr(a.g),a.b=Sr(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(a.r=Ma(a.r),a.g=Ma(a.g),a.b=Ma(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Jr?Oc:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Sr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ma(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Rg=[.64,.33,.3,.6,.15,.06],Cg=[.2126,.7152,.0722],Pg=[.3127,.329],Lg=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt.define({[zn]:{primaries:Rg,whitePoint:Pg,transfer:Oc,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:Cg,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:Rg,whitePoint:Pg,transfer:Ut,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:Cg,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});let na;class Ub{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{na===void 0&&(na=Go("canvas")),na.width=e.width,na.height=e.height;const i=na.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=na}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Go("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Sr(o[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kb=0;class g0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?o.push(Pd(s[c].image)):o.push(Pd(s[c]))}else o=Pd(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function Pd(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Ub.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fb=0;class ln extends Ps{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=es,s=es,o=ai,c=_r,u=xi,h=Er,f=ln.DEFAULT_ANISOTROPY,m=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=Oi(),this.name="",this.source=new g0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==n0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=n0;ln.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,i=0,s=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const h=e.elements,f=h[0],m=h[4],g=h[8],v=h[1],b=h[5],S=h[9],E=h[2],y=h[6],x=h[10];if(Math.abs(m-v)<.01&&Math.abs(g-E)<.01&&Math.abs(S-y)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+E)<.1&&Math.abs(S+y)<.1&&Math.abs(f+b+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(f+1)/2,M=(b+1)/2,z=(x+1)/2,k=(m+v)/4,N=(g+E)/4,B=(S+y)/4;return L>M&&L>z?L<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(L),s=k/i,o=N/i):M>z?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=k/s,o=B/s):z<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(z),i=N/o,s=B/o),this.set(i,s,o,t),this}let C=Math.sqrt((y-S)*(y-S)+(g-E)*(g-E)+(v-m)*(v-m));return Math.abs(C)<.001&&(C=1),this.x=(y-S)/C,this.y=(g-E)/C,this.z=(v-m)/C,this.w=Math.acos((f+b+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ob extends Ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new g0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends Ob{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class v0 extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bb extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,c,u){let h=i[s+0],f=i[s+1],m=i[s+2],g=i[s+3];const v=o[c+0],b=o[c+1],S=o[c+2],E=o[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u===1){e[t+0]=v,e[t+1]=b,e[t+2]=S,e[t+3]=E;return}if(g!==E||h!==v||f!==b||m!==S){let y=1-u;const x=h*v+f*b+m*S+g*E,C=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const z=Math.sqrt(L),k=Math.atan2(z,x*C);y=Math.sin(y*k)/z,u=Math.sin(u*k)/z}const M=u*C;if(h=h*y+v*M,f=f*y+b*M,m=m*y+S*M,g=g*y+E*M,y===1-u){const z=1/Math.sqrt(h*h+f*f+m*m+g*g);h*=z,f*=z,m*=z,g*=z}}e[t]=h,e[t+1]=f,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,o,c){const u=i[s],h=i[s+1],f=i[s+2],m=i[s+3],g=o[c],v=o[c+1],b=o[c+2],S=o[c+3];return e[t]=u*S+m*g+h*b-f*v,e[t+1]=h*S+m*v+f*g-u*b,e[t+2]=f*S+m*b+u*v-h*g,e[t+3]=m*S-u*g-h*v-f*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(i/2),m=u(s/2),g=u(o/2),v=h(i/2),b=h(s/2),S=h(o/2);switch(c){case"XYZ":this._x=v*m*g+f*b*S,this._y=f*b*g-v*m*S,this._z=f*m*S+v*b*g,this._w=f*m*g-v*b*S;break;case"YXZ":this._x=v*m*g+f*b*S,this._y=f*b*g-v*m*S,this._z=f*m*S-v*b*g,this._w=f*m*g+v*b*S;break;case"ZXY":this._x=v*m*g-f*b*S,this._y=f*b*g+v*m*S,this._z=f*m*S+v*b*g,this._w=f*m*g-v*b*S;break;case"ZYX":this._x=v*m*g-f*b*S,this._y=f*b*g+v*m*S,this._z=f*m*S-v*b*g,this._w=f*m*g+v*b*S;break;case"YZX":this._x=v*m*g+f*b*S,this._y=f*b*g+v*m*S,this._z=f*m*S-v*b*g,this._w=f*m*g-v*b*S;break;case"XZY":this._x=v*m*g-f*b*S,this._y=f*b*g-v*m*S,this._z=f*m*S+v*b*g,this._w=f*m*g+v*b*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],c=t[1],u=t[5],h=t[9],f=t[2],m=t[6],g=t[10],v=i+u+g;if(v>0){const b=.5/Math.sqrt(v+1);this._w=.25/b,this._x=(m-h)*b,this._y=(o-f)*b,this._z=(c-s)*b}else if(i>u&&i>g){const b=2*Math.sqrt(1+i-u-g);this._w=(m-h)/b,this._x=.25*b,this._y=(s+c)/b,this._z=(o+f)/b}else if(u>g){const b=2*Math.sqrt(1+u-i-g);this._w=(o-f)/b,this._x=(s+c)/b,this._y=.25*b,this._z=(h+m)/b}else{const b=2*Math.sqrt(1+g-i-u);this._w=(c-s)/b,this._x=(o+f)/b,this._y=(h+m)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,c=e._w,u=t._x,h=t._y,f=t._z,m=t._w;return this._x=i*m+c*u+s*f-o*h,this._y=s*m+c*h+o*u-i*f,this._z=o*m+c*f+i*h-s*u,this._w=c*m-i*u-s*h-o*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,o=this._z,c=this._w;let u=c*e._w+i*e._x+s*e._y+o*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=s,this._z=o,this;const h=1-u*u;if(h<=Number.EPSILON){const b=1-t;return this._w=b*c+t*this._w,this._x=b*i+t*this._x,this._y=b*s+t*this._y,this._z=b*o+t*this._z,this.normalize(),this}const f=Math.sqrt(h),m=Math.atan2(f,u),g=Math.sin((1-t)*m)/f,v=Math.sin(t*m)/f;return this._w=c*g+this._w*v,this._x=i*g+this._x*v,this._y=s*g+this._y*v,this._z=o*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,i=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ng.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ng.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,c=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*s-u*i),m=2*(u*t-o*s),g=2*(o*i-c*t);return this.x=t+h*f+c*g-u*m,this.y=i+h*m+u*f-o*g,this.z=s+h*g+o*m-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,c=t.x,u=t.y,h=t.z;return this.x=s*h-o*u,this.y=o*c-i*h,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ld=new V,Ng=new Qi;class Hi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Li):Li.fromBufferAttribute(o,c),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}const s=e.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ql.subVectors(this.max,Mo),ia.subVectors(e.a,Mo),ra.subVectors(e.b,Mo),sa.subVectors(e.c,Mo),Wr.subVectors(ra,ia),Xr.subVectors(sa,ra),xs.subVectors(ia,sa);let t=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-xs.z,xs.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,xs.z,0,-xs.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-xs.y,xs.x,0];return!Dd(t,ia,ra,sa,Ql)||(t=[1,0,0,0,1,0,0,0,1],!Dd(t,ia,ra,sa,Ql))?!1:($l.crossVectors(Wr,Xr),t=[$l.x,$l.y,$l.z],Dd(t,ia,ra,sa,Ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ur=[new V,new V,new V,new V,new V,new V,new V,new V],Li=new V,Yl=new Hi,ia=new V,ra=new V,sa=new V,Wr=new V,Xr=new V,xs=new V,Mo=new V,Ql=new V,$l=new V,bs=new V;function Dd(a,e,t,i,s){for(let o=0,c=a.length-3;o<=c;o+=3){bs.fromArray(a,o);const u=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),h=e.dot(bs),f=t.dot(bs),m=i.dot(bs);if(Math.max(-Math.max(h,f,m),Math.min(h,f,m))>u)return!1}return!0}const zb=new Hi,Eo=new V,Nd=new V;class $i{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zb.setFromPoints(e).getCenter(i);let s=0;for(let o=0,c=e.length;o<c;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);const t=Eo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Nd)),this.expandByPoint(Eo.copy(e.center).sub(Nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dr=new V,Id=new V,Zl=new V,qr=new V,Ud=new V,Jl=new V,kd=new V;class Oa{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Id.copy(e).add(t).multiplyScalar(.5),Zl.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Id);const o=e.distanceTo(t)*.5,c=-this.direction.dot(Zl),u=qr.dot(this.direction),h=-qr.dot(Zl),f=qr.lengthSq(),m=Math.abs(1-c*c);let g,v,b,S;if(m>0)if(g=c*h-u,v=c*u-h,S=o*m,g>=0)if(v>=-S)if(v<=S){const E=1/m;g*=E,v*=E,b=g*(g+c*v+2*u)+v*(c*g+v+2*h)+f}else v=o,g=Math.max(0,-(c*v+u)),b=-g*g+v*(v+2*h)+f;else v=-o,g=Math.max(0,-(c*v+u)),b=-g*g+v*(v+2*h)+f;else v<=-S?(g=Math.max(0,-(-c*o+u)),v=g>0?-o:Math.min(Math.max(-o,-h),o),b=-g*g+v*(v+2*h)+f):v<=S?(g=0,v=Math.min(Math.max(-o,-h),o),b=v*(v+2*h)+f):(g=Math.max(0,-(c*o+u)),v=g>0?o:Math.min(Math.max(-o,-h),o),b=-g*g+v*(v+2*h)+f);else v=c>0?-o:o,g=Math.max(0,-(c*v+u)),b=-g*g+v*(v+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Id).addScaledVector(Zl,v),b}intersectSphere(e,t){dr.subVectors(e.center,this.origin);const i=dr.dot(this.direction),s=dr.dot(dr)-i*i,o=e.radius*e.radius;if(s>o)return null;const c=Math.sqrt(o-s),u=i-c,h=i+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,c,u,h;const f=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return f>=0?(i=(e.min.x-v.x)*f,s=(e.max.x-v.x)*f):(i=(e.max.x-v.x)*f,s=(e.min.x-v.x)*f),m>=0?(o=(e.min.y-v.y)*m,c=(e.max.y-v.y)*m):(o=(e.max.y-v.y)*m,c=(e.min.y-v.y)*m),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(u=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(u=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),i>h||u>s)||((u>i||i!==i)&&(i=u),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,s,o){Ud.subVectors(t,e),Jl.subVectors(i,e),kd.crossVectors(Ud,Jl);let c=this.direction.dot(kd),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;qr.subVectors(this.origin,e);const h=u*this.direction.dot(Jl.crossVectors(qr,Jl));if(h<0)return null;const f=u*this.direction.dot(Ud.cross(qr));if(f<0||h+f>c)return null;const m=-u*qr.dot(kd);return m<0?null:this.at(m/c,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,s,o,c,u,h,f,m,g,v,b,S,E,y){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,c,u,h,f,m,g,v,b,S,E,y)}set(e,t,i,s,o,c,u,h,f,m,g,v,b,S,E,y){const x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=o,x[5]=c,x[9]=u,x[13]=h,x[2]=f,x[6]=m,x[10]=g,x[14]=v,x[3]=b,x[7]=S,x[11]=E,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/aa.setFromMatrixColumn(e,0).length(),o=1/aa.setFromMatrixColumn(e,1).length(),c=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,c=Math.cos(i),u=Math.sin(i),h=Math.cos(s),f=Math.sin(s),m=Math.cos(o),g=Math.sin(o);if(e.order==="XYZ"){const v=c*m,b=c*g,S=u*m,E=u*g;t[0]=h*m,t[4]=-h*g,t[8]=f,t[1]=b+S*f,t[5]=v-E*f,t[9]=-u*h,t[2]=E-v*f,t[6]=S+b*f,t[10]=c*h}else if(e.order==="YXZ"){const v=h*m,b=h*g,S=f*m,E=f*g;t[0]=v+E*u,t[4]=S*u-b,t[8]=c*f,t[1]=c*g,t[5]=c*m,t[9]=-u,t[2]=b*u-S,t[6]=E+v*u,t[10]=c*h}else if(e.order==="ZXY"){const v=h*m,b=h*g,S=f*m,E=f*g;t[0]=v-E*u,t[4]=-c*g,t[8]=S+b*u,t[1]=b+S*u,t[5]=c*m,t[9]=E-v*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const v=c*m,b=c*g,S=u*m,E=u*g;t[0]=h*m,t[4]=S*f-b,t[8]=v*f+E,t[1]=h*g,t[5]=E*f+v,t[9]=b*f-S,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const v=c*h,b=c*f,S=u*h,E=u*f;t[0]=h*m,t[4]=E-v*g,t[8]=S*g+b,t[1]=g,t[5]=c*m,t[9]=-u*m,t[2]=-f*m,t[6]=b*g+S,t[10]=v-E*g}else if(e.order==="XZY"){const v=c*h,b=c*f,S=u*h,E=u*f;t[0]=h*m,t[4]=-g,t[8]=f*m,t[1]=v*g+E,t[5]=c*m,t[9]=b*g-S,t[2]=S*g-b,t[6]=u*m,t[10]=E*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hb,e,Vb)}lookAt(e,t,i){const s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Kr.crossVectors(i,ri),Kr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Kr.crossVectors(i,ri)),Kr.normalize(),ec.crossVectors(ri,Kr),s[0]=Kr.x,s[4]=ec.x,s[8]=ri.x,s[1]=Kr.y,s[5]=ec.y,s[9]=ri.y,s[2]=Kr.z,s[6]=ec.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,c=i[0],u=i[4],h=i[8],f=i[12],m=i[1],g=i[5],v=i[9],b=i[13],S=i[2],E=i[6],y=i[10],x=i[14],C=i[3],L=i[7],M=i[11],z=i[15],k=s[0],N=s[4],B=s[8],P=s[12],A=s[1],U=s[5],$=s[9],Q=s[13],te=s[2],ce=s[6],le=s[10],oe=s[14],G=s[3],pe=s[7],ue=s[11],O=s[15];return o[0]=c*k+u*A+h*te+f*G,o[4]=c*N+u*U+h*ce+f*pe,o[8]=c*B+u*$+h*le+f*ue,o[12]=c*P+u*Q+h*oe+f*O,o[1]=m*k+g*A+v*te+b*G,o[5]=m*N+g*U+v*ce+b*pe,o[9]=m*B+g*$+v*le+b*ue,o[13]=m*P+g*Q+v*oe+b*O,o[2]=S*k+E*A+y*te+x*G,o[6]=S*N+E*U+y*ce+x*pe,o[10]=S*B+E*$+y*le+x*ue,o[14]=S*P+E*Q+y*oe+x*O,o[3]=C*k+L*A+M*te+z*G,o[7]=C*N+L*U+M*ce+z*pe,o[11]=C*B+L*$+M*le+z*ue,o[15]=C*P+L*Q+M*oe+z*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],c=e[1],u=e[5],h=e[9],f=e[13],m=e[2],g=e[6],v=e[10],b=e[14],S=e[3],E=e[7],y=e[11],x=e[15];return S*(+o*h*g-s*f*g-o*u*v+i*f*v+s*u*b-i*h*b)+E*(+t*h*b-t*f*v+o*c*v-s*c*b+s*f*m-o*h*m)+y*(+t*f*g-t*u*b-o*c*g+i*c*b+o*u*m-i*f*m)+x*(-s*u*m-t*h*g+t*u*v+s*c*g-i*c*v+i*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],h=e[6],f=e[7],m=e[8],g=e[9],v=e[10],b=e[11],S=e[12],E=e[13],y=e[14],x=e[15],C=g*y*f-E*v*f+E*h*b-u*y*b-g*h*x+u*v*x,L=S*v*f-m*y*f-S*h*b+c*y*b+m*h*x-c*v*x,M=m*E*f-S*g*f+S*u*b-c*E*b-m*u*x+c*g*x,z=S*g*h-m*E*h-S*u*v+c*E*v+m*u*y-c*g*y,k=t*C+i*L+s*M+o*z;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/k;return e[0]=C*N,e[1]=(E*v*o-g*y*o-E*s*b+i*y*b+g*s*x-i*v*x)*N,e[2]=(u*y*o-E*h*o+E*s*f-i*y*f-u*s*x+i*h*x)*N,e[3]=(g*h*o-u*v*o-g*s*f+i*v*f+u*s*b-i*h*b)*N,e[4]=L*N,e[5]=(m*y*o-S*v*o+S*s*b-t*y*b-m*s*x+t*v*x)*N,e[6]=(S*h*o-c*y*o-S*s*f+t*y*f+c*s*x-t*h*x)*N,e[7]=(c*v*o-m*h*o+m*s*f-t*v*f-c*s*b+t*h*b)*N,e[8]=M*N,e[9]=(S*g*o-m*E*o-S*i*b+t*E*b+m*i*x-t*g*x)*N,e[10]=(c*E*o-S*u*o+S*i*f-t*E*f-c*i*x+t*u*x)*N,e[11]=(m*u*o-c*g*o-m*i*f+t*g*f+c*i*b-t*u*b)*N,e[12]=z*N,e[13]=(m*E*s-S*g*s+S*i*v-t*E*v-m*i*y+t*g*y)*N,e[14]=(S*u*s-c*E*s-S*i*h+t*E*h+c*i*y-t*u*y)*N,e[15]=(c*g*s-m*u*s+m*i*h-t*g*h-c*i*v+t*u*v)*N,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,c=e.x,u=e.y,h=e.z,f=o*c,m=o*u;return this.set(f*c+i,f*u-s*h,f*h+s*u,0,f*u+s*h,m*u+i,m*h-s*c,0,f*h-s*u,m*h+s*c,o*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,c){return this.set(1,i,o,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,c=t._y,u=t._z,h=t._w,f=o+o,m=c+c,g=u+u,v=o*f,b=o*m,S=o*g,E=c*m,y=c*g,x=u*g,C=h*f,L=h*m,M=h*g,z=i.x,k=i.y,N=i.z;return s[0]=(1-(E+x))*z,s[1]=(b+M)*z,s[2]=(S-L)*z,s[3]=0,s[4]=(b-M)*k,s[5]=(1-(v+x))*k,s[6]=(y+C)*k,s[7]=0,s[8]=(S+L)*N,s[9]=(y-C)*N,s[10]=(1-(v+E))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let o=aa.set(s[0],s[1],s[2]).length();const c=aa.set(s[4],s[5],s[6]).length(),u=aa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);const f=1/o,m=1/c,g=1/u;return Di.elements[0]*=f,Di.elements[1]*=f,Di.elements[2]*=f,Di.elements[4]*=m,Di.elements[5]*=m,Di.elements[6]*=m,Di.elements[8]*=g,Di.elements[9]*=g,Di.elements[10]*=g,t.setFromRotationMatrix(Di),i.x=o,i.y=c,i.z=u,this}makePerspective(e,t,i,s,o,c,u=xr){const h=this.elements,f=2*o/(t-e),m=2*o/(i-s),g=(t+e)/(t-e),v=(i+s)/(i-s);let b,S;if(u===xr)b=-(c+o)/(c-o),S=-2*c*o/(c-o);else if(u===Nc)b=-c/(c-o),S=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,o,c,u=xr){const h=this.elements,f=1/(t-e),m=1/(i-s),g=1/(c-o),v=(t+e)*f,b=(i+s)*m;let S,E;if(u===xr)S=(c+o)*g,E=-2*g;else if(u===Nc)S=o*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-b,h[2]=0,h[6]=0,h[10]=E,h[14]=-S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const aa=new V,Di=new vt,Hb=new V(0,0,0),Vb=new V(1,1,1),Kr=new V,ec=new V,ri=new V,Ig=new vt,Ug=new Qi;class Vi{constructor(e=0,t=0,i=0,s=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],c=s[4],u=s[8],h=s[1],f=s[5],m=s[9],g=s[2],v=s[6],b=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,b),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,b),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(xn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-xn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,b),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(u,b));break;case"XZY":this._z=Math.asin(-xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-m,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ig,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gb=0;const kg=new V,oa=new Qi,hr=new vt,tc=new V,To=new V,jb=new V,Wb=new Qi,Fg=new V(1,0,0),Og=new V(0,1,0),Bg=new V(0,0,1),zg={type:"added"},Xb={type:"removed"},la={type:"childadded",child:null},Fd={type:"childremoved",child:null};class Yt extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new V,t=new Vi,i=new Qi,s=new V(1,1,1);function o(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new xt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(Fg,e)}rotateY(e){return this.rotateOnAxis(Og,e)}rotateZ(e){return this.rotateOnAxis(Bg,e)}translateOnAxis(e,t){return kg.copy(e).applyQuaternion(this.quaternion),this.position.add(kg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fg,e)}translateY(e){return this.translateOnAxis(Og,e)}translateZ(e){return this.translateOnAxis(Bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tc.copy(e):tc.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(To,tc,this.up):hr.lookAt(tc,To,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),oa.setFromRotationMatrix(hr),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zg),la.child=e,this.dispatchEvent(la),la.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xb),Fd.child=e,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zg),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,jb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Wb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,m=h.length;f<m;f++){const g=h[f];o(e.shapes,g)}else o(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(o(e.materials,this.material[h]));s.material=u}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];s.animations.push(o(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),m=c(e.images),g=c(e.shapes),v=c(e.skeletons),b=c(e.animations),S=c(e.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),g.length>0&&(i.shapes=g),v.length>0&&(i.skeletons=v),b.length>0&&(i.animations=b),S.length>0&&(i.nodes=S)}return i.object=s,i;function c(u){const h=[];for(const f in u){const m=u[f];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Yt.DEFAULT_UP=new V(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new V,fr=new V,Od=new V,pr=new V,ca=new V,ua=new V,Hg=new V,Bd=new V,zd=new V,Hd=new V,Vd=new Nt,Gd=new Nt,jd=new Nt;class ki{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Ni.subVectors(s,t),fr.subVectors(i,t),Od.subVectors(e,t);const c=Ni.dot(Ni),u=Ni.dot(fr),h=Ni.dot(Od),f=fr.dot(fr),m=fr.dot(Od),g=c*f-u*u;if(g===0)return o.set(0,0,0),null;const v=1/g,b=(f*h-u*m)*v,S=(c*m-u*h)*v;return o.set(1-b-S,S,b)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,s,o,c,u,h){return this.getBarycoord(e,t,i,s,pr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,pr.x),h.addScaledVector(c,pr.y),h.addScaledVector(u,pr.z),h)}static getInterpolatedAttribute(e,t,i,s,o,c){return Vd.setScalar(0),Gd.setScalar(0),jd.setScalar(0),Vd.fromBufferAttribute(e,t),Gd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Vd,o.x),c.addScaledVector(Gd,o.y),c.addScaledVector(jd,o.z),c}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),fr.subVectors(e,t),Ni.cross(fr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Ni.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ki.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return ki.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let c,u;ca.subVectors(s,i),ua.subVectors(o,i),Bd.subVectors(e,i);const h=ca.dot(Bd),f=ua.dot(Bd);if(h<=0&&f<=0)return t.copy(i);zd.subVectors(e,s);const m=ca.dot(zd),g=ua.dot(zd);if(m>=0&&g<=m)return t.copy(s);const v=h*g-m*f;if(v<=0&&h>=0&&m<=0)return c=h/(h-m),t.copy(i).addScaledVector(ca,c);Hd.subVectors(e,o);const b=ca.dot(Hd),S=ua.dot(Hd);if(S>=0&&b<=S)return t.copy(o);const E=b*f-h*S;if(E<=0&&f>=0&&S<=0)return u=f/(f-S),t.copy(i).addScaledVector(ua,u);const y=m*S-b*g;if(y<=0&&g-m>=0&&b-S>=0)return Hg.subVectors(o,s),u=(g-m)/(g-m+(b-S)),t.copy(s).addScaledVector(Hg,u);const x=1/(y+E+v);return c=E*x,u=v*x,t.copy(i).addScaledVector(ca,c).addScaledVector(ua,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Wd(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=yf(e,1),t=xn(t,0,1),i=xn(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,c=2*i-o;this.r=Wd(c,o,e+1/3),this.g=Wd(c,o,e),this.b=Wd(c,o,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=_n){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=_0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return wt.fromWorkingColorSpace(Rn.copy(this),e),Math.round(xn(Rn.r*255,0,255))*65536+Math.round(xn(Rn.g*255,0,255))*256+Math.round(xn(Rn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(Rn.copy(this),t);const i=Rn.r,s=Rn.g,o=Rn.b,c=Math.max(i,s,o),u=Math.min(i,s,o);let h,f;const m=(u+c)/2;if(u===c)h=0,f=0;else{const g=c-u;switch(f=m<=.5?g/(c+u):g/(2-c-u),c){case i:h=(s-o)/g+(s<o?6:0);break;case s:h=(o-i)/g+2;break;case o:h=(i-s)/g+4;break}h/=6}return e.h=h,e.s=f,e.l=m,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=_n){wt.fromWorkingColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,s=Rn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yr),this.setHSL(Yr.h+e,Yr.s+t,Yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yr),e.getHSL(nc);const i=ko(Yr.h,nc.h,t),s=ko(Yr.s,nc.s,t),o=ko(Yr.l,nc.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new $e;$e.NAMES=_0;let qb=0;class zi extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=Oi(),this.name="",this.blending=ya,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=vh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ya&&(i.blending=this.blending),this.side!==Mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gh&&(i.blendSrc=this.blendSrc),this.blendDst!==vh&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ta&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ta&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ta&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const c=[];for(const u in o){const h=o[u];delete h.metadata,c.push(h)}return c}if(t){const o=s(e.textures),c=s(e.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bi extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new V,ic=new We;class yn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ef,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),o=kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ef&&(e.usage=this.usage),e}}class x0 extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class b0 extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kb=0;const gi=new vt,Xd=new Yt,da=new V,si=new Hi,wo=new Hi,pn=new V;class Sn extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?b0:x0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new xt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const o=e[i];t.setXYZ(i,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];si.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){const u=t[o];wo.setFromBufferAttribute(u),this.morphTargetsRelative?(pn.addVectors(si.min,wo.min),si.expandByPoint(pn),pn.addVectors(si.max,wo.max),si.expandByPoint(pn)):(si.expandByPoint(wo.min),si.expandByPoint(wo.max))}si.getCenter(i);let s=0;for(let o=0,c=e.count;o<c;o++)pn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let o=0,c=t.length;o<c;o++){const u=t[o],h=this.morphTargetsRelative;for(let f=0,m=u.count;f<m;f++)pn.fromBufferAttribute(u,f),h&&(da.fromBufferAttribute(e,f),pn.add(da)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let B=0;B<i.count;B++)u[B]=new V,h[B]=new V;const f=new V,m=new V,g=new V,v=new We,b=new We,S=new We,E=new V,y=new V;function x(B,P,A){f.fromBufferAttribute(i,B),m.fromBufferAttribute(i,P),g.fromBufferAttribute(i,A),v.fromBufferAttribute(o,B),b.fromBufferAttribute(o,P),S.fromBufferAttribute(o,A),m.sub(f),g.sub(f),b.sub(v),S.sub(v);const U=1/(b.x*S.y-S.x*b.y);isFinite(U)&&(E.copy(m).multiplyScalar(S.y).addScaledVector(g,-b.y).multiplyScalar(U),y.copy(g).multiplyScalar(b.x).addScaledVector(m,-S.x).multiplyScalar(U),u[B].add(E),u[P].add(E),u[A].add(E),h[B].add(y),h[P].add(y),h[A].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let B=0,P=C.length;B<P;++B){const A=C[B],U=A.start,$=A.count;for(let Q=U,te=U+$;Q<te;Q+=3)x(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const L=new V,M=new V,z=new V,k=new V;function N(B){z.fromBufferAttribute(s,B),k.copy(z);const P=u[B];L.copy(P),L.sub(z.multiplyScalar(z.dot(P))).normalize(),M.crossVectors(k,P);const U=M.dot(h[B])<0?-1:1;c.setXYZW(B,L.x,L.y,L.z,U)}for(let B=0,P=C.length;B<P;++B){const A=C[B],U=A.start,$=A.count;for(let Q=U,te=U+$;Q<te;Q+=3)N(e.getX(Q+0)),N(e.getX(Q+1)),N(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let v=0,b=i.count;v<b;v++)i.setXYZ(v,0,0,0);const s=new V,o=new V,c=new V,u=new V,h=new V,f=new V,m=new V,g=new V;if(e)for(let v=0,b=e.count;v<b;v+=3){const S=e.getX(v+0),E=e.getX(v+1),y=e.getX(v+2);s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,E),c.fromBufferAttribute(t,y),m.subVectors(c,o),g.subVectors(s,o),m.cross(g),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,y),u.add(m),h.add(m),f.add(m),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(E,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let v=0,b=t.count;v<b;v+=3)s.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),m.subVectors(c,o),g.subVectors(s,o),m.cross(g),i.setXYZ(v+0,m.x,m.y,m.z),i.setXYZ(v+1,m.x,m.y,m.z),i.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(u,h){const f=u.array,m=u.itemSize,g=u.normalized,v=new f.constructor(h.length*m);let b=0,S=0;for(let E=0,y=h.length;E<y;E++){u.isInterleavedBufferAttribute?b=h[E]*u.data.stride+u.offset:b=h[E]*m;for(let x=0;x<m;x++)v[S++]=f[b++]}return new yn(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,s=this.attributes;for(const u in s){const h=s[u],f=e(h,i);t.setAttribute(u,f)}const o=this.morphAttributes;for(const u in o){const h=[],f=o[u];for(let m=0,g=f.length;m<g;m++){const v=f[m],b=e(v,i);h.push(b)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const f=i[h];e.data.attributes[h]=f.toJSON(e.data)}const s={};let o=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],m=[];for(let g=0,v=f.length;g<v;g++){const b=f[g];m.push(b.toJSON(e.data))}m.length>0&&(s[h]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const f in s){const m=s[f];this.setAttribute(f,m.clone(t))}const o=e.morphAttributes;for(const f in o){const m=[],g=o[f];for(let v=0,b=g.length;v<b;v++)m.push(g[v].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,m=c.length;f<m;f++){const g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vg=new vt,ys=new Oa,rc=new $i,Gg=new V,sc=new V,ac=new V,oc=new V,qd=new V,lc=new V,jg=new V,cc=new V;class ot extends Yt{constructor(e=new Sn,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(o&&u){lc.set(0,0,0);for(let h=0,f=o.length;h<f;h++){const m=u[h],g=o[h];m!==0&&(qd.fromBufferAttribute(g,e),c?lc.addScaledVector(qd,m):lc.addScaledVector(qd.sub(t),m))}t.add(lc)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(o),ys.copy(e.ray).recast(e.near),!(rc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(rc,Gg)===null||ys.origin.distanceToSquared(Gg)>(e.far-e.near)**2))&&(Vg.copy(o).invert(),ys.copy(e.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let s;const o=this.geometry,c=this.material,u=o.index,h=o.attributes.position,f=o.attributes.uv,m=o.attributes.uv1,g=o.attributes.normal,v=o.groups,b=o.drawRange;if(u!==null)if(Array.isArray(c))for(let S=0,E=v.length;S<E;S++){const y=v[S],x=c[y.materialIndex],C=Math.max(y.start,b.start),L=Math.min(u.count,Math.min(y.start+y.count,b.start+b.count));for(let M=C,z=L;M<z;M+=3){const k=u.getX(M),N=u.getX(M+1),B=u.getX(M+2);s=uc(this,x,e,i,f,m,g,k,N,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const S=Math.max(0,b.start),E=Math.min(u.count,b.start+b.count);for(let y=S,x=E;y<x;y+=3){const C=u.getX(y),L=u.getX(y+1),M=u.getX(y+2);s=uc(this,c,e,i,f,m,g,C,L,M),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(c))for(let S=0,E=v.length;S<E;S++){const y=v[S],x=c[y.materialIndex],C=Math.max(y.start,b.start),L=Math.min(h.count,Math.min(y.start+y.count,b.start+b.count));for(let M=C,z=L;M<z;M+=3){const k=M,N=M+1,B=M+2;s=uc(this,x,e,i,f,m,g,k,N,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const S=Math.max(0,b.start),E=Math.min(h.count,b.start+b.count);for(let y=S,x=E;y<x;y+=3){const C=y,L=y+1,M=y+2;s=uc(this,c,e,i,f,m,g,C,L,M),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}}function Yb(a,e,t,i,s,o,c,u){let h;if(e.side===On?h=i.intersectTriangle(c,o,s,!0,u):h=i.intersectTriangle(s,o,c,e.side===Mr,u),h===null)return null;cc.copy(u),cc.applyMatrix4(a.matrixWorld);const f=t.ray.origin.distanceTo(cc);return f<t.near||f>t.far?null:{distance:f,point:cc.clone(),object:a}}function uc(a,e,t,i,s,o,c,u,h,f){a.getVertexPosition(u,sc),a.getVertexPosition(h,ac),a.getVertexPosition(f,oc);const m=Yb(a,e,t,i,sc,ac,oc,jg);if(m){const g=new V;ki.getBarycoord(jg,sc,ac,oc,g),s&&(m.uv=ki.getInterpolatedAttribute(s,u,h,f,g,new We)),o&&(m.uv1=ki.getInterpolatedAttribute(o,u,h,f,g,new We)),c&&(m.normal=ki.getInterpolatedAttribute(c,u,h,f,g,new V),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const v={a:u,b:h,c:f,normal:new V,materialIndex:0};ki.getNormal(sc,ac,oc,v.normal),m.face=v,m.barycoord=g}return m}class Ls extends Sn{constructor(e=1,t=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};const u=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);const h=[],f=[],m=[],g=[];let v=0,b=0;S("z","y","x",-1,-1,i,t,e,c,o,0),S("z","y","x",1,-1,i,t,-e,c,o,1),S("x","z","y",1,1,e,i,t,s,c,2),S("x","z","y",1,-1,e,i,-t,s,c,3),S("x","y","z",1,-1,e,t,i,s,o,4),S("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(g,2));function S(E,y,x,C,L,M,z,k,N,B,P){const A=M/N,U=z/B,$=M/2,Q=z/2,te=k/2,ce=N+1,le=B+1;let oe=0,G=0;const pe=new V;for(let ue=0;ue<le;ue++){const O=ue*U-Q;for(let ae=0;ae<ce;ae++){const Fe=ae*A-$;pe[E]=Fe*C,pe[y]=O*L,pe[x]=te,f.push(pe.x,pe.y,pe.z),pe[E]=0,pe[y]=0,pe[x]=k>0?1:-1,m.push(pe.x,pe.y,pe.z),g.push(ae/N),g.push(1-ue/B),oe+=1}}for(let ue=0;ue<B;ue++)for(let O=0;O<N;O++){const ae=v+O+ce*ue,Fe=v+O+ce*(ue+1),J=v+(O+1)+ce*(ue+1),he=v+(O+1)+ce*ue;h.push(ae,Fe,he),h.push(Fe,J,he),G+=6}u.addGroup(b,G,P),b+=G,v+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Na(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const s=a[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Fn(a){const e={};for(let t=0;t<a.length;t++){const i=Na(a[t]);for(const s in i)e[s]=i[s]}return e}function Qb(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function y0(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const jo={clone:Na,merge:Fn};var $b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$b,this.fragmentShader=Zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class S0 extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=xr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qr=new V,Wg=new We,Xg=new We;class Pn extends S0{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,Wg,Xg),t.subVectors(Xg,Wg)}setViewOffset(e,t,i,s,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/h,t-=c.offsetY*i/f,s*=c.width/h,i*=c.height/f}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ha=-90,fa=1;class Jb extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(ha,fa,e,t);s.layers=this.layers,this.add(s);const o=new Pn(ha,fa,e,t);o.layers=this.layers,this.add(o);const c=new Pn(ha,fa,e,t);c.layers=this.layers,this.add(c);const u=new Pn(ha,fa,e,t);u.layers=this.layers,this.add(u);const h=new Pn(ha,fa,e,t);h.layers=this.layers,this.add(h);const f=new Pn(ha,fa,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,c,u,h]=t;for(const f of t)this.remove(f);if(e===xr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Nc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,c,u,h,f,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,c),e.setRenderTarget(i,2,s),e.render(t,u),e.setRenderTarget(i,3,s),e.render(t,h),e.setRenderTarget(i,4,s),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,m),e.setRenderTarget(g,v,b),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}}class M0 extends ln{constructor(e,t,i,s,o,c,u,h,f,m){e=e!==void 0?e:[],t=t!==void 0?t:Aa,super(e,t,i,s,o,c,u,h,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ey extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new M0(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),o=new bn({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:br});o.uniforms.tEquirect.value=t;const c=new ot(s,o),u=t.minFilter;return t.minFilter===_r&&(t.minFilter=ai),new Jb(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,s){const o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(o)}}const Kd=new V,ty=new V,ny=new xt;class Zr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Kd.subVectors(i,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Kd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ny.getNormalMatrix(e),s=this.coplanarPoint(Kd).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new $i,dc=new V;class Mf{constructor(e=new Zr,t=new Zr,i=new Zr,s=new Zr,o=new Zr,c=new Zr){this.planes=[e,t,i,s,o,c]}set(e,t,i,s,o,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(o),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xr){const i=this.planes,s=e.elements,o=s[0],c=s[1],u=s[2],h=s[3],f=s[4],m=s[5],g=s[6],v=s[7],b=s[8],S=s[9],E=s[10],y=s[11],x=s[12],C=s[13],L=s[14],M=s[15];if(i[0].setComponents(h-o,v-f,y-b,M-x).normalize(),i[1].setComponents(h+o,v+f,y+b,M+x).normalize(),i[2].setComponents(h+c,v+m,y+S,M+C).normalize(),i[3].setComponents(h-c,v-m,y-S,M-C).normalize(),i[4].setComponents(h-u,v-g,y-E,M-L).normalize(),t===xr)i[5].setComponents(h+u,v+g,y+E,M+L).normalize();else if(t===Nc)i[5].setComponents(u,g,E,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(dc.x=s.normal.x>0?e.max.x:e.min.x,dc.y=s.normal.y>0?e.max.y:e.min.y,dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function E0(){let a=null,e=!1,t=null,i=null;function s(o,c){t(o,c),i=a.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(s),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){a=o}}}function iy(a){const e=new WeakMap;function t(u,h){const f=u.array,m=u.usage,g=f.byteLength,v=a.createBuffer();a.bindBuffer(h,v),a.bufferData(h,f,m),u.onUploadCallback();let b;if(f instanceof Float32Array)b=a.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?b=a.HALF_FLOAT:b=a.UNSIGNED_SHORT;else if(f instanceof Int16Array)b=a.SHORT;else if(f instanceof Uint32Array)b=a.UNSIGNED_INT;else if(f instanceof Int32Array)b=a.INT;else if(f instanceof Int8Array)b=a.BYTE;else if(f instanceof Uint8Array)b=a.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)b=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:b,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:g}}function i(u,h,f){const m=h.array,g=h.updateRanges;if(a.bindBuffer(f,u),g.length===0)a.bufferSubData(f,0,m);else{g.sort((b,S)=>b.start-S.start);let v=0;for(let b=1;b<g.length;b++){const S=g[v],E=g[b];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++v,g[v]=E)}g.length=v+1;for(let b=0,S=g.length;b<S;b++){const E=g[b];a.bufferSubData(f,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(a.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,h),f.version=u.version}}return{get:s,remove:o,update:c}}class Bc extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,c=t/2,u=Math.floor(i),h=Math.floor(s),f=u+1,m=h+1,g=e/u,v=t/h,b=[],S=[],E=[],y=[];for(let x=0;x<m;x++){const C=x*v-c;for(let L=0;L<f;L++){const M=L*g-o;S.push(M,-C,0),E.push(0,0,1),y.push(L/u),y.push(1-x/h)}}for(let x=0;x<h;x++)for(let C=0;C<u;C++){const L=C+f*x,M=C+f*(x+1),z=C+1+f*(x+1),k=C+1+f*x;b.push(L,M,k),b.push(M,z,k)}this.setIndex(b),this.setAttribute("position",new Qt(S,3)),this.setAttribute("normal",new Qt(E,3)),this.setAttribute("uv",new Qt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.width,e.height,e.widthSegments,e.heightSegments)}}var ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sy=`#ifdef USE_ALPHAHASH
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
#endif`,ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uy=`#ifdef USE_AOMAP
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
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hy=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,my=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vy=`#ifdef USE_IRIDESCENCE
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
#endif`,_y=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ay=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cy=`vec3 transformedNormal = objectNormal;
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
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ky=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wy=`#ifdef USE_GRADIENTMAP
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
}`,Xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yy=`uniform bool receiveShadow;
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
#endif`,Qy=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,sS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fS=`#if defined( USE_POINTS_UV )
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
#endif`,pS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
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
#endif`,bS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ES=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wS=`#ifdef USE_NORMALMAP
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
#endif`,AS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,NS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,US=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,VS=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,GS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jS=`#ifdef USE_SKINNING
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
#endif`,WS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XS=`#ifdef USE_SKINNING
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
#endif`,qS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$S=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`#include <common>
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
}`,uM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dM=`#define DISTANCE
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
}`,hM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`uniform float scale;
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
}`,gM=`uniform vec3 diffuse;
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
}`,vM=`#include <common>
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
}`,_M=`uniform vec3 diffuse;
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
}`,xM=`#define LAMBERT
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
}`,bM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,yM=`#define MATCAP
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
}`,SM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,EM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,TM=`#define PHONG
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
}`,wM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,AM=`#define STANDARD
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
}`,RM=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,CM=`#define TOON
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
}`,PM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,LM=`uniform float size;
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,IM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,UM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:ry,alphahash_pars_fragment:sy,alphamap_fragment:ay,alphamap_pars_fragment:oy,alphatest_fragment:ly,alphatest_pars_fragment:cy,aomap_fragment:uy,aomap_pars_fragment:dy,batching_pars_vertex:hy,batching_vertex:fy,begin_vertex:py,beginnormal_vertex:my,bsdfs:gy,iridescence_fragment:vy,bumpmap_pars_fragment:_y,clipping_planes_fragment:xy,clipping_planes_pars_fragment:by,clipping_planes_pars_vertex:yy,clipping_planes_vertex:Sy,color_fragment:My,color_pars_fragment:Ey,color_pars_vertex:Ty,color_vertex:wy,common:Ay,cube_uv_reflection_fragment:Ry,defaultnormal_vertex:Cy,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Dy,emissivemap_pars_fragment:Ny,colorspace_fragment:Iy,colorspace_pars_fragment:Uy,envmap_fragment:ky,envmap_common_pars_fragment:Fy,envmap_pars_fragment:Oy,envmap_pars_vertex:By,envmap_physical_pars_fragment:Qy,envmap_vertex:zy,fog_vertex:Hy,fog_pars_vertex:Vy,fog_fragment:Gy,fog_pars_fragment:jy,gradientmap_pars_fragment:Wy,lightmap_pars_fragment:Xy,lights_lambert_fragment:qy,lights_lambert_pars_fragment:Ky,lights_pars_begin:Yy,lights_toon_fragment:$y,lights_toon_pars_fragment:Zy,lights_phong_fragment:Jy,lights_phong_pars_fragment:eS,lights_physical_fragment:tS,lights_physical_pars_fragment:nS,lights_fragment_begin:iS,lights_fragment_maps:rS,lights_fragment_end:sS,logdepthbuf_fragment:aS,logdepthbuf_pars_fragment:oS,logdepthbuf_pars_vertex:lS,logdepthbuf_vertex:cS,map_fragment:uS,map_pars_fragment:dS,map_particle_fragment:hS,map_particle_pars_fragment:fS,metalnessmap_fragment:pS,metalnessmap_pars_fragment:mS,morphinstance_vertex:gS,morphcolor_vertex:vS,morphnormal_vertex:_S,morphtarget_pars_vertex:xS,morphtarget_vertex:bS,normal_fragment_begin:yS,normal_fragment_maps:SS,normal_pars_fragment:MS,normal_pars_vertex:ES,normal_vertex:TS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:AS,clearcoat_normal_fragment_maps:RS,clearcoat_pars_fragment:CS,iridescence_pars_fragment:PS,opaque_fragment:LS,packing:DS,premultiplied_alpha_fragment:NS,project_vertex:IS,dithering_fragment:US,dithering_pars_fragment:kS,roughnessmap_fragment:FS,roughnessmap_pars_fragment:OS,shadowmap_pars_fragment:BS,shadowmap_pars_vertex:zS,shadowmap_vertex:HS,shadowmask_pars_fragment:VS,skinbase_vertex:GS,skinning_pars_vertex:jS,skinning_vertex:WS,skinnormal_vertex:XS,specularmap_fragment:qS,specularmap_pars_fragment:KS,tonemapping_fragment:YS,tonemapping_pars_fragment:QS,transmission_fragment:$S,transmission_pars_fragment:ZS,uv_pars_fragment:JS,uv_pars_vertex:eM,uv_vertex:tM,worldpos_vertex:nM,background_vert:iM,background_frag:rM,backgroundCube_vert:sM,backgroundCube_frag:aM,cube_vert:oM,cube_frag:lM,depth_vert:cM,depth_frag:uM,distanceRGBA_vert:dM,distanceRGBA_frag:hM,equirect_vert:fM,equirect_frag:pM,linedashed_vert:mM,linedashed_frag:gM,meshbasic_vert:vM,meshbasic_frag:_M,meshlambert_vert:xM,meshlambert_frag:bM,meshmatcap_vert:yM,meshmatcap_frag:SM,meshnormal_vert:MM,meshnormal_frag:EM,meshphong_vert:TM,meshphong_frag:wM,meshphysical_vert:AM,meshphysical_frag:RM,meshtoon_vert:CM,meshtoon_frag:PM,points_vert:LM,points_frag:DM,shadow_vert:NM,shadow_frag:IM,sprite_vert:UM,sprite_frag:kM},Oe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ki={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new $e(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ki.physical={uniforms:Fn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const hc={r:0,b:0,g:0},Ms=new Vi,FM=new vt;function OM(a,e,t,i,s,o,c){const u=new $e(0);let h=o===!0?0:1,f,m,g=null,v=0,b=null;function S(C){let L=C.isScene===!0?C.background:null;return L&&L.isTexture&&(L=(C.backgroundBlurriness>0?t:e).get(L)),L}function E(C){let L=!1;const M=S(C);M===null?x(u,h):M&&M.isColor&&(x(M,1),L=!0);const z=a.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,c):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(a.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function y(C,L){const M=S(L);M&&(M.isCubeTexture||M.mapping===Fc)?(m===void 0&&(m=new ot(new Ls(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Na(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,k,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),Ms.copy(L.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),m.material.uniforms.envMap.value=M,m.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(FM.makeRotationFromEuler(Ms)),m.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,(g!==M||v!==M.version||b!==a.toneMapping)&&(m.material.needsUpdate=!0,g=M,v=M.version,b=a.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(f===void 0&&(f=new ot(new Bc(2,2),new bn({name:"BackgroundMaterial",uniforms:Na(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=M,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),f.material.uniforms.uvTransform.value.copy(M.matrix),(g!==M||v!==M.version||b!==a.toneMapping)&&(f.material.needsUpdate=!0,g=M,v=M.version,b=a.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null))}function x(C,L){C.getRGB(hc,y0(a)),i.buffers.color.setClear(hc.r,hc.g,hc.b,L,c)}return{getClearColor:function(){return u},setClearColor:function(C,L=1){u.set(C),h=L,x(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,x(u,h)},render:E,addToRenderList:y}}function BM(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},s=v(null);let o=s,c=!1;function u(A,U,$,Q,te){let ce=!1;const le=g(Q,$,U);o!==le&&(o=le,f(o.object)),ce=b(A,Q,$,te),ce&&S(A,Q,$,te),te!==null&&e.update(te,a.ELEMENT_ARRAY_BUFFER),(ce||c)&&(c=!1,M(A,U,$,Q),te!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function h(){return a.createVertexArray()}function f(A){return a.bindVertexArray(A)}function m(A){return a.deleteVertexArray(A)}function g(A,U,$){const Q=$.wireframe===!0;let te=i[A.id];te===void 0&&(te={},i[A.id]=te);let ce=te[U.id];ce===void 0&&(ce={},te[U.id]=ce);let le=ce[Q];return le===void 0&&(le=v(h()),ce[Q]=le),le}function v(A){const U=[],$=[],Q=[];for(let te=0;te<t;te++)U[te]=0,$[te]=0,Q[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:$,attributeDivisors:Q,object:A,attributes:{},index:null}}function b(A,U,$,Q){const te=o.attributes,ce=U.attributes;let le=0;const oe=$.getAttributes();for(const G in oe)if(oe[G].location>=0){const ue=te[G];let O=ce[G];if(O===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),ue===void 0||ue.attribute!==O||O&&ue.data!==O.data)return!0;le++}return o.attributesNum!==le||o.index!==Q}function S(A,U,$,Q){const te={},ce=U.attributes;let le=0;const oe=$.getAttributes();for(const G in oe)if(oe[G].location>=0){let ue=ce[G];ue===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor));const O={};O.attribute=ue,ue&&ue.data&&(O.data=ue.data),te[G]=O,le++}o.attributes=te,o.attributesNum=le,o.index=Q}function E(){const A=o.newAttributes;for(let U=0,$=A.length;U<$;U++)A[U]=0}function y(A){x(A,0)}function x(A,U){const $=o.newAttributes,Q=o.enabledAttributes,te=o.attributeDivisors;$[A]=1,Q[A]===0&&(a.enableVertexAttribArray(A),Q[A]=1),te[A]!==U&&(a.vertexAttribDivisor(A,U),te[A]=U)}function C(){const A=o.newAttributes,U=o.enabledAttributes;for(let $=0,Q=U.length;$<Q;$++)U[$]!==A[$]&&(a.disableVertexAttribArray($),U[$]=0)}function L(A,U,$,Q,te,ce,le){le===!0?a.vertexAttribIPointer(A,U,$,te,ce):a.vertexAttribPointer(A,U,$,Q,te,ce)}function M(A,U,$,Q){E();const te=Q.attributes,ce=$.getAttributes(),le=U.defaultAttributeValues;for(const oe in ce){const G=ce[oe];if(G.location>=0){let pe=te[oe];if(pe===void 0&&(oe==="instanceMatrix"&&A.instanceMatrix&&(pe=A.instanceMatrix),oe==="instanceColor"&&A.instanceColor&&(pe=A.instanceColor)),pe!==void 0){const ue=pe.normalized,O=pe.itemSize,ae=e.get(pe);if(ae===void 0)continue;const Fe=ae.buffer,J=ae.type,he=ae.bytesPerElement,Me=J===a.INT||J===a.UNSIGNED_INT||pe.gpuType===ff;if(pe.isInterleavedBufferAttribute){const ge=pe.data,Pe=ge.stride,Ue=pe.offset;if(ge.isInstancedInterleavedBuffer){for(let Ke=0;Ke<G.locationSize;Ke++)x(G.location+Ke,ge.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ke=0;Ke<G.locationSize;Ke++)y(G.location+Ke);a.bindBuffer(a.ARRAY_BUFFER,Fe);for(let Ke=0;Ke<G.locationSize;Ke++)L(G.location+Ke,O/G.locationSize,J,ue,Pe*he,(Ue+O/G.locationSize*Ke)*he,Me)}else{if(pe.isInstancedBufferAttribute){for(let ge=0;ge<G.locationSize;ge++)x(G.location+ge,pe.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ge=0;ge<G.locationSize;ge++)y(G.location+ge);a.bindBuffer(a.ARRAY_BUFFER,Fe);for(let ge=0;ge<G.locationSize;ge++)L(G.location+ge,O/G.locationSize,J,ue,O*he,O/G.locationSize*ge*he,Me)}}else if(le!==void 0){const ue=le[oe];if(ue!==void 0)switch(ue.length){case 2:a.vertexAttrib2fv(G.location,ue);break;case 3:a.vertexAttrib3fv(G.location,ue);break;case 4:a.vertexAttrib4fv(G.location,ue);break;default:a.vertexAttrib1fv(G.location,ue)}}}}C()}function z(){B();for(const A in i){const U=i[A];for(const $ in U){const Q=U[$];for(const te in Q)m(Q[te].object),delete Q[te];delete U[$]}delete i[A]}}function k(A){if(i[A.id]===void 0)return;const U=i[A.id];for(const $ in U){const Q=U[$];for(const te in Q)m(Q[te].object),delete Q[te];delete U[$]}delete i[A.id]}function N(A){for(const U in i){const $=i[U];if($[A.id]===void 0)continue;const Q=$[A.id];for(const te in Q)m(Q[te].object),delete Q[te];delete $[A.id]}}function B(){P(),c=!0,o!==s&&(o=s,f(o.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:B,resetDefaultState:P,dispose:z,releaseStatesOfGeometry:k,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:y,disableUnusedAttributes:C}}function zM(a,e,t){let i;function s(f){i=f}function o(f,m){a.drawArrays(i,f,m),t.update(m,i,1)}function c(f,m,g){g!==0&&(a.drawArraysInstanced(i,f,m,g),t.update(m,i,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,m,0,g);let b=0;for(let S=0;S<g;S++)b+=m[S];t.update(b,i,1)}function h(f,m,g,v){if(g===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let S=0;S<f.length;S++)c(f[S],m[S],v[S]);else{b.multiDrawArraysInstancedWEBGL(i,f,0,m,0,v,0,g);let S=0;for(let E=0;E<g;E++)S+=m[E]*v[E];t.update(S,i,1)}}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function HM(a,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=a.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(N){return!(N!==xi&&i.convert(N)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(N){const B=N===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Er&&i.convert(N)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Fi&&!B)}function h(N){if(N==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=h(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),S=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_TEXTURE_SIZE),y=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),x=a.getParameter(a.MAX_VERTEX_ATTRIBS),C=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),L=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),z=S>0,k=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:b,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:M,vertexTextures:z,maxSamples:k}}function VM(a){const e=this;let t=null,i=0,s=!1,o=!1;const c=new Zr,u=new xt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const b=g.length!==0||v||i!==0||s;return s=v,i=g.length,b},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,b){const S=g.clippingPlanes,E=g.clipIntersection,y=g.clipShadows,x=a.get(g);if(!s||S===null||S.length===0||o&&!y)o?m(null):f();else{const C=o?0:i,L=C*4;let M=x.clippingState||null;h.value=M,M=m(S,v,L,b);for(let z=0;z!==L;++z)M[z]=t[z];x.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=C}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(g,v,b,S){const E=g!==null?g.length:0;let y=null;if(E!==0){if(y=h.value,S!==!0||y===null){const x=b+E*4,C=v.matrixWorldInverse;u.getNormalMatrix(C),(y===null||y.length<x)&&(y=new Float32Array(x));for(let L=0,M=b;L!==E;++L,M+=4)c.copy(g[L]).applyMatrix4(C,u),c.normal.toArray(y,M),y[M+3]=c.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function GM(a){let e=new WeakMap;function t(c,u){return u===Th?c.mapping=Aa:u===wh&&(c.mapping=Ra),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===Th||u===wh)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new ey(h.height);return f.fromEquirectangularTexture(a,c),e.set(c,f),c.addEventListener("dispose",s),t(f.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}class zc extends S0{constructor(e=-1,t=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,c=i+e,u=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,u-=m*this.view.offsetY,h=u-m*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const xa=4,qg=[.125,.215,.35,.446,.526,.582],Rs=20,Yd=new zc,Kg=new $e;let Qd=null,$d=0,Zd=0,Jd=!1;const ws=(1+Math.sqrt(5))/2,pa=1/ws,Yg=[new V(-ws,pa,0),new V(ws,pa,0),new V(-pa,0,ws),new V(pa,0,ws),new V(0,ws,-pa),new V(0,ws,pa),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Qd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,$d,Zd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Aa||e.mapping===Ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:yr,format:xi,colorSpace:zn,depthBuffer:!1},s=Qg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qg(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jM(o)),this._blurMaterial=WM(o,e,t)}return s}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Yd)}_sceneToCubeUV(e,t,i,s){const u=new Pn(90,1,t,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(Kg),m.toneMapping=ns,m.autoClear=!1;const b=new bi({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),S=new ot(new Ls,b);let E=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,E=!0):(b.color.copy(Kg),E=!0);for(let x=0;x<6;x++){const C=x%3;C===0?(u.up.set(0,h[x],0),u.lookAt(f[x],0,0)):C===1?(u.up.set(0,0,h[x]),u.lookAt(0,f[x],0)):(u.up.set(0,h[x],0),u.lookAt(0,0,f[x]));const L=this._cubeSize;fc(s,C*L,x>2?L:0,L,L),m.setRenderTarget(s),E&&m.render(S,u),m.render(e,u)}S.geometry.dispose(),S.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Aa||e.mapping===Ra;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$g());const o=s?this._cubemapMaterial:this._equirectMaterial,c=new ot(this._lodPlanes[0],o),u=o.uniforms;u.envMap.value=e;const h=this._cubeSize;fc(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(c,Yd)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const c=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),u=Yg[(s-o-1)%Yg.length];this._blur(e,o-1,o,c,u)}t.autoClear=i}_blur(e,t,i,s,o){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",o),this._halfBlur(c,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new ot(this._lodPlanes[s],f),v=f.uniforms,b=this._sizeLods[i]-1,S=isFinite(o)?Math.PI/(2*b):2*Math.PI/(2*Rs-1),E=o/S,y=isFinite(o)?1+Math.floor(m*E):Rs;y>Rs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Rs}`);const x=[];let C=0;for(let N=0;N<Rs;++N){const B=N/E,P=Math.exp(-B*B/2);x.push(P),N===0?C+=P:N<y&&(C+=2*P)}for(let N=0;N<x.length;N++)x[N]=x[N]/C;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=x,v.latitudinal.value=c==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:L}=this;v.dTheta.value=S,v.mipInt.value=L-i;const M=this._sizeLods[s],z=3*M*(s>L-xa?s-L+xa:0),k=4*(this._cubeSize-M);fc(t,z,k,3*M,2*M),h.setRenderTarget(t),h.render(g,Yd)}}function jM(a){const e=[],t=[],i=[];let s=a;const o=a-xa+1+qg.length;for(let c=0;c<o;c++){const u=Math.pow(2,s);t.push(u);let h=1/u;c>a-xa?h=qg[c-a+xa-1]:c===0&&(h=0),i.push(h);const f=1/(u-2),m=-f,g=1+f,v=[m,m,g,m,g,g,m,m,g,g,m,g],b=6,S=6,E=3,y=2,x=1,C=new Float32Array(E*S*b),L=new Float32Array(y*S*b),M=new Float32Array(x*S*b);for(let k=0;k<b;k++){const N=k%3*2/3-1,B=k>2?0:-1,P=[N,B,0,N+2/3,B,0,N+2/3,B+1,0,N,B,0,N+2/3,B+1,0,N,B+1,0];C.set(P,E*S*k),L.set(v,y*S*k);const A=[k,k,k,k,k,k];M.set(A,x*S*k)}const z=new Sn;z.setAttribute("position",new yn(C,E)),z.setAttribute("uv",new yn(L,y)),z.setAttribute("faceIndex",new yn(M,x)),e.push(z),s>xa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qg(a,e,t){const i=new Bi(a,e,t);return i.texture.mapping=Fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(a,e,t,i,s){a.viewport.set(e,t,i,s),a.scissor.set(e,t,i,s)}function WM(a,e,t){const i=new Float32Array(Rs),s=new V(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function $g(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function Zg(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function XM(a){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const h=u.mapping,f=h===Th||h===wh,m=h===Aa||h===Ra;if(f||m){let g=e.get(u);const v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new tf(a)),g=f?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const b=u.image;return f&&b&&b.height>0||m&&b&&s(b)?(t===null&&(t=new tf(a)),g=f?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",o),g.texture):null}}}return u}function s(u){let h=0;const f=6;for(let m=0;m<f;m++)u[m]!==void 0&&h++;return h===f}function o(u){const h=u.target;h.removeEventListener("dispose",o);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function qM(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=a.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&No("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function KM(a,e,t,i){const s={},o=new WeakMap;function c(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const S in v.attributes)e.remove(v.attributes[S]);for(const S in v.morphAttributes){const E=v.morphAttributes[S];for(let y=0,x=E.length;y<x;y++)e.remove(E[y])}v.removeEventListener("dispose",c),delete s[v.id];const b=o.get(v);b&&(e.remove(b),o.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(g,v){return s[v.id]===!0||(v.addEventListener("dispose",c),s[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const S in v)e.update(v[S],a.ARRAY_BUFFER);const b=g.morphAttributes;for(const S in b){const E=b[S];for(let y=0,x=E.length;y<x;y++)e.update(E[y],a.ARRAY_BUFFER)}}function f(g){const v=[],b=g.index,S=g.attributes.position;let E=0;if(b!==null){const C=b.array;E=b.version;for(let L=0,M=C.length;L<M;L+=3){const z=C[L+0],k=C[L+1],N=C[L+2];v.push(z,k,k,N,N,z)}}else if(S!==void 0){const C=S.array;E=S.version;for(let L=0,M=C.length/3-1;L<M;L+=3){const z=L+0,k=L+1,N=L+2;v.push(z,k,k,N,N,z)}}else return;const y=new(m0(v)?b0:x0)(v,1);y.version=E;const x=o.get(g);x&&e.remove(x),o.set(g,y)}function m(g){const v=o.get(g);if(v){const b=g.index;b!==null&&v.version<b.version&&f(g)}else f(g);return o.get(g)}return{get:u,update:h,getWireframeAttribute:m}}function YM(a,e,t){let i;function s(v){i=v}let o,c;function u(v){o=v.type,c=v.bytesPerElement}function h(v,b){a.drawElements(i,b,o,v*c),t.update(b,i,1)}function f(v,b,S){S!==0&&(a.drawElementsInstanced(i,b,o,v*c,S),t.update(b,i,S))}function m(v,b,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,b,0,o,v,0,S);let y=0;for(let x=0;x<S;x++)y+=b[x];t.update(y,i,1)}function g(v,b,S,E){if(S===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<v.length;x++)f(v[x]/c,b[x],E[x]);else{y.multiDrawElementsInstancedWEBGL(i,b,0,o,v,0,E,0,S);let x=0;for(let C=0;C<S;C++)x+=b[C]*E[C];t.update(x,i,1)}}this.setMode=s,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function QM(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,u){switch(t.calls++,c){case a.TRIANGLES:t.triangles+=u*(o/3);break;case a.LINES:t.lines+=u*(o/2);break;case a.LINE_STRIP:t.lines+=u*(o-1);break;case a.LINE_LOOP:t.lines+=u*o;break;case a.POINTS:t.points+=u*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $M(a,e,t){const i=new WeakMap,s=new Nt;function o(c,u,h){const f=c.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let v=i.get(u);if(v===void 0||v.count!==g){let A=function(){B.dispose(),i.delete(u),u.removeEventListener("dispose",A)};var b=A;v!==void 0&&v.texture.dispose();const S=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],L=u.morphAttributes.color||[];let M=0;S===!0&&(M=1),E===!0&&(M=2),y===!0&&(M=3);let z=u.attributes.position.count*M,k=1;z>e.maxTextureSize&&(k=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const N=new Float32Array(z*k*4*g),B=new v0(N,z,k,g);B.type=Fi,B.needsUpdate=!0;const P=M*4;for(let U=0;U<g;U++){const $=x[U],Q=C[U],te=L[U],ce=z*k*4*U;for(let le=0;le<$.count;le++){const oe=le*P;S===!0&&(s.fromBufferAttribute($,le),N[ce+oe+0]=s.x,N[ce+oe+1]=s.y,N[ce+oe+2]=s.z,N[ce+oe+3]=0),E===!0&&(s.fromBufferAttribute(Q,le),N[ce+oe+4]=s.x,N[ce+oe+5]=s.y,N[ce+oe+6]=s.z,N[ce+oe+7]=0),y===!0&&(s.fromBufferAttribute(te,le),N[ce+oe+8]=s.x,N[ce+oe+9]=s.y,N[ce+oe+10]=s.z,N[ce+oe+11]=te.itemSize===4?s.w:1)}}v={count:g,texture:B,size:new We(z,k)},i.set(u,v),u.addEventListener("dispose",A)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(a,"morphTexture",c.morphTexture,t);else{let S=0;for(let y=0;y<f.length;y++)S+=f[y];const E=u.morphTargetsRelative?1:1-S;h.getUniforms().setValue(a,"morphTargetBaseInfluence",E),h.getUniforms().setValue(a,"morphTargetInfluences",f)}h.getUniforms().setValue(a,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(a,"morphTargetsTextureSize",v.size)}return{update:o}}function ZM(a,e,t,i){let s=new WeakMap;function o(h){const f=i.render.frame,m=h.geometry,g=e.get(h,m);if(s.get(g)!==f&&(e.update(g),s.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==f&&(t.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,a.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){const v=h.skeleton;s.get(v)!==f&&(v.update(),s.set(v,f))}return g}function c(){s=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:c}}class T0 extends ln{constructor(e,t,i,s,o,c,u,h,f,m=Sa){if(m!==Sa&&m!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===Sa&&(i=Cs),i===void 0&&m===La&&(i=Pa),super(null,s,o,c,u,h,m,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Bn,this.minFilter=h!==void 0?h:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const w0=new ln,Jg=new T0(1,1),A0=new v0,R0=new Bb,C0=new M0,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),rv=new Float32Array(4);function Ba(a,e,t){const i=a[0];if(i<=0||i>0)return a;const s=e*t;let o=ev[s];if(o===void 0&&(o=new Float32Array(s),ev[s]=o),e!==0){i.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,a[c].toArray(o,u)}return o}function cn(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function un(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Hc(a,e){let t=tv[e];t===void 0&&(t=new Int32Array(e),tv[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function JM(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function eE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2fv(this.addr,e),un(t,e)}}function tE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;a.uniform3fv(this.addr,e),un(t,e)}}function nE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4fv(this.addr,e),un(t,e)}}function iE(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;rv.set(i),a.uniformMatrix2fv(this.addr,!1,rv),un(t,i)}}function rE(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;iv.set(i),a.uniformMatrix3fv(this.addr,!1,iv),un(t,i)}}function sE(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;nv.set(i),a.uniformMatrix4fv(this.addr,!1,nv),un(t,i)}}function aE(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function oE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2iv(this.addr,e),un(t,e)}}function lE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;a.uniform3iv(this.addr,e),un(t,e)}}function cE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4iv(this.addr,e),un(t,e)}}function uE(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function dE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2uiv(this.addr,e),un(t,e)}}function hE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;a.uniform3uiv(this.addr,e),un(t,e)}}function fE(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4uiv(this.addr,e),un(t,e)}}function pE(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s);let o;this.type===a.SAMPLER_2D_SHADOW?(Jg.compareFunction=p0,o=Jg):o=w0,t.setTexture2D(e||o,s)}function mE(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||R0,s)}function gE(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||C0,s)}function vE(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||A0,s)}function _E(a){switch(a){case 5126:return JM;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return rE;case 35676:return sE;case 5124:case 35670:return aE;case 35667:case 35671:return oE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return uE;case 36294:return dE;case 36295:return hE;case 36296:return fE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return vE}}function xE(a,e){a.uniform1fv(this.addr,e)}function bE(a,e){const t=Ba(e,this.size,2);a.uniform2fv(this.addr,t)}function yE(a,e){const t=Ba(e,this.size,3);a.uniform3fv(this.addr,t)}function SE(a,e){const t=Ba(e,this.size,4);a.uniform4fv(this.addr,t)}function ME(a,e){const t=Ba(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function EE(a,e){const t=Ba(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function TE(a,e){const t=Ba(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function wE(a,e){a.uniform1iv(this.addr,e)}function AE(a,e){a.uniform2iv(this.addr,e)}function RE(a,e){a.uniform3iv(this.addr,e)}function CE(a,e){a.uniform4iv(this.addr,e)}function PE(a,e){a.uniform1uiv(this.addr,e)}function LE(a,e){a.uniform2uiv(this.addr,e)}function DE(a,e){a.uniform3uiv(this.addr,e)}function NE(a,e){a.uniform4uiv(this.addr,e)}function IE(a,e,t){const i=this.cache,s=e.length,o=Hc(t,s);cn(i,o)||(a.uniform1iv(this.addr,o),un(i,o));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||w0,o[c])}function UE(a,e,t){const i=this.cache,s=e.length,o=Hc(t,s);cn(i,o)||(a.uniform1iv(this.addr,o),un(i,o));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||R0,o[c])}function kE(a,e,t){const i=this.cache,s=e.length,o=Hc(t,s);cn(i,o)||(a.uniform1iv(this.addr,o),un(i,o));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||C0,o[c])}function FE(a,e,t){const i=this.cache,s=e.length,o=Hc(t,s);cn(i,o)||(a.uniform1iv(this.addr,o),un(i,o));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||A0,o[c])}function OE(a){switch(a){case 5126:return xE;case 35664:return bE;case 35665:return yE;case 35666:return SE;case 35674:return ME;case 35675:return EE;case 35676:return TE;case 5124:case 35670:return wE;case 35667:case 35671:return AE;case 35668:case 35672:return RE;case 35669:case 35673:return CE;case 5125:return PE;case 36294:return LE;case 36295:return DE;case 36296:return NE;case 35678:case 36198:case 36298:case 36306:case 35682:return IE;case 35679:case 36299:case 36307:return UE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return FE}}class BE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_E(t.type)}}class zE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OE(t.type)}}class HE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,c=s.length;o!==c;++o){const u=s[o];u.setValue(e,t[u.id],i)}}}const eh=/(\w+)(\])?(\[|\.)?/g;function sv(a,e){a.seq.push(e),a.map[e.id]=e}function VE(a,e,t){const i=a.name,s=i.length;for(eh.lastIndex=0;;){const o=eh.exec(i),c=eh.lastIndex;let u=o[1];const h=o[2]==="]",f=o[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===s){sv(t,f===void 0?new BE(u,a,e):new zE(u,a,e));break}else{let g=t.map[u];g===void 0&&(g=new HE(u),sv(t,g)),t=g}}}class Pc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);VE(o,c,this)}}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,c=t.length;o!==c;++o){const u=t[o],h=i[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function av(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const GE=37297;let jE=0;function WE(a,e){const t=a.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=s;c<o;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const ov=new xt;function XE(a){wt._getMatrix(ov,wt.workingColorSpace,a);const e=`mat3( ${ov.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(a)){case Oc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function lv(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),s=a.getShaderInfoLog(e).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+WE(a.getShaderSource(e),c)}else return s}function qE(a,e){const t=XE(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function KE(a,e){let t;switch(e){case $v:t="Linear";break;case Zv:t="Reinhard";break;case Jv:t="Cineon";break;case hf:t="ACESFilmic";break;case e0:t="AgX";break;case t0:t="Neutral";break;case tb:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pc=new V;function YE(){wt.getLuminanceCoefficients(pc);const a=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QE(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function $E(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ZE(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=a.getActiveAttrib(e,s),c=o.name;let u=1;o.type===a.FLOAT_MAT2&&(u=2),o.type===a.FLOAT_MAT3&&(u=3),o.type===a.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:a.getAttribLocation(e,c),locationSize:u}}return t}function Io(a){return a!==""}function cv(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uv(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JE=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(a){return a.replace(JE,tT)}const eT=new Map;function tT(a,e){let t=bt[e];if(t===void 0){const i=eT.get(e);if(i!==void 0)t=bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nf(t)}const nT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(a){return a.replace(nT,iT)}function iT(a,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function hv(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rT(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Yv?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Qv?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===gr&&(e="SHADOWMAP_TYPE_VSM"),e}function sT(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Aa:case Ra:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aT(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Ra:e="ENVMAP_MODE_REFRACTION";break}return e}function oT(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case df:e="ENVMAP_BLENDING_MULTIPLY";break;case Jx:e="ENVMAP_BLENDING_MIX";break;case eb:e="ENVMAP_BLENDING_ADD";break}return e}function lT(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cT(a,e,t,i){const s=a.getContext(),o=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=rT(t),f=sT(t),m=aT(t),g=oT(t),v=lT(t),b=QE(t),S=$E(o),E=s.createProgram();let y,x,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Io).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Io).join(`
`),x.length>0&&(x+=`
`)):(y=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),x=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?bt.tonemapping_pars_fragment:"",t.toneMapping!==ns?KE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,qE("linearToOutputTexel",t.outputColorSpace),YE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),c=nf(c),c=cv(c,t),c=uv(c,t),u=nf(u),u=cv(u,t),u=uv(u,t),c=dv(c),u=dv(u),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=C+y+c,M=C+x+u,z=av(s,s.VERTEX_SHADER,L),k=av(s,s.FRAGMENT_SHADER,M);s.attachShader(E,z),s.attachShader(E,k),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function N(U){if(a.debug.checkShaderErrors){const $=s.getProgramInfoLog(E).trim(),Q=s.getShaderInfoLog(z).trim(),te=s.getShaderInfoLog(k).trim();let ce=!0,le=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ce=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,E,z,k);else{const oe=lv(s,z,"vertex"),G=lv(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+$+`
`+oe+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Q===""||te==="")&&(le=!1);le&&(U.diagnostics={runnable:ce,programLog:$,vertexShader:{log:Q,prefix:y},fragmentShader:{log:te,prefix:x}})}s.deleteShader(z),s.deleteShader(k),B=new Pc(s,E),P=ZE(s,E)}let B;this.getUniforms=function(){return B===void 0&&N(this),B};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(E,GE)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=k,this}let uT=0;class dT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(o)===!1&&(c.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hT(e),t.set(e,i)),i}}class hT{constructor(e){this.id=uT++,this.code=e,this.usedTimes=0}}function fT(a,e,t,i,s,o,c){const u=new Sf,h=new dT,f=new Set,m=[],g=s.logarithmicDepthBuffer,v=s.vertexTextures;let b=s.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(P){return f.add(P),P===0?"uv":`uv${P}`}function y(P,A,U,$,Q){const te=$.fog,ce=Q.geometry,le=P.isMeshStandardMaterial?$.environment:null,oe=(P.isMeshStandardMaterial?t:e).get(P.envMap||le),G=oe&&oe.mapping===Fc?oe.image.height:null,pe=S[P.type];P.precision!==null&&(b=s.getMaxPrecision(P.precision),b!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",b,"instead."));const ue=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,O=ue!==void 0?ue.length:0;let ae=0;ce.morphAttributes.position!==void 0&&(ae=1),ce.morphAttributes.normal!==void 0&&(ae=2),ce.morphAttributes.color!==void 0&&(ae=3);let Fe,J,he,Me;if(pe){const Et=Ki[pe];Fe=Et.vertexShader,J=Et.fragmentShader}else Fe=P.vertexShader,J=P.fragmentShader,h.update(P),he=h.getVertexShaderID(P),Me=h.getFragmentShaderID(P);const ge=a.getRenderTarget(),Pe=a.state.buffers.depth.getReversed(),Ue=Q.isInstancedMesh===!0,Ke=Q.isBatchedMesh===!0,Mt=!!P.map,mt=!!P.matcap,At=!!oe,q=!!P.aoMap,Jt=!!P.lightMap,tt=!!P.bumpMap,ht=!!P.normalMap,Je=!!P.displacementMap,Rt=!!P.emissiveMap,Ye=!!P.metalnessMap,I=!!P.roughnessMap,w=P.anisotropy>0,Y=P.clearcoat>0,fe=P.dispersion>0,_e=P.iridescence>0,me=P.sheen>0,Ve=P.transmission>0,De=w&&!!P.anisotropyMap,Be=Y&&!!P.clearcoatMap,ft=Y&&!!P.clearcoatNormalMap,Ee=Y&&!!P.clearcoatRoughnessMap,ze=_e&&!!P.iridescenceMap,nt=_e&&!!P.iridescenceThicknessMap,it=me&&!!P.sheenColorMap,Ge=me&&!!P.sheenRoughnessMap,pt=!!P.specularMap,lt=!!P.specularColorMap,Ct=!!P.specularIntensityMap,X=Ve&&!!P.transmissionMap,Le=Ve&&!!P.thicknessMap,de=!!P.gradientMap,ve=!!P.alphaMap,Ie=P.alphaTest>0,ke=!!P.alphaHash,ct=!!P.extensions;let Ot=ns;P.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ot=a.toneMapping);const $t={shaderID:pe,shaderType:P.type,shaderName:P.name,vertexShader:Fe,fragmentShader:J,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:b,batching:Ke,batchingColor:Ke&&Q._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&Q.instanceColor!==null,instancingMorph:Ue&&Q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ge===null?a.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:zn,alphaToCoverage:!!P.alphaToCoverage,map:Mt,matcap:mt,envMap:At,envMapMode:At&&oe.mapping,envMapCubeUVHeight:G,aoMap:q,lightMap:Jt,bumpMap:tt,normalMap:ht,displacementMap:v&&Je,emissiveMap:Rt,normalMapObjectSpace:ht&&P.normalMapType===ob,normalMapTangentSpace:ht&&P.normalMapType===bf,metalnessMap:Ye,roughnessMap:I,anisotropy:w,anisotropyMap:De,clearcoat:Y,clearcoatMap:Be,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ee,dispersion:fe,iridescence:_e,iridescenceMap:ze,iridescenceThicknessMap:nt,sheen:me,sheenColorMap:it,sheenRoughnessMap:Ge,specularMap:pt,specularColorMap:lt,specularIntensityMap:Ct,transmission:Ve,transmissionMap:X,thicknessMap:Le,gradientMap:de,opaque:P.transparent===!1&&P.blending===ya&&P.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ie,alphaHash:ke,combine:P.combine,mapUv:Mt&&E(P.map.channel),aoMapUv:q&&E(P.aoMap.channel),lightMapUv:Jt&&E(P.lightMap.channel),bumpMapUv:tt&&E(P.bumpMap.channel),normalMapUv:ht&&E(P.normalMap.channel),displacementMapUv:Je&&E(P.displacementMap.channel),emissiveMapUv:Rt&&E(P.emissiveMap.channel),metalnessMapUv:Ye&&E(P.metalnessMap.channel),roughnessMapUv:I&&E(P.roughnessMap.channel),anisotropyMapUv:De&&E(P.anisotropyMap.channel),clearcoatMapUv:Be&&E(P.clearcoatMap.channel),clearcoatNormalMapUv:ft&&E(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&E(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&E(P.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&E(P.iridescenceThicknessMap.channel),sheenColorMapUv:it&&E(P.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&E(P.sheenRoughnessMap.channel),specularMapUv:pt&&E(P.specularMap.channel),specularColorMapUv:lt&&E(P.specularColorMap.channel),specularIntensityMapUv:Ct&&E(P.specularIntensityMap.channel),transmissionMapUv:X&&E(P.transmissionMap.channel),thicknessMapUv:Le&&E(P.thicknessMap.channel),alphaMapUv:ve&&E(P.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(ht||w),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!ce.attributes.uv&&(Mt||ve),fog:!!te,useFog:P.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Pe,skinning:Q.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:P.dithering,shadowMapEnabled:a.shadowMap.enabled&&U.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Mt&&P.map.isVideoTexture===!0&&wt.getTransfer(P.map.colorSpace)===Ut,decodeVideoTextureEmissive:Rt&&P.emissiveMap.isVideoTexture===!0&&wt.getTransfer(P.emissiveMap.colorSpace)===Ut,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ii,flipSided:P.side===On,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ct&&P.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&P.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return $t.vertexUv1s=f.has(1),$t.vertexUv2s=f.has(2),$t.vertexUv3s=f.has(3),f.clear(),$t}function x(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const U in P.defines)A.push(U),A.push(P.defines[U]);return P.isRawShaderMaterial===!1&&(C(A,P),L(A,P),A.push(a.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function C(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function L(P,A){u.disableAll(),A.supportsVertexTextures&&u.enable(0),A.instancing&&u.enable(1),A.instancingColor&&u.enable(2),A.instancingMorph&&u.enable(3),A.matcap&&u.enable(4),A.envMap&&u.enable(5),A.normalMapObjectSpace&&u.enable(6),A.normalMapTangentSpace&&u.enable(7),A.clearcoat&&u.enable(8),A.iridescence&&u.enable(9),A.alphaTest&&u.enable(10),A.vertexColors&&u.enable(11),A.vertexAlphas&&u.enable(12),A.vertexUv1s&&u.enable(13),A.vertexUv2s&&u.enable(14),A.vertexUv3s&&u.enable(15),A.vertexTangents&&u.enable(16),A.anisotropy&&u.enable(17),A.alphaHash&&u.enable(18),A.batching&&u.enable(19),A.dispersion&&u.enable(20),A.batchingColor&&u.enable(21),P.push(u.mask),u.disableAll(),A.fog&&u.enable(0),A.useFog&&u.enable(1),A.flatShading&&u.enable(2),A.logarithmicDepthBuffer&&u.enable(3),A.reverseDepthBuffer&&u.enable(4),A.skinning&&u.enable(5),A.morphTargets&&u.enable(6),A.morphNormals&&u.enable(7),A.morphColors&&u.enable(8),A.premultipliedAlpha&&u.enable(9),A.shadowMapEnabled&&u.enable(10),A.doubleSided&&u.enable(11),A.flipSided&&u.enable(12),A.useDepthPacking&&u.enable(13),A.dithering&&u.enable(14),A.transmission&&u.enable(15),A.sheen&&u.enable(16),A.opaque&&u.enable(17),A.pointsUvs&&u.enable(18),A.decodeVideoTexture&&u.enable(19),A.decodeVideoTextureEmissive&&u.enable(20),A.alphaToCoverage&&u.enable(21),P.push(u.mask)}function M(P){const A=S[P.type];let U;if(A){const $=Ki[A];U=jo.clone($.uniforms)}else U=P.uniforms;return U}function z(P,A){let U;for(let $=0,Q=m.length;$<Q;$++){const te=m[$];if(te.cacheKey===A){U=te,++U.usedTimes;break}}return U===void 0&&(U=new cT(a,A,P,o),m.push(U)),U}function k(P){if(--P.usedTimes===0){const A=m.indexOf(P);m[A]=m[m.length-1],m.pop(),P.destroy()}}function N(P){h.remove(P)}function B(){h.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:M,acquireProgram:z,releaseProgram:k,releaseShaderCache:N,programs:m,dispose:B}}function pT(){let a=new WeakMap;function e(c){return a.has(c)}function t(c){let u=a.get(c);return u===void 0&&(u={},a.set(c,u)),u}function i(c){a.delete(c)}function s(c,u,h){a.get(c)[u]=h}function o(){a=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function mT(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function fv(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function pv(){const a=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function c(g,v,b,S,E,y){let x=a[e];return x===void 0?(x={id:g.id,object:g,geometry:v,material:b,groupOrder:S,renderOrder:g.renderOrder,z:E,group:y},a[e]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=b,x.groupOrder=S,x.renderOrder=g.renderOrder,x.z=E,x.group=y),e++,x}function u(g,v,b,S,E,y){const x=c(g,v,b,S,E,y);b.transmission>0?i.push(x):b.transparent===!0?s.push(x):t.push(x)}function h(g,v,b,S,E,y){const x=c(g,v,b,S,E,y);b.transmission>0?i.unshift(x):b.transparent===!0?s.unshift(x):t.unshift(x)}function f(g,v){t.length>1&&t.sort(g||mT),i.length>1&&i.sort(v||fv),s.length>1&&s.sort(v||fv)}function m(){for(let g=e,v=a.length;g<v;g++){const b=a[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:u,unshift:h,finish:m,sort:f}}function gT(){let a=new WeakMap;function e(i,s){const o=a.get(i);let c;return o===void 0?(c=new pv,a.set(i,[c])):s>=o.length?(c=new pv,o.push(c)):c=o[s],c}function t(){a=new WeakMap}return{get:e,dispose:t}}function vT(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new $e};break;case"SpotLight":t={position:new V,direction:new V,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new V,halfWidth:new V,halfHeight:new V};break}return a[e.id]=t,t}}}function _T(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let xT=0;function bT(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function yT(a){const e=new vT,t=_T(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new V);const s=new V,o=new vt,c=new vt;function u(f){let m=0,g=0,v=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let b=0,S=0,E=0,y=0,x=0,C=0,L=0,M=0,z=0,k=0,N=0;f.sort(bT);for(let P=0,A=f.length;P<A;P++){const U=f[P],$=U.color,Q=U.intensity,te=U.distance,ce=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)m+=$.r*Q,g+=$.g*Q,v+=$.b*Q;else if(U.isLightProbe){for(let le=0;le<9;le++)i.probe[le].addScaledVector(U.sh.coefficients[le],Q);N++}else if(U.isDirectionalLight){const le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const oe=U.shadow,G=t.get(U);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,i.directionalShadow[b]=G,i.directionalShadowMap[b]=ce,i.directionalShadowMatrix[b]=U.shadow.matrix,C++}i.directional[b]=le,b++}else if(U.isSpotLight){const le=e.get(U);le.position.setFromMatrixPosition(U.matrixWorld),le.color.copy($).multiplyScalar(Q),le.distance=te,le.coneCos=Math.cos(U.angle),le.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),le.decay=U.decay,i.spot[E]=le;const oe=U.shadow;if(U.map&&(i.spotLightMap[z]=U.map,z++,oe.updateMatrices(U),U.castShadow&&k++),i.spotLightMatrix[E]=oe.matrix,U.castShadow){const G=t.get(U);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,i.spotShadow[E]=G,i.spotShadowMap[E]=ce,M++}E++}else if(U.isRectAreaLight){const le=e.get(U);le.color.copy($).multiplyScalar(Q),le.halfWidth.set(U.width*.5,0,0),le.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=le,y++}else if(U.isPointLight){const le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),le.distance=U.distance,le.decay=U.decay,U.castShadow){const oe=U.shadow,G=t.get(U);G.shadowIntensity=oe.intensity,G.shadowBias=oe.bias,G.shadowNormalBias=oe.normalBias,G.shadowRadius=oe.radius,G.shadowMapSize=oe.mapSize,G.shadowCameraNear=oe.camera.near,G.shadowCameraFar=oe.camera.far,i.pointShadow[S]=G,i.pointShadowMap[S]=ce,i.pointShadowMatrix[S]=U.shadow.matrix,L++}i.point[S]=le,S++}else if(U.isHemisphereLight){const le=e.get(U);le.skyColor.copy(U.color).multiplyScalar(Q),le.groundColor.copy(U.groundColor).multiplyScalar(Q),i.hemi[x]=le,x++}}y>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=v;const B=i.hash;(B.directionalLength!==b||B.pointLength!==S||B.spotLength!==E||B.rectAreaLength!==y||B.hemiLength!==x||B.numDirectionalShadows!==C||B.numPointShadows!==L||B.numSpotShadows!==M||B.numSpotMaps!==z||B.numLightProbes!==N)&&(i.directional.length=b,i.spot.length=E,i.rectArea.length=y,i.point.length=S,i.hemi.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=M+z-k,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=N,B.directionalLength=b,B.pointLength=S,B.spotLength=E,B.rectAreaLength=y,B.hemiLength=x,B.numDirectionalShadows=C,B.numPointShadows=L,B.numSpotShadows=M,B.numSpotMaps=z,B.numLightProbes=N,i.version=xT++)}function h(f,m){let g=0,v=0,b=0,S=0,E=0;const y=m.matrixWorldInverse;for(let x=0,C=f.length;x<C;x++){const L=f[x];if(L.isDirectionalLight){const M=i.directional[g];M.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),g++}else if(L.isSpotLight){const M=i.spot[b];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),b++}else if(L.isRectAreaLight){const M=i.rectArea[S];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(y),c.identity(),o.copy(L.matrixWorld),o.premultiply(y),c.extractRotation(o),M.halfWidth.set(L.width*.5,0,0),M.halfHeight.set(0,L.height*.5,0),M.halfWidth.applyMatrix4(c),M.halfHeight.applyMatrix4(c),S++}else if(L.isPointLight){const M=i.point[v];M.position.setFromMatrixPosition(L.matrixWorld),M.position.applyMatrix4(y),v++}else if(L.isHemisphereLight){const M=i.hemi[E];M.direction.setFromMatrixPosition(L.matrixWorld),M.direction.transformDirection(y),E++}}}return{setup:u,setupView:h,state:i}}function mv(a){const e=new yT(a),t=[],i=[];function s(m){f.camera=m,t.length=0,i.length=0}function o(m){t.push(m)}function c(m){i.push(m)}function u(){e.setup(t)}function h(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:c}}function ST(a){let e=new WeakMap;function t(s,o=0){const c=e.get(s);let u;return c===void 0?(u=new mv(a),e.set(s,[u])):o>=c.length?(u=new mv(a),c.push(u)):u=c[o],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class MT extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ET extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AT(a,e,t){let i=new Mf;const s=new We,o=new We,c=new Nt,u=new MT({depthPacking:ab}),h=new ET,f={},m=t.maxTextureSize,g={[Mr]:On,[On]:Mr,[Ii]:Ii},v=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:TT,fragmentShader:wT}),b=v.clone();b.defines.HORIZONTAL_PASS=1;const S=new Sn;S.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ot(S,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yv;let x=this.type;this.render=function(k,N,B){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;const P=a.getRenderTarget(),A=a.getActiveCubeFace(),U=a.getActiveMipmapLevel(),$=a.state;$.setBlending(br),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const Q=x!==gr&&this.type===gr,te=x===gr&&this.type!==gr;for(let ce=0,le=k.length;ce<le;ce++){const oe=k[ce],G=oe.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const pe=G.getFrameExtents();if(s.multiply(pe),o.copy(G.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/pe.x),s.x=o.x*pe.x,G.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/pe.y),s.y=o.y*pe.y,G.mapSize.y=o.y)),G.map===null||Q===!0||te===!0){const O=this.type!==gr?{minFilter:Bn,magFilter:Bn}:{};G.map!==null&&G.map.dispose(),G.map=new Bi(s.x,s.y,O),G.map.texture.name=oe.name+".shadowMap",G.camera.updateProjectionMatrix()}a.setRenderTarget(G.map),a.clear();const ue=G.getViewportCount();for(let O=0;O<ue;O++){const ae=G.getViewport(O);c.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),$.viewport(c),G.updateMatrices(oe,O),i=G.getFrustum(),M(N,B,G.camera,oe,this.type)}G.isPointLightShadow!==!0&&this.type===gr&&C(G,B),G.needsUpdate=!1}x=this.type,y.needsUpdate=!1,a.setRenderTarget(P,A,U)};function C(k,N){const B=e.update(E);v.defines.VSM_SAMPLES!==k.blurSamples&&(v.defines.VSM_SAMPLES=k.blurSamples,b.defines.VSM_SAMPLES=k.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Bi(s.x,s.y)),v.uniforms.shadow_pass.value=k.map.texture,v.uniforms.resolution.value=k.mapSize,v.uniforms.radius.value=k.radius,a.setRenderTarget(k.mapPass),a.clear(),a.renderBufferDirect(N,null,B,v,E,null),b.uniforms.shadow_pass.value=k.mapPass.texture,b.uniforms.resolution.value=k.mapSize,b.uniforms.radius.value=k.radius,a.setRenderTarget(k.map),a.clear(),a.renderBufferDirect(N,null,B,b,E,null)}function L(k,N,B,P){let A=null;const U=B.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(U!==void 0)A=U;else if(A=B.isPointLight===!0?h:u,a.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const $=A.uuid,Q=N.uuid;let te=f[$];te===void 0&&(te={},f[$]=te);let ce=te[Q];ce===void 0&&(ce=A.clone(),te[Q]=ce,N.addEventListener("dispose",z)),A=ce}if(A.visible=N.visible,A.wireframe=N.wireframe,P===gr?A.side=N.shadowSide!==null?N.shadowSide:N.side:A.side=N.shadowSide!==null?N.shadowSide:g[N.side],A.alphaMap=N.alphaMap,A.alphaTest=N.alphaTest,A.map=N.map,A.clipShadows=N.clipShadows,A.clippingPlanes=N.clippingPlanes,A.clipIntersection=N.clipIntersection,A.displacementMap=N.displacementMap,A.displacementScale=N.displacementScale,A.displacementBias=N.displacementBias,A.wireframeLinewidth=N.wireframeLinewidth,A.linewidth=N.linewidth,B.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const $=a.properties.get(A);$.light=B}return A}function M(k,N,B,P,A){if(k.visible===!1)return;if(k.layers.test(N.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&A===gr)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,k.matrixWorld);const Q=e.update(k),te=k.material;if(Array.isArray(te)){const ce=Q.groups;for(let le=0,oe=ce.length;le<oe;le++){const G=ce[le],pe=te[G.materialIndex];if(pe&&pe.visible){const ue=L(k,pe,P,A);k.onBeforeShadow(a,k,N,B,Q,ue,G),a.renderBufferDirect(B,null,Q,ue,k,G),k.onAfterShadow(a,k,N,B,Q,ue,G)}}}else if(te.visible){const ce=L(k,te,P,A);k.onBeforeShadow(a,k,N,B,Q,ce,null),a.renderBufferDirect(B,null,Q,ce,k,null),k.onAfterShadow(a,k,N,B,Q,ce,null)}}const $=k.children;for(let Q=0,te=$.length;Q<te;Q++)M($[Q],N,B,P,A)}function z(k){k.target.removeEventListener("dispose",z);for(const B in f){const P=f[B],A=k.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const RT={[_h]:xh,[bh]:Mh,[yh]:Eh,[wa]:Sh,[xh]:_h,[Mh]:bh,[Eh]:yh,[Sh]:wa};function CT(a,e){function t(){let X=!1;const Le=new Nt;let de=null;const ve=new Nt(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!X&&(a.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){X=Ie},setClear:function(Ie,ke,ct,Ot,$t){$t===!0&&(Ie*=Ot,ke*=Ot,ct*=Ot),Le.set(Ie,ke,ct,Ot),ve.equals(Le)===!1&&(a.clearColor(Ie,ke,ct,Ot),ve.copy(Le))},reset:function(){X=!1,de=null,ve.set(-1,0,0,0)}}}function i(){let X=!1,Le=!1,de=null,ve=null,Ie=null;return{setReversed:function(ke){if(Le!==ke){const ct=e.get("EXT_clip_control");Le?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const Ot=Ie;Ie=null,this.setClear(Ot)}Le=ke},getReversed:function(){return Le},setTest:function(ke){ke?ge(a.DEPTH_TEST):Pe(a.DEPTH_TEST)},setMask:function(ke){de!==ke&&!X&&(a.depthMask(ke),de=ke)},setFunc:function(ke){if(Le&&(ke=RT[ke]),ve!==ke){switch(ke){case _h:a.depthFunc(a.NEVER);break;case xh:a.depthFunc(a.ALWAYS);break;case bh:a.depthFunc(a.LESS);break;case wa:a.depthFunc(a.LEQUAL);break;case yh:a.depthFunc(a.EQUAL);break;case Sh:a.depthFunc(a.GEQUAL);break;case Mh:a.depthFunc(a.GREATER);break;case Eh:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ve=ke}},setLocked:function(ke){X=ke},setClear:function(ke){Ie!==ke&&(Le&&(ke=1-ke),a.clearDepth(ke),Ie=ke)},reset:function(){X=!1,de=null,ve=null,Ie=null,Le=!1}}}function s(){let X=!1,Le=null,de=null,ve=null,Ie=null,ke=null,ct=null,Ot=null,$t=null;return{setTest:function(Et){X||(Et?ge(a.STENCIL_TEST):Pe(a.STENCIL_TEST))},setMask:function(Et){Le!==Et&&!X&&(a.stencilMask(Et),Le=Et)},setFunc:function(Et,Ln,mn){(de!==Et||ve!==Ln||Ie!==mn)&&(a.stencilFunc(Et,Ln,mn),de=Et,ve=Ln,Ie=mn)},setOp:function(Et,Ln,mn){(ke!==Et||ct!==Ln||Ot!==mn)&&(a.stencilOp(Et,Ln,mn),ke=Et,ct=Ln,Ot=mn)},setLocked:function(Et){X=Et},setClear:function(Et){$t!==Et&&(a.clearStencil(Et),$t=Et)},reset:function(){X=!1,Le=null,de=null,ve=null,Ie=null,ke=null,ct=null,Ot=null,$t=null}}}const o=new t,c=new i,u=new s,h=new WeakMap,f=new WeakMap;let m={},g={},v=new WeakMap,b=[],S=null,E=!1,y=null,x=null,C=null,L=null,M=null,z=null,k=null,N=new $e(0,0,0),B=0,P=!1,A=null,U=null,$=null,Q=null,te=null;const ce=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,oe=0;const G=a.getParameter(a.VERSION);G.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(G)[1]),le=oe>=1):G.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),le=oe>=2);let pe=null,ue={};const O=a.getParameter(a.SCISSOR_BOX),ae=a.getParameter(a.VIEWPORT),Fe=new Nt().fromArray(O),J=new Nt().fromArray(ae);function he(X,Le,de,ve){const Ie=new Uint8Array(4),ke=a.createTexture();a.bindTexture(X,ke),a.texParameteri(X,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(X,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ct=0;ct<de;ct++)X===a.TEXTURE_3D||X===a.TEXTURE_2D_ARRAY?a.texImage3D(Le,0,a.RGBA,1,1,ve,0,a.RGBA,a.UNSIGNED_BYTE,Ie):a.texImage2D(Le+ct,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ie);return ke}const Me={};Me[a.TEXTURE_2D]=he(a.TEXTURE_2D,a.TEXTURE_2D,1),Me[a.TEXTURE_CUBE_MAP]=he(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[a.TEXTURE_2D_ARRAY]=he(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Me[a.TEXTURE_3D]=he(a.TEXTURE_3D,a.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ge(a.DEPTH_TEST),c.setFunc(wa),tt(!1),ht(vg),ge(a.CULL_FACE),q(br);function ge(X){m[X]!==!0&&(a.enable(X),m[X]=!0)}function Pe(X){m[X]!==!1&&(a.disable(X),m[X]=!1)}function Ue(X,Le){return g[X]!==Le?(a.bindFramebuffer(X,Le),g[X]=Le,X===a.DRAW_FRAMEBUFFER&&(g[a.FRAMEBUFFER]=Le),X===a.FRAMEBUFFER&&(g[a.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ke(X,Le){let de=b,ve=!1;if(X){de=v.get(Le),de===void 0&&(de=[],v.set(Le,de));const Ie=X.textures;if(de.length!==Ie.length||de[0]!==a.COLOR_ATTACHMENT0){for(let ke=0,ct=Ie.length;ke<ct;ke++)de[ke]=a.COLOR_ATTACHMENT0+ke;de.length=Ie.length,ve=!0}}else de[0]!==a.BACK&&(de[0]=a.BACK,ve=!0);ve&&a.drawBuffers(de)}function Mt(X){return S!==X?(a.useProgram(X),S=X,!0):!1}const mt={[As]:a.FUNC_ADD,[kx]:a.FUNC_SUBTRACT,[Fx]:a.FUNC_REVERSE_SUBTRACT};mt[Ox]=a.MIN,mt[Bx]=a.MAX;const At={[zx]:a.ZERO,[Hx]:a.ONE,[Vx]:a.SRC_COLOR,[gh]:a.SRC_ALPHA,[Kx]:a.SRC_ALPHA_SATURATE,[Xx]:a.DST_COLOR,[jx]:a.DST_ALPHA,[Gx]:a.ONE_MINUS_SRC_COLOR,[vh]:a.ONE_MINUS_SRC_ALPHA,[qx]:a.ONE_MINUS_DST_COLOR,[Wx]:a.ONE_MINUS_DST_ALPHA,[Yx]:a.CONSTANT_COLOR,[Qx]:a.ONE_MINUS_CONSTANT_COLOR,[$x]:a.CONSTANT_ALPHA,[Zx]:a.ONE_MINUS_CONSTANT_ALPHA};function q(X,Le,de,ve,Ie,ke,ct,Ot,$t,Et){if(X===br){E===!0&&(Pe(a.BLEND),E=!1);return}if(E===!1&&(ge(a.BLEND),E=!0),X!==Ux){if(X!==y||Et!==P){if((x!==As||M!==As)&&(a.blendEquation(a.FUNC_ADD),x=As,M=As),Et)switch(X){case ya:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ta:a.blendFunc(a.ONE,a.ONE);break;case _g:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case xg:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ya:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ta:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case _g:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case xg:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}C=null,L=null,z=null,k=null,N.set(0,0,0),B=0,y=X,P=Et}return}Ie=Ie||Le,ke=ke||de,ct=ct||ve,(Le!==x||Ie!==M)&&(a.blendEquationSeparate(mt[Le],mt[Ie]),x=Le,M=Ie),(de!==C||ve!==L||ke!==z||ct!==k)&&(a.blendFuncSeparate(At[de],At[ve],At[ke],At[ct]),C=de,L=ve,z=ke,k=ct),(Ot.equals(N)===!1||$t!==B)&&(a.blendColor(Ot.r,Ot.g,Ot.b,$t),N.copy(Ot),B=$t),y=X,P=!1}function Jt(X,Le){X.side===Ii?Pe(a.CULL_FACE):ge(a.CULL_FACE);let de=X.side===On;Le&&(de=!de),tt(de),X.blending===ya&&X.transparent===!1?q(br):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),o.setMask(X.colorWrite);const ve=X.stencilWrite;u.setTest(ve),ve&&(u.setMask(X.stencilWriteMask),u.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),u.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Rt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ge(a.SAMPLE_ALPHA_TO_COVERAGE):Pe(a.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){A!==X&&(X?a.frontFace(a.CW):a.frontFace(a.CCW),A=X)}function ht(X){X!==Nx?(ge(a.CULL_FACE),X!==U&&(X===vg?a.cullFace(a.BACK):X===Ix?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Pe(a.CULL_FACE),U=X}function Je(X){X!==$&&(le&&a.lineWidth(X),$=X)}function Rt(X,Le,de){X?(ge(a.POLYGON_OFFSET_FILL),(Q!==Le||te!==de)&&(a.polygonOffset(Le,de),Q=Le,te=de)):Pe(a.POLYGON_OFFSET_FILL)}function Ye(X){X?ge(a.SCISSOR_TEST):Pe(a.SCISSOR_TEST)}function I(X){X===void 0&&(X=a.TEXTURE0+ce-1),pe!==X&&(a.activeTexture(X),pe=X)}function w(X,Le,de){de===void 0&&(pe===null?de=a.TEXTURE0+ce-1:de=pe);let ve=ue[de];ve===void 0&&(ve={type:void 0,texture:void 0},ue[de]=ve),(ve.type!==X||ve.texture!==Le)&&(pe!==de&&(a.activeTexture(de),pe=de),a.bindTexture(X,Le||Me[X]),ve.type=X,ve.texture=Le)}function Y(){const X=ue[pe];X!==void 0&&X.type!==void 0&&(a.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function fe(){try{a.compressedTexImage2D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{a.compressedTexImage3D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{a.texSubImage2D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{a.texSubImage3D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{a.texStorage2D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{a.texStorage3D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{a.texImage2D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{a.texImage3D.apply(a,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(X){Fe.equals(X)===!1&&(a.scissor(X.x,X.y,X.z,X.w),Fe.copy(X))}function Ge(X){J.equals(X)===!1&&(a.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function pt(X,Le){let de=f.get(Le);de===void 0&&(de=new WeakMap,f.set(Le,de));let ve=de.get(X);ve===void 0&&(ve=a.getUniformBlockIndex(Le,X.name),de.set(X,ve))}function lt(X,Le){const ve=f.get(Le).get(X);h.get(Le)!==ve&&(a.uniformBlockBinding(Le,ve,X.__bindingPointIndex),h.set(Le,ve))}function Ct(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),c.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),m={},pe=null,ue={},g={},v=new WeakMap,b=[],S=null,E=!1,y=null,x=null,C=null,L=null,M=null,z=null,k=null,N=new $e(0,0,0),B=0,P=!1,A=null,U=null,$=null,Q=null,te=null,Fe.set(0,0,a.canvas.width,a.canvas.height),J.set(0,0,a.canvas.width,a.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:ge,disable:Pe,bindFramebuffer:Ue,drawBuffers:Ke,useProgram:Mt,setBlending:q,setMaterial:Jt,setFlipSided:tt,setCullFace:ht,setLineWidth:Je,setPolygonOffset:Rt,setScissorTest:Ye,activeTexture:I,bindTexture:w,unbindTexture:Y,compressedTexImage2D:fe,compressedTexImage3D:_e,texImage2D:ze,texImage3D:nt,updateUBOMapping:pt,uniformBlockBinding:lt,texStorage2D:ft,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Ve,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:it,viewport:Ge,reset:Ct}}function gv(a,e,t,i){const s=PT(i);switch(t){case o0:return a*e;case c0:return a*e;case u0:return a*e*2;case gf:return a*e/s.components*s.byteLength;case vf:return a*e/s.components*s.byteLength;case d0:return a*e*2/s.components*s.byteLength;case _f:return a*e*2/s.components*s.byteLength;case l0:return a*e*3/s.components*s.byteLength;case xi:return a*e*4/s.components*s.byteLength;case xf:return a*e*4/s.components*s.byteLength;case Tc:case wc:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Rc:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Ph:return Math.max(a,16)*Math.max(e,8)/4;case Ah:case Ch:return Math.max(a,8)*Math.max(e,8)/2;case Lh:case Dh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Nh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case zh:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case jh:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case qh:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Kh:case Yh:return Math.ceil(a/4)*Math.ceil(e/4)*16;case h0:case Qh:return Math.ceil(a/4)*Math.ceil(e/4)*8;case $h:case Zh:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PT(a){switch(a){case Er:case r0:return{byteLength:1,components:1};case Bo:case s0:case yr:return{byteLength:2,components:1};case pf:case mf:return{byteLength:2,components:4};case Cs:case ff:case Fi:return{byteLength:4,components:1};case a0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function LT(a,e,t,i,s,o,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new We,m=new WeakMap;let g;const v=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(I,w){return b?new OffscreenCanvas(I,w):Go("canvas")}function E(I,w,Y){let fe=1;const _e=Ye(I);if((_e.width>Y||_e.height>Y)&&(fe=Y/Math.max(_e.width,_e.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const me=Math.floor(fe*_e.width),Ve=Math.floor(fe*_e.height);g===void 0&&(g=S(me,Ve));const De=w?S(me,Ve):g;return De.width=me,De.height=Ve,De.getContext("2d").drawImage(I,0,0,me,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+me+"x"+Ve+")."),De}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){a.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?a.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function L(I,w,Y,fe,_e=!1){if(I!==null){if(a[I]!==void 0)return a[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me=w;if(w===a.RED&&(Y===a.FLOAT&&(me=a.R32F),Y===a.HALF_FLOAT&&(me=a.R16F),Y===a.UNSIGNED_BYTE&&(me=a.R8)),w===a.RED_INTEGER&&(Y===a.UNSIGNED_BYTE&&(me=a.R8UI),Y===a.UNSIGNED_SHORT&&(me=a.R16UI),Y===a.UNSIGNED_INT&&(me=a.R32UI),Y===a.BYTE&&(me=a.R8I),Y===a.SHORT&&(me=a.R16I),Y===a.INT&&(me=a.R32I)),w===a.RG&&(Y===a.FLOAT&&(me=a.RG32F),Y===a.HALF_FLOAT&&(me=a.RG16F),Y===a.UNSIGNED_BYTE&&(me=a.RG8)),w===a.RG_INTEGER&&(Y===a.UNSIGNED_BYTE&&(me=a.RG8UI),Y===a.UNSIGNED_SHORT&&(me=a.RG16UI),Y===a.UNSIGNED_INT&&(me=a.RG32UI),Y===a.BYTE&&(me=a.RG8I),Y===a.SHORT&&(me=a.RG16I),Y===a.INT&&(me=a.RG32I)),w===a.RGB_INTEGER&&(Y===a.UNSIGNED_BYTE&&(me=a.RGB8UI),Y===a.UNSIGNED_SHORT&&(me=a.RGB16UI),Y===a.UNSIGNED_INT&&(me=a.RGB32UI),Y===a.BYTE&&(me=a.RGB8I),Y===a.SHORT&&(me=a.RGB16I),Y===a.INT&&(me=a.RGB32I)),w===a.RGBA_INTEGER&&(Y===a.UNSIGNED_BYTE&&(me=a.RGBA8UI),Y===a.UNSIGNED_SHORT&&(me=a.RGBA16UI),Y===a.UNSIGNED_INT&&(me=a.RGBA32UI),Y===a.BYTE&&(me=a.RGBA8I),Y===a.SHORT&&(me=a.RGBA16I),Y===a.INT&&(me=a.RGBA32I)),w===a.RGB&&Y===a.UNSIGNED_INT_5_9_9_9_REV&&(me=a.RGB9_E5),w===a.RGBA){const Ve=_e?Oc:wt.getTransfer(fe);Y===a.FLOAT&&(me=a.RGBA32F),Y===a.HALF_FLOAT&&(me=a.RGBA16F),Y===a.UNSIGNED_BYTE&&(me=Ve===Ut?a.SRGB8_ALPHA8:a.RGBA8),Y===a.UNSIGNED_SHORT_4_4_4_4&&(me=a.RGBA4),Y===a.UNSIGNED_SHORT_5_5_5_1&&(me=a.RGB5_A1)}return(me===a.R16F||me===a.R32F||me===a.RG16F||me===a.RG32F||me===a.RGBA16F||me===a.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function M(I,w){let Y;return I?w===null||w===Cs||w===Pa?Y=a.DEPTH24_STENCIL8:w===Fi?Y=a.DEPTH32F_STENCIL8:w===Bo&&(Y=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Cs||w===Pa?Y=a.DEPTH_COMPONENT24:w===Fi?Y=a.DEPTH_COMPONENT32F:w===Bo&&(Y=a.DEPTH_COMPONENT16),Y}function z(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bn&&I.minFilter!==ai?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function k(I){const w=I.target;w.removeEventListener("dispose",k),B(w),w.isVideoTexture&&m.delete(w)}function N(I){const w=I.target;w.removeEventListener("dispose",N),A(w)}function B(I){const w=i.get(I);if(w.__webglInit===void 0)return;const Y=I.source,fe=v.get(Y);if(fe){const _e=fe[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&P(I),Object.keys(fe).length===0&&v.delete(Y)}i.remove(I)}function P(I){const w=i.get(I);a.deleteTexture(w.__webglTexture);const Y=I.source,fe=v.get(Y);delete fe[w.__cacheKey],c.memory.textures--}function A(I){const w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(w.__webglFramebuffer[fe]))for(let _e=0;_e<w.__webglFramebuffer[fe].length;_e++)a.deleteFramebuffer(w.__webglFramebuffer[fe][_e]);else a.deleteFramebuffer(w.__webglFramebuffer[fe]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[fe])}else{if(Array.isArray(w.__webglFramebuffer))for(let fe=0;fe<w.__webglFramebuffer.length;fe++)a.deleteFramebuffer(w.__webglFramebuffer[fe]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let fe=0;fe<w.__webglColorRenderbuffer.length;fe++)w.__webglColorRenderbuffer[fe]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[fe]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=I.textures;for(let fe=0,_e=Y.length;fe<_e;fe++){const me=i.get(Y[fe]);me.__webglTexture&&(a.deleteTexture(me.__webglTexture),c.memory.textures--),i.remove(Y[fe])}i.remove(I)}let U=0;function $(){U=0}function Q(){const I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function te(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ce(I,w){const Y=i.get(I);if(I.isVideoTexture&&Je(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){const fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Y,I,w);return}}t.bindTexture(a.TEXTURE_2D,Y.__webglTexture,a.TEXTURE0+w)}function le(I,w){const Y=i.get(I);if(I.version>0&&Y.__version!==I.version){J(Y,I,w);return}t.bindTexture(a.TEXTURE_2D_ARRAY,Y.__webglTexture,a.TEXTURE0+w)}function oe(I,w){const Y=i.get(I);if(I.version>0&&Y.__version!==I.version){J(Y,I,w);return}t.bindTexture(a.TEXTURE_3D,Y.__webglTexture,a.TEXTURE0+w)}function G(I,w){const Y=i.get(I);if(I.version>0&&Y.__version!==I.version){he(Y,I,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,Y.__webglTexture,a.TEXTURE0+w)}const pe={[Ca]:a.REPEAT,[es]:a.CLAMP_TO_EDGE,[Dc]:a.MIRRORED_REPEAT},ue={[Bn]:a.NEAREST,[i0]:a.NEAREST_MIPMAP_NEAREST,[Do]:a.NEAREST_MIPMAP_LINEAR,[ai]:a.LINEAR,[Ec]:a.LINEAR_MIPMAP_NEAREST,[_r]:a.LINEAR_MIPMAP_LINEAR},O={[lb]:a.NEVER,[pb]:a.ALWAYS,[cb]:a.LESS,[p0]:a.LEQUAL,[ub]:a.EQUAL,[fb]:a.GEQUAL,[db]:a.GREATER,[hb]:a.NOTEQUAL};function ae(I,w){if(w.type===Fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ai||w.magFilter===Ec||w.magFilter===Do||w.magFilter===_r||w.minFilter===ai||w.minFilter===Ec||w.minFilter===Do||w.minFilter===_r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(I,a.TEXTURE_WRAP_S,pe[w.wrapS]),a.texParameteri(I,a.TEXTURE_WRAP_T,pe[w.wrapT]),(I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY)&&a.texParameteri(I,a.TEXTURE_WRAP_R,pe[w.wrapR]),a.texParameteri(I,a.TEXTURE_MAG_FILTER,ue[w.magFilter]),a.texParameteri(I,a.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(a.texParameteri(I,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(I,a.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bn||w.minFilter!==Do&&w.minFilter!==_r||w.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");a.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Fe(I,w){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",k));const fe=w.source;let _e=v.get(fe);_e===void 0&&(_e={},v.set(fe,_e));const me=te(w);if(me!==I.__cacheKey){_e[me]===void 0&&(_e[me]={texture:a.createTexture(),usedTimes:0},c.memory.textures++,Y=!0),_e[me].usedTimes++;const Ve=_e[I.__cacheKey];Ve!==void 0&&(_e[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&P(w)),I.__cacheKey=me,I.__webglTexture=_e[me].texture}return Y}function J(I,w,Y){let fe=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=a.TEXTURE_3D);const _e=Fe(I,w),me=w.source;t.bindTexture(fe,I.__webglTexture,a.TEXTURE0+Y);const Ve=i.get(me);if(me.version!==Ve.__version||_e===!0){t.activeTexture(a.TEXTURE0+Y);const De=wt.getPrimaries(wt.workingColorSpace),Be=w.colorSpace===Jr?null:wt.getPrimaries(w.colorSpace),ft=w.colorSpace===Jr||De===Be?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ee=E(w.image,!1,s.maxTextureSize);Ee=Rt(w,Ee);const ze=o.convert(w.format,w.colorSpace),nt=o.convert(w.type);let it=L(w.internalFormat,ze,nt,w.colorSpace,w.isVideoTexture);ae(fe,w);let Ge;const pt=w.mipmaps,lt=w.isVideoTexture!==!0,Ct=Ve.__version===void 0||_e===!0,X=me.dataReady,Le=z(w,Ee);if(w.isDepthTexture)it=M(w.format===La,w.type),Ct&&(lt?t.texStorage2D(a.TEXTURE_2D,1,it,Ee.width,Ee.height):t.texImage2D(a.TEXTURE_2D,0,it,Ee.width,Ee.height,0,ze,nt,null));else if(w.isDataTexture)if(pt.length>0){lt&&Ct&&t.texStorage2D(a.TEXTURE_2D,Le,it,pt[0].width,pt[0].height);for(let de=0,ve=pt.length;de<ve;de++)Ge=pt[de],lt?X&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,Ge.width,Ge.height,ze,nt,Ge.data):t.texImage2D(a.TEXTURE_2D,de,it,Ge.width,Ge.height,0,ze,nt,Ge.data);w.generateMipmaps=!1}else lt?(Ct&&t.texStorage2D(a.TEXTURE_2D,Le,it,Ee.width,Ee.height),X&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Ee.width,Ee.height,ze,nt,Ee.data)):t.texImage2D(a.TEXTURE_2D,0,it,Ee.width,Ee.height,0,ze,nt,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){lt&&Ct&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Le,it,pt[0].width,pt[0].height,Ee.depth);for(let de=0,ve=pt.length;de<ve;de++)if(Ge=pt[de],w.format!==xi)if(ze!==null)if(lt){if(X)if(w.layerUpdates.size>0){const Ie=gv(Ge.width,Ge.height,w.format,w.type);for(const ke of w.layerUpdates){const ct=Ge.data.subarray(ke*Ie/Ge.data.BYTES_PER_ELEMENT,(ke+1)*Ie/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,ke,Ge.width,Ge.height,1,ze,ct)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,0,Ge.width,Ge.height,Ee.depth,ze,Ge.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,de,it,Ge.width,Ge.height,Ee.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?X&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,0,Ge.width,Ge.height,Ee.depth,ze,nt,Ge.data):t.texImage3D(a.TEXTURE_2D_ARRAY,de,it,Ge.width,Ge.height,Ee.depth,0,ze,nt,Ge.data)}else{lt&&Ct&&t.texStorage2D(a.TEXTURE_2D,Le,it,pt[0].width,pt[0].height);for(let de=0,ve=pt.length;de<ve;de++)Ge=pt[de],w.format!==xi?ze!==null?lt?X&&t.compressedTexSubImage2D(a.TEXTURE_2D,de,0,0,Ge.width,Ge.height,ze,Ge.data):t.compressedTexImage2D(a.TEXTURE_2D,de,it,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?X&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,Ge.width,Ge.height,ze,nt,Ge.data):t.texImage2D(a.TEXTURE_2D,de,it,Ge.width,Ge.height,0,ze,nt,Ge.data)}else if(w.isDataArrayTexture)if(lt){if(Ct&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Le,it,Ee.width,Ee.height,Ee.depth),X)if(w.layerUpdates.size>0){const de=gv(Ee.width,Ee.height,w.format,w.type);for(const ve of w.layerUpdates){const Ie=Ee.data.subarray(ve*de/Ee.data.BYTES_PER_ELEMENT,(ve+1)*de/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ve,Ee.width,Ee.height,1,ze,nt,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,nt,Ee.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,it,Ee.width,Ee.height,Ee.depth,0,ze,nt,Ee.data);else if(w.isData3DTexture)lt?(Ct&&t.texStorage3D(a.TEXTURE_3D,Le,it,Ee.width,Ee.height,Ee.depth),X&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,nt,Ee.data)):t.texImage3D(a.TEXTURE_3D,0,it,Ee.width,Ee.height,Ee.depth,0,ze,nt,Ee.data);else if(w.isFramebufferTexture){if(Ct)if(lt)t.texStorage2D(a.TEXTURE_2D,Le,it,Ee.width,Ee.height);else{let de=Ee.width,ve=Ee.height;for(let Ie=0;Ie<Le;Ie++)t.texImage2D(a.TEXTURE_2D,Ie,it,de,ve,0,ze,nt,null),de>>=1,ve>>=1}}else if(pt.length>0){if(lt&&Ct){const de=Ye(pt[0]);t.texStorage2D(a.TEXTURE_2D,Le,it,de.width,de.height)}for(let de=0,ve=pt.length;de<ve;de++)Ge=pt[de],lt?X&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,ze,nt,Ge):t.texImage2D(a.TEXTURE_2D,de,it,ze,nt,Ge);w.generateMipmaps=!1}else if(lt){if(Ct){const de=Ye(Ee);t.texStorage2D(a.TEXTURE_2D,Le,it,de.width,de.height)}X&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ze,nt,Ee)}else t.texImage2D(a.TEXTURE_2D,0,it,ze,nt,Ee);y(w)&&x(fe),Ve.__version=me.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function he(I,w,Y){if(w.image.length!==6)return;const fe=Fe(I,w),_e=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,I.__webglTexture,a.TEXTURE0+Y);const me=i.get(_e);if(_e.version!==me.__version||fe===!0){t.activeTexture(a.TEXTURE0+Y);const Ve=wt.getPrimaries(wt.workingColorSpace),De=w.colorSpace===Jr?null:wt.getPrimaries(w.colorSpace),Be=w.colorSpace===Jr||Ve===De?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const ft=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,ze=[];for(let ve=0;ve<6;ve++)!ft&&!Ee?ze[ve]=E(w.image[ve],!0,s.maxCubemapSize):ze[ve]=Ee?w.image[ve].image:w.image[ve],ze[ve]=Rt(w,ze[ve]);const nt=ze[0],it=o.convert(w.format,w.colorSpace),Ge=o.convert(w.type),pt=L(w.internalFormat,it,Ge,w.colorSpace),lt=w.isVideoTexture!==!0,Ct=me.__version===void 0||fe===!0,X=_e.dataReady;let Le=z(w,nt);ae(a.TEXTURE_CUBE_MAP,w);let de;if(ft){lt&&Ct&&t.texStorage2D(a.TEXTURE_CUBE_MAP,Le,pt,nt.width,nt.height);for(let ve=0;ve<6;ve++){de=ze[ve].mipmaps;for(let Ie=0;Ie<de.length;Ie++){const ke=de[Ie];w.format!==xi?it!==null?lt?X&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,0,0,ke.width,ke.height,it,ke.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,pt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?X&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,0,0,ke.width,ke.height,it,Ge,ke.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,pt,ke.width,ke.height,0,it,Ge,ke.data)}}}else{if(de=w.mipmaps,lt&&Ct){de.length>0&&Le++;const ve=Ye(ze[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,Le,pt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ee){lt?X&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ze[ve].width,ze[ve].height,it,Ge,ze[ve].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,ze[ve].width,ze[ve].height,0,it,Ge,ze[ve].data);for(let Ie=0;Ie<de.length;Ie++){const ct=de[Ie].image[ve].image;lt?X&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,0,0,ct.width,ct.height,it,Ge,ct.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,pt,ct.width,ct.height,0,it,Ge,ct.data)}}else{lt?X&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,it,Ge,ze[ve]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,it,Ge,ze[ve]);for(let Ie=0;Ie<de.length;Ie++){const ke=de[Ie];lt?X&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,0,0,it,Ge,ke.image[ve]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,pt,it,Ge,ke.image[ve])}}}y(w)&&x(a.TEXTURE_CUBE_MAP),me.__version=_e.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Me(I,w,Y,fe,_e,me){const Ve=o.convert(Y.format,Y.colorSpace),De=o.convert(Y.type),Be=L(Y.internalFormat,Ve,De,Y.colorSpace),ft=i.get(w),Ee=i.get(Y);if(Ee.__renderTarget=w,!ft.__hasExternalTextures){const ze=Math.max(1,w.width>>me),nt=Math.max(1,w.height>>me);_e===a.TEXTURE_3D||_e===a.TEXTURE_2D_ARRAY?t.texImage3D(_e,me,Be,ze,nt,w.depth,0,Ve,De,null):t.texImage2D(_e,me,Be,ze,nt,0,Ve,De,null)}t.bindFramebuffer(a.FRAMEBUFFER,I),ht(w)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,fe,_e,Ee.__webglTexture,0,tt(w)):(_e===a.TEXTURE_2D||_e>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,fe,_e,Ee.__webglTexture,me),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ge(I,w,Y){if(a.bindRenderbuffer(a.RENDERBUFFER,I),w.depthBuffer){const fe=w.depthTexture,_e=fe&&fe.isDepthTexture?fe.type:null,me=M(w.stencilBuffer,_e),Ve=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,De=tt(w);ht(w)?u.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,De,me,w.width,w.height):Y?a.renderbufferStorageMultisample(a.RENDERBUFFER,De,me,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,me,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ve,a.RENDERBUFFER,I)}else{const fe=w.textures;for(let _e=0;_e<fe.length;_e++){const me=fe[_e],Ve=o.convert(me.format,me.colorSpace),De=o.convert(me.type),Be=L(me.internalFormat,Ve,De,me.colorSpace),ft=tt(w);Y&&ht(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,ft,Be,w.width,w.height):ht(w)?u.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ft,Be,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Be,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Pe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=i.get(w.depthTexture);fe.__renderTarget=w,(!fe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce(w.depthTexture,0);const _e=fe.__webglTexture,me=tt(w);if(w.depthTexture.format===Sa)ht(w)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,_e,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,_e,0);else if(w.depthTexture.format===La)ht(w)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,_e,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ue(I){const w=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const fe=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",_e)};fe.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=fe}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Pe(w.__webglFramebuffer,I)}else if(Y){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=a.createRenderbuffer(),ge(w.__webglDepthbuffer[fe],I,!1);else{const _e=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[fe];a.bindRenderbuffer(a.RENDERBUFFER,me),a.framebufferRenderbuffer(a.FRAMEBUFFER,_e,a.RENDERBUFFER,me)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),ge(w.__webglDepthbuffer,I,!1);else{const fe=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,_e),a.framebufferRenderbuffer(a.FRAMEBUFFER,fe,a.RENDERBUFFER,_e)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ke(I,w,Y){const fe=i.get(I);w!==void 0&&Me(fe.__webglFramebuffer,I,I.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),Y!==void 0&&Ue(I)}function Mt(I){const w=I.texture,Y=i.get(I),fe=i.get(w);I.addEventListener("dispose",N);const _e=I.textures,me=I.isWebGLCubeRenderTarget===!0,Ve=_e.length>1;if(Ve||(fe.__webglTexture===void 0&&(fe.__webglTexture=a.createTexture()),fe.__version=w.version,c.memory.textures++),me){Y.__webglFramebuffer=[];for(let De=0;De<6;De++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[De]=[];for(let Be=0;Be<w.mipmaps.length;Be++)Y.__webglFramebuffer[De][Be]=a.createFramebuffer()}else Y.__webglFramebuffer[De]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let De=0;De<w.mipmaps.length;De++)Y.__webglFramebuffer[De]=a.createFramebuffer()}else Y.__webglFramebuffer=a.createFramebuffer();if(Ve)for(let De=0,Be=_e.length;De<Be;De++){const ft=i.get(_e[De]);ft.__webglTexture===void 0&&(ft.__webglTexture=a.createTexture(),c.memory.textures++)}if(I.samples>0&&ht(I)===!1){Y.__webglMultisampledFramebuffer=a.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let De=0;De<_e.length;De++){const Be=_e[De];Y.__webglColorRenderbuffer[De]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,Y.__webglColorRenderbuffer[De]);const ft=o.convert(Be.format,Be.colorSpace),Ee=o.convert(Be.type),ze=L(Be.internalFormat,ft,Ee,Be.colorSpace,I.isXRRenderTarget===!0),nt=tt(I);a.renderbufferStorageMultisample(a.RENDERBUFFER,nt,ze,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+De,a.RENDERBUFFER,Y.__webglColorRenderbuffer[De])}a.bindRenderbuffer(a.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=a.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(me){t.bindTexture(a.TEXTURE_CUBE_MAP,fe.__webglTexture),ae(a.TEXTURE_CUBE_MAP,w);for(let De=0;De<6;De++)if(w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)Me(Y.__webglFramebuffer[De][Be],I,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+De,Be);else Me(Y.__webglFramebuffer[De],I,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);y(w)&&x(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let De=0,Be=_e.length;De<Be;De++){const ft=_e[De],Ee=i.get(ft);t.bindTexture(a.TEXTURE_2D,Ee.__webglTexture),ae(a.TEXTURE_2D,ft),Me(Y.__webglFramebuffer,I,ft,a.COLOR_ATTACHMENT0+De,a.TEXTURE_2D,0),y(ft)&&x(a.TEXTURE_2D)}t.unbindTexture()}else{let De=a.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(De=I.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(De,fe.__webglTexture),ae(De,w),w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)Me(Y.__webglFramebuffer[Be],I,w,a.COLOR_ATTACHMENT0,De,Be);else Me(Y.__webglFramebuffer,I,w,a.COLOR_ATTACHMENT0,De,0);y(w)&&x(De),t.unbindTexture()}I.depthBuffer&&Ue(I)}function mt(I){const w=I.textures;for(let Y=0,fe=w.length;Y<fe;Y++){const _e=w[Y];if(y(_e)){const me=C(I),Ve=i.get(_e).__webglTexture;t.bindTexture(me,Ve),x(me),t.unbindTexture()}}}const At=[],q=[];function Jt(I){if(I.samples>0){if(ht(I)===!1){const w=I.textures,Y=I.width,fe=I.height;let _e=a.COLOR_BUFFER_BIT;const me=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ve=i.get(I),De=w.length>1;if(De)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(a.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Be,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Ve.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Be,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_e|=a.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_e|=a.STENCIL_BUFFER_BIT)),De){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ve.__webglColorRenderbuffer[Be]);const ft=i.get(w[Be]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,ft,0)}a.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,_e,a.NEAREST),h===!0&&(At.length=0,q.length=0,At.push(a.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(At.push(me),q.push(me),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,q)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),De)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(a.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Be,a.RENDERBUFFER,Ve.__webglColorRenderbuffer[Be]);const ft=i.get(w[Be]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Ve.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Be,a.TEXTURE_2D,ft,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const w=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function tt(I){return Math.min(s.maxSamples,I.samples)}function ht(I){const w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(I){const w=c.render.frame;m.get(I)!==w&&(m.set(I,w),I.update())}function Rt(I,w){const Y=I.colorSpace,fe=I.format,_e=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==zn&&Y!==Jr&&(wt.getTransfer(Y)===Ut?(fe!==xi||_e!==Er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=Q,this.resetTextureUnits=$,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=oe,this.setTextureCube=G,this.rebindTextures=Ke,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ht}function DT(a,e){function t(i,s=Jr){let o;const c=wt.getTransfer(s);if(i===Er)return a.UNSIGNED_BYTE;if(i===pf)return a.UNSIGNED_SHORT_4_4_4_4;if(i===mf)return a.UNSIGNED_SHORT_5_5_5_1;if(i===a0)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===r0)return a.BYTE;if(i===s0)return a.SHORT;if(i===Bo)return a.UNSIGNED_SHORT;if(i===ff)return a.INT;if(i===Cs)return a.UNSIGNED_INT;if(i===Fi)return a.FLOAT;if(i===yr)return a.HALF_FLOAT;if(i===o0)return a.ALPHA;if(i===l0)return a.RGB;if(i===xi)return a.RGBA;if(i===c0)return a.LUMINANCE;if(i===u0)return a.LUMINANCE_ALPHA;if(i===Sa)return a.DEPTH_COMPONENT;if(i===La)return a.DEPTH_STENCIL;if(i===gf)return a.RED;if(i===vf)return a.RED_INTEGER;if(i===d0)return a.RG;if(i===_f)return a.RG_INTEGER;if(i===xf)return a.RGBA_INTEGER;if(i===Tc||i===wc||i===Ac||i===Rc)if(c===Ut)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Tc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Tc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ac)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ah||i===Rh||i===Ch||i===Ph)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ah)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ch)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ph)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lh||i===Dh||i===Nh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Lh||i===Dh)return c===Ut?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Nh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ih||i===Uh||i===kh||i===Fh||i===Oh||i===Bh||i===zh||i===Hh||i===Vh||i===Gh||i===jh||i===Wh||i===Xh||i===qh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ih)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return c===Ut?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Kh||i===Yh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Cc)return c===Ut?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===h0||i===Qh||i===$h||i===Zh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Cc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Qh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$h)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}class NT extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cn extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IT={type:"move"};class th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,i),x=this._getHandJoint(f,E);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const m=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],v=m.position.distanceTo(g.position),b=.02,S=.005;f.inputState.pinching&&v>b+S?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=b-S&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(IT)))}return u!==null&&(u.visible=s!==null),h!==null&&(h.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const UT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kT=`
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

}`;class FT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new ln,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bn({vertexShader:UT,fragmentShader:kT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Bc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OT extends Ps{constructor(e,t){super();const i=this;let s=null,o=1,c=null,u="local-floor",h=1,f=null,m=null,g=null,v=null,b=null,S=null;const E=new FT,y=t.getContextAttributes();let x=null,C=null;const L=[],M=[],z=new We;let k=null;const N=new Pn;N.viewport=new Nt;const B=new Pn;B.viewport=new Nt;const P=[N,B],A=new NT;let U=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=L[J];return he===void 0&&(he=new th,L[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=L[J];return he===void 0&&(he=new th,L[J]=he),he.getGripSpace()},this.getHand=function(J){let he=L[J];return he===void 0&&(he=new th,L[J]=he),he.getHandSpace()};function Q(J){const he=M.indexOf(J.inputSource);if(he===-1)return;const Me=L[he];Me!==void 0&&(Me.update(J.inputSource,J.frame,f||c),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function te(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ce);for(let J=0;J<L.length;J++){const he=M[J];he!==null&&(M[J]=null,L[J].disconnect(he))}U=null,$=null,E.reset(),e.setRenderTarget(x),b=null,v=null,g=null,s=null,C=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return v!==null?v:b},this.getBinding=function(){return g},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){const he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};b=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),C=new Bi(b.framebufferWidth,b.framebufferHeight,{format:xi,type:Er,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let he=null,Me=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?La:Sa,Me=y.stencil?Pa:Cs);const Pe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:o};g=new XRWebGLBinding(s,t),v=g.createProjectionLayer(Pe),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),C=new Bi(v.textureWidth,v.textureHeight,{format:xi,type:Er,depthTexture:new T0(v.textureWidth,v.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await s.requestReferenceSpace(u),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ce(J){for(let he=0;he<J.removed.length;he++){const Me=J.removed[he],ge=M.indexOf(Me);ge>=0&&(M[ge]=null,L[ge].disconnect(Me))}for(let he=0;he<J.added.length;he++){const Me=J.added[he];let ge=M.indexOf(Me);if(ge===-1){for(let Ue=0;Ue<L.length;Ue++)if(Ue>=M.length){M.push(Me),ge=Ue;break}else if(M[Ue]===null){M[Ue]=Me,ge=Ue;break}if(ge===-1)break}const Pe=L[ge];Pe&&Pe.connect(Me)}}const le=new V,oe=new V;function G(J,he,Me){le.setFromMatrixPosition(he.matrixWorld),oe.setFromMatrixPosition(Me.matrixWorld);const ge=le.distanceTo(oe),Pe=he.projectionMatrix.elements,Ue=Me.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Mt=Pe[14]/(Pe[10]+1),mt=(Pe[9]+1)/Pe[5],At=(Pe[9]-1)/Pe[5],q=(Pe[8]-1)/Pe[0],Jt=(Ue[8]+1)/Ue[0],tt=Ke*q,ht=Ke*Jt,Je=ge/(-q+Jt),Rt=Je*-q;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ(Je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ye=Ke+Je,I=Mt+Je,w=tt-Rt,Y=ht+(ge-Rt),fe=mt*Mt/I*Ye,_e=At*Mt/I*Ye;J.projectionMatrix.makePerspective(w,Y,fe,_e,Ye,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pe(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,Me=J.far;E.texture!==null&&(E.depthNear>0&&(he=E.depthNear),E.depthFar>0&&(Me=E.depthFar)),A.near=B.near=N.near=he,A.far=B.far=N.far=Me,(U!==A.near||$!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,$=A.far),N.layers.mask=J.layers.mask|2,B.layers.mask=J.layers.mask|4,A.layers.mask=N.layers.mask|B.layers.mask;const ge=J.parent,Pe=A.cameras;pe(A,ge);for(let Ue=0;Ue<Pe.length;Ue++)pe(Pe[Ue],ge);Pe.length===2?G(A,N,B):A.projectionMatrix.copy(N.projectionMatrix),ue(J,A,ge)};function ue(J,he,Me){Me===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Da*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(v===null&&b===null))return h},this.setFoveation=function(J){h=J,v!==null&&(v.fixedFoveation=J),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let O=null;function ae(J,he){if(m=he.getViewerPose(f||c),S=he,m!==null){const Me=m.views;b!==null&&(e.setRenderTargetFramebuffer(C,b.framebuffer),e.setRenderTarget(C));let ge=!1;Me.length!==A.cameras.length&&(A.cameras.length=0,ge=!0);for(let Ue=0;Ue<Me.length;Ue++){const Ke=Me[Ue];let Mt=null;if(b!==null)Mt=b.getViewport(Ke);else{const At=g.getViewSubImage(v,Ke);Mt=At.viewport,Ue===0&&(e.setRenderTargetTextures(C,At.colorTexture,v.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(C))}let mt=P[Ue];mt===void 0&&(mt=new Pn,mt.layers.enable(Ue),mt.viewport=new Nt,P[Ue]=mt),mt.matrix.fromArray(Ke.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ke.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ue===0&&(A.matrix.copy(mt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ge===!0&&A.cameras.push(mt)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=g.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&E.init(e,Ue,s.renderState)}}for(let Me=0;Me<L.length;Me++){const ge=M[Me],Pe=L[Me];ge!==null&&Pe!==void 0&&Pe.update(ge,he,f||c)}O&&O(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),S=null}const Fe=new E0;Fe.setAnimationLoop(ae),this.setAnimationLoop=function(J){O=J},this.dispose=function(){}}}const Es=new Vi,BT=new vt;function zT(a,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function i(y,x){x.color.getRGB(y.fogColor.value,y0(a)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function s(y,x,C,L,M){x.isMeshBasicMaterial||x.isMeshLambertMaterial?o(y,x):x.isMeshToonMaterial?(o(y,x),g(y,x)):x.isMeshPhongMaterial?(o(y,x),m(y,x)):x.isMeshStandardMaterial?(o(y,x),v(y,x),x.isMeshPhysicalMaterial&&b(y,x,M)):x.isMeshMatcapMaterial?(o(y,x),S(y,x)):x.isMeshDepthMaterial?o(y,x):x.isMeshDistanceMaterial?(o(y,x),E(y,x)):x.isMeshNormalMaterial?o(y,x):x.isLineBasicMaterial?(c(y,x),x.isLineDashedMaterial&&u(y,x)):x.isPointsMaterial?h(y,x,C,L):x.isSpriteMaterial?f(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function o(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===On&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===On&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const C=e.get(x),L=C.envMap,M=C.envMapRotation;L&&(y.envMap.value=L,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),y.envMapRotation.value.setFromMatrix4(BT.makeRotationFromEuler(Es)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function c(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function u(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function h(y,x,C,L){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*C,y.scale.value=L*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function f(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function m(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function v(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function b(y,x,C){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,x){x.matcap&&(y.matcap.value=x.matcap)}function E(y,x){const C=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function HT(a,e,t,i){let s={},o={},c=[];const u=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,L){const M=L.program;i.uniformBlockBinding(C,M)}function f(C,L){let M=s[C.id];M===void 0&&(S(C),M=m(C),s[C.id]=M,C.addEventListener("dispose",y));const z=L.program;i.updateUBOMapping(C,z);const k=e.render.frame;o[C.id]!==k&&(v(C),o[C.id]=k)}function m(C){const L=g();C.__bindingPointIndex=L;const M=a.createBuffer(),z=C.__size,k=C.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,z,k),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,L,M),M}function g(){for(let C=0;C<u;C++)if(c.indexOf(C)===-1)return c.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const L=s[C.id],M=C.uniforms,z=C.__cache;a.bindBuffer(a.UNIFORM_BUFFER,L);for(let k=0,N=M.length;k<N;k++){const B=Array.isArray(M[k])?M[k]:[M[k]];for(let P=0,A=B.length;P<A;P++){const U=B[P];if(b(U,k,P,z)===!0){const $=U.__offset,Q=Array.isArray(U.value)?U.value:[U.value];let te=0;for(let ce=0;ce<Q.length;ce++){const le=Q[ce],oe=E(le);typeof le=="number"||typeof le=="boolean"?(U.__data[0]=le,a.bufferSubData(a.UNIFORM_BUFFER,$+te,U.__data)):le.isMatrix3?(U.__data[0]=le.elements[0],U.__data[1]=le.elements[1],U.__data[2]=le.elements[2],U.__data[3]=0,U.__data[4]=le.elements[3],U.__data[5]=le.elements[4],U.__data[6]=le.elements[5],U.__data[7]=0,U.__data[8]=le.elements[6],U.__data[9]=le.elements[7],U.__data[10]=le.elements[8],U.__data[11]=0):(le.toArray(U.__data,te),te+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,$,U.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function b(C,L,M,z){const k=C.value,N=L+"_"+M;if(z[N]===void 0)return typeof k=="number"||typeof k=="boolean"?z[N]=k:z[N]=k.clone(),!0;{const B=z[N];if(typeof k=="number"||typeof k=="boolean"){if(B!==k)return z[N]=k,!0}else if(B.equals(k)===!1)return B.copy(k),!0}return!1}function S(C){const L=C.uniforms;let M=0;const z=16;for(let N=0,B=L.length;N<B;N++){const P=Array.isArray(L[N])?L[N]:[L[N]];for(let A=0,U=P.length;A<U;A++){const $=P[A],Q=Array.isArray($.value)?$.value:[$.value];for(let te=0,ce=Q.length;te<ce;te++){const le=Q[te],oe=E(le),G=M%z,pe=G%oe.boundary,ue=G+pe;M+=pe,ue!==0&&z-ue<oe.storage&&(M+=z-ue),$.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=M,M+=oe.storage}}}const k=M%z;return k>0&&(M+=z-k),C.__size=M,C.__cache={},this}function E(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),L}function y(C){const L=C.target;L.removeEventListener("dispose",y);const M=c.indexOf(L.__bindingPointIndex);c.splice(M,1),a.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function x(){for(const C in s)a.deleteBuffer(s[C]);c=[],s={},o={}}return{bind:h,update:f,dispose:x}}class P0{constructor(e={}){const{canvas:t=Lb(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=c;const S=new Uint32Array(4),E=new Int32Array(4);let y=null,x=null;const C=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=ns,this.toneMappingExposure=1;const M=this;let z=!1,k=0,N=0,B=null,P=-1,A=null;const U=new Nt,$=new Nt;let Q=null;const te=new $e(0);let ce=0,le=t.width,oe=t.height,G=1,pe=null,ue=null;const O=new Nt(0,0,le,oe),ae=new Nt(0,0,le,oe);let Fe=!1;const J=new Mf;let he=!1,Me=!1;const ge=new vt,Pe=new vt,Ue=new V,Ke=new Nt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function At(){return B===null?G:1}let q=i;function Jt(D,W){return t.getContext(D,W)}try{const D={alpha:!0,depth:s,stencil:o,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uf}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ke,!1),q===null){const W="webgl2";if(q=Jt(W,D),q===null)throw Jt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let tt,ht,Je,Rt,Ye,I,w,Y,fe,_e,me,Ve,De,Be,ft,Ee,ze,nt,it,Ge,pt,lt,Ct,X;function Le(){tt=new qM(q),tt.init(),lt=new DT(q,tt),ht=new HM(q,tt,e,lt),Je=new CT(q,tt),ht.reverseDepthBuffer&&v&&Je.buffers.depth.setReversed(!0),Rt=new QM(q),Ye=new pT,I=new LT(q,tt,Je,Ye,ht,lt,Rt),w=new GM(M),Y=new XM(M),fe=new iy(q),Ct=new BM(q,fe),_e=new KM(q,fe,Rt,Ct),me=new ZM(q,_e,fe,Rt),it=new $M(q,ht,I),Ee=new VM(Ye),Ve=new fT(M,w,Y,tt,ht,Ct,Ee),De=new zT(M,Ye),Be=new gT,ft=new ST(tt),nt=new OM(M,w,Y,Je,me,b,h),ze=new AT(M,me,ht),X=new HT(q,Rt,ht,Je),Ge=new zM(q,tt,Rt),pt=new YM(q,tt,Rt),Rt.programs=Ve.programs,M.capabilities=ht,M.extensions=tt,M.properties=Ye,M.renderLists=Be,M.shadowMap=ze,M.state=Je,M.info=Rt}Le();const de=new OT(M,q);this.xr=de,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(D){D!==void 0&&(G=D,this.setSize(le,oe,!1))},this.getSize=function(D){return D.set(le,oe)},this.setSize=function(D,W,ne=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=D,oe=W,t.width=Math.floor(D*G),t.height=Math.floor(W*G),ne===!0&&(t.style.width=D+"px",t.style.height=W+"px"),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(le*G,oe*G).floor()},this.setDrawingBufferSize=function(D,W,ne){le=D,oe=W,G=ne,t.width=Math.floor(D*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,D,W)},this.getCurrentViewport=function(D){return D.copy(U)},this.getViewport=function(D){return D.copy(O)},this.setViewport=function(D,W,ne,ie){D.isVector4?O.set(D.x,D.y,D.z,D.w):O.set(D,W,ne,ie),Je.viewport(U.copy(O).multiplyScalar(G).round())},this.getScissor=function(D){return D.copy(ae)},this.setScissor=function(D,W,ne,ie){D.isVector4?ae.set(D.x,D.y,D.z,D.w):ae.set(D,W,ne,ie),Je.scissor($.copy(ae).multiplyScalar(G).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(D){Je.setScissorTest(Fe=D)},this.setOpaqueSort=function(D){pe=D},this.setTransparentSort=function(D){ue=D},this.getClearColor=function(D){return D.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(D=!0,W=!0,ne=!0){let ie=0;if(D){let K=!1;if(B!==null){const Re=B.texture.format;K=Re===xf||Re===_f||Re===vf}if(K){const Re=B.texture.type,re=Re===Er||Re===Cs||Re===Bo||Re===Pa||Re===pf||Re===mf,xe=nt.getClearColor(),be=nt.getClearAlpha(),je=xe.r,et=xe.g,Ae=xe.b;re?(S[0]=je,S[1]=et,S[2]=Ae,S[3]=be,q.clearBufferuiv(q.COLOR,0,S)):(E[0]=je,E[1]=et,E[2]=Ae,E[3]=be,q.clearBufferiv(q.COLOR,0,E))}else ie|=q.COLOR_BUFFER_BIT}W&&(ie|=q.DEPTH_BUFFER_BIT),ne&&(ie|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Be.dispose(),ft.dispose(),Ye.dispose(),w.dispose(),Y.dispose(),me.dispose(),Ct.dispose(),X.dispose(),Ve.dispose(),de.dispose(),de.removeEventListener("sessionstart",Si),de.removeEventListener("sessionend",Yn),Mi.stop()};function ve(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=Rt.autoReset,W=ze.enabled,ne=ze.autoUpdate,ie=ze.needsUpdate,K=ze.type;Le(),Rt.autoReset=D,ze.enabled=W,ze.autoUpdate=ne,ze.needsUpdate=ie,ze.type=K}function ke(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ct(D){const W=D.target;W.removeEventListener("dispose",ct),Ot(W)}function Ot(D){$t(D),Ye.remove(D)}function $t(D){const W=Ye.get(D).programs;W!==void 0&&(W.forEach(function(ne){Ve.releaseProgram(ne)}),D.isShaderMaterial&&Ve.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,ne,ie,K,Re){W===null&&(W=Mt);const re=K.isMesh&&K.matrixWorld.determinant()<0,xe=ss(D,W,ne,ie,K);Je.setMaterial(ie,re);let be=ne.index,je=1;if(ie.wireframe===!0){if(be=_e.getWireframeAttribute(ne),be===void 0)return;je=2}const et=ne.drawRange,Ae=ne.attributes.position;let rt=et.start*je,_t=(et.start+et.count)*je;Re!==null&&(rt=Math.max(rt,Re.start*je),_t=Math.min(_t,(Re.start+Re.count)*je)),be!==null?(rt=Math.max(rt,0),_t=Math.min(_t,be.count)):Ae!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,Ae.count));const ut=_t-rt;if(ut<0||ut===1/0)return;Ct.setup(K,ie,xe,ne,be);let zt,Te=Ge;if(be!==null&&(zt=fe.get(be),Te=pt,Te.setIndex(zt)),K.isMesh)ie.wireframe===!0?(Je.setLineWidth(ie.wireframeLinewidth*At()),Te.setMode(q.LINES)):Te.setMode(q.TRIANGLES);else if(K.isLine){let Ne=ie.linewidth;Ne===void 0&&(Ne=1),Je.setLineWidth(Ne*At()),K.isLineSegments?Te.setMode(q.LINES):K.isLineLoop?Te.setMode(q.LINE_LOOP):Te.setMode(q.LINE_STRIP)}else K.isPoints?Te.setMode(q.POINTS):K.isSprite&&Te.setMode(q.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Te.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Te.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ne=K._multiDrawStarts,Xt=K._multiDrawCounts,gt=K._multiDrawCount,tn=be?fe.get(be).bytesPerElement:1,Zn=Ye.get(ie).currentProgram.getUniforms();for(let jt=0;jt<gt;jt++)Zn.setValue(q,"_gl_DrawID",jt),Te.render(Ne[jt]/tn,Xt[jt])}else if(K.isInstancedMesh)Te.renderInstances(rt,ut,K.count);else if(ne.isInstancedBufferGeometry){const Ne=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Xt=Math.min(ne.instanceCount,Ne);Te.renderInstances(rt,ut,Xt)}else Te.render(rt,ut)};function Et(D,W,ne){D.transparent===!0&&D.side===Ii&&D.forceSinglePass===!1?(D.side=On,D.needsUpdate=!0,Gi(D,W,ne),D.side=Mr,D.needsUpdate=!0,Gi(D,W,ne),D.side=Ii):Gi(D,W,ne)}this.compile=function(D,W,ne=null){ne===null&&(ne=D),x=ft.get(ne),x.init(W),L.push(x),ne.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),D!==ne&&D.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ie=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Re=K.material;if(Re)if(Array.isArray(Re))for(let re=0;re<Re.length;re++){const xe=Re[re];Et(xe,ne,K),ie.add(xe)}else Et(Re,ne,K),ie.add(Re)}),L.pop(),x=null,ie},this.compileAsync=function(D,W,ne=null){const ie=this.compile(D,W,ne);return new Promise(K=>{function Re(){if(ie.forEach(function(re){Ye.get(re).currentProgram.isReady()&&ie.delete(re)}),ie.size===0){K(D);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ln=null;function mn(D){Ln&&Ln(D)}function Si(){Mi.stop()}function Yn(){Mi.start()}const Mi=new E0;Mi.setAnimationLoop(mn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(D){Ln=D,de.setAnimationLoop(D),D===null?Mi.stop():Mi.start()},de.addEventListener("sessionstart",Si),de.addEventListener("sessionend",Yn),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,W,B),x=ft.get(D,L.length),x.init(W),L.push(x),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(Pe),Me=this.localClippingEnabled,he=Ee.init(this.clippingPlanes,Me),y=Be.get(D,C.length),y.init(),C.push(y),de.enabled===!0&&de.isPresenting===!0){const Re=M.xr.getDepthSensingMesh();Re!==null&&Qn(Re,W,-1/0,M.sortObjects)}Qn(D,W,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(pe,ue),mt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,mt&&nt.addToRenderList(y,D),this.info.render.frame++,he===!0&&Ee.beginShadows();const ne=x.state.shadowsArray;ze.render(ne,D,W),he===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=y.opaque,K=y.transmissive;if(x.setupLights(),W.isArrayCamera){const Re=W.cameras;if(K.length>0)for(let re=0,xe=Re.length;re<xe;re++){const be=Re[re];oi(ie,K,D,be)}mt&&nt.render(D);for(let re=0,xe=Re.length;re<xe;re++){const be=Re[re];Ji(y,D,be,be.viewport)}}else K.length>0&&oi(ie,K,D,W),mt&&nt.render(D),Ji(y,D,W);B!==null&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B)),D.isScene===!0&&D.onAfterRender(M,D,W),Ct.resetDefaultState(),P=-1,A=null,L.pop(),L.length>0?(x=L[L.length-1],he===!0&&Ee.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function Qn(D,W,ne,ie){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)ne=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||J.intersectsSprite(D)){ie&&Ke.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Pe);const re=me.update(D),xe=D.material;xe.visible&&y.push(D,re,xe,ne,Ke.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||J.intersectsObject(D))){const re=me.update(D),xe=D.material;if(ie&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ke.copy(D.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Ke.copy(re.boundingSphere.center)),Ke.applyMatrix4(D.matrixWorld).applyMatrix4(Pe)),Array.isArray(xe)){const be=re.groups;for(let je=0,et=be.length;je<et;je++){const Ae=be[je],rt=xe[Ae.materialIndex];rt&&rt.visible&&y.push(D,re,rt,ne,Ke.z,Ae)}}else xe.visible&&y.push(D,re,xe,ne,Ke.z,null)}}const Re=D.children;for(let re=0,xe=Re.length;re<xe;re++)Qn(Re[re],W,ne,ie)}function Ji(D,W,ne,ie){const K=D.opaque,Re=D.transmissive,re=D.transparent;x.setupLightsView(ne),he===!0&&Ee.setGlobalState(M.clippingPlanes,ne),ie&&Je.viewport(U.copy(ie)),K.length>0&&Ei(K,W,ne),Re.length>0&&Ei(Re,W,ne),re.length>0&&Ei(re,W,ne),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function oi(D,W,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ie.id]===void 0&&(x.state.transmissionRenderTarget[ie.id]=new Bi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?yr:Er,minFilter:_r,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const Re=x.state.transmissionRenderTarget[ie.id],re=ie.viewport||U;Re.setSize(re.z,re.w);const xe=M.getRenderTarget();M.setRenderTarget(Re),M.getClearColor(te),ce=M.getClearAlpha(),ce<1&&M.setClearColor(16777215,.5),M.clear(),mt&&nt.render(ne);const be=M.toneMapping;M.toneMapping=ns;const je=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),x.setupLightsView(ie),he===!0&&Ee.setGlobalState(M.clippingPlanes,ie),Ei(D,ne,ie),I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ae=0,rt=W.length;Ae<rt;Ae++){const _t=W[Ae],ut=_t.object,zt=_t.geometry,Te=_t.material,Ne=_t.group;if(Te.side===Ii&&ut.layers.test(ie.layers)){const Xt=Te.side;Te.side=On,Te.needsUpdate=!0,Tr(ut,ne,ie,zt,Te,Ne),Te.side=Xt,Te.needsUpdate=!0,et=!0}}et===!0&&(I.updateMultisampleRenderTarget(Re),I.updateRenderTargetMipmap(Re))}M.setRenderTarget(xe),M.setClearColor(te,ce),je!==void 0&&(ie.viewport=je),M.toneMapping=be}function Ei(D,W,ne){const ie=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Re=D.length;K<Re;K++){const re=D[K],xe=re.object,be=re.geometry,je=ie===null?re.material:ie,et=re.group;xe.layers.test(ne.layers)&&Tr(xe,W,ne,be,je,et)}}function Tr(D,W,ne,ie,K,Re){D.onBeforeRender(M,W,ne,ie,K,Re),D.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(M,W,ne,ie,D,Re),K.transparent===!0&&K.side===Ii&&K.forceSinglePass===!1?(K.side=On,K.needsUpdate=!0,M.renderBufferDirect(ne,W,ie,K,D,Re),K.side=Mr,K.needsUpdate=!0,M.renderBufferDirect(ne,W,ie,K,D,Re),K.side=Ii):M.renderBufferDirect(ne,W,ie,K,D,Re),D.onAfterRender(M,W,ne,ie,K,Re)}function Gi(D,W,ne){W.isScene!==!0&&(W=Mt);const ie=Ye.get(D),K=x.state.lights,Re=x.state.shadowsArray,re=K.state.version,xe=Ve.getParameters(D,K.state,Re,W,ne),be=Ve.getProgramCacheKey(xe);let je=ie.programs;ie.environment=D.isMeshStandardMaterial?W.environment:null,ie.fog=W.fog,ie.envMap=(D.isMeshStandardMaterial?Y:w).get(D.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,je===void 0&&(D.addEventListener("dispose",ct),je=new Map,ie.programs=je);let et=je.get(be);if(et!==void 0){if(ie.currentProgram===et&&ie.lightsStateVersion===re)return $n(D,xe),et}else xe.uniforms=Ve.getUniforms(D),D.onBeforeCompile(xe,M),et=Ve.acquireProgram(xe,be),je.set(be,et),ie.uniforms=xe.uniforms;const Ae=ie.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ae.clippingPlanes=Ee.uniform),$n(D,xe),ie.needsLights=Ds(D),ie.lightsStateVersion=re,ie.needsLights&&(Ae.ambientLightColor.value=K.state.ambient,Ae.lightProbe.value=K.state.probe,Ae.directionalLights.value=K.state.directional,Ae.directionalLightShadows.value=K.state.directionalShadow,Ae.spotLights.value=K.state.spot,Ae.spotLightShadows.value=K.state.spotShadow,Ae.rectAreaLights.value=K.state.rectArea,Ae.ltc_1.value=K.state.rectAreaLTC1,Ae.ltc_2.value=K.state.rectAreaLTC2,Ae.pointLights.value=K.state.point,Ae.pointLightShadows.value=K.state.pointShadow,Ae.hemisphereLights.value=K.state.hemi,Ae.directionalShadowMap.value=K.state.directionalShadowMap,Ae.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ae.spotShadowMap.value=K.state.spotShadowMap,Ae.spotLightMatrix.value=K.state.spotLightMatrix,Ae.spotLightMap.value=K.state.spotLightMap,Ae.pointShadowMap.value=K.state.pointShadowMap,Ae.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=et,ie.uniformsList=null,et}function rs(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=Pc.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function $n(D,W){const ne=Ye.get(D);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function ss(D,W,ne,ie,K){W.isScene!==!0&&(W=Mt),I.resetTextureUnits();const Re=W.fog,re=ie.isMeshStandardMaterial?W.environment:null,xe=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:zn,be=(ie.isMeshStandardMaterial?Y:w).get(ie.envMap||re),je=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ae=!!ne.morphAttributes.position,rt=!!ne.morphAttributes.normal,_t=!!ne.morphAttributes.color;let ut=ns;ie.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ut=M.toneMapping);const zt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Te=zt!==void 0?zt.length:0,Ne=Ye.get(ie),Xt=x.state.lights;if(he===!0&&(Me===!0||D!==A)){const Nn=D===A&&ie.id===P;Ee.setState(ie,D,Nn)}let gt=!1;ie.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Xt.state.version||Ne.outputColorSpace!==xe||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==be||ie.fog===!0&&Ne.fog!==Re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ee.numPlanes||Ne.numIntersection!==Ee.numIntersection)||Ne.vertexAlphas!==je||Ne.vertexTangents!==et||Ne.morphTargets!==Ae||Ne.morphNormals!==rt||Ne.morphColors!==_t||Ne.toneMapping!==ut||Ne.morphTargetsCount!==Te)&&(gt=!0):(gt=!0,Ne.__version=ie.version);let tn=Ne.currentProgram;gt===!0&&(tn=Gi(ie,W,K));let Zn=!1,jt=!1,Jn=!1;const Dt=tn.getUniforms(),Dn=Ne.uniforms;if(Je.useProgram(tn.program)&&(Zn=!0,jt=!0,Jn=!0),ie.id!==P&&(P=ie.id,jt=!0),Zn||A!==D){Je.buffers.depth.getReversed()?(ge.copy(D.projectionMatrix),Nb(ge),Ib(ge),Dt.setValue(q,"projectionMatrix",ge)):Dt.setValue(q,"projectionMatrix",D.projectionMatrix),Dt.setValue(q,"viewMatrix",D.matrixWorldInverse);const li=Dt.map.cameraPosition;li!==void 0&&li.setValue(q,Ue.setFromMatrixPosition(D.matrixWorld)),ht.logarithmicDepthBuffer&&Dt.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Dt.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,jt=!0,Jn=!0)}if(K.isSkinnedMesh){Dt.setOptional(q,K,"bindMatrix"),Dt.setOptional(q,K,"bindMatrixInverse");const Nn=K.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Dt.setValue(q,"boneTexture",Nn.boneTexture,I))}K.isBatchedMesh&&(Dt.setOptional(q,K,"batchingTexture"),Dt.setValue(q,"batchingTexture",K._matricesTexture,I),Dt.setOptional(q,K,"batchingIdTexture"),Dt.setValue(q,"batchingIdTexture",K._indirectTexture,I),Dt.setOptional(q,K,"batchingColorTexture"),K._colorsTexture!==null&&Dt.setValue(q,"batchingColorTexture",K._colorsTexture,I));const er=ne.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&it.update(K,ne,tn),(jt||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,Dt.setValue(q,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Dn.envMap.value=be,Dn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&W.environment!==null&&(Dn.envMapIntensity.value=W.environmentIntensity),jt&&(Dt.setValue(q,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&as(Dn,Jn),Re&&ie.fog===!0&&De.refreshFogUniforms(Dn,Re),De.refreshMaterialUniforms(Dn,ie,G,oe,x.state.transmissionRenderTarget[D.id]),Pc.upload(q,rs(Ne),Dn,I)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Pc.upload(q,rs(Ne),Dn,I),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Dt.setValue(q,"center",K.center),Dt.setValue(q,"modelViewMatrix",K.modelViewMatrix),Dt.setValue(q,"normalMatrix",K.normalMatrix),Dt.setValue(q,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Nn=ie.uniformsGroups;for(let li=0,Hn=Nn.length;li<Hn;li++){const qo=Nn[li];X.update(qo,tn),X.bind(qo,tn)}}return tn}function as(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Ds(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,W,ne){Ye.get(D.texture).__webglTexture=W,Ye.get(D.depthTexture).__webglTexture=ne;const ie=Ye.get(D);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,W){const ne=Ye.get(D);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,ne=0){B=D,k=W,N=ne;let ie=!0,K=null,Re=!1,re=!1;if(D){const be=Ye.get(D);if(be.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(q.FRAMEBUFFER,null),ie=!1;else if(be.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(be.__hasExternalTextures)I.rebindTextures(D,Ye.get(D.texture).__webglTexture,Ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ae=D.depthTexture;if(be.__boundDepthTexture!==Ae){if(Ae!==null&&Ye.has(Ae)&&(D.width!==Ae.image.width||D.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}const je=D.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(re=!0);const et=Ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(et[W])?K=et[W][ne]:K=et[W],Re=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?K=Ye.get(D).__webglMultisampledFramebuffer:Array.isArray(et)?K=et[ne]:K=et,U.copy(D.viewport),$.copy(D.scissor),Q=D.scissorTest}else U.copy(O).multiplyScalar(G).floor(),$.copy(ae).multiplyScalar(G).floor(),Q=Fe;if(Je.bindFramebuffer(q.FRAMEBUFFER,K)&&ie&&Je.drawBuffers(D,K),Je.viewport(U),Je.scissor($),Je.setScissorTest(Q),Re){const be=Ye.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,ne)}else if(re){const be=Ye.get(D.texture),je=W||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,be.__webglTexture,ne||0,je)}P=-1},this.readRenderTargetPixels=function(D,W,ne,ie,K,Re,re){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(xe=xe[re]),xe){Je.bindFramebuffer(q.FRAMEBUFFER,xe);try{const be=D.texture,je=be.format,et=be.type;if(!ht.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-ie&&ne>=0&&ne<=D.height-K&&q.readPixels(W,ne,ie,K,lt.convert(je),lt.convert(et),Re)}finally{const be=B!==null?Ye.get(B).__webglFramebuffer:null;Je.bindFramebuffer(q.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(D,W,ne,ie,K,Re,re){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&re!==void 0&&(xe=xe[re]),xe){const be=D.texture,je=be.format,et=be.type;if(!ht.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=D.width-ie&&ne>=0&&ne<=D.height-K){Je.bindFramebuffer(q.FRAMEBUFFER,xe);const Ae=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ae),q.bufferData(q.PIXEL_PACK_BUFFER,Re.byteLength,q.STREAM_READ),q.readPixels(W,ne,ie,K,lt.convert(je),lt.convert(et),0);const rt=B!==null?Ye.get(B).__webglFramebuffer:null;Je.bindFramebuffer(q.FRAMEBUFFER,rt);const _t=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Db(q,_t,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ae),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Re),q.deleteBuffer(Ae),q.deleteSync(_t),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,W=null,ne=0){D.isTexture!==!0&&(No("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,D=arguments[1]);const ie=Math.pow(2,-ne),K=Math.floor(D.image.width*ie),Re=Math.floor(D.image.height*ie),re=W!==null?W.x:0,xe=W!==null?W.y:0;I.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,re,xe,K,Re),Je.unbindTexture()},this.copyTextureToTexture=function(D,W,ne=null,ie=null,K=0){D.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,D=arguments[1],W=arguments[2],K=arguments[3]||0,ne=null);let Re,re,xe,be,je,et,Ae,rt,_t;const ut=D.isCompressedTexture?D.mipmaps[K]:D.image;ne!==null?(Re=ne.max.x-ne.min.x,re=ne.max.y-ne.min.y,xe=ne.isBox3?ne.max.z-ne.min.z:1,be=ne.min.x,je=ne.min.y,et=ne.isBox3?ne.min.z:0):(Re=ut.width,re=ut.height,xe=ut.depth||1,be=0,je=0,et=0),ie!==null?(Ae=ie.x,rt=ie.y,_t=ie.z):(Ae=0,rt=0,_t=0);const zt=lt.convert(W.format),Te=lt.convert(W.type);let Ne;W.isData3DTexture?(I.setTexture3D(W,0),Ne=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),Ne=q.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),Ne=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const Xt=q.getParameter(q.UNPACK_ROW_LENGTH),gt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),tn=q.getParameter(q.UNPACK_SKIP_PIXELS),Zn=q.getParameter(q.UNPACK_SKIP_ROWS),jt=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ut.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ut.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,be),q.pixelStorei(q.UNPACK_SKIP_ROWS,je),q.pixelStorei(q.UNPACK_SKIP_IMAGES,et);const Jn=D.isDataArrayTexture||D.isData3DTexture,Dt=W.isDataArrayTexture||W.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Dn=Ye.get(D),er=Ye.get(W),Nn=Ye.get(Dn.__renderTarget),li=Ye.get(er.__renderTarget);Je.bindFramebuffer(q.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Je.bindFramebuffer(q.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let Hn=0;Hn<xe;Hn++)Jn&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(D).__webglTexture,K,et+Hn),D.isDepthTexture?(Dt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(W).__webglTexture,K,_t+Hn),q.blitFramebuffer(be,je,Re,re,Ae,rt,Re,re,q.DEPTH_BUFFER_BIT,q.NEAREST)):Dt?q.copyTexSubImage3D(Ne,K,Ae,rt,_t+Hn,be,je,Re,re):q.copyTexSubImage2D(Ne,K,Ae,rt,_t+Hn,be,je,Re,re);Je.bindFramebuffer(q.READ_FRAMEBUFFER,null),Je.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Dt?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Ne,K,Ae,rt,_t,Re,re,xe,zt,Te,ut.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,K,Ae,rt,_t,Re,re,xe,zt,ut.data):q.texSubImage3D(Ne,K,Ae,rt,_t,Re,re,xe,zt,Te,ut):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,K,Ae,rt,Re,re,zt,Te,ut.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,K,Ae,rt,ut.width,ut.height,zt,ut.data):q.texSubImage2D(q.TEXTURE_2D,K,Ae,rt,Re,re,zt,Te,ut);q.pixelStorei(q.UNPACK_ROW_LENGTH,Xt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,tn),q.pixelStorei(q.UNPACK_SKIP_ROWS,Zn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,jt),K===0&&W.generateMipmaps&&q.generateMipmap(Ne),Je.unbindTexture()},this.copyTextureToTexture3D=function(D,W,ne=null,ie=null,K=0){return D.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,D=arguments[2],W=arguments[3],K=arguments[4]||0),No('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,W,ne,ie,K)},this.initRenderTarget=function(D){Ye.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),Je.unbindTexture()},this.resetState=function(){k=0,N=0,B=null,Je.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}class Fo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tf extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class VT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ef,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new V;class wf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),o=kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const vv=new V,_v=new Nt,xv=new Nt,GT=new V,bv=new vt,mc=new V,nh=new $i,yv=new vt,ih=new Oa;class jT extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bg,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(yv.copy(s).invert(),ih.copy(e.ray).applyMatrix4(yv),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Nt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nb?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;_v.fromBufferAttribute(s.attributes.skinIndex,e),xv.fromBufferAttribute(s.attributes.skinWeight,e),vv.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){const c=xv.getComponent(o);if(c!==0){const u=_v.getComponent(o);bv.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(GT.copy(vv).applyMatrix4(bv),c)}}return t.applyMatrix4(this.bindMatrixInverse)}}class L0 extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class D0 extends ln{constructor(e=null,t=1,i=1,s,o,c,u,h,f=Bn,m=Bn,g,v){super(null,c,u,h,f,m,s,o,g,v),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sv=new vt,WT=new vt;class Af{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new vt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,c=e.length;o<c;o++){const u=e[o]?e[o].matrixWorld:WT;Sv.multiplyMatrices(u,t[o]),Sv.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Af(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new D0(t,e,e,xi,Fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const o=e.bones[i];let c=t[o];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),c=new L0),this.bones.push(c),this.boneInverses.push(new vt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,o=t.length;s<o;s++){const c=t[s];e.bones.push(c.uuid);const u=i[s];e.boneInverses.push(u.toArray())}return e}}class rf extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ma=new vt,Mv=new vt,gc=[],Ev=new Hi,XT=new vt,Ao=new ot,Ro=new $i;class qT extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,XT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Ev.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Ev)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Ro.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,c=e*o+1;for(let u=0;u<i.length;u++)i[u]=s[c+u]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ma),Mv.multiplyMatrices(i,ma),Ao.matrixWorld=Mv,Ao.raycast(e,gc);for(let c=0,u=gc.length;c<u;c++){const h=gc[c];h.instanceId=o,h.object=this,t.push(h)}gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new D0(new Float32Array(s*this.count),s,this.count,gf,Fi));const o=this.morphTexture.source.data.data;let c=0;for(let f=0;f<i.length;f++)c+=i[f];const u=this.geometry.morphTargetsRelative?1:1-c,h=s*e;o[h]=u,o.set(i,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class N0 extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ic=new V,Uc=new V,Tv=new vt,Co=new Oa,vc=new $i,rh=new V,wv=new V;class Rf extends Yt{constructor(e=new Sn,t=new N0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,o=t.count;s<o;s++)Ic.fromBufferAttribute(t,s-1),Uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ic.distanceTo(Uc);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=o,e.ray.intersectsSphere(vc)===!1)return;Tv.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Tv);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,m=i.index,v=i.attributes.position;if(m!==null){const b=Math.max(0,c.start),S=Math.min(m.count,c.start+c.count);for(let E=b,y=S-1;E<y;E+=f){const x=m.getX(E),C=m.getX(E+1),L=_c(this,e,Co,h,x,C);L&&t.push(L)}if(this.isLineLoop){const E=m.getX(S-1),y=m.getX(b),x=_c(this,e,Co,h,E,y);x&&t.push(x)}}else{const b=Math.max(0,c.start),S=Math.min(v.count,c.start+c.count);for(let E=b,y=S-1;E<y;E+=f){const x=_c(this,e,Co,h,E,E+1);x&&t.push(x)}if(this.isLineLoop){const E=_c(this,e,Co,h,S-1,b);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function _c(a,e,t,i,s,o){const c=a.geometry.attributes.position;if(Ic.fromBufferAttribute(c,s),Uc.fromBufferAttribute(c,o),t.distanceSqToSegment(Ic,Uc,rh,wv)>i)return;rh.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(rh);if(!(h<e.near||h>e.far))return{distance:h,point:wv.clone().applyMatrix4(a.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:a}}const Av=new V,Rv=new V;class KT extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,o=t.count;s<o;s+=2)Av.fromBufferAttribute(t,s),Rv.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Av.distanceTo(Rv);e.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class YT extends Rf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vc extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cv=new vt,sf=new Oa,xc=new $i,bc=new V;class Cf extends Yt{constructor(e=new Sn,t=new Vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=o,e.ray.intersectsSphere(xc)===!1)return;Cv.copy(s).invert(),sf.copy(e.ray).applyMatrix4(Cv);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=i.index,g=i.attributes.position;if(f!==null){const v=Math.max(0,c.start),b=Math.min(f.count,c.start+c.count);for(let S=v,E=b;S<E;S++){const y=f.getX(S);bc.fromBufferAttribute(g,y),Pv(bc,y,h,s,e,t,this)}}else{const v=Math.max(0,c.start),b=Math.min(g.count,c.start+c.count);for(let S=v,E=b;S<E;S++)bc.fromBufferAttribute(g,S),Pv(bc,S,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function Pv(a,e,t,i,s,o,c){const u=sf.distanceSqToPoint(a);if(u<t){const h=new V;sf.closestPointToPoint(a,h),h.applyMatrix4(i);const f=s.ray.origin.distanceTo(h);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(u),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class I0 extends ln{constructor(e,t,i,s,o,c,u,h,f){super(e,t,i,s,o,c,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pf extends Sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],c=[],u=[],h=[],f=new V,m=new We;c.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let g=0,v=3;g<=t;g++,v+=3){const b=i+g/t*s;f.x=e*Math.cos(b),f.y=e*Math.sin(b),c.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(c[v]/e+1)/2,m.y=(c[v+1]/e+1)/2,h.push(m.x,m.y)}for(let g=1;g<=t;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vi extends Sn{constructor(e=1,t=1,i=1,s=32,o=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:h};const f=this;s=Math.floor(s),o=Math.floor(o);const m=[],g=[],v=[],b=[];let S=0;const E=[],y=i/2;let x=0;C(),c===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(b,2));function C(){const M=new V,z=new V;let k=0;const N=(t-e)/i;for(let B=0;B<=o;B++){const P=[],A=B/o,U=A*(t-e)+e;for(let $=0;$<=s;$++){const Q=$/s,te=Q*h+u,ce=Math.sin(te),le=Math.cos(te);z.x=U*ce,z.y=-A*i+y,z.z=U*le,g.push(z.x,z.y,z.z),M.set(ce,N,le).normalize(),v.push(M.x,M.y,M.z),b.push(Q,1-A),P.push(S++)}E.push(P)}for(let B=0;B<s;B++)for(let P=0;P<o;P++){const A=E[P][B],U=E[P+1][B],$=E[P+1][B+1],Q=E[P][B+1];(e>0||P!==0)&&(m.push(A,U,Q),k+=3),(t>0||P!==o-1)&&(m.push(U,$,Q),k+=3)}f.addGroup(x,k,0),x+=k}function L(M){const z=S,k=new We,N=new V;let B=0;const P=M===!0?e:t,A=M===!0?1:-1;for(let $=1;$<=s;$++)g.push(0,y*A,0),v.push(0,A,0),b.push(.5,.5),S++;const U=S;for(let $=0;$<=s;$++){const te=$/s*h+u,ce=Math.cos(te),le=Math.sin(te);N.x=P*le,N.y=y*A,N.z=P*ce,g.push(N.x,N.y,N.z),v.push(0,A,0),k.x=ce*.5+.5,k.y=le*.5*A+.5,b.push(k.x,k.y),S++}for(let $=0;$<s;$++){const Q=z+$,te=U+$;M===!0?m.push(te,te+1,Q):m.push(te+1,te,Q),B+=3}f.addGroup(x,B,M===!0?1:2),x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kc extends vi{constructor(e=1,t=1,i=32,s=1,o=!1,c=0,u=Math.PI*2){super(0,e,t,i,s,o,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:u}}static fromJSON(e){return new kc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends Sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],c=[];u(s),f(i),m(),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(o.slice(),3)),this.setAttribute("uv",new Qt(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function u(C){const L=new V,M=new V,z=new V;for(let k=0;k<t.length;k+=3)b(t[k+0],L),b(t[k+1],M),b(t[k+2],z),h(L,M,z,C)}function h(C,L,M,z){const k=z+1,N=[];for(let B=0;B<=k;B++){N[B]=[];const P=C.clone().lerp(M,B/k),A=L.clone().lerp(M,B/k),U=k-B;for(let $=0;$<=U;$++)$===0&&B===k?N[B][$]=P:N[B][$]=P.clone().lerp(A,$/U)}for(let B=0;B<k;B++)for(let P=0;P<2*(k-B)-1;P++){const A=Math.floor(P/2);P%2===0?(v(N[B][A+1]),v(N[B+1][A]),v(N[B][A])):(v(N[B][A+1]),v(N[B+1][A+1]),v(N[B+1][A]))}}function f(C){const L=new V;for(let M=0;M<o.length;M+=3)L.x=o[M+0],L.y=o[M+1],L.z=o[M+2],L.normalize().multiplyScalar(C),o[M+0]=L.x,o[M+1]=L.y,o[M+2]=L.z}function m(){const C=new V;for(let L=0;L<o.length;L+=3){C.x=o[L+0],C.y=o[L+1],C.z=o[L+2];const M=y(C)/2/Math.PI+.5,z=x(C)/Math.PI+.5;c.push(M,1-z)}S(),g()}function g(){for(let C=0;C<c.length;C+=6){const L=c[C+0],M=c[C+2],z=c[C+4],k=Math.max(L,M,z),N=Math.min(L,M,z);k>.9&&N<.1&&(L<.2&&(c[C+0]+=1),M<.2&&(c[C+2]+=1),z<.2&&(c[C+4]+=1))}}function v(C){o.push(C.x,C.y,C.z)}function b(C,L){const M=C*3;L.x=e[M+0],L.y=e[M+1],L.z=e[M+2]}function S(){const C=new V,L=new V,M=new V,z=new V,k=new We,N=new We,B=new We;for(let P=0,A=0;P<o.length;P+=9,A+=6){C.set(o[P+0],o[P+1],o[P+2]),L.set(o[P+3],o[P+4],o[P+5]),M.set(o[P+6],o[P+7],o[P+8]),k.set(c[A+0],c[A+1]),N.set(c[A+2],c[A+3]),B.set(c[A+4],c[A+5]),z.copy(C).add(L).add(M).divideScalar(3);const U=y(z);E(k,A+0,C,U),E(N,A+2,L,U),E(B,A+4,M,U)}}function E(C,L,M,z){z<0&&C.x===1&&(c[L]=C.x-1),M.x===0&&M.z===0&&(c[L]=z/2/Math.PI+.5)}function y(C){return Math.atan2(C.z,-C.x)}function x(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.vertices,e.indices,e.radius,e.details)}}class Lf extends Wo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lf(e.radius,e.detail)}}class Gc extends Wo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gc(e.radius,e.detail)}}class Df extends Wo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Df(e.radius,e.detail)}}class Yi extends Sn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],h=[],f=[],m=new V,g=new V,v=new V;for(let b=0;b<=i;b++)for(let S=0;S<=s;S++){const E=S/s*o,y=b/i*Math.PI*2;g.x=(e+t*Math.cos(y))*Math.cos(E),g.y=(e+t*Math.cos(y))*Math.sin(E),g.z=t*Math.sin(y),u.push(g.x,g.y,g.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),v.subVectors(g,m).normalize(),h.push(v.x,v.y,v.z),f.push(S/s),f.push(b/i)}for(let b=1;b<=i;b++)for(let S=1;S<=s;S++){const E=(s+1)*b+S-1,y=(s+1)*(b-1)+S-1,x=(s+1)*(b-1)+S,C=(s+1)*b+S;c.push(E,y,C),c.push(y,x,C)}this.setIndex(c),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class QT extends bn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class is extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yi extends is{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sh extends zi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function yc(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function $T(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function ZT(a){function e(s,o){return a[s]-a[o]}const t=a.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Lv(a,e,t){const i=a.length,s=new a.constructor(i);for(let o=0,c=0;c!==i;++o){const u=t[o]*e;for(let h=0;h!==e;++h)s[c++]=a[u+h]}return s}function U0(a,e,t,i){let s=1,o=a[0];for(;o!==void 0&&o[i]===void 0;)o=a[s++];if(o===void 0)return;let c=o[i];if(c!==void 0)if(Array.isArray(c))do c=o[i],c!==void 0&&(e.push(o.time),t.push.apply(t,c)),o=a[s++];while(o!==void 0);else if(c.toArray!==void 0)do c=o[i],c!==void 0&&(e.push(o.time),c.toArray(t,t.length)),o=a[s++];while(o!==void 0);else do c=o[i],c!==void 0&&(e.push(o.time),t.push(c)),o=a[s++];while(o!==void 0)}class Xo{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],o=t[i-1];e:{t:{let c;n:{i:if(!(e<s)){for(let u=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(o=s,s=t[++i],e<s)break t}c=t.length;break n}if(!(e>=o)){const u=t[1];e<u&&(i=2,o=u);for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=o,o=t[--i-1],e>=o)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let c=0;c!==s;++c)t[c]=i[o+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class JT extends Xo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yg,endingEnd:yg}}intervalChanged_(e,t,i){const s=this.parameterPositions;let o=e-2,c=e+1,u=s[o],h=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case Sg:o=e,u=2*t-i;break;case Mg:o=s.length-2,u=t+s[o]-s[o+1];break;default:o=e,u=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Sg:c=e,h=2*i-t;break;case Mg:c=1,h=i+s[1]-s[0];break;default:c=e-1,h=t}const f=(i-t)*.5,m=this.valueSize;this._weightPrev=f/(t-u),this._weightNext=f/(h-i),this._offsetPrev=o*m,this._offsetNext=c*m}interpolate_(e,t,i,s){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=e*u,f=h-u,m=this._offsetPrev,g=this._offsetNext,v=this._weightPrev,b=this._weightNext,S=(i-t)/(s-t),E=S*S,y=E*S,x=-v*y+2*v*E-v*S,C=(1+v)*y+(-1.5-2*v)*E+(-.5+v)*S+1,L=(-1-b)*y+(1.5+b)*E+.5*S,M=b*y-b*E;for(let z=0;z!==u;++z)o[z]=x*c[m+z]+C*c[f+z]+L*c[h+z]+M*c[g+z];return o}}class ew extends Xo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=e*u,f=h-u,m=(i-t)/(s-t),g=1-m;for(let v=0;v!==u;++v)o[v]=c[f+v]*g+c[h+v]*m;return o}}class tw extends Xo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Zi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ew(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new JT(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Rd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let o=0,c=s-1;for(;o!==s&&i[o]<e;)++o;for(;c!==-1&&i[c]>t;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);const u=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==o;u++){const h=i[u];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,h),e=!1;break}if(c!==null&&c>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,h,c),e=!1;break}c=h}if(s!==void 0&&$T(s))for(let u=0,h=s.length;u!==h;++u){const f=s[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rd,o=e.length-1;let c=1;for(let u=1;u<o;++u){let h=!1;const f=e[u],m=e[u+1];if(f!==m&&(u!==1||f!==e[0]))if(s)h=!0;else{const g=u*i,v=g-i,b=g+i;for(let S=0;S!==i;++S){const E=t[g+S];if(E!==t[v+S]||E!==t[b+S]){h=!0;break}}}if(h){if(u!==c){e[c]=e[u];const g=u*i,v=c*i;for(let b=0;b!==i;++b)t[v+b]=t[g+b]}++c}}if(o>0){e[c]=e[o];for(let u=o*i,h=c*i,f=0;f!==i;++f)t[h+f]=t[u+f];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Ho;class za extends Zi{constructor(e,t,i){super(e,t,i)}}za.prototype.ValueTypeName="bool";za.prototype.ValueBufferType=Array;za.prototype.DefaultInterpolation=zo;za.prototype.InterpolantFactoryMethodLinear=void 0;za.prototype.InterpolantFactoryMethodSmooth=void 0;class k0 extends Zi{}k0.prototype.ValueTypeName="color";class Ia extends Zi{}Ia.prototype.ValueTypeName="number";class nw extends Xo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=(i-t)/(s-t);let f=e*u;for(let m=f+u;f!==m;f+=4)Qi.slerpFlat(o,0,c,f-u,c,f,h);return o}}class Ua extends Zi{InterpolantFactoryMethodLinear(e){return new nw(this.times,this.values,this.getValueSize(),e)}}Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;class Ha extends Zi{constructor(e,t,i){super(e,t,i)}}Ha.prototype.ValueTypeName="string";Ha.prototype.ValueBufferType=Array;Ha.prototype.DefaultInterpolation=zo;Ha.prototype.InterpolantFactoryMethodLinear=void 0;Ha.prototype.InterpolantFactoryMethodSmooth=void 0;class ka extends Zi{}ka.prototype.ValueTypeName="vector";class iw{constructor(e="",t=-1,i=[],s=ib){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(sw(i[c]).scale(s));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,c=i.length;o!==c;++o)t.push(Zi.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const o=t.length,c=[];for(let u=0;u<o;u++){let h=[],f=[];h.push((u+o-1)%o,u,(u+1)%o),f.push(0,1,0);const m=ZT(h);h=Lv(h,1,m),f=Lv(f,1,m),!s&&h[0]===0&&(h.push(o),f.push(f[0])),c.push(new Ia(".morphTargetInfluences["+t[u].name+"]",h,f).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},o=/^([\w-]*?)([\d]+)$/;for(let u=0,h=e.length;u<h;u++){const f=e[u],m=f.name.match(o);if(m&&m.length>1){const g=m[1];let v=s[g];v||(s[g]=v=[]),v.push(f)}}const c=[];for(const u in s)c.push(this.CreateFromMorphTargetSequence(u,s[u],t,i));return c}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(g,v,b,S,E){if(b.length!==0){const y=[],x=[];U0(b,y,x,S),y.length!==0&&E.push(new g(v,y,x))}},s=[],o=e.name||"default",c=e.fps||30,u=e.blendMode;let h=e.length||-1;const f=e.hierarchy||[];for(let g=0;g<f.length;g++){const v=f[g].keys;if(!(!v||v.length===0))if(v[0].morphTargets){const b={};let S;for(S=0;S<v.length;S++)if(v[S].morphTargets)for(let E=0;E<v[S].morphTargets.length;E++)b[v[S].morphTargets[E]]=-1;for(const E in b){const y=[],x=[];for(let C=0;C!==v[S].morphTargets.length;++C){const L=v[S];y.push(L.time),x.push(L.morphTarget===E?1:0)}s.push(new Ia(".morphTargetInfluence["+E+"]",y,x))}h=b.length*c}else{const b=".bones["+t[g].name+"]";i(ka,b+".position",v,"pos",s),i(Ua,b+".quaternion",v,"rot",s),i(ka,b+".scale",v,"scl",s)}}return s.length===0?null:new this(o,h,s,u)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const o=this.tracks[i];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function rw(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ia;case"vector":case"vector2":case"vector3":case"vector4":return ka;case"color":return k0;case"quaternion":return Ua;case"bool":case"boolean":return za;case"string":return Ha}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function sw(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rw(a.type);if(a.times===void 0){const t=[],i=[];U0(a.keys,t,i,"value"),a.times=t,a.values=i}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}const ts={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class aw{constructor(e,t,i){const s=this;let o=!1,c=0,u=0,h;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(m){u++,o===!1&&s.onStart!==void 0&&s.onStart(m,c,u),o=!0},this.itemEnd=function(m){c++,s.onProgress!==void 0&&s.onProgress(m,c,u),c===u&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return h?h(m):m},this.setURLModifier=function(m){return h=m,this},this.addHandler=function(m,g){return f.push(m,g),this},this.removeHandler=function(m){const g=f.indexOf(m);return g!==-1&&f.splice(g,2),this},this.getHandler=function(m){for(let g=0,v=f.length;g<v;g+=2){const b=f[g],S=f[g+1];if(b.global&&(b.lastIndex=0),b.test(m))return S}return null}}}const ow=new aw;class Va{constructor(e){this.manager=e!==void 0?e:ow,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Va.DEFAULT_MATERIAL_NAME="__DEFAULT";const mr={};class lw extends Error{constructor(e,t){super(e),this.response=t}}class F0 extends Va{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=ts.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(mr[e]!==void 0){mr[e].push({onLoad:t,onProgress:i,onError:s});return}mr[e]=[],mr[e].push({onLoad:t,onProgress:i,onError:s});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),u=this.mimeType,h=this.responseType;fetch(c).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const m=mr[e],g=f.body.getReader(),v=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),b=v?parseInt(v):0,S=b!==0;let E=0;const y=new ReadableStream({start(x){C();function C(){g.read().then(({done:L,value:M})=>{if(L)x.close();else{E+=M.byteLength;const z=new ProgressEvent("progress",{lengthComputable:S,loaded:E,total:b});for(let k=0,N=m.length;k<N;k++){const B=m[k];B.onProgress&&B.onProgress(z)}x.enqueue(M),C()}},L=>{x.error(L)})}}});return new Response(y)}else throw new lw(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(m=>new DOMParser().parseFromString(m,u));case"json":return f.json();default:if(u===void 0)return f.text();{const g=/charset="?([^;"\s]*)"?/i.exec(u),v=g&&g[1]?g[1].toLowerCase():void 0,b=new TextDecoder(v);return f.arrayBuffer().then(S=>b.decode(S))}}}).then(f=>{ts.add(e,f);const m=mr[e];delete mr[e];for(let g=0,v=m.length;g<v;g++){const b=m[g];b.onLoad&&b.onLoad(f)}}).catch(f=>{const m=mr[e];if(m===void 0)throw this.manager.itemError(e),f;delete mr[e];for(let g=0,v=m.length;g<v;g++){const b=m[g];b.onError&&b.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class cw extends Va{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,c=ts.get(e);if(c!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(c),o.manager.itemEnd(e)},0),c;const u=Go("img");function h(){m(),ts.add(e,this),t&&t(this),o.manager.itemEnd(e)}function f(g){m(),s&&s(g),o.manager.itemError(e),o.manager.itemEnd(e)}function m(){u.removeEventListener("load",h,!1),u.removeEventListener("error",f,!1)}return u.addEventListener("load",h,!1),u.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),o.manager.itemStart(e),u.src=e,u}}class uw extends Va{constructor(e){super(e)}load(e,t,i,s){const o=new ln,c=new cw(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){o.image=u,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}}class jc extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ah=new vt,Dv=new V,Nv=new V;class Nf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mf,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Dv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dv),Nv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nv),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dw extends Nf{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Da*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hw extends jc{constructor(e,t,i=0,s=Math.PI/3,o=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=c,this.map=null,this.shadow=new dw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Iv=new vt,Po=new V,oh=new V;class fw extends Nf{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),oh.copy(i.position),oh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(oh),i.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),Iv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iv)}}class If extends jc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pw extends Nf{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lc extends jc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new pw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mw extends jc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Oo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class gw extends Va{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,c=ts.get(e);if(c!==void 0){if(o.manager.itemStart(e),c.then){c.then(f=>{t&&t(f),o.manager.itemEnd(e)}).catch(f=>{s&&s(f)});return}return setTimeout(function(){t&&t(c),o.manager.itemEnd(e)},0),c}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader;const h=fetch(e,u).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(f){return ts.add(e,f),t&&t(f),o.manager.itemEnd(e),f}).catch(function(f){s&&s(f),ts.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ts.add(e,h),o.manager.itemStart(e)}}class Uf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Uv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Uv(){return performance.now()}const kf="\\[\\]\\.:\\/",vw=new RegExp("["+kf+"]","g"),Ff="[^"+kf+"]",_w="[^"+kf.replace("\\.","")+"]",xw=/((?:WC+[\/:])*)/.source.replace("WC",Ff),bw=/(WCOD+)?/.source.replace("WCOD",_w),yw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),Sw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),Mw=new RegExp("^"+xw+bw+yw+Sw+"$"),Ew=["material","materials","bones","map"];class Tw{constructor(e,t,i){const s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Ft{constructor(e,t,i){this.path=t,this.parsedPath=i||Ft.parseTrackName(t),this.node=Ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Ft.Composite(e,t,i):new Ft(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vw,"")}static parseTrackName(e){const t=Mw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=i.nodeName.substring(s+1);Ew.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(o){for(let c=0;c<o.length;c++){const u=o[c];if(u.name===t||u.uuid===t)return u;const h=i(u.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let o=t.propertyIndex;if(e||(e=Ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const c=e[s];if(c===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}h=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(h=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ft.Composite=Tw;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const kv=new vt;class ww{constructor(e,t,i=0,s=1/0){this.ray=new Oa(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Sf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kv),this}intersectObject(e,t=!0,i=[]){return af(e,this,i,t),i.sort(Fv),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)af(e[s],this,i,t);return i.sort(Fv),i}}function Fv(a,e){return a.distance-e.distance}function af(a,e,t,i){let s=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=a.children;for(let c=0,u=o.length;c<u;c++)af(o[c],e,t,!0)}}class Ov{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(xn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Aw extends Ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uf);const Bv={type:"change"},Of={type:"start"},O0={type:"end"},Sc=new Oa,zv=new Zr,Rw=Math.cos(70*Vo.DEG2RAD),on=new V,Kn=2*Math.PI,Bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lh=1e-6;class Cw extends Aw{constructor(e,t=null){super(e,t),this.state=Bt.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ba.ROTATE,MIDDLE:ba.DOLLY,RIGHT:ba.PAN},this.touches={ONE:_a.ROTATE,TWO:_a.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Qi,this._lastTargetPosition=new V,this._quat=new Qi().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ov,this._sphericalDelta=new Ov,this._scale=1,this._panOffset=new V,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new V,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lw.bind(this),this._onPointerDown=Pw.bind(this),this._onPointerUp=Dw.bind(this),this._onContextMenu=Bw.bind(this),this._onMouseWheel=Uw.bind(this),this._onKeyDown=kw.bind(this),this._onTouchStart=Fw.bind(this),this._onTouchMove=Ow.bind(this),this._onMouseDown=Nw.bind(this),this._onMouseMove=Iw.bind(this),this._interceptControlDown=zw.bind(this),this._interceptControlUp=Hw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bv),this.update(),this.state=Bt.NONE}update(e=null){const t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Kn:i>Math.PI&&(i-=Kn),s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const u=on.length();c=this._clampDistance(u*this._scale);const h=u-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),o=!!h}else if(this.object.isOrthographicCamera){const u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=h!==this.object.zoom;const f=new V(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<Rw?this.object.lookAt(this.target):(zv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(zv,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lh||this._lastTargetPosition.distanceToSquared(this.target)>lh?(this.dispatchEvent(Bv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kn/60*this.autoRotateSpeed*e:Kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;on.copy(s).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,o=t-i.top,c=i.width,u=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new We,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Pw(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function Lw(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function Dw(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(O0),this.state=Bt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Nw(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ba.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=Bt.DOLLY;break;case ba.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Bt.ROTATE}break;case ba.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Bt.PAN}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Of)}function Iw(a){switch(this.state){case Bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case Bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case Bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function Uw(a){this.enabled===!1||this.enableZoom===!1||this.state!==Bt.NONE||(a.preventDefault(),this.dispatchEvent(Of),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(O0))}function kw(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function Fw(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case _a.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=Bt.TOUCH_ROTATE;break;case _a.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=Bt.TOUCH_PAN;break;default:this.state=Bt.NONE}break;case 2:switch(this.touches.TWO){case _a.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=Bt.TOUCH_DOLLY_PAN;break;case _a.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=Bt.TOUCH_DOLLY_ROTATE;break;default:this.state=Bt.NONE}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Of)}function Ow(a){switch(this._trackPointer(a),this.state){case Bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case Bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case Bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case Bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=Bt.NONE}}function Bw(a){this.enabled!==!1&&a.preventDefault()}function zw(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hw(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hv(a,e){if(e===rb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===Jh||e===f0){let t=a.getIndex();if(t===null){const c=[],u=a.getAttribute("position");if(u!==void 0){for(let h=0;h<u.count;h++)c.push(h);a.setIndex(c),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const i=t.count-2,s=[];if(e===Jh)for(let c=1;c<=i;c++)s.push(t.getX(0)),s.push(t.getX(c)),s.push(t.getX(c+1));else for(let c=0;c<i;c++)c%2===0?(s.push(t.getX(c)),s.push(t.getX(c+1)),s.push(t.getX(c+2))):(s.push(t.getX(c+2)),s.push(t.getX(c+1)),s.push(t.getX(c)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=a.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}class Vw extends Va{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qw(t)}),this.register(function(t){return new Kw(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new Qw(t)}),this.register(function(t){return new $w(t)}),this.register(function(t){return new Zw(t)}),this.register(function(t){return new Jw(t)}),this.register(function(t){return new Xw(t)}),this.register(function(t){return new e1(t)}),this.register(function(t){return new Yw(t)}),this.register(function(t){return new n1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new jw(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new o1(t)})}load(e,t,i,s){const o=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const f=Oo.extractUrlBase(e);c=Oo.resolveURL(f,this.path)}else c=Oo.extractUrlBase(e);this.manager.itemStart(e);const u=function(f){s?s(f):console.error(f),o.manager.itemError(e),o.manager.itemEnd(e)},h=new F0(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(f){try{o.parse(f,c,function(m){t(m),o.manager.itemEnd(e)},u)}catch(m){u(m)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let o;const c={},u={},h=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===B0){try{c[Tt.KHR_BINARY_GLTF]=new l1(e)}catch(g){s&&s(g);return}o=JSON.parse(c[Tt.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new y1(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const g=this.pluginCallbacks[m](f);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[g.name]=g,c[g.name]=!0}if(o.extensionsUsed)for(let m=0;m<o.extensionsUsed.length;++m){const g=o.extensionsUsed[m],v=o.extensionsRequired||[];switch(g){case Tt.KHR_MATERIALS_UNLIT:c[g]=new Ww;break;case Tt.KHR_DRACO_MESH_COMPRESSION:c[g]=new c1(o,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:c[g]=new u1;break;case Tt.KHR_MESH_QUANTIZATION:c[g]=new d1;break;default:v.indexOf(g)>=0&&u[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}f.setExtensions(c),f.setPlugins(u),f.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,o){i.parse(e,t,s,o)})}}function Gw(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}const Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jw{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const o=t.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let f;const m=new $e(16777215);h.color!==void 0&&m.setRGB(h.color[0],h.color[1],h.color[2],zn);const g=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new Lc(m),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new If(m),f.distance=g;break;case"spot":f=new hw(m),f.distance=g,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),f.decay=2,vr(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=t.createUniqueName(h.name||"light_"+e),s=Promise.resolve(f),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,o=i.json.nodes[e],u=(o.extensions&&o.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(h){return i._getNodeRef(t.cache,u,h)})}}class Ww{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return bi}extendParams(e,t,i){const s=[];e.color=new $e(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const c=o.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],zn),e.opacity=c[3]}o.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",o.baseColorTexture,_n))}return Promise.all(s)}}class Xw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class qw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];if(c.clearcoatFactor!==void 0&&(t.clearcoat=c.clearcoatFactor),c.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",c.clearcoatTexture)),c.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=c.clearcoatRoughnessFactor),c.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",c.clearcoatRoughnessTexture)),c.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",c.clearcoatNormalTexture)),c.clearcoatNormalTexture.scale!==void 0)){const u=c.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(u,u)}return Promise.all(o)}}class Kw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Yw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];return c.iridescenceFactor!==void 0&&(t.iridescence=c.iridescenceFactor),c.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",c.iridescenceTexture)),c.iridescenceIor!==void 0&&(t.iridescenceIOR=c.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),c.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=c.iridescenceThicknessMinimum),c.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=c.iridescenceThicknessMaximum),c.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",c.iridescenceThicknessTexture)),Promise.all(o)}}class Qw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new $e(0,0,0),t.sheenRoughness=0,t.sheen=1;const c=s.extensions[this.name];if(c.sheenColorFactor!==void 0){const u=c.sheenColorFactor;t.sheenColor.setRGB(u[0],u[1],u[2],zn)}return c.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=c.sheenRoughnessFactor),c.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",c.sheenColorTexture,_n)),c.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",c.sheenRoughnessTexture)),Promise.all(o)}}class $w{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];return c.transmissionFactor!==void 0&&(t.transmission=c.transmissionFactor),c.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",c.transmissionTexture)),Promise.all(o)}}class Zw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];t.thickness=c.thicknessFactor!==void 0?c.thicknessFactor:0,c.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",c.thicknessTexture)),t.attenuationDistance=c.attenuationDistance||1/0;const u=c.attenuationColor||[1,1,1];return t.attenuationColor=new $e().setRGB(u[0],u[1],u[2],zn),Promise.all(o)}}class Jw{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class e1{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];t.specularIntensity=c.specularFactor!==void 0?c.specularFactor:1,c.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",c.specularTexture));const u=c.specularColorFactor||[1,1,1];return t.specularColor=new $e().setRGB(u[0],u[1],u[2],zn),c.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",c.specularColorTexture,_n)),Promise.all(o)}}class t1{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];return t.bumpScale=c.bumpFactor!==void 0?c.bumpFactor:1,c.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",c.bumpTexture)),Promise.all(o)}}class n1{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],c=s.extensions[this.name];return c.anisotropyStrength!==void 0&&(t.anisotropy=c.anisotropyStrength),c.anisotropyRotation!==void 0&&(t.anisotropyRotation=c.anisotropyRotation),c.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",c.anisotropyTexture)),Promise.all(o)}}class i1{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const o=s.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,c)}}class r1{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const c=o.extensions[t],u=s.images[c.source];let h=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class s1{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const c=o.extensions[t],u=s.images[c.source];let h=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class a1{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(u){const h=s.byteOffset||0,f=s.byteLength||0,m=s.count,g=s.byteStride,v=new Uint8Array(u,h,f);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(m,g,v,s.mode,s.filter).then(function(b){return b.buffer}):c.ready.then(function(){const b=new ArrayBuffer(m*g);return c.decodeGltfBuffer(new Uint8Array(b),m,g,v,s.mode,s.filter),b})})}else return null}}class o1{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const f of s.primitives)if(f.mode!==_i.TRIANGLES&&f.mode!==_i.TRIANGLE_STRIP&&f.mode!==_i.TRIANGLE_FAN&&f.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],h={};for(const f in c)u.push(this.parser.getDependency("accessor",c[f]).then(m=>(h[f]=m,h[f])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(f=>{const m=f.pop(),g=m.isGroup?m.children:[m],v=f[0].count,b=[];for(const S of g){const E=new vt,y=new V,x=new Qi,C=new V(1,1,1),L=new qT(S.geometry,S.material,v);for(let M=0;M<v;M++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,M),h.ROTATION&&x.fromBufferAttribute(h.ROTATION,M),h.SCALE&&C.fromBufferAttribute(h.SCALE,M),L.setMatrixAt(M,E.compose(y,x,C));for(const M in h)if(M==="_COLOR_0"){const z=h[M];L.instanceColor=new rf(z.array,z.itemSize,z.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&S.geometry.setAttribute(M,h[M]);Yt.prototype.copy.call(L,S),this.parser.assignFinalMaterial(L),b.push(L)}return m.isGroup?(m.clear(),m.add(...b),m):b[0]}))}}const B0="glTF",Lo=12,Vv={JSON:1313821514,BIN:5130562};class l1{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Lo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==B0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Lo,o=new DataView(e,Lo);let c=0;for(;c<s;){const u=o.getUint32(c,!0);c+=4;const h=o.getUint32(c,!0);if(c+=4,h===Vv.JSON){const f=new Uint8Array(e,Lo+c,u);this.content=i.decode(f)}else if(h===Vv.BIN){const f=Lo+c;this.body=e.slice(f,f+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class c1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},h={},f={};for(const m in c){const g=of[m]||m.toLowerCase();u[g]=c[m]}for(const m in e.attributes){const g=of[m]||m.toLowerCase();if(c[m]!==void 0){const v=i.accessors[e.attributes[m]],b=Ea[v.componentType];f[g]=b.name,h[g]=v.normalized===!0}}return t.getDependency("bufferView",o).then(function(m){return new Promise(function(g,v){s.decodeDracoFile(m,function(b){for(const S in b.attributes){const E=b.attributes[S],y=h[S];y!==void 0&&(E.normalized=y)}g(b)},u,f,zn,v)})})}}class u1{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class d1{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class z0 extends Xo{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let c=0;c!==s;c++)t[c]=i[o+c];return t}interpolate_(e,t,i,s){const o=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=u*2,f=u*3,m=s-t,g=(i-t)/m,v=g*g,b=v*g,S=e*f,E=S-f,y=-2*b+3*v,x=b-v,C=1-y,L=x-v+g;for(let M=0;M!==u;M++){const z=c[E+M+u],k=c[E+M+h]*m,N=c[S+M+u],B=c[S+M]*m;o[M]=C*z+L*k+y*N+x*B}return o}}const h1=new Qi;class f1 extends z0{interpolate_(e,t,i,s){const o=super.interpolate_(e,t,i,s);return h1.fromArray(o).normalize().toArray(o),o}}const _i={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gv={9728:Bn,9729:ai,9984:i0,9985:Ec,9986:Do,9987:_r},jv={33071:es,33648:Dc,10497:Ca},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$r={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},p1={CUBICSPLINE:void 0,LINEAR:Ho,STEP:zo},uh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function m1(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mr})),a.DefaultMaterial}function Ts(a,e,t){for(const i in t.extensions)a[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function vr(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function g1(a,e,t){let i=!1,s=!1,o=!1;for(let f=0,m=e.length;f<m;f++){const g=e[f];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(s=!0),g.COLOR_0!==void 0&&(o=!0),i&&s&&o)break}if(!i&&!s&&!o)return Promise.resolve(a);const c=[],u=[],h=[];for(let f=0,m=e.length;f<m;f++){const g=e[f];if(i){const v=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):a.attributes.position;c.push(v)}if(s){const v=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):a.attributes.normal;u.push(v)}if(o){const v=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):a.attributes.color;h.push(v)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(h)]).then(function(f){const m=f[0],g=f[1],v=f[2];return i&&(a.morphAttributes.position=m),s&&(a.morphAttributes.normal=g),o&&(a.morphAttributes.color=v),a.morphTargetsRelative=!0,a})}function v1(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)a.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _1(a){let e;const t=a.extensions&&a.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dh(t.attributes):e=a.indices+":"+dh(a.attributes)+":"+a.mode,a.targets!==void 0)for(let i=0,s=a.targets.length;i<s;i++)e+=":"+dh(a.targets[i]);return e}function dh(a){let e="";const t=Object.keys(a).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+a[t[i]]+";";return e}function lf(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function x1(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const b1=new vt;class y1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,c=-1;if(typeof navigator<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const h=u.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,o=u.indexOf("Firefox")>-1,c=o?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||o&&c<98?this.textureLoader=new uw(this.options.manager):this.textureLoader=new gw(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new F0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][s.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:s.asset,parser:i,userData:{}};return Ts(o,u,s),vr(u,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(u)})).then(function(){for(const h of u.scenes)h.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){const c=t[s].joints;for(let u=0,h=c.length;u<h;u++)e[c[u]].isBone=!0}for(let s=0,o=e.length;s<o;s++){const c=e[s];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),o=(c,u)=>{const h=this.associations.get(c);h!=null&&this.associations.set(u,h);for(const[f,m]of c.children.entries())o(m,u.children[f])};return o(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const o=e(t[s]);o&&i.push(o)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(o,c){i.load(Oo.resolveURL(t.uri,s.path),o,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const c=ch[s.type],u=Ea[s.componentType],h=s.normalized===!0,f=new u(s.count*c);return Promise.resolve(new yn(f,c,h))}const o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(c){const u=c[0],h=ch[s.type],f=Ea[s.componentType],m=f.BYTES_PER_ELEMENT,g=m*h,v=s.byteOffset||0,b=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,S=s.normalized===!0;let E,y;if(b&&b!==g){const x=Math.floor(v/b),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count;let L=t.cache.get(C);L||(E=new f(u,x*b,s.count*b/m),L=new VT(E,b/m),t.cache.add(C,L)),y=new wf(L,h,v%b/m,S)}else u===null?E=new f(s.count*h):E=new f(u,v,s.count*h),y=new yn(E,h,S);if(s.sparse!==void 0){const x=ch.SCALAR,C=Ea[s.sparse.indices.componentType],L=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,z=new C(c[1],L,s.sparse.count*x),k=new f(c[2],M,s.sparse.count*h);u!==null&&(y=new yn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let N=0,B=z.length;N<B;N++){const P=z[N];if(y.setX(P,k[N*h]),h>=2&&y.setY(P,k[N*h+1]),h>=3&&y.setZ(P,k[N*h+2]),h>=4&&y.setW(P,k[N*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=S}return y})}loadTexture(e){const t=this.json,i=this.options,o=t.textures[e].source,c=t.images[o];let u=this.textureLoader;if(c.uri){const h=i.manager.getHandler(c.uri);h!==null&&(u=h)}return this.loadTextureImage(e,o,u)}loadTextureImage(e,t,i){const s=this,o=this.json,c=o.textures[e],u=o.images[t],h=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[h])return this.textureCache[h];const f=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=c.name||u.name||"",m.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(m.name=u.uri);const v=(o.samplers||{})[c.sampler]||{};return m.magFilter=Gv[v.magFilter]||ai,m.minFilter=Gv[v.minFilter]||_r,m.wrapS=jv[v.wrapS]||Ca,m.wrapT=jv[v.wrapT]||Ca,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==Bn&&m.minFilter!==ai,s.associations.set(m,{textures:e}),m}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(e,t){const i=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const c=s.images[e],u=self.URL||self.webkitURL;let h=c.uri||"",f=!1;if(c.bufferView!==void 0)h=i.getDependency("bufferView",c.bufferView).then(function(g){f=!0;const v=new Blob([g],{type:c.mimeType});return h=u.createObjectURL(v),h});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const m=Promise.resolve(h).then(function(g){return new Promise(function(v,b){let S=v;t.isImageBitmapLoader===!0&&(S=function(E){const y=new ln(E);y.needsUpdate=!0,v(y)}),t.load(Oo.resolveURL(g,o.path),S,void 0,b)})}).then(function(g){return f===!0&&u.revokeObjectURL(h),vr(g,c),g.userData.mimeType=c.mimeType||x1(c.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),g});return this.sourceCache[e]=m,m}assignTexture(e,t,i,s){const o=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),o.extensions[Tt.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const h=o.associations.get(c);c=o.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),o.associations.set(c,h)}}return s!==void 0&&(c.colorSpace=s),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let h=this.cache.get(u);h||(h=new Vc,zi.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(u,h)),i=h}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let h=this.cache.get(u);h||(h=new N0,zi.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(u,h)),i=h}if(s||o||c){let u="ClonedMaterial:"+i.uuid+":";s&&(u+="derivative-tangents:"),o&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let h=this.cache.get(u);h||(h=i.clone(),o&&(h.vertexColors=!0),c&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(u,h),this.associations.set(h,this.associations.get(i))),i=h}e.material=i}getMaterialType(){return is}loadMaterial(e){const t=this,i=this.json,s=this.extensions,o=i.materials[e];let c;const u={},h=o.extensions||{},f=[];if(h[Tt.KHR_MATERIALS_UNLIT]){const g=s[Tt.KHR_MATERIALS_UNLIT];c=g.getMaterialType(),f.push(g.extendParams(u,o,t))}else{const g=o.pbrMetallicRoughness||{};if(u.color=new $e(1,1,1),u.opacity=1,Array.isArray(g.baseColorFactor)){const v=g.baseColorFactor;u.color.setRGB(v[0],v[1],v[2],zn),u.opacity=v[3]}g.baseColorTexture!==void 0&&f.push(t.assignTexture(u,"map",g.baseColorTexture,_n)),u.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,u.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(u,"metalnessMap",g.metallicRoughnessTexture)),f.push(t.assignTexture(u,"roughnessMap",g.metallicRoughnessTexture))),c=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(e,u)})))}o.doubleSided===!0&&(u.side=Ii);const m=o.alphaMode||uh.OPAQUE;if(m===uh.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,m===uh.MASK&&(u.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&c!==bi&&(f.push(t.assignTexture(u,"normalMap",o.normalTexture)),u.normalScale=new We(1,1),o.normalTexture.scale!==void 0)){const g=o.normalTexture.scale;u.normalScale.set(g,g)}if(o.occlusionTexture!==void 0&&c!==bi&&(f.push(t.assignTexture(u,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&c!==bi){const g=o.emissiveFactor;u.emissive=new $e().setRGB(g[0],g[1],g[2],zn)}return o.emissiveTexture!==void 0&&c!==bi&&f.push(t.assignTexture(u,"emissiveMap",o.emissiveTexture,_n)),Promise.all(f).then(function(){const g=new c(u);return o.name&&(g.name=o.name),vr(g,o),t.associations.set(g,{materials:e}),o.extensions&&Ts(s,g,o),g})}createUniqueName(e){const t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function o(u){return i[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(h){return Wv(h,u,t)})}const c=[];for(let u=0,h=e.length;u<h;u++){const f=e[u],m=_1(f),g=s[m];if(g)c.push(g.promise);else{let v;f.extensions&&f.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?v=o(f):v=Wv(new Sn,f,t),s[m]={primitive:f,promise:v},c.push(v)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,s=this.extensions,o=i.meshes[e],c=o.primitives,u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h].material===void 0?m1(this.cache):this.getDependency("material",c[h].material);u.push(m)}return u.push(t.loadGeometries(c)),Promise.all(u).then(function(h){const f=h.slice(0,h.length-1),m=h[h.length-1],g=[];for(let b=0,S=m.length;b<S;b++){const E=m[b],y=c[b];let x;const C=f[b];if(y.mode===_i.TRIANGLES||y.mode===_i.TRIANGLE_STRIP||y.mode===_i.TRIANGLE_FAN||y.mode===void 0)x=o.isSkinnedMesh===!0?new jT(E,C):new ot(E,C),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),y.mode===_i.TRIANGLE_STRIP?x.geometry=Hv(x.geometry,f0):y.mode===_i.TRIANGLE_FAN&&(x.geometry=Hv(x.geometry,Jh));else if(y.mode===_i.LINES)x=new KT(E,C);else if(y.mode===_i.LINE_STRIP)x=new Rf(E,C);else if(y.mode===_i.LINE_LOOP)x=new YT(E,C);else if(y.mode===_i.POINTS)x=new Cf(E,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(x.geometry.morphAttributes).length>0&&v1(x,o),x.name=t.createUniqueName(o.name||"mesh_"+e),vr(x,o),y.extensions&&Ts(s,x,y),t.assignFinalMaterial(x),g.push(x)}for(let b=0,S=g.length;b<S;b++)t.associations.set(g[b],{meshes:e,primitives:b});if(g.length===1)return o.extensions&&Ts(s,g[0],o),g[0];const v=new Cn;o.extensions&&Ts(s,v,o),t.associations.set(v,{meshes:e});for(let b=0,S=g.length;b<S;b++)v.add(g[b]);return v})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(Vo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new zc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),vr(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,o=t.joints.length;s<o;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const o=s.pop(),c=s,u=[],h=[];for(let f=0,m=c.length;f<m;f++){const g=c[f];if(g){u.push(g);const v=new vt;o!==null&&v.fromArray(o.array,f*16),h.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Af(u,h)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,c=[],u=[],h=[],f=[],m=[];for(let g=0,v=s.channels.length;g<v;g++){const b=s.channels[g],S=s.samplers[b.sampler],E=b.target,y=E.node,x=s.parameters!==void 0?s.parameters[S.input]:S.input,C=s.parameters!==void 0?s.parameters[S.output]:S.output;E.node!==void 0&&(c.push(this.getDependency("node",y)),u.push(this.getDependency("accessor",x)),h.push(this.getDependency("accessor",C)),f.push(S),m.push(E))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(h),Promise.all(f),Promise.all(m)]).then(function(g){const v=g[0],b=g[1],S=g[2],E=g[3],y=g[4],x=[];for(let C=0,L=v.length;C<L;C++){const M=v[C],z=b[C],k=S[C],N=E[C],B=y[C];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const P=i._createAnimationTracks(M,z,k,N,B);if(P)for(let A=0;A<P.length;A++)x.push(P[A])}return new iw(o,void 0,x)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(o){const c=i._getNodeRef(i.meshCache,s.mesh,o);return s.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let h=0,f=s.weights.length;h<f;h++)u.morphTargetInfluences[h]=s.weights[h]}),c})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],o=i._loadNodeShallow(e),c=[],u=s.children||[];for(let f=0,m=u.length;f<m;f++)c.push(i.getDependency("node",u[f]));const h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(c),h]).then(function(f){const m=f[0],g=f[1],v=f[2];v!==null&&m.traverse(function(b){b.isSkinnedMesh&&b.bind(v,b1)});for(let b=0,S=g.length;b<S;b++)m.add(g[b]);return m})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],c=o.name?s.createUniqueName(o.name):"",u=[],h=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return h&&u.push(h),o.camera!==void 0&&u.push(s.getDependency("camera",o.camera).then(function(f){return s._getNodeRef(s.cameraCache,o.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){u.push(f)}),this.nodeCache[e]=Promise.all(u).then(function(f){let m;if(o.isBone===!0?m=new L0:f.length>1?m=new Cn:f.length===1?m=f[0]:m=new Yt,m!==f[0])for(let g=0,v=f.length;g<v;g++)m.add(f[g]);if(o.name&&(m.userData.name=o.name,m.name=c),vr(m,o),o.extensions&&Ts(i,m,o),o.matrix!==void 0){const g=new vt;g.fromArray(o.matrix),m.applyMatrix4(g)}else o.translation!==void 0&&m.position.fromArray(o.translation),o.rotation!==void 0&&m.quaternion.fromArray(o.rotation),o.scale!==void 0&&m.scale.fromArray(o.scale);return s.associations.has(m)||s.associations.set(m,{}),s.associations.get(m).nodes=e,m}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,o=new Cn;i.name&&(o.name=s.createUniqueName(i.name)),vr(o,i),i.extensions&&Ts(t,o,i);const c=i.nodes||[],u=[];for(let h=0,f=c.length;h<f;h++)u.push(s.getDependency("node",c[h]));return Promise.all(u).then(function(h){for(let m=0,g=h.length;m<g;m++)o.add(h[m]);const f=m=>{const g=new Map;for(const[v,b]of s.associations)(v instanceof zi||v instanceof ln)&&g.set(v,b);return m.traverse(v=>{const b=s.associations.get(v);b!=null&&g.set(v,b)}),g};return s.associations=f(o),o})}_createAnimationTracks(e,t,i,s,o){const c=[],u=e.name?e.name:e.uuid,h=[];$r[o.path]===$r.weights?e.traverse(function(v){v.morphTargetInfluences&&h.push(v.name?v.name:v.uuid)}):h.push(u);let f;switch($r[o.path]){case $r.weights:f=Ia;break;case $r.rotation:f=Ua;break;case $r.position:case $r.scale:f=ka;break;default:switch(i.itemSize){case 1:f=Ia;break;case 2:case 3:default:f=ka;break}break}const m=s.interpolation!==void 0?p1[s.interpolation]:Ho,g=this._getArrayFromAccessor(i);for(let v=0,b=h.length;v<b;v++){const S=new f(h[v]+"."+$r[o.path],t.array,g,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),c.push(S)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=lf(t.constructor),s=new Float32Array(t.length);for(let o=0,c=t.length;o<c;o++)s[o]=t[o]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Ua?f1:z0;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function S1(a,e,t){const i=e.attributes,s=new Hi;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],h=u.min,f=u.max;if(h!==void 0&&f!==void 0){if(s.set(new V(h[0],h[1],h[2]),new V(f[0],f[1],f[2])),u.normalized){const m=lf(Ea[u.componentType]);s.min.multiplyScalar(m),s.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const u=new V,h=new V;for(let f=0,m=o.length;f<m;f++){const g=o[f];if(g.POSITION!==void 0){const v=t.json.accessors[g.POSITION],b=v.min,S=v.max;if(b!==void 0&&S!==void 0){if(h.setX(Math.max(Math.abs(b[0]),Math.abs(S[0]))),h.setY(Math.max(Math.abs(b[1]),Math.abs(S[1]))),h.setZ(Math.max(Math.abs(b[2]),Math.abs(S[2]))),v.normalized){const E=lf(Ea[v.componentType]);h.multiplyScalar(E)}u.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}a.boundingBox=s;const c=new $i;s.getCenter(c.center),c.radius=s.min.distanceTo(s.max)/2,a.boundingSphere=c}function Wv(a,e,t){const i=e.attributes,s=[];function o(c,u){return t.getDependency("accessor",c).then(function(h){a.setAttribute(u,h)})}for(const c in i){const u=of[c]||c.toLowerCase();u in a.attributes||s.push(o(i[c],u))}if(e.indices!==void 0&&!a.index){const c=t.getDependency("accessor",e.indices).then(function(u){a.setIndex(u)});s.push(c)}return wt.workingColorSpace!==zn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),vr(a,e),S1(a,e,t),Promise.all(s).then(function(){return e.targets!==void 0?g1(a,e.targets,t):a})}var M1=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:a,o,c=WebAssembly.instantiate(u(s),{}).then(function(x){o=x.instance,o.exports.__wasm_call_ctors()});function u(x){for(var C=new Uint8Array(x.length),L=0;L<x.length;++L){var M=x.charCodeAt(L);C[L]=M>96?M-97:M>64?M-39:M+4}for(var z=0,L=0;L<x.length;++L)C[z++]=C[L]<60?i[C[L]]:(C[L]-60)*64+C[++L];return C.buffer.slice(0,z)}function h(x,C,L,M,z,k){var N=o.exports.sbrk,B=L+3&-4,P=N(B*M),A=N(z.length),U=new Uint8Array(o.exports.memory.buffer);U.set(z,A);var $=x(P,L,M,A,z.length);if($==0&&k&&k(P,B,M),C.set(U.subarray(P,P+L*M)),N(P-N(0)),$!=0)throw new Error("Malformed buffer data: "+$)}var f={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},m={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},g=[],v=0;function b(x){var C={object:new Worker(x),pending:0,requests:{}};return C.object.onmessage=function(L){var M=L.data;C.pending-=M.count,C.requests[M.id][M.action](M.value),delete C.requests[M.id]},C}function S(x){for(var C="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(u(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+h.toString()+y.toString(),L=new Blob([C],{type:"text/javascript"}),M=URL.createObjectURL(L),z=0;z<x;++z)g[z]=b(M);URL.revokeObjectURL(M)}function E(x,C,L,M,z){for(var k=g[0],N=1;N<g.length;++N)g[N].pending<k.pending&&(k=g[N]);return new Promise(function(B,P){var A=new Uint8Array(L),U=v++;k.pending+=x,k.requests[U]={resolve:B,reject:P},k.object.postMessage({id:U,count:x,size:C,source:A,mode:M,filter:z},[A.buffer])})}function y(x){c.then(function(){var C=x.data;try{var L=new Uint8Array(C.count*C.size);h(o.exports[C.mode],L,C.count,C.size,C.source,o.exports[C.filter]),self.postMessage({id:C.id,count:C.count,action:"resolve",value:L},[L.buffer])}catch(M){self.postMessage({id:C.id,count:C.count,action:"reject",value:M})}})}return{ready:c,supported:!0,useWorkers:function(x){S(x)},decodeVertexBuffer:function(x,C,L,M,z){h(o.exports.meshopt_decodeVertexBuffer,x,C,L,M,o.exports[f[z]])},decodeIndexBuffer:function(x,C,L,M){h(o.exports.meshopt_decodeIndexBuffer,x,C,L,M)},decodeIndexSequence:function(x,C,L,M){h(o.exports.meshopt_decodeIndexSequence,x,C,L,M)},decodeGltfBuffer:function(x,C,L,M,z,k){h(o.exports[m[z]],x,C,L,M,o.exports[f[k]])},decodeGltfBufferAsync:function(x,C,L,M,z){return g.length>0?E(x,C,L,m[M],f[z]):c.then(function(){var k=new Uint8Array(x*C);return h(o.exports[m[M]],k,x,C,L,o.exports[f[z]]),k})}}})();class E1 extends Tf{constructor(){super();const e=new Ls;e.deleteAttribute("uv");const t=new is({side:On}),i=new is,s=new If(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new ot(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const c=new ot(e,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);const u=new ot(e,i);u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),this.add(u);const h=new ot(e,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);const f=new ot(e,i);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);const m=new ot(e,i);m.position.set(2.291,-.756,-2.621),m.rotation.set(0,-.286,0),m.scale.set(1.546,1.552,1.496),this.add(m);const g=new ot(e,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);const v=new ot(e,ga(50));v.position.set(-16.116,14.37,8.208),v.scale.set(.1,2.428,2.739),this.add(v);const b=new ot(e,ga(50));b.position.set(-16.109,18.021,-8.207),b.scale.set(.1,2.425,2.751),this.add(b);const S=new ot(e,ga(17));S.position.set(14.904,12.198,-1.832),S.scale.set(.15,4.265,6.331),this.add(S);const E=new ot(e,ga(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);const y=new ot(e,ga(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);const x=new ot(e,ga(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ga(a){const e=new bi;return e.color.setScalar(a),e}const H0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ga{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const T1=new zc(-1,1,1,-1,0,1);class w1 extends Sn{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const A1=new w1;class Bf{constructor(e){this._mesh=new ot(A1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,T1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class R1 extends Ga{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=jo.clone(e.uniforms),this.material=new bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bf(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Xv extends Ga{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let c,u;this.inverse?(c=0,u=1):(c=1,u=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,c,4294967295),o.buffers.stencil.setClear(u),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class C1 extends Ga{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class P1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new We);this._width=i.width,this._height=i.height,t=new Bi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new R1(H0),this.copyPass.material.blending=br,this.clock=new Uf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const c=this.passes[s];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),c.needsSwap){if(i){const u=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}Xv!==void 0&&(c instanceof Xv?i=!0:c instanceof C1&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class L1 extends Ga{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=s}}const D1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fa extends Ga{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new $e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new Bi(o,c,{type:yr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const v=new Bi(o,c,{type:yr});v.texture.name="UnrealBloomPass.h"+g,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const b=new Bi(o,c,{type:yr});b.texture.name="UnrealBloomPass.v"+g,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),o=Math.round(o/2),c=Math.round(c/2)}const u=D1;this.highPassUniforms=jo.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];o=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new We(1/o,1/c),o=Math.round(o/2),c=Math.round(c/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const m=H0;this.copyUniforms=jo.clone(m.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:Ta,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new $e,this.oldClearAlpha=1,this.basic=new bi,this.fsQuad=new Bf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new We(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let u=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[h].uniforms.direction.value=Fa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Fa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this.fsQuad.render(e),u=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=c}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new bn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fa.BlurDirectionX=new We(1,0);Fa.BlurDirectionY=new We(0,1);const N1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class I1 extends Ga{constructor(){super();const e=N1;this.uniforms=jo.clone(e.uniforms),this.material=new QT({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$v?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zv?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jv?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===e0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===t0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const U1=`
  uniform float uTime;
  uniform float uWaveStrength;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float d = length(pos.xz);
    float ripple1 = sin(d * 3.4 - uTime * 2.1) * 0.045;
    float ripple2 = cos(pos.x * 2.3 + uTime * 1.4) * sin(pos.z * 2.1 - uTime * 1.2) * 0.035;
    float elevation = (ripple1 + ripple2) * uWaveStrength;
    pos.y += elevation;
    vElevation = elevation;

    // 近似计算水波动态法线以强化菲涅尔边缘高光
    float eps = 0.08;
    float dx = sin((length(vec2(pos.x + eps, pos.z))) * 3.4 - uTime * 2.1) * 0.045 - ripple1;
    float dz = sin((length(vec2(pos.x, pos.z + eps))) * 3.4 - uTime * 2.1) * 0.045 - ripple1;
    vec3 perturbedNormal = normalize(vec3(-dx * 8.0 * uWaveStrength, 1.0, -dz * 8.0 * uWaveStrength));
    vNormal = normalize(normalMatrix * perturbedNormal);

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,k1=`
  uniform float uTime;
  uniform float uCausticsIntensity;
  uniform float uAwakenProgress;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uGlowColor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;

  // 程序化细胞焦散网格函数
  float causticPattern(vec2 uv, float t) {
    vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
    vec2 i = p;
    float c = 1.0;
    float inten = 0.005;

    for (int n = 0; n < 4; n++) {
      float time = t * (1.0 - (3.2 / float(n + 1)));
      i = p + vec2(
        cos(time - i.x) + sin(time + i.y),
        sin(time - i.y) + cos(time + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + time) / inten),
        p.y / (cos(i.y + time) / inten)
      ));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return pow(abs(c), 7.5);
  }

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float edgeMask = smoothstep(10.5, 6.5, distFromCenter);

    vec2 causticUv = vWorldPos.xz * 0.24;
    float c1 = causticPattern(causticUv, uTime * 0.55);
    float c2 = causticPattern(causticUv * 1.35 + vec2(0.4, -0.3), -uTime * 0.42);
    float caustics = clamp((c1 + c2 * 0.7) * uCausticsIntensity, 0.0, 1.4);

    // 菲涅尔视角边缘反射
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vec3(0.0, 1.0, 0.0) + vNormal * 0.35)), 0.0), 3.0);

    vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(vElevation * 8.0 + 0.5, 0.0, 1.0));

    // 解谜唤醒进度驱动中央向外的流光环与能量折射
    float awakenRadius = uAwakenProgress * 11.5;
    float awakenRing = smoothstep(1.2, 0.0, abs(distFromCenter - awakenRadius)) * step(0.01, uAwakenProgress) * step(uAwakenProgress, 0.99);
    float awakenedZone = smoothstep(awakenRadius + 0.4, awakenRadius - 0.8, distFromCenter) * uAwakenProgress;

    vec3 color = baseWater;
    color += uGlowColor * caustics * (0.35 + 0.65 * awakenedZone);
    color += mix(vec3(0.35, 0.55, 0.85), uGlowColor, awakenedZone) * fresnel * 0.58;
    color += uGlowColor * awakenRing * 1.35;

    float alpha = (0.76 + fresnel * 0.18) * edgeMask;
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(color, alpha);
  }
`,hh={astral:{label:"极夜星辉 (Astral Night)",bgHex:330004,fogHex:462368,fogDensity:.024,keyColor:16761976,keyIntensity:3.1,keyPos:[7.5,11.5,6.5],fillColor:3900150,fillIntensity:1.15,rimColor:5242800,rimIntensity:2.3,waterDeep:"#050d1f",waterShallow:"#0e2847",waterGlow:"#4fffb0"},dawn:{label:"晨曦薄雾 (Dawn Mist)",bgHex:1184548,fogHex:1842483,fogDensity:.031,keyColor:16751194,keyIntensity:3.6,keyPos:[11,5.8,-5.5],fillColor:8037111,fillIntensity:1.35,rimColor:16170336,rimIntensity:1.95,waterDeep:"#10172b",waterShallow:"#273a5e",waterGlow:"#ffb86c"},zenith:{label:"正午琉璃 (Zenith Crystal)",bgHex:661801,fogHex:992570,fogDensity:.018,keyColor:16774628,keyIntensity:3.8,keyPos:[3.5,14.5,4],fillColor:3718648,fillIntensity:1.55,rimColor:6220500,rimIntensity:2.1,waterDeep:"#072038",waterShallow:"#134e6f",waterGlow:"#5eead4"}},fh={overview:{pos:[.2,6.4,12.8],target:[0,1.8,0]},closeup:{pos:[2.9,3.2,4.9],target:[0,2.25,0]},lowangle:{pos:[-5.8,1.45,7.6],target:[0,2.3,0]}},ph=({fullscreen:a=!1,initialStage:e="V3",initialInspectMode:t="pbr",initialSolved:i=!1,hideHudForCapture:s=!1})=>{const o=St.useRef(null),[c,u]=St.useState(e),[h,f]=St.useState(t),[m,g]=St.useState("astral"),[v,b]=St.useState("overview"),[S,E]=St.useState(.46),[y,x]=St.useState(.92),[C,L]=St.useState("loading"),[M,z]=St.useState(i?[0,0,0]:[2,4,1]),k=M.filter(U=>(U%6+6)%6===0).length,N=k===3&&c==="V3",B=St.useRef({stageMode:c,inspectMode:h,lightingKey:m,cameraPreset:v,bloomStrength:S,causticsLevel:y,prismSteps:M,isSolved:N});St.useEffect(()=>{B.current={stageMode:c,inspectMode:h,lightingKey:m,cameraPreset:v,bloomStrength:S,causticsLevel:y,prismSteps:M,isSolved:N}},[c,h,m,v,S,y,M,N]);const P=U=>{c!=="V3"&&u("V3"),z($=>{const Q=[...$];return Q[U]=(Q[U]+1)%6,Q})},A=()=>{c!=="V3"&&u("V3"),z(k===3?[2,4,1]:[0,0,0])};return St.useEffect(()=>{const U=o.current;if(!U)return;const $=U.clientWidth||960,Q=U.clientHeight||600,te=new Tf,ce=hh[B.current.lightingKey];te.background=new $e(ce.bgHex),te.fog=new Fo(ce.fogHex,ce.fogDensity);const le=new Pn(46,$/Q,.1,120);le.position.set(...fh.overview.pos);const oe=new P0({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});oe.setSize($,Q),oe.setPixelRatio(Math.min(window.devicePixelRatio,2)),oe.shadowMap.enabled=!0,oe.shadowMap.type=Qv,oe.toneMapping=hf,oe.toneMappingExposure=1.08,U.innerHTML="",U.appendChild(oe.domElement);const G=new E1,pe=new tf(oe),ue=pe.fromScene(G,.04);te.environment=ue.texture;const O=new P1(oe),ae=new L1(te,le),Fe=new Fa(new We($,Q),B.current.bloomStrength,.55,.78),J=new I1;O.addPass(ae),O.addPass(Fe),O.addPass(J);const he=new Cw(le,oe.domElement);he.enableDamping=!0,he.dampingFactor=.055,he.maxPolarAngle=Math.PI*.475,he.minDistance=3.5,he.maxDistance=24,he.target.set(...fh.overview.target);const Me=new mw(9283798,.55);te.add(Me);const ge=new Lc(ce.keyColor,ce.keyIntensity);ge.position.set(...ce.keyPos),ge.castShadow=!0,ge.shadow.mapSize.set(2048,2048),ge.shadow.camera.near=1,ge.shadow.camera.far=35;const Pe=11;ge.shadow.camera.left=-Pe,ge.shadow.camera.right=Pe,ge.shadow.camera.top=Pe,ge.shadow.camera.bottom=-Pe,ge.shadow.bias=-5e-4,te.add(ge);const Ue=new Lc(ce.fillColor,ce.fillIntensity);Ue.position.set(-8.5,5,-6.5),te.add(Ue);const Ke=new Lc(ce.rimColor,ce.rimIntensity);Ke.position.set(0,6.5,-10),te.add(Ke);const Mt=new If(5242800,2.4,14,1.6);Mt.position.set(0,2.45,0),te.add(Mt);const mt=new Map,At=new is({color:14015203,roughness:.78,metalness:.04}),q=new bi({color:6220500,wireframe:!0}),Jt=new Map,tt=(re,xe=7832475)=>{mt.set(re,re.material),Jt.set(re,new sh({color:xe}))},ht=new Cn,Je=new sh({color:8095644}),Rt=new ot(new vi(3.2,3.6,.7,16),Je);Rt.position.y=.35;const Ye=new ot(new kc(1.1,3.1,8),Je);Ye.position.y=2.25;const I=new ot(new vi(10.5,10.5,.12,32),new sh({color:3753305}));I.position.y=-.06,ht.add(Rt,Ye,I);for(let re=0;re<3;re++){const xe=re*Math.PI*2/3+.35,be=new ot(new Ls(.8,2.1,.8),Je);be.position.set(Math.cos(xe)*6.2,1.05,Math.sin(xe)*6.2),ht.add(be)}te.add(ht);const w=new Cn;te.add(w);const Y=new is({color:1843760,roughness:.86,metalness:.1}),fe=new yi({color:14201432,metalness:.9,roughness:.24,clearcoat:.38,clearcoatRoughness:.2}),_e=new yi({color:10090212,emissive:889992,emissiveIntensity:.22,metalness:0,roughness:.06,transmission:.9,ior:1.52,thickness:1.35,transparent:!0}),me=new is({color:2374474,emissive:5242800,emissiveIntensity:.25,roughness:.35,metalness:.4}),Ve=new ot(new vi(3.25,3.75,.38,8),Y);Ve.position.y=.19,Ve.receiveShadow=!0,Ve.castShadow=!0,tt(Ve,3621201);const De=new ot(new vi(2.35,2.75,.32,8),Y);De.position.y=.52,De.receiveShadow=!0,De.castShadow=!0,tt(De,4937059);const Be=new ot(new Yi(2.52,.055,16,64),fe);Be.rotation.x=Math.PI/2,Be.position.y=.67,tt(Be,10265519);const ft=new ot(new Yi(3.05,.04,12,48),me);ft.rotation.x=Math.PI/2,ft.position.y=.39,tt(ft,5231045),w.add(Ve,De,Be,ft);const Ee=new Cn;Ee.position.set(0,2.45,0);const ze=new ot(new Yi(1.95,.045,16,96),fe);tt(ze,11836007);const nt=new ot(new Yi(1.58,.032,16,80),fe);nt.rotation.x=Math.PI/3,tt(nt,11836007);const it=new ot(new Df(.32,0),_e);it.position.set(0,2.15,0),it.scale.set(1,1.55,1),tt(it,6220500),Ee.add(ze,nt),w.add(Ee,it);const Ge=new Cn,pt=new ot(new vi(.55,.85,1.9,8),fe);pt.position.y=1.62,pt.castShadow=!0,tt(pt,10265519);const lt=new ot(new Gc(.52,1),_e);lt.position.y=2.45,tt(lt,6220500),Ge.add(pt,lt),w.add(Ge);const Ct=new Vw;Ct.setMeshoptDecoder(M1);let X=null;Ct.load("./models/astrolabe_core.glb",re=>{const xe=re.scene,be=new Hi().setFromObject(xe),je=new V;be.getSize(je);const rt=3.25/(Math.max(je.x,je.y,je.z)||1);xe.scale.setScalar(rt);const _t=new Hi().setFromObject(xe),ut=new V;_t.getCenter(ut),xe.position.x-=ut.x,xe.position.z-=ut.z,xe.position.y+=.68-_t.min.y,xe.traverse(zt=>{if(zt.isMesh){const Te=zt;Te.castShadow=!0,Te.receiveShadow=!0,Te.material&&(Array.isArray(Te.material)?Te.material:[Te.material]).forEach(Xt=>{const gt=Xt;"envMapIntensity"in gt&&(gt.envMapIntensity=1.45),"roughness"in gt&&typeof gt.roughness=="number"&&(gt.roughness=Math.max(.18,gt.roughness*.85))}),tt(Te,9147813)}}),X=xe,Ge.visible=!1,w.add(xe),L("loaded")},void 0,()=>{L("procedural")});const Le={uTime:{value:0},uWaveStrength:{value:1},uCausticsIntensity:{value:B.current.causticsLevel},uAwakenProgress:{value:i?1:0},uDeepColor:{value:new $e(ce.waterDeep)},uShallowColor:{value:new $e(ce.waterShallow)},uGlowColor:{value:new $e(ce.waterGlow)}},de=new bn({vertexShader:U1,fragmentShader:k1,uniforms:Le,transparent:!0,depthWrite:!1,side:Ii}),ve=new ot(new Pf(10.6,96),de);ve.rotation.x=-Math.PI/2,ve.position.y=.02,w.add(ve);const Ie=new ot(new Yi(10.5,.35,16,96),Y);Ie.rotation.x=Math.PI/2,Ie.position.y=.05,Ie.receiveShadow=!0,tt(Ie,2963272),w.add(Ie);const ke=[],ct=[],Ot=6.35,$t=new V(0,2.35,0);for(let re=0;re<3;re++){const xe=re,be=re*Math.PI*2/3+Math.PI/6,je=Math.cos(be)*Ot,et=Math.sin(be)*Ot,Ae=new Cn;Ae.position.set(je,0,et);const rt=new ot(new vi(.76,.98,1.15,6),Y);rt.position.y=.575,rt.castShadow=!0,rt.receiveShadow=!0,tt(rt,3621201);const _t=new ot(new Yi(.78,.045,12,36),fe);_t.rotation.x=Math.PI/2,_t.position.y=1.16,tt(_t,11836007),Ae.add(rt,_t);const ut=Math.atan2(-je,-et),zt=new Cn;zt.position.set(0,1.85,0);const Te=B.current.prismSteps[xe]*(Math.PI/3);zt.rotation.y=ut+Te;const Ne=new ot(new vi(.38,.38,1.18,3),_e.clone());Ne.castShadow=!0,Ne.userData={prismIndex:xe},rt.userData={prismIndex:xe},ct.push(Ne,rt),tt(Ne,6220500);const Xt=new ot(new vi(.22,.42,.18,3),fe);Xt.position.y=.66,tt(Xt,11836007),zt.add(Ne,Xt);const tn=new V(je,1.85,et).distanceTo($t),Zn=Math.asin(($t.y-1.85)/tn),jt=new Cn;jt.rotation.x=-Zn;const Jn=new bi({color:16758892,transparent:!0,opacity:.68,blending:Ta,depthWrite:!1}),Dt=new vi(.035,.055,tn,12,1,!0);Dt.translate(0,tn/2,0),Dt.rotateX(Math.PI/2);const Dn=new ot(Dt,Jn);jt.add(Dn),zt.add(jt),Ae.add(zt),w.add(Ae),ke.push({index:xe,baseAngle:ut,turretGroup:zt,crystalMesh:Ne,beamPivot:jt,beamMesh:Dn,beamMat:Jn,currentRotY:ut+Te})}const Et=[];for(let re=0;re<8;re++){const xe=re*Math.PI*2/8+.22,be=13.5+re%3*2.4,je=new Cn,et=.8+re%4*.95;je.position.set(Math.cos(xe)*be,et,Math.sin(xe)*be);const Ae=new ot(new Lf(1.15+re%3*.35,0),Y);Ae.scale.set(1.25,.72,1.1),Ae.castShadow=!0,tt(Ae,2963272);const rt=new ot(new kc(.24,.95,5),me);rt.position.set(.15,.75,-.1),rt.rotation.z=.18,tt(rt,3715756),je.add(Ae,rt),w.add(je),Et.push({group:je,baseY:et,phase:re*1.1,speed:.65+re%3*.22})}const mn=(()=>{const re=document.createElement("canvas");re.width=64,re.height=64;const xe=re.getContext("2d");if(xe){const be=xe.createRadialGradient(32,32,2,32,32,30);be.addColorStop(0,"rgba(255, 255, 255, 1.0)"),be.addColorStop(.35,"rgba(130, 255, 224, 0.72)"),be.addColorStop(1,"rgba(79, 255, 176, 0.0)"),xe.fillStyle=be,xe.fillRect(0,0,64,64)}return new I0(re)})(),Si=1200,Yn=new Float32Array(Si*3),Mi=new Float32Array(Si);for(let re=0;re<Si;re++){const xe=1.6+Math.random()*8.6,be=Math.random()*Math.PI*2;Yn[re*3]=Math.cos(be)*xe,Yn[re*3+1]=.25+Math.random()*6.4,Yn[re*3+2]=Math.sin(be)*xe,Mi[re]=Math.random()*Math.PI*2}const Qn=new Sn;Qn.setAttribute("position",new yn(Yn,3));const Ji=new Vc({color:10419432,map:mn,size:.16,transparent:!0,opacity:.85,blending:Ta,depthWrite:!1}),oi=new Cf(Qn,Ji);w.add(oi);const Ei=new ww,Tr=new We;let Gi={x:0,y:0};const rs=re=>{Gi={x:re.clientX,y:re.clientY}},$n=re=>{var et;if(Math.hypot(re.clientX-Gi.x,re.clientY-Gi.y)>6)return;const be=oe.domElement.getBoundingClientRect();Tr.x=(re.clientX-be.left)/be.width*2-1,Tr.y=-((re.clientY-be.top)/be.height)*2+1,Ei.setFromCamera(Tr,le);const je=Ei.intersectObjects(ct,!1);if(je.length>0){const Ae=(et=je[0].object.userData)==null?void 0:et.prismIndex;(Ae===0||Ae===1||Ae===2)&&P(Ae)}};oe.domElement.addEventListener("pointerdown",rs),oe.domElement.addEventListener("pointerup",$n);let ss="",as="",Ds="overview",D=0,W=i?1:0;const ne=new Uf;let ie=0;const K=()=>{ie=requestAnimationFrame(K);const re=Math.min(ne.getDelta(),.05),xe=ne.getElapsedTime(),be=B.current,je=be.stageMode==="V1",et=be.stageMode==="V2";ht.visible=je,w.visible=!je,oi.visible=be.stageMode==="V3",Et.forEach(Te=>{Te.group.visible=!je});const Ae=et?"raw":be.inspectMode;Ae!==ss&&(ss=Ae,mt.forEach((Te,Ne)=>{Ae==="clay"?Ne.material=At:Ae==="wireframe"?Ne.material=q:Ae==="raw"?Ne.material=Jt.get(Ne)||At:Ne.material=Te}),ve.visible=Ae!=="clay",de.wireframe=Ae==="wireframe");const rt=`${be.lightingKey}-${be.stageMode}-${Ae}`;if(rt!==as){as=rt;const Te=hh[be.lightingKey];je||Ae==="raw"?(te.background=new $e(1449e3),te.fog=new Fo(1449e3,.012),Me.intensity=1.65,ge.intensity=1.15,ge.color.setHex(16777215),Ue.intensity=.3,Ke.intensity=0):(te.background=new $e(Te.bgHex),te.fog=new Fo(Te.fogHex,Te.fogDensity),Me.intensity=Ae==="clay"?.65:.48,ge.color.setHex(Te.keyColor),ge.intensity=Te.keyIntensity,ge.position.set(...Te.keyPos),Ue.color.setHex(Te.fillColor),Ue.intensity=Te.fillIntensity,Ke.color.setHex(Te.rimColor),Ke.intensity=Te.rimIntensity,Le.uDeepColor.value.set(Te.waterDeep),Le.uShallowColor.value.set(Te.waterShallow),Le.uGlowColor.value.set(Te.waterGlow))}const _t=be.isSolved?1:0;W=Vo.lerp(W,_t,re*1.8),Le.uTime.value=xe,Le.uCausticsIntensity.value=Ae==="raw"?.15:be.causticsLevel,Le.uAwakenProgress.value=W,me.emissiveIntensity=.22+W*1.65+Math.sin(xe*2.5)*.1,Mt.intensity=(1.6+W*4.2)*(Ae==="raw"?.25:1),ke.forEach(Te=>{const Ne=be.prismSteps[Te.index],Xt=(Ne%6+6)%6===0,gt=Te.baseAngle+Ne*(Math.PI/3);Te.currentRotY=Vo.lerp(Te.currentRotY,gt,re*8.5),Te.turretGroup.rotation.y=Te.currentRotY,Te.beamMesh.visible=be.stageMode==="V3",Xt?(Te.beamMat.color.setHex(5242800),Te.beamMat.opacity=.86+Math.sin(xe*6+Te.index)*.12):(Te.beamMat.color.setHex(16096779),Te.beamMat.opacity=.34)});const ut=1+W*1.8;if(ze.rotation.y=xe*.28*ut,ze.rotation.x=Math.sin(xe*.4)*.22,nt.rotation.z=-xe*.42*ut,it.position.y=2.25+Math.sin(xe*2.1)*.12+W*.18,it.rotation.y=xe*.9,X&&(X.rotation.y=Math.sin(xe*.25)*.08+(W>.5?xe*.12:0)),Et.forEach(Te=>{Te.group.position.y=Te.baseY+Math.sin(xe*Te.speed+Te.phase)*.22}),oi.visible){const Te=Qn.getAttribute("position");for(let Ne=0;Ne<Si;Ne++){let Xt=Te.getY(Ne)+re*(.28+W*.55);Xt>7.8&&(Xt=.25),Te.setY(Ne,Xt)}Te.needsUpdate=!0,oi.rotation.y=xe*(.04+W*.08)}if(be.cameraPreset!==Ds&&(Ds=be.cameraPreset,D=be.cameraPreset==="orbit"?0:1),be.cameraPreset==="orbit")he.autoRotate=!0,he.autoRotateSpeed=1.15;else if(he.autoRotate=!1,D>.01){const Te=fh[be.cameraPreset];le.position.lerp(new V(...Te.pos),re*3.4),he.target.lerp(new V(...Te.target),re*3.8),D-=re*.55}he.update(),be.stageMode==="V3"&&(Ae==="pbr"||Ae==="wireframe")&&be.bloomStrength>.01?(Fe.strength=be.bloomStrength+W*.22,O.render()):oe.render(te,le)};K();const Re=()=>{if(!U)return;const re=U.clientWidth||960,xe=U.clientHeight||600;le.aspect=re/xe,le.updateProjectionMatrix(),oe.setSize(re,xe),O.setSize(re,xe)};return window.addEventListener("resize",Re),()=>{cancelAnimationFrame(ie),window.removeEventListener("resize",Re),oe.domElement.removeEventListener("pointerdown",rs),oe.domElement.removeEventListener("pointerup",$n),he.dispose(),ue.dispose(),pe.dispose(),O.dispose(),oe.dispose()}},[i]),R.jsxs("div",{className:"work-stage-wrapper",children:[R.jsx("div",{ref:o,className:`canvas-viewport ${a?"fullscreen-mode":""}`}),!s&&R.jsxs(R.Fragment,{children:[R.jsxs("div",{className:"hud-overlay-left",children:[R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"VIBE ITERATION 实时引擎态"}),R.jsx("span",{style:{color:"var(--accent-cyan)"},children:c})]}),R.jsx("div",{className:"hud-btn-row",children:["V1","V2","V3"].map(U=>R.jsx("button",{type:"button",className:`hud-btn ${c===U?"gold-active":""}`,onClick:()=>u(U),children:U==="V1"?"V1 初版白模":U==="V2"?"V2 直出资产":"V3 美术精修"},U))}),R.jsx("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",marginTop:"0.45rem"},children:C==="loaded"?"Tripo 3D HD v3.1 核心星象仪 (.glb) 已归一化挂载":"星象核心加载就绪"})]}),R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"棱镜导光解谜 · PLAYABLE LOOP"}),R.jsxs("span",{style:{color:N?"var(--accent-cyan)":"var(--accent-gold-bright)"},children:[k,"/3 锁定"]})]}),R.jsx("p",{style:{fontSize:"0.74rem",color:"var(--text-secondary)",marginBottom:"0.55rem"},children:N?"星象遗迹已唤醒！全局琉璃流光与焦散能量波已激活。":"直接点击场景中的 3 座水晶棱镜（或下方按钮）旋转 60° 校准折射光束汇聚中央核心："}),R.jsxs("div",{className:"hud-btn-row",children:[[0,1,2].map(U=>{const $=(M[U]%6+6)%6===0;return R.jsxs("button",{type:"button",className:`hud-btn ${$?"active":""}`,onClick:()=>P(U),children:["棱镜 #",U+1," ",$?"✓":"↻"]},U)}),R.jsx("button",{type:"button",className:"hud-btn gold-active",onClick:A,children:N?"重置谜题":"一键对齐唤醒"})]})]})]}),R.jsx("div",{className:"hud-overlay-right",children:R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"TA 材质与光影实验室"}),R.jsx("span",{children:"INSPECTOR"})]}),R.jsxs("div",{className:"hud-btn-grid",children:[R.jsx("button",{type:"button",className:`hud-btn ${h==="pbr"&&c==="V3"?"active":""}`,onClick:()=>{u("V3"),f("pbr")},children:"精修完整 PBR"}),R.jsx("button",{type:"button",className:`hud-btn ${h==="clay"?"active":""}`,onClick:()=>{u("V3"),f("clay")},children:"素描白模 (Clay)"}),R.jsx("button",{type:"button",className:`hud-btn ${h==="wireframe"?"active":""}`,onClick:()=>{u("V3"),f("wireframe")},children:"拓扑线框 (Wire)"}),R.jsx("button",{type:"button",className:`hud-btn ${h==="raw"||c==="V2"?"active":""}`,onClick:()=>{u("V3"),f("raw")},children:"AI 直出对照"})]}),R.jsx("div",{className:"hud-title",style:{marginTop:"0.75rem"},children:R.jsx("span",{children:"戏剧化三点布光预设"})}),R.jsx("div",{className:"hud-btn-row",children:Object.keys(hh).map(U=>R.jsx("button",{type:"button",className:`hud-btn ${m===U?"gold-active":""}`,onClick:()=>{u("V3"),f("pbr"),g(U)},children:U==="astral"?"极夜星辉":U==="dawn"?"晨曦薄雾":"正午琉璃"},U))}),R.jsxs("div",{className:"hud-slider-row",children:[R.jsxs("div",{className:"hud-slider-label",children:[R.jsx("span",{children:"水体焦散强度 (Caustics)"}),R.jsx("span",{children:y.toFixed(2)})]}),R.jsx("input",{type:"range",min:.1,max:1.45,step:.05,value:y,onChange:U=>x(parseFloat(U.target.value)),className:"hud-slider"})]}),R.jsxs("div",{className:"hud-slider-row",children:[R.jsxs("div",{className:"hud-slider-label",children:[R.jsx("span",{children:"受控辉光后处理 (Bloom)"}),R.jsx("span",{children:S.toFixed(2)})]}),R.jsx("input",{type:"range",min:0,max:1.1,step:.04,value:S,onChange:U=>E(parseFloat(U.target.value)),className:"hud-slider"})]})]})}),R.jsxs("div",{className:"hud-overlay-bottom",children:[R.jsx("div",{className:"hud-card",style:{padding:"0.55rem 0.85rem"},children:R.jsxs("div",{className:"hud-btn-row",style:{alignItems:"center"},children:[R.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.71rem",color:"var(--accent-gold-bright)",marginRight:"0.35rem"},children:"CINEMA CAM:"}),[["overview","全景建立镜头"],["closeup","星象核心特写"],["lowangle","水面焦散低机位"],["orbit","自动环绕漫游"]].map(([U,$])=>R.jsx("button",{type:"button",className:`hud-btn ${v===U?"active":""}`,onClick:()=>b(U),children:$},U))]})}),R.jsx("div",{className:"hud-card",style:{padding:"0.5rem 0.85rem",fontSize:"0.73rem",color:"var(--text-secondary)"},children:"拖拽旋转视角 · 滚轮缩放 · 点击水晶棱镜解谜"})]})]})]})},F1=`
  uniform float uTime;
  uniform float uComplexity;
  uniform float uTension;
  uniform vec2 uPointer;
  uniform float uPulse;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // 紧凑型 3D Simplex 噪声，用于有机流体雕塑顶点形变
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float computeField(vec3 p) {
    float t = uTime * 0.42;
    float n1 = snoise(p * (0.9 + uComplexity * 0.7) + vec3(t, -t * 0.7, t * 0.5));
    float n2 = snoise(p * (1.9 + uComplexity * 1.1) - vec3(t * 0.8, t * 1.1, -t * 0.6)) * 0.45;
    float pointerInfluence = exp(-length(p.xy - uPointer * 1.9) * 1.35) * (0.35 + uPulse * 0.65);
    float ripple = sin(length(p.xy - uPointer * 1.9) * 7.0 - uTime * 5.0) * pointerInfluence * 0.32;
    return (n1 + n2) * uTension + pointerInfluence * 0.48 + ripple;
  }

  void main() {
    vUv = uv;
    float disp = computeField(position);
    vDisplacement = disp;

    // 有限差分重构平滑曲面法线，使薄膜干涉高光贴合真实曲率
    float eps = 0.035;
    vec3 tangent1 = normalize(cross(normal, vec3(0.0, 1.0, 0.001)));
    vec3 tangent2 = normalize(cross(normal, tangent1));
    vec3 p0 = position + normal * disp;
    vec3 p1 = (position + tangent1 * eps) + normal * computeField(position + tangent1 * eps);
    vec3 p2 = (position + tangent2 * eps) + normal * computeField(position + tangent2 * eps);
    vec3 displacedNormal = normalize(cross(p1 - p0, p2 - p0));
    if (dot(displacedNormal, normal) < 0.0) {
      displacedNormal = -displacedNormal;
    }

    vNormal = normalize(normalMatrix * displacedNormal);
    vec4 worldPos = modelMatrix * vec4(p0, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,O1=`
  uniform float uTime;
  uniform float uIridescence;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform int uStageMode; // 1 = V1初版单色噪波, 2 = V2基础渐变无薄膜干涉, 3 = V3完整薄膜干涉虹彩与丝绒高光

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // 余弦光谱调色盘（Inigo Quilez thin-film spectral interference）
  vec3 spectralPalette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L1 = normalize(vec3(3.5, 4.2, 4.0));
    vec3 L2 = normalize(vec3(-4.0, -2.5, 2.5));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);

    // V1 初版状态：仅展示生硬的基础漫反射，用于真实复现迭代起点
    if (uStageMode == 1) {
      vec3 rawCol = vec3(0.32, 0.42, 0.58) * (0.25 + diff1 * 0.75);
      gl_FragColor = vec4(rawCol, 1.0);
      return;
    }

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    float band = clamp(vDisplacement * 1.15 + 0.5, 0.0, 1.0);
    vec3 baseGrad = mix(uColorA, uColorB, smoothstep(0.12, 0.88, band));

    // V2 中间态：有了双色渐变但缺乏薄膜干涉光谱与高光能量层次
    if (uStageMode == 2) {
      vec3 midCol = baseGrad * (0.3 + diff1 * 0.7) + uColorC * fresnel * 0.3;
      gl_FragColor = vec4(midCol, 1.0);
      return;
    }

    // V3 终态：完整薄膜干涉虹彩 + 双光源丝绸各向异性感高光 + 能量谷底次表面透光
    float filmPhase = fresnel * 1.4 + vDisplacement * 0.85 + uTime * 0.08;
    vec3 iridescence = spectralPalette(
      filmPhase,
      vec3(0.52, 0.50, 0.56),
      vec3(0.48, 0.46, 0.48),
      vec3(1.0, 1.0, 1.0),
      vec3(0.02, 0.33, 0.67)
    );

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 46.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

    vec3 color = baseGrad * (0.22 + diff1 * 0.68 + diff2 * 0.28);
    color = mix(color, iridescence * 1.15, clamp(fresnel * uIridescence, 0.0, 0.88));
    color += uColorC * (spec1 * 0.92 + spec2 * 0.35);
    color += uColorB * pow(clamp(-vDisplacement * 1.6, 0.0, 1.0), 2.0) * 0.45;
    color += iridescence * pow(fresnel, 4.0) * 0.55;

    gl_FragColor = vec4(color, 1.0);
  }
`;class B1{constructor(){cr(this,"ctx",null);cr(this,"masterGain",null);cr(this,"droneOscA",null);cr(this,"droneOscB",null);cr(this,"droneFilter",null);cr(this,"enabled",!1);cr(this,"lastNoteTime",0);cr(this,"scale",[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880])}toggle(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(this.ctx.destination),this.droneFilter=this.ctx.createBiquadFilter(),this.droneFilter.type="lowpass",this.droneFilter.frequency.value=340,this.droneFilter.Q.value=2.2;const t=this.ctx.createGain();t.gain.value=.22,this.droneOscA=this.ctx.createOscillator(),this.droneOscA.type="sine",this.droneOscA.frequency.value=146.83,this.droneOscB=this.ctx.createOscillator(),this.droneOscB.type="triangle",this.droneOscB.frequency.value=220.25,this.droneOscA.connect(this.droneFilter),this.droneOscB.connect(this.droneFilter),this.droneFilter.connect(t),t.connect(this.masterGain),this.droneOscA.start(),this.droneOscB.start()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.enabled=!this.enabled,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.enabled?.34:0,this.ctx.currentTime,.18),this.enabled}isEnabled(){return this.enabled}modulateMotion(e,t,i){if(!this.enabled||!this.ctx||!this.droneFilter||!this.masterGain)return;const s=this.ctx.currentTime,o=Math.min(1800,260+i*2400+(t+1)*180);if(this.droneFilter.frequency.setTargetAtTime(o,s,.08),i>.065&&s-this.lastNoteTime>.16){this.lastNoteTime=s;const c=Math.min(this.scale.length-1,Math.max(0,Math.floor((e+1)*.5*this.scale.length)));this.triggerHarmonicChime(this.scale[c],Math.min(.32,.1+i*.45))}}triggerChordPulse(e){if(!this.enabled||!this.ctx)return;const t=Math.abs(e)%5;this.triggerHarmonicChime(this.scale[t],.28),window.setTimeout(()=>this.triggerHarmonicChime(this.scale[t+2],.22),75),window.setTimeout(()=>this.triggerHarmonicChime(this.scale[t+4],.18),150)}triggerHarmonicChime(e,t){if(!this.ctx||!this.masterGain)return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),o=this.ctx.createOscillator(),c=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(e,i),o.type="triangle",o.frequency.setValueAtTime(e*2,i);const u=this.ctx.createGain();u.gain.value=.16,c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(t,i+.025),c.gain.exponentialRampToValueAtTime(8e-4,i+1.65),s.connect(c),o.connect(u),u.connect(c),c.connect(this.masterGain),s.start(i),o.start(i),s.stop(i+1.7),o.stop(i+1.7)}dispose(){var e,t,i;try{(e=this.droneOscA)==null||e.stop(),(t=this.droneOscB)==null||t.stop(),(i=this.ctx)==null||i.close()}catch{}this.ctx=null,this.enabled=!1}}const Mc={aurora:{label:"极光丝绸 (Aurora Silk)",bgHex:329748,colorA:"#0b1838",colorB:"#14b8a6",colorC:"#e0f2fe",ringHex:5242800},mercury:{label:"液态水银 (Liquid Mercury)",bgHex:461330,colorA:"#1e293b",colorB:"#cbd5e1",colorC:"#fde68a",ringHex:16045704},obsidian:{label:"黑曜石熔金 (Obsidian Gold)",bgHex:722450,colorA:"#1a0f26",colorB:"#f59e0b",colorC:"#fecdd3",ringHex:16096779},biolum:{label:"深海生物光 (Abyssal Biolum)",bgHex:264984,colorA:"#111c44",colorB:"#6366f1",colorC:"#5eead4",ringHex:8490232}},mh=({fullscreen:a=!1,initialStage:e="V3",hideHudForCapture:t=!1})=>{const i=St.useRef(null),s=St.useRef(null),o=St.useRef(null),[c,u]=St.useState(e),[h,f]=St.useState("aurora"),[m,g]=St.useState(.76),[v,b]=St.useState(.28),[S,E]=St.useState(1.05),[y,x]=St.useState(!1),[C,L]=St.useState(""),M=St.useRef({stageMode:c,themeKey:h,complexity:m,tension:v,iridescence:S});St.useEffect(()=>{M.current={stageMode:c,themeKey:h,complexity:m,tension:v,iridescence:S}},[c,h,m,v,S]);const z=()=>{o.current||(o.current=new B1);const N=o.current.toggle();x(N)},k=()=>{const N=s.current;if(!N)return;const B=document.createElement("canvas");B.width=1600,B.height=1e3;const P=B.getContext("2d");if(!P)return;P.fillStyle="#05070f",P.fillRect(0,0,B.width,B.height);const A=72,U=64,$=1456,Q=776;P.drawImage(N,A,U,$,Q),P.strokeStyle="rgba(216, 178, 88, 0.45)",P.lineWidth=2,P.strokeRect(A,U,$,Q),P.fillStyle="#f4f6fb",P.font="600 30px Georgia, serif",P.fillText("CHRONO LOOM — GENERATIVE THIN-FILM SHADER SCULPTURE",A,898),P.fillStyle="#4fffb0",P.font="500 17px Consolas, monospace";const te=`THEME: ${Mc[h].label}  |  COMPLEXITY: ${m.toFixed(2)}  |  TENSION: ${v.toFixed(2)}  |  IRIDESCENCE: ${S.toFixed(2)}`;P.fillText(te,A,936),P.fillStyle="#8e9bb8",P.textAlign="right",P.fillText("AETHER.LAB · VIBE CODING CREATIVE WEB EDITION",A+$,936);const ce=document.createElement("a");ce.download=`chrono-loom-edition-${h}.png`,ce.href=B.toDataURL("image/png"),ce.click(),L("已生成并下载 1600×1000 数字艺术展览签章海报 PNG"),window.setTimeout(()=>L(""),3200)};return St.useEffect(()=>{const N=i.current;if(!N)return;const B=N.clientWidth||960,P=N.clientHeight||600,A=new Tf,U=Mc[M.current.themeKey];A.background=new $e(U.bgHex);const $=new Pn(44,B/P,.1,100);$.position.set(0,0,6.2);const Q=new P0({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});Q.setSize(B,P),Q.setPixelRatio(Math.min(window.devicePixelRatio,2)),N.innerHTML="",N.appendChild(Q.domElement),s.current=Q.domElement;const te={uTime:{value:0},uComplexity:{value:M.current.complexity},uTension:{value:M.current.tension},uIridescence:{value:M.current.iridescence},uPointer:{value:new We(0,0)},uPulse:{value:0},uColorA:{value:new $e(U.colorA)},uColorB:{value:new $e(U.colorB)},uColorC:{value:new $e(U.colorC)},uStageMode:{value:M.current.stageMode==="V1"?1:M.current.stageMode==="V2"?2:3}},ce=new Gc(1.75,64),le=new bn({vertexShader:F1,fragmentShader:O1,uniforms:te}),oe=new ot(ce,le);A.add(oe);const G=new Cn,pe=new bi({color:U.ringHex,transparent:!0,opacity:.24,wireframe:!0}),ue=new ot(new Yi(2.65,.012,8,128),pe);ue.rotation.x=Math.PI*.36;const O=new ot(new Yi(3.05,.008,8,128),pe);O.rotation.y=Math.PI*.28,O.rotation.x=-Math.PI*.22,G.add(ue,O),A.add(G);const ae=650,Fe=new Float32Array(ae*3);for(let w=0;w<ae;w++){const Y=2.6+Math.random()*4.8,fe=Math.random()*Math.PI*2,_e=Math.acos(2*Math.random()-1);Fe[w*3]=Y*Math.sin(_e)*Math.cos(fe),Fe[w*3+1]=Y*Math.sin(_e)*Math.sin(fe),Fe[w*3+2]=Y*Math.cos(_e)}const J=document.createElement("canvas");J.width=32,J.height=32;const he=J.getContext("2d");if(he){const w=he.createRadialGradient(16,16,1,16,16,15);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(1,"rgba(165,243,252,0)"),he.fillStyle=w,he.fillRect(0,0,32,32)}const Me=new I0(J),ge=new Sn;ge.setAttribute("position",new yn(Fe,3));const Pe=new Vc({color:10875900,map:Me,size:.075,transparent:!0,opacity:.65,blending:Ta,depthWrite:!1}),Ue=new Cf(ge,Pe);A.add(Ue);const Ke=new We(0,0),Mt=new We(0,0);let mt=new We(0,0),At=0,q=0;const Jt=w=>{var Ve;const Y=Q.domElement.getBoundingClientRect(),fe=(w.clientX-Y.left)/Y.width*2-1,_e=-((w.clientY-Y.top)/Y.height)*2+1;Ke.set(fe,_e);const me=Ke.distanceTo(mt);mt.copy(Ke),(Ve=o.current)==null||Ve.modulateMotion(fe,_e,me)},tt=()=>{var w;At=1,q+=1,(w=o.current)==null||w.triggerChordPulse(q)};Q.domElement.addEventListener("pointermove",Jt),Q.domElement.addEventListener("pointerdown",tt);let ht="";const Je=new Uf;let Rt=0;const Ye=()=>{Rt=requestAnimationFrame(Ye);const w=Math.min(Je.getDelta(),.05),Y=Je.getElapsedTime(),fe=M.current;if(fe.themeKey!==ht){ht=fe.themeKey;const me=Mc[fe.themeKey];A.background=new $e(me.bgHex),te.uColorA.value.set(me.colorA),te.uColorB.value.set(me.colorB),te.uColorC.value.set(me.colorC),pe.color.setHex(me.ringHex)}Mt.lerp(Ke,w*5.5),At=Vo.lerp(At,0,w*2.8),te.uTime.value=Y,te.uComplexity.value=fe.complexity,te.uTension.value=fe.tension,te.uIridescence.value=fe.iridescence,te.uPointer.value.copy(Mt),te.uPulse.value=At,te.uStageMode.value=fe.stageMode==="V1"?1:fe.stageMode==="V2"?2:3;const _e=fe.stageMode==="V3";G.visible=_e,Ue.visible=fe.stageMode!=="V1",oe.rotation.y=Y*.16+Mt.x*.35,oe.rotation.x=Math.sin(Y*.22)*.18-Mt.y*.25,ue.rotation.z=Y*.14,O.rotation.x=-Math.PI*.22+Math.sin(Y*.3)*.15,O.rotation.z=-Y*.19,G.scale.setScalar(1+At*.06),Ue.rotation.y=-Y*.05,Q.render(A,$)};Ye();const I=()=>{if(!N)return;const w=N.clientWidth||960,Y=N.clientHeight||600;$.aspect=w/Y,$.updateProjectionMatrix(),Q.setSize(w,Y)};return window.addEventListener("resize",I),()=>{var w;cancelAnimationFrame(Rt),window.removeEventListener("resize",I),Q.domElement.removeEventListener("pointermove",Jt),Q.domElement.removeEventListener("pointerdown",tt),(w=o.current)==null||w.dispose(),o.current=null,ce.dispose(),le.dispose(),ge.dispose(),Pe.dispose(),Q.dispose()}},[]),R.jsxs("div",{className:"work-stage-wrapper",children:[R.jsx("div",{ref:i,className:`canvas-viewport ${a?"fullscreen-mode":""}`}),!t&&R.jsxs(R.Fragment,{children:[R.jsxs("div",{className:"hud-overlay-left",children:[R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"SHADER ITERATION 演进态"}),R.jsx("span",{style:{color:"var(--accent-cyan)"},children:c})]}),R.jsx("div",{className:"hud-btn-row",children:["V1","V2","V3"].map(N=>R.jsx("button",{type:"button",className:`hud-btn ${c===N?"gold-active":""}`,onClick:()=>u(N),children:N==="V1"?"V1 单色噪波":N==="V2"?"V2 法线重构":"V3 薄膜干涉虹彩"},N))})]}),R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"空间五声音律合成 · WEB AUDIO"}),R.jsx("span",{style:{color:y?"var(--accent-cyan)":"var(--text-muted)"},children:y?"LIVE":"MUTED"})]}),R.jsx("p",{style:{fontSize:"0.73rem",color:"var(--text-secondary)",marginBottom:"0.5rem"},children:"开启音律后，在流体表面划动鼠标实时编织 D 大调五声泛音，点击雕塑触发涟漪和弦："}),R.jsx("div",{className:"hud-btn-row",children:R.jsx("button",{type:"button",className:`hud-btn ${y?"active":"gold-active"}`,onClick:z,children:y?"🔊 空间音律运行中（点击静音）":"🔈 开启空间五声音律互动"})})]})]}),R.jsx("div",{className:"hud-overlay-right",children:R.jsxs("div",{className:"hud-card",children:[R.jsxs("div",{className:"hud-title",children:[R.jsx("span",{children:"光谱母题与流场调制"}),R.jsx("span",{children:"GLSL LAB"})]}),R.jsx("div",{className:"hud-btn-grid",children:Object.keys(Mc).map(N=>R.jsx("button",{type:"button",className:`hud-btn ${h===N?"active":""}`,onClick:()=>{u("V3"),f(N)},children:N==="aurora"?"极光丝绸":N==="mercury"?"液态水银":N==="obsidian"?"黑曜石熔金":"深海生物光"},N))}),R.jsxs("div",{className:"hud-slider-row",children:[R.jsxs("div",{className:"hud-slider-label",children:[R.jsx("span",{children:"流场拓扑频率 (Complexity)"}),R.jsx("span",{children:m.toFixed(2)})]}),R.jsx("input",{type:"range",min:.4,max:2.2,step:.05,value:m,onChange:N=>g(parseFloat(N.target.value)),className:"hud-slider"})]}),R.jsxs("div",{className:"hud-slider-row",children:[R.jsxs("div",{className:"hud-slider-label",children:[R.jsx("span",{children:"曲面位移张力 (Tension)"}),R.jsx("span",{children:v.toFixed(2)})]}),R.jsx("input",{type:"range",min:.14,max:.78,step:.02,value:v,onChange:N=>b(parseFloat(N.target.value)),className:"hud-slider"})]}),R.jsxs("div",{className:"hud-slider-row",children:[R.jsxs("div",{className:"hud-slider-label",children:[R.jsx("span",{children:"薄膜干涉虹彩 (Iridescence)"}),R.jsx("span",{children:S.toFixed(2)})]}),R.jsx("input",{type:"range",min:0,max:1.3,step:.05,value:S,onChange:N=>{u("V3"),E(parseFloat(N.target.value))},className:"hud-slider"})]})]})}),R.jsxs("div",{className:"hud-overlay-bottom",children:[R.jsxs("div",{className:"hud-card",style:{padding:"0.5rem 0.85rem"},children:[R.jsx("button",{type:"button",className:"hud-btn gold-active",onClick:k,children:"✦ 生成数字艺术展览签章海报 (PNG)"}),C&&R.jsx("span",{style:{marginLeft:"0.7rem",fontSize:"0.73rem",color:"var(--accent-cyan)"},children:C})]}),R.jsx("div",{className:"hud-card",style:{padding:"0.5rem 0.85rem",fontSize:"0.73rem",color:"var(--text-secondary)"},children:"划动指针牵引三维流场 · 点击激发泛音脉冲"})]})]})]})},z1=({iterations:a,workTitle:e})=>{const[t,i]=St.useState(50),[s,o]=St.useState(0),c=St.useRef(null),u=St.useRef(!1),h=a[s]||a[0],f=a[2]||a[a.length-1],m=g=>{const v=c.current;if(!v)return;const b=v.getBoundingClientRect(),S=(g-b.left)/b.width*100;i(Math.min(96,Math.max(4,S)))};return R.jsxs("div",{className:"glass-panel",style:{marginTop:"1.4rem"},children:[R.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"0.8rem",marginBottom:"1rem"},children:[R.jsxs("div",{children:[R.jsx("div",{className:"section-kicker",children:"AUTHENTIC VIBE CODING ITERATION EVIDENCE"}),R.jsxs("h3",{style:{fontSize:"1.22rem",fontWeight:600},children:[e," — 真实迭代同机位视觉演进对比 (",h.stage," → ",f.stage,")"]})]}),R.jsxs("div",{className:"hud-btn-row no-print",children:[R.jsx("button",{type:"button",className:`hud-btn ${s===0?"active":""}`,onClick:()=>o(0),children:"对比 V1 初版原型 vs V3 精修终版"}),R.jsx("button",{type:"button",className:`hud-btn ${s===1?"active":""}`,onClick:()=>o(1),children:"对比 V2 直出资产 vs V3 精修终版"})]})]}),R.jsxs("div",{ref:c,className:"compare-container",onPointerDown:g=>{u.current=!0,m(g.clientX)},onPointerMove:g=>{u.current&&m(g.clientX)},onPointerUp:()=>{u.current=!1},onPointerLeave:()=>{u.current=!1},style:{cursor:"ew-resize"},children:[R.jsx("img",{src:f.imageUrl,alt:f.label,className:"compare-img",draggable:!1}),R.jsx("img",{src:h.imageUrl,alt:h.label,className:"compare-img",draggable:!1,style:{clipPath:`inset(0 ${100-t}% 0 0)`}}),R.jsxs("div",{className:"badge",style:{position:"absolute",top:14,left:14,zIndex:12,background:"rgba(6, 10, 22, 0.86)"},children:["BEFORE · ",h.label,"（Rubrics: ",h.rubricScore,"分）"]}),R.jsxs("div",{className:"badge cyan",style:{position:"absolute",top:14,right:14,zIndex:12,background:"rgba(6, 10, 22, 0.86)"},children:["AFTER · ",f.label,"（Rubrics: ",f.rubricScore,"分）"]}),R.jsx("div",{className:"compare-divider",style:{left:`${t}%`},children:R.jsx("div",{className:"compare-handle",children:"⇄"})})]}),R.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:"1rem",marginTop:"1.25rem"},children:a.map(g=>R.jsxs("div",{className:"field-card",style:{borderColor:g.stage==="V3"?"rgba(79, 255, 176, 0.35)":"var(--border-subtle)"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[R.jsx("span",{className:"field-index",children:g.label}),R.jsxs("span",{className:`score-pill ${g.rubricScore>=75?"pass":"fail"}`,children:["Rubrics ",g.rubricScore,"/100"]})]}),R.jsx("p",{style:{fontSize:"0.84rem",color:"var(--text-primary)",fontWeight:500},children:g.summary}),R.jsxs("div",{style:{fontSize:"0.79rem",color:"var(--text-secondary)"},children:[R.jsx("strong",{style:{color:"var(--accent-gold-bright)"},children:"核心指令摘要："}),g.promptExcerpt]}),R.jsxs("div",{style:{fontSize:"0.79rem",color:"var(--text-secondary)"},children:[R.jsx("strong",{style:{color:"#fda4af"},children:"AI 产出表现诊断："}),g.aiOutputNotes]}),R.jsxs("div",{style:{fontSize:"0.79rem",color:"var(--text-secondary)"},children:[R.jsx("strong",{style:{color:"var(--accent-cyan)"},children:"数媒人工定向介入："}),g.humanFixNotes]})]},g.stage))})]})},H1={artDirector:`# .agents/skills/web3d-art-director/SKILL.md（核心节选）
## 1. 视觉风格锚点契约 (Style Anchor Contract)
- 3:1 冷暖戏剧光比：深空靛蓝 #070B19 (60%) / 古法鎏金黄铜 #D4AF37 (25%) / 琉璃青碧 #4FFFB0 (15%)
- 外部 .glb 资产归一化：Box3.setFromObject 自动居中缩放，底部 min.y = 0 贴地吸附，注入 MeshoptDecoder

## 2. 三层立体空间构图法则（严禁孤立单体白模）
- 前景微粒引导层 (1400+ GPU Particles) + 中景 Tripo 核心遗迹与交互机关 + 远景浮空碎岛与指数雾

## 3. PBR 物理材质阶梯与内置 TA 检视实验室
- 区分清漆金属 (clearcoat: 0.38)、光学透射琉璃 (transmission: 0.90, ior: 1.52) 与自定义 GLSL 水体焦散
- 强制暴露 Wireframe / Clay AO / Raw AI Base / Art-Directed PBR 四种实时检视通道`,rubricsEvaluator:`# .agents/skills/vibe-3d-rubrics-evaluator/SKILL.md（核心节选）
## 五维十五项量化评测标准（总分 100，>=75 通过，含一票否决红线）
1. 复杂场景空间构图与几何完整性 (20%) — 检查三层景别、包围盒贴合度与动态生命力（仅孤立单体直接判 Fail）
2. PBR 材质探索与光影艺术表现 (25%) — 检查 >=3 类物理材质区分度、主辅冷暖光比与 Bloom 过曝抑制
3. Prompt 连贯性与跨资产风格一致性 (20%) — 检查多轮对话指令遵循率与 Text-to-3D 跨模态融合统一性
4. 核心交互可玩性与电影镜头语言 (20%) — 检查“输入→实时反馈→状态蜕变”可玩闭环与相机极角阻尼
5. 实时渲染性能与工程健壮性 (15%) — 检查 0 Console/Shader Error、60fps 帧率稳定性与显存释放`},V1=({work:a,onOpenFullscreen:e})=>{const[t,i]=St.useState("artDirector"),[s,o]=St.useState(""),c=(u,h)=>{var f;(f=navigator.clipboard)==null||f.writeText(u),o(h),window.setTimeout(()=>o(""),2e3)};return R.jsxs("section",{id:"nine-fields-section",children:[R.jsxs("div",{className:"section-header",children:[R.jsxs("div",{children:[R.jsx("div",{className:"section-kicker",children:"RECRUITMENT RUBRIC ALIGNMENT · 9 MANDATORY FIELDS"}),R.jsxs("h2",{className:"section-title",children:["《",a.title,"》— 报名表 9 大必填字段全景拆解"]})]}),R.jsx("p",{className:"section-desc",children:"严格一一对应项目人员画像表中的「代表作品（3项）+ Vibe Coding 过程（6项）」，完整披露模型、Agent、自研 Skill、核心 Prompt 与数媒人工精修占比。"})]}),R.jsxs("div",{className:"nine-fields-grid",children:[R.jsxs("div",{className:"field-card",children:[R.jsx("span",{className:"field-index",children:"必填字段 01 · 代表作品 / 作品名称与简介"}),R.jsx("h3",{className:"field-name",children:a.title}),R.jsx("p",{className:"field-body",children:a.briefAndHighlights}),R.jsx("ul",{style:{paddingLeft:"1.1rem",fontSize:"0.82rem",color:"var(--text-secondary)"},children:a.highlightsList.map((u,h)=>R.jsx("li",{style:{marginBottom:"0.32rem"},children:u},h))})]}),R.jsxs("div",{className:"field-card",children:[R.jsx("span",{className:"field-index",children:"必填字段 02 & 03 · 作品/仓库链接与附件材料"}),R.jsx("h3",{className:"field-name",children:"在线独立体验入口、源码仓库与实机截图集"}),R.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.55rem",fontSize:"0.83rem"},children:[R.jsxs("div",{children:[R.jsx("strong",{style:{color:"var(--accent-cyan)"},children:"独立全屏在线体验链接："}),R.jsx("div",{style:{marginTop:"0.28rem"},children:R.jsxs("button",{type:"button",className:"hud-btn active",onClick:()=>e(a.id),children:["↗ 打开《",a.title,"》独立全屏试玩页 (",a.liveRouteHash,")"]})})]}),R.jsxs("div",{children:[R.jsx("strong",{style:{color:"var(--accent-gold-bright)"},children:"作品集公网主页 & GitHub 仓库："}),R.jsxs("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.76rem",color:"var(--text-secondary)",marginTop:"0.2rem"},children:[R.jsxs("div",{children:["Portfolio: ",va.onlinePortfolioUrl,a.liveRouteHash]}),R.jsxs("div",{children:["GitHub: ",va.githubRepoUrl," (",a.repoUrlPlaceholder,")"]})]})]}),R.jsxs("div",{children:[R.jsx("strong",{style:{color:"var(--text-primary)"},children:"配套附件材料清单："}),R.jsxs("p",{style:{color:"var(--text-secondary)",marginTop:"0.15rem"},children:["已内置 V1 / V2 / V3 三阶段同机位高清实机截图（位于 ",R.jsx("code",{children:"public/captures/"}),"）、完整对话与迭代归档（",R.jsx("code",{children:"vibe-logs/"}),"）及右上角一键打印导出的离线 PDF 作品集。"]})]})]})]}),R.jsxs("div",{className:"field-card",children:[R.jsx("span",{className:"field-index",children:"必填字段 04 & 05 · 使用的模型、工具 / Agent / 软件"}),R.jsx("h3",{className:"field-name",children:"跨模态模型栈与 Agent 协同工具链"}),R.jsxs("div",{style:{fontSize:"0.84rem",color:"var(--text-secondary)"},children:[R.jsx("strong",{style:{color:"var(--accent-cyan)"},children:"底层大模型与生成模型："}),R.jsx("p",{style:{marginTop:"0.2rem",marginBottom:"0.65rem"},children:a.modelsUsed}),R.jsx("strong",{style:{color:"var(--accent-gold-bright)"},children:"使用的 Agent / MCP / 软件栈："}),R.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.42rem",marginTop:"0.45rem"},children:a.toolsAndAgents.map(u=>R.jsx("span",{className:"badge",children:u},u))})]})]}),R.jsxs("div",{className:"field-card",children:[R.jsx("span",{className:"field-index",children:"必填字段 07 · Vibe Coding 交互方式"}),R.jsx("h3",{className:"field-name",children:"多轮指令驱动 + MCP 直连 + 视觉检视器闭环"}),R.jsx("p",{className:"field-body",children:a.interactionMethod}),R.jsxs("div",{style:{marginTop:"0.4rem",padding:"0.75rem 0.9rem",borderRadius:"10px",background:"rgba(79, 255, 176, 0.06)",border:"1px solid rgba(79, 255, 176, 0.2)",fontSize:"0.8rem",color:"var(--text-secondary)"},children:[R.jsx("strong",{style:{color:"var(--accent-cyan)"},children:"差异化工作流亮点："}),"并非盲目靠文字猜画面，而是在首轮即要求 AI 暴露 ",R.jsx("strong",{children:"TA 材质与光影检视器（Inspector）"}),"，通过观察白模光比与线框密度精准反哺下一轮物理参数 Prompt。"]})]})]}),R.jsxs("div",{className:"glass-panel",style:{marginTop:"1.2rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.8rem"},children:[R.jsxs("div",{children:[R.jsx("span",{className:"field-index",children:"必填字段 06 · VIBE CODING 产出流程与自研 SKILL 说明（核心考察项）"}),R.jsx("h3",{style:{fontSize:"1.18rem",fontWeight:600,marginTop:"0.2rem"},children:"端到端四步产出管线 & 自研双 Skill 架构源码"})]}),R.jsxs("div",{className:"hud-btn-row no-print",children:[R.jsx("button",{type:"button",className:`hud-btn ${t==="artDirector"?"active":""}`,onClick:()=>i("artDirector"),children:"检视 Skill 1: web3d-art-director"}),R.jsx("button",{type:"button",className:`hud-btn ${t==="rubricsEvaluator"?"active":""}`,onClick:()=>i("rubricsEvaluator"),children:"检视 Skill 2: vibe-3d-rubrics-evaluator"})]})]}),R.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"0.9rem",margin:"1rem 0 1.15rem"},children:a.skillWorkflowSteps.map(u=>R.jsxs("div",{style:{padding:"0.95rem 1rem",borderRadius:"12px",background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border-subtle)"},children:[R.jsx("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.73rem",color:"var(--accent-cyan)",marginBottom:"0.25rem"},children:u.actor}),R.jsx("div",{style:{fontWeight:600,fontSize:"0.9rem",marginBottom:"0.35rem"},children:u.step}),R.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)"},children:u.detail})]},u.step))}),R.jsx("div",{className:"code-block",children:H1[t]})]}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(420px, 1fr))",gap:"1.2rem",marginTop:"1.2rem"},children:[R.jsxs("div",{className:"glass-panel",children:[R.jsx("span",{className:"field-index",children:"必填字段 08 · 核心 PROMPT 与交互记录归档"}),R.jsxs("h3",{style:{fontSize:"1.12rem",fontWeight:600,margin:"0.25rem 0 0.85rem"},children:["多轮递进核心指令链（附 ",R.jsx("code",{children:"vibe-logs/"})," 完整归档）"]}),R.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.85rem"},children:a.corePrompts.map(u=>R.jsxs("div",{children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.32rem"},children:[R.jsx("span",{style:{fontSize:"0.8rem",fontWeight:600,color:"var(--accent-gold-bright)"},children:u.phase}),R.jsx("button",{type:"button",className:"hud-btn no-print",style:{padding:"0.18rem 0.52rem",fontSize:"0.7rem"},onClick:()=>c(u.prompt,u.phase),children:s===u.phase?"已复制 ✓":"复制 Prompt"})]}),R.jsx("div",{className:"code-block",style:{fontSize:"0.74rem"},children:u.prompt})]},u.phase))})]}),R.jsxs("div",{className:"glass-panel",children:[R.jsx("span",{className:"field-index",children:"必填字段 09 · 人工修改程度与数媒专业精修说明"}),R.jsx("h3",{style:{fontSize:"1.12rem",fontWeight:600,margin:"0.25rem 0 0.85rem"},children:"AI 生产力与数字媒体艺术导演介入配比"}),R.jsxs("div",{style:{marginBottom:"1.1rem"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:"0.78rem",marginBottom:"0.4rem"},children:[R.jsxs("span",{style:{color:"var(--accent-sky)"},children:["AI 生成代码与资产：",a.humanModificationRatio.aiPercent,"%"]}),R.jsxs("span",{style:{color:"var(--accent-gold-bright)"},children:["人工美术把控与精修：",a.humanModificationRatio.humanPercent,"%"]})]}),R.jsxs("div",{style:{display:"flex",height:"12px",borderRadius:"999px",overflow:"hidden",background:"rgba(255,255,255,0.06)"},children:[R.jsx("div",{style:{width:`${a.humanModificationRatio.aiPercent}%`,background:"linear-gradient(90deg, #38bdf8, #4fffb0)"}}),R.jsx("div",{style:{width:`${a.humanModificationRatio.humanPercent}%`,background:"linear-gradient(90deg, #d8b258, #f59e0b)"}})]})]}),R.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:a.humanModificationRatio.breakdown.map(u=>R.jsxs("div",{style:{padding:"0.82rem 0.95rem",borderRadius:"12px",background:"rgba(216, 178, 88, 0.06)",border:"1px solid rgba(216, 178, 88, 0.22)"},children:[R.jsx("div",{style:{fontSize:"0.84rem",fontWeight:600,color:"var(--accent-gold-bright)",marginBottom:"0.22rem"},children:u.category}),R.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)"},children:u.detail})]},u.category))})]})]})]})},G1=()=>{const a=mi.rubricsMatrix.reduce((i,s)=>i+s.v1Score,0),e=mi.rubricsMatrix.reduce((i,s)=>i+s.v3Score,0),t=mi.rubricsMatrix.reduce((i,s)=>i+s.maxScore,0);return R.jsxs("section",{id:"expert-rubrics-section",children:[R.jsxs("div",{className:"section-header",children:[R.jsxs("div",{children:[R.jsx("div",{className:"section-kicker",children:"UPGRADE TIER · EVALUATION EXPERT QUALIFICATION"}),R.jsx("h2",{className:"section-title",children:"评估专家升级专项：Prompt 一致性工程、5 维 Rubrics 量表与出题示范"})]}),R.jsx("p",{className:"section-desc",children:"完整覆盖招聘文档第 3 级升级条件（评估专家专项材料）：展示跨模型风格一致性控制方法论、可客观执行的 Rubrics 评测办法及真实岗位出题样卷。"})]}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(360px, 1fr))",gap:"1.15rem",marginBottom:"1.3rem"},children:[R.jsxs("div",{className:"field-card",style:{borderColor:"var(--border-accent)"},children:[R.jsx("span",{className:"field-index",children:"评估专家补充材料 01 · 幕后揭秘（作品思路与技术美术突破）"}),R.jsx("h3",{className:"field-name",children:"跨模态去烘焙光融合四步法"}),R.jsx("p",{className:"field-body",children:mi.behindTheScenes})]}),R.jsxs("div",{className:"field-card",style:{borderColor:"var(--border-cyan)"},children:[R.jsx("span",{className:"field-index",children:"评估专家补充材料 02 · Prompt 连贯性与一致性完整阐述"}),R.jsx("h3",{className:"field-name",children:"多轮 Vibe Coding 不漂移的三大工程支柱"}),R.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.55rem"},children:mi.promptCoherenceStrategy.map(i=>R.jsxs("div",{style:{fontSize:"0.81rem",color:"var(--text-secondary)"},children:[R.jsxs("strong",{style:{color:"var(--accent-cyan)"},children:[i.pillar,"："]}),i.desc]},i.pillar))})]})]}),R.jsxs("div",{className:"glass-panel",style:{marginBottom:"1.3rem"},children:[R.jsx("span",{className:"field-index",children:"评估专家补充材料 03 · 模型评审 / Badcase 拆解经验"}),R.jsx("h3",{style:{fontSize:"1.16rem",fontWeight:600,margin:"0.25rem 0 0.9rem"},children:"Text-to-3D 资产连贯性评测 & 大模型 WebGL/Three.js 高频缺陷拆解"}),R.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(380px, 1fr))",gap:"1.1rem"},children:mi.reviewAndDeconstructionExperience.map(i=>R.jsxs("div",{style:{padding:"1rem 1.15rem",borderRadius:"14px",background:"rgba(255, 255, 255, 0.025)",border:"1px solid var(--border-subtle)"},children:[R.jsx("div",{style:{fontWeight:600,fontSize:"0.94rem",color:"var(--accent-gold-bright)",marginBottom:"0.55rem"},children:i.title}),R.jsx("ul",{style:{paddingLeft:"1.1rem",fontSize:"0.81rem",color:"var(--text-secondary)",display:"flex",flexDirection:"column",gap:"0.45rem"},children:i.points.map((s,o)=>R.jsx("li",{children:s},o))})]},i.title))})]}),R.jsxs("div",{className:"glass-panel",style:{marginBottom:"1.3rem",overflowX:"auto"},children:[R.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.8rem",marginBottom:"1rem"},children:[R.jsxs("div",{children:[R.jsx("span",{className:"field-index",children:"RUBRICS EVALUATION FRAMEWORK · 成品与流程双轨评测表"}),R.jsx("h3",{style:{fontSize:"1.18rem",fontWeight:600,marginTop:"0.2rem"},children:"Web3D & Creative Coding 五维量化评分标准（附《琉璃幻境》V1 vs V3 实测对比）"})]}),R.jsxs("div",{style:{display:"flex",gap:"0.65rem",alignItems:"center"},children:[R.jsxs("span",{className:"score-pill fail",children:["V1 直出初评：",a,"/",t," (Fail · 未通过)"]}),R.jsxs("span",{className:"score-pill pass",children:["V3 终版复评：",e,"/",t," (Exemplary · 标杆通过)"]})]})]}),R.jsxs("table",{className:"rubrics-table",children:[R.jsx("thead",{children:R.jsxs("tr",{children:[R.jsx("th",{style:{width:"90px"},children:"编号/权重"}),R.jsx("th",{style:{width:"170px"},children:"评测维度与检查点"}),R.jsx("th",{children:"具体检查什么 (What to Check)"}),R.jsx("th",{children:"通过标准 (Pass Criteria) & 红线"}),R.jsx("th",{style:{width:"125px"},children:"V1 → V3 得分"}),R.jsx("th",{style:{width:"230px"},children:"实测归因记录"})]})}),R.jsx("tbody",{children:mi.rubricsMatrix.map(i=>R.jsxs("tr",{children:[R.jsxs("td",{style:{fontFamily:"var(--font-mono)",fontSize:"0.76rem"},children:[R.jsx("div",{style:{color:"var(--accent-cyan)",fontWeight:600},children:i.id}),R.jsxs("div",{style:{color:"var(--text-muted)"},children:[i.maxScore," pts"]})]}),R.jsxs("td",{children:[R.jsx("div",{style:{fontWeight:600,color:"var(--text-primary)"},children:i.checkpointName}),R.jsx("div",{style:{fontSize:"0.73rem",color:"var(--text-muted)",marginTop:"0.15rem"},children:i.dimension})]}),R.jsx("td",{style:{color:"var(--text-secondary)"},children:i.whatToCheck}),R.jsxs("td",{children:[R.jsxs("div",{style:{color:"var(--text-secondary)",marginBottom:"0.28rem"},children:[R.jsx("strong",{style:{color:"var(--accent-cyan)"},children:"通过："}),i.passCriteria]}),R.jsxs("div",{style:{fontSize:"0.76rem",color:"#fda4af"},children:[R.jsx("strong",{children:"红线否决："}),i.redlineFail]})]}),R.jsxs("td",{children:[R.jsx("span",{className:"score-pill fail",style:{marginRight:"0.3rem"},children:i.v1Score}),R.jsx("span",{style:{color:"var(--text-muted)"},children:"→"}),R.jsxs("span",{className:"score-pill pass",style:{marginLeft:"0.3rem"},children:[i.v3Score,"/",i.maxScore]})]}),R.jsx("td",{style:{fontSize:"0.78rem",color:"var(--text-secondary)"},children:i.auditNote})]},i.id))})]})]}),R.jsxs("div",{className:"glass-panel",style:{borderColor:"var(--border-accent)"},children:[R.jsx("span",{className:"field-index",children:"INTERNSHIP TASK PREVIEW · 入职核心任务 1 & 2 能力实证"}),R.jsx("h3",{style:{fontSize:"1.16rem",fontWeight:600,margin:"0.25rem 0 0.55rem"},children:mi.sampleBenchmarkTask.taskTitle}),R.jsx("p",{style:{fontSize:"0.85rem",color:"var(--text-secondary)",marginBottom:"0.9rem"},children:mi.sampleBenchmarkTask.scenarioDesc}),R.jsxs("div",{style:{marginBottom:"0.95rem"},children:[R.jsx("div",{style:{fontSize:"0.79rem",fontWeight:600,color:"var(--accent-gold-bright)",marginBottom:"0.35rem"},children:"标准评测题干 Prompt 设计："}),R.jsx("div",{className:"code-block",children:mi.sampleBenchmarkTask.standardPrompt})]}),R.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:"1rem"},children:[R.jsxs("div",{style:{padding:"0.9rem 1rem",borderRadius:"12px",background:"rgba(255,255,255,0.03)",border:"1px solid var(--border-subtle)"},children:[R.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"var(--accent-cyan)",marginBottom:"0.4rem"},children:"配套素材包规格清单 (Companion Asset Pack)："}),R.jsx("ul",{style:{paddingLeft:"1.1rem",fontSize:"0.8rem",color:"var(--text-secondary)"},children:mi.sampleBenchmarkTask.companionAssetPack.map((i,s)=>R.jsx("li",{style:{marginBottom:"0.28rem"},children:i},s))})]}),R.jsxs("div",{style:{padding:"0.9rem 1rem",borderRadius:"12px",background:"rgba(255,255,255,0.03)",border:"1px solid var(--border-subtle)"},children:[R.jsx("div",{style:{fontSize:"0.82rem",fontWeight:600,color:"var(--accent-gold-bright)",marginBottom:"0.4rem"},children:"核心通过门禁 (Pass/Fail Check Gates)："}),R.jsx("ul",{style:{paddingLeft:"1.1rem",fontSize:"0.8rem",color:"var(--text-secondary)"},children:mi.sampleBenchmarkTask.keyPassGates.map((i,s)=>R.jsx("li",{style:{marginBottom:"0.28rem"},children:i},s))})]})]})]})]})};function qv(a){return a.startsWith("#/work/lumina-sanctuary")?"work-lumina":a.startsWith("#/work/chrono-loom")?"work-loom":"hub"}const j1=()=>{const[a,e]=St.useState(()=>qv(window.location.hash)),[t,i]=St.useState("lumina-sanctuary"),[s,o]=St.useState(!1),u=new URLSearchParams(window.location.search).get("capture"),[h,f]=St.useState("");if(St.useEffect(()=>{if(!u)return;const v=window.setTimeout(async()=>{const b=document.querySelector("canvas");if(b)try{const S=b.toDataURL("image/png");(await fetch("/__dev_capture",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:`${u}.png`,dataUrl:S})})).ok&&f(`${u}.png`)}catch{}},1700);return()=>window.clearTimeout(v)},[u]),St.useEffect(()=>{const v=()=>{e(qv(window.location.hash)),window.scrollTo({top:0,behavior:"smooth"})};return window.addEventListener("hashchange",v),()=>window.removeEventListener("hashchange",v)},[]),u){if(u.startsWith("lumina-")){const v=u.endsWith("v1")?"V1":u.endsWith("v2")?"V2":"V3";return R.jsx("div",{"data-capture-saved":h,style:{width:"100vw",height:"100vh",overflow:"hidden"},children:R.jsx(ph,{fullscreen:!0,initialStage:v,initialSolved:v==="V3",hideHudForCapture:!0})})}if(u.startsWith("loom-")){const v=u.endsWith("v1")?"V1":u.endsWith("v2")?"V2":"V3";return R.jsx("div",{"data-capture-saved":h,style:{width:"100vw",height:"100vh",overflow:"hidden"},children:R.jsx(mh,{fullscreen:!0,initialStage:v,hideHudForCapture:!0})})}}const m=v=>{v==="hub"?window.location.hash="#/":v==="work-lumina"?window.location.hash="#/work/lumina-sanctuary":window.location.hash="#/work/chrono-loom"},g=Ad.find(v=>v.id===t)||Ad[0];return R.jsxs(R.Fragment,{children:[s&&R.jsx("div",{className:"watermark-layer"}),R.jsxs("header",{className:"top-nav",children:[R.jsxs("div",{className:"brand-mark",style:{cursor:"pointer"},onClick:()=>m("hub"),children:[R.jsx("span",{className:"brand-orb"}),R.jsx("span",{className:"brand-title",children:va.codename}),R.jsx("span",{className:"brand-sub",children:"3D & Creative Vibe Coding Portfolio"})]}),R.jsxs("nav",{className:"nav-links no-print",children:[R.jsx("button",{type:"button",className:`nav-pill ${a==="hub"?"active":""}`,onClick:()=>m("hub"),children:"作品集总览 & 9+3 复盘"}),R.jsx("button",{type:"button",className:`nav-pill ${a==="work-lumina"?"active":""}`,onClick:()=>m("work-lumina"),children:"全屏试玩 01 · 琉璃幻境 (3D+解谜)"}),R.jsx("button",{type:"button",className:`nav-pill ${a==="work-loom"?"active":""}`,onClick:()=>m("work-loom"),children:"全屏试玩 02 · 声波织物 (GLSL音画)"}),R.jsx("button",{type:"button",className:`nav-pill ${s?"gold-outline":""}`,onClick:()=>o(v=>!v),children:s?"防盗水印：已开启":"防盗水印：关"}),R.jsx("button",{type:"button",className:"nav-pill gold-outline",onClick:()=>window.print(),children:"⎙ 导出 PDF 作品集"})]})]}),a==="work-lumina"&&R.jsx("main",{style:{padding:"0.6rem 1rem 1rem"},children:R.jsx(ph,{fullscreen:!0})}),a==="work-loom"&&R.jsx("main",{style:{padding:"0.6rem 1rem 1rem"},children:R.jsx(mh,{fullscreen:!0})}),a==="hub"&&R.jsxs("main",{className:"page-container",children:[R.jsxs("section",{className:"hero-section",children:[R.jsxs("div",{className:"eyebrow-row",children:[R.jsx("span",{className:"badge cyan",children:"主申报方向：3D 复杂场景与材质光影探索"}),R.jsx("span",{className:"badge gold",children:"跨界能力信号：Creative Web 生成式视觉 × Game 可玩解谜 Demo"}),R.jsxs("span",{className:"badge",children:["目标定位：",va.targetTier]})]}),R.jsxs("h1",{className:"hero-headline",children:["以数字媒体艺术光影直觉驾驭 ",R.jsx("span",{className:"highlight",children:"3D Vibe Coding"}),"，",R.jsx("br",{}),"用自研 Skill 与量化 Rubrics 定义生成式三维品质标杆"]}),R.jsx("p",{className:"hero-lead",children:va.bioSummary}),R.jsxs("div",{className:"hero-metrics-grid",children:[R.jsxs("div",{className:"metric-card",children:[R.jsx("div",{className:"metric-value",children:"2 Custom Skills"}),R.jsxs("div",{className:"metric-label",children:["自研 ",R.jsx("code",{children:"web3d-art-director"})," 美术导演与 ",R.jsx("code",{children:"vibe-3d-rubrics-evaluator"})," 评测规范"]})]}),R.jsxs("div",{className:"metric-card",children:[R.jsx("div",{className:"metric-value",children:"Tripo 3D + GLSL"}),R.jsx("div",{className:"metric-label",children:"跨模态去烘焙光 PBR 资产融合、自定义水体焦散与薄膜干涉虹彩着色器"})]}),R.jsxs("div",{className:"metric-card",children:[R.jsx("div",{className:"metric-value",children:"V1 → V2 → V3"}),R.jsx("div",{className:"metric-label",children:"100% 真实三阶段引擎实时切换、同机位前后对比滑块与完整 Prompt 交互日志"})]}),R.jsxs("div",{className:"metric-card",children:[R.jsx("div",{className:"metric-value",children:"52 → 95 / 100"}),R.jsx("div",{className:"metric-label",children:"5 维量化 Rubrics 实测评分跃迁（附 78% AI 生成 + 22% 数媒人工精修拆解）"})]})]})]}),R.jsxs("section",{id:"interactive-showcase",children:[R.jsxs("div",{className:"section-header",style:{marginTop:"1rem"},children:[R.jsxs("div",{children:[R.jsx("div",{className:"section-kicker",children:"LIVE INTERACTIVE REPRESENTATIVE WORKS"}),R.jsx("h2",{className:"section-title",children:"双代表作实时交互展厅（点击下方标签切换作品）"})]}),R.jsx("div",{className:"hud-btn-row no-print",children:Ad.map(v=>R.jsx("button",{type:"button",className:`nav-pill ${t===v.id?"active":"gold-outline"}`,onClick:()=>i(v.id),children:v.id==="lumina-sanctuary"?"代表作 01 · 琉璃幻境 (3D主方向 + 可玩解谜)":"代表作 02 · 声波织物 (Creative Web 流体音画)"},v.id))})]}),R.jsxs("div",{className:"glass-panel",style:{marginBottom:"1rem",padding:"1.1rem 1.4rem",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"0.8rem"},children:[R.jsxs("div",{children:[R.jsx("div",{className:"field-index",children:g.indexLabel}),R.jsxs("div",{style:{fontSize:"1.24rem",fontWeight:600},children:[g.title," ",R.jsxs("span",{style:{fontSize:"0.88rem",fontWeight:400,color:"var(--text-muted)"},children:["(",g.enTitle,")"]})]})]}),R.jsxs("div",{style:{display:"flex",gap:"0.6rem",alignItems:"center"},children:[R.jsx("span",{className:"badge cyan",children:g.trackBadge}),R.jsx("button",{type:"button",className:"hud-btn gold-active no-print",onClick:()=>m(g.id==="lumina-sanctuary"?"work-lumina":"work-loom"),children:"↗ 独立全屏沉浸体验"})]})]}),t==="lumina-sanctuary"?R.jsx(ph,{},"hub-lumina"):R.jsx(mh,{},"hub-loom"),R.jsx(z1,{iterations:g.iterations,workTitle:g.title},`slider-${g.id}`)]}),R.jsx(V1,{work:g,onOpenFullscreen:v=>m(v==="lumina-sanctuary"?"work-lumina":"work-loom")}),R.jsx(G1,{}),R.jsxs("footer",{style:{marginTop:"3.5rem",paddingTop:"1.6rem",borderTop:"1px solid var(--border-subtle)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.8rem",fontSize:"0.8rem",color:"var(--text-muted)"},children:[R.jsxs("span",{children:[va.codename," · 数字媒体艺术 × 3D Creative Vibe Coding Portfolio"]}),R.jsx("span",{children:"Built with Google Antigravity Agent · Custom Skills · Tripo 3D MCP · Three.js & GLSL"})]})]})]})};Dx.createRoot(document.getElementById("root")).render(R.jsx(Tx.StrictMode,{children:R.jsx(j1,{})}));
