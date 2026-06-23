
var Y3=Object.defineProperty;
var X3=(e,t,n)=>t in e?Y3(e,t,{
enumerable:!0,configurable:!0,writable:!0,value:n
}
):e[t]=n;
var Ut=(e,t,n)=>(X3(e,typeof t!="symbol"?t+"":t,n),n);
function q3(e,t){
for(var n=0;
n<t.length;
n++){
const r=t[n];
if(typeof r!="string"&&!Array.isArray(r)){
for(const i in r)if(i!=="default"&&!(i in e)){
const o=Object.getOwnPropertyDescriptor(r,i);
o&&Object.defineProperty(e,i,o.get?o:{
enumerable:!0,get:()=>r[i]
}
)
}

}

}
return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{
value:"Module"
}
))
}
(function(){
const t=document.createElement("link").relList;
if(t&&t.supports&&t.supports("modulepreload"))return;
for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);
new MutationObserver(i=>{
for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)
}
).observe(document,{
childList:!0,subtree:!0
}
);
function n(i){
const o={

}
;
return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o
}
function r(i){
if(i.ep)return;
i.ep=!0;
const o=n(i);
fetch(i.href,o)
}

}
)();
function Go(e){
return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e
}
var uh={
exports:{

}

}
,Ja={

}
,dh={
exports:{

}

}
,q={

}
;
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ko=Symbol.for("react.element"),Q3=Symbol.for("react.portal"),J3=Symbol.for("react.fragment"),Z3=Symbol.for("react.strict_mode"),e4=Symbol.for("react.profiler"),t4=Symbol.for("react.provider"),n4=Symbol.for("react.context"),r4=Symbol.for("react.forward_ref"),i4=Symbol.for("react.suspense"),o4=Symbol.for("react.memo"),s4=Symbol.for("react.lazy"),Uf=Symbol.iterator;
function a4(e){
return e===null||typeof e!="object"?null:(e=Uf&&e[Uf]||e["@@iterator"],typeof e=="function"?e:null)
}
var fh={
isMounted:function(){
return!1
}
,enqueueForceUpdate:function(){

}
,enqueueReplaceState:function(){

}
,enqueueSetState:function(){

}

}
,ph=Object.assign,hh={

}
;
function Ci(e,t,n){
this.props=e,this.context=t,this.refs=hh,this.updater=n||fh
}
Ci.prototype.isReactComponent={

}
;
Ci.prototype.setState=function(e,t){
if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
this.updater.enqueueSetState(this,e,t,"setState")
}
;
Ci.prototype.forceUpdate=function(e){
this.updater.enqueueForceUpdate(this,e,"forceUpdate")
}
;
function mh(){

}
mh.prototype=Ci.prototype;
function fd(e,t,n){
this.props=e,this.context=t,this.refs=hh,this.updater=n||fh
}
var pd=fd.prototype=new mh;
pd.constructor=fd;
ph(pd,Ci.prototype);
pd.isPureReactComponent=!0;
var Wf=Array.isArray,gh=Object.prototype.hasOwnProperty,hd={
current:null
}
,vh={
key:!0,ref:!0,__self:!0,__source:!0
}
;
function yh(e,t,n){
var r,i={

}
,o=null,s=null;
if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(o=""+t.key),t)gh.call(t,r)&&!vh.hasOwnProperty(r)&&(i[r]=t[r]);
var a=arguments.length-2;
if(a===1)i.children=n;
else if(1<a){
for(var l=Array(a),c=0;
c<a;
c++)l[c]=arguments[c+2];
i.children=l
}
if(e&&e.defaultProps)for(r in a=e.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);
return{
$$typeof:Ko,type:e,key:o,ref:s,props:i,_owner:hd.current
}

}
function l4(e,t){
return{
$$typeof:Ko,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner
}

}
function md(e){
return typeof e=="object"&&e!==null&&e.$$typeof===Ko
}
function c4(e){
var t={
"=":"=0",":":"=2"
}
;
return"$"+e.replace(/[=:]/g,function(n){
return t[n]
}
)
}
var Gf=/\/+/g;
function Nl(e,t){
return typeof e=="object"&&e!==null&&e.key!=null?c4(""+e.key):t.toString(36)
}
function $s(e,t,n,r,i){
var o=typeof e;
(o==="undefined"||o==="boolean")&&(e=null);
var s=!1;
if(e===null)s=!0;
else switch(o){
case"string":case"number":s=!0;
break;
case"object":switch(e.$$typeof){
case Ko:case Q3:s=!0
}

}
if(s)return s=e,i=i(s),e=r===""?"."+Nl(s,0):r,Wf(i)?(n="",e!=null&&(n=e.replace(Gf,"$&/")+"/"),$s(i,t,n,"",function(c){
return c
}
)):i!=null&&(md(i)&&(i=l4(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(Gf,"$&/")+"/")+e)),t.push(i)),1;
if(s=0,r=r===""?".":r+":",Wf(e))for(var a=0;
a<e.length;
a++){
o=e[a];
var l=r+Nl(o,a);
s+=$s(o,t,n,l,i)
}
else if(l=a4(e),typeof l=="function")for(e=l.call(e),a=0;
!(o=e.next()).done;
)o=o.value,l=r+Nl(o,a++),s+=$s(o,t,n,l,i);
else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {
"+Object.keys(e).join(", ")+"
}
":t)+"). If you meant to render a collection of children, use an array instead.");
return s
}
function ps(e,t,n){
if(e==null)return e;
var r=[],i=0;
return $s(e,r,"","",function(o){
return t.call(n,o,i++)
}
),r
}
function u4(e){
if(e._status===-1){
var t=e._result;
t=t(),t.then(function(n){
(e._status===0||e._status===-1)&&(e._status=1,e._result=n)
}
,function(n){
(e._status===0||e._status===-1)&&(e._status=2,e._result=n)
}
),e._status===-1&&(e._status=0,e._result=t)
}
if(e._status===1)return e._result.default;
throw e._result
}
var je={
current:null
}
,Hs={
transition:null
}
,d4={
ReactCurrentDispatcher:je,ReactCurrentBatchConfig:Hs,ReactCurrentOwner:hd
}
;
q.Children={
map:ps,forEach:function(e,t,n){
ps(e,function(){
t.apply(this,arguments)
}
,n)
}
,count:function(e){
var t=0;
return ps(e,function(){
t++
}
),t
}
,toArray:function(e){
return ps(e,function(t){
return t
}
)||[]
}
,only:function(e){
if(!md(e))throw Error("React.Children.only expected to receive a single React element child.");
return e
}

}
;
q.Component=Ci;
q.Fragment=J3;
q.Profiler=e4;
q.PureComponent=fd;
q.StrictMode=Z3;
q.Suspense=i4;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=d4;
q.cloneElement=function(e,t,n){
if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");
var r=ph({

}
,e.props),i=e.key,o=e.ref,s=e._owner;
if(t!=null){
if(t.ref!==void 0&&(o=t.ref,s=hd.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;
for(l in t)gh.call(t,l)&&!vh.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&a!==void 0?a[l]:t[l])
}
var l=arguments.length-2;
if(l===1)r.children=n;
else if(1<l){
a=Array(l);
for(var c=0;
c<l;
c++)a[c]=arguments[c+2];
r.children=a
}
return{
$$typeof:Ko,type:e.type,key:i,ref:o,props:r,_owner:s
}

}
;
q.createContext=function(e){
return e={
$$typeof:n4,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null
}
,e.Provider={
$$typeof:t4,_context:e
}
,e.Consumer=e
}
;
q.createElement=yh;
q.createFactory=function(e){
var t=yh.bind(null,e);
return t.type=e,t
}
;
q.createRef=function(){
return{
current:null
}

}
;
q.forwardRef=function(e){
return{
$$typeof:r4,render:e
}

}
;
q.isValidElement=md;
q.lazy=function(e){
return{
$$typeof:s4,_payload:{
_status:-1,_result:e
}
,_init:u4
}

}
;
q.memo=function(e,t){
return{
$$typeof:o4,type:e,compare:t===void 0?null:t
}

}
;
q.startTransition=function(e){
var t=Hs.transition;
Hs.transition={

}
;
try{
e()
}
finally{
Hs.transition=t
}

}
;
q.unstable_act=function(){
throw Error("act(...) is not supported in production builds of React.")
}
;
q.useCallback=function(e,t){
return je.current.useCallback(e,t)
}
;
q.useContext=function(e){
return je.current.useContext(e)
}
;
q.useDebugValue=function(){

}
;
q.useDeferredValue=function(e){
return je.current.useDeferredValue(e)
}
;
q.useEffect=function(e,t){
return je.current.useEffect(e,t)
}
;
q.useId=function(){
return je.current.useId()
}
;
q.useImperativeHandle=function(e,t,n){
return je.current.useImperativeHandle(e,t,n)
}
;
q.useInsertionEffect=function(e,t){
return je.current.useInsertionEffect(e,t)
}
;
q.useLayoutEffect=function(e,t){
return je.current.useLayoutEffect(e,t)
}
;
q.useMemo=function(e,t){
return je.current.useMemo(e,t)
}
;
q.useReducer=function(e,t,n){
return je.current.useReducer(e,t,n)
}
;
q.useRef=function(e){
return je.current.useRef(e)
}
;
q.useState=function(e){
return je.current.useState(e)
}
;
q.useSyncExternalStore=function(e,t,n){
return je.current.useSyncExternalStore(e,t,n)
}
;
q.useTransition=function(){
return je.current.useTransition()
}
;
q.version="18.2.0";
dh.exports=q;
var x=dh.exports;
const N=Go(x),f4=q3({
__proto__:null,default:N
}
,[x]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p4=x,h4=Symbol.for("react.element"),m4=Symbol.for("react.fragment"),g4=Object.prototype.hasOwnProperty,v4=p4.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,y4={
key:!0,ref:!0,__self:!0,__source:!0
}
;
function wh(e,t,n){
var r,i={

}
,o=null,s=null;
n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(s=t.ref);
for(r in t)g4.call(t,r)&&!y4.hasOwnProperty(r)&&(i[r]=t[r]);
if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);
return{
$$typeof:h4,type:e,key:o,ref:s,props:i,_owner:v4.current
}

}
Ja.Fragment=m4;
Ja.jsx=wh;
Ja.jsxs=wh;
uh.exports=Ja;
var E=uh.exports,Bc={

}
,xh={
exports:{

}

}
,et={

}
,Sh={
exports:{

}

}
,Th={

}
;
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){
function t(_,z){
var F=_.length;
_.push(z);
e:for(;
0<F;
){
var $=F-1>>>1,K=_[$];
if(0<i(K,z))_[$]=z,_[F]=K,F=$;
else break e
}

}
function n(_){
return _.length===0?null:_[0]
}
function r(_){
if(_.length===0)return null;
var z=_[0],F=_.pop();
if(F!==z){
_[0]=F;
e:for(var $=0,K=_.length,Ve=K>>>1;
$<Ve;
){
var Oe=2*($+1)-1,rt=_[Oe],we=Oe+1,it=_[we];
if(0>i(rt,F))we<K&&0>i(it,rt)?(_[$]=it,_[we]=F,$=we):(_[$]=rt,_[Oe]=F,$=Oe);
else if(we<K&&0>i(it,F))_[$]=it,_[we]=F,$=we;
else break e
}

}
return z
}
function i(_,z){
var F=_.sortIndex-z.sortIndex;
return F!==0?F:_.id-z.id
}
if(typeof performance=="object"&&typeof performance.now=="function"){
var o=performance;
e.unstable_now=function(){
return o.now()
}

}
else{
var s=Date,a=s.now();
e.unstable_now=function(){
return s.now()-a
}

}
var l=[],c=[],u=1,d=null,h=3,p=!1,v=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;
typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);
function m(_){
for(var z=n(c);
z!==null;
){
if(z.callback===null)r(c);
else if(z.startTime<=_)r(c),z.sortIndex=z.expirationTime,t(l,z);
else break;
z=n(c)
}

}
function w(_){
if(y=!1,m(_),!v)if(n(l)!==null)v=!0,U(T);
else{
var z=n(c);
z!==null&&B(w,z.startTime-_)
}

}
function T(_,z){
v=!1,y&&(y=!1,g(b),b=-1),p=!0;
var F=h;
try{
for(m(z),d=n(l);
d!==null&&(!(d.expirationTime>z)||_&&!L());
){
var $=d.callback;
if(typeof $=="function"){
d.callback=null,h=d.priorityLevel;
var K=$(d.expirationTime<=z);
z=e.unstable_now(),typeof K=="function"?d.callback=K:d===n(l)&&r(l),m(z)
}
else r(l);
d=n(l)
}
if(d!==null)var Ve=!0;
else{
var Oe=n(c);
Oe!==null&&B(w,Oe.startTime-z),Ve=!1
}
return Ve
}
finally{
d=null,h=F,p=!1
}

}
var k=!1,C=null,b=-1,P=5,R=-1;
function L(){
return!(e.unstable_now()-R<P)
}
function M(){
if(C!==null){
var _=e.unstable_now();
R=_;
var z=!0;
try{
z=C(!0,_)
}
finally{
z?O():(k=!1,C=null)
}

}
else k=!1
}
var O;
if(typeof f=="function")O=function(){
f(M)
}
;
else if(typeof MessageChannel<"u"){
var A=new MessageChannel,j=A.port2;
A.port1.onmessage=M,O=function(){
j.postMessage(null)
}

}
else O=function(){
S(M,0)
}
;
function U(_){
C=_,k||(k=!0,O())
}
function B(_,z){
b=S(function(){
_(e.unstable_now())
}
,z)
}
e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(_){
_.callback=null
}
,e.unstable_continueExecution=function(){
v||p||(v=!0,U(T))
}
,e.unstable_forceFrameRate=function(_){
0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<_?Math.floor(1e3/_):5
}
,e.unstable_getCurrentPriorityLevel=function(){
return h
}
,e.unstable_getFirstCallbackNode=function(){
return n(l)
}
,e.unstable_next=function(_){
switch(h){
case 1:case 2:case 3:var z=3;
break;
default:z=h
}
var F=h;
h=z;
try{
return _()
}
finally{
h=F
}

}
,e.unstable_pauseExecution=function(){

}
,e.unstable_requestPaint=function(){

}
,e.unstable_runWithPriority=function(_,z){
switch(_){
case 1:case 2:case 3:case 4:case 5:break;
default:_=3
}
var F=h;
h=_;
try{
return z()
}
finally{
h=F
}

}
,e.unstable_scheduleCallback=function(_,z,F){
var $=e.unstable_now();
switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?$+F:$):F=$,_){
case 1:var K=-1;
break;
case 2:K=250;
break;
case 5:K=1073741823;
break;
case 4:K=1e4;
break;
default:K=5e3
}
return K=F+K,_={
id:u++,callback:z,priorityLevel:_,startTime:F,expirationTime:K,sortIndex:-1
}
,F>$?(_.sortIndex=F,t(c,_),n(l)===null&&_===n(c)&&(y?(g(b),b=-1):y=!0,B(w,F-$))):(_.sortIndex=K,t(l,_),v||p||(v=!0,U(T))),_
}
,e.unstable_shouldYield=L,e.unstable_wrapCallback=function(_){
var z=h;
return function(){
var F=h;
h=z;
try{
return _.apply(this,arguments)
}
finally{
h=F
}

}

}

}
)(Th);
Sh.exports=Th;
var w4=Sh.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eh=x,Je=w4;
function I(e){
for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;
n<arguments.length;
n++)t+="&args[]="+encodeURIComponent(arguments[n]);
return"Minified React error #"+e+";
 visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Ch=new Set,Co={

}
;
function Cr(e,t){
pi(e,t),pi(e+"Capture",t)
}
function pi(e,t){
for(Co[e]=t,e=0;
e<t.length;
e++)Ch.add(t[e])
}
var nn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$c=Object.prototype.hasOwnProperty,x4=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kf={

}
,Yf={

}
;
function S4(e){
return $c.call(Yf,e)?!0:$c.call(Kf,e)?!1:x4.test(e)?Yf[e]=!0:(Kf[e]=!0,!1)
}
function T4(e,t,n,r){
if(n!==null&&n.type===0)return!1;
switch(typeof t){
case"function":case"symbol":return!0;
case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");
default:return!1
}

}
function E4(e,t,n,r){
if(t===null||typeof t>"u"||T4(e,t,n,r))return!0;
if(r)return!1;
if(n!==null)switch(n.type){
case 3:return!t;
case 4:return t===!1;
case 5:return isNaN(t);
case 6:return isNaN(t)||1>t
}
return!1
}
function De(e,t,n,r,i,o,s){
this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s
}
var Ce={

}
;
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){
Ce[e]=new De(e,0,!1,e,null,!1,!1)
}
);
[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){
var t=e[0];
Ce[t]=new De(t,1,!1,e[1],null,!1,!1)
}
);
["contentEditable","draggable","spellCheck","value"].forEach(function(e){
Ce[e]=new De(e,2,!1,e.toLowerCase(),null,!1,!1)
}
);
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){
Ce[e]=new De(e,2,!1,e,null,!1,!1)
}
);
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){
Ce[e]=new De(e,3,!1,e.toLowerCase(),null,!1,!1)
}
);
["checked","multiple","muted","selected"].forEach(function(e){
Ce[e]=new De(e,3,!0,e,null,!1,!1)
}
);
["capture","download"].forEach(function(e){
Ce[e]=new De(e,4,!1,e,null,!1,!1)
}
);
["cols","rows","size","span"].forEach(function(e){
Ce[e]=new De(e,6,!1,e,null,!1,!1)
}
);
["rowSpan","start"].forEach(function(e){
Ce[e]=new De(e,5,!1,e.toLowerCase(),null,!1,!1)
}
);
var gd=/[\-:]([a-z])/g;
function vd(e){
return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){
var t=e.replace(gd,vd);
Ce[t]=new De(t,1,!1,e,null,!1,!1)
}
);
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){
var t=e.replace(gd,vd);
Ce[t]=new De(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
}
);
["xml:base","xml:lang","xml:space"].forEach(function(e){
var t=e.replace(gd,vd);
Ce[t]=new De(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
}
);
["tabIndex","crossOrigin"].forEach(function(e){
Ce[e]=new De(e,1,!1,e.toLowerCase(),null,!1,!1)
}
);
Ce.xlinkHref=new De("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src","href","action","formAction"].forEach(function(e){
Ce[e]=new De(e,1,!1,e.toLowerCase(),null,!0,!0)
}
);
function yd(e,t,n,r){
var i=Ce.hasOwnProperty(t)?Ce[t]:null;
(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(E4(t,n,i,r)&&(n=null),r||i===null?S4(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))
}
var ln=Eh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hs=Symbol.for("react.element"),Br=Symbol.for("react.portal"),$r=Symbol.for("react.fragment"),wd=Symbol.for("react.strict_mode"),Hc=Symbol.for("react.profiler"),bh=Symbol.for("react.provider"),Ph=Symbol.for("react.context"),xd=Symbol.for("react.forward_ref"),Uc=Symbol.for("react.suspense"),Wc=Symbol.for("react.suspense_list"),Sd=Symbol.for("react.memo"),yn=Symbol.for("react.lazy"),kh=Symbol.for("react.offscreen"),Xf=Symbol.iterator;
function Di(e){
return e===null||typeof e!="object"?null:(e=Xf&&e[Xf]||e["@@iterator"],typeof e=="function"?e:null)
}
var ce=Object.assign,jl;
function Ji(e){
if(jl===void 0)try{
throw Error()
}
catch(n){
var t=n.stack.trim().match(/\n( *(at )?)/);
jl=t&&t[1]||""
}
return`
`+jl+e
}
var Dl=!1;
function Vl(e,t){
if(!e||Dl)return"";
Dl=!0;
var n=Error.prepareStackTrace;
Error.prepareStackTrace=void 0;
try{
if(t)if(t=function(){
throw Error()
}
,Object.defineProperty(t.prototype,"props",{
set:function(){
throw Error()
}

}
),typeof Reflect=="object"&&Reflect.construct){
try{
Reflect.construct(t,[])
}
catch(c){
var r=c
}
Reflect.construct(e,[],t)
}
else{
try{
t.call()
}
catch(c){
r=c
}
e.call(t.prototype)
}
else{
try{
throw Error()
}
catch(c){
r=c
}
e()
}

}
catch(c){
if(c&&r&&typeof c.stack=="string"){
for(var i=c.stack.split(`
`),o=r.stack.split(`
`),s=i.length-1,a=o.length-1;
1<=s&&0<=a&&i[s]!==o[a];
)a--;
for(;
1<=s&&0<=a;
s--,a--)if(i[s]!==o[a]){
if(s!==1||a!==1)do if(s--,a--,0>a||i[s]!==o[a]){
var l=`
`+i[s].replace(" at new "," at ");
return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l
}
while(1<=s&&0<=a);
break
}

}

}
finally{
Dl=!1,Error.prepareStackTrace=n
}
return(e=e?e.displayName||e.name:"")?Ji(e):""
}
function C4(e){
switch(e.tag){
case 5:return Ji(e.type);
case 16:return Ji("Lazy");
case 13:return Ji("Suspense");
case 19:return Ji("SuspenseList");
case 0:case 2:case 15:return e=Vl(e.type,!1),e;
case 11:return e=Vl(e.type.render,!1),e;
case 1:return e=Vl(e.type,!0),e;
default:return""
}

}
function Gc(e){
if(e==null)return null;
if(typeof e=="function")return e.displayName||e.name||null;
if(typeof e=="string")return e;
switch(e){
case $r:return"Fragment";
case Br:return"Portal";
case Hc:return"Profiler";
case wd:return"StrictMode";
case Uc:return"Suspense";
case Wc:return"SuspenseList"
}
if(typeof e=="object")switch(e.$$typeof){
case Ph:return(e.displayName||"Context")+".Consumer";
case bh:return(e._context.displayName||"Context")+".Provider";
case xd:var t=e.render;
return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;
case Sd:return t=e.displayName||null,t!==null?t:Gc(e.type)||"Memo";
case yn:t=e._payload,e=e._init;
try{
return Gc(e(t))
}
catch{

}

}
return null
}
function b4(e){
var t=e.type;
switch(e.tag){
case 24:return"Cache";
case 9:return(t.displayName||"Context")+".Consumer";
case 10:return(t._context.displayName||"Context")+".Provider";
case 18:return"DehydratedFragment";
case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");
case 7:return"Fragment";
case 5:return t;
case 4:return"Portal";
case 3:return"Root";
case 6:return"Text";
case 16:return Gc(t);
case 8:return t===wd?"StrictMode":"Mode";
case 22:return"Offscreen";
case 12:return"Profiler";
case 21:return"Scope";
case 13:return"Suspense";
case 19:return"SuspenseList";
case 25:return"TracingMarker";
case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;
if(typeof t=="string")return t
}
return null
}
function Fn(e){
switch(typeof e){
case"boolean":case"number":case"string":case"undefined":return e;
case"object":return e;
default:return""
}

}
function Lh(e){
var t=e.type;
return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")
}
function P4(e){
var t=Lh(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];
if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){
var i=n.get,o=n.set;
return Object.defineProperty(e,t,{
configurable:!0,get:function(){
return i.call(this)
}
,set:function(s){
r=""+s,o.call(this,s)
}

}
),Object.defineProperty(e,t,{
enumerable:n.enumerable
}
),{
getValue:function(){
return r
}
,setValue:function(s){
r=""+s
}
,stopTracking:function(){
e._valueTracker=null,delete e[t]
}

}

}

}
function ms(e){
e._valueTracker||(e._valueTracker=P4(e))
}
function Ah(e){
if(!e)return!1;
var t=e._valueTracker;
if(!t)return!0;
var n=t.getValue(),r="";
return e&&(r=Lh(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1
}
function ua(e){
if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;
try{
return e.activeElement||e.body
}
catch{
return e.body
}

}
function Kc(e,t){
var n=t.checked;
return ce({

}
,t,{
defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked
}
)
}
function qf(e,t){
var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;
n=Fn(t.value!=null?t.value:n),e._wrapperState={
initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null
}

}
function Mh(e,t){
t=t.checked,t!=null&&yd(e,"checked",t,!1)
}
function Yc(e,t){
Mh(e,t);
var n=Fn(t.value),r=t.type;
if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);
else if(r==="submit"||r==="reset"){
e.removeAttribute("value");
return
}
t.hasOwnProperty("value")?Xc(e,t.type,n):t.hasOwnProperty("defaultValue")&&Xc(e,t.type,Fn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)
}
function Qf(e,t,n){
if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){
var r=t.type;
if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;
t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t
}
n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)
}
function Xc(e,t,n){
(t!=="number"||ua(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))
}
var Zi=Array.isArray;
function ri(e,t,n,r){
if(e=e.options,t){
t={

}
;
for(var i=0;
i<n.length;
i++)t["$"+n[i]]=!0;
for(n=0;
n<e.length;
n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)
}
else{
for(n=""+Fn(n),t=null,i=0;
i<e.length;
i++){
if(e[i].value===n){
e[i].selected=!0,r&&(e[i].defaultSelected=!0);
return
}
t!==null||e[i].disabled||(t=e[i])
}
t!==null&&(t.selected=!0)
}

}
function qc(e,t){
if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));
return ce({

}
,t,{
value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue
}
)
}
function Jf(e,t){
var n=t.value;
if(n==null){
if(n=t.children,t=t.defaultValue,n!=null){
if(t!=null)throw Error(I(92));
if(Zi(n)){
if(1<n.length)throw Error(I(93));
n=n[0]
}
t=n
}
t==null&&(t=""),n=t
}
e._wrapperState={
initialValue:Fn(n)
}

}
function Oh(e,t){
var n=Fn(t.value),r=Fn(t.defaultValue);
n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)
}
function Zf(e){
var t=e.textContent;
t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)
}
function Rh(e){
switch(e){
case"svg":return"http://www.w3.org/2000/svg";
case"math":return"http://www.w3.org/1998/Math/MathML";
default:return"http://www.w3.org/1999/xhtml"
}

}
function Qc(e,t){
return e==null||e==="http://www.w3.org/1999/xhtml"?Rh(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e
}
var gs,_h=function(e){
return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){
MSApp.execUnsafeLocalFunction(function(){
return e(t,n,r,i)
}
)
}
:e
}
(function(e,t){
if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;
else{
for(gs=gs||document.createElement("div"),gs.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=gs.firstChild;
e.firstChild;
)e.removeChild(e.firstChild);
for(;
t.firstChild;
)e.appendChild(t.firstChild)
}

}
);
function bo(e,t){
if(t){
var n=e.firstChild;
if(n&&n===e.lastChild&&n.nodeType===3){
n.nodeValue=t;
return
}

}
e.textContent=t
}
var oo={
animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0
}
,k4=["Webkit","ms","Moz","O"];
Object.keys(oo).forEach(function(e){
k4.forEach(function(t){
t=t+e.charAt(0).toUpperCase()+e.substring(1),oo[t]=oo[e]
}
)
}
);
function zh(e,t,n){
return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||oo.hasOwnProperty(e)&&oo[e]?(""+t).trim():t+"px"
}
function Ih(e,t){
e=e.style;
for(var n in t)if(t.hasOwnProperty(n)){
var r=n.indexOf("--")===0,i=zh(n,t[n],r);
n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i
}

}
var L4=ce({
menuitem:!0
}
,{
area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0
}
);
function Jc(e,t){
if(t){
if(L4[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));
if(t.dangerouslySetInnerHTML!=null){
if(t.children!=null)throw Error(I(60));
if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))
}
if(t.style!=null&&typeof t.style!="object")throw Error(I(62))
}

}
function Zc(e,t){
if(e.indexOf("-")===-1)return typeof t.is=="string";
switch(e){
case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;
default:return!0
}

}
var eu=null;
function Td(e){
return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e
}
var tu=null,ii=null,oi=null;
function e1(e){
if(e=qo(e)){
if(typeof tu!="function")throw Error(I(280));
var t=e.stateNode;
t&&(t=rl(t),tu(e.stateNode,e.type,t))
}

}
function Nh(e){
ii?oi?oi.push(e):oi=[e]:ii=e
}
function jh(){
if(ii){
var e=ii,t=oi;
if(oi=ii=null,e1(e),t)for(e=0;
e<t.length;
e++)e1(t[e])
}

}
function Dh(e,t){
return e(t)
}
function Vh(){

}
var Fl=!1;
function Fh(e,t,n){
if(Fl)return e(t,n);
Fl=!0;
try{
return Dh(e,t,n)
}
finally{
Fl=!1,(ii!==null||oi!==null)&&(Vh(),jh())
}

}
function Po(e,t){
var n=e.stateNode;
if(n===null)return null;
var r=rl(n);
if(r===null)return null;
n=r[t];
e:switch(t){
case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;
break e;
default:e=!1
}
if(e)return null;
if(n&&typeof n!="function")throw Error(I(231,t,typeof n));
return n
}
var nu=!1;
if(nn)try{
var Vi={

}
;
Object.defineProperty(Vi,"passive",{
get:function(){
nu=!0
}

}
),window.addEventListener("test",Vi,Vi),window.removeEventListener("test",Vi,Vi)
}
catch{
nu=!1
}
function A4(e,t,n,r,i,o,s,a,l){
var c=Array.prototype.slice.call(arguments,3);
try{
t.apply(n,c)
}
catch(u){
this.onError(u)
}

}
var so=!1,da=null,fa=!1,ru=null,M4={
onError:function(e){
so=!0,da=e
}

}
;
function O4(e,t,n,r,i,o,s,a,l){
so=!1,da=null,A4.apply(M4,arguments)
}
function R4(e,t,n,r,i,o,s,a,l){
if(O4.apply(this,arguments),so){
if(so){
var c=da;
so=!1,da=null
}
else throw Error(I(198));
fa||(fa=!0,ru=c)
}

}
function br(e){
var t=e,n=e;
if(e.alternate)for(;
t.return;
)t=t.return;
else{
e=t;
do t=e,t.flags&4098&&(n=t.return),e=t.return;
while(e)
}
return t.tag===3?n:null
}
function Bh(e){
if(e.tag===13){
var t=e.memoizedState;
if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated
}
return null
}
function t1(e){
if(br(e)!==e)throw Error(I(188))
}
function _4(e){
var t=e.alternate;
if(!t){
if(t=br(e),t===null)throw Error(I(188));
return t!==e?null:e
}
for(var n=e,r=t;
;
){
var i=n.return;
if(i===null)break;
var o=i.alternate;
if(o===null){
if(r=i.return,r!==null){
n=r;
continue
}
break
}
if(i.child===o.child){
for(o=i.child;
o;
){
if(o===n)return t1(i),e;
if(o===r)return t1(i),t;
o=o.sibling
}
throw Error(I(188))
}
if(n.return!==r.return)n=i,r=o;
else{
for(var s=!1,a=i.child;
a;
){
if(a===n){
s=!0,n=i,r=o;
break
}
if(a===r){
s=!0,r=i,n=o;
break
}
a=a.sibling
}
if(!s){
for(a=o.child;
a;
){
if(a===n){
s=!0,n=o,r=i;
break
}
if(a===r){
s=!0,r=o,n=i;
break
}
a=a.sibling
}
if(!s)throw Error(I(189))
}

}
if(n.alternate!==r)throw Error(I(190))
}
if(n.tag!==3)throw Error(I(188));
return n.stateNode.current===n?e:t
}
function $h(e){
return e=_4(e),e!==null?Hh(e):null
}
function Hh(e){
if(e.tag===5||e.tag===6)return e;
for(e=e.child;
e!==null;
){
var t=Hh(e);
if(t!==null)return t;
e=e.sibling
}
return null
}
var Uh=Je.unstable_scheduleCallback,n1=Je.unstable_cancelCallback,z4=Je.unstable_shouldYield,I4=Je.unstable_requestPaint,pe=Je.unstable_now,N4=Je.unstable_getCurrentPriorityLevel,Ed=Je.unstable_ImmediatePriority,Wh=Je.unstable_UserBlockingPriority,pa=Je.unstable_NormalPriority,j4=Je.unstable_LowPriority,Gh=Je.unstable_IdlePriority,Za=null,zt=null;
function D4(e){
if(zt&&typeof zt.onCommitFiberRoot=="function")try{
zt.onCommitFiberRoot(Za,e,void 0,(e.current.flags&128)===128)
}
catch{

}

}
var Et=Math.clz32?Math.clz32:B4,V4=Math.log,F4=Math.LN2;
function B4(e){
return e>>>=0,e===0?32:31-(V4(e)/F4|0)|0
}
var vs=64,ys=4194304;
function eo(e){
switch(e&-e){
case 1:return 1;
case 2:return 2;
case 4:return 4;
case 8:return 8;
case 16:return 16;
case 32:return 32;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;
case 134217728:return 134217728;
case 268435456:return 268435456;
case 536870912:return 536870912;
case 1073741824:return 1073741824;
default:return e
}

}
function ha(e,t){
var n=e.pendingLanes;
if(n===0)return 0;
var r=0,i=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;
if(s!==0){
var a=s&~i;
a!==0?r=eo(a):(o&=s,o!==0&&(r=eo(o)))
}
else s=n&~i,s!==0?r=eo(s):o!==0&&(r=eo(o));
if(r===0)return 0;
if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;
if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;
0<t;
)n=31-Et(t),i=1<<n,r|=e[n],t&=~i;
return r
}
function $4(e,t){
switch(e){
case 1:case 2:case 4:return t+250;
case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;
case 134217728:case 268435456:case 536870912:case 1073741824:return-1;
default:return-1
}

}
function H4(e,t){
for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;
0<o;
){
var s=31-Et(o),a=1<<s,l=i[s];
l===-1?(!(a&n)||a&r)&&(i[s]=$4(a,t)):l<=t&&(e.expiredLanes|=a),o&=~a
}

}
function iu(e){
return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0
}
function Kh(){
var e=vs;
return vs<<=1,!(vs&4194240)&&(vs=64),e
}
function Bl(e){
for(var t=[],n=0;
31>n;
n++)t.push(e);
return t
}
function Yo(e,t,n){
e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Et(t),e[t]=n
}
function U4(e,t){
var n=e.pendingLanes&~t;
e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;
var r=e.eventTimes;
for(e=e.expirationTimes;
0<n;
){
var i=31-Et(n),o=1<<i;
t[i]=0,r[i]=-1,e[i]=-1,n&=~o
}

}
function Cd(e,t){
var n=e.entangledLanes|=t;
for(e=e.entanglements;
n;
){
var r=31-Et(n),i=1<<r;
i&t|e[r]&t&&(e[r]|=t),n&=~i
}

}
var Z=0;
function Yh(e){
return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1
}
var Xh,bd,qh,Qh,Jh,ou=!1,ws=[],Ln=null,An=null,Mn=null,ko=new Map,Lo=new Map,Sn=[],W4="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function r1(e,t){
switch(e){
case"focusin":case"focusout":Ln=null;
break;
case"dragenter":case"dragleave":An=null;
break;
case"mouseover":case"mouseout":Mn=null;
break;
case"pointerover":case"pointerout":ko.delete(t.pointerId);
break;
case"gotpointercapture":case"lostpointercapture":Lo.delete(t.pointerId)
}

}
function Fi(e,t,n,r,i,o){
return e===null||e.nativeEvent!==o?(e={
blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]
}
,t!==null&&(t=qo(t),t!==null&&bd(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)
}
function G4(e,t,n,r,i){
switch(t){
case"focusin":return Ln=Fi(Ln,e,t,n,r,i),!0;
case"dragenter":return An=Fi(An,e,t,n,r,i),!0;
case"mouseover":return Mn=Fi(Mn,e,t,n,r,i),!0;
case"pointerover":var o=i.pointerId;
return ko.set(o,Fi(ko.get(o)||null,e,t,n,r,i)),!0;
case"gotpointercapture":return o=i.pointerId,Lo.set(o,Fi(Lo.get(o)||null,e,t,n,r,i)),!0
}
return!1
}
function Zh(e){
var t=ar(e.target);
if(t!==null){
var n=br(t);
if(n!==null){
if(t=n.tag,t===13){
if(t=Bh(n),t!==null){
e.blockedOn=t,Jh(e.priority,function(){
qh(n)
}
);
return
}

}
else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){
e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;
return
}

}

}
e.blockedOn=null
}
function Us(e){
if(e.blockedOn!==null)return!1;
for(var t=e.targetContainers;
0<t.length;
){
var n=su(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);
if(n===null){
n=e.nativeEvent;
var r=new n.constructor(n.type,n);
eu=r,n.target.dispatchEvent(r),eu=null
}
else return t=qo(n),t!==null&&bd(t),e.blockedOn=n,!1;
t.shift()
}
return!0
}
function i1(e,t,n){
Us(e)&&n.delete(t)
}
function K4(){
ou=!1,Ln!==null&&Us(Ln)&&(Ln=null),An!==null&&Us(An)&&(An=null),Mn!==null&&Us(Mn)&&(Mn=null),ko.forEach(i1),Lo.forEach(i1)
}
function Bi(e,t){
e.blockedOn===t&&(e.blockedOn=null,ou||(ou=!0,Je.unstable_scheduleCallback(Je.unstable_NormalPriority,K4)))
}
function Ao(e){
function t(i){
return Bi(i,e)
}
if(0<ws.length){
Bi(ws[0],e);
for(var n=1;
n<ws.length;
n++){
var r=ws[n];
r.blockedOn===e&&(r.blockedOn=null)
}

}
for(Ln!==null&&Bi(Ln,e),An!==null&&Bi(An,e),Mn!==null&&Bi(Mn,e),ko.forEach(t),Lo.forEach(t),n=0;
n<Sn.length;
n++)r=Sn[n],r.blockedOn===e&&(r.blockedOn=null);
for(;
0<Sn.length&&(n=Sn[0],n.blockedOn===null);
)Zh(n),n.blockedOn===null&&Sn.shift()
}
var si=ln.ReactCurrentBatchConfig,ma=!0;
function Y4(e,t,n,r){
var i=Z,o=si.transition;
si.transition=null;
try{
Z=1,Pd(e,t,n,r)
}
finally{
Z=i,si.transition=o
}

}
function X4(e,t,n,r){
var i=Z,o=si.transition;
si.transition=null;
try{
Z=4,Pd(e,t,n,r)
}
finally{
Z=i,si.transition=o
}

}
function Pd(e,t,n,r){
if(ma){
var i=su(e,t,n,r);
if(i===null)Ql(e,t,r,ga,n),r1(e,r);
else if(G4(i,e,t,n,r))r.stopPropagation();
else if(r1(e,r),t&4&&-1<W4.indexOf(e)){
for(;
i!==null;
){
var o=qo(i);
if(o!==null&&Xh(o),o=su(e,t,n,r),o===null&&Ql(e,t,r,ga,n),o===i)break;
i=o
}
i!==null&&r.stopPropagation()
}
else Ql(e,t,r,null,n)
}

}
var ga=null;
function su(e,t,n,r){
if(ga=null,e=Td(r),e=ar(e),e!==null)if(t=br(e),t===null)e=null;
else if(n=t.tag,n===13){
if(e=Bh(t),e!==null)return e;
e=null
}
else if(n===3){
if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;
e=null
}
else t!==e&&(e=null);
return ga=e,null
}
function em(e){
switch(e){
case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;
case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;
case"message":switch(N4()){
case Ed:return 1;
case Wh:return 4;
case pa:case j4:return 16;
case Gh:return 536870912;
default:return 16
}
default:return 16
}

}
var En=null,kd=null,Ws=null;
function tm(){
if(Ws)return Ws;
var e,t=kd,n=t.length,r,i="value"in En?En.value:En.textContent,o=i.length;
for(e=0;
e<n&&t[e]===i[e];
e++);
var s=n-e;
for(r=1;
r<=s&&t[n-r]===i[o-r];
r++);
return Ws=i.slice(e,1<r?1-r:void 0)
}
function Gs(e){
var t=e.keyCode;
return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0
}
function xs(){
return!0
}
function o1(){
return!1
}
function tt(e){
function t(n,r,i,o,s){
this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;
for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(o):o[a]);
return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xs:o1,this.isPropagationStopped=o1,this
}
return ce(t.prototype,{
preventDefault:function(){
this.defaultPrevented=!0;
var n=this.nativeEvent;
n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xs)
}
,stopPropagation:function(){
var n=this.nativeEvent;
n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xs)
}
,persist:function(){

}
,isPersistent:xs
}
),t
}
var bi={
eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){
return e.timeStamp||Date.now()
}
,defaultPrevented:0,isTrusted:0
}
,Ld=tt(bi),Xo=ce({

}
,bi,{
view:0,detail:0
}
),q4=tt(Xo),$l,Hl,$i,el=ce({

}
,Xo,{
screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ad,button:0,buttons:0,relatedTarget:function(e){
return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget
}
,movementX:function(e){
return"movementX"in e?e.movementX:(e!==$i&&($i&&e.type==="mousemove"?($l=e.screenX-$i.screenX,Hl=e.screenY-$i.screenY):Hl=$l=0,$i=e),$l)
}
,movementY:function(e){
return"movementY"in e?e.movementY:Hl
}

}
),s1=tt(el),Q4=ce({

}
,el,{
dataTransfer:0
}
),J4=tt(Q4),Z4=ce({

}
,Xo,{
relatedTarget:0
}
),Ul=tt(Z4),e5=ce({

}
,bi,{
animationName:0,elapsedTime:0,pseudoElement:0
}
),t5=tt(e5),n5=ce({

}
,bi,{
clipboardData:function(e){
return"clipboardData"in e?e.clipboardData:window.clipboardData
}

}
),r5=tt(n5),i5=ce({

}
,bi,{
data:0
}
),a1=tt(i5),o5={
Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"
}
,s5={
8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"
}
,a5={
Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"
}
;
function l5(e){
var t=this.nativeEvent;
return t.getModifierState?t.getModifierState(e):(e=a5[e])?!!t[e]:!1
}
function Ad(){
return l5
}
var c5=ce({

}
,Xo,{
key:function(e){
if(e.key){
var t=o5[e.key]||e.key;
if(t!=="Unidentified")return t
}
return e.type==="keypress"?(e=Gs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?s5[e.keyCode]||"Unidentified":""
}
,code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ad,charCode:function(e){
return e.type==="keypress"?Gs(e):0
}
,keyCode:function(e){
return e.type==="keydown"||e.type==="keyup"?e.keyCode:0
}
,which:function(e){
return e.type==="keypress"?Gs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0
}

}
),u5=tt(c5),d5=ce({

}
,el,{
pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0
}
),l1=tt(d5),f5=ce({

}
,Xo,{
touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ad
}
),p5=tt(f5),h5=ce({

}
,bi,{
propertyName:0,elapsedTime:0,pseudoElement:0
}
),m5=tt(h5),g5=ce({

}
,el,{
deltaX:function(e){
return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0
}
,deltaY:function(e){
return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0
}
,deltaZ:0,deltaMode:0
}
),v5=tt(g5),y5=[9,13,27,32],Md=nn&&"CompositionEvent"in window,ao=null;
nn&&"documentMode"in document&&(ao=document.documentMode);
var w5=nn&&"TextEvent"in window&&!ao,nm=nn&&(!Md||ao&&8<ao&&11>=ao),c1=String.fromCharCode(32),u1=!1;
function rm(e,t){
switch(e){
case"keyup":return y5.indexOf(t.keyCode)!==-1;
case"keydown":return t.keyCode!==229;
case"keypress":case"mousedown":case"focusout":return!0;
default:return!1
}

}
function im(e){
return e=e.detail,typeof e=="object"&&"data"in e?e.data:null
}
var Hr=!1;
function x5(e,t){
switch(e){
case"compositionend":return im(t);
case"keypress":return t.which!==32?null:(u1=!0,c1);
case"textInput":return e=t.data,e===c1&&u1?null:e;
default:return null
}

}
function S5(e,t){
if(Hr)return e==="compositionend"||!Md&&rm(e,t)?(e=tm(),Ws=kd=En=null,Hr=!1,e):null;
switch(e){
case"paste":return null;
case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){
if(t.char&&1<t.char.length)return t.char;
if(t.which)return String.fromCharCode(t.which)
}
return null;
case"compositionend":return nm&&t.locale!=="ko"?null:t.data;
default:return null
}

}
var T5={
color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0
}
;
function d1(e){
var t=e&&e.nodeName&&e.nodeName.toLowerCase();
return t==="input"?!!T5[e.type]:t==="textarea"
}
function om(e,t,n,r){
Nh(r),t=va(t,"onChange"),0<t.length&&(n=new Ld("onChange","change",null,n,r),e.push({
event:n,listeners:t
}
))
}
var lo=null,Mo=null;
function E5(e){
gm(e,0)
}
function tl(e){
var t=Gr(e);
if(Ah(t))return e
}
function C5(e,t){
if(e==="change")return t
}
var sm=!1;
if(nn){
var Wl;
if(nn){
var Gl="oninput"in document;
if(!Gl){
var f1=document.createElement("div");
f1.setAttribute("oninput","return;
"),Gl=typeof f1.oninput=="function"
}
Wl=Gl
}
else Wl=!1;
sm=Wl&&(!document.documentMode||9<document.documentMode)
}
function p1(){
lo&&(lo.detachEvent("onpropertychange",am),Mo=lo=null)
}
function am(e){
if(e.propertyName==="value"&&tl(Mo)){
var t=[];
om(t,Mo,e,Td(e)),Fh(E5,t)
}

}
function b5(e,t,n){
e==="focusin"?(p1(),lo=t,Mo=n,lo.attachEvent("onpropertychange",am)):e==="focusout"&&p1()
}
function P5(e){
if(e==="selectionchange"||e==="keyup"||e==="keydown")return tl(Mo)
}
function k5(e,t){
if(e==="click")return tl(t)
}
function L5(e,t){
if(e==="input"||e==="change")return tl(t)
}
function A5(e,t){
return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t
}
var bt=typeof Object.is=="function"?Object.is:A5;
function Oo(e,t){
if(bt(e,t))return!0;
if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;
var n=Object.keys(e),r=Object.keys(t);
if(n.length!==r.length)return!1;
for(r=0;
r<n.length;
r++){
var i=n[r];
if(!$c.call(t,i)||!bt(e[i],t[i]))return!1
}
return!0
}
function h1(e){
for(;
e&&e.firstChild;
)e=e.firstChild;
return e
}
function m1(e,t){
var n=h1(e);
e=0;
for(var r;
n;
){
if(n.nodeType===3){
if(r=e+n.textContent.length,e<=t&&r>=t)return{
node:n,offset:t-e
}
;
e=r
}
e:{
for(;
n;
){
if(n.nextSibling){
n=n.nextSibling;
break e
}
n=n.parentNode
}
n=void 0
}
n=h1(n)
}

}
function lm(e,t){
return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?lm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1
}
function cm(){
for(var e=window,t=ua();
t instanceof e.HTMLIFrameElement;
){
try{
var n=typeof t.contentWindow.location.href=="string"
}
catch{
n=!1
}
if(n)e=t.contentWindow;
else break;
t=ua(e.document)
}
return t
}
function Od(e){
var t=e&&e.nodeName&&e.nodeName.toLowerCase();
return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")
}
function M5(e){
var t=cm(),n=e.focusedElem,r=e.selectionRange;
if(t!==n&&n&&n.ownerDocument&&lm(n.ownerDocument.documentElement,n)){
if(r!==null&&Od(n)){
if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);
else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){
e=e.getSelection();
var i=n.textContent.length,o=Math.min(r.start,i);
r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=m1(n,o);
var s=m1(n,r);
i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))
}

}
for(t=[],e=n;
e=e.parentNode;
)e.nodeType===1&&t.push({
element:e,left:e.scrollLeft,top:e.scrollTop
}
);
for(typeof n.focus=="function"&&n.focus(),n=0;
n<t.length;
n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top
}

}
var O5=nn&&"documentMode"in document&&11>=document.documentMode,Ur=null,au=null,co=null,lu=!1;
function g1(e,t,n){
var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;
lu||Ur==null||Ur!==ua(r)||(r=Ur,"selectionStart"in r&&Od(r)?r={
start:r.selectionStart,end:r.selectionEnd
}
:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={
anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset
}
),co&&Oo(co,r)||(co=r,r=va(au,"onSelect"),0<r.length&&(t=new Ld("onSelect","select",null,t,n),e.push({
event:t,listeners:r
}
),t.target=Ur)))
}
function Ss(e,t){
var n={

}
;
return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n
}
var Wr={
animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionend:Ss("Transition","TransitionEnd")
}
,Kl={

}
,um={

}
;
nn&&(um=document.createElement("div").style,"AnimationEvent"in window||(delete Wr.animationend.animation,delete Wr.animationiteration.animation,delete Wr.animationstart.animation),"TransitionEvent"in window||delete Wr.transitionend.transition);
function nl(e){
if(Kl[e])return Kl[e];
if(!Wr[e])return e;
var t=Wr[e],n;
for(n in t)if(t.hasOwnProperty(n)&&n in um)return Kl[e]=t[n];
return e
}
var dm=nl("animationend"),fm=nl("animationiteration"),pm=nl("animationstart"),hm=nl("transitionend"),mm=new Map,v1="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Gn(e,t){
mm.set(e,t),Cr(t,[e])
}
for(var Yl=0;
Yl<v1.length;
Yl++){
var Xl=v1[Yl],R5=Xl.toLowerCase(),_5=Xl[0].toUpperCase()+Xl.slice(1);
Gn(R5,"on"+_5)
}
Gn(dm,"onAnimationEnd");
Gn(fm,"onAnimationIteration");
Gn(pm,"onAnimationStart");
Gn("dblclick","onDoubleClick");
Gn("focusin","onFocus");
Gn("focusout","onBlur");
Gn(hm,"onTransitionEnd");
pi("onMouseEnter",["mouseout","mouseover"]);
pi("onMouseLeave",["mouseout","mouseover"]);
pi("onPointerEnter",["pointerout","pointerover"]);
pi("onPointerLeave",["pointerout","pointerover"]);
Cr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));
Cr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Cr("onBeforeInput",["compositionend","keypress","textInput","paste"]);
Cr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));
Cr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
Cr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var to="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),z5=new Set("cancel close invalid load scroll toggle".split(" ").concat(to));
function y1(e,t,n){
var r=e.type||"unknown-event";
e.currentTarget=n,R4(r,t,void 0,e),e.currentTarget=null
}
function gm(e,t){
t=(t&4)!==0;
for(var n=0;
n<e.length;
n++){
var r=e[n],i=r.event;
r=r.listeners;
e:{
var o=void 0;
if(t)for(var s=r.length-1;
0<=s;
s--){
var a=r[s],l=a.instance,c=a.currentTarget;
if(a=a.listener,l!==o&&i.isPropagationStopped())break e;
y1(i,a,c),o=l
}
else for(s=0;
s<r.length;
s++){
if(a=r[s],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&i.isPropagationStopped())break e;
y1(i,a,c),o=l
}

}

}
if(fa)throw e=ru,fa=!1,ru=null,e
}
function ne(e,t){
var n=t[pu];
n===void 0&&(n=t[pu]=new Set);
var r=e+"__bubble";
n.has(r)||(vm(t,e,2,!1),n.add(r))
}
function ql(e,t,n){
var r=0;
t&&(r|=4),vm(n,e,r,t)
}
var Ts="_reactListening"+Math.random().toString(36).slice(2);
function Ro(e){
if(!e[Ts]){
e[Ts]=!0,Ch.forEach(function(n){
n!=="selectionchange"&&(z5.has(n)||ql(n,!1,e),ql(n,!0,e))
}
);
var t=e.nodeType===9?e:e.ownerDocument;
t===null||t[Ts]||(t[Ts]=!0,ql("selectionchange",!1,t))
}

}
function vm(e,t,n,r){
switch(em(t)){
case 1:var i=Y4;
break;
case 4:i=X4;
break;
default:i=Pd
}
n=i.bind(null,t,n,e),i=void 0,!nu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{
capture:!0,passive:i
}
):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{
passive:i
}
):e.addEventListener(t,n,!1)
}
function Ql(e,t,n,r,i){
var o=r;
if(!(t&1)&&!(t&2)&&r!==null)e:for(;
;
){
if(r===null)return;
var s=r.tag;
if(s===3||s===4){
var a=r.stateNode.containerInfo;
if(a===i||a.nodeType===8&&a.parentNode===i)break;
if(s===4)for(s=r.return;
s!==null;
){
var l=s.tag;
if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;
s=s.return
}
for(;
a!==null;
){
if(s=ar(a),s===null)return;
if(l=s.tag,l===5||l===6){
r=o=s;
continue e
}
a=a.parentNode
}

}
r=r.return
}
Fh(function(){
var c=o,u=Td(n),d=[];
e:{
var h=mm.get(e);
if(h!==void 0){
var p=Ld,v=e;
switch(e){
case"keypress":if(Gs(n)===0)break e;
case"keydown":case"keyup":p=u5;
break;
case"focusin":v="focus",p=Ul;
break;
case"focusout":v="blur",p=Ul;
break;
case"beforeblur":case"afterblur":p=Ul;
break;
case"click":if(n.button===2)break e;
case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=s1;
break;
case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=J4;
break;
case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=p5;
break;
case dm:case fm:case pm:p=t5;
break;
case hm:p=m5;
break;
case"scroll":p=q4;
break;
case"wheel":p=v5;
break;
case"copy":case"cut":case"paste":p=r5;
break;
case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=l1
}
var y=(t&4)!==0,S=!y&&e==="scroll",g=y?h!==null?h+"Capture":null:h;
y=[];
for(var f=c,m;
f!==null;
){
m=f;
var w=m.stateNode;
if(m.tag===5&&w!==null&&(m=w,g!==null&&(w=Po(f,g),w!=null&&y.push(_o(f,w,m)))),S)break;
f=f.return
}
0<y.length&&(h=new p(h,v,null,n,u),d.push({
event:h,listeners:y
}
))
}

}
if(!(t&7)){
e:{
if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==eu&&(v=n.relatedTarget||n.fromElement)&&(ar(v)||v[rn]))break e;
if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?ar(v):null,v!==null&&(S=br(v),v!==S||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){
if(y=s1,w="onMouseLeave",g="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(y=l1,w="onPointerLeave",g="onPointerEnter",f="pointer"),S=p==null?h:Gr(p),m=v==null?h:Gr(v),h=new y(w,f+"leave",p,n,u),h.target=S,h.relatedTarget=m,w=null,ar(u)===c&&(y=new y(g,f+"enter",v,n,u),y.target=m,y.relatedTarget=S,w=y),S=w,p&&v)t:{
for(y=p,g=v,f=0,m=y;
m;
m=Ir(m))f++;
for(m=0,w=g;
w;
w=Ir(w))m++;
for(;
0<f-m;
)y=Ir(y),f--;
for(;
0<m-f;
)g=Ir(g),m--;
for(;
f--;
){
if(y===g||g!==null&&y===g.alternate)break t;
y=Ir(y),g=Ir(g)
}
y=null
}
else y=null;
p!==null&&w1(d,h,p,y,!1),v!==null&&S!==null&&w1(d,S,v,y,!0)
}

}
e:{
if(h=c?Gr(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var T=C5;
else if(d1(h))if(sm)T=L5;
else{
T=P5;
var k=b5
}
else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=k5);
if(T&&(T=T(e,c))){
om(d,T,n,u);
break e
}
k&&k(e,h,c),e==="focusout"&&(k=h._wrapperState)&&k.controlled&&h.type==="number"&&Xc(h,"number",h.value)
}
switch(k=c?Gr(c):window,e){
case"focusin":(d1(k)||k.contentEditable==="true")&&(Ur=k,au=c,co=null);
break;
case"focusout":co=au=Ur=null;
break;
case"mousedown":lu=!0;
break;
case"contextmenu":case"mouseup":case"dragend":lu=!1,g1(d,n,u);
break;
case"selectionchange":if(O5)break;
case"keydown":case"keyup":g1(d,n,u)
}
var C;
if(Md)e:{
switch(e){
case"compositionstart":var b="onCompositionStart";
break e;
case"compositionend":b="onCompositionEnd";
break e;
case"compositionupdate":b="onCompositionUpdate";
break e
}
b=void 0
}
else Hr?rm(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");
b&&(nm&&n.locale!=="ko"&&(Hr||b!=="onCompositionStart"?b==="onCompositionEnd"&&Hr&&(C=tm()):(En=u,kd="value"in En?En.value:En.textContent,Hr=!0)),k=va(c,b),0<k.length&&(b=new a1(b,e,null,n,u),d.push({
event:b,listeners:k
}
),C?b.data=C:(C=im(n),C!==null&&(b.data=C)))),(C=w5?x5(e,n):S5(e,n))&&(c=va(c,"onBeforeInput"),0<c.length&&(u=new a1("onBeforeInput","beforeinput",null,n,u),d.push({
event:u,listeners:c
}
),u.data=C))
}
gm(d,t)
}
)
}
function _o(e,t,n){
return{
instance:e,listener:t,currentTarget:n
}

}
function va(e,t){
for(var n=t+"Capture",r=[];
e!==null;
){
var i=e,o=i.stateNode;
i.tag===5&&o!==null&&(i=o,o=Po(e,n),o!=null&&r.unshift(_o(e,o,i)),o=Po(e,t),o!=null&&r.push(_o(e,o,i))),e=e.return
}
return r
}
function Ir(e){
if(e===null)return null;
do e=e.return;
while(e&&e.tag!==5);
return e||null
}
function w1(e,t,n,r,i){
for(var o=t._reactName,s=[];
n!==null&&n!==r;
){
var a=n,l=a.alternate,c=a.stateNode;
if(l!==null&&l===r)break;
a.tag===5&&c!==null&&(a=c,i?(l=Po(n,o),l!=null&&s.unshift(_o(n,l,a))):i||(l=Po(n,o),l!=null&&s.push(_o(n,l,a)))),n=n.return
}
s.length!==0&&e.push({
event:t,listeners:s
}
)
}
var I5=/\r\n?/g,N5=/\u0000|\uFFFD/g;
function x1(e){
return(typeof e=="string"?e:""+e).replace(I5,`
`).replace(N5,"")
}
function Es(e,t,n){
if(t=x1(t),x1(e)!==t&&n)throw Error(I(425))
}
function ya(){

}
var cu=null,uu=null;
function du(e,t){
return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null
}
var fu=typeof setTimeout=="function"?setTimeout:void 0,j5=typeof clearTimeout=="function"?clearTimeout:void 0,S1=typeof Promise=="function"?Promise:void 0,D5=typeof queueMicrotask=="function"?queueMicrotask:typeof S1<"u"?function(e){
return S1.resolve(null).then(e).catch(V5)
}
:fu;
function V5(e){
setTimeout(function(){
throw e
}
)
}
function Jl(e,t){
var n=t,r=0;
do{
var i=n.nextSibling;
if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){
if(r===0){
e.removeChild(i),Ao(t);
return
}
r--
}
else n!=="$"&&n!=="$?"&&n!=="$!"||r++;
n=i
}
while(n);
Ao(t)
}
function On(e){
for(;
e!=null;
e=e.nextSibling){
var t=e.nodeType;
if(t===1||t===3)break;
if(t===8){
if(t=e.data,t==="$"||t==="$!"||t==="$?")break;
if(t==="/$")return null
}

}
return e
}
function T1(e){
e=e.previousSibling;
for(var t=0;
e;
){
if(e.nodeType===8){
var n=e.data;
if(n==="$"||n==="$!"||n==="$?"){
if(t===0)return e;
t--
}
else n==="/$"&&t++
}
e=e.previousSibling
}
return null
}
var Pi=Math.random().toString(36).slice(2),Rt="__reactFiber$"+Pi,zo="__reactProps$"+Pi,rn="__reactContainer$"+Pi,pu="__reactEvents$"+Pi,F5="__reactListeners$"+Pi,B5="__reactHandles$"+Pi;
function ar(e){
var t=e[Rt];
if(t)return t;
for(var n=e.parentNode;
n;
){
if(t=n[rn]||n[Rt]){
if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=T1(e);
e!==null;
){
if(n=e[Rt])return n;
e=T1(e)
}
return t
}
e=n,n=e.parentNode
}
return null
}
function qo(e){
return e=e[Rt]||e[rn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e
}
function Gr(e){
if(e.tag===5||e.tag===6)return e.stateNode;
throw Error(I(33))
}
function rl(e){
return e[zo]||null
}
var hu=[],Kr=-1;
function Kn(e){
return{
current:e
}

}
function ie(e){
0>Kr||(e.current=hu[Kr],hu[Kr]=null,Kr--)
}
function te(e,t){
Kr++,hu[Kr]=e.current,e.current=t
}
var Bn={

}
,Ae=Kn(Bn),He=Kn(!1),mr=Bn;
function hi(e,t){
var n=e.type.contextTypes;
if(!n)return Bn;
var r=e.stateNode;
if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;
var i={

}
,o;
for(o in n)i[o]=t[o];
return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i
}
function Ue(e){
return e=e.childContextTypes,e!=null
}
function wa(){
ie(He),ie(Ae)
}
function E1(e,t,n){
if(Ae.current!==Bn)throw Error(I(168));
te(Ae,t),te(He,n)
}
function ym(e,t,n){
var r=e.stateNode;
if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;
r=r.getChildContext();
for(var i in r)if(!(i in t))throw Error(I(108,b4(e)||"Unknown",i));
return ce({

}
,n,r)
}
function xa(e){
return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Bn,mr=Ae.current,te(Ae,e),te(He,He.current),!0
}
function C1(e,t,n){
var r=e.stateNode;
if(!r)throw Error(I(169));
n?(e=ym(e,t,mr),r.__reactInternalMemoizedMergedChildContext=e,ie(He),ie(Ae),te(Ae,e)):ie(He),te(He,n)
}
var qt=null,il=!1,Zl=!1;
function wm(e){
qt===null?qt=[e]:qt.push(e)
}
function $5(e){
il=!0,wm(e)
}
function Yn(){
if(!Zl&&qt!==null){
Zl=!0;
var e=0,t=Z;
try{
var n=qt;
for(Z=1;
e<n.length;
e++){
var r=n[e];
do r=r(!0);
while(r!==null)
}
qt=null,il=!1
}
catch(i){
throw qt!==null&&(qt=qt.slice(e+1)),Uh(Ed,Yn),i
}
finally{
Z=t,Zl=!1
}

}
return null
}
var Yr=[],Xr=0,Sa=null,Ta=0,ct=[],ut=0,gr=null,Qt=1,Jt="";
function tr(e,t){
Yr[Xr++]=Ta,Yr[Xr++]=Sa,Sa=e,Ta=t
}
function xm(e,t,n){
ct[ut++]=Qt,ct[ut++]=Jt,ct[ut++]=gr,gr=e;
var r=Qt;
e=Jt;
var i=32-Et(r)-1;
r&=~(1<<i),n+=1;
var o=32-Et(t)+i;
if(30<o){
var s=i-i%5;
o=(r&(1<<s)-1).toString(32),r>>=s,i-=s,Qt=1<<32-Et(t)+i|n<<i|r,Jt=o+e
}
else Qt=1<<o|n<<i|r,Jt=e
}
function Rd(e){
e.return!==null&&(tr(e,1),xm(e,1,0))
}
function _d(e){
for(;
e===Sa;
)Sa=Yr[--Xr],Yr[Xr]=null,Ta=Yr[--Xr],Yr[Xr]=null;
for(;
e===gr;
)gr=ct[--ut],ct[ut]=null,Jt=ct[--ut],ct[ut]=null,Qt=ct[--ut],ct[ut]=null
}
var qe=null,Xe=null,oe=!1,xt=null;
function Sm(e,t){
var n=dt(5,null,null,0);
n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)
}
function b1(e,t){
switch(e.tag){
case 5:var n=e.type;
return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,qe=e,Xe=On(t.firstChild),!0):!1;
case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,qe=e,Xe=null,!0):!1;
case 13:return t=t.nodeType!==8?null:t,t!==null?(n=gr!==null?{
id:Qt,overflow:Jt
}
:null,e.memoizedState={
dehydrated:t,treeContext:n,retryLane:1073741824
}
,n=dt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,qe=e,Xe=null,!0):!1;
default:return!1
}

}
function mu(e){
return(e.mode&1)!==0&&(e.flags&128)===0
}
function gu(e){
if(oe){
var t=Xe;
if(t){
var n=t;
if(!b1(e,t)){
if(mu(e))throw Error(I(418));
t=On(n.nextSibling);
var r=qe;
t&&b1(e,t)?Sm(r,n):(e.flags=e.flags&-4097|2,oe=!1,qe=e)
}

}
else{
if(mu(e))throw Error(I(418));
e.flags=e.flags&-4097|2,oe=!1,qe=e
}

}

}
function P1(e){
for(e=e.return;
e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;
)e=e.return;
qe=e
}
function Cs(e){
if(e!==qe)return!1;
if(!oe)return P1(e),oe=!0,!1;
var t;
if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!du(e.type,e.memoizedProps)),t&&(t=Xe)){
if(mu(e))throw Tm(),Error(I(418));
for(;
t;
)Sm(e,t),t=On(t.nextSibling)
}
if(P1(e),e.tag===13){
if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));
e:{
for(e=e.nextSibling,t=0;
e;
){
if(e.nodeType===8){
var n=e.data;
if(n==="/$"){
if(t===0){
Xe=On(e.nextSibling);
break e
}
t--
}
else n!=="$"&&n!=="$!"&&n!=="$?"||t++
}
e=e.nextSibling
}
Xe=null
}

}
else Xe=qe?On(e.stateNode.nextSibling):null;
return!0
}
function Tm(){
for(var e=Xe;
e;
)e=On(e.nextSibling)
}
function mi(){
Xe=qe=null,oe=!1
}
function zd(e){
xt===null?xt=[e]:xt.push(e)
}
var H5=ln.ReactCurrentBatchConfig;
function yt(e,t){
if(e&&e.defaultProps){
t=ce({

}
,t),e=e.defaultProps;
for(var n in e)t[n]===void 0&&(t[n]=e[n]);
return t
}
return t
}
var Ea=Kn(null),Ca=null,qr=null,Id=null;
function Nd(){
Id=qr=Ca=null
}
function jd(e){
var t=Ea.current;
ie(Ea),e._currentValue=t
}
function vu(e,t,n){
for(;
e!==null;
){
var r=e.alternate;
if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;
e=e.return
}

}
function ai(e,t){
Ca=e,Id=qr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Be=!0),e.firstContext=null)
}
function pt(e){
var t=e._currentValue;
if(Id!==e)if(e={
context:e,memoizedValue:t,next:null
}
,qr===null){
if(Ca===null)throw Error(I(308));
qr=e,Ca.dependencies={
lanes:0,firstContext:e
}

}
else qr=qr.next=e;
return t
}
var lr=null;
function Dd(e){
lr===null?lr=[e]:lr.push(e)
}
function Em(e,t,n,r){
var i=t.interleaved;
return i===null?(n.next=n,Dd(t)):(n.next=i.next,i.next=n),t.interleaved=n,on(e,r)
}
function on(e,t){
e.lanes|=t;
var n=e.alternate;
for(n!==null&&(n.lanes|=t),n=e,e=e.return;
e!==null;
)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;
return n.tag===3?n.stateNode:null
}
var wn=!1;
function Vd(e){
e.updateQueue={
baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{
pending:null,interleaved:null,lanes:0
}
,effects:null
}

}
function Cm(e,t){
e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={
baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects
}
)
}
function en(e,t){
return{
eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null
}

}
function Rn(e,t,n){
var r=e.updateQueue;
if(r===null)return null;
if(r=r.shared,Q&2){
var i=r.pending;
return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,on(e,n)
}
return i=r.interleaved,i===null?(t.next=t,Dd(r)):(t.next=i.next,i.next=t),r.interleaved=t,on(e,n)
}
function Ks(e,t,n){
if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){
var r=t.lanes;
r&=e.pendingLanes,n|=r,t.lanes=n,Cd(e,n)
}

}
function k1(e,t){
var n=e.updateQueue,r=e.alternate;
if(r!==null&&(r=r.updateQueue,n===r)){
var i=null,o=null;
if(n=n.firstBaseUpdate,n!==null){
do{
var s={
eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null
}
;
o===null?i=o=s:o=o.next=s,n=n.next
}
while(n!==null);
o===null?i=o=t:o=o.next=t
}
else i=o=t;
n={
baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects
}
,e.updateQueue=n;
return
}
e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t
}
function ba(e,t,n,r){
var i=e.updateQueue;
wn=!1;
var o=i.firstBaseUpdate,s=i.lastBaseUpdate,a=i.shared.pending;
if(a!==null){
i.shared.pending=null;
var l=a,c=l.next;
l.next=null,s===null?o=c:s.next=c,s=l;
var u=e.alternate;
u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==s&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))
}
if(o!==null){
var d=i.baseState;
s=0,u=c=l=null,a=o;
do{
var h=a.lane,p=a.eventTime;
if((r&h)===h){
u!==null&&(u=u.next={
eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null
}
);
e:{
var v=e,y=a;
switch(h=t,p=n,y.tag){
case 1:if(v=y.payload,typeof v=="function"){
d=v.call(p,d,h);
break e
}
d=v;
break e;
case 3:v.flags=v.flags&-65537|128;
case 0:if(v=y.payload,h=typeof v=="function"?v.call(p,d,h):v,h==null)break e;
d=ce({

}
,d,h);
break e;
case 2:wn=!0
}

}
a.callback!==null&&a.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[a]:h.push(a))
}
else p={
eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null
}
,u===null?(c=u=p,l=d):u=u.next=p,s|=h;
if(a=a.next,a===null){
if(a=i.shared.pending,a===null)break;
h=a,a=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null
}

}
while(1);
if(u===null&&(l=d),i.baseState=l,i.firstBaseUpdate=c,i.lastBaseUpdate=u,t=i.shared.interleaved,t!==null){
i=t;
do s|=i.lane,i=i.next;
while(i!==t)
}
else o===null&&(i.shared.lanes=0);
yr|=s,e.lanes=s,e.memoizedState=d
}

}
function L1(e,t,n){
if(e=t.effects,t.effects=null,e!==null)for(t=0;
t<e.length;
t++){
var r=e[t],i=r.callback;
if(i!==null){
if(r.callback=null,r=n,typeof i!="function")throw Error(I(191,i));
i.call(r)
}

}

}
var bm=new Eh.Component().refs;
function yu(e,t,n,r){
t=e.memoizedState,n=n(r,t),n=n==null?t:ce({

}
,t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)
}
var ol={
isMounted:function(e){
return(e=e._reactInternals)?br(e)===e:!1
}
,enqueueSetState:function(e,t,n){
e=e._reactInternals;
var r=Ne(),i=zn(e),o=en(r,i);
o.payload=t,n!=null&&(o.callback=n),t=Rn(e,o,i),t!==null&&(Ct(t,e,i,r),Ks(t,e,i))
}
,enqueueReplaceState:function(e,t,n){
e=e._reactInternals;
var r=Ne(),i=zn(e),o=en(r,i);
o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Rn(e,o,i),t!==null&&(Ct(t,e,i,r),Ks(t,e,i))
}
,enqueueForceUpdate:function(e,t){
e=e._reactInternals;
var n=Ne(),r=zn(e),i=en(n,r);
i.tag=2,t!=null&&(i.callback=t),t=Rn(e,i,r),t!==null&&(Ct(t,e,r,n),Ks(t,e,r))
}

}
;
function A1(e,t,n,r,i,o,s){
return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):t.prototype&&t.prototype.isPureReactComponent?!Oo(n,r)||!Oo(i,o):!0
}
function Pm(e,t,n){
var r=!1,i=Bn,o=t.contextType;
return typeof o=="object"&&o!==null?o=pt(o):(i=Ue(t)?mr:Ae.current,r=t.contextTypes,o=(r=r!=null)?hi(e,i):Bn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ol,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t
}
function M1(e,t,n,r){
e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ol.enqueueReplaceState(t,t.state,null)
}
function wu(e,t,n,r){
var i=e.stateNode;
i.props=n,i.state=e.memoizedState,i.refs=bm,Vd(e);
var o=t.contextType;
typeof o=="object"&&o!==null?i.context=pt(o):(o=Ue(t)?mr:Ae.current,i.context=hi(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(yu(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&ol.enqueueReplaceState(i,i.state,null),ba(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)
}
function Hi(e,t,n){
if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){
if(n._owner){
if(n=n._owner,n){
if(n.tag!==1)throw Error(I(309));
var r=n.stateNode
}
if(!r)throw Error(I(147,e));
var i=r,o=""+e;
return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){
var a=i.refs;
a===bm&&(a=i.refs={

}
),s===null?delete a[o]:a[o]=s
}
,t._stringRef=o,t)
}
if(typeof e!="string")throw Error(I(284));
if(!n._owner)throw Error(I(290,e))
}
return e
}
function bs(e,t){
throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {
"+Object.keys(t).join(", ")+"
}
":e))
}
function O1(e){
var t=e._init;
return t(e._payload)
}
function km(e){
function t(g,f){
if(e){
var m=g.deletions;
m===null?(g.deletions=[f],g.flags|=16):m.push(f)
}

}
function n(g,f){
if(!e)return null;
for(;
f!==null;
)t(g,f),f=f.sibling;
return null
}
function r(g,f){
for(g=new Map;
f!==null;
)f.key!==null?g.set(f.key,f):g.set(f.index,f),f=f.sibling;
return g
}
function i(g,f){
return g=In(g,f),g.index=0,g.sibling=null,g
}
function o(g,f,m){
return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<f?(g.flags|=2,f):m):(g.flags|=2,f)):(g.flags|=1048576,f)
}
function s(g){
return e&&g.alternate===null&&(g.flags|=2),g
}
function a(g,f,m,w){
return f===null||f.tag!==6?(f=sc(m,g.mode,w),f.return=g,f):(f=i(f,m),f.return=g,f)
}
function l(g,f,m,w){
var T=m.type;
return T===$r?u(g,f,m.props.children,w,m.key):f!==null&&(f.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===yn&&O1(T)===f.type)?(w=i(f,m.props),w.ref=Hi(g,f,m),w.return=g,w):(w=Zs(m.type,m.key,m.props,null,g.mode,w),w.ref=Hi(g,f,m),w.return=g,w)
}
function c(g,f,m,w){
return f===null||f.tag!==4||f.stateNode.containerInfo!==m.containerInfo||f.stateNode.implementation!==m.implementation?(f=ac(m,g.mode,w),f.return=g,f):(f=i(f,m.children||[]),f.return=g,f)
}
function u(g,f,m,w,T){
return f===null||f.tag!==7?(f=fr(m,g.mode,w,T),f.return=g,f):(f=i(f,m),f.return=g,f)
}
function d(g,f,m){
if(typeof f=="string"&&f!==""||typeof f=="number")return f=sc(""+f,g.mode,m),f.return=g,f;
if(typeof f=="object"&&f!==null){
switch(f.$$typeof){
case hs:return m=Zs(f.type,f.key,f.props,null,g.mode,m),m.ref=Hi(g,null,f),m.return=g,m;
case Br:return f=ac(f,g.mode,m),f.return=g,f;
case yn:var w=f._init;
return d(g,w(f._payload),m)
}
if(Zi(f)||Di(f))return f=fr(f,g.mode,m,null),f.return=g,f;
bs(g,f)
}
return null
}
function h(g,f,m,w){
var T=f!==null?f.key:null;
if(typeof m=="string"&&m!==""||typeof m=="number")return T!==null?null:a(g,f,""+m,w);
if(typeof m=="object"&&m!==null){
switch(m.$$typeof){
case hs:return m.key===T?l(g,f,m,w):null;
case Br:return m.key===T?c(g,f,m,w):null;
case yn:return T=m._init,h(g,f,T(m._payload),w)
}
if(Zi(m)||Di(m))return T!==null?null:u(g,f,m,w,null);
bs(g,m)
}
return null
}
function p(g,f,m,w,T){
if(typeof w=="string"&&w!==""||typeof w=="number")return g=g.get(m)||null,a(f,g,""+w,T);
if(typeof w=="object"&&w!==null){
switch(w.$$typeof){
case hs:return g=g.get(w.key===null?m:w.key)||null,l(f,g,w,T);
case Br:return g=g.get(w.key===null?m:w.key)||null,c(f,g,w,T);
case yn:var k=w._init;
return p(g,f,m,k(w._payload),T)
}
if(Zi(w)||Di(w))return g=g.get(m)||null,u(f,g,w,T,null);
bs(f,w)
}
return null
}
function v(g,f,m,w){
for(var T=null,k=null,C=f,b=f=0,P=null;
C!==null&&b<m.length;
b++){
C.index>b?(P=C,C=null):P=C.sibling;
var R=h(g,C,m[b],w);
if(R===null){
C===null&&(C=P);
break
}
e&&C&&R.alternate===null&&t(g,C),f=o(R,f,b),k===null?T=R:k.sibling=R,k=R,C=P
}
if(b===m.length)return n(g,C),oe&&tr(g,b),T;
if(C===null){
for(;
b<m.length;
b++)C=d(g,m[b],w),C!==null&&(f=o(C,f,b),k===null?T=C:k.sibling=C,k=C);
return oe&&tr(g,b),T
}
for(C=r(g,C);
b<m.length;
b++)P=p(C,g,b,m[b],w),P!==null&&(e&&P.alternate!==null&&C.delete(P.key===null?b:P.key),f=o(P,f,b),k===null?T=P:k.sibling=P,k=P);
return e&&C.forEach(function(L){
return t(g,L)
}
),oe&&tr(g,b),T
}
function y(g,f,m,w){
var T=Di(m);
if(typeof T!="function")throw Error(I(150));
if(m=T.call(m),m==null)throw Error(I(151));
for(var k=T=null,C=f,b=f=0,P=null,R=m.next();
C!==null&&!R.done;
b++,R=m.next()){
C.index>b?(P=C,C=null):P=C.sibling;
var L=h(g,C,R.value,w);
if(L===null){
C===null&&(C=P);
break
}
e&&C&&L.alternate===null&&t(g,C),f=o(L,f,b),k===null?T=L:k.sibling=L,k=L,C=P
}
if(R.done)return n(g,C),oe&&tr(g,b),T;
if(C===null){
for(;
!R.done;
b++,R=m.next())R=d(g,R.value,w),R!==null&&(f=o(R,f,b),k===null?T=R:k.sibling=R,k=R);
return oe&&tr(g,b),T
}
for(C=r(g,C);
!R.done;
b++,R=m.next())R=p(C,g,b,R.value,w),R!==null&&(e&&R.alternate!==null&&C.delete(R.key===null?b:R.key),f=o(R,f,b),k===null?T=R:k.sibling=R,k=R);
return e&&C.forEach(function(M){
return t(g,M)
}
),oe&&tr(g,b),T
}
function S(g,f,m,w){
if(typeof m=="object"&&m!==null&&m.type===$r&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){
switch(m.$$typeof){
case hs:e:{
for(var T=m.key,k=f;
k!==null;
){
if(k.key===T){
if(T=m.type,T===$r){
if(k.tag===7){
n(g,k.sibling),f=i(k,m.props.children),f.return=g,g=f;
break e
}

}
else if(k.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===yn&&O1(T)===k.type){
n(g,k.sibling),f=i(k,m.props),f.ref=Hi(g,k,m),f.return=g,g=f;
break e
}
n(g,k);
break
}
else t(g,k);
k=k.sibling
}
m.type===$r?(f=fr(m.props.children,g.mode,w,m.key),f.return=g,g=f):(w=Zs(m.type,m.key,m.props,null,g.mode,w),w.ref=Hi(g,f,m),w.return=g,g=w)
}
return s(g);
case Br:e:{
for(k=m.key;
f!==null;
){
if(f.key===k)if(f.tag===4&&f.stateNode.containerInfo===m.containerInfo&&f.stateNode.implementation===m.implementation){
n(g,f.sibling),f=i(f,m.children||[]),f.return=g,g=f;
break e
}
else{
n(g,f);
break
}
else t(g,f);
f=f.sibling
}
f=ac(m,g.mode,w),f.return=g,g=f
}
return s(g);
case yn:return k=m._init,S(g,f,k(m._payload),w)
}
if(Zi(m))return v(g,f,m,w);
if(Di(m))return y(g,f,m,w);
bs(g,m)
}
return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,f!==null&&f.tag===6?(n(g,f.sibling),f=i(f,m),f.return=g,g=f):(n(g,f),f=sc(m,g.mode,w),f.return=g,g=f),s(g)):n(g,f)
}
return S
}
var gi=km(!0),Lm=km(!1),Qo={

}
,It=Kn(Qo),Io=Kn(Qo),No=Kn(Qo);
function cr(e){
if(e===Qo)throw Error(I(174));
return e
}
function Fd(e,t){
switch(te(No,t),te(Io,e),te(It,Qo),e=t.nodeType,e){
case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Qc(null,"");
break;
default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Qc(t,e)
}
ie(It),te(It,t)
}
function vi(){
ie(It),ie(Io),ie(No)
}
function Am(e){
cr(No.current);
var t=cr(It.current),n=Qc(t,e.type);
t!==n&&(te(Io,e),te(It,n))
}
function Bd(e){
Io.current===e&&(ie(It),ie(Io))
}
var se=Kn(0);
function Pa(e){
for(var t=e;
t!==null;
){
if(t.tag===13){
var n=t.memoizedState;
if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t
}
else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){
if(t.flags&128)return t
}
else if(t.child!==null){
t.child.return=t,t=t.child;
continue
}
if(t===e)break;
for(;
t.sibling===null;
){
if(t.return===null||t.return===e)return null;
t=t.return
}
t.sibling.return=t.return,t=t.sibling
}
return null
}
var ec=[];
function $d(){
for(var e=0;
e<ec.length;
e++)ec[e]._workInProgressVersionPrimary=null;
ec.length=0
}
var Ys=ln.ReactCurrentDispatcher,tc=ln.ReactCurrentBatchConfig,vr=0,le=null,ve=null,xe=null,ka=!1,uo=!1,jo=0,U5=0;
function Pe(){
throw Error(I(321))
}
function Hd(e,t){
if(t===null)return!1;
for(var n=0;
n<t.length&&n<e.length;
n++)if(!bt(e[n],t[n]))return!1;
return!0
}
function Ud(e,t,n,r,i,o){
if(vr=o,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ys.current=e===null||e.memoizedState===null?Y5:X5,e=n(r,i),uo){
o=0;
do{
if(uo=!1,jo=0,25<=o)throw Error(I(301));
o+=1,xe=ve=null,t.updateQueue=null,Ys.current=q5,e=n(r,i)
}
while(uo)
}
if(Ys.current=La,t=ve!==null&&ve.next!==null,vr=0,xe=ve=le=null,ka=!1,t)throw Error(I(300));
return e
}
function Wd(){
var e=jo!==0;
return jo=0,e
}
function Mt(){
var e={
memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null
}
;
return xe===null?le.memoizedState=xe=e:xe=xe.next=e,xe
}
function ht(){
if(ve===null){
var e=le.alternate;
e=e!==null?e.memoizedState:null
}
else e=ve.next;
var t=xe===null?le.memoizedState:xe.next;
if(t!==null)xe=t,ve=e;
else{
if(e===null)throw Error(I(310));
ve=e,e={
memoizedState:ve.memoizedState,baseState:ve.baseState,baseQueue:ve.baseQueue,queue:ve.queue,next:null
}
,xe===null?le.memoizedState=xe=e:xe=xe.next=e
}
return xe
}
function Do(e,t){
return typeof t=="function"?t(e):t
}
function nc(e){
var t=ht(),n=t.queue;
if(n===null)throw Error(I(311));
n.lastRenderedReducer=e;
var r=ve,i=r.baseQueue,o=n.pending;
if(o!==null){
if(i!==null){
var s=i.next;
i.next=o.next,o.next=s
}
r.baseQueue=i=o,n.pending=null
}
if(i!==null){
o=i.next,r=r.baseState;
var a=s=null,l=null,c=o;
do{
var u=c.lane;
if((vr&u)===u)l!==null&&(l=l.next={
lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null
}
),r=c.hasEagerState?c.eagerState:e(r,c.action);
else{
var d={
lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null
}
;
l===null?(a=l=d,s=r):l=l.next=d,le.lanes|=u,yr|=u
}
c=c.next
}
while(c!==null&&c!==o);
l===null?s=r:l.next=a,bt(r,t.memoizedState)||(Be=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r
}
if(e=n.interleaved,e!==null){
i=e;
do o=i.lane,le.lanes|=o,yr|=o,i=i.next;
while(i!==e)
}
else i===null&&(n.lanes=0);
return[t.memoizedState,n.dispatch]
}
function rc(e){
var t=ht(),n=t.queue;
if(n===null)throw Error(I(311));
n.lastRenderedReducer=e;
var r=n.dispatch,i=n.pending,o=t.memoizedState;
if(i!==null){
n.pending=null;
var s=i=i.next;
do o=e(o,s.action),s=s.next;
while(s!==i);
bt(o,t.memoizedState)||(Be=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o
}
return[o,r]
}
function Mm(){

}
function Om(e,t){
var n=le,r=ht(),i=t(),o=!bt(r.memoizedState,i);
if(o&&(r.memoizedState=i,Be=!0),r=r.queue,Gd(zm.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||xe!==null&&xe.memoizedState.tag&1){
if(n.flags|=2048,Vo(9,_m.bind(null,n,r,i,t),void 0,null),Se===null)throw Error(I(349));
vr&30||Rm(n,t,i)
}
return i
}
function Rm(e,t,n){
e.flags|=16384,e={
getSnapshot:t,value:n
}
,t=le.updateQueue,t===null?(t={
lastEffect:null,stores:null
}
,le.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))
}
function _m(e,t,n,r){
t.value=n,t.getSnapshot=r,Im(t)&&Nm(e)
}
function zm(e,t,n){
return n(function(){
Im(t)&&Nm(e)
}
)
}
function Im(e){
var t=e.getSnapshot;
e=e.value;
try{
var n=t();
return!bt(e,n)
}
catch{
return!0
}

}
function Nm(e){
var t=on(e,1);
t!==null&&Ct(t,e,1,-1)
}
function R1(e){
var t=Mt();
return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={
pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Do,lastRenderedState:e
}
,t.queue=e,e=e.dispatch=K5.bind(null,le,e),[t.memoizedState,e]
}
function Vo(e,t,n,r){
return e={
tag:e,create:t,destroy:n,deps:r,next:null
}
,t=le.updateQueue,t===null?(t={
lastEffect:null,stores:null
}
,le.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e
}
function jm(){
return ht().memoizedState
}
function Xs(e,t,n,r){
var i=Mt();
le.flags|=e,i.memoizedState=Vo(1|t,n,void 0,r===void 0?null:r)
}
function sl(e,t,n,r){
var i=ht();
r=r===void 0?null:r;
var o=void 0;
if(ve!==null){
var s=ve.memoizedState;
if(o=s.destroy,r!==null&&Hd(r,s.deps)){
i.memoizedState=Vo(t,n,o,r);
return
}

}
le.flags|=e,i.memoizedState=Vo(1|t,n,o,r)
}
function _1(e,t){
return Xs(8390656,8,e,t)
}
function Gd(e,t){
return sl(2048,8,e,t)
}
function Dm(e,t){
return sl(4,2,e,t)
}
function Vm(e,t){
return sl(4,4,e,t)
}
function Fm(e,t){
if(typeof t=="function")return e=e(),t(e),function(){
t(null)
}
;
if(t!=null)return e=e(),t.current=e,function(){
t.current=null
}

}
function Bm(e,t,n){
return n=n!=null?n.concat([e]):null,sl(4,4,Fm.bind(null,t,e),n)
}
function Kd(){

}
function $m(e,t){
var n=ht();
t=t===void 0?null:t;
var r=n.memoizedState;
return r!==null&&t!==null&&Hd(t,r[1])?r[0]:(n.memoizedState=[e,t],e)
}
function Hm(e,t){
var n=ht();
t=t===void 0?null:t;
var r=n.memoizedState;
return r!==null&&t!==null&&Hd(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)
}
function Um(e,t,n){
return vr&21?(bt(n,t)||(n=Kh(),le.lanes|=n,yr|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Be=!0),e.memoizedState=n)
}
function W5(e,t){
var n=Z;
Z=n!==0&&4>n?n:4,e(!0);
var r=tc.transition;
tc.transition={

}
;
try{
e(!1),t()
}
finally{
Z=n,tc.transition=r
}

}
function Wm(){
return ht().memoizedState
}
function G5(e,t,n){
var r=zn(e);
if(n={
lane:r,action:n,hasEagerState:!1,eagerState:null,next:null
}
,Gm(e))Km(t,n);
else if(n=Em(e,t,n,r),n!==null){
var i=Ne();
Ct(n,e,r,i),Ym(n,t,r)
}

}
function K5(e,t,n){
var r=zn(e),i={
lane:r,action:n,hasEagerState:!1,eagerState:null,next:null
}
;
if(Gm(e))Km(t,i);
else{
var o=e.alternate;
if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{
var s=t.lastRenderedState,a=o(s,n);
if(i.hasEagerState=!0,i.eagerState=a,bt(a,s)){
var l=t.interleaved;
l===null?(i.next=i,Dd(t)):(i.next=l.next,l.next=i),t.interleaved=i;
return
}

}
catch{

}
finally{

}
n=Em(e,t,i,r),n!==null&&(i=Ne(),Ct(n,e,r,i),Ym(n,t,r))
}

}
function Gm(e){
var t=e.alternate;
return e===le||t!==null&&t===le
}
function Km(e,t){
uo=ka=!0;
var n=e.pending;
n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t
}
function Ym(e,t,n){
if(n&4194240){
var r=t.lanes;
r&=e.pendingLanes,n|=r,t.lanes=n,Cd(e,n)
}

}
var La={
readContext:pt,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useInsertionEffect:Pe,useLayoutEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useMutableSource:Pe,useSyncExternalStore:Pe,useId:Pe,unstable_isNewReconciler:!1
}
,Y5={
readContext:pt,useCallback:function(e,t){
return Mt().memoizedState=[e,t===void 0?null:t],e
}
,useContext:pt,useEffect:_1,useImperativeHandle:function(e,t,n){
return n=n!=null?n.concat([e]):null,Xs(4194308,4,Fm.bind(null,t,e),n)
}
,useLayoutEffect:function(e,t){
return Xs(4194308,4,e,t)
}
,useInsertionEffect:function(e,t){
return Xs(4,2,e,t)
}
,useMemo:function(e,t){
var n=Mt();
return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e
}
,useReducer:function(e,t,n){
var r=Mt();
return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={
pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t
}
,r.queue=e,e=e.dispatch=G5.bind(null,le,e),[r.memoizedState,e]
}
,useRef:function(e){
var t=Mt();
return e={
current:e
}
,t.memoizedState=e
}
,useState:R1,useDebugValue:Kd,useDeferredValue:function(e){
return Mt().memoizedState=e
}
,useTransition:function(){
var e=R1(!1),t=e[0];
return e=W5.bind(null,e[1]),Mt().memoizedState=e,[t,e]
}
,useMutableSource:function(){

}
,useSyncExternalStore:function(e,t,n){
var r=le,i=Mt();
if(oe){
if(n===void 0)throw Error(I(407));
n=n()
}
else{
if(n=t(),Se===null)throw Error(I(349));
vr&30||Rm(r,t,n)
}
i.memoizedState=n;
var o={
value:n,getSnapshot:t
}
;
return i.queue=o,_1(zm.bind(null,r,o,e),[e]),r.flags|=2048,Vo(9,_m.bind(null,r,o,n,t),void 0,null),n
}
,useId:function(){
var e=Mt(),t=Se.identifierPrefix;
if(oe){
var n=Jt,r=Qt;
n=(r&~(1<<32-Et(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=jo++,0<n&&(t+="H"+n.toString(32)),t+=":"
}
else n=U5++,t=":"+t+"r"+n.toString(32)+":";
return e.memoizedState=t
}
,unstable_isNewReconciler:!1
}
,X5={
readContext:pt,useCallback:$m,useContext:pt,useEffect:Gd,useImperativeHandle:Bm,useInsertionEffect:Dm,useLayoutEffect:Vm,useMemo:Hm,useReducer:nc,useRef:jm,useState:function(){
return nc(Do)
}
,useDebugValue:Kd,useDeferredValue:function(e){
var t=ht();
return Um(t,ve.memoizedState,e)
}
,useTransition:function(){
var e=nc(Do)[0],t=ht().memoizedState;
return[e,t]
}
,useMutableSource:Mm,useSyncExternalStore:Om,useId:Wm,unstable_isNewReconciler:!1
}
,q5={
readContext:pt,useCallback:$m,useContext:pt,useEffect:Gd,useImperativeHandle:Bm,useInsertionEffect:Dm,useLayoutEffect:Vm,useMemo:Hm,useReducer:rc,useRef:jm,useState:function(){
return rc(Do)
}
,useDebugValue:Kd,useDeferredValue:function(e){
var t=ht();
return ve===null?t.memoizedState=e:Um(t,ve.memoizedState,e)
}
,useTransition:function(){
var e=rc(Do)[0],t=ht().memoizedState;
return[e,t]
}
,useMutableSource:Mm,useSyncExternalStore:Om,useId:Wm,unstable_isNewReconciler:!1
}
;
function yi(e,t){
try{
var n="",r=t;
do n+=C4(r),r=r.return;
while(r);
var i=n
}
catch(o){
i=`
Error generating stack: `+o.message+`
`+o.stack
}
return{
value:e,source:t,stack:i,digest:null
}

}
function ic(e,t,n){
return{
value:e,source:null,stack:n??null,digest:t??null
}

}
function xu(e,t){
try{
console.error(t.value)
}
catch(n){
setTimeout(function(){
throw n
}
)
}

}
var Q5=typeof WeakMap=="function"?WeakMap:Map;
function Xm(e,t,n){
n=en(-1,n),n.tag=3,n.payload={
element:null
}
;
var r=t.value;
return n.callback=function(){
Ma||(Ma=!0,Mu=r),xu(e,t)
}
,n
}
function qm(e,t,n){
n=en(-1,n),n.tag=3;
var r=e.type.getDerivedStateFromError;
if(typeof r=="function"){
var i=t.value;
n.payload=function(){
return r(i)
}
,n.callback=function(){
xu(e,t)
}

}
var o=e.stateNode;
return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){
xu(e,t),typeof r!="function"&&(_n===null?_n=new Set([this]):_n.add(this));
var s=t.stack;
this.componentDidCatch(t.value,{
componentStack:s!==null?s:""
}
)
}
),n
}
function z1(e,t,n){
var r=e.pingCache;
if(r===null){
r=e.pingCache=new Q5;
var i=new Set;
r.set(t,i)
}
else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));
i.has(n)||(i.add(n),e=dv.bind(null,e,t,n),t.then(e,e))
}
function I1(e){
do{
var t;
if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;
e=e.return
}
while(e!==null);
return null
}
function N1(e,t,n,r,i){
return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=en(-1,1),t.tag=2,Rn(n,t,1))),n.lanes|=1),e)
}
var J5=ln.ReactCurrentOwner,Be=!1;
function Ie(e,t,n,r){
t.child=e===null?Lm(t,null,n,r):gi(t,e.child,n,r)
}
function j1(e,t,n,r,i){
n=n.render;
var o=t.ref;
return ai(t,i),r=Ud(e,t,n,r,o,i),n=Wd(),e!==null&&!Be?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,sn(e,t,i)):(oe&&n&&Rd(t),t.flags|=1,Ie(e,t,r,i),t.child)
}
function D1(e,t,n,r,i){
if(e===null){
var o=n.type;
return typeof o=="function"&&!tf(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Qm(e,t,o,r,i)):(e=Zs(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)
}
if(o=e.child,!(e.lanes&i)){
var s=o.memoizedProps;
if(n=n.compare,n=n!==null?n:Oo,n(s,r)&&e.ref===t.ref)return sn(e,t,i)
}
return t.flags|=1,e=In(o,r),e.ref=t.ref,e.return=t,t.child=e
}
function Qm(e,t,n,r,i){
if(e!==null){
var o=e.memoizedProps;
if(Oo(o,r)&&e.ref===t.ref)if(Be=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(Be=!0);
else return t.lanes=e.lanes,sn(e,t,i)
}
return Su(e,t,n,r,i)
}
function Jm(e,t,n){
var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;
if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={
baseLanes:0,cachePool:null,transitions:null
}
,te(Jr,Ke),Ke|=n;
else{
if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={
baseLanes:e,cachePool:null,transitions:null
}
,t.updateQueue=null,te(Jr,Ke),Ke|=e,null;
t.memoizedState={
baseLanes:0,cachePool:null,transitions:null
}
,r=o!==null?o.baseLanes:n,te(Jr,Ke),Ke|=r
}
else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,te(Jr,Ke),Ke|=r;
return Ie(e,t,i,n),t.child
}
function Zm(e,t){
var n=t.ref;
(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)
}
function Su(e,t,n,r,i){
var o=Ue(n)?mr:Ae.current;
return o=hi(t,o),ai(t,i),n=Ud(e,t,n,r,o,i),r=Wd(),e!==null&&!Be?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,sn(e,t,i)):(oe&&r&&Rd(t),t.flags|=1,Ie(e,t,n,i),t.child)
}
function V1(e,t,n,r,i){
if(Ue(n)){
var o=!0;
xa(t)
}
else o=!1;
if(ai(t,i),t.stateNode===null)qs(e,t),Pm(t,n,r),wu(t,n,r,i),r=!0;
else if(e===null){
var s=t.stateNode,a=t.memoizedProps;
s.props=a;
var l=s.context,c=n.contextType;
typeof c=="object"&&c!==null?c=pt(c):(c=Ue(n)?mr:Ae.current,c=hi(t,c));
var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof s.getSnapshotBeforeUpdate=="function";
d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||l!==c)&&M1(t,s,r,c),wn=!1;
var h=t.memoizedState;
s.state=h,ba(t,r,s,i),l=t.memoizedState,a!==r||h!==l||He.current||wn?(typeof u=="function"&&(yu(t,n,u,r),l=t.memoizedState),(a=wn||A1(t,n,a,r,h,l,c))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),s.props=r,s.state=l,s.context=c,r=a):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)
}
else{
s=t.stateNode,Cm(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:yt(t.type,a),s.props=c,d=t.pendingProps,h=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=pt(l):(l=Ue(n)?mr:Ae.current,l=hi(t,l));
var p=n.getDerivedStateFromProps;
(u=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==d||h!==l)&&M1(t,s,r,l),wn=!1,h=t.memoizedState,s.state=h,ba(t,r,s,i);
var v=t.memoizedState;
a!==d||h!==v||He.current||wn?(typeof p=="function"&&(yu(t,n,p,r),v=t.memoizedState),(c=wn||A1(t,n,c,r,h,v,l)||!1)?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,v,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,v,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),s.props=r,s.state=v,s.context=l,r=c):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)
}
return Tu(e,t,n,r,o,i)
}
function Tu(e,t,n,r,i,o){
Zm(e,t);
var s=(t.flags&128)!==0;
if(!r&&!s)return i&&C1(t,n,!1),sn(e,t,o);
r=t.stateNode,J5.current=t;
var a=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();
return t.flags|=1,e!==null&&s?(t.child=gi(t,e.child,null,o),t.child=gi(t,null,a,o)):Ie(e,t,a,o),t.memoizedState=r.state,i&&C1(t,n,!0),t.child
}
function e2(e){
var t=e.stateNode;
t.pendingContext?E1(e,t.pendingContext,t.pendingContext!==t.context):t.context&&E1(e,t.context,!1),Fd(e,t.containerInfo)
}
function F1(e,t,n,r,i){
return mi(),zd(i),t.flags|=256,Ie(e,t,n,r),t.child
}
var Eu={
dehydrated:null,treeContext:null,retryLane:0
}
;
function Cu(e){
return{
baseLanes:e,cachePool:null,transitions:null
}

}
function t2(e,t,n){
var r=t.pendingProps,i=se.current,o=!1,s=(t.flags&128)!==0,a;
if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(i&2)!==0),a?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),te(se,i&1),e===null)return gu(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,o?(r=t.mode,o=t.child,s={
mode:"hidden",children:s
}
,!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=cl(s,r,0,null),e=fr(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Cu(n),t.memoizedState=Eu,e):Yd(t,s));
if(i=e.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return Z5(e,t,s,r,a,i,n);
if(o){
o=r.fallback,s=t.mode,i=e.child,a=i.sibling;
var l={
mode:"hidden",children:r.children
}
;
return!(s&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=In(i,l),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?o=In(a,o):(o=fr(o,s,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,s=e.child.memoizedState,s=s===null?Cu(n):{
baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions
}
,o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=Eu,r
}
return o=e.child,e=o.sibling,r=In(o,{
mode:"visible",children:r.children
}
),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r
}
function Yd(e,t){
return t=cl({
mode:"visible",children:t
}
,e.mode,0,null),t.return=e,e.child=t
}
function Ps(e,t,n,r){
return r!==null&&zd(r),gi(t,e.child,null,n),e=Yd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e
}
function Z5(e,t,n,r,i,o,s){
if(n)return t.flags&256?(t.flags&=-257,r=ic(Error(I(422))),Ps(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=cl({
mode:"visible",children:r.children
}
,i,0,null),o=fr(o,i,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&gi(t,e.child,null,s),t.child.memoizedState=Cu(s),t.memoizedState=Eu,o);
if(!(t.mode&1))return Ps(e,t,s,null);
if(i.data==="$!"){
if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;
return r=a,o=Error(I(419)),r=ic(o,r,void 0),Ps(e,t,s,r)
}
if(a=(s&e.childLanes)!==0,Be||a){
if(r=Se,r!==null){
switch(s&-s){
case 4:i=2;
break;
case 16:i=8;
break;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;
break;
case 536870912:i=268435456;
break;
default:i=0
}
i=i&(r.suspendedLanes|s)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,on(e,i),Ct(r,e,i,-1))
}
return ef(),r=ic(Error(I(421))),Ps(e,t,s,r)
}
return i.data==="$?"?(t.flags|=128,t.child=e.child,t=fv.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,Xe=On(i.nextSibling),qe=t,oe=!0,xt=null,e!==null&&(ct[ut++]=Qt,ct[ut++]=Jt,ct[ut++]=gr,Qt=e.id,Jt=e.overflow,gr=t),t=Yd(t,r.children),t.flags|=4096,t)
}
function B1(e,t,n){
e.lanes|=t;
var r=e.alternate;
r!==null&&(r.lanes|=t),vu(e.return,t,n)
}
function oc(e,t,n,r,i){
var o=e.memoizedState;
o===null?e.memoizedState={
isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i
}
:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)
}
function n2(e,t,n){
var r=t.pendingProps,i=r.revealOrder,o=r.tail;
if(Ie(e,t,r.children,n),r=se.current,r&2)r=r&1|2,t.flags|=128;
else{
if(e!==null&&e.flags&128)e:for(e=t.child;
e!==null;
){
if(e.tag===13)e.memoizedState!==null&&B1(e,n,t);
else if(e.tag===19)B1(e,n,t);
else if(e.child!==null){
e.child.return=e,e=e.child;
continue
}
if(e===t)break e;
for(;
e.sibling===null;
){
if(e.return===null||e.return===t)break e;
e=e.return
}
e.sibling.return=e.return,e=e.sibling
}
r&=1
}
if(te(se,r),!(t.mode&1))t.memoizedState=null;
else switch(i){
case"forwards":for(n=t.child,i=null;
n!==null;
)e=n.alternate,e!==null&&Pa(e)===null&&(i=n),n=n.sibling;
n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),oc(t,!1,i,n,o);
break;
case"backwards":for(n=null,i=t.child,t.child=null;
i!==null;
){
if(e=i.alternate,e!==null&&Pa(e)===null){
t.child=i;
break
}
e=i.sibling,i.sibling=n,n=i,i=e
}
oc(t,!0,n,null,o);
break;
case"together":oc(t,!1,null,null,void 0);
break;
default:t.memoizedState=null
}
return t.child
}
function qs(e,t){
!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)
}
function sn(e,t,n){
if(e!==null&&(t.dependencies=e.dependencies),yr|=t.lanes,!(n&t.childLanes))return null;
if(e!==null&&t.child!==e.child)throw Error(I(153));
if(t.child!==null){
for(e=t.child,n=In(e,e.pendingProps),t.child=n,n.return=t;
e.sibling!==null;
)e=e.sibling,n=n.sibling=In(e,e.pendingProps),n.return=t;
n.sibling=null
}
return t.child
}
function ev(e,t,n){
switch(t.tag){
case 3:e2(t),mi();
break;
case 5:Am(t);
break;
case 1:Ue(t.type)&&xa(t);
break;
case 4:Fd(t,t.stateNode.containerInfo);
break;
case 10:var r=t.type._context,i=t.memoizedProps.value;
te(Ea,r._currentValue),r._currentValue=i;
break;
case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(te(se,se.current&1),t.flags|=128,null):n&t.child.childLanes?t2(e,t,n):(te(se,se.current&1),e=sn(e,t,n),e!==null?e.sibling:null);
te(se,se.current&1);
break;
case 19:if(r=(n&t.childLanes)!==0,e.flags&128){
if(r)return n2(e,t,n);
t.flags|=128
}
if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),te(se,se.current),r)break;
return null;
case 22:case 23:return t.lanes=0,Jm(e,t,n)
}
return sn(e,t,n)
}
var r2,bu,i2,o2;
r2=function(e,t){
for(var n=t.child;
n!==null;
){
if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);
else if(n.tag!==4&&n.child!==null){
n.child.return=n,n=n.child;
continue
}
if(n===t)break;
for(;
n.sibling===null;
){
if(n.return===null||n.return===t)return;
n=n.return
}
n.sibling.return=n.return,n=n.sibling
}

}
;
bu=function(){

}
;
i2=function(e,t,n,r){
var i=e.memoizedProps;
if(i!==r){
e=t.stateNode,cr(It.current);
var o=null;
switch(n){
case"input":i=Kc(e,i),r=Kc(e,r),o=[];
break;
case"select":i=ce({

}
,i,{
value:void 0
}
),r=ce({

}
,r,{
value:void 0
}
),o=[];
break;
case"textarea":i=qc(e,i),r=qc(e,r),o=[];
break;
default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ya)
}
Jc(n,r);
var s;
n=null;
for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){
var a=i[c];
for(s in a)a.hasOwnProperty(s)&&(n||(n={

}
),n[s]="")
}
else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Co.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));
for(c in r){
var l=r[c];
if(a=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){
for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={

}
),n[s]="");
for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={

}
),n[s]=l[s])
}
else n||(o||(o=[]),o.push(c,n)),n=l;
else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Co.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ne("scroll",e),o||a===l||(o=[])):(o=o||[]).push(c,l))
}
n&&(o=o||[]).push("style",n);
var c=o;
(t.updateQueue=c)&&(t.flags|=4)
}

}
;
o2=function(e,t,n,r){
n!==r&&(t.flags|=4)
}
;
function Ui(e,t){
if(!oe)switch(e.tailMode){
case"hidden":t=e.tail;
for(var n=null;
t!==null;
)t.alternate!==null&&(n=t),t=t.sibling;
n===null?e.tail=null:n.sibling=null;
break;
case"collapsed":n=e.tail;
for(var r=null;
n!==null;
)n.alternate!==null&&(r=n),n=n.sibling;
r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null
}

}
function ke(e){
var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;
if(t)for(var i=e.child;
i!==null;
)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;
else for(i=e.child;
i!==null;
)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;
return e.subtreeFlags|=r,e.childLanes=n,t
}
function tv(e,t,n){
var r=t.pendingProps;
switch(_d(t),t.tag){
case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(t),null;
case 1:return Ue(t.type)&&wa(),ke(t),null;
case 3:return r=t.stateNode,vi(),ie(He),ie(Ae),$d(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Cs(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,xt!==null&&(_u(xt),xt=null))),bu(e,t),ke(t),null;
case 5:Bd(t);
var i=cr(No.current);
if(n=t.type,e!==null&&t.stateNode!=null)i2(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);
else{
if(!r){
if(t.stateNode===null)throw Error(I(166));
return ke(t),null
}
if(e=cr(It.current),Cs(t)){
r=t.stateNode,n=t.type;
var o=t.memoizedProps;
switch(r[Rt]=t,r[zo]=o,e=(t.mode&1)!==0,n){
case"dialog":ne("cancel",r),ne("close",r);
break;
case"iframe":case"object":case"embed":ne("load",r);
break;
case"video":case"audio":for(i=0;
i<to.length;
i++)ne(to[i],r);
break;
case"source":ne("error",r);
break;
case"img":case"image":case"link":ne("error",r),ne("load",r);
break;
case"details":ne("toggle",r);
break;
case"input":qf(r,o),ne("invalid",r);
break;
case"select":r._wrapperState={
wasMultiple:!!o.multiple
}
,ne("invalid",r);
break;
case"textarea":Jf(r,o),ne("invalid",r)
}
Jc(n,o),i=null;
for(var s in o)if(o.hasOwnProperty(s)){
var a=o[s];
s==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&Es(r.textContent,a,e),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Es(r.textContent,a,e),i=["children",""+a]):Co.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&ne("scroll",r)
}
switch(n){
case"input":ms(r),Qf(r,o,!0);
break;
case"textarea":ms(r),Zf(r);
break;
case"select":case"option":break;
default:typeof o.onClick=="function"&&(r.onclick=ya)
}
r=i,t.updateQueue=r,r!==null&&(t.flags|=4)
}
else{
s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Rh(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{
is:r.is
}
):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Rt]=t,e[zo]=r,r2(e,t,!1,!1),t.stateNode=e;
e:{
switch(s=Zc(n,r),n){
case"dialog":ne("cancel",e),ne("close",e),i=r;
break;
case"iframe":case"object":case"embed":ne("load",e),i=r;
break;
case"video":case"audio":for(i=0;
i<to.length;
i++)ne(to[i],e);
i=r;
break;
case"source":ne("error",e),i=r;
break;
case"img":case"image":case"link":ne("error",e),ne("load",e),i=r;
break;
case"details":ne("toggle",e),i=r;
break;
case"input":qf(e,r),i=Kc(e,r),ne("invalid",e);
break;
case"option":i=r;
break;
case"select":e._wrapperState={
wasMultiple:!!r.multiple
}
,i=ce({

}
,r,{
value:void 0
}
),ne("invalid",e);
break;
case"textarea":Jf(e,r),i=qc(e,r),ne("invalid",e);
break;
default:i=r
}
Jc(n,i),a=i;
for(o in a)if(a.hasOwnProperty(o)){
var l=a[o];
o==="style"?Ih(e,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&_h(e,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&bo(e,l):typeof l=="number"&&bo(e,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Co.hasOwnProperty(o)?l!=null&&o==="onScroll"&&ne("scroll",e):l!=null&&yd(e,o,l,s))
}
switch(n){
case"input":ms(e),Qf(e,r,!1);
break;
case"textarea":ms(e),Zf(e);
break;
case"option":r.value!=null&&e.setAttribute("value",""+Fn(r.value));
break;
case"select":e.multiple=!!r.multiple,o=r.value,o!=null?ri(e,!!r.multiple,o,!1):r.defaultValue!=null&&ri(e,!!r.multiple,r.defaultValue,!0);
break;
default:typeof i.onClick=="function"&&(e.onclick=ya)
}
switch(n){
case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;
break e;
case"img":r=!0;
break e;
default:r=!1
}

}
r&&(t.flags|=4)
}
t.ref!==null&&(t.flags|=512,t.flags|=2097152)
}
return ke(t),null;
case 6:if(e&&t.stateNode!=null)o2(e,t,e.memoizedProps,r);
else{
if(typeof r!="string"&&t.stateNode===null)throw Error(I(166));
if(n=cr(No.current),cr(It.current),Cs(t)){
if(r=t.stateNode,n=t.memoizedProps,r[Rt]=t,(o=r.nodeValue!==n)&&(e=qe,e!==null))switch(e.tag){
case 3:Es(r.nodeValue,n,(e.mode&1)!==0);
break;
case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Es(r.nodeValue,n,(e.mode&1)!==0)
}
o&&(t.flags|=4)
}
else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Rt]=t,t.stateNode=r
}
return ke(t),null;
case 13:if(ie(se),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){
if(oe&&Xe!==null&&t.mode&1&&!(t.flags&128))Tm(),mi(),t.flags|=98560,o=!1;
else if(o=Cs(t),r!==null&&r.dehydrated!==null){
if(e===null){
if(!o)throw Error(I(318));
if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(I(317));
o[Rt]=t
}
else mi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;
ke(t),o=!1
}
else xt!==null&&(_u(xt),xt=null),o=!0;
if(!o)return t.flags&65536?t:null
}
return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||se.current&1?ye===0&&(ye=3):ef())),t.updateQueue!==null&&(t.flags|=4),ke(t),null);
case 4:return vi(),bu(e,t),e===null&&Ro(t.stateNode.containerInfo),ke(t),null;
case 10:return jd(t.type._context),ke(t),null;
case 17:return Ue(t.type)&&wa(),ke(t),null;
case 19:if(ie(se),o=t.memoizedState,o===null)return ke(t),null;
if(r=(t.flags&128)!==0,s=o.rendering,s===null)if(r)Ui(o,!1);
else{
if(ye!==0||e!==null&&e.flags&128)for(e=t.child;
e!==null;
){
if(s=Pa(e),s!==null){
for(t.flags|=128,Ui(o,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;
n!==null;
)o=n,e=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{
lanes:e.lanes,firstContext:e.firstContext
}
),n=n.sibling;
return te(se,se.current&1|2),t.child
}
e=e.sibling
}
o.tail!==null&&pe()>wi&&(t.flags|=128,r=!0,Ui(o,!1),t.lanes=4194304)
}
else{
if(!r)if(e=Pa(s),e!==null){
if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ui(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!oe)return ke(t),null
}
else 2*pe()-o.renderingStartTime>wi&&n!==1073741824&&(t.flags|=128,r=!0,Ui(o,!1),t.lanes=4194304);
o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)
}
return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=pe(),t.sibling=null,n=se.current,te(se,r?n&1|2:n&1),t):(ke(t),null);
case 22:case 23:return Zd(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ke&1073741824&&(ke(t),t.subtreeFlags&6&&(t.flags|=8192)):ke(t),null;
case 24:return null;
case 25:return null
}
throw Error(I(156,t.tag))
}
function nv(e,t){
switch(_d(t),t.tag){
case 1:return Ue(t.type)&&wa(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;
case 3:return vi(),ie(He),ie(Ae),$d(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;
case 5:return Bd(t),null;
case 13:if(ie(se),e=t.memoizedState,e!==null&&e.dehydrated!==null){
if(t.alternate===null)throw Error(I(340));
mi()
}
return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;
case 19:return ie(se),null;
case 4:return vi(),null;
case 10:return jd(t.type._context),null;
case 22:case 23:return Zd(),null;
case 24:return null;
default:return null
}

}
var ks=!1,Le=!1,rv=typeof WeakSet=="function"?WeakSet:Set,H=null;
function Qr(e,t){
var n=e.ref;
if(n!==null)if(typeof n=="function")try{
n(null)
}
catch(r){
ue(e,t,r)
}
else n.current=null
}
function Pu(e,t,n){
try{
n()
}
catch(r){
ue(e,t,r)
}

}
var $1=!1;
function iv(e,t){
if(cu=ma,e=cm(),Od(e)){
if("selectionStart"in e)var n={
start:e.selectionStart,end:e.selectionEnd
}
;
else e:{
n=(n=e.ownerDocument)&&n.defaultView||window;
var r=n.getSelection&&n.getSelection();
if(r&&r.rangeCount!==0){
n=r.anchorNode;
var i=r.anchorOffset,o=r.focusNode;
r=r.focusOffset;
try{
n.nodeType,o.nodeType
}
catch{
n=null;
break e
}
var s=0,a=-1,l=-1,c=0,u=0,d=e,h=null;
t:for(;
;
){
for(var p;
d!==n||i!==0&&d.nodeType!==3||(a=s+i),d!==o||r!==0&&d.nodeType!==3||(l=s+r),d.nodeType===3&&(s+=d.nodeValue.length),(p=d.firstChild)!==null;
)h=d,d=p;
for(;
;
){
if(d===e)break t;
if(h===n&&++c===i&&(a=s),h===o&&++u===r&&(l=s),(p=d.nextSibling)!==null)break;
d=h,h=d.parentNode
}
d=p
}
n=a===-1||l===-1?null:{
start:a,end:l
}

}
else n=null
}
n=n||{
start:0,end:0
}

}
else n=null;
for(uu={
focusedElem:e,selectionRange:n
}
,ma=!1,H=t;
H!==null;
)if(t=H,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,H=e;
else for(;
H!==null;
){
t=H;
try{
var v=t.alternate;
if(t.flags&1024)switch(t.tag){
case 0:case 11:case 15:break;
case 1:if(v!==null){
var y=v.memoizedProps,S=v.memoizedState,g=t.stateNode,f=g.getSnapshotBeforeUpdate(t.elementType===t.type?y:yt(t.type,y),S);
g.__reactInternalSnapshotBeforeUpdate=f
}
break;
case 3:var m=t.stateNode.containerInfo;
m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);
break;
case 5:case 6:case 4:case 17:break;
default:throw Error(I(163))
}

}
catch(w){
ue(t,t.return,w)
}
if(e=t.sibling,e!==null){
e.return=t.return,H=e;
break
}
H=t.return
}
return v=$1,$1=!1,v
}
function fo(e,t,n){
var r=t.updateQueue;
if(r=r!==null?r.lastEffect:null,r!==null){
var i=r=r.next;
do{
if((i.tag&e)===e){
var o=i.destroy;
i.destroy=void 0,o!==void 0&&Pu(t,n,o)
}
i=i.next
}
while(i!==r)
}

}
function al(e,t){
if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){
var n=t=t.next;
do{
if((n.tag&e)===e){
var r=n.create;
n.destroy=r()
}
n=n.next
}
while(n!==t)
}

}
function ku(e){
var t=e.ref;
if(t!==null){
var n=e.stateNode;
switch(e.tag){
case 5:e=n;
break;
default:e=n
}
typeof t=="function"?t(e):t.current=e
}

}
function s2(e){
var t=e.alternate;
t!==null&&(e.alternate=null,s2(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Rt],delete t[zo],delete t[pu],delete t[F5],delete t[B5])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null
}
function a2(e){
return e.tag===5||e.tag===3||e.tag===4
}
function H1(e){
e:for(;
;
){
for(;
e.sibling===null;
){
if(e.return===null||a2(e.return))return null;
e=e.return
}
for(e.sibling.return=e.return,e=e.sibling;
e.tag!==5&&e.tag!==6&&e.tag!==18;
){
if(e.flags&2||e.child===null||e.tag===4)continue e;
e.child.return=e,e=e.child
}
if(!(e.flags&2))return e.stateNode
}

}
function Lu(e,t,n){
var r=e.tag;
if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ya));
else if(r!==4&&(e=e.child,e!==null))for(Lu(e,t,n),e=e.sibling;
e!==null;
)Lu(e,t,n),e=e.sibling
}
function Au(e,t,n){
var r=e.tag;
if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);
else if(r!==4&&(e=e.child,e!==null))for(Au(e,t,n),e=e.sibling;
e!==null;
)Au(e,t,n),e=e.sibling
}
var Te=null,wt=!1;
function hn(e,t,n){
for(n=n.child;
n!==null;
)l2(e,t,n),n=n.sibling
}
function l2(e,t,n){
if(zt&&typeof zt.onCommitFiberUnmount=="function")try{
zt.onCommitFiberUnmount(Za,n)
}
catch{

}
switch(n.tag){
case 5:Le||Qr(n,t);
case 6:var r=Te,i=wt;
Te=null,hn(e,t,n),Te=r,wt=i,Te!==null&&(wt?(e=Te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Te.removeChild(n.stateNode));
break;
case 18:Te!==null&&(wt?(e=Te,n=n.stateNode,e.nodeType===8?Jl(e.parentNode,n):e.nodeType===1&&Jl(e,n),Ao(e)):Jl(Te,n.stateNode));
break;
case 4:r=Te,i=wt,Te=n.stateNode.containerInfo,wt=!0,hn(e,t,n),Te=r,wt=i;
break;
case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){
i=r=r.next;
do{
var o=i,s=o.destroy;
o=o.tag,s!==void 0&&(o&2||o&4)&&Pu(n,t,s),i=i.next
}
while(i!==r)
}
hn(e,t,n);
break;
case 1:if(!Le&&(Qr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{
r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()
}
catch(a){
ue(n,t,a)
}
hn(e,t,n);
break;
case 21:hn(e,t,n);
break;
case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,hn(e,t,n),Le=r):hn(e,t,n);
break;
default:hn(e,t,n)
}

}
function U1(e){
var t=e.updateQueue;
if(t!==null){
e.updateQueue=null;
var n=e.stateNode;
n===null&&(n=e.stateNode=new rv),t.forEach(function(r){
var i=pv.bind(null,e,r);
n.has(r)||(n.add(r),r.then(i,i))
}
)
}

}
function vt(e,t){
var n=t.deletions;
if(n!==null)for(var r=0;
r<n.length;
r++){
var i=n[r];
try{
var o=e,s=t,a=s;
e:for(;
a!==null;
){
switch(a.tag){
case 5:Te=a.stateNode,wt=!1;
break e;
case 3:Te=a.stateNode.containerInfo,wt=!0;
break e;
case 4:Te=a.stateNode.containerInfo,wt=!0;
break e
}
a=a.return
}
if(Te===null)throw Error(I(160));
l2(o,s,i),Te=null,wt=!1;
var l=i.alternate;
l!==null&&(l.return=null),i.return=null
}
catch(c){
ue(i,t,c)
}

}
if(t.subtreeFlags&12854)for(t=t.child;
t!==null;
)c2(t,e),t=t.sibling
}
function c2(e,t){
var n=e.alternate,r=e.flags;
switch(e.tag){
case 0:case 11:case 14:case 15:if(vt(t,e),At(e),r&4){
try{
fo(3,e,e.return),al(3,e)
}
catch(y){
ue(e,e.return,y)
}
try{
fo(5,e,e.return)
}
catch(y){
ue(e,e.return,y)
}

}
break;
case 1:vt(t,e),At(e),r&512&&n!==null&&Qr(n,n.return);
break;
case 5:if(vt(t,e),At(e),r&512&&n!==null&&Qr(n,n.return),e.flags&32){
var i=e.stateNode;
try{
bo(i,"")
}
catch(y){
ue(e,e.return,y)
}

}
if(r&4&&(i=e.stateNode,i!=null)){
var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,a=e.type,l=e.updateQueue;
if(e.updateQueue=null,l!==null)try{
a==="input"&&o.type==="radio"&&o.name!=null&&Mh(i,o),Zc(a,s);
var c=Zc(a,o);
for(s=0;
s<l.length;
s+=2){
var u=l[s],d=l[s+1];
u==="style"?Ih(i,d):u==="dangerouslySetInnerHTML"?_h(i,d):u==="children"?bo(i,d):yd(i,u,d,c)
}
switch(a){
case"input":Yc(i,o);
break;
case"textarea":Oh(i,o);
break;
case"select":var h=i._wrapperState.wasMultiple;
i._wrapperState.wasMultiple=!!o.multiple;
var p=o.value;
p!=null?ri(i,!!o.multiple,p,!1):h!==!!o.multiple&&(o.defaultValue!=null?ri(i,!!o.multiple,o.defaultValue,!0):ri(i,!!o.multiple,o.multiple?[]:"",!1))
}
i[zo]=o
}
catch(y){
ue(e,e.return,y)
}

}
break;
case 6:if(vt(t,e),At(e),r&4){
if(e.stateNode===null)throw Error(I(162));
i=e.stateNode,o=e.memoizedProps;
try{
i.nodeValue=o
}
catch(y){
ue(e,e.return,y)
}

}
break;
case 3:if(vt(t,e),At(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{
Ao(t.containerInfo)
}
catch(y){
ue(e,e.return,y)
}
break;
case 4:vt(t,e),At(e);
break;
case 13:vt(t,e),At(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Qd=pe())),r&4&&U1(e);
break;
case 22:if(u=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(c=Le)||u,vt(t,e),Le=c):vt(t,e),At(e),r&8192){
if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!u&&e.mode&1)for(H=e,u=e.child;
u!==null;
){
for(d=H=u;
H!==null;
){
switch(h=H,p=h.child,h.tag){
case 0:case 11:case 14:case 15:fo(4,h,h.return);
break;
case 1:Qr(h,h.return);
var v=h.stateNode;
if(typeof v.componentWillUnmount=="function"){
r=h,n=h.return;
try{
t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()
}
catch(y){
ue(r,n,y)
}

}
break;
case 5:Qr(h,h.return);
break;
case 22:if(h.memoizedState!==null){
G1(d);
continue
}

}
p!==null?(p.return=h,H=p):G1(d)
}
u=u.sibling
}
e:for(u=null,d=e;
;
){
if(d.tag===5){
if(u===null){
u=d;
try{
i=d.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=d.stateNode,l=d.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=zh("display",s))
}
catch(y){
ue(e,e.return,y)
}

}

}
else if(d.tag===6){
if(u===null)try{
d.stateNode.nodeValue=c?"":d.memoizedProps
}
catch(y){
ue(e,e.return,y)
}

}
else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){
d.child.return=d,d=d.child;
continue
}
if(d===e)break e;
for(;
d.sibling===null;
){
if(d.return===null||d.return===e)break e;
u===d&&(u=null),d=d.return
}
u===d&&(u=null),d.sibling.return=d.return,d=d.sibling
}

}
break;
case 19:vt(t,e),At(e),r&4&&U1(e);
break;
case 21:break;
default:vt(t,e),At(e)
}

}
function At(e){
var t=e.flags;
if(t&2){
try{
e:{
for(var n=e.return;
n!==null;
){
if(a2(n)){
var r=n;
break e
}
n=n.return
}
throw Error(I(160))
}
switch(r.tag){
case 5:var i=r.stateNode;
r.flags&32&&(bo(i,""),r.flags&=-33);
var o=H1(e);
Au(e,o,i);
break;
case 3:case 4:var s=r.stateNode.containerInfo,a=H1(e);
Lu(e,a,s);
break;
default:throw Error(I(161))
}

}
catch(l){
ue(e,e.return,l)
}
e.flags&=-3
}
t&4096&&(e.flags&=-4097)
}
function ov(e,t,n){
H=e,u2(e)
}
function u2(e,t,n){
for(var r=(e.mode&1)!==0;
H!==null;
){
var i=H,o=i.child;
if(i.tag===22&&r){
var s=i.memoizedState!==null||ks;
if(!s){
var a=i.alternate,l=a!==null&&a.memoizedState!==null||Le;
a=ks;
var c=Le;
if(ks=s,(Le=l)&&!c)for(H=i;
H!==null;
)s=H,l=s.child,s.tag===22&&s.memoizedState!==null?K1(i):l!==null?(l.return=s,H=l):K1(i);
for(;
o!==null;
)H=o,u2(o),o=o.sibling;
H=i,ks=a,Le=c
}
W1(e)
}
else i.subtreeFlags&8772&&o!==null?(o.return=i,H=o):W1(e)
}

}
function W1(e){
for(;
H!==null;
){
var t=H;
if(t.flags&8772){
var n=t.alternate;
try{
if(t.flags&8772)switch(t.tag){
case 0:case 11:case 15:Le||al(5,t);
break;
case 1:var r=t.stateNode;
if(t.flags&4&&!Le)if(n===null)r.componentDidMount();
else{
var i=t.elementType===t.type?n.memoizedProps:yt(t.type,n.memoizedProps);
r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)
}
var o=t.updateQueue;
o!==null&&L1(t,o,r);
break;
case 3:var s=t.updateQueue;
if(s!==null){
if(n=null,t.child!==null)switch(t.child.tag){
case 5:n=t.child.stateNode;
break;
case 1:n=t.child.stateNode
}
L1(t,s,n)
}
break;
case 5:var a=t.stateNode;
if(n===null&&t.flags&4){
n=a;
var l=t.memoizedProps;
switch(t.type){
case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();
break;
case"img":l.src&&(n.src=l.src)
}

}
break;
case 6:break;
case 4:break;
case 12:break;
case 13:if(t.memoizedState===null){
var c=t.alternate;
if(c!==null){
var u=c.memoizedState;
if(u!==null){
var d=u.dehydrated;
d!==null&&Ao(d)
}

}

}
break;
case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(I(163))
}
Le||t.flags&512&&ku(t)
}
catch(h){
ue(t,t.return,h)
}

}
if(t===e){
H=null;
break
}
if(n=t.sibling,n!==null){
n.return=t.return,H=n;
break
}
H=t.return
}

}
function G1(e){
for(;
H!==null;
){
var t=H;
if(t===e){
H=null;
break
}
var n=t.sibling;
if(n!==null){
n.return=t.return,H=n;
break
}
H=t.return
}

}
function K1(e){
for(;
H!==null;
){
var t=H;
try{
switch(t.tag){
case 0:case 11:case 15:var n=t.return;
try{
al(4,t)
}
catch(l){
ue(t,n,l)
}
break;
case 1:var r=t.stateNode;
if(typeof r.componentDidMount=="function"){
var i=t.return;
try{
r.componentDidMount()
}
catch(l){
ue(t,i,l)
}

}
var o=t.return;
try{
ku(t)
}
catch(l){
ue(t,o,l)
}
break;
case 5:var s=t.return;
try{
ku(t)
}
catch(l){
ue(t,s,l)
}

}

}
catch(l){
ue(t,t.return,l)
}
if(t===e){
H=null;
break
}
var a=t.sibling;
if(a!==null){
a.return=t.return,H=a;
break
}
H=t.return
}

}
var sv=Math.ceil,Aa=ln.ReactCurrentDispatcher,Xd=ln.ReactCurrentOwner,ft=ln.ReactCurrentBatchConfig,Q=0,Se=null,me=null,Ee=0,Ke=0,Jr=Kn(0),ye=0,Fo=null,yr=0,ll=0,qd=0,po=null,Fe=null,Qd=0,wi=1/0,Kt=null,Ma=!1,Mu=null,_n=null,Ls=!1,Cn=null,Oa=0,ho=0,Ou=null,Qs=-1,Js=0;
function Ne(){
return Q&6?pe():Qs!==-1?Qs:Qs=pe()
}
function zn(e){
return e.mode&1?Q&2&&Ee!==0?Ee&-Ee:H5.transition!==null?(Js===0&&(Js=Kh()),Js):(e=Z,e!==0||(e=window.event,e=e===void 0?16:em(e.type)),e):1
}
function Ct(e,t,n,r){
if(50<ho)throw ho=0,Ou=null,Error(I(185));
Yo(e,n,r),(!(Q&2)||e!==Se)&&(e===Se&&(!(Q&2)&&(ll|=n),ye===4&&Tn(e,Ee)),We(e,r),n===1&&Q===0&&!(t.mode&1)&&(wi=pe()+500,il&&Yn()))
}
function We(e,t){
var n=e.callbackNode;
H4(e,t);
var r=ha(e,e===Se?Ee:0);
if(r===0)n!==null&&n1(n),e.callbackNode=null,e.callbackPriority=0;
else if(t=r&-r,e.callbackPriority!==t){
if(n!=null&&n1(n),t===1)e.tag===0?$5(Y1.bind(null,e)):wm(Y1.bind(null,e)),D5(function(){
!(Q&6)&&Yn()
}
),n=null;
else{
switch(Yh(r)){
case 1:n=Ed;
break;
case 4:n=Wh;
break;
case 16:n=pa;
break;
case 536870912:n=Gh;
break;
default:n=pa
}
n=y2(n,d2.bind(null,e))
}
e.callbackPriority=t,e.callbackNode=n
}

}
function d2(e,t){
if(Qs=-1,Js=0,Q&6)throw Error(I(327));
var n=e.callbackNode;
if(li()&&e.callbackNode!==n)return null;
var r=ha(e,e===Se?Ee:0);
if(r===0)return null;
if(r&30||r&e.expiredLanes||t)t=Ra(e,r);
else{
t=r;
var i=Q;
Q|=2;
var o=p2();
(Se!==e||Ee!==t)&&(Kt=null,wi=pe()+500,dr(e,t));
do try{
cv();
break
}
catch(a){
f2(e,a)
}
while(1);
Nd(),Aa.current=o,Q=i,me!==null?t=0:(Se=null,Ee=0,t=ye)
}
if(t!==0){
if(t===2&&(i=iu(e),i!==0&&(r=i,t=Ru(e,i))),t===1)throw n=Fo,dr(e,0),Tn(e,r),We(e,pe()),n;
if(t===6)Tn(e,r);
else{
if(i=e.current.alternate,!(r&30)&&!av(i)&&(t=Ra(e,r),t===2&&(o=iu(e),o!==0&&(r=o,t=Ru(e,o))),t===1))throw n=Fo,dr(e,0),Tn(e,r),We(e,pe()),n;
switch(e.finishedWork=i,e.finishedLanes=r,t){
case 0:case 1:throw Error(I(345));
case 2:nr(e,Fe,Kt);
break;
case 3:if(Tn(e,r),(r&130023424)===r&&(t=Qd+500-pe(),10<t)){
if(ha(e,0)!==0)break;
if(i=e.suspendedLanes,(i&r)!==r){
Ne(),e.pingedLanes|=e.suspendedLanes&i;
break
}
e.timeoutHandle=fu(nr.bind(null,e,Fe,Kt),t);
break
}
nr(e,Fe,Kt);
break;
case 4:if(Tn(e,r),(r&4194240)===r)break;
for(t=e.eventTimes,i=-1;
0<r;
){
var s=31-Et(r);
o=1<<s,s=t[s],s>i&&(i=s),r&=~o
}
if(r=i,r=pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*sv(r/1960))-r,10<r){
e.timeoutHandle=fu(nr.bind(null,e,Fe,Kt),r);
break
}
nr(e,Fe,Kt);
break;
case 5:nr(e,Fe,Kt);
break;
default:throw Error(I(329))
}

}

}
return We(e,pe()),e.callbackNode===n?d2.bind(null,e):null
}
function Ru(e,t){
var n=po;
return e.current.memoizedState.isDehydrated&&(dr(e,t).flags|=256),e=Ra(e,t),e!==2&&(t=Fe,Fe=n,t!==null&&_u(t)),e
}
function _u(e){
Fe===null?Fe=e:Fe.push.apply(Fe,e)
}
function av(e){
for(var t=e;
;
){
if(t.flags&16384){
var n=t.updateQueue;
if(n!==null&&(n=n.stores,n!==null))for(var r=0;
r<n.length;
r++){
var i=n[r],o=i.getSnapshot;
i=i.value;
try{
if(!bt(o(),i))return!1
}
catch{
return!1
}

}

}
if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;
else{
if(t===e)break;
for(;
t.sibling===null;
){
if(t.return===null||t.return===e)return!0;
t=t.return
}
t.sibling.return=t.return,t=t.sibling
}

}
return!0
}
function Tn(e,t){
for(t&=~qd,t&=~ll,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;
0<t;
){
var n=31-Et(t),r=1<<n;
e[n]=-1,t&=~r
}

}
function Y1(e){
if(Q&6)throw Error(I(327));
li();
var t=ha(e,0);
if(!(t&1))return We(e,pe()),null;
var n=Ra(e,t);
if(e.tag!==0&&n===2){
var r=iu(e);
r!==0&&(t=r,n=Ru(e,r))
}
if(n===1)throw n=Fo,dr(e,0),Tn(e,t),We(e,pe()),n;
if(n===6)throw Error(I(345));
return e.finishedWork=e.current.alternate,e.finishedLanes=t,nr(e,Fe,Kt),We(e,pe()),null
}
function Jd(e,t){
var n=Q;
Q|=1;
try{
return e(t)
}
finally{
Q=n,Q===0&&(wi=pe()+500,il&&Yn())
}

}
function wr(e){
Cn!==null&&Cn.tag===0&&!(Q&6)&&li();
var t=Q;
Q|=1;
var n=ft.transition,r=Z;
try{
if(ft.transition=null,Z=1,e)return e()
}
finally{
Z=r,ft.transition=n,Q=t,!(Q&6)&&Yn()
}

}
function Zd(){
Ke=Jr.current,ie(Jr)
}
function dr(e,t){
e.finishedWork=null,e.finishedLanes=0;
var n=e.timeoutHandle;
if(n!==-1&&(e.timeoutHandle=-1,j5(n)),me!==null)for(n=me.return;
n!==null;
){
var r=n;
switch(_d(r),r.tag){
case 1:r=r.type.childContextTypes,r!=null&&wa();
break;
case 3:vi(),ie(He),ie(Ae),$d();
break;
case 5:Bd(r);
break;
case 4:vi();
break;
case 13:ie(se);
break;
case 19:ie(se);
break;
case 10:jd(r.type._context);
break;
case 22:case 23:Zd()
}
n=n.return
}
if(Se=e,me=e=In(e.current,null),Ee=Ke=t,ye=0,Fo=null,qd=ll=yr=0,Fe=po=null,lr!==null){
for(t=0;
t<lr.length;
t++)if(n=lr[t],r=n.interleaved,r!==null){
n.interleaved=null;
var i=r.next,o=n.pending;
if(o!==null){
var s=o.next;
o.next=i,r.next=s
}
n.pending=r
}
lr=null
}
return e
}
function f2(e,t){
do{
var n=me;
try{
if(Nd(),Ys.current=La,ka){
for(var r=le.memoizedState;
r!==null;
){
var i=r.queue;
i!==null&&(i.pending=null),r=r.next
}
ka=!1
}
if(vr=0,xe=ve=le=null,uo=!1,jo=0,Xd.current=null,n===null||n.return===null){
ye=1,Fo=t,me=null;
break
}
e:{
var o=e,s=n.return,a=n,l=t;
if(t=Ee,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){
var c=l,u=a,d=u.tag;
if(!(u.mode&1)&&(d===0||d===11||d===15)){
var h=u.alternate;
h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)
}
var p=I1(s);
if(p!==null){
p.flags&=-257,N1(p,s,a,o,t),p.mode&1&&z1(o,c,t),t=p,l=c;
var v=t.updateQueue;
if(v===null){
var y=new Set;
y.add(l),t.updateQueue=y
}
else v.add(l);
break e
}
else{
if(!(t&1)){
z1(o,c,t),ef();
break e
}
l=Error(I(426))
}

}
else if(oe&&a.mode&1){
var S=I1(s);
if(S!==null){
!(S.flags&65536)&&(S.flags|=256),N1(S,s,a,o,t),zd(yi(l,a));
break e
}

}
o=l=yi(l,a),ye!==4&&(ye=2),po===null?po=[o]:po.push(o),o=s;
do{
switch(o.tag){
case 3:o.flags|=65536,t&=-t,o.lanes|=t;
var g=Xm(o,l,t);
k1(o,g);
break e;
case 1:a=l;
var f=o.type,m=o.stateNode;
if(!(o.flags&128)&&(typeof f.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(_n===null||!_n.has(m)))){
o.flags|=65536,t&=-t,o.lanes|=t;
var w=qm(o,a,t);
k1(o,w);
break e
}

}
o=o.return
}
while(o!==null)
}
m2(n)
}
catch(T){
t=T,me===n&&n!==null&&(me=n=n.return);
continue
}
break
}
while(1)
}
function p2(){
var e=Aa.current;
return Aa.current=La,e===null?La:e
}
function ef(){
(ye===0||ye===3||ye===2)&&(ye=4),Se===null||!(yr&268435455)&&!(ll&268435455)||Tn(Se,Ee)
}
function Ra(e,t){
var n=Q;
Q|=2;
var r=p2();
(Se!==e||Ee!==t)&&(Kt=null,dr(e,t));
do try{
lv();
break
}
catch(i){
f2(e,i)
}
while(1);
if(Nd(),Q=n,Aa.current=r,me!==null)throw Error(I(261));
return Se=null,Ee=0,ye
}
function lv(){
for(;
me!==null;
)h2(me)
}
function cv(){
for(;
me!==null&&!z4();
)h2(me)
}
function h2(e){
var t=v2(e.alternate,e,Ke);
e.memoizedProps=e.pendingProps,t===null?m2(e):me=t,Xd.current=null
}
function m2(e){
var t=e;
do{
var n=t.alternate;
if(e=t.return,t.flags&32768){
if(n=nv(n,t),n!==null){
n.flags&=32767,me=n;
return
}
if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;
else{
ye=6,me=null;
return
}

}
else if(n=tv(n,t,Ke),n!==null){
me=n;
return
}
if(t=t.sibling,t!==null){
me=t;
return
}
me=t=e
}
while(t!==null);
ye===0&&(ye=5)
}
function nr(e,t,n){
var r=Z,i=ft.transition;
try{
ft.transition=null,Z=1,uv(e,t,n,r)
}
finally{
ft.transition=i,Z=r
}
return null
}
function uv(e,t,n,r){
do li();
while(Cn!==null);
if(Q&6)throw Error(I(327));
n=e.finishedWork;
var i=e.finishedLanes;
if(n===null)return null;
if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(I(177));
e.callbackNode=null,e.callbackPriority=0;
var o=n.lanes|n.childLanes;
if(U4(e,o),e===Se&&(me=Se=null,Ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ls||(Ls=!0,y2(pa,function(){
return li(),null
}
)),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){
o=ft.transition,ft.transition=null;
var s=Z;
Z=1;
var a=Q;
Q|=4,Xd.current=null,iv(e,n),c2(n,e),M5(uu),ma=!!cu,uu=cu=null,e.current=n,ov(n),I4(),Q=a,Z=s,ft.transition=o
}
else e.current=n;
if(Ls&&(Ls=!1,Cn=e,Oa=i),o=e.pendingLanes,o===0&&(_n=null),D4(n.stateNode),We(e,pe()),t!==null)for(r=e.onRecoverableError,n=0;
n<t.length;
n++)i=t[n],r(i.value,{
componentStack:i.stack,digest:i.digest
}
);
if(Ma)throw Ma=!1,e=Mu,Mu=null,e;
return Oa&1&&e.tag!==0&&li(),o=e.pendingLanes,o&1?e===Ou?ho++:(ho=0,Ou=e):ho=0,Yn(),null
}
function li(){
if(Cn!==null){
var e=Yh(Oa),t=ft.transition,n=Z;
try{
if(ft.transition=null,Z=16>e?16:e,Cn===null)var r=!1;
else{
if(e=Cn,Cn=null,Oa=0,Q&6)throw Error(I(331));
var i=Q;
for(Q|=4,H=e.current;
H!==null;
){
var o=H,s=o.child;
if(H.flags&16){
var a=o.deletions;
if(a!==null){
for(var l=0;
l<a.length;
l++){
var c=a[l];
for(H=c;
H!==null;
){
var u=H;
switch(u.tag){
case 0:case 11:case 15:fo(8,u,o)
}
var d=u.child;
if(d!==null)d.return=u,H=d;
else for(;
H!==null;
){
u=H;
var h=u.sibling,p=u.return;
if(s2(u),u===c){
H=null;
break
}
if(h!==null){
h.return=p,H=h;
break
}
H=p
}

}

}
var v=o.alternate;
if(v!==null){
var y=v.child;
if(y!==null){
v.child=null;
do{
var S=y.sibling;
y.sibling=null,y=S
}
while(y!==null)
}

}
H=o
}

}
if(o.subtreeFlags&2064&&s!==null)s.return=o,H=s;
else e:for(;
H!==null;
){
if(o=H,o.flags&2048)switch(o.tag){
case 0:case 11:case 15:fo(9,o,o.return)
}
var g=o.sibling;
if(g!==null){
g.return=o.return,H=g;
break e
}
H=o.return
}

}
var f=e.current;
for(H=f;
H!==null;
){
s=H;
var m=s.child;
if(s.subtreeFlags&2064&&m!==null)m.return=s,H=m;
else e:for(s=f;
H!==null;
){
if(a=H,a.flags&2048)try{
switch(a.tag){
case 0:case 11:case 15:al(9,a)
}

}
catch(T){
ue(a,a.return,T)
}
if(a===s){
H=null;
break e
}
var w=a.sibling;
if(w!==null){
w.return=a.return,H=w;
break e
}
H=a.return
}

}
if(Q=i,Yn(),zt&&typeof zt.onPostCommitFiberRoot=="function")try{
zt.onPostCommitFiberRoot(Za,e)
}
catch{

}
r=!0
}
return r
}
finally{
Z=n,ft.transition=t
}

}
return!1
}
function X1(e,t,n){
t=yi(n,t),t=Xm(e,t,1),e=Rn(e,t,1),t=Ne(),e!==null&&(Yo(e,1,t),We(e,t))
}
function ue(e,t,n){
if(e.tag===3)X1(e,e,n);
else for(;
t!==null;
){
if(t.tag===3){
X1(t,e,n);
break
}
else if(t.tag===1){
var r=t.stateNode;
if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(_n===null||!_n.has(r))){
e=yi(n,e),e=qm(t,e,1),t=Rn(t,e,1),e=Ne(),t!==null&&(Yo(t,1,e),We(t,e));
break
}

}
t=t.return
}

}
function dv(e,t,n){
var r=e.pingCache;
r!==null&&r.delete(t),t=Ne(),e.pingedLanes|=e.suspendedLanes&n,Se===e&&(Ee&n)===n&&(ye===4||ye===3&&(Ee&130023424)===Ee&&500>pe()-Qd?dr(e,0):qd|=n),We(e,t)
}
function g2(e,t){
t===0&&(e.mode&1?(t=ys,ys<<=1,!(ys&130023424)&&(ys=4194304)):t=1);
var n=Ne();
e=on(e,t),e!==null&&(Yo(e,t,n),We(e,n))
}
function fv(e){
var t=e.memoizedState,n=0;
t!==null&&(n=t.retryLane),g2(e,n)
}
function pv(e,t){
var n=0;
switch(e.tag){
case 13:var r=e.stateNode,i=e.memoizedState;
i!==null&&(n=i.retryLane);
break;
case 19:r=e.stateNode;
break;
default:throw Error(I(314))
}
r!==null&&r.delete(t),g2(e,n)
}
var v2;
v2=function(e,t,n){
if(e!==null)if(e.memoizedProps!==t.pendingProps||He.current)Be=!0;
else{
if(!(e.lanes&n)&&!(t.flags&128))return Be=!1,ev(e,t,n);
Be=!!(e.flags&131072)
}
else Be=!1,oe&&t.flags&1048576&&xm(t,Ta,t.index);
switch(t.lanes=0,t.tag){
case 2:var r=t.type;
qs(e,t),e=t.pendingProps;
var i=hi(t,Ae.current);
ai(t,n),i=Ud(null,t,r,e,i,n);
var o=Wd();
return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ue(r)?(o=!0,xa(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Vd(t),i.updater=ol,t.stateNode=i,i._reactInternals=t,wu(t,r,e,n),t=Tu(null,t,r,!0,o,n)):(t.tag=0,oe&&o&&Rd(t),Ie(null,t,i,n),t=t.child),t;
case 16:r=t.elementType;
e:{
switch(qs(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=mv(r),e=yt(r,e),i){
case 0:t=Su(null,t,r,e,n);
break e;
case 1:t=V1(null,t,r,e,n);
break e;
case 11:t=j1(null,t,r,e,n);
break e;
case 14:t=D1(null,t,r,yt(r.type,e),n);
break e
}
throw Error(I(306,r,""))
}
return t;
case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:yt(r,i),Su(e,t,r,i,n);
case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:yt(r,i),V1(e,t,r,i,n);
case 3:e:{
if(e2(t),e===null)throw Error(I(387));
r=t.pendingProps,o=t.memoizedState,i=o.element,Cm(e,t),ba(t,r,null,n);
var s=t.memoizedState;
if(r=s.element,o.isDehydrated)if(o={
element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions
}
,t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){
i=yi(Error(I(423)),t),t=F1(e,t,r,n,i);
break e
}
else if(r!==i){
i=yi(Error(I(424)),t),t=F1(e,t,r,n,i);
break e
}
else for(Xe=On(t.stateNode.containerInfo.firstChild),qe=t,oe=!0,xt=null,n=Lm(t,null,r,n),t.child=n;
n;
)n.flags=n.flags&-3|4096,n=n.sibling;
else{
if(mi(),r===i){
t=sn(e,t,n);
break e
}
Ie(e,t,r,n)
}
t=t.child
}
return t;
case 5:return Am(t),e===null&&gu(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,s=i.children,du(r,i)?s=null:o!==null&&du(r,o)&&(t.flags|=32),Zm(e,t),Ie(e,t,s,n),t.child;
case 6:return e===null&&gu(t),null;
case 13:return t2(e,t,n);
case 4:return Fd(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=gi(t,null,r,n):Ie(e,t,r,n),t.child;
case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:yt(r,i),j1(e,t,r,i,n);
case 7:return Ie(e,t,t.pendingProps,n),t.child;
case 8:return Ie(e,t,t.pendingProps.children,n),t.child;
case 12:return Ie(e,t,t.pendingProps.children,n),t.child;
case 10:e:{
if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,te(Ea,r._currentValue),r._currentValue=s,o!==null)if(bt(o.value,s)){
if(o.children===i.children&&!He.current){
t=sn(e,t,n);
break e
}

}
else for(o=t.child,o!==null&&(o.return=t);
o!==null;
){
var a=o.dependencies;
if(a!==null){
s=o.child;
for(var l=a.firstContext;
l!==null;
){
if(l.context===r){
if(o.tag===1){
l=en(-1,n&-n),l.tag=2;
var c=o.updateQueue;
if(c!==null){
c=c.shared;
var u=c.pending;
u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l
}

}
o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),vu(o.return,n,t),a.lanes|=n;
break
}
l=l.next
}

}
else if(o.tag===10)s=o.type===t.type?null:o.child;
else if(o.tag===18){
if(s=o.return,s===null)throw Error(I(341));
s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),vu(s,n,t),s=o.sibling
}
else s=o.child;
if(s!==null)s.return=o;
else for(s=o;
s!==null;
){
if(s===t){
s=null;
break
}
if(o=s.sibling,o!==null){
o.return=s.return,s=o;
break
}
s=s.return
}
o=s
}
Ie(e,t,i.children,n),t=t.child
}
return t;
case 9:return i=t.type,r=t.pendingProps.children,ai(t,n),i=pt(i),r=r(i),t.flags|=1,Ie(e,t,r,n),t.child;
case 14:return r=t.type,i=yt(r,t.pendingProps),i=yt(r.type,i),D1(e,t,r,i,n);
case 15:return Qm(e,t,t.type,t.pendingProps,n);
case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:yt(r,i),qs(e,t),t.tag=1,Ue(r)?(e=!0,xa(t)):e=!1,ai(t,n),Pm(t,r,i),wu(t,r,i,n),Tu(null,t,r,!0,e,n);
case 19:return n2(e,t,n);
case 22:return Jm(e,t,n)
}
throw Error(I(156,t.tag))
}
;
function y2(e,t){
return Uh(e,t)
}
function hv(e,t,n,r){
this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null
}
function dt(e,t,n,r){
return new hv(e,t,n,r)
}
function tf(e){
return e=e.prototype,!(!e||!e.isReactComponent)
}
function mv(e){
if(typeof e=="function")return tf(e)?1:0;
if(e!=null){
if(e=e.$$typeof,e===xd)return 11;
if(e===Sd)return 14
}
return 2
}
function In(e,t){
var n=e.alternate;
return n===null?(n=dt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{
lanes:t.lanes,firstContext:t.firstContext
}
,n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n
}
function Zs(e,t,n,r,i,o){
var s=2;
if(r=e,typeof e=="function")tf(e)&&(s=1);
else if(typeof e=="string")s=5;
else e:switch(e){
case $r:return fr(n.children,i,o,t);
case wd:s=8,i|=8;
break;
case Hc:return e=dt(12,n,t,i|2),e.elementType=Hc,e.lanes=o,e;
case Uc:return e=dt(13,n,t,i),e.elementType=Uc,e.lanes=o,e;
case Wc:return e=dt(19,n,t,i),e.elementType=Wc,e.lanes=o,e;
case kh:return cl(n,i,o,t);
default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){
case bh:s=10;
break e;
case Ph:s=9;
break e;
case xd:s=11;
break e;
case Sd:s=14;
break e;
case yn:s=16,r=null;
break e
}
throw Error(I(130,e==null?e:typeof e,""))
}
return t=dt(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t
}
function fr(e,t,n,r){
return e=dt(7,e,r,t),e.lanes=n,e
}
function cl(e,t,n,r){
return e=dt(22,e,r,t),e.elementType=kh,e.lanes=n,e.stateNode={
isHidden:!1
}
,e
}
function sc(e,t,n){
return e=dt(6,e,null,t),e.lanes=n,e
}
function ac(e,t,n){
return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={
containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation
}
,t
}
function gv(e,t,n,r,i){
this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Bl(0),this.expirationTimes=Bl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null
}
function nf(e,t,n,r,i,o,s,a,l){
return e=new gv(e,t,n,a,l),t===1?(t=1,o===!0&&(t|=8)):t=0,o=dt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={
element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null
}
,Vd(o),e
}
function vv(e,t,n){
var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;
return{
$$typeof:Br,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n
}

}
function w2(e){
if(!e)return Bn;
e=e._reactInternals;
e:{
if(br(e)!==e||e.tag!==1)throw Error(I(170));
var t=e;
do{
switch(t.tag){
case 3:t=t.stateNode.context;
break e;
case 1:if(Ue(t.type)){
t=t.stateNode.__reactInternalMemoizedMergedChildContext;
break e
}

}
t=t.return
}
while(t!==null);
throw Error(I(171))
}
if(e.tag===1){
var n=e.type;
if(Ue(n))return ym(e,n,t)
}
return t
}
function x2(e,t,n,r,i,o,s,a,l){
return e=nf(n,r,!0,e,i,o,s,a,l),e.context=w2(null),n=e.current,r=Ne(),i=zn(n),o=en(r,i),o.callback=t??null,Rn(n,o,i),e.current.lanes=i,Yo(e,i,r),We(e,r),e
}
function ul(e,t,n,r){
var i=t.current,o=Ne(),s=zn(i);
return n=w2(n),t.context===null?t.context=n:t.pendingContext=n,t=en(o,s),t.payload={
element:e
}
,r=r===void 0?null:r,r!==null&&(t.callback=r),e=Rn(i,t,s),e!==null&&(Ct(e,i,s,o),Ks(e,i,s)),s
}
function _a(e){
if(e=e.current,!e.child)return null;
switch(e.child.tag){
case 5:return e.child.stateNode;
default:return e.child.stateNode
}

}
function q1(e,t){
if(e=e.memoizedState,e!==null&&e.dehydrated!==null){
var n=e.retryLane;
e.retryLane=n!==0&&n<t?n:t
}

}
function rf(e,t){
q1(e,t),(e=e.alternate)&&q1(e,t)
}
function yv(){
return null
}
var S2=typeof reportError=="function"?reportError:function(e){
console.error(e)
}
;
function of(e){
this._internalRoot=e
}
dl.prototype.render=of.prototype.render=function(e){
var t=this._internalRoot;
if(t===null)throw Error(I(409));
ul(e,t,null,null)
}
;
dl.prototype.unmount=of.prototype.unmount=function(){
var e=this._internalRoot;
if(e!==null){
this._internalRoot=null;
var t=e.containerInfo;
wr(function(){
ul(null,e,null,null)
}
),t[rn]=null
}

}
;
function dl(e){
this._internalRoot=e
}
dl.prototype.unstable_scheduleHydration=function(e){
if(e){
var t=Qh();
e={
blockedOn:null,target:e,priority:t
}
;
for(var n=0;
n<Sn.length&&t!==0&&t<Sn[n].priority;
n++);
Sn.splice(n,0,e),n===0&&Zh(e)
}

}
;
function sf(e){
return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)
}
function fl(e){
return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))
}
function Q1(){

}
function wv(e,t,n,r,i){
if(i){
if(typeof r=="function"){
var o=r;
r=function(){
var c=_a(s);
o.call(c)
}

}
var s=x2(t,r,e,0,null,!1,!1,"",Q1);
return e._reactRootContainer=s,e[rn]=s.current,Ro(e.nodeType===8?e.parentNode:e),wr(),s
}
for(;
i=e.lastChild;
)e.removeChild(i);
if(typeof r=="function"){
var a=r;
r=function(){
var c=_a(l);
a.call(c)
}

}
var l=nf(e,0,!1,null,null,!1,!1,"",Q1);
return e._reactRootContainer=l,e[rn]=l.current,Ro(e.nodeType===8?e.parentNode:e),wr(function(){
ul(t,l,n,r)
}
),l
}
function pl(e,t,n,r,i){
var o=n._reactRootContainer;
if(o){
var s=o;
if(typeof i=="function"){
var a=i;
i=function(){
var l=_a(s);
a.call(l)
}

}
ul(t,s,e,i)
}
else s=wv(n,t,e,i,r);
return _a(s)
}
Xh=function(e){
switch(e.tag){
case 3:var t=e.stateNode;
if(t.current.memoizedState.isDehydrated){
var n=eo(t.pendingLanes);
n!==0&&(Cd(t,n|1),We(t,pe()),!(Q&6)&&(wi=pe()+500,Yn()))
}
break;
case 13:wr(function(){
var r=on(e,1);
if(r!==null){
var i=Ne();
Ct(r,e,1,i)
}

}
),rf(e,1)
}

}
;
bd=function(e){
if(e.tag===13){
var t=on(e,134217728);
if(t!==null){
var n=Ne();
Ct(t,e,134217728,n)
}
rf(e,134217728)
}

}
;
qh=function(e){
if(e.tag===13){
var t=zn(e),n=on(e,t);
if(n!==null){
var r=Ne();
Ct(n,e,t,r)
}
rf(e,t)
}

}
;
Qh=function(){
return Z
}
;
Jh=function(e,t){
var n=Z;
try{
return Z=e,t()
}
finally{
Z=n
}

}
;
tu=function(e,t,n){
switch(t){
case"input":if(Yc(e,n),t=n.name,n.type==="radio"&&t!=null){
for(n=e;
n.parentNode;
)n=n.parentNode;
for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;
t<n.length;
t++){
var r=n[t];
if(r!==e&&r.form===e.form){
var i=rl(r);
if(!i)throw Error(I(90));
Ah(r),Yc(r,i)
}

}

}
break;
case"textarea":Oh(e,n);
break;
case"select":t=n.value,t!=null&&ri(e,!!n.multiple,t,!1)
}

}
;
Dh=Jd;
Vh=wr;
var xv={
usingClientEntryPoint:!1,Events:[qo,Gr,rl,Nh,jh,Jd]
}
,Wi={
findFiberByHostInstance:ar,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"
}
,Sv={
bundleType:Wi.bundleType,version:Wi.version,rendererPackageName:Wi.rendererPackageName,rendererConfig:Wi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ln.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){
return e=$h(e),e===null?null:e.stateNode
}
,findFiberByHostInstance:Wi.findFiberByHostInstance||yv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"
}
;
if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){
var As=__REACT_DEVTOOLS_GLOBAL_HOOK__;
if(!As.isDisabled&&As.supportsFiber)try{
Za=As.inject(Sv),zt=As
}
catch{

}

}
et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xv;
et.createPortal=function(e,t){
var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;
if(!sf(t))throw Error(I(200));
return vv(e,t,null,n)
}
;
et.createRoot=function(e,t){
if(!sf(e))throw Error(I(299));
var n=!1,r="",i=S2;
return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=nf(e,1,!1,null,null,n,!1,r,i),e[rn]=t.current,Ro(e.nodeType===8?e.parentNode:e),new of(t)
}
;
et.findDOMNode=function(e){
if(e==null)return null;
if(e.nodeType===1)return e;
var t=e._reactInternals;
if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));
return e=$h(t),e=e===null?null:e.stateNode,e
}
;
et.flushSync=function(e){
return wr(e)
}
;
et.hydrate=function(e,t,n){
if(!fl(t))throw Error(I(200));
return pl(null,e,t,!0,n)
}
;
et.hydrateRoot=function(e,t,n){
if(!sf(e))throw Error(I(405));
var r=n!=null&&n.hydratedSources||null,i=!1,o="",s=S2;
if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=x2(t,null,e,1,n??null,i,!1,o,s),e[rn]=t.current,Ro(e),r)for(e=0;
e<r.length;
e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);
return new dl(t)
}
;
et.render=function(e,t,n){
if(!fl(t))throw Error(I(200));
return pl(null,e,t,!1,n)
}
;
et.unmountComponentAtNode=function(e){
if(!fl(e))throw Error(I(40));
return e._reactRootContainer?(wr(function(){
pl(null,null,e,!1,function(){
e._reactRootContainer=null,e[rn]=null
}
)
}
),!0):!1
}
;
et.unstable_batchedUpdates=Jd;
et.unstable_renderSubtreeIntoContainer=function(e,t,n,r){
if(!fl(n))throw Error(I(200));
if(e==null||e._reactInternals===void 0)throw Error(I(38));
return pl(e,t,n,!1,r)
}
;
et.version="18.2.0-next-9e3b772b8-20220608";
function T2(){
if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{
__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T2)
}
catch(e){
console.error(e)
}

}
T2(),xh.exports=et;
var Tv=xh.exports,J1=Tv;
Bc.createRoot=J1.createRoot,Bc.hydrateRoot=J1.hydrateRoot;
var Ev=typeof Element<"u",Cv=typeof Map=="function",bv=typeof Set=="function",Pv=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;
function ea(e,t){
if(e===t)return!0;
if(e&&t&&typeof e=="object"&&typeof t=="object"){
if(e.constructor!==t.constructor)return!1;
var n,r,i;
if(Array.isArray(e)){
if(n=e.length,n!=t.length)return!1;
for(r=n;
r--!==0;
)if(!ea(e[r],t[r]))return!1;
return!0
}
var o;
if(Cv&&e instanceof Map&&t instanceof Map){
if(e.size!==t.size)return!1;
for(o=e.entries();
!(r=o.next()).done;
)if(!t.has(r.value[0]))return!1;
for(o=e.entries();
!(r=o.next()).done;
)if(!ea(r.value[1],t.get(r.value[0])))return!1;
return!0
}
if(bv&&e instanceof Set&&t instanceof Set){
if(e.size!==t.size)return!1;
for(o=e.entries();
!(r=o.next()).done;
)if(!t.has(r.value[0]))return!1;
return!0
}
if(Pv&&ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){
if(n=e.length,n!=t.length)return!1;
for(r=n;
r--!==0;
)if(e[r]!==t[r])return!1;
return!0
}
if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;
if(e.valueOf!==Object.prototype.valueOf&&typeof e.valueOf=="function"&&typeof t.valueOf=="function")return e.valueOf()===t.valueOf();
if(e.toString!==Object.prototype.toString&&typeof e.toString=="function"&&typeof t.toString=="function")return e.toString()===t.toString();
if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;
for(r=n;
r--!==0;
)if(!Object.prototype.hasOwnProperty.call(t,i[r]))return!1;
if(Ev&&e instanceof Element)return!1;
for(r=n;
r--!==0;
)if(!((i[r]==="_owner"||i[r]==="__v"||i[r]==="__o")&&e.$$typeof)&&!ea(e[i[r]],t[i[r]]))return!1;
return!0
}
return e!==e&&t!==t
}
var kv=function(t,n){
try{
return ea(t,n)
}
catch(r){
if((r.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;
throw r
}

}
;
const Lv=Go(kv);
var Av=function(e,t,n,r,i,o,s,a){
if(!e){
var l;
if(t===void 0)l=new Error("Minified exception occurred;
 use the non-minified dev environment for the full error message and additional helpful warnings.");
else{
var c=[n,r,i,o,s,a],u=0;
l=new Error(t.replace(/%s/g,function(){
return c[u++]
}
)),l.name="Invariant Violation"
}
throw l.framesToPop=1,l
}

}
,Mv=Av;
const Z1=Go(Mv);
var Ov=function(t,n,r,i){
var o=r?r.call(i,t,n):void 0;
if(o!==void 0)return!!o;
if(t===n)return!0;
if(typeof t!="object"||!t||typeof n!="object"||!n)return!1;
var s=Object.keys(t),a=Object.keys(n);
if(s.length!==a.length)return!1;
for(var l=Object.prototype.hasOwnProperty.bind(n),c=0;
c<s.length;
c++){
var u=s[c];
if(!l(u))return!1;
var d=t[u],h=n[u];
if(o=r?r.call(i,d,h,u):void 0,o===!1||o===void 0&&d!==h)return!1
}
return!0
}
;
const Rv=Go(Ov);
var E2=(e=>(e.BASE="base",e.BODY="body",e.HEAD="head",e.HTML="html",e.LINK="link",e.META="meta",e.NOSCRIPT="noscript",e.SCRIPT="script",e.STYLE="style",e.TITLE="title",e.FRAGMENT="Symbol(react.fragment)",e))(E2||{

}
),lc={
link:{
rel:["amphtml","canonical","alternate"]
}
,script:{
type:["application/ld+json"]
}
,meta:{
charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]
}

}
,e0=Object.values(E2),hl={
accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"
}
,C2=Object.entries(hl).reduce((e,[t,n])=>(e[n]=t,e),{

}
),St="data-rh",ci={
DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"
}
,ui=(e,t)=>{
for(let n=e.length-1;
n>=0;
n-=1){
const r=e[n];
if(Object.prototype.hasOwnProperty.call(r,t))return r[t]
}
return null
}
,_v=e=>{
let t=ui(e,"title");
const n=ui(e,ci.TITLE_TEMPLATE);
if(Array.isArray(t)&&(t=t.join("")),n&&t)return n.replace(/%s/g,()=>t);
const r=ui(e,ci.DEFAULT_TITLE);
return t||r||void 0
}
,zv=e=>ui(e,ci.ON_CHANGE_CLIENT_STATE)||(()=>{

}
),cc=(e,t)=>t.filter(n=>typeof n[e]<"u").map(n=>n[e]).reduce((n,r)=>({
...n,...r
}
),{

}
),Iv=(e,t)=>t.filter(n=>typeof n.base<"u").map(n=>n.base).reverse().reduce((n,r)=>{
if(!n.length){
const i=Object.keys(r);
for(let o=0;
o<i.length;
o+=1){
const a=i[o].toLowerCase();
if(e.indexOf(a)!==-1&&r[a])return n.concat(r)
}

}
return n
}
,[]),Nv=e=>console&&typeof console.warn=="function"&&console.warn(e),Gi=(e,t,n)=>{
const r={

}
;
return n.filter(i=>Array.isArray(i[e])?!0:(typeof i[e]<"u"&&Nv(`Helmet: ${
e
}
 should be of type "Array". Instead found type "${
typeof i[e]
}
"`),!1)).map(i=>i[e]).reverse().reduce((i,o)=>{
const s={

}
;
o.filter(l=>{
let c;
const u=Object.keys(l);
for(let h=0;
h<u.length;
h+=1){
const p=u[h],v=p.toLowerCase();
t.indexOf(v)!==-1&&!(c==="rel"&&l[c].toLowerCase()==="canonical")&&!(v==="rel"&&l[v].toLowerCase()==="stylesheet")&&(c=v),t.indexOf(p)!==-1&&(p==="innerHTML"||p==="cssText"||p==="itemprop")&&(c=p)
}
if(!c||!l[c])return!1;
const d=l[c].toLowerCase();
return r[c]||(r[c]={

}
),s[c]||(s[c]={

}
),r[c][d]?!1:(s[c][d]=!0,!0)
}
).reverse().forEach(l=>i.push(l));
const a=Object.keys(s);
for(let l=0;
l<a.length;
l+=1){
const c=a[l],u={
...r[c],...s[c]
}
;
r[c]=u
}
return i
}
,[]).reverse()
}
,jv=(e,t)=>{
if(Array.isArray(e)&&e.length){
for(let n=0;
n<e.length;
n+=1)if(e[n][t])return!0
}
return!1
}
,Dv=e=>({
baseTag:Iv(["href"],e),bodyAttributes:cc("bodyAttributes",e),defer:ui(e,ci.DEFER),encode:ui(e,ci.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:cc("htmlAttributes",e),linkTags:Gi("link",["rel","href"],e),metaTags:Gi("meta",["name","charset","http-equiv","property","itemprop"],e),noscriptTags:Gi("noscript",["innerHTML"],e),onChangeClientState:zv(e),scriptTags:Gi("script",["src","innerHTML"],e),styleTags:Gi("style",["cssText"],e),title:_v(e),titleAttributes:cc("titleAttributes",e),prioritizeSeoTags:jv(e,ci.PRIORITIZE_SEO_TAGS)
}
),b2=e=>Array.isArray(e)?e.join(""):e,Vv=(e,t)=>{
const n=Object.keys(e);
for(let r=0;
r<n.length;
r+=1)if(t[n[r]]&&t[n[r]].includes(e[n[r]]))return!0;
return!1
}
,uc=(e,t)=>Array.isArray(e)?e.reduce((n,r)=>(Vv(r,t)?n.priority.push(r):n.default.push(r),n),{
priority:[],default:[]
}
):{
default:e,priority:[]
}
,t0=(e,t)=>({
...e,[t]:void 0
}
),Fv=["noscript","script","style"],zu=(e,t=!0)=>t===!1?String(e):String(e).replace(/&/g,"&amp;
").replace(/</g,"&lt;
").replace(/>/g,"&gt;
").replace(/"/g,"&quot;
").replace(/'/g,"&#x27;
"),P2=e=>Object.keys(e).reduce((t,n)=>{
const r=typeof e[n]<"u"?`${
n
}
="${
e[n]
}
"`:`${
n
}
`;
return t?`${
t
}
 ${
r
}
`:r
}
,""),Bv=(e,t,n,r)=>{
const i=P2(n),o=b2(t);
return i?`<${
e
}
 ${
St
}
="true" ${
i
}
>${
zu(o,r)
}
</${
e
}
>`:`<${
e
}
 ${
St
}
="true">${
zu(o,r)
}
</${
e
}
>`
}
,$v=(e,t,n=!0)=>t.reduce((r,i)=>{
const o=i,s=Object.keys(o).filter(c=>!(c==="innerHTML"||c==="cssText")).reduce((c,u)=>{
const d=typeof o[u]>"u"?u:`${
u
}
="${
zu(o[u],n)
}
"`;
return c?`${
c
}
 ${
d
}
`:d
}
,""),a=o.innerHTML||o.cssText||"",l=Fv.indexOf(e)===-1;
return`${
r
}
<${
e
}
 ${
St
}
="true" ${
s
}
${
l?"/>":`>${
a
}
</${
e
}
>`
}
`
}
,""),k2=(e,t={

}
)=>Object.keys(e).reduce((n,r)=>{
const i=hl[r];
return n[i||r]=e[r],n
}
,t),Hv=(e,t,n)=>{
const r={
key:t,[St]:!0
}
,i=k2(n,r);
return[N.createElement("title",i,t)]
}
,ta=(e,t)=>t.map((n,r)=>{
const i={
key:r,[St]:!0
}
;
return Object.keys(n).forEach(o=>{
const a=hl[o]||o;
if(a==="innerHTML"||a==="cssText"){
const l=n.innerHTML||n.cssText;
i.dangerouslySetInnerHTML={
__html:l
}

}
else i[a]=n[o]
}
),N.createElement(e,i)
}
),st=(e,t,n=!0)=>{
switch(e){
case"title":return{
toComponent:()=>Hv(e,t.title,t.titleAttributes),toString:()=>Bv(e,t.title,t.titleAttributes,n)
}
;
case"bodyAttributes":case"htmlAttributes":return{
toComponent:()=>k2(t),toString:()=>P2(t)
}
;
default:return{
toComponent:()=>ta(e,t),toString:()=>$v(e,t,n)
}

}

}
,Uv=({
metaTags:e,linkTags:t,scriptTags:n,encode:r
}
)=>{
const i=uc(e,lc.meta),o=uc(t,lc.link),s=uc(n,lc.script);
return{
priorityMethods:{
toComponent:()=>[...ta("meta",i.priority),...ta("link",o.priority),...ta("script",s.priority)],toString:()=>`${
st("meta",i.priority,r)
}
 ${
st("link",o.priority,r)
}
 ${
st("script",s.priority,r)
}
`
}
,metaTags:i.default,linkTags:o.default,scriptTags:s.default
}

}
,Wv=e=>{
const{
baseTag:t,bodyAttributes:n,encode:r=!0,htmlAttributes:i,noscriptTags:o,styleTags:s,title:a="",titleAttributes:l,prioritizeSeoTags:c
}
=e;
let{
linkTags:u,metaTags:d,scriptTags:h
}
=e,p={
toComponent:()=>[],toString:()=>""
}
;
return c&&({
priorityMethods:p,linkTags:u,metaTags:d,scriptTags:h
}
=Uv(e)),{
priority:p,base:st("base",t,r),bodyAttributes:st("bodyAttributes",n,r),htmlAttributes:st("htmlAttributes",i,r),link:st("link",u,r),meta:st("meta",d,r),noscript:st("noscript",o,r),script:st("script",h,r),style:st("style",s,r),title:st("title",{
title:a,titleAttributes:l
}
,r)
}

}
,Iu=Wv,Ms=[],af=!!(typeof window<"u"&&window.document&&window.document.createElement),Nu=class{
constructor(e,t){
Ut(this,"instances",[]);
Ut(this,"canUseDOM",af);
Ut(this,"context");
Ut(this,"value",{
setHelmet:e=>{
this.context.helmet=e
}
,helmetInstances:{
get:()=>this.canUseDOM?Ms:this.instances,add:e=>{
(this.canUseDOM?Ms:this.instances).push(e)
}
,remove:e=>{
const t=(this.canUseDOM?Ms:this.instances).indexOf(e);
(this.canUseDOM?Ms:this.instances).splice(t,1)
}

}

}
);
this.context=e,this.canUseDOM=t||!1,t||(e.helmet=Iu({
baseTag:[],bodyAttributes:{

}
,encodeSpecialCharacters:!0,htmlAttributes:{

}
,linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{

}

}
))
}

}
,Gv=parseInt(N.version.split(".")[0],10),ju=Gv>=19,Kv={

}
,L2=N.createContext(Kv),fi,A2=(fi=class extends x.Component{
constructor(n){
super(n);
Ut(this,"helmetData");
ju?this.helmetData=null:this.helmetData=new Nu(this.props.context||{

}
,fi.canUseDOM)
}
render(){
return ju?N.createElement(N.Fragment,null,this.props.children):N.createElement(L2.Provider,{
value:this.helmetData.value
}
,this.props.children)
}

}
,Ut(fi,"canUseDOM",af),fi),Nr=(e,t)=>{
const n=document.head||document.querySelector("head"),r=n.querySelectorAll(`${
e
}
[${
St
}
]`),i=[].slice.call(r),o=[];
let s;
return t&&t.length&&t.forEach(a=>{
const l=document.createElement(e);
for(const c in a)if(Object.prototype.hasOwnProperty.call(a,c))if(c==="innerHTML")l.innerHTML=a.innerHTML;
else if(c==="cssText"){
const u=a.cssText;
l.appendChild(document.createTextNode(u))
}
else{
const u=c,d=typeof a[u]>"u"?"":a[u];
l.setAttribute(c,d)
}
l.setAttribute(St,"true"),i.some((c,u)=>(s=u,l.isEqualNode(c)))?i.splice(s,1):o.push(l)
}
),i.forEach(a=>{
var l;
return(l=a.parentNode)==null?void 0:l.removeChild(a)
}
),o.forEach(a=>n.appendChild(a)),{
oldTags:i,newTags:o
}

}
,Du=(e,t)=>{
const n=document.getElementsByTagName(e)[0];
if(!n)return;
const r=n.getAttribute(St),i=r?r.split(","):[],o=[...i],s=Object.keys(t);
for(const a of s){
const l=t[a]||"";
n.getAttribute(a)!==l&&n.setAttribute(a,l),i.indexOf(a)===-1&&i.push(a);
const c=o.indexOf(a);
c!==-1&&o.splice(c,1)
}
for(let a=o.length-1;
a>=0;
a-=1)n.removeAttribute(o[a]);
i.length===o.length?n.removeAttribute(St):n.getAttribute(St)!==s.join(",")&&n.setAttribute(St,s.join(","))
}
,Yv=(e,t)=>{
typeof e<"u"&&document.title!==e&&(document.title=b2(e)),Du("title",t)
}
,n0=(e,t)=>{
const{
baseTag:n,bodyAttributes:r,htmlAttributes:i,linkTags:o,metaTags:s,noscriptTags:a,onChangeClientState:l,scriptTags:c,styleTags:u,title:d,titleAttributes:h
}
=e;
Du("body",r),Du("html",i),Yv(d,h);
const p={
baseTag:Nr("base",n),linkTags:Nr("link",o),metaTags:Nr("meta",s),noscriptTags:Nr("noscript",a),scriptTags:Nr("script",c),styleTags:Nr("style",u)
}
,v={

}
,y={

}
;
Object.keys(p).forEach(S=>{
const{
newTags:g,oldTags:f
}
=p[S];
g.length&&(v[S]=g),f.length&&(y[S]=p[S].oldTags)
}
),t&&t(),l(e,v,y)
}
,Ki=null,Xv=e=>{
Ki&&cancelAnimationFrame(Ki),e.defer?Ki=requestAnimationFrame(()=>{
n0(e,()=>{
Ki=null
}
)
}
):(n0(e),Ki=null)
}
,qv=Xv,r0=class extends x.Component{
constructor(){
super(...arguments);
Ut(this,"rendered",!1)
}
shouldComponentUpdate(t){
return!Rv(t,this.props)
}
componentDidUpdate(){
this.emitChange()
}
componentWillUnmount(){
const{
helmetInstances:t
}
=this.props.context;
t.remove(this),this.emitChange()
}
emitChange(){
const{
helmetInstances:t,setHelmet:n
}
=this.props.context;
let r=null;
const i=Dv(t.get().map(o=>{
const{
context:s,...a
}
=o.props;
return a
}
));
A2.canUseDOM?qv(i):Iu&&(r=Iu(i)),n(r)
}
init(){
if(this.rendered)return;
this.rendered=!0;
const{
helmetInstances:t
}
=this.props.context;
t.add(this),this.emitChange()
}
render(){
return this.init(),null
}

}
,na=[],i0=e=>{
const t={

}
;
for(const n of Object.keys(e))t[C2[n]||n]=e[n];
return t
}
,Jn=e=>{
const t={

}
;
for(const n of Object.keys(e)){
const r=hl[n];
t[r||n]=e[n]
}
return t
}
,o0=(e,t)=>{
if(!af)return;
const n=document.getElementsByTagName(e)[0];
if(!n)return;
const r="data-rh-managed",i=n.getAttribute(r),o=i?i.split(","):[],s=Object.keys(t);
for(const a of o)s.includes(a)||n.removeAttribute(a);
for(const a of s){
const l=t[a];
l==null||l===!1?n.removeAttribute(a):l===!0?n.setAttribute(a,""):n.setAttribute(a,String(l))
}
s.length>0?n.setAttribute(r,s.join(",")):n.removeAttribute(r)
}
,dc=()=>{
const e={

}
,t={

}
;
for(const n of na){
const{
htmlAttributes:r,bodyAttributes:i
}
=n.props;
r&&Object.assign(e,i0(r)),i&&Object.assign(t,i0(i))
}
o0("html",e),o0("body",t)
}
,Qv=class extends x.Component{
componentDidMount(){
na.push(this),dc()
}
componentDidUpdate(){
dc()
}
componentWillUnmount(){
const e=na.indexOf(this);
e!==-1&&na.splice(e,1),dc()
}
resolveTitle(){
const{
title:e,titleTemplate:t,defaultTitle:n
}
=this.props;
return e&&t?t.replace(/%s/g,()=>Array.isArray(e)?e.join(""):e):e||n||void 0
}
renderTitle(){
const e=this.resolveTitle();
if(e===void 0)return null;
const t=this.props.titleAttributes||{

}
;
return N.createElement("title",Jn(t),e)
}
renderBase(){
const{
base:e
}
=this.props;
return e?N.createElement("base",Jn(e)):null
}
renderMeta(){
const{
meta:e
}
=this.props;
return!e||!Array.isArray(e)?null:e.map((t,n)=>N.createElement("meta",{
key:n,...Jn(t)
}
))
}
renderLink(){
const{
link:e
}
=this.props;
return!e||!Array.isArray(e)?null:e.map((t,n)=>N.createElement("link",{
key:n,...Jn(t)
}
))
}
renderScript(){
const{
script:e
}
=this.props;
return!e||!Array.isArray(e)?null:e.map((t,n)=>{
const{
innerHTML:r,...i
}
=t,o=Jn(i);
return r&&(o.dangerouslySetInnerHTML={
__html:r
}
),N.createElement("script",{
key:n,...o
}
)
}
)
}
renderStyle(){
const{
style:e
}
=this.props;
return!e||!Array.isArray(e)?null:e.map((t,n)=>{
const{
cssText:r,...i
}
=t,o=Jn(i);
return r&&(o.dangerouslySetInnerHTML={
__html:r
}
),N.createElement("style",{
key:n,...o
}
)
}
)
}
renderNoscript(){
const{
noscript:e
}
=this.props;
return!e||!Array.isArray(e)?null:e.map((t,n)=>{
const{
innerHTML:r,...i
}
=t,o=Jn(i);
return r&&(o.dangerouslySetInnerHTML={
__html:r
}
),N.createElement("noscript",{
key:n,...o
}
)
}
)
}
render(){
return N.createElement(N.Fragment,null,this.renderTitle(),this.renderBase(),this.renderMeta(),this.renderLink(),this.renderScript(),this.renderStyle(),this.renderNoscript())
}

}
,Fc,Jv=(Fc=class extends x.Component{
shouldComponentUpdate(e){
return!Lv(t0(this.props,"helmetData"),t0(e,"helmetData"))
}
mapNestedChildrenToProps(e,t){
if(!t)return null;
switch(e.type){
case"script":case"noscript":return{
innerHTML:t
}
;
case"style":return{
cssText:t
}
;
default:throw new Error(`<${
e.type
}
 /> elements are self-closing and can not contain children. Refer to our API for more information.`)
}

}
flattenArrayTypeChildren(e,t,n,r){
return{
...t,[e.type]:[...t[e.type]||[],{
...n,...this.mapNestedChildrenToProps(e,r)
}
]
}

}
mapObjectTypeChildren(e,t,n,r){
switch(e.type){
case"title":return{
...t,[e.type]:r,titleAttributes:{
...n
}

}
;
case"body":return{
...t,bodyAttributes:{
...n
}

}
;
case"html":return{
...t,htmlAttributes:{
...n
}

}
;
default:return{
...t,[e.type]:{
...n
}

}

}

}
mapArrayTypeChildrenToProps(e,t){
let n={
...t
}
;
return Object.keys(e).forEach(r=>{
n={
...n,[r]:e[r]
}

}
),n
}
warnOnInvalidChildren(e,t){
return Z1(e0.some(n=>e.type===n),typeof e.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${
e0.join(", ")
}
 are allowed. Helmet does not support rendering <${
e.type
}
> elements. Refer to our API for more information.`),Z1(!t||typeof t=="string"||Array.isArray(t)&&!t.some(n=>typeof n!="string"),`Helmet expects a string as a child of <${
e.type
}
>. Did you forget to wrap your children in braces? ( <${
e.type
}
>{
\`\`
}
</${
e.type
}
> ) Refer to our API for more information.`),!0
}
mapChildrenToProps(e,t){
let n={

}
;
return N.Children.forEach(e,r=>{
if(!r||!r.props)return;
const{
children:i,...o
}
=r.props,s=Object.keys(o).reduce((l,c)=>(l[C2[c]||c]=o[c],l),{

}
);
let{
type:a
}
=r;
switch(typeof a=="symbol"?a=a.toString():this.warnOnInvalidChildren(r,i),a){
case"Symbol(react.fragment)":t=this.mapChildrenToProps(i,t);
break;
case"link":case"meta":case"noscript":case"script":case"style":n=this.flattenArrayTypeChildren(r,n,s,i);
break;
default:t=this.mapObjectTypeChildren(r,t,s,i);
break
}

}
),this.mapArrayTypeChildrenToProps(n,t)
}
render(){
const{
children:e,...t
}
=this.props;
let n={
...t
}
,{
helmetData:r
}
=t;
if(e&&(n=this.mapChildrenToProps(e,n)),r&&!(r instanceof Nu)){
const i=r;
r=new Nu(i.context,!0),delete n.helmetData
}
return ju?N.createElement(Qv,{
...n
}
):r?N.createElement(r0,{
...n,context:r.value
}
):N.createElement(L2.Consumer,null,i=>N.createElement(r0,{
...n,context:i
}
))
}

}
,Ut(Fc,"defaultProps",{
defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1
}
),Fc);
/**
 * @remix-run/router v1.9.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Bo(){
return Bo=Object.assign?Object.assign.bind():function(e){
for(var t=1;
t<arguments.length;
t++){
var n=arguments[t];
for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
}
return e
}
,Bo.apply(this,arguments)
}
var bn;
(function(e){
e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"
}
)(bn||(bn={

}
));
const s0="popstate";
function Zv(e){
e===void 0&&(e={

}
);
function t(r,i){
let{
pathname:o,search:s,hash:a
}
=r.location;
return Vu("",{
pathname:o,search:s,hash:a
}
,i.state&&i.state.usr||null,i.state&&i.state.key||"default")
}
function n(r,i){
return typeof i=="string"?i:za(i)
}
return ty(t,n,null,e)
}
function ge(e,t){
if(e===!1||e===null||typeof e>"u")throw new Error(t)
}
function lf(e,t){
if(!e){
typeof console<"u"&&console.warn(t);
try{
throw new Error(t)
}
catch{

}

}

}
function ey(){
return Math.random().toString(36).substr(2,8)
}
function a0(e,t){
return{
usr:e.state,key:e.key,idx:t
}

}
function Vu(e,t,n,r){
return n===void 0&&(n=null),Bo({
pathname:typeof e=="string"?e:e.pathname,search:"",hash:""
}
,typeof t=="string"?ki(t):t,{
state:n,key:t&&t.key||r||ey()
}
)
}
function za(e){
let{
pathname:t="/",search:n="",hash:r=""
}
=e;
return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t
}
function ki(e){
let t={

}
;
if(e){
let n=e.indexOf("#");
n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));
let r=e.indexOf("?");
r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)
}
return t
}
function ty(e,t,n,r){
r===void 0&&(r={

}
);
let{
window:i=document.defaultView,v5Compat:o=!1
}
=r,s=i.history,a=bn.Pop,l=null,c=u();
c==null&&(c=0,s.replaceState(Bo({

}
,s.state,{
idx:c
}
),""));
function u(){
return(s.state||{
idx:null
}
).idx
}
function d(){
a=bn.Pop;
let S=u(),g=S==null?null:S-c;
c=S,l&&l({
action:a,location:y.location,delta:g
}
)
}
function h(S,g){
a=bn.Push;
let f=Vu(y.location,S,g);
n&&n(f,S),c=u()+1;
let m=a0(f,c),w=y.createHref(f);
try{
s.pushState(m,"",w)
}
catch(T){
if(T instanceof DOMException&&T.name==="DataCloneError")throw T;
i.location.assign(w)
}
o&&l&&l({
action:a,location:y.location,delta:1
}
)
}
function p(S,g){
a=bn.Replace;
let f=Vu(y.location,S,g);
n&&n(f,S),c=u();
let m=a0(f,c),w=y.createHref(f);
s.replaceState(m,"",w),o&&l&&l({
action:a,location:y.location,delta:0
}
)
}
function v(S){
let g=i.location.origin!=="null"?i.location.origin:i.location.href,f=typeof S=="string"?S:za(S);
return ge(g,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,g)
}
let y={
get action(){
return a
}
,get location(){
return e(i,s)
}
,listen(S){
if(l)throw new Error("A history only accepts one active listener");
return i.addEventListener(s0,d),l=S,()=>{
i.removeEventListener(s0,d),l=null
}

}
,createHref(S){
return t(i,S)
}
,createURL:v,encodeLocation(S){
let g=v(S);
return{
pathname:g.pathname,search:g.search,hash:g.hash
}

}
,push:h,replace:p,go(S){
return s.go(S)
}

}
;
return y
}
var l0;
(function(e){
e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"
}
)(l0||(l0={

}
));
function ny(e,t,n){
n===void 0&&(n="/");
let r=typeof t=="string"?ki(t):t,i=cf(r.pathname||"/",n);
if(i==null)return null;
let o=M2(e);
ry(o);
let s=null;
for(let a=0;
s==null&&a<o.length;
++a)s=fy(o[a],my(i));
return s
}
function M2(e,t,n,r){
t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");
let i=(o,s,a)=>{
let l={
relativePath:a===void 0?o.path||"":a,caseSensitive:o.caseSensitive===!0,childrenIndex:s,route:o
}
;
l.relativePath.startsWith("/")&&(ge(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));
let c=Nn([r,l.relativePath]),u=n.concat(l);
o.children&&o.children.length>0&&(ge(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),M2(o.children,t,u,c)),!(o.path==null&&!o.index)&&t.push({
path:c,score:uy(c,o.index),routesMeta:u
}
)
}
;
return e.forEach((o,s)=>{
var a;
if(o.path===""||!((a=o.path)!=null&&a.includes("?")))i(o,s);
else for(let l of O2(o.path))i(o,s,l)
}
),t
}
function O2(e){
let t=e.split("/");
if(t.length===0)return[];
let[n,...r]=t,i=n.endsWith("?"),o=n.replace(/\?$/,"");
if(r.length===0)return i?[o,""]:[o];
let s=O2(r.join("/")),a=[];
return a.push(...s.map(l=>l===""?o:[o,l].join("/"))),i&&a.push(...s),a.map(l=>e.startsWith("/")&&l===""?"/":l)
}
function ry(e){
e.sort((t,n)=>t.score!==n.score?n.score-t.score:dy(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))
}
const iy=/^:\w+$/,oy=3,sy=2,ay=1,ly=10,cy=-2,c0=e=>e==="*";
function uy(e,t){
let n=e.split("/"),r=n.length;
return n.some(c0)&&(r+=cy),t&&(r+=sy),n.filter(i=>!c0(i)).reduce((i,o)=>i+(iy.test(o)?oy:o===""?ay:ly),r)
}
function dy(e,t){
return e.length===t.length&&e.slice(0,-1).every((r,i)=>r===t[i])?e[e.length-1]-t[t.length-1]:0
}
function fy(e,t){
let{
routesMeta:n
}
=e,r={

}
,i="/",o=[];
for(let s=0;
s<n.length;
++s){
let a=n[s],l=s===n.length-1,c=i==="/"?t:t.slice(i.length)||"/",u=py({
path:a.relativePath,caseSensitive:a.caseSensitive,end:l
}
,c);
if(!u)return null;
Object.assign(r,u.params);
let d=a.route;
o.push({
params:r,pathname:Nn([i,u.pathname]),pathnameBase:wy(Nn([i,u.pathnameBase])),route:d
}
),u.pathnameBase!=="/"&&(i=Nn([i,u.pathnameBase]))
}
return o
}
function py(e,t){
typeof e=="string"&&(e={
path:e,caseSensitive:!1,end:!0
}
);
let[n,r]=hy(e.path,e.caseSensitive,e.end),i=t.match(n);
if(!i)return null;
let o=i[0],s=o.replace(/(.)\/+$/,"$1"),a=i.slice(1);
return{
params:r.reduce((c,u,d)=>{
if(u==="*"){
let h=a[d]||"";
s=o.slice(0,o.length-h.length).replace(/(.)\/+$/,"$1")
}
return c[u]=gy(a[d]||"",u),c
}
,{

}
),pathname:o,pathnameBase:s,pattern:e
}

}
function hy(e,t,n){
t===void 0&&(t=!1),n===void 0&&(n=!0),lf(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));
let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^$?{

}
|()[\]]/g,"\\$&").replace(/\/:(\w+)/g,(s,a)=>(r.push(a),"/([^\\/]+)"));
return e.endsWith("*")?(r.push("*"),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),r]
}
function my(e){
try{
return decodeURI(e)
}
catch(t){
return lf(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e
}

}
function gy(e,t){
try{
return decodeURIComponent(e)
}
catch(n){
return lf(!1,'The value for the URL param "'+t+'" will not be decoded because'+(' the string "'+e+'" is a malformed URL segment. This is probably')+(" due to a bad percent encoding ("+n+").")),e
}

}
function cf(e,t){
if(t==="/")return e;
if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;
let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);
return r&&r!=="/"?null:e.slice(n)||"/"
}
function vy(e,t){
t===void 0&&(t="/");
let{
pathname:n,search:r="",hash:i=""
}
=typeof e=="string"?ki(e):e;
return{
pathname:n?n.startsWith("/")?n:yy(n,t):t,search:xy(r),hash:Sy(i)
}

}
function yy(e,t){
let n=t.replace(/\/+$/,"").split("/");
return e.split("/").forEach(i=>{
i===".."?n.length>1&&n.pop():i!=="."&&n.push(i)
}
),n.length>1?n.join("/"):"/"
}
function fc(e,t,n,r){
return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'
}
function R2(e){
return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)
}
function _2(e,t,n,r){
r===void 0&&(r=!1);
let i;
typeof e=="string"?i=ki(e):(i=Bo({

}
,e),ge(!i.pathname||!i.pathname.includes("?"),fc("?","pathname","search",i)),ge(!i.pathname||!i.pathname.includes("#"),fc("#","pathname","hash",i)),ge(!i.search||!i.search.includes("#"),fc("#","search","hash",i)));
let o=e===""||i.pathname==="",s=o?"/":i.pathname,a;
if(r||s==null)a=n;
else{
let d=t.length-1;
if(s.startsWith("..")){
let h=s.split("/");
for(;
h[0]==="..";
)h.shift(),d-=1;
i.pathname=h.join("/")
}
a=d>=0?t[d]:"/"
}
let l=vy(i,a),c=s&&s!=="/"&&s.endsWith("/"),u=(o||s===".")&&n.endsWith("/");
return!l.pathname.endsWith("/")&&(c||u)&&(l.pathname+="/"),l
}
const Nn=e=>e.join("/").replace(/\/\/+/g,"/"),wy=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),xy=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Sy=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;
function Ty(e){
return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e
}
const z2=["post","put","patch","delete"];
new Set(z2);
const Ey=["get",...z2];
new Set(Ey);
/**
 * React Router v6.16.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ia(){
return Ia=Object.assign?Object.assign.bind():function(e){
for(var t=1;
t<arguments.length;
t++){
var n=arguments[t];
for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
}
return e
}
,Ia.apply(this,arguments)
}
const uf=x.createContext(null),I2=x.createContext(null),Pr=x.createContext(null),ml=x.createContext(null),kr=x.createContext({
outlet:null,matches:[],isDataRoute:!1
}
),N2=x.createContext(null);
function Cy(e,t){
let{
relative:n
}
=t===void 0?{

}
:t;
Jo()||ge(!1);
let{
basename:r,navigator:i
}
=x.useContext(Pr),{
hash:o,pathname:s,search:a
}
=df(e,{
relative:n
}
),l=s;
return r!=="/"&&(l=s==="/"?r:Nn([r,s])),i.createHref({
pathname:l,search:a,hash:o
}
)
}
function Jo(){
return x.useContext(ml)!=null
}
function Lr(){
return Jo()||ge(!1),x.useContext(ml).location
}
function j2(e){
x.useContext(Pr).static||x.useLayoutEffect(e)
}
function by(){
let{
isDataRoute:e
}
=x.useContext(kr);
return e?Dy():Py()
}
function Py(){
Jo()||ge(!1);
let e=x.useContext(uf),{
basename:t,navigator:n
}
=x.useContext(Pr),{
matches:r
}
=x.useContext(kr),{
pathname:i
}
=Lr(),o=JSON.stringify(R2(r).map(l=>l.pathnameBase)),s=x.useRef(!1);
return j2(()=>{
s.current=!0
}
),x.useCallback(function(l,c){
if(c===void 0&&(c={

}
),!s.current)return;
if(typeof l=="number"){
n.go(l);
return
}
let u=_2(l,JSON.parse(o),i,c.relative==="path");
e==null&&t!=="/"&&(u.pathname=u.pathname==="/"?t:Nn([t,u.pathname])),(c.replace?n.replace:n.push)(u,c.state,c)
}
,[t,n,o,i,e])
}
function df(e,t){
let{
relative:n
}
=t===void 0?{

}
:t,{
matches:r
}
=x.useContext(kr),{
pathname:i
}
=Lr(),o=JSON.stringify(R2(r).map(s=>s.pathnameBase));
return x.useMemo(()=>_2(e,JSON.parse(o),i,n==="path"),[e,o,i,n])
}
function ky(e,t){
return Ly(e,t)
}
function Ly(e,t,n){
Jo()||ge(!1);
let{
navigator:r
}
=x.useContext(Pr),{
matches:i
}
=x.useContext(kr),o=i[i.length-1],s=o?o.params:{

}
;
o&&o.pathname;
let a=o?o.pathnameBase:"/";
o&&o.route;
let l=Lr(),c;
if(t){
var u;
let y=typeof t=="string"?ki(t):t;
a==="/"||(u=y.pathname)!=null&&u.startsWith(a)||ge(!1),c=y
}
else c=l;
let d=c.pathname||"/",h=a==="/"?d:d.slice(a.length)||"/",p=ny(e,{
pathname:h
}
),v=_y(p&&p.map(y=>Object.assign({

}
,y,{
params:Object.assign({

}
,s,y.params),pathname:Nn([a,r.encodeLocation?r.encodeLocation(y.pathname).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?a:Nn([a,r.encodeLocation?r.encodeLocation(y.pathnameBase).pathname:y.pathnameBase])
}
)),i,n);
return t&&v?x.createElement(ml.Provider,{
value:{
location:Ia({
pathname:"/",search:"",hash:"",state:null,key:"default"
}
,c),navigationType:bn.Pop
}

}
,v):v
}
function Ay(){
let e=jy(),t=Ty(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i={
padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"
}
,o=null;
return x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{
style:{
fontStyle:"italic"
}

}
,t),n?x.createElement("pre",{
style:i
}
,n):null,o)
}
const My=x.createElement(Ay,null);
class Oy extends x.Component{
constructor(t){
super(t),this.state={
location:t.location,revalidation:t.revalidation,error:t.error
}

}
static getDerivedStateFromError(t){
return{
error:t
}

}
static getDerivedStateFromProps(t,n){
return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{
error:t.error,location:t.location,revalidation:t.revalidation
}
:{
error:t.error||n.error,location:n.location,revalidation:t.revalidation||n.revalidation
}

}
componentDidCatch(t,n){
console.error("React Router caught the following error during render",t,n)
}
render(){
return this.state.error?x.createElement(kr.Provider,{
value:this.props.routeContext
}
,x.createElement(N2.Provider,{
value:this.state.error,children:this.props.component
}
)):this.props.children
}

}
function Ry(e){
let{
routeContext:t,match:n,children:r
}
=e,i=x.useContext(uf);
return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),x.createElement(kr.Provider,{
value:t
}
,r)
}
function _y(e,t,n){
var r;
if(t===void 0&&(t=[]),n===void 0&&(n=null),e==null){
var i;
if((i=n)!=null&&i.errors)e=n.matches;
else return null
}
let o=e,s=(r=n)==null?void 0:r.errors;
if(s!=null){
let a=o.findIndex(l=>l.route.id&&(s==null?void 0:s[l.route.id]));
a>=0||ge(!1),o=o.slice(0,Math.min(o.length,a+1))
}
return o.reduceRight((a,l,c)=>{
let u=l.route.id?s==null?void 0:s[l.route.id]:null,d=null;
n&&(d=l.route.errorElement||My);
let h=t.concat(o.slice(0,c+1)),p=()=>{
let v;
return u?v=d:l.route.Component?v=x.createElement(l.route.Component,null):l.route.element?v=l.route.element:v=a,x.createElement(Ry,{
match:l,routeContext:{
outlet:a,matches:h,isDataRoute:n!=null
}
,children:v
}
)
}
;
return n&&(l.route.ErrorBoundary||l.route.errorElement||c===0)?x.createElement(Oy,{
location:n.location,revalidation:n.revalidation,component:d,error:u,children:p(),routeContext:{
outlet:null,matches:h,isDataRoute:!0
}

}
):p()
}
,null)
}
var D2=function(e){
return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e
}
(D2||{

}
),Na=function(e){
return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e
}
(Na||{

}
);
function zy(e){
let t=x.useContext(uf);
return t||ge(!1),t
}
function Iy(e){
let t=x.useContext(I2);
return t||ge(!1),t
}
function Ny(e){
let t=x.useContext(kr);
return t||ge(!1),t
}
function V2(e){
let t=Ny(),n=t.matches[t.matches.length-1];
return n.route.id||ge(!1),n.route.id
}
function jy(){
var e;
let t=x.useContext(N2),n=Iy(Na.UseRouteError),r=V2(Na.UseRouteError);
return t||((e=n.errors)==null?void 0:e[r])
}
function Dy(){
let{
router:e
}
=zy(D2.UseNavigateStable),t=V2(Na.UseNavigateStable),n=x.useRef(!1);
return j2(()=>{
n.current=!0
}
),x.useCallback(function(i,o){
o===void 0&&(o={

}
),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,Ia({
fromRouteId:t
}
,o)))
}
,[e,t])
}
function ra(e){
ge(!1)
}
function Vy(e){
let{
basename:t="/",children:n=null,location:r,navigationType:i=bn.Pop,navigator:o,static:s=!1
}
=e;
Jo()&&ge(!1);
let a=t.replace(/^\/*/,"/"),l=x.useMemo(()=>({
basename:a,navigator:o,static:s
}
),[a,o,s]);
typeof r=="string"&&(r=ki(r));
let{
pathname:c="/",search:u="",hash:d="",state:h=null,key:p="default"
}
=r,v=x.useMemo(()=>{
let y=cf(c,a);
return y==null?null:{
location:{
pathname:y,search:u,hash:d,state:h,key:p
}
,navigationType:i
}

}
,[a,c,u,d,h,p,i]);
return v==null?null:x.createElement(Pr.Provider,{
value:l
}
,x.createElement(ml.Provider,{
children:n,value:v
}
))
}
function Fy(e){
let{
children:t,location:n
}
=e;
return ky(Fu(t),n)
}
new Promise(()=>{

}
);
function Fu(e,t){
t===void 0&&(t=[]);
let n=[];
return x.Children.forEach(e,(r,i)=>{
if(!x.isValidElement(r))return;
let o=[...t,i];
if(r.type===x.Fragment){
n.push.apply(n,Fu(r.props.children,o));
return
}
r.type!==ra&&ge(!1),!r.props.index||!r.props.children||ge(!1);
let s={
id:r.props.id||o.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy
}
;
r.props.children&&(s.children=Fu(r.props.children,o)),n.push(s)
}
),n
}
/**
 * React Router DOM v6.16.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ja(){
return ja=Object.assign?Object.assign.bind():function(e){
for(var t=1;
t<arguments.length;
t++){
var n=arguments[t];
for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
}
return e
}
,ja.apply(this,arguments)
}
function F2(e,t){
if(e==null)return{

}
;
var n={

}
,r=Object.keys(e),i,o;
for(o=0;
o<r.length;
o++)i=r[o],!(t.indexOf(i)>=0)&&(n[i]=e[i]);
return n
}
function By(e){
return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)
}
function $y(e,t){
return e.button===0&&(!t||t==="_self")&&!By(e)
}
const Hy=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset"],Uy=["aria-current","caseSensitive","className","end","style","to","children"],Wy="startTransition",u0=f4[Wy];
function Gy(e){
let{
basename:t,children:n,future:r,window:i
}
=e,o=x.useRef();
o.current==null&&(o.current=Zv({
window:i,v5Compat:!0
}
));
let s=o.current,[a,l]=x.useState({
action:s.action,location:s.location
}
),{
v7_startTransition:c
}
=r||{

}
,u=x.useCallback(d=>{
c&&u0?u0(()=>l(d)):l(d)
}
,[l,c]);
return x.useLayoutEffect(()=>s.listen(u),[s,u]),x.createElement(Vy,{
basename:t,children:n,location:a.location,navigationType:a.action,navigator:s
}
)
}
const Ky=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Yy=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,B2=x.forwardRef(function(t,n){
let{
onClick:r,relative:i,reloadDocument:o,replace:s,state:a,target:l,to:c,preventScrollReset:u
}
=t,d=F2(t,Hy),{
basename:h
}
=x.useContext(Pr),p,v=!1;
if(typeof c=="string"&&Yy.test(c)&&(p=c,Ky))try{
let f=new URL(window.location.href),m=c.startsWith("//")?new URL(f.protocol+c):new URL(c),w=cf(m.pathname,h);
m.origin===f.origin&&w!=null?c=w+m.search+m.hash:v=!0
}
catch{

}
let y=Cy(c,{
relative:i
}
),S=qy(c,{
replace:s,state:a,target:l,preventScrollReset:u,relative:i
}
);
function g(f){
r&&r(f),f.defaultPrevented||S(f)
}
return x.createElement("a",ja({

}
,d,{
href:p||y,onClick:v||o?r:g,ref:n,target:l
}
))
}
),Xy=x.forwardRef(function(t,n){
let{
"aria-current":r="page",caseSensitive:i=!1,className:o="",end:s=!1,style:a,to:l,children:c
}
=t,u=F2(t,Uy),d=df(l,{
relative:u.relative
}
),h=Lr(),p=x.useContext(I2),{
navigator:v
}
=x.useContext(Pr),y=v.encodeLocation?v.encodeLocation(d).pathname:d.pathname,S=h.pathname,g=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;
i||(S=S.toLowerCase(),g=g?g.toLowerCase():null,y=y.toLowerCase());
let f=S===y||!s&&S.startsWith(y)&&S.charAt(y.length)==="/",m=g!=null&&(g===y||!s&&g.startsWith(y)&&g.charAt(y.length)==="/"),w=f?r:void 0,T;
typeof o=="function"?T=o({
isActive:f,isPending:m
}
):T=[o,f?"active":null,m?"pending":null].filter(Boolean).join(" ");
let k=typeof a=="function"?a({
isActive:f,isPending:m
}
):a;
return x.createElement(B2,ja({

}
,u,{
"aria-current":w,className:T,ref:n,style:k,to:l
}
),typeof c=="function"?c({
isActive:f,isPending:m
}
):c)
}
);
var d0;
(function(e){
e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher"
}
)(d0||(d0={

}
));
var f0;
(function(e){
e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"
}
)(f0||(f0={

}
));
function qy(e,t){
let{
target:n,replace:r,state:i,preventScrollReset:o,relative:s
}
=t===void 0?{

}
:t,a=by(),l=Lr(),c=df(e,{
relative:s
}
);
return x.useCallback(u=>{
if($y(u,n)){
u.preventDefault();
let d=r!==void 0?r:za(l)===za(c);
a(e,{
replace:d,state:i,preventScrollReset:o,relative:s
}
)
}

}
,[l,a,c,r,i,n,e,o,s])
}
const Qy="modulepreload",Jy=function(e){
return"/"+e
}
,p0={

}
,Pt=function(t,n,r){
if(!n||n.length===0)return t();
const i=document.getElementsByTagName("link");
return Promise.all(n.map(o=>{
if(o=Jy(o),o in p0)return;
p0[o]=!0;
const s=o.endsWith(".css"),a=s?'[rel="stylesheet"]':"";
if(!!r)for(let u=i.length-1;
u>=0;
u--){
const d=i[u];
if(d.href===o&&(!s||d.rel==="stylesheet"))return
}
else if(document.querySelector(`link[href="${
o
}
"]${
a
}
`))return;
const c=document.createElement("link");
if(c.rel=s?"stylesheet":Qy,s||(c.as="script",c.crossOrigin=""),c.href=o,document.head.appendChild(c),s)return new Promise((u,d)=>{
c.addEventListener("load",u),c.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${
o
}
`)))
}
)
}
)).then(()=>t()).catch(o=>{
const s=new Event("vite:preloadError",{
cancelable:!0
}
);
if(s.payload=o,window.dispatchEvent(s),!s.defaultPrevented)throw o
}
)
}
;
var $2={
color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0
}
,h0=N.createContext&&N.createContext($2),jn=globalThis&&globalThis.__assign||function(){
return jn=Object.assign||function(e){
for(var t,n=1,r=arguments.length;
n<r;
n++){
t=arguments[n];
for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])
}
return e
}
,jn.apply(this,arguments)
}
,Zy=globalThis&&globalThis.__rest||function(e,t){
var n={

}
;
for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);
if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(e);
i<r.length;
i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);
return n
}
;
function H2(e){
return e&&e.map(function(t,n){
return N.createElement(t.tag,jn({
key:n
}
,t.attr),H2(t.child))
}
)
}
function W(e){
return function(t){
return N.createElement(e6,jn({
attr:jn({

}
,e.attr)
}
,t),H2(e.child))
}

}
function e6(e){
var t=function(n){
var r=e.attr,i=e.size,o=e.title,s=Zy(e,["attr","size","title"]),a=i||n.size||"1em",l;
return n.className&&(l=n.className),e.className&&(l=(l?l+" ":"")+e.className),N.createElement("svg",jn({
stroke:"currentColor",fill:"currentColor",strokeWidth:"0"
}
,n.attr,r,s,{
className:l,style:jn(jn({
color:e.color||n.color
}
,n.style),e.style),height:a,width:a,xmlns:"http://www.w3.org/2000/svg"
}
),o&&N.createElement("title",null,o),e.children)
}
;
return h0!==void 0?N.createElement(h0.Consumer,null,function(n){
return t(n)
}
):t($2)
}
function t6(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 384 512"
}
,child:[{
tag:"path",attr:{
d:"M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm313.1 80l-4.8 47.3L193 208.6l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7L70.9 112h242.2z"
}

}
]
}
)(e)
}
function n6(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 496 512"
}
,child:[{
tag:"path",attr:{
d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
}

}
]
}
)(e)
}
function r6(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 384 512"
}
,child:[{
tag:"path",attr:{
d:"M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z"
}

}
]
}
)(e)
}
function i6(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 384 512"
}
,child:[{
tag:"path",attr:{
d:"M277.74 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1zm-85.4-32.1c-19-42.7-83.1-80.2 0-145.8C296 53.2 242.84 0 242.84 0c21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2zm114.6-176.2c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3zm-6.1 270.5a12.19 12.19 0 0 1-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3a17.33 17.33 0 0 0-8.2 6.3 70.45 70.45 0 0 1 11-3c31-6.5 75.5 41.5-20.6 91.4zM348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7-18.3-7.9 16-19 26.8-21.3 11.2-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2C232.84 509.4 401 461.3 348 437.4zM124.44 396c-78.7 22 47.9 67.4 148.1 24.5a185.89 185.89 0 0 1-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2zm179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0-.1 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7zM260.64 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9a60.37 60.37 0 0 1-21.1-12.8z"
}

}
]
}
)(e)
}
function at(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 448 512"
}
,child:[{
tag:"path",attr:{
d:"M224 508c-6.7 0-13.5-1.8-19.4-5.2l-61.7-36.5c-9.2-5.2-4.7-7-1.7-8 12.3-4.3 14.8-5.2 27.9-12.7 1.4-.8 3.2-.5 4.6.4l47.4 28.1c1.7 1 4.1 1 5.7 0l184.7-106.6c1.7-1 2.8-3 2.8-5V149.3c0-2.1-1.1-4-2.9-5.1L226.8 37.7c-1.7-1-4-1-5.7 0L36.6 144.3c-1.8 1-2.9 3-2.9 5.1v213.1c0 2 1.1 4 2.9 4.9l50.6 29.2c27.5 13.7 44.3-2.4 44.3-18.7V167.5c0-3 2.4-5.3 5.4-5.3h23.4c2.9 0 5.4 2.3 5.4 5.3V378c0 36.6-20 57.6-54.7 57.6-10.7 0-19.1 0-42.5-11.6l-48.4-27.9C8.1 389.2.7 376.3.7 362.4V149.3c0-13.8 7.4-26.8 19.4-33.7L204.6 9c11.7-6.6 27.2-6.6 38.8 0l184.7 106.7c12 6.9 19.4 19.8 19.4 33.7v213.1c0 13.8-7.4 26.7-19.4 33.7L243.4 502.8c-5.9 3.4-12.6 5.2-19.4 5.2zm149.1-210.1c0-39.9-27-50.5-83.7-58-57.4-7.6-63.2-11.5-63.2-24.9 0-11.1 4.9-25.9 47.4-25.9 37.9 0 51.9 8.2 57.7 33.8.5 2.4 2.7 4.2 5.2 4.2h24c1.5 0 2.9-.6 3.9-1.7s1.5-2.6 1.4-4.1c-3.7-44.1-33-64.6-92.2-64.6-52.7 0-84.1 22.2-84.1 59.5 0 40.4 31.3 51.6 81.8 56.6 60.5 5.9 65.2 14.8 65.2 26.7 0 20.6-16.6 29.4-55.5 29.4-48.9 0-59.6-12.3-63.2-36.6-.4-2.6-2.6-4.5-5.3-4.5h-23.9c-3 0-5.3 2.4-5.3 5.3 0 31.1 16.9 68.2 97.8 68.2 58.4-.1 92-23.2 92-63.4z"
}

}
]
}
)(e)
}
function sr(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 512 512"
}
,child:[{
tag:"path",attr:{
d:"M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z"
}

}
]
}
)(e)
}
function m0(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"
}

}
]
}
)(e)
}
function o6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M19.2693 10.3368c-.3321 0-.6026.2705-.6026.6031v9.8324h-1.7379l-3.3355-6.9396c.476-.5387.6797-1.286.5243-2.0009a2.2862 2.2862 0 0 0-1.2893-1.6248v-.8124c.0121-.2871-.1426-.5787-.4043-.7407-.1391-.0825-.2884-.1234-.4402-.1234a.8478.8478 0 0 0-.4318.1182c-.2701.1671-.4248.4587-.4123.7662l-.0003.721c-1.0149.3668-1.6619 1.4153-1.4867 2.5197a2.282 2.282 0 0 0 .5916 1.2103l-3.2096 6.9064H4.0928c-1.0949-.007-1.9797-.8948-1.9832-1.9896V5.016c-.0055 1.1024.8836 2.0006 1.9859 2.0062a2.024 2.024 0 0 0 .1326-.0037h14.7453s2.5343-.2189 2.8619 1.5392c-.2491.0287-.4449.2321-.4449.4889 0 .7115-.5791 1.2901-1.3028 1.2901h-.8183zM17.222 22.5366c.2347.4837.0329 1.066-.4507 1.3007-.1296.0629-.2666.0895-.4018.0927a.9738.9738 0 0 1-.3194-.0455c-.024-.0078-.046-.0209-.0694-.0305a.9701.9701 0 0 1-.2277-.1321c-.0247-.0192-.0495-.038-.0724-.0598-.0825-.0783-.1574-.1672-.21-.2757l-1.2554-2.6143-1.5585-3.2452a.7725.7725 0 0 0-.6995-.4443h-.0024a.792.792 0 0 0-.7083.4443l-1.5109 3.2452-1.2321 2.6464a.9722.9722 0 0 1-.7985.5795c-.0626.0053-.1238-.0024-.185-.0087-.0344-.0036-.069-.0053-.1025-.0124-.0489-.0103-.0954-.0278-.142-.0452-.0301-.0113-.0613-.0197-.0901-.0339-.0496-.0244-.0948-.0565-.1397-.0889-.0217-.0156-.0457-.0275-.0662-.045a.9862.9862 0 0 1-.1695-.1844.9788.9788 0 0 1-.0708-.9852l.8469-1.8223 3.2676-7.0314a1.7964 1.7964 0 0 1-.7072-1.1637c-.1555-.9799.5129-1.9003 1.4928-2.0559V9.3946a.3542.3542 0 0 1 .1674-.3155.3468.3468 0 0 1 .3541 0 .354.354 0 0 1 .1674.3155v1.159l.0129.0064a1.8028 1.8028 0 0 1 1.2878 1.378 1.7835 1.7835 0 0 1-.6439 1.7836l3.3889 7.0507.8481 1.7643zM12.9841 12.306c.0042-.6081-.4854-1.1044-1.0935-1.1085a1.1204 1.1204 0 0 0-.7856.3219 1.101 1.101 0 0 0-.323.7716c-.0042.6081.4854 1.1044 1.0935 1.1085h.0077c.6046 0 1.0967-.488 1.1009-1.0935zm-1.027 5.2768c-.1119.0005-.2121.0632-.2571.1553l-1.4127 3.0342h3.3733l-1.4564-3.0328a.274.274 0 0 0-.2471-.1567zm8.1432-6.7459l-.0129-.0001h-.8177a.103.103 0 0 0-.103.103v12.9103a.103.103 0 0 0 .0966.103h.8435c.9861-.0035 1.7836-.804 1.7836-1.79V9.0468c0 .9887-.8014 1.7901-1.7901 1.7901zM2.6098 5.0161v.019c.0039.816.6719 1.483 1.4874 1.4869a12.061 12.061 0 0 1 .1309-.0034h1.1286c.1972-1.315.7607-2.525 1.638-3.4859H4.0993c-.9266.0031-1.6971.6401-1.9191 1.4975.2417.0355.4296.235.4296.4859zm6.3381-2.8977L7.9112.3284a.219.219 0 0 1 0-.2189A.2384.2384 0 0 1 8.098 0a.219.219 0 0 1 .1867.1094l1.0496 1.8158a6.4907 6.4907 0 0 1 5.3186 0L15.696.1094a.2189.2189 0 0 1 .3734.2189l-1.0302 1.79c1.6671.9125 2.7974 2.5439 3.0975 4.4018l-12.286-.0014c.3004-1.8572 1.4305-3.488 3.0972-4.4003zm5.3774 2.6202a.515.515 0 0 0 .5271.5028.515.515 0 0 0 .5151-.5151.5213.5213 0 0 0-.8885-.367.5151.5151 0 0 0-.1537.3793zm-5.7178-.0067a.5151.5151 0 0 0 .5207.5095.5086.5086 0 0 0 .367-.1481.5215.5215 0 1 0-.734-.7341.515.515 0 0 0-.1537.3727z"
}

}
]
}
)(e)
}
function pc(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M8.8086 14.9194l6.1107-11.0368c.0837-.1513.1682-.302.2437-.4584.0685-.142.1267-.2854.1646-.4403.0803-.3259.0588-.6656-.066-.9767-.1238-.3095-.3417-.5678-.6201-.7355a1.4175 1.4175 0 0 0-.921-.1924c-.3207.043-.6135.1935-.8443.4288-.1094.1118-.1996.2361-.2832.369-.092.1463-.175.2979-.259.4492l-.3864.6979-.3865-.6979c-.0837-.1515-.1667-.303-.2587-.4492-.0837-.1329-.1739-.2572-.2835-.369-.2305-.2353-.5233-.3857-.844-.429a1.4181 1.4181 0 0 0-.921.1926c-.2784.1677-.4964.426-.6203.7355-.1246.311-.1461.6508-.066.9767.038.155.0962.2984.1648.4403.0753.1564.1598.307.2437.4584l1.248 2.2543-4.8625 8.7825H2.0295c-.1676 0-.3351-.0007-.5026.0092-.1522.009-.3004.0284-.448.0714-.3108.0906-.5822.2798-.7783.548-.195.2665-.3006.5929-.3006.9279 0 .3352.1057.6612.3006.9277.196.2683.4675.4575.7782.548.1477.043.296.0623.4481.0715.1675.01.335.009.5026.009h13.0974c.0171-.0357.059-.1294.1-.2697.415-1.4151-.6156-2.843-2.0347-2.843zM3.113 18.5418l-.7922 1.5008c-.0818.1553-.1644.31-.2384.4705-.067.1458-.124.293-.1611.452-.0785.3346-.0576.6834.0645 1.0029.1212.3175.3346.583.607.7549.2727.172.5891.2416.9013.1975.3139-.044.6005-.1986.8263-.4402.1072-.1148.1954-.2424.2772-.3787.0902-.1503.1714-.3059.2535-.4612L6 19.4636c-.0896-.149-.9473-1.4704-2.887-.9218m20.5861-3.0056a1.4707 1.4707 0 0 0-.779-.5407c-.1476-.0425-.2961-.0616-.4483-.0705-.1678-.0099-.3352-.0091-.503-.0091H18.648l-4.3891-7.817c-.6655.7005-.9632 1.485-1.0773 2.1976-.1655 1.0333.0367 2.0934.546 3.0004l5.2741 9.3933c.084.1494.167.299.2591.4435.0837.131.1739.2537.2836.364.231.2323.5238.3809.8449.4232.3192.0424.643-.0244.9217-.1899.2784-.1653.4968-.4204.621-.7257.1246-.3072.146-.6425.0658-.9641-.0381-.1529-.0962-.2945-.165-.4346-.0753-.1543-.1598-.303-.2438-.4524l-1.216-2.1662h1.596c.1677 0 .3351.0009.5029-.009.1522-.009.3007-.028.4483-.0705a1.4707 1.4707 0 0 0 .779-.5407A1.5386 1.5386 0 0 0 24 16.452a1.539 1.539 0 0 0-.3009-.9158Z"
}

}
]
}
)(e)
}
function s6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z"
}

}
]
}
)(e)
}
function a6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"
}

}
]
}
)(e)
}
function Yt(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M3.89 15.672L6.255.461A.542.542 0 017.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 00-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 001.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 00-.96 0L3.53 17.984z"
}

}
]
}
)(e)
}
function Bu(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"
}

}
]
}
)(e)
}
function l6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"
}

}
]
}
)(e)
}
function c6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z"
}

}
]
}
)(e)
}
function jr(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0-3.875 2.551-3.922 8.11-.247 10.941l.006-.007-.007.03a6.717 6.717 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687.053 9.376-8.605 3.835-12.35a9.365 9.365 0 0 0-2.821-4.552l-.043.043.006-.05A9.344 9.344 0 0 0 12.19 2.38zm-.358 4.146c1.244-.04 2.518.368 3.486 1.15a5.186 5.186 0 0 1 1.862 4.078v.518c3.53-.07 3.53 5.262 0 5.193h-5.193l-.008.009v-.04H6.785a2.59 2.59 0 0 1-1.067-.23h.001a2.597 2.597 0 1 1 3.437-3.437l3.013-3.012A6.747 6.747 0 0 0 8.11 8.24c.018-.01.04-.026.054-.023a5.186 5.186 0 0 1 3.67-1.69z"
}

}
]
}
)(e)
}
function u6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M19.527 4.799c1.212 2.608.937 5.678-.405 8.173-1.101 2.047-2.744 3.74-4.098 5.614-.619.858-1.244 1.75-1.669 2.727-.141.325-.263.658-.383.992-.121.333-.224.673-.34 1.008-.109.314-.236.684-.627.687h-.007c-.466-.001-.579-.53-.695-.887-.284-.874-.581-1.713-1.019-2.525-.51-.944-1.145-1.817-1.79-2.671L19.527 4.799zM8.545 7.705l-3.959 4.707c.724 1.54 1.821 2.863 2.871 4.18.247.31.494.622.737.936l4.984-5.925-.029.01c-1.741.601-3.691-.291-4.392-1.987a3.377 3.377 0 0 1-.209-.716c-.063-.437-.077-.761-.004-1.198l.001-.007zM5.492 3.149l-.003.004c-1.947 2.466-2.281 5.88-1.117 8.77l4.785-5.689-.058-.05-3.607-3.035zM14.661.436l-3.838 4.563a.295.295 0 0 1 .027-.01c1.6-.551 3.403.15 4.22 1.626.176.319.323.683.377 1.045.068.446.085.773.012 1.22l-.003.016 3.836-4.561A8.382 8.382 0 0 0 14.67.439l-.009-.003zM9.466 5.868L14.162.285l-.047-.012A8.31 8.31 0 0 0 11.986 0a8.439 8.439 0 0 0-6.169 2.766l-.016.018 3.665 3.084z"
}

}
]
}
)(e)
}
function Zn(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"
}

}
]
}
)(e)
}
function d6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M12.002 0a2.138 2.138 0 1 0 0 4.277 2.138 2.138 0 1 0 0-4.277zm8.54 4.931a2.138 2.138 0 1 0 0 4.277 2.138 2.138 0 1 0 0-4.277zm0 9.862a2.138 2.138 0 1 0 0 4.277 2.138 2.138 0 1 0 0-4.277zm-8.54 4.931a2.138 2.138 0 1 0 0 4.276 2.138 2.138 0 1 0 0-4.276zm-8.542-4.93a2.138 2.138 0 1 0 0 4.276 2.138 2.138 0 1 0 0-4.277zm0-9.863a2.138 2.138 0 1 0 0 4.277 2.138 2.138 0 1 0 0-4.277zm8.542-3.378L2.953 6.777v10.448l9.049 5.224 9.047-5.224V6.777zm0 1.601 7.66 13.27H4.34zm-1.387.371L3.97 15.037V7.363zm2.774 0 6.646 3.838v7.674zM5.355 17.44h13.293l-6.646 3.836z"
}

}
]
}
)(e)
}
function f6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"
}

}
]
}
)(e)
}
function Vr(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M24 24H0V0h24L12 12Z"
}

}
]
}
)(e)
}
function p6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.696 14.943c-4.103 4.103-11.433 2.794-11.433 2.794S4.94 10.421 9.057 6.304c2.281-2.281 6.061-2.187 8.45.189s2.471 6.168.189 8.45zm-4.319-7.91l-1.174 2.416-2.416 1.174 2.416 1.174 1.174 2.416 1.174-2.416 2.416-1.174-2.416-1.174-1.174-2.416z"
}

}
]
}
)(e)
}
function Xt(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"
}

}
]
}
)(e)
}
function h6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z"
}

}
]
}
)(e)
}
function m6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474s.012 1.0884.108 1.7476c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4223 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.495.0445h-.406l-.1078-.068a.4383.4383 0 01-.1572-.1712l-.0493-.1056.0053-4.703.0067-4.7054.0726-.0915c.0376-.0493.1174-.1125.1736-.143.0962-.047.1338-.0517.5396-.0517.4787 0 .5584.0187.6827.1547.0353.0377 1.3373 1.9987 2.895 4.3608a10760.433 10760.433 0 004.7344 7.1706l1.9002 2.8782.096-.0633c.8518-.5536 1.7525-1.3418 2.4657-2.1627 1.5179-1.7429 2.4963-3.868 2.8247-6.134.0961-.6591.1078-.854.1078-1.7475 0-.8937-.012-1.0884-.1078-1.7476-.6522-4.506-3.8592-8.2919-8.2087-9.6945-.7672-.2487-1.5836-.42-2.4985-.5232-.169-.0176-1.0835-.0366-1.6123-.037zm4.0685 7.217c.3473 0 .4082.0053.4857.047.1127.0562.204.1642.237.2767.0186.061.0234 1.3653.0186 4.3044l-.0067 4.2175-.7436-1.14-.7461-1.14v-3.066c0-1.982.0093-3.0963.0234-3.1502.0375-.1313.1196-.2346.2323-.2955.0961-.0494.1313-.054.4997-.054z"
}

}
]
}
)(e)
}
function no(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
}

}
]
}
)(e)
}
function g6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"
}

}
]
}
)(e)
}
function v6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M12 0C5.373 0 0 5.372 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.628-5.373-12-12-12zm0 22.46c-1.885 0-3.414-1.26-3.414-2.814h6.828c0 1.553-1.528 2.813-3.414 2.813zm5.64-3.745H6.36v-2.046h11.28v2.046zm-.04-3.098H6.391c-.037-.043-.075-.086-.111-.13-1.155-1.401-1.427-2.133-1.69-2.879-.005-.025 1.4.287 2.395.511 0 0 .513.119 1.262.255-.72-.843-1.147-1.915-1.147-3.01 0-2.406 1.845-4.508 1.18-6.207.648.053 1.34 1.367 1.387 3.422.689-.951.977-2.69.977-3.755 0-1.103.727-2.385 1.454-2.429-.648 1.069.168 1.984.894 4.256.272.854.237 2.29.447 3.201.07-1.892.395-4.652 1.595-5.605-.529 1.2.079 2.702.494 3.424.671 1.164 1.078 2.047 1.078 3.716a4.642 4.642 0 01-1.11 2.996c.792-.149 1.34-.283 1.34-.283l2.573-.502s-.374 1.538-1.81 3.019z"
}

}
]
}
)(e)
}
function hc(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
}

}
]
}
)(e)
}
function ff(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"
}

}
]
}
)(e)
}
function y6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M10.5 2.661l.54.997-1.797.644 2.409.218.748 1.246.467-1.121 2.077-.208-1.61-.613.426-1.017-1.578.519zm6.905 2.077L13.76 6.182l3.292 1.298.353-.146 3.293-1.298zm-10.51.312a2.97 1.153 0 0 0-2.97 1.152 2.97 1.153 0 0 0 2.97 1.153 2.97 1.153 0 0 0 2.97-1.153 2.97 1.153 0 0 0-2.97-1.152zM24 6.805s-8.983 4.278-10.395 4.953c-1.226.561-1.901.561-3.261.094C8.318 11.022 0 7.241 0 7.241v1.038c0 .24.332.499.966.8 1.277.613 8.34 3.677 9.45 4.206 1.112.53 1.9.54 3.313-.197 1.412-.738 8.049-3.905 9.326-4.57.654-.342.945-.602.945-.84zm-10.042.602L8.39 8.26l3.884 1.61zM24 10.637s-8.983 4.279-10.395 4.954c-1.226.56-1.901.56-3.261.093C8.318 14.854 0 11.074 0 11.074v1.038c0 .238.332.498.966.8 1.277.612 8.34 3.676 9.45 4.205 1.112.53 1.9.54 3.313-.197 1.412-.737 8.049-3.905 9.326-4.57.654-.332.945-.602.945-.84zm0 3.842l-10.395 4.954c-1.226.56-1.901.56-3.261.094C8.318 18.696 0 14.916 0 14.916v1.038c0 .239.332.499.966.8 1.277.613 8.34 3.676 9.45 4.206 1.112.53 1.9.54 3.313-.198 1.412-.737 8.049-3.904 9.326-4.569.654-.343.945-.613.945-.841z"
}

}
]
}
)(e)
}
function w6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z"
}

}
]
}
)(e)
}
function U2(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z"
}

}
]
}
)(e)
}
function Fr(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M7.508 0c-.287 0-.573 0-.86.002-.241.002-.483.003-.724.01-.132.003-.263.009-.395.015A9.154 9.154 0 0 0 4.348.15 5.492 5.492 0 0 0 2.85.645 5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5-.093.52-.122 1.05-.136 1.576a35.2 35.2 0 0 0-.012.724C0 6.935 0 7.221 0 7.508v8.984c0 .287 0 .575.002.862.002.24.005.481.012.722.014.526.043 1.057.136 1.576.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495.52.093 1.05.124 1.576.138.241.007.483.009.724.01.287.002.573.002.86.002h8.984c.287 0 .573 0 .86-.002.241-.001.483-.003.724-.01a10.523 10.523 0 0 0 1.578-.138 5.322 5.322 0 0 0 1.498-.495 5.035 5.035 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5.093-.52.124-1.05.138-1.576.007-.241.009-.481.01-.722.002-.287.002-.575.002-.862V7.508c0-.287 0-.573-.002-.86a33.662 33.662 0 0 0-.01-.724 10.5 10.5 0 0 0-.138-1.576 5.328 5.328 0 0 0-.495-1.5A5.039 5.039 0 0 0 21.152.645 5.32 5.32 0 0 0 19.654.15a10.493 10.493 0 0 0-1.578-.138 34.98 34.98 0 0 0-.722-.01C17.067 0 16.779 0 16.492 0H7.508zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z"
}

}
]
}
)(e)
}
function x6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"
}

}
]
}
)(e)
}
function S6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"
}

}
]
}
)(e)
}
function gC(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"
}

}
]
}
)(e)
}
function pf(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"m8.286 10.578.512-8.657a.306.306 0 0 1 .247-.282L17.377.006a.306.306 0 0 1 .353.385l-1.558 5.403a.306.306 0 0 0 .352.385l2.388-.46a.306.306 0 0 1 .332.438l-6.79 13.55-.123.19a.294.294 0 0 1-.252.14c-.177 0-.35-.152-.305-.369l1.095-5.301a.306.306 0 0 0-.388-.355l-1.433.435a.306.306 0 0 1-.389-.354l.69-3.375a.306.306 0 0 0-.37-.36l-2.32.536a.306.306 0 0 1-.374-.316zm14.976-7.926L17.284 3.74l-.544 1.887 2.077-.4a.8.8 0 0 1 .84.369.8.8 0 0 1 .034.783L12.9 19.93l-.013.025-.015.023-.122.19a.801.801 0 0 1-.672.37.826.826 0 0 1-.634-.302.8.8 0 0 1-.16-.67l1.029-4.981-1.12.34a.81.81 0 0 1-.86-.262.802.802 0 0 1-.165-.67l.63-3.08-2.027.468a.808.808 0 0 1-.768-.233.81.81 0 0 1-.217-.6l.389-6.57-7.44-1.33a.612.612 0 0 0-.64.906L11.58 23.691a.612.612 0 0 0 1.066-.004l11.26-20.135a.612.612 0 0 0-.644-.9z"
}

}
]
}
)(e)
}
function mc(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M11.9998.3598c-2.8272 0-5.1456 2.1733-5.3793 4.94a5.4117 5.4117 0 00-1.2207-.1401C2.418 5.1597 0 7.5779 0 10.5603c0 2.2203 1.341 4.1274 3.2568 4.957a5.3734 5.3734 0 00-.7372 2.7227c0 2.9823 2.4175 5.4002 5.4002 5.4002 1.6627 0 3.1492-.7522 4.1397-1.934.9906 1.1818 2.4773 1.934 4.1398 1.934 2.983 0 5.4004-2.418 5.4004-5.4002 0-.9719-.258-1.883-.7073-2.6708C22.7283 14.7068 24 12.8418 24 10.6795c0-2.9823-2.4175-5.4006-5.3998-5.4006-.417 0-.8223.049-1.2121.1384C17.2112 2.5949 14.867.3598 11.9998.3598zm-5.717 6.8683h10.5924c.7458 0 1.352.605 1.352 1.3487v7.6463c0 .7438-.6062 1.3482-1.352 1.3482h-3.6085l-7.24 3.5491 1.1008-3.5491h-.8447c-.7458 0-1.3522-.6044-1.3522-1.3482V8.5768c0-.7438.6064-1.3487 1.3522-1.3487Z"
}

}
]
}
)(e)
}
function T6(e){
return W({
tag:"svg",attr:{
role:"img",viewBox:"0 0 24 24"
}
,child:[{
tag:"title",attr:{

}
,child:[]
}
,{
tag:"path",attr:{
d:"M19.06 5.3327c.4517-.1936.7744-.2581 1.097-.1936.5163.1291.7744.5163.968.7098.1936.3872.9034.7744 1.2261.8389.2581.0645.7098-.6453 1.0325-1.2906.3227-.5808.5163-1.3552.4517-1.5488-.0645-.1936-.968-.5808-1.1616-.5808-.1291 0-.3872.1291-.8389.0645-.4517-.0645-.9034-.5808-1.1616-.968-.4517-.6453-1.097-1.0325-1.6778-1.3552-.6453-.3227-1.3552-.5163-2.065-.6453-1.0325-.2581-2.065-.4517-3.0975-.3227-.5808.0645-1.2906.1291-1.8069.3227-.0645 0-.1936.1936-.0645.1936s.5808.0645.5808.0645-.5807.1292-.5807.2583c0 .1291.0645.1291.1291.1291.0645 0 1.4842-.0645 2.065 0 .6453.1291 1.3552.4517 1.8069 1.2261.7744 1.4197.4517 2.7749.2581 3.2266-.968 2.1295-8.6472 15.2294-9.0344 16.1328-.3873.9034-.5163 1.4842.5807 2.065s1.6778.3227 2.0005-.0645c.3872-.5163 7.0339-17.1654 9.2925-18.2624zm-3.6138 8.7117h1.5488c1.0325 0 1.2261.5163 1.2261.7098.0645.5163-.1936 1.1616-1.2261 1.1616h-.968l.7744 1.2906c.4517.7744.2581 1.1616 0 1.4197-.3872.3872-1.2261.3872-1.6778-.4517l-.9034-1.5488c-.6453 1.4197-1.2906 2.9684-2.065 4.7753h4.0009c1.9359 0 3.5492-1.6133 3.5492-3.5492V6.5588c-.0645-.1291-.1936-.0645-.2581 0-.3872.4517-1.4842 2.0004-4.001 7.4856zm-9.8087 8.0019h-.3227c-2.3231 0-4.1945-1.8714-4.1945-4.1945V7.0105c0-2.3231 1.8714-4.1945 4.1945-4.1945h9.3571c-.1936-.1936-.968-.5163-1.7423-.4517-.3227 0-.968.1291-1.3552-.1291-.3872-.3227-.3227-.5163-.9034-.5163H4.9277c-2.6458 0-4.7753 2.1295-4.7753 4.7753v11.7447c0 2.6458 2.1295 4.7753 4.4527 4.7108.6452 0 .8388-.5162 1.0324-.9034zM20.4152 6.9459v10.9058c0 2.3231-1.8714 4.1945-4.1945 4.1945H11.897s-.3872 1.0325.8389 1.0325h3.8719c2.6458 0 4.7753-2.1295 4.7753-4.7753V8.8173c.0646-.9034-.7098-1.4842-.9679-1.8714zm-18.5851.0646v10.8413c0 1.9359 1.6133 3.5492 3.5492 3.5492h.5808c0-.0645.7744-1.4197 2.4522-4.2591.1936-.3872.4517-.7744.7098-1.2261H4.4114c-.5808 0-.9034-.3872-.968-.7098-.1291-.5163.1936-1.1616.9034-1.1616h2.3877l3.033-5.2916s-.7098-1.2906-.9034-1.6133c-.2582-.4517-.1291-.9034.129-1.1615.3872-.3872 1.0325-.5808 1.6778.4517l.2581.3872.2581-.3872c.5808-.8389.968-.7744 1.2906-.7098.5163.1291.8389.7098.3872 1.6133L8.864 14.0444h1.3552c.4517-.7744.9034-1.5488 1.3552-2.3877-.0645-.3227-.1291-.7098-.0645-1.0325.0645-.5163.3227-.968.6453-1.3552l.3872.6453c1.2261-2.1295 2.1295-3.9364 2.3877-4.6463.1291-.3872.3227-1.1616.1291-1.8069H5.3794c-2.0005.0001-3.5493 1.6134-3.5493 3.5494zM4.605 17.7872c0-.0645.7744-1.4197.7744-1.4197 1.2261-.3227 1.8069.4517 1.8714.5163 0 0-.8389 1.4842-1.097 1.7423s-.5808.3227-.9034.2581c-.5164-.129-.839-.6453-.6454-1.097z"
}

}
]
}
)(e)
}
const Wt="/assets/apiicon-291187be.svg",E6="/assets/Infatica-458aec25.png",C6="/assets/roboapply-e2df5327.png",b6="/assets/Gladia-59e313b8.png",P6="/assets/adline-457e125b.png",k6="/assets/automation-8134e305.png",L6="/assets/avatar-14b92b6f.jpg",g0="/assets/car-icon-6a62cf4e.svg",v0="/assets/travel-icon-ae8323b8.svg",y0="/assets/hardware-icon-45387956.svg",A6="/assets/fishing_app-6ac07d5f.png",M6="/assets/box-hero-app-5dd5f194.png",O6="/assets/kasokoo-ea280ef8.png",R6="/assets/dryeye-96cb73b0.png",_6="/assets/chatswap-9de53e8f.png",z6="/assets/Health-tunnel-6d63f0a8.png",I6="/assets/vpn-9ca52cf9.png",N6="/assets/transitpay-45140e91.jpg",j6="/assets/web_1-20f1d4fd.png",D6="/assets/web_2-e7986096.png",V6="/assets/web_3-4125b448.png",F6="/assets/web_4-c70ae2b4.png",B6="/assets/web_5-9b119600.png",$6="/assets/new_1-38f3dde8.png",H6="/assets/new_2-a65858cf.png",U6="/assets/new_3-28e621a9.png",W6="/assets/new_4-4f26a2ea.png",G6="/assets/new_5-d61642ba.png",K6="/assets/flutter-4140bf2f.jpg",Y6="/assets/small-b2e953b4.jpg",X6="/assets/Fam_1-397b6572.png",q6="/assets/Fam_2-c1cac161.png",Q6="/assets/Fam_3-53d607df.png",J6="/assets/Fam_4-050e0bba.png",Z6="/assets/Fam_5-0677d595.png",e7="/assets/Fam_6-1e579eab.png";
function t7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24"
}
,child:[{
tag:"path",attr:{
d:"M11.03 2.59a1.501 1.501 0 0 1 1.94 0l7.5 6.363a1.5 1.5 0 0 1 .53 1.144V19.5a1.5 1.5 0 0 1-1.5 1.5h-5.75a.75.75 0 0 1-.75-.75V14h-2v6.25a.75.75 0 0 1-.75.75H4.5A1.5 1.5 0 0 1 3 19.5v-9.403c0-.44.194-.859.53-1.144ZM12 3.734l-7.5 6.363V19.5h5v-6.25a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75v6.25h5v-9.403Z"
}

}
]
}
)(e)
}
function n7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24"
}
,child:[{
tag:"path",attr:{
d:"M12 2.5a5.5 5.5 0 0 1 3.096 10.047 9.005 9.005 0 0 1 5.9 8.181.75.75 0 1 1-1.499.044 7.5 7.5 0 0 0-14.993 0 .75.75 0 0 1-1.5-.045 9.005 9.005 0 0 1 5.9-8.18A5.5 5.5 0 0 1 12 2.5ZM8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"
}

}
]
}
)(e)
}
function r7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24"
}
,child:[{
tag:"path",attr:{
d:"M7.25 6a.75.75 0 0 0-.75.75v7.5a.75.75 0 0 0 1.5 0v-7.5A.75.75 0 0 0 7.25 6ZM12 6a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 0 1.5 0v-4.5A.75.75 0 0 0 12 6Zm4 .75a.75.75 0 0 1 1.5 0v9.5a.75.75 0 0 1-1.5 0v-9.5Z"
}

}
,{
tag:"path",attr:{
d:"M3.75 2h16.5c.966 0 1.75.784 1.75 1.75v16.5A1.75 1.75 0 0 1 20.25 22H3.75A1.75 1.75 0 0 1 2 20.25V3.75C2 2.784 2.784 2 3.75 2ZM3.5 3.75v16.5c0 .138.112.25.25.25h16.5a.25.25 0 0 0 .25-.25V3.75a.25.25 0 0 0-.25-.25H3.75a.25.25 0 0 0-.25.25Z"
}

}
]
}
)(e)
}
function i7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24"
}
,child:[{
tag:"path",attr:{
d:"M11.063 1.456a1.749 1.749 0 0 1 1.874 0l8.383 5.316a1.751 1.751 0 0 1 0 2.956l-8.383 5.316a1.749 1.749 0 0 1-1.874 0L2.68 9.728a1.751 1.751 0 0 1 0-2.956Zm1.071 1.267a.25.25 0 0 0-.268 0L3.483 8.039a.25.25 0 0 0 0 .422l8.383 5.316a.25.25 0 0 0 .268 0l8.383-5.316a.25.25 0 0 0 0-.422Z"
}

}
,{
tag:"path",attr:{
d:"M1.867 12.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z"
}

}
,{
tag:"path",attr:{
d:"M1.867 16.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z"
}

}
]
}
)(e)
}
function o7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
}
,child:[{
tag:"path",attr:{
d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
}

}
,{
tag:"path",attr:{
d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
}

}
]
}
)(e)
}
function w0(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
}
,child:[{
tag:"polyline",attr:{
points:"15 18 9 12 15 6"
}

}
]
}
)(e)
}
function x0(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
}
,child:[{
tag:"polyline",attr:{
points:"9 18 15 12 9 6"
}

}
]
}
)(e)
}
function s7(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
}
,child:[{
tag:"path",attr:{
d:"M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
}

}
]
}
)(e)
}
function Os(e){
return W({
tag:"svg",attr:{
viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"
}
,child:[{
tag:"path",attr:{
d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
}

}
,{
tag:"path",attr:{
d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
}

}
]
}
)(e)
}
const W2=x.createContext(null);
function a7({
children:e
}
){
const[t,n]=x.useState("EN"),r=()=>{
t==="EN"?(n("JP"),window.localStorage.setItem("language","JP"),document.documentElement.classList.add("JP")):(n("EN"),window.localStorage.setItem("language","EN"),document.documentElement.classList.remove("JP"))
}
;
return x.useEffect(()=>{
const i=window.localStorage.getItem("language");
i?(n(i),i==="JP"&&document.documentElement.classList.add("JP")):window.matchMedia("(prefers-color-scheme: JP)").matches&&(n("JP"),document.documentElement.classList.add("JP"))
}
,[]),E.jsx(W2.Provider,{
value:{
language:t,toggleLanguage:r
}
,children:e
}
)
}
function Zo(){
const e=x.useContext(W2);
if(e===null)throw new Error("useLanguage must be used within a LanguageContextProvider");
return e
}
const vC={
title:{
jp:"こんにちは、リクです",en:"Hi, I'm Riku"
}
,subtitle:"Fullstack Mobile & Web Developer ",description:{
jp:`私は佐藤リク、日本出身のフルスタック開発者です。キャリアを前進させ、インスピレーションを与えるプロジェクトに参加することを目標としています。

ここでは私の作品とウェブ開発への情熱を紹介します。

一緒にデジタルソリューションを形作り、未来を創造しましょう！`,en:`I'm Riku Sato, a fullstack developer from Japan with the goal of advancing my career and participating in inspiring projects.

 Here I present my work and my passion for web development.

 Let's shape digital solutions together and shape the future!`
}
,buttons:[{
name:"Projects",label:{
jp:"私のプロジェクト",en:"My Projects"
}
,icon:s7,color:"secondary-btn"
}
],profilepicture:L6
}
,S0=[{
title:"Infatica — Enterprise Proxy & Data Collection Solutions",category:"web",description:"Infatica is a scalable proxy and data intelligence platform offering over 20 million IPs across 195 countries, powering secure data collection, proxy management, and scraping automation tools. It provides residential, mobile, and datacenter proxies along with APIs and custom scraping services for advertising, SEO monitoring, e‑commerce pricing, and brand protection.",description_EN:"Infatica is a scalable proxy and data intelligence platform offering over 20 million IPs across 195 countries, powering secure data collection, proxy management, and scraping automation tools. It provides residential, mobile, and datacenter proxies along with APIs and custom scraping services for advertising, SEO monitoring, e‑commerce pricing, and brand protection.",technologies:[{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Python",icon:hc,color:"#3776AB"
}
,{
name:"Go",icon:c6,color:"#00ADD8"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Redis",icon:y6,color:"#DC382D"
}
,{
name:"Prometheus",icon:v6,color:"#E6522C"
}
],image:E6,deploymenturl:"https://infatica.io/",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#1F2937"
}

}
,{
title:"roboapply",category:"web",description:"Automated job application processing across multiple platforms like LinkedIn, Indeed, Dice, and more. AI-powered resume and cover letter generation, tailored for each job. Real-time interview coaching using AI. Resume scoring and optimization for ATS compliance. User-friendly dashboard for profile management, job tracking, and application automation. Subscription-based plans with scalable architecture to support high-volume users.",description_EN:"Automated job application processing across multiple platforms like LinkedIn, Indeed, Dice, and more. AI-powered resume and cover letter generation, tailored for each job. Real-time interview coaching using AI. Resume scoring and optimization for ATS compliance. User-friendly dashboard for profile management, job tracking, and application automation. Subscription-based plans with scalable architecture to support high-volume users.",technologies:[{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Python",icon:hc,color:"#3776AB"
}
,{
name:"OpenAI",icon:no,color:"#412991"
}
,{
name:"AWS",icon:m0,color:"#FF9900"
}
],image:C6,deploymenturl:"https://roboapply.co/",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#111827"
}

}
,{
title:"Gladia — Real-Time Multilingual Speech-to-Text API",category:"web",description:"Gladia offers a cutting-edge AI-powered speech-to-text API that delivers industry-leading accuracy, sub-300ms latency, and support for over 100 languages and accents. Designed for real-time transcription and audio intelligence, it enables applications like voice agents, contact centers, meeting assistants, and sales enablement platforms.",description_EN:"Gladia offers a cutting-edge AI-powered speech-to-text API that delivers industry-leading accuracy, sub-300ms latency, and support for over 100 languages and accents. Designed for real-time transcription and audio intelligence, it enables applications like voice agents, contact centers, meeting assistants, and sales enablement platforms.",technologies:[{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"OpenAI Whisper",icon:no,color:"#412991"
}
,{
name:"AWS",icon:m0,color:"#FF9900"
}
,{
name:"WebSocket",icon:mc,color:"#4B5563"
}
,{
name:"REST Api",icon:Wt
}
],image:b6,deploymenturl:"https://www.gladia.io/",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#0B1727"
}

}
,{
title:"Adaline AI (SaaS)",category:"web",description:"Unified platform for product and engineering teams to develop, evaluate, deploy, and monitor AI apps and prompts at scale. Built with React and Node.js, it handles high-volume workloads using OpenAI and LangChain.",description_EN:"Unified platform for product and engineering teams to develop, evaluate, deploy, and monitor AI apps and prompts at scale. Built with React and Node.js, it handles high-volume workloads using OpenAI and LangChain.",technologies:[{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"OpenAI",icon:no,color:"#412991"
}
],image:P6,deploymenturl:"https://www.adaline.ai/",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#111827"
}

}
,{
title:"Fox Club Automation",category:"web",description:"Fox Country Club の会員向けに、自動化されたゴルフティータイム予約システムを開発しました。高速で安定したスケジュール自動化により予約プロセスを効率化し、リアルタイムの監視ダッシュボードで管理者が自動化の動き、予約ステータス、システムのパフォーマンスを効率的に把握できるようにしました。",description_EN:"Developed an automated golf tee time reservation system for members of Fox Country Club, streamlining the booking process with fast and reliable scheduling automation. The platform also includes a real-time monitoring dashboard that allows administrators to track automation activity, reservation status, and system performance efficiently.",technologies:[{
name:"Python",icon:hc,color:"#3776AB"
}
,{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Vite",icon:pf,color:"#646CFF"
}
,{
name:"REST API",icon:Wt
}
],image:k6,deploymenturl:"https://automation.whitelotusbk.ai/",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#4A6741"
}

}
,{
title:"Fishing in Denmark",category:"mobile",description:"With the Fishing in Denmark app, you can plan your next fishing trip or find inspiration for adventure in the Danish angling country. Our map of over 3,000 punks with over 1,600 detailed fishing spots provides inspiration to explore.",description_EN:"With the Fishing in Denmark app, you can plan your next fishing trip or find inspiration for adventure in the Danish angling country. Our map of over 3,000 punks with over 1,600 detailed fishing spots provides inspiration to explore.",technologies:[{
name:"Kotlin",icon:Vr,color:"#7F52FF"
}
,{
name:"Swift",icon:Fr,color:"#FA7343"
}
,{
name:"Google Maps SDK",icon:u6,color:"#4285F4"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
],image:A6,appstoreurl:"https://apps.apple.com/us/app/fishing-in-denmark/id1574456738",playstoreurl:"https://play.google.com/store/apps/details?id=fishing.in.denmark",appstoreicon:pc,playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#70B9BE"
}

}
,{
title:"BoxHero",category:"mobile",description:"Inventory Management Simplified: BoxHero makes inventory management easier than ever. A powerful app that boasts a simple, intuitive user interface, BoxHero suits all businesses and industries for inventory tracking. Here’s a comprehensive overview of all the features to manage your stock and optimize your inventory.",description_EN:"Inventory Management Simplified: BoxHero makes inventory management easier than ever. A powerful app that boasts a simple, intuitive user interface, BoxHero suits all businesses and industries for inventory tracking. Here’s a comprehensive overview of all the features to manage your stock and optimize your inventory.",technologies:[{
name:"Flutter",icon:Bu,color:"#02569B"
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Cloud",icon:jr,color:"#1A73E8"
}
,{
name:"LiveKit / WebRTC",icon:mc,color:"#333333"
}
],image:M6,appstoreurl:"https://apps.apple.com/us/app/inventory-management-boxhero/id1325512157",playstoreurl:"https://play.google.com/store/apps/details?id=com.bgpworks.boxhero",appstoreicon:pc,playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#FFD5BD"
}

}
,{
title:"Kasookoo",category:"mobile",description:"Kasookoo - the business phone system that runs through an app on your smartphone. Liberate yourself from the costs and constraints of physical phone lines, desk phones, and business mobiles.",description_EN:"Kasookoo - the business phone system that runs through an app on your smartphone. Liberate yourself from the costs and constraints of physical phone lines, desk phones, and business mobiles.",technologies:[{
name:"Kotlin",icon:Vr,color:"#7F52FF"
}
,{
name:"Swift",icon:Fr,color:"#FA7343"
}
,{
name:"LiveKit / WebRTC",icon:mc,color:"#333333"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Cloud Hosting",icon:jr,color:"#1A73E8"
}
],image:O6,appstoreurl:"https://apps.apple.com/us/app/kasookoo/id1451964697",playstoreurl:"https://play.google.com/store/apps/details?id=com.kasookoo.android",appstoreicon:pc,playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#E3964A"
}

}
,{
title:"Dry Eye Follow-Up",category:"mobile",description:"A portable software suite designed to help patients track dry eye symptoms and treatments, helps patients to better communicate their needs to their optometrist or ophthalmologist and resulting in the optimal care your patients deserve. This application is closely connected to the software of IDRA system. The doctor after the exam, can send the result of all the exams taken;
 in this way the patient can have always handy these data.",description_EN:"A portable software suite designed to help patients track dry eye symptoms and treatments, helps patients to better communicate their needs to their optometrist or ophthalmologist and resulting in the optimal care your patients deserve. This application is closely connected to the software of IDRA system. The doctor after the exam, can send the result of all the exams taken;
 in this way the patient can have always handy these data.",technologies:[{
name:"Kotlin",icon:Vr,color:"#7F52FF"
}
,{
name:"Swift",icon:Fr,color:"#FA7343"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Cloud Hosting",icon:jr,color:"#1A73E8"
}
],image:R6,playstoreurl:"https://play.google.com/store/apps/details?id=com.sbmsistemi.dryeyefollowup",playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#9EC5FE"
}

}
,{
title:"Health Tunnel",category:"mobile",description:"Healthtunnel is revolutionizing healthcare by making it more accessible and efficient. Our innovative platform integrates online and offline services to cater to the diverse needs of the Indian healthcare market. With over three years of expertise, we have established a strong user base through our Android and iOS app and website, specializing in weight loss, smart clinics, and comprehensive pharmacy and medical services.",description_EN:"Healthtunnel is revolutionizing healthcare by making it more accessible and efficient. Our innovative platform integrates online and offline services to cater to the diverse needs of the Indian healthcare market. With over three years of expertise, we have established a strong user base through our Android and iOS app and website, specializing in weight loss, smart clinics, and comprehensive pharmacy and medical services.",technologies:[{
name:"Flutter",icon:Bu,color:"#02569B"
}
,{
name:"Dart",icon:s6,color:"#00B4AB"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Cloud Hosting",icon:jr,color:"#1A73E8"
}
],image:z6,playstoreurl:"https://play.google.com/store/apps/details?id=com.healthtunnel",playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#C3FBD8"
}

}
,{
title:"V2VPN",category:"mobile",description:"V2VPN is a lightning and fast app provide fast, free VPN proxy service.You don't need any configuration, just click the 'connect' button, you can access the Internet securely and anonymously.",description_EN:"V2VPN is a lightning and fast app provide fast, free VPN proxy service.You don't need any configuration, just click the 'connect' button, you can access the Internet securely and anonymously.",technologies:[{
name:"Kotlin",icon:Vr,color:"#7F52FF"
}
,{
name:"Swift",icon:Fr,color:"#FA7343"
}
,{
name:"Java",icon:i6,color:"#007396"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"REST Api",icon:Wt
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Cloud Hosting",icon:jr,color:"#1A73E8"
}
],image:I6,playstoreurl:"https://play.google.com/store/apps/details?id=com.wrongchao.v2vpn",playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#FCE2CE"
}

}
,{
title:"ChatSwap",category:"mobile",description:"チャットやオンデマンドメッセージでメンバーとつながり、ストーリーやショート動画、写真でスキルや趣味を共有できます。相談や対話のためのビデオ／音声通話、ライブ配信でのステッカーやギフトなど、コミュニティ向けのソーシャル機能を備えています。",description_EN:"chat 💬 and message members on-demand. share stories, short videos, pictures of your talents, skills, passion, hobbies, interests, career. video calling or audio calls for consultation, deeper insight , advice, one-on-one virtual interaction and exchange / learning with talented sharing members. send stickers, gifts, awards to live-streaming members or earn through virtual awards and gifts by building your own following and audience via top notch curated live-streaming content and recordings.",technologies:[{
name:"Kotlin",icon:Vr,color:"#7F52FF"
}
,{
name:"Swift",icon:Fr,color:"#FA7343"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"Mapbox",icon:p6,color:"#000000"
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
,{
name:"Cloud Hosting",icon:jr,color:"#1A73E8"
}
],image:_6,playstoreurl:"https://play.google.com/store/apps/details?id=com.globalnetwork.chatswop&hl=en",playstoreicon:Zn,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#FCE2CE"
}

}
,{
title:"TransitPay",category:"mobile",description:"Transit Pay はモバイルファーストの決済プラットフォームで、個人〜小規模事業が抱える共通の課題 —— 対面でのカード決済がまだ高コストで複雑であること —— を解消することを目的にしています。タクシー運転手からマーケットの出店者まで、多くが現金や旧来の手段に頼っているのは、従来の POS には高い端末コストや契約、運用負荷が伴うためです。Transit Pay はスマートフォンと軽量な決済端末だけで、シンプルで信頼性が高く安全なカード決済をどこでも受け付けられるようにします。MVP はスピード、信頼性、現場での使いやすさにフォーカスしています。（ストア公開前のプロジェクトです。）",description_EN:"TransitPay is a mobile-first payments platform built to solve a simple but widespread problem: accepting in-person payments is still too expensive and complex for small businesses and independent operators. From taxi drivers to market vendors, many rely on cash or outdated systems because traditional POS infrastructure comes with high hardware costs, contracts, and friction. TransitPay changes that by delivering a simple, reliable, and secure way to accept card payments anywhere using a smartphone and lightweight payment device. The MVP focuses on speed, reliability, and real-world usability.",technologies:[{
name:"React Native",icon:ff,color:"#61DAFB"
}
,{
name:"Supabase",icon:U2,color:"#3ECF8E"
}
,{
name:"OpenAI",icon:no,color:"#412991"
}
,{
name:"PostgreSQL",icon:g6,color:"#4169E1"
}
],image:N6,colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#0B2A57"
}

}
],yC=[{
title:"SynRo — Smart Eye Care Platform",category:"web",description:"SynRo では、スマートなテクノロジーを通じて高度な眼科ケアを身近なものにします。DryEyeGuide で目の快適さを記録し、パーソナライズされたガイドを受け取れます。今すぐダウンロードしてご利用いただけます。",description_EN:"At SynRo, we make advanced eye care accessible through smart technology. With our DryEyeGuide, you can track your eye comfort and receive personalized guidance. Available to download now.",technologies:[{
name:"React",icon:sr,color:"#61DAFB"
}
,{
name:"Vite",icon:pf,color:"#646CFF"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"MongoDB",icon:Xt,color:"#449C45"
}
],photos:[j6,D6,V6,F6,B6],deploymenturl:"https://synro.life",colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#1F2937"
}

}
,{
title:"Taking Monday",category:"mobile",description:"Taking Monday はクロスプラットフォーム対応の Expo / React Native アプリです。インパクトのあるグラフィティ調の UI で、訪問者が「グッドシングス」「グッドウィッシュ」のカウンターをタップしたり「ショーアップ」ウォールを閲覧したりできます。Firebase が共有カウントとウォールデータを同期します。ロゴの長押しで開く隠し管理フローから、Firebase Auth と Firestore に基づく安全なダッシュボードにアクセスでき、一般ユーザーには管理ツールを見せずにキュレーションやコンテンツ管理ができます。",description_EN:"Taking Monday is a cross-platform Expo / React Native app with a bold, graffiti-style UI. Visitors tap “Good things” and “Good wishes” counters and browse a “show up” wall of people, while Firebase keeps shared counts and wall data in sync. A hidden admin flow (long-press on the logo) unlocks a secure dashboard backed by Firebase Auth and Firestore so you can curate the wall and manage content without exposing admin tools to casual users.",technologies:[{
name:"React Native",icon:ff,color:"#61DAFB"
}
,{
name:"Node.js",icon:at,color:"#339933"
}
,{
name:"Firebase",icon:Yt,color:"#FFCA28"
}
,{
name:"REST API",icon:Wt
}
,{
name:"OpenAI",icon:no,color:"#412991"
}
],photos:[$6,H6,U6,W6,G6],colors:{
main:"main-btn",second:"secondary-btn",icon:"white",projectcolor:"#111827"
}

}
],T0={
content:{
jp:"GitHubで他のプロジェクトを見る",en:"More Projects on Github"
}

}
,wC=[{
skillsTitle:"Web Development",skills:[{
title:"HTML5",hash:"#HTML5",icon:r6,color:"#F1662A"
}
,{
title:"CSS3",hash:"#CSS3",icon:t6,color:"#1572B6"
}
,{
title:"JavaScript",hash:"#JavaScript",icon:f6,color:"#F7DF1E"
}
,{
title:"TypeScript",hash:"#TypeScript",icon:S6,color:"#007ACC"
}
,{
title:"React",hash:"#React",icon:sr,color:"#61DAFB"
}
,{
title:"Next.js",hash:"#Next.js",icon:m6,color:"#000000"
}
,{
title:"Vite",hash:"#Vite",icon:pf,color:"#646CFF"
}
,{
title:"Node.js",hash:"#Node.js",icon:at,color:"#339933"
}
,{
title:"Express",hash:"#Express",icon:a6,color:"#000000"
}
,{
title:"MongoDB",hash:"#MongoDB",icon:Xt,color:"#449C45"
}
,{
title:"MySQL",hash:"#MySQL",icon:h6,color:"#4479A1"
}
,{
title:"Tailwind CSS",hash:"#TailwindCSS",icon:x6,color:"#38B2AC"
}
,{
title:"Git",hash:"#Git",icon:l6,color:"#F05032"
}
,{
title:"GitHub",hash:"#GitHub",icon:n6,color:"#181717"
}
,{
title:"Rust",hash:"#Rust",icon:w6,color:"#000000"
}
]
}
],xC=[{
skillsTitle:"Mobile Development",skills:[{
title:"Flutter",hash:"#Flutter",icon:Bu,color:"#02569B"
}
,{
title:"React Native",hash:"#ReactNative",icon:ff,color:"#61DAFB"
}
,{
title:"Firebase",hash:"#Firebase",icon:Yt,color:"#FFCA28"
}
,{
title:"Swift",hash:"#Swift",icon:Fr,color:"#FA7343"
}
,{
title:"Kotlin",hash:"#Kotlin",icon:Vr,color:"#7F52FF"
}
,{
title:"Supabase",hash:"#Supabase",icon:U2,color:"#3ECF8E"
}
,{
title:"GraphQL",hash:"#GraphQL",icon:d6,color:"#E10098"
}
,{
title:"Android Studio",hash:"#AndroidStudio",icon:o6,color:"#3DDC84"
}
,{
title:"Xcode",hash:"#Xcode",icon:T6,color:"#147EFB"
}
]
}
],l7=[{
jp:"ホーム",en:"Home",hash:"#home",icon:t7
}
,{
jp:"スキル",en:"Skills",hash:"#skills",icon:i7
}
,{
jp:"プロジェクト",en:"Projects",hash:"#projects",icon:r7
}
,{
jp:"ブログ",en:"Blog",hash:"#blog",icon:o7
}
,{
jp:"私について",en:"About me",hash:"#about-me",icon:n7
}
],E0=l7,SC={
heading:{
jp:"協業のストーリー",en:"Stories from collaborations"
}
,kicker:{
jp:"クライアントの声と、私の仕事への向き合い方",en:"Client voices and how I approach the work"
}
,intro:{
jp:"大型のフルスタック案件を軸にしつつ、小さなスコープの依頼にも同じ誠実さで向き合います。予算や期間がコンパクトでも、コミュニケーション・品質・スピードのバランスは変えません。以下では実際のフィードバックと、テキストだけでつづる仕事の考え方を並べています。",en:"Large, full-stack engagements anchor my practice — and I invest just as seriously in smaller scopes. A compact budget or timeline does not mean compact care: communication, quality, and speed stay balanced. Below are real client feedback snapshots alongside short essays on how I think across the stack, with people, and under pressure."
}

}
,TC=[{
id:"upwork-dry-eye-platform",kind:"screenshot",scale:"large",title:{
jp:"医療アプリのフルスタック再構築（Flutter & Node.js）",en:"Full-stack medical app rebuild (Flutter & Node.js)"
}
,meta:{
jp:"2025年9月9日〜10月27日 · 固定価格 · 5.0",en:"Sep 9 – Oct 27, 2025 · Fixed price · 5.0"
}
,body:{
jp:"要件が重なり合う医療ドメインでは、画面のわかりやすさと計測・AIまわりの堅牢さを同時に満たす必要がありました。フロントとバックエンドを一気通貫で担い、リスクを早い段階で言語化しながら進めた大型案件です。",en:"In a regulated, measurement-heavy medical product, the UI had to feel effortless while the AI-assisted tooling stayed dependable. I owned both frontend and backend, surfacing risks early and shipping in tight collaboration with the client."
}
,clientQuote:{
jp:"リクとの仕事は素晴らしいものでした。フルスタックの医療アプリをゼロから構築し、複雑なAIベースの計測ツールと滑らかで直感的なインターフェースを実現してくれました。フロントとバックエンドを精度と信頼性、そして優れたコミュニケーションで扱う力により、開発プロセス全体が驚くほど効率的になりました。リクは主体的で細部に丁寧で、技術的な課題をエレガントな解決へと翻訳する方法を本当に理解しています。世界水準のフルスタック開発者をお探しなら、心からおすすめできます。今後のプロジェクトでもぜひまた協力したいです。",en:"Working with Riku has been outstanding. He built our full-stack medical app from the ground up, including complex AI-based measurement tools and a smooth, intuitive interface. His ability to handle both frontend and backend with precision, reliability, and excellent communication made the entire development process remarkably efficient. Riku is proactive, detail-oriented, and truly understands how to translate technical challenges into elegant solutions. I can fully recommend him to anyone looking for a world-class full-stack developer. We will definitely collaborate again in future projects."
}
,image:K6,tags:["Collaborative","Committed to Quality","Clear Communicator","Reliable","Detail Oriented"]
}
,{
id:"upwork-flutter-api",kind:"screenshot",scale:"small",title:{
jp:"シンプルな Flutter アプリと REST API 連携",en:"Simple Flutter app with REST API integration"
}
,meta:{
jp:"2025年9月2日 · 固定価格 · 5.0",en:"Sep 2, 2025 · Fixed price · 5.0"
}
,body:{
jp:"スコープは小さくても、期待値は大きい —— それがこの種の依頼です。JSON API との接続と読みやすい UI を短いサイクルで揃え、テストしやすい構造にまとめました。小さな案件だからといって手を抜かない、という姿勢をここで示したいと思います。",en:"Small scope does not mean small expectations. I wired a clean Flutter client to a JSON REST API, tightened the UI, and kept the structure easy to extend and test. This is the same rigor I bring to larger builds — just focused on a faster finish line."
}
,clientQuote:{
jp:"★★★★★ 五つ星。リクは依頼どおりを正確に届けてくれました。迅速で信頼でき、プロフェッショナル。素晴らしい Flutter 開発者でコミュニケーションも抜群。次の案件でもぜひまた雇いたいです。",en:"5 Stars ★★★★★ Riku delivered exactly what I asked for. Fast, reliable, and professional. Great Flutter developer and excellent communicator. Will hire again for future projects."
}
,image:Y6,tags:["Reliable","Professional","Clear Communicator"]
}
,{
id:"essay-stack",kind:"text",textTheme:"stack",title:{
jp:"ひとつのフレームワークを越えて",en:"Beyond a single framework"
}
,subtitle:{
jp:"モバイル、Web、バックエンド、データ、インフラまで",en:"Mobile, web, backends, data, and infra touchpoints"
}
,body:{
jp:"Flutter や React Native だけでなく、Web では React / Vite、サーバでは Node や Python、データは MongoDB や PostgreSQL、必要ならクラウドやキャッシュまで —— 道具は課題に合わせて選びます。大事なのは「何がユーザー価値と運用コストに効くか」を先に決め、そのために複数レイヤーをつなぐ想像力と経験を持つことです。",en:"I work across Flutter and React Native, React and Vite on the web, Node and Python on the server, MongoDB and PostgreSQL (and peers) for data, plus cloud and caching when the problem calls for it. The through-line is choosing tools for user value and operability — then stitching layers together with judgment earned from shipped work."
}

}
,{
id:"essay-communication",kind:"text",textTheme:"communication",title:{
jp:"見えないリスクを、共有する言葉に変える",en:"Making invisible risks visible — together"
}
,subtitle:{
jp:"期待のすり合わせと非同期での安心感",en:"Alignment, async updates, and calm timelines"
}
,body:{
jp:"要件が変わるのは自然なことです。私は早期にトレードオフを文章と図で示し、優先順位と代替案をセットで出すようにしています。技術的な不確実性を正直に共有しつつ、次の一歩が常に分かる状態をつくる —— それが長期的な信頼につながると信じています。",en:"Requirements evolve;
 surprises are normal. I try to name trade-offs early — in writing, with options — so priorities stay shared across time zones. Honest notes about technical risk plus a clear “what happens next” beat silent heroics every time."
}

}
,{
id:"essay-quality",kind:"text",textTheme:"quality",title:{
jp:"品質は、派手さより先に積み上げる",en:"Quality before flash"
}
,subtitle:{
jp:"保守性、エッジケース、体験の一貫性",en:"Maintainability, edge cases, and consistent UX"
}
,body:{
jp:"読み手のあるコード、予測可能な状態管理、失敗時の挙動、そしてアクセシビリティに近い配慮 —— 完成品の写真より、日々の細部に品質があります。レビューしやすさとテストしやすさを意識し、「あとで直す」を減らす設計を心がけています。",en:"Quality shows up in readable modules, predictable state and failure modes, and UX that still makes sense on bad networks. I bias toward review-friendly, test-friendly structures so “we’ll fix it later” does not become structural debt."
}

}
,{
id:"essay-speed",kind:"text",textTheme:"speed",title:{
jp:"速さは、秩序があって初めて価値になる",en:"Speed that stays disciplined"
}
,subtitle:{
jp:"スコープの線引きと再利用で加速する",en:"Scope discipline, reuse, and crisp handoffs"
}
,body:{
jp:"速く返すことと雑に返すことは別です。MVP の境界を明示し、既存のパターンを再利用し、ブロッカーを即座にエスカレーションする —— この運用がスピードを生みます。クライアントには早いフィードバックループと短いデモで安心感を返すことを大切にしています。",en:"Fast feedback is not careless shipping. I keep MVP boundaries explicit, reuse proven patterns, and escalate blockers immediately. Short demo loops and predictable check-ins let stakeholders feel velocity without losing control."
}

}
],EC={
heading:{
jp:"家族と、歩いてきた時間",en:"Family and the years that shaped me"
}
,kicker:{
jp:"かけがえのない人たちへ、感謝を込めて",en:"Grateful for the people who anchor my life"
}

}
,CC=[{
id:"fam-1",image:X6,title:{
jp:"両親と私",en:"My parents and me"
}
,story:{
jp:"ここに立てるのは、最初に私を信じ、背中を押してくれたふたりのおかげです。幼い頃からの小さな好奇心を笑わずに育ててくれ、対等な大人になってからも静かに見守ってくれました。今の仕事への誠実さは、このふたりから受け取った温かさの延長だと感じています。心からありがとう。",en:"I stand where I am because two people believed in me before I knew how to believe in myself. They nurtured even my smallest curiosities without ridicule, and they keep a steady, quiet presence now that I am grown. The integrity I bring to client work is an extension of the warmth they gave me first — thank you, always."
}

}
,{
id:"fam-2",image:q6,title:{
jp:"兄と私",en:"My brother and me"
}
,story:{
jp:"同じ屋根の下で育った仲間であり、いちばん長く知る味方です。幼いころのふたり遊びから、今の大人同士の会話まで、言葉にしなくても通じる空気があります。遠くにいても、故郷のようでいてくれる存在に、いつも支えられています。",en:"He is the witness to my childhood and still the teammate who reads me without a long explanation. From games we invented as kids to the conversations we have now, there is a shorthand only siblings share. Distance never really weakens that — it feels like home every time we reconnect."
}

}
,{
id:"fam-3",image:Q6,title:{
jp:"大学の仲間たちと私",en:"University friends and me"
}
,story:{
jp:"試行錯誤の夜、雑談の昼、人生観が動いた瞬間 —— キャンパスで交わした時間は、いまでも創造性と挑戦心の燃料です。あの頃の仲間が教えてくれたのは、知識だけでなく「一緒に笑いながら前に進む」という姿勢でした。",en:"Late nights of trial and error, daylight laughter, the moments worldviews shifted — university friends supplied fuel I still burn today. They taught me progress does not have to be lonely;
 ambition feels lighter when you learn beside people who cheer honestly."
}

}
,{
id:"fam-4",image:J6,title:{
jp:"子どもたち、妻と私",en:"Our children, my wife, and me"
}
,story:{
jp:"ふたりの小さな手が握る未来は、私に責任の大きさと喜びの大きさを同時に教えてくれます。パートナーである妻と支え合いながら、家族というチームで日々を組み立てていく —— それが、画面の向こうのクライアントにも誠実でありたいと思う根っこになっています。",en:"Our children remind me how large responsibility can feel and how bright gratitude can be. Building days together with my partner — a family as a small, devoted team — is the emotional root of why I want to be trustworthy for clients, too: show up, commit, carry the load."
}

}
,{
id:"fam-5",image:Z6,title:{
jp:"子どもたちと私",en:"My children and me"
}
,story:{
jp:"話を聞く時間、ふざけ合う時間、ちょっとした教えの時間 —— どれもかけがえのないカケラです。父としてそばにいることは、仕事での忍耐と創造性の訓練でもあると感じます。小さな歩みの隣を歩けることに、毎日感謝しています。",en:"Listening, laughing, teaching in miniature lessons — each fragment matters. Being a present father trains the same patience and imagination I lean on when shipping hard things professionally. I am grateful for every small step I get to walk beside them."
}

}
,{
id:"fam-6",image:e7,title:{
jp:"妻と私",en:"My wife and me"
}
,story:{
jp:"人生の荒波でも晴天でも、そばで呼吸を合わせてくれる人です。夢を語り、現実を受け止め、次の地図を一緒に描いてくれるパートナーに、言い尽くせないほど感謝しています。これからの季節も、並んで歩いていきたいです。",en:"She meets storms and clear skies beside me — the person who helps me name dreams, absorb reality, and redraw the map together. I am unspeakably grateful for a partner who chooses the dailiness of love with me. I want every season ahead, still shoulder to shoulder."
}

}
],bC={
link:"",text:""
}
,PC=[],kC=[{
jp:'"ソフトウェアは氷山のようなものです。私は、完璧さを簡単に感じさせる目に見えない層を作成します"',en:'"Software is like an iceberg — I craft the invisible layers that make perfection feel effortless."',author:"Riku Sato"
}
,{
jp:'"ウェブはキャンバスのようなもので、コードは絵の具です。あなたの傑作を作り上げてください。"',en:'"The web is like a canvas, and code is the paint. Create your masterpiece."'
}
],LC={
title:"私について",title_EN:"About me",description:"私についてのコードスニペット",description_EN:"A few code snippets about me",paragraphs_JP:[{
title:"私の心の回路",description:"デジタル世界を歩いていない時、私は技術とハードウェアの魅力的な世界を探索しています。回路とはんだ付けは、私にとって刺激的な冒険のパズルピースのようなものです。",icon:y0
}
,{
title:"人生の追い越し車線で",description:"コーディングの傍ら、私は追い越し車線にいるのが好きです——文字通りの意味で。車は私の情熱であり、パワフルなマシンで未知の道路を走ることを楽しんでいます。",icon:g0
}
,{
title:"発見の喜びを人生のモットーとして",description:"ウェブ開発者としての私の旅は、私の人生の道のりの一部に過ぎません。私は、冒険は慣れ親しんだものを後にして初めて始まるというモットーで生きています。新しい場所や文化を発見することは、私の創造的なインスピレーションの形です。",icon:v0
}
],paragraphs_EN:[{
title:"The Circuits of My Heart",description:"When I'm not navigating the digital world, I explore the fascinating realm of technology and hardware. Circuits and solder joints are like puzzle pieces to me in an exciting adventure.",icon:y0
}
,{
title:"On the Fast Lane of Life",description:"Besides coding, I like to be on the fast lane - in the truest sense of the word. Cars are my passion, and I enjoy being on unknown roads with powerful machines.",icon:g0
}
,{
title:"The Joy of Discovery as a Life Motto",description:"My journey as a web developer is only a part of my life path. I live by the motto that the adventure only begins when you leave the familiar behind. Discovering new places and cultures is my form of creative inspiration.",icon:v0
}
]
}
,C0={
loadingProject:{
de:"🦄 Die Live Demo wird gleich geöffnet. Server werden gestartet...",en:"🦄 The live demo will open shortly. Starting servers..."
}

}
,b0={
language:{
jp:"JP",en:"EN"
}

}
,c7={
"outer-right-to-inner-left":{
marginRight:"4rem"
}
,"outer-left-to-inner-right":{
marginLeft:"4rem",transform:"scaleX(-1)"
}
,"inner-right-to-middle":{
width:"100%",transform:"scaleY(1)",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"
}
,"inner-left-to-middle":{
width:"100%",transform:"scaleX(-1)",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",overflow:"hidden"
}
,"middle-to-inner-right":{
width:"100%",transform:"scale(1,-1)"
}
,"middle-to-inner-left":{
width:"100%",transform:"scale(-1,-1)",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"
}
,middle:{
width:"100%",transform:"scaleX(-1)",display:"flex",flexDirection:"column",alignItems:"center"
}

}
,u7={
small:{
heights:["25rem","15rem"]
}
,middle:{
heights:["35rem","25rem"]
}
,large:{
heights:["45rem","35rem"]
}
,extraLarge:{
heights:["55rem","45rem"]
}

}
,d7={
"outer-right-to-inner-left":{
marginTop:"-6rem",width:"100%"
}
,"outer-left-to-inner-right":{
marginTop:"-6rem",width:"100%"
}
,"inner-right-to-middle":{
marginTop:"-20rem",width:"50%",zIndex:"-10"
}
,"inner-left-to-middle":{
marginTop:"-10rem",width:"50%",zIndex:"-10"
}
,"middle-to-inner-right":{
width:"75%"
}
,"middle-to-inner-left":{
marginTop:"-2.5rem",width:"50%"
}
,middle:{
marginTop:"-2.5rem",width:"0%",display:"none"
}

}
,f7={
"outer-right-to-inner-left":{
widths:["74.45%","74.45%"]
}
,"outer-left-to-inner-right":{
widths:["75%","75%"]
}
,"inner-right-to-middle":{
widths:["50.1%","49%"]
}
,"inner-left-to-middle":{
widths:["50.1%","49%"]
}
,"middle-to-inner-right":{
widths:["33.4%","50.03%"]
}
,"middle-to-inner-left":{
widths:["50.1%","49%"]
}
,middle:{
widths:["0%","0%"]
}

}
,p7=()=>{
const e=Lr(),t=x.useRef("");
return x.useEffect(()=>{
e.hash&&(t.current=e.hash.slice(1)),t.current&&document.getElementById(t.current)&&setTimeout(()=>{
const n=document.getElementById(t.current);
n&&(n.scrollIntoView({
behavior:"smooth",block:"start"
}
),t.current="")
}
,100)
}
,[e]),null
}
,G2=x.createContext(null);
function h7({
children:e
}
){
const[t,n]=x.useState("Home"),[r,i]=x.useState(0);
return E.jsx(G2.Provider,{
value:{
activeSection:t,setActiveSection:n,timeOfLastClick:r,setTimeOfLastClick:i
}
,children:e
}
)
}
function K2(){
const e=x.useContext(G2);
if(e===null)throw new Error("useActiveSectionContext must be used within an ActiveSectionContextProvider");
return e
}
const Y2=x.createContext(null),P0="theme";
function m7({
children:e
}
){
const[t,n]=x.useState("light"),r=()=>{
const i=t==="light"?"dark":"light";
n(i),window.localStorage.setItem(P0,i),document.documentElement.classList.remove(t),document.documentElement.classList.add(i)
}
;
return x.useEffect(()=>{
const i=window.localStorage.getItem(P0),o=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",s=i||o;
n(s),document.documentElement.classList.add(s)
}
,[]),E.jsx(Y2.Provider,{
value:{
theme:t,toggleTheme:r
}
,children:e
}
)
}
function gl(){
const e=x.useContext(Y2);
if(e===null)throw new Error("useTheme must be used within a ThemeContextProvider");
return e
}
const k0=()=>{
const{
language:e,toggleLanguage:t
}
=Zo();
return E.jsx(N.Fragment,{
children:E.jsxs("div",{
className:"language-switch-container",children:[E.jsx("input",{
className:"tgl tgl-style",id:"toggle-language",type:"checkbox",onChange:t,checked:e==="EN"
}
),E.jsx("label",{
className:"tgl-btn",htmlFor:"toggle-language","data-tg-off":b0.language.jp,"data-tg-on":b0.language.en
}
)]
}
)
}
)
}
,g7=()=>{
const{
theme:e
}
=gl(),{
language:t
}
=Zo(),[n,r]=x.useState(!1),{
activeSection:i,setActiveSection:o,setTimeOfLastClick:s
}
=K2(),[a,l]=x.useState(!1);
x.useEffect(()=>{
const u=()=>{
const d=window.scrollY,h=window.outerHeight*.1;
r(d>=h)
}
;
return window.addEventListener("scroll",u),()=>{
window.removeEventListener("scroll",u)
}

}
,[]),x.useEffect(()=>{
const u=()=>{
window.innerWidth<=1024?(l(!0),r(!1)):(l(!1),r(!0))
}
;
return window.addEventListener("resize",u),u(),()=>{
window.removeEventListener("resize",u)
}

}
,[]);
const c=({
link:u,children:d,linkEn:h
}
)=>{
const[p,v]=x.useState(!1),y=p||h===i,S=y?"transition-all duration-200 relative":"opacity-20 transition-all duration-700",g=y&&E.jsx("span",{
className:"text-[--orange] absolute -left-5 top-0 max-lg:hidden",children:"<"
}
),f=y&&E.jsx("span",{
className:"text-[--orange] absolute top-0 -right-10 max-lg:hidden",children:"/>"
}
);
return E.jsx(Xy,{
to:u,onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),className:`relative ${
S
}
`,"aria-current":"page",children:E.jsxs("span",{
children:[g,d,f]
}
)
}
)
}
;
return E.jsxs(N.Fragment,{
children:[E.jsx(p7,{

}
),!a&&E.jsxs("nav",{
className:`max-lg:hidden flex-row flex justify-center items-center gap-14 xl:gap-20 font-semibold p-5 top-0 ${
n&&!a?`sticky top-10 z-50 ml-auto mr-auto  w-max  px-16 py-5 transition-all ease-in-out duration-100 rounded-full border border-white border-opacity-40  bg-opacity-70 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${
e==="dark"?"bg-darkblue":"bg-white"
}
`:""
}

   `,children:[E0.map((u,d)=>E.jsx(c,{
link:u.hash,linkEn:u.en,children:u.en===i?E.jsxs("div",{
children:[E.jsx("span",{
className:"text-[--orange] absolute -left-5 top-0",children:"<"
}
),t==="JP"?u.jp:u.en]
}
):E.jsx("div",{
onClick:()=>{
o(u.en),s(Date.now())
}
,children:t==="JP"?u.jp:u.en
}
)
}
,d)),E.jsx(k0,{

}
)]
}
),a&&E.jsxs("nav",{
className:` max-lg:flex w-[100vw] flex-row justify-between fixed bottom-0 left-0 z-50 bg-darkblue p-10  text-center items-center transition-all ease-in-out duration-100 rounded-t-3xl bg-opacity-100 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${
e==="dark"?"bg-darkblue":"bg-white"
}
`,children:[E0.map((u,d)=>E.jsx(c,{
link:u.hash,linkEn:u.en,children:u.en===i?E.jsx("div",{
className:"text-[3.2rem] flex flex-col items-center",children:E.jsx(u.icon,{

}
)
}
):E.jsx("div",{
className:"text-[2rem] flex flex-col items-center ",onClick:()=>{
o(u.en),s(Date.now()),u.en==="Home"&&document.body.scrollIntoView({
behavior:"smooth",block:"start"
}
)
}
,children:E.jsx(u.icon,{

}
)
}
)
}
,d)),E.jsx(k0,{

}
)]
}
)]
}
)
}
,v7=({
children:e
}
)=>E.jsxs("div",{
className:"z-10",children:[E.jsx(g7,{

}
),e]
}
),y7=x.lazy(()=>Pt(()=>import("./ServiceStatus-27bc8374.js"),[])),w7=()=>(Zo(),gl(),E.jsxs("footer",{
className:"bg-darkblue flex justify-around items-center gap-10 p-10 max-lg:flex-col max-lg:pb-48 relative z-[1]",children:[E.jsx("div",{
className:"flex gap-10",children:E.jsx("span",{
className:"text-white text-4xl font-bold",children:"Let's build together awesome projects !!!"
}
)
}
),E.jsx("div",{
children:E.jsx(x.Suspense,{
fallback:E.jsx("div",{
children:"Loading..."
}
),children:E.jsx(y7,{

}
)
}
)
}
)]
}
));
function x7(e){
return W({
tag:"svg",attr:{
fill:"currentColor",viewBox:"0 0 16 16"
}
,child:[{
tag:"path",attr:{
d:"M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278zM4.858 1.311A7.269 7.269 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.316 7.316 0 0 0 5.205-2.162c-.337.042-.68.063-1.029.063-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286z"
}

}
]
}
)(e)
}
function AC(e){
return W({
tag:"svg",attr:{
fill:"currentColor",viewBox:"0 0 16 16"
}
,child:[{
tag:"path",attr:{
d:"M8 3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 3zm4 8a4 4 0 0 1-8 0V5a4 4 0 1 1 8 0v6zM8 0a5 5 0 0 0-5 5v6a5 5 0 0 0 10 0V5a5 5 0 0 0-5-5z"
}

}
]
}
)(e)
}
function S7(e){
return W({
tag:"svg",attr:{
fill:"currentColor",viewBox:"0 0 16 16"
}
,child:[{
tag:"path",attr:{
d:"M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"
}

}
]
}
)(e)
}
function T7(){
const{
theme:e,toggleTheme:t
}
=gl();
return E.jsx("div",{
className:"fixed right-10 bottom-5 z-50",children:E.jsx("button",{
className:`shortcut-btn w-[4rem] h-[4rem] bg-opacity-80 backdrop-blur-[0.5rem] border border-white border-opacity-40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 ${
e==="dark"?"bg-[--darkblue]":"bg-white"
}
`,onClick:t,"aria-label":"Switch Dark and Light",children:e==="light"?E.jsx(S7,{

}
):E.jsx(x7,{

}
)
}
)
}
)
}
const es=x.createContext({
transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"
}
),vl=x.createContext({

}
),hf=x.createContext(null),yl=typeof document<"u",wl=yl?x.useLayoutEffect:x.useEffect,X2=x.createContext({
strict:!1
}
);
function E7(e,t,n,r){
const{
visualElement:i
}
=x.useContext(vl),o=x.useContext(X2),s=x.useContext(hf),a=x.useContext(es).reducedMotion,l=x.useRef();
r=r||o.renderer,!l.current&&r&&(l.current=r(e,{
visualState:t,parent:i,props:n,presenceContext:s,blockInitialAnimation:s?s.initial===!1:!1,reducedMotionConfig:a
}
));
const c=l.current;
x.useInsertionEffect(()=>{
c&&c.update(n,s)
}
);
const u=x.useRef(!!window.HandoffAppearAnimations);
return wl(()=>{
c&&(c.render(),u.current&&c.animationState&&c.animationState.animateChanges())
}
),x.useEffect(()=>{
c&&(c.updateFeatures(),!u.current&&c.animationState&&c.animationState.animateChanges(),window.HandoffAppearAnimations=void 0,u.current=!1)
}
),c
}
function Zr(e){
return typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")
}
function C7(e,t,n){
return x.useCallback(r=>{
r&&e.mount&&e.mount(r),t&&(r?t.mount(r):t.unmount()),n&&(typeof n=="function"?n(r):Zr(n)&&(n.current=r))
}
,[t])
}
function $o(e){
return typeof e=="string"||Array.isArray(e)
}
function xl(e){
return typeof e=="object"&&typeof e.start=="function"
}
const mf=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],gf=["initial",...mf];
function Sl(e){
return xl(e.animate)||gf.some(t=>$o(e[t]))
}
function q2(e){
return!!(Sl(e)||e.variants)
}
function b7(e,t){
if(Sl(e)){
const{
initial:n,animate:r
}
=e;
return{
initial:n===!1||$o(n)?n:void 0,animate:$o(r)?r:void 0
}

}
return e.inherit!==!1?t:{

}

}
function P7(e){
const{
initial:t,animate:n
}
=b7(e,x.useContext(vl));
return x.useMemo(()=>({
initial:t,animate:n
}
),[L0(t),L0(n)])
}
function L0(e){
return Array.isArray(e)?e.join(" "):e
}
const A0={
animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]
}
,Ho={

}
;
for(const e in A0)Ho[e]={
isEnabled:t=>A0[e].some(n=>!!t[n])
}
;
function k7(e){
for(const t in e)Ho[t]={
...Ho[t],...e[t]
}

}
const Q2=x.createContext({

}
),J2=x.createContext({

}
),L7=Symbol.for("motionComponentSymbol");
function A7({
preloadedFeatures:e,createVisualElement:t,useRender:n,useVisualState:r,Component:i
}
){
e&&k7(e);
function o(a,l){
let c;
const u={
...x.useContext(es),...a,layoutId:M7(a)
}
,{
isStatic:d
}
=u,h=P7(a),p=r(a,d);
if(!d&&yl){
h.visualElement=E7(i,p,u,t);
const v=x.useContext(J2),y=x.useContext(X2).strict;
h.visualElement&&(c=h.visualElement.loadFeatures(u,y,e,v))
}
return x.createElement(vl.Provider,{
value:h
}
,c&&h.visualElement?x.createElement(c,{
visualElement:h.visualElement,...u
}
):null,n(i,a,C7(p,h.visualElement,l),p,d,h.visualElement))
}
const s=x.forwardRef(o);
return s[L7]=i,s
}
function M7({
layoutId:e
}
){
const t=x.useContext(Q2).id;
return t&&e!==void 0?t+"-"+e:e
}
function O7(e){
function t(r,i={

}
){
return A7(e(r,i))
}
if(typeof Proxy>"u")return t;
const n=new Map;
return new Proxy(t,{
get:(r,i)=>(n.has(i)||n.set(i,t(i)),n.get(i))
}
)
}
const R7=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];
function vf(e){
return typeof e!="string"||e.includes("-")?!1:!!(R7.indexOf(e)>-1||/[A-Z]/.test(e))
}
const Da={

}
;
function _7(e){
Object.assign(Da,e)
}
const ts=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ar=new Set(ts);
function Z2(e,{
layout:t,layoutId:n
}
){
return Ar.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!Da[e]||e==="opacity")
}
const Me=e=>!!(e&&e.getVelocity),z7={
x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"
}
,I7=ts.length;
function N7(e,{
enableHardwareAcceleration:t=!0,allowTransformNone:n=!0
}
,r,i){
let o="";
for(let s=0;
s<I7;
s++){
const a=ts[s];
if(e[a]!==void 0){
const l=z7[a]||a;
o+=`${
l
}
(${
e[a]
}
) `
}

}
return t&&!e.z&&(o+="translateZ(0)"),o=o.trim(),i?o=i(e,r?"":o):n&&r&&(o="none"),o
}
const eg=e=>t=>typeof t=="string"&&t.startsWith(e),tg=eg("--"),$u=eg("var(--"),j7=/var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,D7=(e,t)=>t&&typeof e=="number"?t.transform(e):e,$n=(e,t,n)=>Math.min(Math.max(n,e),t),Mr={
test:e=>typeof e=="number",parse:parseFloat,transform:e=>e
}
,mo={
...Mr,transform:e=>$n(0,1,e)
}
,Rs={
...Mr,default:1
}
,go=e=>Math.round(e*1e5)/1e5,Tl=/(-)?([\d]*\.?[\d])+/g,ng=/(#[0-9a-f]{
3,8
}
|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){
2
}
(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,V7=/^(#[0-9a-f]{
3,8
}
|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){
2
}
(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;
function ns(e){
return typeof e=="string"
}
const rs=e=>({
test:t=>ns(t)&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${
t
}
${
e
}
`
}
),gn=rs("deg"),Nt=rs("%"),G=rs("px"),F7=rs("vh"),B7=rs("vw"),M0={
...Nt,parse:e=>Nt.parse(e)/100,transform:e=>Nt.transform(e*100)
}
,O0={
...Mr,transform:Math.round
}
,rg={
borderWidth:G,borderTopWidth:G,borderRightWidth:G,borderBottomWidth:G,borderLeftWidth:G,borderRadius:G,radius:G,borderTopLeftRadius:G,borderTopRightRadius:G,borderBottomRightRadius:G,borderBottomLeftRadius:G,width:G,maxWidth:G,height:G,maxHeight:G,size:G,top:G,right:G,bottom:G,left:G,padding:G,paddingTop:G,paddingRight:G,paddingBottom:G,paddingLeft:G,margin:G,marginTop:G,marginRight:G,marginBottom:G,marginLeft:G,rotate:gn,rotateX:gn,rotateY:gn,rotateZ:gn,scale:Rs,scaleX:Rs,scaleY:Rs,scaleZ:Rs,skew:gn,skewX:gn,skewY:gn,distance:G,translateX:G,translateY:G,translateZ:G,x:G,y:G,z:G,perspective:G,transformPerspective:G,opacity:mo,originX:M0,originY:M0,originZ:G,zIndex:O0,fillOpacity:mo,strokeOpacity:mo,numOctaves:O0
}
;
function yf(e,t,n,r){
const{
style:i,vars:o,transform:s,transformOrigin:a
}
=e;
let l=!1,c=!1,u=!0;
for(const d in t){
const h=t[d];
if(tg(d)){
o[d]=h;
continue
}
const p=rg[d],v=D7(h,p);
if(Ar.has(d)){
if(l=!0,s[d]=v,!u)continue;
h!==(p.default||0)&&(u=!1)
}
else d.startsWith("origin")?(c=!0,a[d]=v):i[d]=v
}
if(t.transform||(l||r?i.transform=N7(e.transform,n,u,r):i.transform&&(i.transform="none")),c){
const{
originX:d="50%",originY:h="50%",originZ:p=0
}
=a;
i.transformOrigin=`${
d
}
 ${
h
}
 ${
p
}
`
}

}
const wf=()=>({
style:{

}
,transform:{

}
,transformOrigin:{

}
,vars:{

}

}
);
function ig(e,t,n){
for(const r in t)!Me(t[r])&&!Z2(r,n)&&(e[r]=t[r])
}
function $7({
transformTemplate:e
}
,t,n){
return x.useMemo(()=>{
const r=wf();
return yf(r,t,{
enableHardwareAcceleration:!n
}
,e),Object.assign({

}
,r.vars,r.style)
}
,[t])
}
function H7(e,t,n){
const r=e.style||{

}
,i={

}
;
return ig(i,r,e),Object.assign(i,$7(e,t,n)),e.transformValues?e.transformValues(i):i
}
function U7(e,t,n){
const r={

}
,i=H7(e,t,n);
return e.drag&&e.dragListener!==!1&&(r.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=e.drag===!0?"none":`pan-${
e.drag==="x"?"y":"x"
}
`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(r.tabIndex=0),r.style=i,r
}
const W7=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","transformValues","custom","inherit","onLayoutAnimationStart","onLayoutAnimationComplete","onLayoutMeasure","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","ignoreStrict","viewport"]);
function Va(e){
return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||W7.has(e)
}
let og=e=>!Va(e);
function G7(e){
e&&(og=t=>t.startsWith("on")?!Va(t):e(t))
}
try{
G7(require("@emotion/is-prop-valid").default)
}
catch{

}
function K7(e,t,n){
const r={

}
;
for(const i in e)i==="values"&&typeof e.values=="object"||(og(i)||n===!0&&Va(i)||!t&&!Va(i)||e.draggable&&i.startsWith("onDrag"))&&(r[i]=e[i]);
return r
}
function R0(e,t,n){
return typeof e=="string"?e:G.transform(t+n*e)
}
function Y7(e,t,n){
const r=R0(t,e.x,e.width),i=R0(n,e.y,e.height);
return`${
r
}
 ${
i
}
`
}
const X7={
offset:"stroke-dashoffset",array:"stroke-dasharray"
}
,q7={
offset:"strokeDashoffset",array:"strokeDasharray"
}
;
function Q7(e,t,n=1,r=0,i=!0){
e.pathLength=1;
const o=i?X7:q7;
e[o.offset]=G.transform(-r);
const s=G.transform(t),a=G.transform(n);
e[o.array]=`${
s
}
 ${
a
}
`
}
function xf(e,{
attrX:t,attrY:n,attrScale:r,originX:i,originY:o,pathLength:s,pathSpacing:a=1,pathOffset:l=0,...c
}
,u,d,h){
if(yf(e,c,u,h),d){
e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);
return
}
e.attrs=e.style,e.style={

}
;
const{
attrs:p,style:v,dimensions:y
}
=e;
p.transform&&(y&&(v.transform=p.transform),delete p.transform),y&&(i!==void 0||o!==void 0||v.transform)&&(v.transformOrigin=Y7(y,i!==void 0?i:.5,o!==void 0?o:.5)),t!==void 0&&(p.x=t),n!==void 0&&(p.y=n),r!==void 0&&(p.scale=r),s!==void 0&&Q7(p,s,a,l,!1)
}
const sg=()=>({
...wf(),attrs:{

}

}
),Sf=e=>typeof e=="string"&&e.toLowerCase()==="svg";
function J7(e,t,n,r){
const i=x.useMemo(()=>{
const o=sg();
return xf(o,t,{
enableHardwareAcceleration:!1
}
,Sf(r),e.transformTemplate),{
...o.attrs,style:{
...o.style
}

}

}
,[t]);
if(e.style){
const o={

}
;
ig(o,e.style,e),i.style={
...o,...i.style
}

}
return i
}
function Z7(e=!1){
return(n,r,i,{
latestValues:o
}
,s)=>{
const l=(vf(n)?J7:U7)(r,o,s,n),u={
...K7(r,typeof n=="string",e),...l,ref:i
}
,{
children:d
}
=r,h=x.useMemo(()=>Me(d)?d.get():d,[d]);
return x.createElement(n,{
...u,children:h
}
)
}

}
const Tf=e=>e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();
function ag(e,{
style:t,vars:n
}
,r,i){
Object.assign(e.style,t,i&&i.getProjectionStyles(r));
for(const o in n)e.style.setProperty(o,n[o])
}
const lg=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);
function cg(e,t,n,r){
ag(e,t,void 0,r);
for(const i in t.attrs)e.setAttribute(lg.has(i)?i:Tf(i),t.attrs[i])
}
function Ef(e,t){
const{
style:n
}
=e,r={

}
;
for(const i in n)(Me(n[i])||t.style&&Me(t.style[i])||Z2(i,e))&&(r[i]=n[i]);
return r
}
function ug(e,t){
const n=Ef(e,t);
for(const r in e)if(Me(e[r])||Me(t[r])){
const i=ts.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;
n[i]=e[r]
}
return n
}
function Cf(e,t,n,r={

}
,i={

}
){
return typeof t=="function"&&(t=t(n!==void 0?n:e.custom,r,i)),typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"&&(t=t(n!==void 0?n:e.custom,r,i)),t
}
function El(e){
const t=x.useRef(null);
return t.current===null&&(t.current=e()),t.current
}
const Fa=e=>Array.isArray(e),e8=e=>!!(e&&typeof e=="object"&&e.mix&&e.toValue),t8=e=>Fa(e)?e[e.length-1]||0:e;
function ia(e){
const t=Me(e)?e.get():e;
return e8(t)?t.toValue():t
}
function n8({
scrapeMotionValuesFromProps:e,createRenderState:t,onMount:n
}
,r,i,o){
const s={
latestValues:r8(r,i,o,e),renderState:t()
}
;
return n&&(s.mount=a=>n(r,a,s)),s
}
const dg=e=>(t,n)=>{
const r=x.useContext(vl),i=x.useContext(hf),o=()=>n8(e,t,r,i);
return n?o():El(o)
}
;
function r8(e,t,n,r){
const i={

}
,o=r(e,{

}
);
for(const h in o)i[h]=ia(o[h]);
let{
initial:s,animate:a
}
=e;
const l=Sl(e),c=q2(e);
t&&c&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),a===void 0&&(a=t.animate));
let u=n?n.initial===!1:!1;
u=u||s===!1;
const d=u?a:s;
return d&&typeof d!="boolean"&&!xl(d)&&(Array.isArray(d)?d:[d]).forEach(p=>{
const v=Cf(e,p);
if(!v)return;
const{
transitionEnd:y,transition:S,...g
}
=v;
for(const f in g){
let m=g[f];
if(Array.isArray(m)){
const w=u?m.length-1:0;
m=m[w]
}
m!==null&&(i[f]=m)
}
for(const f in y)i[f]=y[f]
}
),i
}
const de=e=>e;
class _0{
constructor(){
this.order=[],this.scheduled=new Set
}
add(t){
if(!this.scheduled.has(t))return this.scheduled.add(t),this.order.push(t),!0
}
remove(t){
const n=this.order.indexOf(t);
n!==-1&&(this.order.splice(n,1),this.scheduled.delete(t))
}
clear(){
this.order.length=0,this.scheduled.clear()
}

}
function i8(e){
let t=new _0,n=new _0,r=0,i=!1,o=!1;
const s=new WeakSet,a={
schedule:(l,c=!1,u=!1)=>{
const d=u&&i,h=d?t:n;
return c&&s.add(l),h.add(l)&&d&&i&&(r=t.order.length),l
}
,cancel:l=>{
n.remove(l),s.delete(l)
}
,process:l=>{
if(i){
o=!0;
return
}
if(i=!0,[t,n]=[n,t],n.clear(),r=t.order.length,r)for(let c=0;
c<r;
c++){
const u=t.order[c];
u(l),s.has(u)&&(a.schedule(u),e())
}
i=!1,o&&(o=!1,a.process(l))
}

}
;
return a
}
const _s=["prepare","read","update","preRender","render","postRender"],o8=40;
function s8(e,t){
let n=!1,r=!0;
const i={
delta:0,timestamp:0,isProcessing:!1
}
,o=_s.reduce((d,h)=>(d[h]=i8(()=>n=!0),d),{

}
),s=d=>o[d].process(i),a=()=>{
const d=performance.now();
n=!1,i.delta=r?1e3/60:Math.max(Math.min(d-i.timestamp,o8),1),i.timestamp=d,i.isProcessing=!0,_s.forEach(s),i.isProcessing=!1,n&&t&&(r=!1,e(a))
}
,l=()=>{
n=!0,r=!0,i.isProcessing||e(a)
}
;
return{
schedule:_s.reduce((d,h)=>{
const p=o[h];
return d[h]=(v,y=!1,S=!1)=>(n||l(),p.schedule(v,y,S)),d
}
,{

}
),cancel:d=>_s.forEach(h=>o[h].cancel(d)),state:i,steps:o
}

}
const{
schedule:J,cancel:mt,state:fe,steps:gc
}
=s8(typeof requestAnimationFrame<"u"?requestAnimationFrame:de,!0),a8={
useVisualState:dg({
scrapeMotionValuesFromProps:ug,createRenderState:sg,onMount:(e,t,{
renderState:n,latestValues:r
}
)=>{
J.read(()=>{
try{
n.dimensions=typeof t.getBBox=="function"?t.getBBox():t.getBoundingClientRect()
}
catch{
n.dimensions={
x:0,y:0,width:0,height:0
}

}

}
),J.render(()=>{
xf(n,r,{
enableHardwareAcceleration:!1
}
,Sf(t.tagName),e.transformTemplate),cg(t,n)
}
)
}

}
)
}
,l8={
useVisualState:dg({
scrapeMotionValuesFromProps:Ef,createRenderState:wf
}
)
}
;
function c8(e,{
forwardMotionProps:t=!1
}
,n,r){
return{
...vf(e)?a8:l8,preloadedFeatures:n,useRender:Z7(t),createVisualElement:r,Component:e
}

}
function Zt(e,t,n,r={
passive:!0
}
){
return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)
}
const fg=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1;
function Cl(e,t="page"){
return{
point:{
x:e[t+"X"],y:e[t+"Y"]
}

}

}
const u8=e=>t=>fg(t)&&e(t,Cl(t));
function tn(e,t,n,r){
return Zt(e,t,u8(n),r)
}
const d8=(e,t)=>n=>t(e(n)),Dn=(...e)=>e.reduce(d8);
function pg(e){
let t=null;
return()=>{
const n=()=>{
t=null
}
;
return t===null?(t=e,n):!1
}

}
const z0=pg("dragHorizontal"),I0=pg("dragVertical");
function hg(e){
let t=!1;
if(e==="y")t=I0();
else if(e==="x")t=z0();
else{
const n=z0(),r=I0();
n&&r?t=()=>{
n(),r()
}
:(n&&n(),r&&r())
}
return t
}
function mg(){
const e=hg(!0);
return e?(e(),!1):!0
}
class Xn{
constructor(t){
this.isMounted=!1,this.node=t
}
update(){

}

}
function N0(e,t){
const n="pointer"+(t?"enter":"leave"),r="onHover"+(t?"Start":"End"),i=(o,s)=>{
if(o.type==="touch"||mg())return;
const a=e.getProps();
e.animationState&&a.whileHover&&e.animationState.setActive("whileHover",t),a[r]&&J.update(()=>a[r](o,s))
}
;
return tn(e.current,n,i,{
passive:!e.getProps()[r]
}
)
}
class f8 extends Xn{
mount(){
this.unmount=Dn(N0(this.node,!0),N0(this.node,!1))
}
unmount(){

}

}
class p8 extends Xn{
constructor(){
super(...arguments),this.isActive=!1
}
onFocus(){
let t=!1;
try{
t=this.node.current.matches(":focus-visible")
}
catch{
t=!0
}
!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)
}
onBlur(){
!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)
}
mount(){
this.unmount=Dn(Zt(this.node.current,"focus",()=>this.onFocus()),Zt(this.node.current,"blur",()=>this.onBlur()))
}
unmount(){

}

}
const gg=(e,t)=>t?e===t?!0:gg(e,t.parentElement):!1;
function vc(e,t){
if(!t)return;
const n=new PointerEvent("pointer"+e);
t(n,Cl(n))
}
class h8 extends Xn{
constructor(){
super(...arguments),this.removeStartListeners=de,this.removeEndListeners=de,this.removeAccessibleListeners=de,this.startPointerPress=(t,n)=>{
if(this.removeEndListeners(),this.isPressing)return;
const r=this.node.getProps(),o=tn(window,"pointerup",(a,l)=>{
if(!this.checkPressEnd())return;
const{
onTap:c,onTapCancel:u
}
=this.node.getProps();
J.update(()=>{
gg(this.node.current,a.target)?c&&c(a,l):u&&u(a,l)
}
)
}
,{
passive:!(r.onTap||r.onPointerUp)
}
),s=tn(window,"pointercancel",(a,l)=>this.cancelPress(a,l),{
passive:!(r.onTapCancel||r.onPointerCancel)
}
);
this.removeEndListeners=Dn(o,s),this.startPress(t,n)
}
,this.startAccessiblePress=()=>{
const t=o=>{
if(o.key!=="Enter"||this.isPressing)return;
const s=a=>{
a.key!=="Enter"||!this.checkPressEnd()||vc("up",(l,c)=>{
const{
onTap:u
}
=this.node.getProps();
u&&J.update(()=>u(l,c))
}
)
}
;
this.removeEndListeners(),this.removeEndListeners=Zt(this.node.current,"keyup",s),vc("down",(a,l)=>{
this.startPress(a,l)
}
)
}
,n=Zt(this.node.current,"keydown",t),r=()=>{
this.isPressing&&vc("cancel",(o,s)=>this.cancelPress(o,s))
}
,i=Zt(this.node.current,"blur",r);
this.removeAccessibleListeners=Dn(n,i)
}

}
startPress(t,n){
this.isPressing=!0;
const{
onTapStart:r,whileTap:i
}
=this.node.getProps();
i&&this.node.animationState&&this.node.animationState.setActive("whileTap",!0),r&&J.update(()=>r(t,n))
}
checkPressEnd(){
return this.removeEndListeners(),this.isPressing=!1,this.node.getProps().whileTap&&this.node.animationState&&this.node.animationState.setActive("whileTap",!1),!mg()
}
cancelPress(t,n){
if(!this.checkPressEnd())return;
const{
onTapCancel:r
}
=this.node.getProps();
r&&J.update(()=>r(t,n))
}
mount(){
const t=this.node.getProps(),n=tn(this.node.current,"pointerdown",this.startPointerPress,{
passive:!(t.onTapStart||t.onPointerStart)
}
),r=Zt(this.node.current,"focus",this.startAccessiblePress);
this.removeStartListeners=Dn(n,r)
}
unmount(){
this.removeStartListeners(),this.removeEndListeners(),this.removeAccessibleListeners()
}

}
const Hu=new WeakMap,yc=new WeakMap,m8=e=>{
const t=Hu.get(e.target);
t&&t(e)
}
,g8=e=>{
e.forEach(m8)
}
;
function v8({
root:e,...t
}
){
const n=e||document;
yc.has(n)||yc.set(n,{

}
);
const r=yc.get(n),i=JSON.stringify(t);
return r[i]||(r[i]=new IntersectionObserver(g8,{
root:e,...t
}
)),r[i]
}
function y8(e,t,n){
const r=v8(t);
return Hu.set(e,n),r.observe(e),()=>{
Hu.delete(e),r.unobserve(e)
}

}
const w8={
some:0,all:1
}
;
class x8 extends Xn{
constructor(){
super(...arguments),this.hasEnteredView=!1,this.isInView=!1
}
startObserver(){
this.unmount();
const{
viewport:t={

}

}
=this.node.getProps(),{
root:n,margin:r,amount:i="some",once:o
}
=t,s={
root:n?n.current:void 0,rootMargin:r,threshold:typeof i=="number"?i:w8[i]
}
,a=l=>{
const{
isIntersecting:c
}
=l;
if(this.isInView===c||(this.isInView=c,o&&!c&&this.hasEnteredView))return;
c&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",c);
const{
onViewportEnter:u,onViewportLeave:d
}
=this.node.getProps(),h=c?u:d;
h&&h(l)
}
;
return y8(this.node.current,s,a)
}
mount(){
this.startObserver()
}
update(){
if(typeof IntersectionObserver>"u")return;
const{
props:t,prevProps:n
}
=this.node;
["amount","margin","root"].some(S8(t,n))&&this.startObserver()
}
unmount(){

}

}
function S8({
viewport:e={

}

}
,{
viewport:t={

}

}
={

}
){
return n=>e[n]!==t[n]
}
const T8={
inView:{
Feature:x8
}
,tap:{
Feature:h8
}
,focus:{
Feature:p8
}
,hover:{
Feature:f8
}

}
;
function vg(e,t){
if(!Array.isArray(t))return!1;
const n=t.length;
if(n!==e.length)return!1;
for(let r=0;
r<n;
r++)if(t[r]!==e[r])return!1;
return!0
}
function E8(e){
const t={

}
;
return e.values.forEach((n,r)=>t[r]=n.get()),t
}
function C8(e){
const t={

}
;
return e.values.forEach((n,r)=>t[r]=n.getVelocity()),t
}
function bl(e,t,n){
const r=e.getProps();
return Cf(r,t,n!==void 0?n:r.custom,E8(e),C8(e))
}
const b8="framerAppearId",P8="data-"+Tf(b8);
let yg=de,Pl=de;
const Vn=e=>e*1e3,jt=e=>e/1e3,k8={
current:!1
}
,wg=e=>Array.isArray(e)&&typeof e[0]=="number";
function xg(e){
return!!(!e||typeof e=="string"&&Sg[e]||wg(e)||Array.isArray(e)&&e.every(xg))
}
const ro=([e,t,n,r])=>`cubic-bezier(${
e
}
, ${
t
}
, ${
n
}
, ${
r
}
)`,Sg={
linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ro([0,.65,.55,1]),circOut:ro([.55,0,1,.45]),backIn:ro([.31,.01,.66,-.59]),backOut:ro([.33,1.53,.69,.99])
}
;
function Tg(e){
if(e)return wg(e)?ro(e):Array.isArray(e)?e.map(Tg):Sg[e]
}
function L8(e,t,n,{
delay:r=0,duration:i,repeat:o=0,repeatType:s="loop",ease:a,times:l
}
={

}
){
const c={
[t]:n
}
;
l&&(c.offset=l);
const u=Tg(a);
return Array.isArray(u)&&(c.easing=u),e.animate(c,{
delay:r,duration:i,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:o+1,direction:s==="reverse"?"alternate":"normal"
}
)
}
function A8(e,{
repeat:t,repeatType:n="loop"
}
){
const r=t&&n!=="loop"&&t%2===1?0:e.length-1;
return e[r]
}
const Eg=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,M8=1e-7,O8=12;
function R8(e,t,n,r,i){
let o,s,a=0;
do s=t+(n-t)/2,o=Eg(s,r,i)-e,o>0?n=s:t=s;
while(Math.abs(o)>M8&&++a<O8);
return s
}
function is(e,t,n,r){
if(e===t&&n===r)return de;
const i=o=>R8(o,0,1,e,n);
return o=>o===0||o===1?o:Eg(i(o),t,r)
}
const _8=is(.42,0,1,1),z8=is(0,0,.58,1),Cg=is(.42,0,.58,1),I8=e=>Array.isArray(e)&&typeof e[0]!="number",bg=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Pg=e=>t=>1-e(1-t),kg=e=>1-Math.sin(Math.acos(e)),bf=Pg(kg),N8=bg(bf),Lg=is(.33,1.53,.69,.99),Pf=Pg(Lg),j8=bg(Pf),D8=e=>(e*=2)<1?.5*Pf(e):.5*(2-Math.pow(2,-10*(e-1))),V8={
linear:de,easeIn:_8,easeInOut:Cg,easeOut:z8,circIn:kg,circInOut:N8,circOut:bf,backIn:Pf,backInOut:j8,backOut:Lg,anticipate:D8
}
,j0=e=>{
if(Array.isArray(e)){
Pl(e.length===4);
const[t,n,r,i]=e;
return is(t,n,r,i)
}
else if(typeof e=="string")return V8[e];
return e
}
,kf=(e,t)=>n=>!!(ns(n)&&V7.test(n)&&n.startsWith(e)||t&&Object.prototype.hasOwnProperty.call(n,t)),Ag=(e,t,n)=>r=>{
if(!ns(r))return r;
const[i,o,s,a]=r.match(Tl);
return{
[e]:parseFloat(i),[t]:parseFloat(o),[n]:parseFloat(s),alpha:a!==void 0?parseFloat(a):1
}

}
,F8=e=>$n(0,255,e),wc={
...Mr,transform:e=>Math.round(F8(e))
}
,ur={
test:kf("rgb","red"),parse:Ag("red","green","blue"),transform:({
red:e,green:t,blue:n,alpha:r=1
}
)=>"rgba("+wc.transform(e)+", "+wc.transform(t)+", "+wc.transform(n)+", "+go(mo.transform(r))+")"
}
;
function B8(e){
let t="",n="",r="",i="";
return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{
red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1
}

}
const Uu={
test:kf("#"),parse:B8,transform:ur.transform
}
,ei={
test:kf("hsl","hue"),parse:Ag("hue","saturation","lightness"),transform:({
hue:e,saturation:t,lightness:n,alpha:r=1
}
)=>"hsla("+Math.round(e)+", "+Nt.transform(go(t))+", "+Nt.transform(go(n))+", "+go(mo.transform(r))+")"
}
,ze={
test:e=>ur.test(e)||Uu.test(e)||ei.test(e),parse:e=>ur.test(e)?ur.parse(e):ei.test(e)?ei.parse(e):Uu.parse(e),transform:e=>ns(e)?e:e.hasOwnProperty("red")?ur.transform(e):ei.transform(e)
}
,ae=(e,t,n)=>-n*e+n*t+e;
function xc(e,t,n){
return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e
}
function $8({
hue:e,saturation:t,lightness:n,alpha:r
}
){
e/=360,t/=100,n/=100;
let i=0,o=0,s=0;
if(!t)i=o=s=n;
else{
const a=n<.5?n*(1+t):n+t-n*t,l=2*n-a;
i=xc(l,a,e+1/3),o=xc(l,a,e),s=xc(l,a,e-1/3)
}
return{
red:Math.round(i*255),green:Math.round(o*255),blue:Math.round(s*255),alpha:r
}

}
const Sc=(e,t,n)=>{
const r=e*e;
return Math.sqrt(Math.max(0,n*(t*t-r)+r))
}
,H8=[Uu,ur,ei],U8=e=>H8.find(t=>t.test(e));
function D0(e){
const t=U8(e);
let n=t.parse(e);
return t===ei&&(n=$8(n)),n
}
const Mg=(e,t)=>{
const n=D0(e),r=D0(t),i={
...n
}
;
return o=>(i.red=Sc(n.red,r.red,o),i.green=Sc(n.green,r.green,o),i.blue=Sc(n.blue,r.blue,o),i.alpha=ae(n.alpha,r.alpha,o),ur.transform(i))
}
;
function W8(e){
var t,n;
return isNaN(e)&&ns(e)&&(((t=e.match(Tl))===null||t===void 0?void 0:t.length)||0)+(((n=e.match(ng))===null||n===void 0?void 0:n.length)||0)>0
}
const Og={
regex:j7,countKey:"Vars",token:"${
v
}
",parse:de
}
,Rg={
regex:ng,countKey:"Colors",token:"${
c
}
",parse:ze.parse
}
,_g={
regex:Tl,countKey:"Numbers",token:"${
n
}
",parse:Mr.parse
}
;
function Tc(e,{
regex:t,countKey:n,token:r,parse:i
}
){
const o=e.tokenised.match(t);
o&&(e["num"+n]=o.length,e.tokenised=e.tokenised.replace(t,r),e.values.push(...o.map(i)))
}
function Ba(e){
const t=e.toString(),n={
value:t,tokenised:t,values:[],numVars:0,numColors:0,numNumbers:0
}
;
return n.value.includes("var(--")&&Tc(n,Og),Tc(n,Rg),Tc(n,_g),n
}
function zg(e){
return Ba(e).values
}
function Ig(e){
const{
values:t,numColors:n,numVars:r,tokenised:i
}
=Ba(e),o=t.length;
return s=>{
let a=i;
for(let l=0;
l<o;
l++)l<r?a=a.replace(Og.token,s[l]):l<r+n?a=a.replace(Rg.token,ze.transform(s[l])):a=a.replace(_g.token,go(s[l]));
return a
}

}
const G8=e=>typeof e=="number"?0:e;
function K8(e){
const t=zg(e);
return Ig(e)(t.map(G8))
}
const Hn={
test:W8,parse:zg,createTransformer:Ig,getAnimatableNone:K8
}
,Ng=(e,t)=>n=>`${
n>0?t:e
}
`;
function jg(e,t){
return typeof e=="number"?n=>ae(e,t,n):ze.test(e)?Mg(e,t):e.startsWith("var(")?Ng(e,t):Vg(e,t)
}
const Dg=(e,t)=>{
const n=[...e],r=n.length,i=e.map((o,s)=>jg(o,t[s]));
return o=>{
for(let s=0;
s<r;
s++)n[s]=i[s](o);
return n
}

}
,Y8=(e,t)=>{
const n={
...e,...t
}
,r={

}
;
for(const i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=jg(e[i],t[i]));
return i=>{
for(const o in r)n[o]=r[o](i);
return n
}

}
,Vg=(e,t)=>{
const n=Hn.createTransformer(t),r=Ba(e),i=Ba(t);
return r.numVars===i.numVars&&r.numColors===i.numColors&&r.numNumbers>=i.numNumbers?Dn(Dg(r.values,i.values),n):Ng(e,t)
}
,xi=(e,t,n)=>{
const r=t-e;
return r===0?1:(n-e)/r
}
,V0=(e,t)=>n=>ae(e,t,n);
function X8(e){
return typeof e=="number"?V0:typeof e=="string"?ze.test(e)?Mg:Vg:Array.isArray(e)?Dg:typeof e=="object"?Y8:V0
}
function q8(e,t,n){
const r=[],i=n||X8(e[0]),o=e.length-1;
for(let s=0;
s<o;
s++){
let a=i(e[s],e[s+1]);
if(t){
const l=Array.isArray(t)?t[s]||de:t;
a=Dn(l,a)
}
r.push(a)
}
return r
}
function kl(e,t,{
clamp:n=!0,ease:r,mixer:i
}
={

}
){
const o=e.length;
if(Pl(o===t.length),o===1)return()=>t[0];
e[0]>e[o-1]&&(e=[...e].reverse(),t=[...t].reverse());
const s=q8(t,r,i),a=s.length,l=c=>{
let u=0;
if(a>1)for(;
u<e.length-2&&!(c<e[u+1]);
u++);
const d=xi(e[u],e[u+1],c);
return s[u](d)
}
;
return n?c=>l($n(e[0],e[o-1],c)):l
}
function Q8(e,t){
const n=e[e.length-1];
for(let r=1;
r<=t;
r++){
const i=xi(0,t,r);
e.push(ae(n,1,i))
}

}
function Fg(e){
const t=[0];
return Q8(t,e.length-1),t
}
function J8(e,t){
return e.map(n=>n*t)
}
function Z8(e,t){
return e.map(()=>t||Cg).splice(0,e.length-1)
}
function $a({
duration:e=300,keyframes:t,times:n,ease:r="easeInOut"
}
){
const i=I8(r)?r.map(j0):j0(r),o={
done:!1,value:t[0]
}
,s=J8(n&&n.length===t.length?n:Fg(t),e),a=kl(s,t,{
ease:Array.isArray(i)?i:Z8(t,i)
}
);
return{
calculatedDuration:e,next:l=>(o.value=a(l),o.done=l>=e,o)
}

}
function Lf(e,t){
return t?e*(1e3/t):0
}
const e9=5;
function Bg(e,t,n){
const r=Math.max(t-e9,0);
return Lf(n-e(r),t-r)
}
const Ec=.001,t9=.01,F0=10,n9=.05,r9=1;
function i9({
duration:e=800,bounce:t=.25,velocity:n=0,mass:r=1
}
){
let i,o;
yg(e<=Vn(F0));
let s=1-t;
s=$n(n9,r9,s),e=$n(t9,F0,jt(e)),s<1?(i=c=>{
const u=c*s,d=u*e,h=u-n,p=Wu(c,s),v=Math.exp(-d);
return Ec-h/p*v
}
,o=c=>{
const d=c*s*e,h=d*n+n,p=Math.pow(s,2)*Math.pow(c,2)*e,v=Math.exp(-d),y=Wu(Math.pow(c,2),s);
return(-i(c)+Ec>0?-1:1)*((h-p)*v)/y
}
):(i=c=>{
const u=Math.exp(-c*e),d=(c-n)*e+1;
return-Ec+u*d
}
,o=c=>{
const u=Math.exp(-c*e),d=(n-c)*(e*e);
return u*d
}
);
const a=5/e,l=s9(i,o,a);
if(e=Vn(e),isNaN(l))return{
stiffness:100,damping:10,duration:e
}
;
{
const c=Math.pow(l,2)*r;
return{
stiffness:c,damping:s*2*Math.sqrt(r*c),duration:e
}

}

}
const o9=12;
function s9(e,t,n){
let r=n;
for(let i=1;
i<o9;
i++)r=r-e(r)/t(r);
return r
}
function Wu(e,t){
return e*Math.sqrt(1-t*t)
}
const a9=["duration","bounce"],l9=["stiffness","damping","mass"];
function B0(e,t){
return t.some(n=>e[n]!==void 0)
}
function c9(e){
let t={
velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...e
}
;
if(!B0(e,l9)&&B0(e,a9)){
const n=i9(e);
t={
...t,...n,velocity:0,mass:1
}
,t.isResolvedFromDuration=!0
}
return t
}
function $g({
keyframes:e,restDelta:t,restSpeed:n,...r
}
){
const i=e[0],o=e[e.length-1],s={
done:!1,value:i
}
,{
stiffness:a,damping:l,mass:c,velocity:u,duration:d,isResolvedFromDuration:h
}
=c9(r),p=u?-jt(u):0,v=l/(2*Math.sqrt(a*c)),y=o-i,S=jt(Math.sqrt(a/c)),g=Math.abs(y)<5;
n||(n=g?.01:2),t||(t=g?.005:.5);
let f;
if(v<1){
const m=Wu(S,v);
f=w=>{
const T=Math.exp(-v*S*w);
return o-T*((p+v*S*y)/m*Math.sin(m*w)+y*Math.cos(m*w))
}

}
else if(v===1)f=m=>o-Math.exp(-S*m)*(y+(p+S*y)*m);
else{
const m=S*Math.sqrt(v*v-1);
f=w=>{
const T=Math.exp(-v*S*w),k=Math.min(m*w,300);
return o-T*((p+v*S*y)*Math.sinh(k)+m*y*Math.cosh(k))/m
}

}
return{
calculatedDuration:h&&d||null,next:m=>{
const w=f(m);
if(h)s.done=m>=d;
else{
let T=p;
m!==0&&(v<1?T=Bg(f,m,w):T=0);
const k=Math.abs(T)<=n,C=Math.abs(o-w)<=t;
s.done=k&&C
}
return s.value=s.done?o:w,s
}

}

}
function $0({
keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:o=500,modifyTarget:s,min:a,max:l,restDelta:c=.5,restSpeed:u
}
){
const d=e[0],h={
done:!1,value:d
}
,p=b=>a!==void 0&&b<a||l!==void 0&&b>l,v=b=>a===void 0?l:l===void 0||Math.abs(a-b)<Math.abs(l-b)?a:l;
let y=n*t;
const S=d+y,g=s===void 0?S:s(S);
g!==S&&(y=g-d);
const f=b=>-y*Math.exp(-b/r),m=b=>g+f(b),w=b=>{
const P=f(b),R=m(b);
h.done=Math.abs(P)<=c,h.value=h.done?g:R
}
;
let T,k;
const C=b=>{
p(h.value)&&(T=b,k=$g({
keyframes:[h.value,v(h.value)],velocity:Bg(m,b,h.value),damping:i,stiffness:o,restDelta:c,restSpeed:u
}
))
}
;
return C(0),{
calculatedDuration:null,next:b=>{
let P=!1;
return!k&&T===void 0&&(P=!0,w(b),C(b)),T!==void 0&&b>T?k.next(b-T):(!P&&w(b),h)
}

}

}
const u9=e=>{
const t=({
timestamp:n
}
)=>e(n);
return{
start:()=>J.update(t,!0),stop:()=>mt(t),now:()=>fe.isProcessing?fe.timestamp:performance.now()
}

}
,H0=2e4;
function U0(e){
let t=0;
const n=50;
let r=e.next(t);
for(;
!r.done&&t<H0;
)t+=n,r=e.next(t);
return t>=H0?1/0:t
}
const d9={
decay:$0,inertia:$0,tween:$a,keyframes:$a,spring:$g
}
;
function Uo({
autoplay:e=!0,delay:t=0,driver:n=u9,keyframes:r,type:i="keyframes",repeat:o=0,repeatDelay:s=0,repeatType:a="loop",onPlay:l,onStop:c,onComplete:u,onUpdate:d,...h
}
){
let p=1,v=!1,y,S;
const g=()=>{
S=new Promise($=>{
y=$
}
)
}
;
g();
let f;
const m=d9[i]||$a;
let w;
m!==$a&&typeof r[0]!="number"&&(w=kl([0,100],r,{
clamp:!1
}
),r=[0,100]);
const T=m({
...h,keyframes:r
}
);
let k;
a==="mirror"&&(k=m({
...h,keyframes:[...r].reverse(),velocity:-(h.velocity||0)
}
));
let C="idle",b=null,P=null,R=null;
T.calculatedDuration===null&&o&&(T.calculatedDuration=U0(T));
const{
calculatedDuration:L
}
=T;
let M=1/0,O=1/0;
L!==null&&(M=L+s,O=M*(o+1)-s);
let A=0;
const j=$=>{
if(P===null)return;
p>0&&(P=Math.min(P,$)),p<0&&(P=Math.min($-O/p,P)),b!==null?A=b:A=Math.round($-P)*p;
const K=A-t*(p>=0?1:-1),Ve=p>=0?K<0:K>O;
A=Math.max(K,0),C==="finished"&&b===null&&(A=O);
let Oe=A,rt=T;
if(o){
const Re=A/M;
let Ft=Math.floor(Re),Ge=Re%1;
!Ge&&Re>=1&&(Ge=1),Ge===1&&Ft--,Ft=Math.min(Ft,o+1);
const Bt=!!(Ft%2);
Bt&&(a==="reverse"?(Ge=1-Ge,s&&(Ge-=s/M)):a==="mirror"&&(rt=k));
let un=$n(0,1,Ge);
A>O&&(un=a==="reverse"&&Bt?1:0),Oe=un*M
}
const we=Ve?{
done:!1,value:r[0]
}
:rt.next(Oe);
w&&(we.value=w(we.value));
let{
done:it
}
=we;
!Ve&&L!==null&&(it=p>=0?A>=O:A<=0);
const Or=b===null&&(C==="finished"||C==="running"&&it);
return d&&d(we.value),Or&&_(),we
}
,U=()=>{
f&&f.stop(),f=void 0
}
,B=()=>{
C="idle",U(),y(),g(),P=R=null
}
,_=()=>{
C="finished",u&&u(),U(),y()
}
,z=()=>{
if(v)return;
f||(f=n(j));
const $=f.now();
l&&l(),b!==null?P=$-b:(!P||C==="finished")&&(P=$),C==="finished"&&g(),R=P,b=null,C="running",f.start()
}
;
e&&z();
const F={
then($,K){
return S.then($,K)
}
,get time(){
return jt(A)
}
,set time($){
$=Vn($),A=$,b!==null||!f||p===0?b=$:P=f.now()-$/p
}
,get duration(){
const $=T.calculatedDuration===null?U0(T):T.calculatedDuration;
return jt($)
}
,get speed(){
return p
}
,set speed($){
$===p||!f||(p=$,F.time=jt(A))
}
,get state(){
return C
}
,play:z,pause:()=>{
C="paused",b=A
}
,stop:()=>{
v=!0,C!=="idle"&&(C="idle",c&&c(),B())
}
,cancel:()=>{
R!==null&&j(R),B()
}
,complete:()=>{
C="finished"
}
,sample:$=>(P=0,j($))
}
;
return F
}
function f9(e){
let t;
return()=>(t===void 0&&(t=e()),t)
}
const p9=f9(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),h9=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),zs=10,m9=2e4,g9=(e,t)=>t.type==="spring"||e==="backgroundColor"||!xg(t.ease);
function v9(e,t,{
onUpdate:n,onComplete:r,...i
}
){
if(!(p9()&&h9.has(t)&&!i.repeatDelay&&i.repeatType!=="mirror"&&i.damping!==0&&i.type!=="inertia"))return!1;
let s=!1,a,l;
const c=()=>{
l=new Promise(f=>{
a=f
}
)
}
;
c();
let{
keyframes:u,duration:d=300,ease:h,times:p
}
=i;
if(g9(t,i)){
const f=Uo({
...i,repeat:0,delay:0
}
);
let m={
done:!1,value:u[0]
}
;
const w=[];
let T=0;
for(;
!m.done&&T<m9;
)m=f.sample(T),w.push(m.value),T+=zs;
p=void 0,u=w,d=T-zs,h="linear"
}
const v=L8(e.owner.current,t,u,{
...i,duration:d,ease:h,times:p
}
);
i.syncStart&&(v.startTime=fe.isProcessing?fe.timestamp:document.timeline?document.timeline.currentTime:performance.now());
const y=()=>v.cancel(),S=()=>{
J.update(y),a(),c()
}
;
return v.onfinish=()=>{
e.set(A8(u,i)),r&&r(),S()
}
,{
then(f,m){
return l.then(f,m)
}
,attachTimeline(f){
return v.timeline=f,v.onfinish=null,de
}
,get time(){
return jt(v.currentTime||0)
}
,set time(f){
v.currentTime=Vn(f)
}
,get speed(){
return v.playbackRate
}
,set speed(f){
v.playbackRate=f
}
,get duration(){
return jt(d)
}
,play:()=>{
s||(v.play(),mt(y))
}
,pause:()=>v.pause(),stop:()=>{
if(s=!0,v.playState==="idle")return;
const{
currentTime:f
}
=v;
if(f){
const m=Uo({
...i,autoplay:!1
}
);
e.setWithVelocity(m.sample(f-zs).value,m.sample(f).value,zs)
}
S()
}
,complete:()=>v.finish(),cancel:S
}

}
function y9({
keyframes:e,delay:t,onUpdate:n,onComplete:r
}
){
const i=()=>(n&&n(e[e.length-1]),r&&r(),{
time:0,speed:1,duration:0,play:de,pause:de,stop:de,then:o=>(o(),Promise.resolve()),cancel:de,complete:de
}
);
return t?Uo({
keyframes:[0,1],duration:0,delay:t,onComplete:i
}
):i()
}
const w9={
type:"spring",stiffness:500,damping:25,restSpeed:10
}
,x9=e=>({
type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10
}
),S9={
type:"keyframes",duration:.8
}
,T9={
type:"keyframes",ease:[.25,.1,.35,1],duration:.3
}
,E9=(e,{
keyframes:t
}
)=>t.length>2?S9:Ar.has(e)?e.startsWith("scale")?x9(t[1]):w9:T9,Gu=(e,t)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(Hn.test(t)||t==="0")&&!t.startsWith("url(")),C9=new Set(["brightness","contrast","saturate","opacity"]);
function b9(e){
const[t,n]=e.slice(0,-1).split("(");
if(t==="drop-shadow")return e;
const[r]=n.match(Tl)||[];
if(!r)return e;
const i=n.replace(r,"");
let o=C9.has(t)?1:0;
return r!==n&&(o*=100),t+"("+o+i+")"
}
const P9=/([a-z-]*)\(.*?\)/g,Ku={
...Hn,getAnimatableNone:e=>{
const t=e.match(P9);
return t?t.map(b9).join(" "):e
}

}
,k9={
...rg,color:ze,backgroundColor:ze,outlineColor:ze,fill:ze,stroke:ze,borderColor:ze,borderTopColor:ze,borderRightColor:ze,borderBottomColor:ze,borderLeftColor:ze,filter:Ku,WebkitFilter:Ku
}
,Af=e=>k9[e];
function Hg(e,t){
let n=Af(e);
return n!==Ku&&(n=Hn),n.getAnimatableNone?n.getAnimatableNone(t):void 0
}
const Ug=e=>/^0[^.\s]+$/.test(e);
function L9(e){
if(typeof e=="number")return e===0;
if(e!==null)return e==="none"||e==="0"||Ug(e)
}
function A9(e,t,n,r){
const i=Gu(t,n);
let o;
Array.isArray(n)?o=[...n]:o=[null,n];
const s=r.from!==void 0?r.from:e.get();
let a;
const l=[];
for(let c=0;
c<o.length;
c++)o[c]===null&&(o[c]=c===0?s:o[c-1]),L9(o[c])&&l.push(c),typeof o[c]=="string"&&o[c]!=="none"&&o[c]!=="0"&&(a=o[c]);
if(i&&l.length&&a)for(let c=0;
c<l.length;
c++){
const u=l[c];
o[u]=Hg(t,a)
}
return o
}
function M9({
when:e,delay:t,delayChildren:n,staggerChildren:r,staggerDirection:i,repeat:o,repeatType:s,repeatDelay:a,from:l,elapsed:c,...u
}
){
return!!Object.keys(u).length
}
function Wg(e,t){
return e[t]||e.default||e
}
const Mf=(e,t,n,r={

}
)=>i=>{
const o=Wg(r,e)||{

}
,s=o.delay||r.delay||0;
let{
elapsed:a=0
}
=r;
a=a-Vn(s);
const l=A9(t,e,n,o),c=l[0],u=l[l.length-1],d=Gu(e,c),h=Gu(e,u);
let p={
keyframes:l,velocity:t.getVelocity(),ease:"easeOut",...o,delay:-a,onUpdate:v=>{
t.set(v),o.onUpdate&&o.onUpdate(v)
}
,onComplete:()=>{
i(),o.onComplete&&o.onComplete()
}

}
;
if(M9(o)||(p={
...p,...E9(e,p)
}
),p.duration&&(p.duration=Vn(p.duration)),p.repeatDelay&&(p.repeatDelay=Vn(p.repeatDelay)),!d||!h||k8.current||o.type===!1)return y9(p);
if(t.owner&&t.owner.current instanceof HTMLElement&&!t.owner.getProps().onUpdate){
const v=v9(t,e,p);
if(v)return v
}
return Uo(p)
}
;
function Ha(e){
return!!(Me(e)&&e.add)
}
const Gg=e=>/^\-?\d*\.?\d+$/.test(e);
function Of(e,t){
e.indexOf(t)===-1&&e.push(t)
}
function Rf(e,t){
const n=e.indexOf(t);
n>-1&&e.splice(n,1)
}
class _f{
constructor(){
this.subscriptions=[]
}
add(t){
return Of(this.subscriptions,t),()=>Rf(this.subscriptions,t)
}
notify(t,n,r){
const i=this.subscriptions.length;
if(i)if(i===1)this.subscriptions[0](t,n,r);
else for(let o=0;
o<i;
o++){
const s=this.subscriptions[o];
s&&s(t,n,r)
}

}
getSize(){
return this.subscriptions.length
}
clear(){
this.subscriptions.length=0
}

}
const O9=e=>!isNaN(parseFloat(e)),vo={
current:void 0
}
;
class R9{
constructor(t,n={

}
){
this.version="10.16.4",this.timeDelta=0,this.lastUpdated=0,this.canTrackVelocity=!1,this.events={

}
,this.updateAndNotify=(r,i=!0)=>{
this.prev=this.current,this.current=r;
const{
delta:o,timestamp:s
}
=fe;
this.lastUpdated!==s&&(this.timeDelta=o,this.lastUpdated=s,J.postRender(this.scheduleVelocityCheck)),this.prev!==this.current&&this.events.change&&this.events.change.notify(this.current),this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()),i&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)
}
,this.scheduleVelocityCheck=()=>J.postRender(this.velocityCheck),this.velocityCheck=({
timestamp:r
}
)=>{
r!==this.lastUpdated&&(this.prev=this.current,this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()))
}
,this.hasAnimated=!1,this.prev=this.current=t,this.canTrackVelocity=O9(this.current),this.owner=n.owner
}
onChange(t){
return this.on("change",t)
}
on(t,n){
this.events[t]||(this.events[t]=new _f);
const r=this.events[t].add(n);
return t==="change"?()=>{
r(),J.read(()=>{
this.events.change.getSize()||this.stop()
}
)
}
:r
}
clearListeners(){
for(const t in this.events)this.events[t].clear()
}
attach(t,n){
this.passiveEffect=t,this.stopPassiveEffect=n
}
set(t,n=!0){
!n||!this.passiveEffect?this.updateAndNotify(t,n):this.passiveEffect(t,this.updateAndNotify)
}
setWithVelocity(t,n,r){
this.set(n),this.prev=t,this.timeDelta=r
}
jump(t){
this.updateAndNotify(t),this.prev=t,this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()
}
get(){
return vo.current&&vo.current.push(this),this.current
}
getPrevious(){
return this.prev
}
getVelocity(){
return this.canTrackVelocity?Lf(parseFloat(this.current)-parseFloat(this.prev),this.timeDelta):0
}
start(t){
return this.stop(),new Promise(n=>{
this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()
}
).then(()=>{
this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()
}
)
}
stop(){
this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()
}
isAnimating(){
return!!this.animation
}
clearAnimation(){
delete this.animation
}
destroy(){
this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()
}

}
function Tt(e,t){
return new R9(e,t)
}
const Kg=e=>t=>t.test(e),_9={
test:e=>e==="auto",parse:e=>e
}
,Yg=[Mr,G,Nt,gn,B7,F7,_9],Yi=e=>Yg.find(Kg(e)),z9=[...Yg,ze,Hn],I9=e=>z9.find(Kg(e));
function N9(e,t,n){
e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Tt(n))
}
function j9(e,t){
const n=bl(e,t);
let{
transitionEnd:r={

}
,transition:i={

}
,...o
}
=n?e.makeTargetAnimatable(n,!1):{

}
;
o={
...o,...r
}
;
for(const s in o){
const a=t8(o[s]);
N9(e,s,a)
}

}
function D9(e,t,n){
var r,i;
const o=Object.keys(t).filter(a=>!e.hasValue(a)),s=o.length;
if(s)for(let a=0;
a<s;
a++){
const l=o[a],c=t[l];
let u=null;
Array.isArray(c)&&(u=c[0]),u===null&&(u=(i=(r=n[l])!==null&&r!==void 0?r:e.readValue(l))!==null&&i!==void 0?i:t[l]),u!=null&&(typeof u=="string"&&(Gg(u)||Ug(u))?u=parseFloat(u):!I9(u)&&Hn.test(c)&&(u=Hg(l,c)),e.addValue(l,Tt(u,{
owner:e
}
)),n[l]===void 0&&(n[l]=u),u!==null&&e.setBaseTarget(l,u))
}

}
function V9(e,t){
return t?(t[e]||t.default||t).from:void 0
}
function F9(e,t,n){
const r={

}
;
for(const i in e){
const o=V9(i,t);
if(o!==void 0)r[i]=o;
else{
const s=n.getValue(i);
s&&(r[i]=s.get())
}

}
return r
}
function B9({
protectedKeys:e,needsAnimating:t
}
,n){
const r=e.hasOwnProperty(n)&&t[n]!==!0;
return t[n]=!1,r
}
function Xg(e,t,{
delay:n=0,transitionOverride:r,type:i
}
={

}
){
let{
transition:o=e.getDefaultTransition(),transitionEnd:s,...a
}
=e.makeTargetAnimatable(t);
const l=e.getValue("willChange");
r&&(o=r);
const c=[],u=i&&e.animationState&&e.animationState.getState()[i];
for(const d in a){
const h=e.getValue(d),p=a[d];
if(!h||p===void 0||u&&B9(u,d))continue;
const v={
delay:n,elapsed:0,...o
}
;
if(window.HandoffAppearAnimations&&!h.hasAnimated){
const S=e.getProps()[P8];
S&&(v.elapsed=window.HandoffAppearAnimations(S,d,h,J),v.syncStart=!0)
}
h.start(Mf(d,h,p,e.shouldReduceMotion&&Ar.has(d)?{
type:!1
}
:v));
const y=h.animation;
Ha(l)&&(l.add(d),y.then(()=>l.remove(d))),c.push(y)
}
return s&&Promise.all(c).then(()=>{
s&&j9(e,s)
}
),c
}
function Yu(e,t,n={

}
){
const r=bl(e,t,n.custom);
let{
transition:i=e.getDefaultTransition()||{

}

}
=r||{

}
;
n.transitionOverride&&(i=n.transitionOverride);
const o=r?()=>Promise.all(Xg(e,r,n)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(l=0)=>{
const{
delayChildren:c=0,staggerChildren:u,staggerDirection:d
}
=i;
return $9(e,t,c+l,u,d,n)
}
:()=>Promise.resolve(),{
when:a
}
=i;
if(a){
const[l,c]=a==="beforeChildren"?[o,s]:[s,o];
return l().then(()=>c())
}
else return Promise.all([o(),s(n.delay)])
}
function $9(e,t,n=0,r=0,i=1,o){
const s=[],a=(e.variantChildren.size-1)*r,l=i===1?(c=0)=>c*r:(c=0)=>a-c*r;
return Array.from(e.variantChildren).sort(H9).forEach((c,u)=>{
c.notify("AnimationStart",t),s.push(Yu(c,t,{
...o,delay:n+l(u)
}
).then(()=>c.notify("AnimationComplete",t)))
}
),Promise.all(s)
}
function H9(e,t){
return e.sortNodePosition(t)
}
function U9(e,t,n={

}
){
e.notify("AnimationStart",t);
let r;
if(Array.isArray(t)){
const i=t.map(o=>Yu(e,o,n));
r=Promise.all(i)
}
else if(typeof t=="string")r=Yu(e,t,n);
else{
const i=typeof t=="function"?bl(e,t,n.custom):t;
r=Promise.all(Xg(e,i,n))
}
return r.then(()=>e.notify("AnimationComplete",t))
}
const W9=[...mf].reverse(),G9=mf.length;
function K9(e){
return t=>Promise.all(t.map(({
animation:n,options:r
}
)=>U9(e,n,r)))
}
function Y9(e){
let t=K9(e);
const n=q9();
let r=!0;
const i=(l,c)=>{
const u=bl(e,c);
if(u){
const{
transition:d,transitionEnd:h,...p
}
=u;
l={
...l,...p,...h
}

}
return l
}
;
function o(l){
t=l(e)
}
function s(l,c){
const u=e.getProps(),d=e.getVariantContext(!0)||{

}
,h=[],p=new Set;
let v={

}
,y=1/0;
for(let g=0;
g<G9;
g++){
const f=W9[g],m=n[f],w=u[f]!==void 0?u[f]:d[f],T=$o(w),k=f===c?m.isActive:null;
k===!1&&(y=g);
let C=w===d[f]&&w!==u[f]&&T;
if(C&&r&&e.manuallyAnimateOnMount&&(C=!1),m.protectedKeys={
...v
}
,!m.isActive&&k===null||!w&&!m.prevProp||xl(w)||typeof w=="boolean")continue;
const b=X9(m.prevProp,w);
let P=b||f===c&&m.isActive&&!C&&T||g>y&&T;
const R=Array.isArray(w)?w:[w];
let L=R.reduce(i,{

}
);
k===!1&&(L={

}
);
const{
prevResolvedValues:M={

}

}
=m,O={
...M,...L
}
,A=j=>{
P=!0,p.delete(j),m.needsAnimating[j]=!0
}
;
for(const j in O){
const U=L[j],B=M[j];
v.hasOwnProperty(j)||(U!==B?Fa(U)&&Fa(B)?!vg(U,B)||b?A(j):m.protectedKeys[j]=!0:U!==void 0?A(j):p.add(j):U!==void 0&&p.has(j)?A(j):m.protectedKeys[j]=!0)
}
m.prevProp=w,m.prevResolvedValues=L,m.isActive&&(v={
...v,...L
}
),r&&e.blockInitialAnimation&&(P=!1),P&&!C&&h.push(...R.map(j=>({
animation:j,options:{
type:f,...l
}

}
)))
}
if(p.size){
const g={

}
;
p.forEach(f=>{
const m=e.getBaseTarget(f);
m!==void 0&&(g[f]=m)
}
),h.push({
animation:g
}
)
}
let S=!!h.length;
return r&&u.initial===!1&&!e.manuallyAnimateOnMount&&(S=!1),r=!1,S?t(h):Promise.resolve()
}
function a(l,c,u){
var d;
if(n[l].isActive===c)return Promise.resolve();
(d=e.variantChildren)===null||d===void 0||d.forEach(p=>{
var v;
return(v=p.animationState)===null||v===void 0?void 0:v.setActive(l,c)
}
),n[l].isActive=c;
const h=s(u,l);
for(const p in n)n[p].protectedKeys={

}
;
return h
}
return{
animateChanges:s,setActive:a,setAnimateFunction:o,getState:()=>n
}

}
function X9(e,t){
return typeof t=="string"?t!==e:Array.isArray(t)?!vg(t,e):!1
}
function er(e=!1){
return{
isActive:e,protectedKeys:{

}
,needsAnimating:{

}
,prevResolvedValues:{

}

}

}
function q9(){
return{
animate:er(!0),whileInView:er(),whileHover:er(),whileTap:er(),whileDrag:er(),whileFocus:er(),exit:er()
}

}
class Q9 extends Xn{
constructor(t){
super(t),t.animationState||(t.animationState=Y9(t))
}
updateAnimationControlsSubscription(){
const{
animate:t
}
=this.node.getProps();
this.unmount(),xl(t)&&(this.unmount=t.subscribe(this.node))
}
mount(){
this.updateAnimationControlsSubscription()
}
update(){
const{
animate:t
}
=this.node.getProps(),{
animate:n
}
=this.node.prevProps||{

}
;
t!==n&&this.updateAnimationControlsSubscription()
}
unmount(){

}

}
let J9=0;
class Z9 extends Xn{
constructor(){
super(...arguments),this.id=J9++
}
update(){
if(!this.node.presenceContext)return;
const{
isPresent:t,onExitComplete:n,custom:r
}
=this.node.presenceContext,{
isPresent:i
}
=this.node.prevPresenceContext||{

}
;
if(!this.node.animationState||t===i)return;
const o=this.node.animationState.setActive("exit",!t,{
custom:r??this.node.getProps().custom
}
);
n&&!t&&o.then(()=>n(this.id))
}
mount(){
const{
register:t
}
=this.node.presenceContext||{

}
;
t&&(this.unmount=t(this.id))
}
unmount(){

}

}
const ew={
animation:{
Feature:Q9
}
,exit:{
Feature:Z9
}

}
,W0=(e,t)=>Math.abs(e-t);
function tw(e,t){
const n=W0(e.x,t.x),r=W0(e.y,t.y);
return Math.sqrt(n**2+r**2)
}
class qg{
constructor(t,n,{
transformPagePoint:r
}
={

}
){
if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={

}
,this.updatePoint=()=>{
if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
const c=bc(this.lastMoveEventInfo,this.history),u=this.startEvent!==null,d=tw(c.offset,{
x:0,y:0
}
)>=3;
if(!u&&!d)return;
const{
point:h
}
=c,{
timestamp:p
}
=fe;
this.history.push({
...h,timestamp:p
}
);
const{
onStart:v,onMove:y
}
=this.handlers;
u||(v&&v(this.lastMoveEvent,c),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,c)
}
,this.handlePointerMove=(c,u)=>{
this.lastMoveEvent=c,this.lastMoveEventInfo=Cc(u,this.transformPagePoint),J.update(this.updatePoint,!0)
}
,this.handlePointerUp=(c,u)=>{
if(this.end(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
const{
onEnd:d,onSessionEnd:h
}
=this.handlers,p=bc(c.type==="pointercancel"?this.lastMoveEventInfo:Cc(u,this.transformPagePoint),this.history);
this.startEvent&&d&&d(c,p),h&&h(c,p)
}
,!fg(t))return;
this.handlers=n,this.transformPagePoint=r;
const i=Cl(t),o=Cc(i,this.transformPagePoint),{
point:s
}
=o,{
timestamp:a
}
=fe;
this.history=[{
...s,timestamp:a
}
];
const{
onSessionStart:l
}
=n;
l&&l(t,bc(o,this.history)),this.removeListeners=Dn(tn(window,"pointermove",this.handlePointerMove),tn(window,"pointerup",this.handlePointerUp),tn(window,"pointercancel",this.handlePointerUp))
}
updateHandlers(t){
this.handlers=t
}
end(){
this.removeListeners&&this.removeListeners(),mt(this.updatePoint)
}

}
function Cc(e,t){
return t?{
point:t(e.point)
}
:e
}
function G0(e,t){
return{
x:e.x-t.x,y:e.y-t.y
}

}
function bc({
point:e
}
,t){
return{
point:e,delta:G0(e,Qg(t)),offset:G0(e,nw(t)),velocity:rw(t,.1)
}

}
function nw(e){
return e[0]
}
function Qg(e){
return e[e.length-1]
}
function rw(e,t){
if(e.length<2)return{
x:0,y:0
}
;
let n=e.length-1,r=null;
const i=Qg(e);
for(;
n>=0&&(r=e[n],!(i.timestamp-r.timestamp>Vn(t)));
)n--;
if(!r)return{
x:0,y:0
}
;
const o=jt(i.timestamp-r.timestamp);
if(o===0)return{
x:0,y:0
}
;
const s={
x:(i.x-r.x)/o,y:(i.y-r.y)/o
}
;
return s.x===1/0&&(s.x=0),s.y===1/0&&(s.y=0),s
}
function Ze(e){
return e.max-e.min
}
function Xu(e,t=0,n=.01){
return Math.abs(e-t)<=n
}
function K0(e,t,n,r=.5){
e.origin=r,e.originPoint=ae(t.min,t.max,e.origin),e.scale=Ze(n)/Ze(t),(Xu(e.scale,1,1e-4)||isNaN(e.scale))&&(e.scale=1),e.translate=ae(n.min,n.max,e.origin)-e.originPoint,(Xu(e.translate)||isNaN(e.translate))&&(e.translate=0)
}
function yo(e,t,n,r){
K0(e.x,t.x,n.x,r?r.originX:void 0),K0(e.y,t.y,n.y,r?r.originY:void 0)
}
function Y0(e,t,n){
e.min=n.min+t.min,e.max=e.min+Ze(t)
}
function iw(e,t,n){
Y0(e.x,t.x,n.x),Y0(e.y,t.y,n.y)
}
function X0(e,t,n){
e.min=t.min-n.min,e.max=e.min+Ze(t)
}
function wo(e,t,n){
X0(e.x,t.x,n.x),X0(e.y,t.y,n.y)
}
function ow(e,{
min:t,max:n
}
,r){
return t!==void 0&&e<t?e=r?ae(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?ae(n,e,r.max):Math.min(e,n)),e
}
function q0(e,t,n){
return{
min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0
}

}
function sw(e,{
top:t,left:n,bottom:r,right:i
}
){
return{
x:q0(e.x,n,i),y:q0(e.y,t,r)
}

}
function Q0(e,t){
let n=t.min-e.min,r=t.max-e.max;
return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{
min:n,max:r
}

}
function aw(e,t){
return{
x:Q0(e.x,t.x),y:Q0(e.y,t.y)
}

}
function lw(e,t){
let n=.5;
const r=Ze(e),i=Ze(t);
return i>r?n=xi(t.min,t.max-r,e.min):r>i&&(n=xi(e.min,e.max-i,t.min)),$n(0,1,n)
}
function cw(e,t){
const n={

}
;
return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n
}
const qu=.35;
function uw(e=qu){
return e===!1?e=0:e===!0&&(e=qu),{
x:J0(e,"left","right"),y:J0(e,"top","bottom")
}

}
function J0(e,t,n){
return{
min:Z0(e,t),max:Z0(e,n)
}

}
function Z0(e,t){
return typeof e=="number"?e:e[t]||0
}
const ep=()=>({
translate:0,scale:1,origin:0,originPoint:0
}
),ti=()=>({
x:ep(),y:ep()
}
),tp=()=>({
min:0,max:0
}
),he=()=>({
x:tp(),y:tp()
}
);
function Ot(e){
return[e("x"),e("y")]
}
function Jg({
top:e,left:t,right:n,bottom:r
}
){
return{
x:{
min:t,max:n
}
,y:{
min:e,max:r
}

}

}
function dw({
x:e,y:t
}
){
return{
top:t.min,right:e.max,bottom:t.max,left:e.min
}

}
function fw(e,t){
if(!t)return e;
const n=t({
x:e.left,y:e.top
}
),r=t({
x:e.right,y:e.bottom
}
);
return{
top:n.y,left:n.x,bottom:r.y,right:r.x
}

}
function Pc(e){
return e===void 0||e===1
}
function Qu({
scale:e,scaleX:t,scaleY:n
}
){
return!Pc(e)||!Pc(t)||!Pc(n)
}
function rr(e){
return Qu(e)||Zg(e)||e.z||e.rotate||e.rotateX||e.rotateY
}
function Zg(e){
return np(e.x)||np(e.y)
}
function np(e){
return e&&e!=="0%"
}
function Ua(e,t,n){
const r=e-n,i=t*r;
return n+i
}
function rp(e,t,n,r,i){
return i!==void 0&&(e=Ua(e,i,r)),Ua(e,n,r)+t
}
function Ju(e,t=0,n=1,r,i){
e.min=rp(e.min,t,n,r,i),e.max=rp(e.max,t,n,r,i)
}
function e3(e,{
x:t,y:n
}
){
Ju(e.x,t.translate,t.scale,t.originPoint),Ju(e.y,n.translate,n.scale,n.originPoint)
}
function pw(e,t,n,r=!1){
const i=n.length;
if(!i)return;
t.x=t.y=1;
let o,s;
for(let a=0;
a<i;
a++){
o=n[a],s=o.projectionDelta;
const l=o.instance;
l&&l.style&&l.style.display==="contents"||(r&&o.options.layoutScroll&&o.scroll&&o!==o.root&&ni(e,{
x:-o.scroll.offset.x,y:-o.scroll.offset.y
}
),s&&(t.x*=s.x.scale,t.y*=s.y.scale,e3(e,s)),r&&rr(o.latestValues)&&ni(e,o.latestValues))
}
t.x=ip(t.x),t.y=ip(t.y)
}
function ip(e){
return Number.isInteger(e)||e>1.0000000000001||e<.999999999999?e:1
}
function xn(e,t){
e.min=e.min+t,e.max=e.max+t
}
function op(e,t,[n,r,i]){
const o=t[i]!==void 0?t[i]:.5,s=ae(e.min,e.max,o);
Ju(e,t[n],t[r],s,t.scale)
}
const hw=["x","scaleX","originX"],mw=["y","scaleY","originY"];
function ni(e,t){
op(e.x,t,hw),op(e.y,t,mw)
}
function t3(e,t){
return Jg(fw(e.getBoundingClientRect(),t))
}
function gw(e,t,n){
const r=t3(e,n),{
scroll:i
}
=t;
return i&&(xn(r.x,i.offset.x),xn(r.y,i.offset.y)),r
}
const vw=new WeakMap;
class yw{
constructor(t){
this.openGlobalLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={
x:0,y:0
}
,this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=he(),this.visualElement=t
}
start(t,{
snapToCursor:n=!1
}
={

}
){
const{
presenceContext:r
}
=this.visualElement;
if(r&&r.isPresent===!1)return;
const i=l=>{
this.stopAnimation(),n&&this.snapToCursor(Cl(l,"page").point)
}
,o=(l,c)=>{
const{
drag:u,dragPropagation:d,onDragStart:h
}
=this.getProps();
if(u&&!d&&(this.openGlobalLock&&this.openGlobalLock(),this.openGlobalLock=hg(u),!this.openGlobalLock))return;
this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Ot(v=>{
let y=this.getAxisMotionValue(v).get()||0;
if(Nt.test(y)){
const{
projection:S
}
=this.visualElement;
if(S&&S.layout){
const g=S.layout.layoutBox[v];
g&&(y=Ze(g)*(parseFloat(y)/100))
}

}
this.originPoint[v]=y
}
),h&&J.update(()=>h(l,c),!1,!0);
const{
animationState:p
}
=this.visualElement;
p&&p.setActive("whileDrag",!0)
}
,s=(l,c)=>{
const{
dragPropagation:u,dragDirectionLock:d,onDirectionLock:h,onDrag:p
}
=this.getProps();
if(!u&&!this.openGlobalLock)return;
const{
offset:v
}
=c;
if(d&&this.currentDirection===null){
this.currentDirection=ww(v),this.currentDirection!==null&&h&&h(this.currentDirection);
return
}
this.updateAxis("x",c.point,v),this.updateAxis("y",c.point,v),this.visualElement.render(),p&&p(l,c)
}
,a=(l,c)=>this.stop(l,c);
this.panSession=new qg(t,{
onSessionStart:i,onStart:o,onMove:s,onSessionEnd:a
}
,{
transformPagePoint:this.visualElement.getTransformPagePoint()
}
)
}
stop(t,n){
const r=this.isDragging;
if(this.cancel(),!r)return;
const{
velocity:i
}
=n;
this.startAnimation(i);
const{
onDragEnd:o
}
=this.getProps();
o&&J.update(()=>o(t,n))
}
cancel(){
this.isDragging=!1;
const{
projection:t,animationState:n
}
=this.visualElement;
t&&(t.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;
const{
dragPropagation:r
}
=this.getProps();
!r&&this.openGlobalLock&&(this.openGlobalLock(),this.openGlobalLock=null),n&&n.setActive("whileDrag",!1)
}
updateAxis(t,n,r){
const{
drag:i
}
=this.getProps();
if(!r||!Is(t,i,this.currentDirection))return;
const o=this.getAxisMotionValue(t);
let s=this.originPoint[t]+r[t];
this.constraints&&this.constraints[t]&&(s=ow(s,this.constraints[t],this.elastic[t])),o.set(s)
}
resolveConstraints(){
const{
dragConstraints:t,dragElastic:n
}
=this.getProps(),{
layout:r
}
=this.visualElement.projection||{

}
,i=this.constraints;
t&&Zr(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&r?this.constraints=sw(r.layoutBox,t):this.constraints=!1,this.elastic=uw(n),i!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&Ot(o=>{
this.getAxisMotionValue(o)&&(this.constraints[o]=cw(r.layoutBox[o],this.constraints[o]))
}
)
}
resolveRefConstraints(){
const{
dragConstraints:t,onMeasureDragConstraints:n
}
=this.getProps();
if(!t||!Zr(t))return!1;
const r=t.current,{
projection:i
}
=this.visualElement;
if(!i||!i.layout)return!1;
const o=gw(r,i.root,this.visualElement.getTransformPagePoint());
let s=aw(i.layout.layoutBox,o);
if(n){
const a=n(dw(s));
this.hasMutatedConstraints=!!a,a&&(s=Jg(a))
}
return s
}
startAnimation(t){
const{
drag:n,dragMomentum:r,dragElastic:i,dragTransition:o,dragSnapToOrigin:s,onDragTransitionEnd:a
}
=this.getProps(),l=this.constraints||{

}
,c=Ot(u=>{
if(!Is(u,n,this.currentDirection))return;
let d=l&&l[u]||{

}
;
s&&(d={
min:0,max:0
}
);
const h=i?200:1e6,p=i?40:1e7,v={
type:"inertia",velocity:r?t[u]:0,bounceStiffness:h,bounceDamping:p,timeConstant:750,restDelta:1,restSpeed:10,...o,...d
}
;
return this.startAxisValueAnimation(u,v)
}
);
return Promise.all(c).then(a)
}
startAxisValueAnimation(t,n){
const r=this.getAxisMotionValue(t);
return r.start(Mf(t,r,0,n))
}
stopAnimation(){
Ot(t=>this.getAxisMotionValue(t).stop())
}
getAxisMotionValue(t){
const n="_drag"+t.toUpperCase(),r=this.visualElement.getProps(),i=r[n];
return i||this.visualElement.getValue(t,(r.initial?r.initial[t]:void 0)||0)
}
snapToCursor(t){
Ot(n=>{
const{
drag:r
}
=this.getProps();
if(!Is(n,r,this.currentDirection))return;
const{
projection:i
}
=this.visualElement,o=this.getAxisMotionValue(n);
if(i&&i.layout){
const{
min:s,max:a
}
=i.layout.layoutBox[n];
o.set(t[n]-ae(s,a,.5))
}

}
)
}
scalePositionWithinConstraints(){
if(!this.visualElement.current)return;
const{
drag:t,dragConstraints:n
}
=this.getProps(),{
projection:r
}
=this.visualElement;
if(!Zr(n)||!r||!this.constraints)return;
this.stopAnimation();
const i={
x:0,y:0
}
;
Ot(s=>{
const a=this.getAxisMotionValue(s);
if(a){
const l=a.get();
i[s]=lw({
min:l,max:l
}
,this.constraints[s])
}

}
);
const{
transformTemplate:o
}
=this.visualElement.getProps();
this.visualElement.current.style.transform=o?o({

}
,""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),Ot(s=>{
if(!Is(s,t,null))return;
const a=this.getAxisMotionValue(s),{
min:l,max:c
}
=this.constraints[s];
a.set(ae(l,c,i[s]))
}
)
}
addListeners(){
if(!this.visualElement.current)return;
vw.set(this.visualElement,this);
const t=this.visualElement.current,n=tn(t,"pointerdown",l=>{
const{
drag:c,dragListener:u=!0
}
=this.getProps();
c&&u&&this.start(l)
}
),r=()=>{
const{
dragConstraints:l
}
=this.getProps();
Zr(l)&&(this.constraints=this.resolveRefConstraints())
}
,{
projection:i
}
=this.visualElement,o=i.addEventListener("measure",r);
i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),r();
const s=Zt(window,"resize",()=>this.scalePositionWithinConstraints()),a=i.addEventListener("didUpdate",({
delta:l,hasLayoutChanged:c
}
)=>{
this.isDragging&&c&&(Ot(u=>{
const d=this.getAxisMotionValue(u);
d&&(this.originPoint[u]+=l[u].translate,d.set(d.get()+l[u].translate))
}
),this.visualElement.render())
}
);
return()=>{
s(),n(),o(),a&&a()
}

}
getProps(){
const t=this.visualElement.getProps(),{
drag:n=!1,dragDirectionLock:r=!1,dragPropagation:i=!1,dragConstraints:o=!1,dragElastic:s=qu,dragMomentum:a=!0
}
=t;
return{
...t,drag:n,dragDirectionLock:r,dragPropagation:i,dragConstraints:o,dragElastic:s,dragMomentum:a
}

}

}
function Is(e,t,n){
return(t===!0||t===e)&&(n===null||n===e)
}
function ww(e,t=10){
let n=null;
return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n
}
class xw extends Xn{
constructor(t){
super(t),this.removeGroupControls=de,this.removeListeners=de,this.controls=new yw(t)
}
mount(){
const{
dragControls:t
}
=this.node.getProps();
t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||de
}
unmount(){
this.removeGroupControls(),this.removeListeners()
}

}
const sp=e=>(t,n)=>{
e&&J.update(()=>e(t,n))
}
;
class Sw extends Xn{
constructor(){
super(...arguments),this.removePointerDownListener=de
}
onPointerDown(t){
this.session=new qg(t,this.createPanHandlers(),{
transformPagePoint:this.node.getTransformPagePoint()
}
)
}
createPanHandlers(){
const{
onPanSessionStart:t,onPanStart:n,onPan:r,onPanEnd:i
}
=this.node.getProps();
return{
onSessionStart:sp(t),onStart:sp(n),onMove:r,onEnd:(o,s)=>{
delete this.session,i&&J.update(()=>i(o,s))
}

}

}
mount(){
this.removePointerDownListener=tn(this.node.current,"pointerdown",t=>this.onPointerDown(t))
}
update(){
this.session&&this.session.updateHandlers(this.createPanHandlers())
}
unmount(){
this.removePointerDownListener(),this.session&&this.session.end()
}

}
function Tw(){
const e=x.useContext(hf);
if(e===null)return[!0,null];
const{
isPresent:t,onExitComplete:n,register:r
}
=e,i=x.useId();
return x.useEffect(()=>r(i),[]),!t&&n?[!1,()=>n&&n(i)]:[!0]
}
const oa={
hasAnimatedSinceResize:!0,hasEverUpdated:!1
}
;
function ap(e,t){
return t.max===t.min?0:e/(t.max-t.min)*100
}
const Xi={
correct:(e,t)=>{
if(!t.target)return e;
if(typeof e=="string")if(G.test(e))e=parseFloat(e);
else return e;
const n=ap(e,t.target.x),r=ap(e,t.target.y);
return`${
n
}
% ${
r
}
%`
}

}
,Ew={
correct:(e,{
treeScale:t,projectionDelta:n
}
)=>{
const r=e,i=Hn.parse(e);
if(i.length>5)return r;
const o=Hn.createTransformer(e),s=typeof i[0]!="number"?1:0,a=n.x.scale*t.x,l=n.y.scale*t.y;
i[0+s]/=a,i[1+s]/=l;
const c=ae(a,l,.5);
return typeof i[2+s]=="number"&&(i[2+s]/=c),typeof i[3+s]=="number"&&(i[3+s]/=c),o(i)
}

}
;
class Cw extends N.Component{
componentDidMount(){
const{
visualElement:t,layoutGroup:n,switchLayoutGroup:r,layoutId:i
}
=this.props,{
projection:o
}
=t;
_7(bw),o&&(n.group&&n.group.add(o),r&&r.register&&i&&r.register(o),o.root.didUpdate(),o.addEventListener("animationComplete",()=>{
this.safeToRemove()
}
),o.setOptions({
...o.options,onExitComplete:()=>this.safeToRemove()
}
)),oa.hasEverUpdated=!0
}
getSnapshotBeforeUpdate(t){
const{
layoutDependency:n,visualElement:r,drag:i,isPresent:o
}
=this.props,s=r.projection;
return s&&(s.isPresent=o,i||t.layoutDependency!==n||n===void 0?s.willUpdate():this.safeToRemove(),t.isPresent!==o&&(o?s.promote():s.relegate()||J.postRender(()=>{
const a=s.getStack();
(!a||!a.members.length)&&this.safeToRemove()
}
))),null
}
componentDidUpdate(){
const{
projection:t
}
=this.props.visualElement;
t&&(t.root.didUpdate(),queueMicrotask(()=>{
!t.currentAnimation&&t.isLead()&&this.safeToRemove()
}
))
}
componentWillUnmount(){
const{
visualElement:t,layoutGroup:n,switchLayoutGroup:r
}
=this.props,{
projection:i
}
=t;
i&&(i.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(i),r&&r.deregister&&r.deregister(i))
}
safeToRemove(){
const{
safeToRemove:t
}
=this.props;
t&&t()
}
render(){
return null
}

}
function n3(e){
const[t,n]=Tw(),r=x.useContext(Q2);
return N.createElement(Cw,{
...e,layoutGroup:r,switchLayoutGroup:x.useContext(J2),isPresent:t,safeToRemove:n
}
)
}
const bw={
borderRadius:{
...Xi,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]
}
,borderTopLeftRadius:Xi,borderTopRightRadius:Xi,borderBottomLeftRadius:Xi,borderBottomRightRadius:Xi,boxShadow:Ew
}
,r3=["TopLeft","TopRight","BottomLeft","BottomRight"],Pw=r3.length,lp=e=>typeof e=="string"?parseFloat(e):e,cp=e=>typeof e=="number"||G.test(e);
function kw(e,t,n,r,i,o){
i?(e.opacity=ae(0,n.opacity!==void 0?n.opacity:1,Lw(r)),e.opacityExit=ae(t.opacity!==void 0?t.opacity:1,0,Aw(r))):o&&(e.opacity=ae(t.opacity!==void 0?t.opacity:1,n.opacity!==void 0?n.opacity:1,r));
for(let s=0;
s<Pw;
s++){
const a=`border${
r3[s]
}
Radius`;
let l=up(t,a),c=up(n,a);
if(l===void 0&&c===void 0)continue;
l||(l=0),c||(c=0),l===0||c===0||cp(l)===cp(c)?(e[a]=Math.max(ae(lp(l),lp(c),r),0),(Nt.test(c)||Nt.test(l))&&(e[a]+="%")):e[a]=c
}
(t.rotate||n.rotate)&&(e.rotate=ae(t.rotate||0,n.rotate||0,r))
}
function up(e,t){
return e[t]!==void 0?e[t]:e.borderRadius
}
const Lw=i3(0,.5,bf),Aw=i3(.5,.95,de);
function i3(e,t,n){
return r=>r<e?0:r>t?1:n(xi(e,t,r))
}
function dp(e,t){
e.min=t.min,e.max=t.max
}
function ot(e,t){
dp(e.x,t.x),dp(e.y,t.y)
}
function fp(e,t,n,r,i){
return e-=t,e=Ua(e,1/n,r),i!==void 0&&(e=Ua(e,1/i,r)),e
}
function Mw(e,t=0,n=1,r=.5,i,o=e,s=e){
if(Nt.test(t)&&(t=parseFloat(t),t=ae(s.min,s.max,t/100)-s.min),typeof t!="number")return;
let a=ae(o.min,o.max,r);
e===o&&(a-=t),e.min=fp(e.min,t,n,a,i),e.max=fp(e.max,t,n,a,i)
}
function pp(e,t,[n,r,i],o,s){
Mw(e,t[n],t[r],t[i],t.scale,o,s)
}
const Ow=["x","scaleX","originX"],Rw=["y","scaleY","originY"];
function hp(e,t,n,r){
pp(e.x,t,Ow,n?n.x:void 0,r?r.x:void 0),pp(e.y,t,Rw,n?n.y:void 0,r?r.y:void 0)
}
function mp(e){
return e.translate===0&&e.scale===1
}
function o3(e){
return mp(e.x)&&mp(e.y)
}
function _w(e,t){
return e.x.min===t.x.min&&e.x.max===t.x.max&&e.y.min===t.y.min&&e.y.max===t.y.max
}
function s3(e,t){
return Math.round(e.x.min)===Math.round(t.x.min)&&Math.round(e.x.max)===Math.round(t.x.max)&&Math.round(e.y.min)===Math.round(t.y.min)&&Math.round(e.y.max)===Math.round(t.y.max)
}
function gp(e){
return Ze(e.x)/Ze(e.y)
}
class zw{
constructor(){
this.members=[]
}
add(t){
Of(this.members,t),t.scheduleRender()
}
remove(t){
if(Rf(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){
const n=this.members[this.members.length-1];
n&&this.promote(n)
}

}
relegate(t){
const n=this.members.findIndex(i=>t===i);
if(n===0)return!1;
let r;
for(let i=n;
i>=0;
i--){
const o=this.members[i];
if(o.isPresent!==!1){
r=o;
break
}

}
return r?(this.promote(r),!0):!1
}
promote(t,n){
const r=this.lead;
if(t!==r&&(this.prevLead=r,this.lead=t,t.show(),r)){
r.instance&&r.scheduleRender(),t.scheduleRender(),t.resumeFrom=r,n&&(t.resumeFrom.preserveOpacity=!0),r.snapshot&&(t.snapshot=r.snapshot,t.snapshot.latestValues=r.animationValues||r.latestValues),t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);
const{
crossfade:i
}
=t.options;
i===!1&&r.hide()
}

}
exitAnimationComplete(){
this.members.forEach(t=>{
const{
options:n,resumingFrom:r
}
=t;
n.onExitComplete&&n.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()
}
)
}
scheduleRender(){
this.members.forEach(t=>{
t.instance&&t.scheduleRender(!1)
}
)
}
removeLeadSnapshot(){
this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)
}

}
function vp(e,t,n){
let r="";
const i=e.x.translate/t.x,o=e.y.translate/t.y;
if((i||o)&&(r=`translate3d(${
i
}
px, ${
o
}
px, 0) `),(t.x!==1||t.y!==1)&&(r+=`scale(${
1/t.x
}
, ${
1/t.y
}
) `),n){
const{
rotate:l,rotateX:c,rotateY:u
}
=n;
l&&(r+=`rotate(${
l
}
deg) `),c&&(r+=`rotateX(${
c
}
deg) `),u&&(r+=`rotateY(${
u
}
deg) `)
}
const s=e.x.scale*t.x,a=e.y.scale*t.y;
return(s!==1||a!==1)&&(r+=`scale(${
s
}
, ${
a
}
)`),r||"none"
}
const Iw=(e,t)=>e.depth-t.depth;
class Nw{
constructor(){
this.children=[],this.isDirty=!1
}
add(t){
Of(this.children,t),this.isDirty=!0
}
remove(t){
Rf(this.children,t),this.isDirty=!0
}
forEach(t){
this.isDirty&&this.children.sort(Iw),this.isDirty=!1,this.children.forEach(t)
}

}
function jw(e,t){
const n=performance.now(),r=({
timestamp:i
}
)=>{
const o=i-n;
o>=t&&(mt(r),e(o-t))
}
;
return J.read(r,!0),()=>mt(r)
}
function Dw(e){
window.MotionDebug&&window.MotionDebug.record(e)
}
function Vw(e){
return e instanceof SVGElement&&e.tagName!=="svg"
}
function Fw(e,t,n){
const r=Me(e)?e:Tt(e);
return r.start(Mf("",r,t,n)),r.animation
}
const yp=["","X","Y","Z"],wp=1e3;
let Bw=0;
const ir={
type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0
}
;
function a3({
attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i
}
){
return class{
constructor(s={

}
,a=t==null?void 0:t()){
this.id=Bw++,this.animationId=0,this.children=new Set,this.options={

}
,this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.treeScale={
x:1,y:1
}
,this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.checkUpdateFailed=()=>{
this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())
}
,this.updateProjection=()=>{
ir.totalNodes=ir.resolvedTargetDeltas=ir.recalculatedProjection=0,this.nodes.forEach(Uw),this.nodes.forEach(Xw),this.nodes.forEach(qw),this.nodes.forEach(Ww),Dw(ir)
}
,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=s,this.root=a?a.root||a:this,this.path=a?[...a.path,a]:[],this.parent=a,this.depth=a?a.depth+1:0;
for(let l=0;
l<this.path.length;
l++)this.path[l].shouldResetTransform=!0;
this.root===this&&(this.nodes=new Nw)
}
addEventListener(s,a){
return this.eventHandlers.has(s)||this.eventHandlers.set(s,new _f),this.eventHandlers.get(s).add(a)
}
notifyListeners(s,...a){
const l=this.eventHandlers.get(s);
l&&l.notify(...a)
}
hasListeners(s){
return this.eventHandlers.has(s)
}
mount(s,a=this.root.hasTreeAnimated){
if(this.instance)return;
this.isSVG=Vw(s),this.instance=s;
const{
layoutId:l,layout:c,visualElement:u
}
=this.options;
if(u&&!u.current&&u.mount(s),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),a&&(c||l)&&(this.isLayoutDirty=!0),e){
let d;
const h=()=>this.root.updateBlockedByResize=!1;
e(s,()=>{
this.root.updateBlockedByResize=!0,d&&d(),d=jw(h,250),oa.hasAnimatedSinceResize&&(oa.hasAnimatedSinceResize=!1,this.nodes.forEach(Sp))
}
)
}
l&&this.root.registerSharedNode(l,this),this.options.animate!==!1&&u&&(l||c)&&this.addEventListener("didUpdate",({
delta:d,hasLayoutChanged:h,hasRelativeTargetChanged:p,layout:v
}
)=>{
if(this.isTreeAnimationBlocked()){
this.target=void 0,this.relativeTarget=void 0;
return
}
const y=this.options.transition||u.getDefaultTransition()||tx,{
onLayoutAnimationStart:S,onLayoutAnimationComplete:g
}
=u.getProps(),f=!this.targetLayout||!s3(this.targetLayout,v)||p,m=!h&&p;
if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||m||h&&(f||!this.currentAnimation)){
this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(d,m);
const w={
...Wg(y,"layout"),onPlay:S,onComplete:g
}
;
(u.shouldReduceMotion||this.options.layoutRoot)&&(w.delay=0,w.type=!1),this.startAnimation(w)
}
else h||Sp(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();
this.targetLayout=v
}
)
}
unmount(){
this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);
const s=this.getStack();
s&&s.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,mt(this.updateProjection)
}
blockUpdate(){
this.updateManuallyBlocked=!0
}
unblockUpdate(){
this.updateManuallyBlocked=!1
}
isUpdateBlocked(){
return this.updateManuallyBlocked||this.updateBlockedByResize
}
isTreeAnimationBlocked(){
return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1
}
startUpdate(){
this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Qw),this.animationId++)
}
getTransformTemplate(){
const{
visualElement:s
}
=this.options;
return s&&s.getProps().transformTemplate
}
willUpdate(s=!0){
if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){
this.options.onExitComplete&&this.options.onExitComplete();
return
}
if(!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;
this.isLayoutDirty=!0;
for(let u=0;
u<this.path.length;
u++){
const d=this.path[u];
d.shouldResetTransform=!0,d.updateScroll("snapshot"),d.options.layoutRoot&&d.willUpdate(!1)
}
const{
layoutId:a,layout:l
}
=this.options;
if(a===void 0&&!l)return;
const c=this.getTransformTemplate();
this.prevTransformTemplateValue=c?c(this.latestValues,""):void 0,this.updateSnapshot(),s&&this.notifyListeners("willUpdate")
}
update(){
if(this.updateScheduled=!1,this.isUpdateBlocked()){
this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(xp);
return
}
this.isUpdating||this.nodes.forEach(Kw),this.isUpdating=!1,this.nodes.forEach(Yw),this.nodes.forEach($w),this.nodes.forEach(Hw),this.clearAllSnapshots();
const a=performance.now();
fe.delta=$n(0,1e3/60,a-fe.timestamp),fe.timestamp=a,fe.isProcessing=!0,gc.update.process(fe),gc.preRender.process(fe),gc.render.process(fe),fe.isProcessing=!1
}
didUpdate(){
this.updateScheduled||(this.updateScheduled=!0,queueMicrotask(()=>this.update()))
}
clearAllSnapshots(){
this.nodes.forEach(Gw),this.sharedNodes.forEach(Jw)
}
scheduleUpdateProjection(){
J.preRender(this.updateProjection,!1,!0)
}
scheduleCheckAfterUnmount(){
J.postRender(()=>{
this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()
}
)
}
updateSnapshot(){
this.snapshot||!this.instance||(this.snapshot=this.measure())
}
updateLayout(){
if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;
if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;
l<this.path.length;
l++)this.path[l].updateScroll();
const s=this.layout;
this.layout=this.measure(!1),this.layoutCorrected=he(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);
const{
visualElement:a
}
=this.options;
a&&a.notify("LayoutMeasure",this.layout.layoutBox,s?s.layoutBox:void 0)
}
updateScroll(s="measure"){
let a=!!(this.options.layoutScroll&&this.instance);
this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===s&&(a=!1),a&&(this.scroll={
animationId:this.root.animationId,phase:s,isRoot:r(this.instance),offset:n(this.instance)
}
)
}
resetTransform(){
if(!i)return;
const s=this.isLayoutDirty||this.shouldResetTransform,a=this.projectionDelta&&!o3(this.projectionDelta),l=this.getTransformTemplate(),c=l?l(this.latestValues,""):void 0,u=c!==this.prevTransformTemplateValue;
s&&(a||rr(this.latestValues)||u)&&(i(this.instance,c),this.shouldResetTransform=!1,this.scheduleRender())
}
measure(s=!0){
const a=this.measurePageBox();
let l=this.removeElementScroll(a);
return s&&(l=this.removeTransform(l)),nx(l),{
animationId:this.root.animationId,measuredBox:a,layoutBox:l,latestValues:{

}
,source:this.id
}

}
measurePageBox(){
const{
visualElement:s
}
=this.options;
if(!s)return he();
const a=s.measureViewportBox(),{
scroll:l
}
=this.root;
return l&&(xn(a.x,l.offset.x),xn(a.y,l.offset.y)),a
}
removeElementScroll(s){
const a=he();
ot(a,s);
for(let l=0;
l<this.path.length;
l++){
const c=this.path[l],{
scroll:u,options:d
}
=c;
if(c!==this.root&&u&&d.layoutScroll){
if(u.isRoot){
ot(a,s);
const{
scroll:h
}
=this.root;
h&&(xn(a.x,-h.offset.x),xn(a.y,-h.offset.y))
}
xn(a.x,u.offset.x),xn(a.y,u.offset.y)
}

}
return a
}
applyTransform(s,a=!1){
const l=he();
ot(l,s);
for(let c=0;
c<this.path.length;
c++){
const u=this.path[c];
!a&&u.options.layoutScroll&&u.scroll&&u!==u.root&&ni(l,{
x:-u.scroll.offset.x,y:-u.scroll.offset.y
}
),rr(u.latestValues)&&ni(l,u.latestValues)
}
return rr(this.latestValues)&&ni(l,this.latestValues),l
}
removeTransform(s){
const a=he();
ot(a,s);
for(let l=0;
l<this.path.length;
l++){
const c=this.path[l];
if(!c.instance||!rr(c.latestValues))continue;
Qu(c.latestValues)&&c.updateSnapshot();
const u=he(),d=c.measurePageBox();
ot(u,d),hp(a,c.latestValues,c.snapshot?c.snapshot.layoutBox:void 0,u)
}
return rr(this.latestValues)&&hp(a,this.latestValues),a
}
setTargetDelta(s){
this.targetDelta=s,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0
}
setOptions(s){
this.options={
...this.options,...s,crossfade:s.crossfade!==void 0?s.crossfade:!0
}

}
clearMeasurements(){
this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1
}
forceRelativeParentToResolveTarget(){
this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==fe.timestamp&&this.relativeParent.resolveTargetDelta(!0)
}
resolveTargetDelta(s=!1){
var a;
const l=this.getLead();
this.isProjectionDirty||(this.isProjectionDirty=l.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=l.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=l.isSharedProjectionDirty);
const c=!!this.resumingFrom||this!==l;
if(!(s||c&&this.isSharedProjectionDirty||this.isProjectionDirty||!((a=this.parent)===null||a===void 0)&&a.isProjectionDirty||this.attemptToResolveRelativeTarget))return;
const{
layout:d,layoutId:h
}
=this.options;
if(!(!this.layout||!(d||h))){
if(this.resolvedRelativeTargetAt=fe.timestamp,!this.targetDelta&&!this.relativeTarget){
const p=this.getClosestProjectingParent();
p&&p.layout&&this.animationProgress!==1?(this.relativeParent=p,this.forceRelativeParentToResolveTarget(),this.relativeTarget=he(),this.relativeTargetOrigin=he(),wo(this.relativeTargetOrigin,this.layout.layoutBox,p.layout.layoutBox),ot(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0
}
if(!(!this.relativeTarget&&!this.targetDelta)){
if(this.target||(this.target=he(),this.targetWithTransforms=he()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),iw(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ot(this.target,this.layout.layoutBox),e3(this.target,this.targetDelta)):ot(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){
this.attemptToResolveRelativeTarget=!1;
const p=this.getClosestProjectingParent();
p&&!!p.resumingFrom==!!this.resumingFrom&&!p.options.layoutScroll&&p.target&&this.animationProgress!==1?(this.relativeParent=p,this.forceRelativeParentToResolveTarget(),this.relativeTarget=he(),this.relativeTargetOrigin=he(),wo(this.relativeTargetOrigin,this.target,p.target),ot(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0
}
ir.resolvedTargetDeltas++
}

}

}
getClosestProjectingParent(){
if(!(!this.parent||Qu(this.parent.latestValues)||Zg(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()
}
isProjecting(){
return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)
}
calcProjection(){
var s;
const a=this.getLead(),l=!!this.resumingFrom||this!==a;
let c=!0;
if((this.isProjectionDirty||!((s=this.parent)===null||s===void 0)&&s.isProjectionDirty)&&(c=!1),l&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(c=!1),this.resolvedRelativeTargetAt===fe.timestamp&&(c=!1),c)return;
const{
layout:u,layoutId:d
}
=this.options;
if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(u||d))return;
ot(this.layoutCorrected,this.layout.layoutBox);
const h=this.treeScale.x,p=this.treeScale.y;
pw(this.layoutCorrected,this.treeScale,this.path,l),a.layout&&!a.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(a.target=a.layout.layoutBox);
const{
target:v
}
=a;
if(!v){
this.projectionTransform&&(this.projectionDelta=ti(),this.projectionTransform="none",this.scheduleRender());
return
}
this.projectionDelta||(this.projectionDelta=ti(),this.projectionDeltaWithTransform=ti());
const y=this.projectionTransform;
yo(this.projectionDelta,this.layoutCorrected,v,this.latestValues),this.projectionTransform=vp(this.projectionDelta,this.treeScale),(this.projectionTransform!==y||this.treeScale.x!==h||this.treeScale.y!==p)&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",v)),ir.recalculatedProjection++
}
hide(){
this.isVisible=!1
}
show(){
this.isVisible=!0
}
scheduleRender(s=!0){
if(this.options.scheduleRender&&this.options.scheduleRender(),s){
const a=this.getStack();
a&&a.scheduleRender()
}
this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)
}
setAnimationOrigin(s,a=!1){
const l=this.snapshot,c=l?l.latestValues:{

}
,u={
...this.latestValues
}
,d=ti();
(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!a;
const h=he(),p=l?l.source:void 0,v=this.layout?this.layout.source:void 0,y=p!==v,S=this.getStack(),g=!S||S.members.length<=1,f=!!(y&&!g&&this.options.crossfade===!0&&!this.path.some(ex));
this.animationProgress=0;
let m;
this.mixTargetDelta=w=>{
const T=w/1e3;
Tp(d.x,s.x,T),Tp(d.y,s.y,T),this.setTargetDelta(d),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(wo(h,this.layout.layoutBox,this.relativeParent.layout.layoutBox),Zw(this.relativeTarget,this.relativeTargetOrigin,h,T),m&&_w(this.relativeTarget,m)&&(this.isProjectionDirty=!1),m||(m=he()),ot(m,this.relativeTarget)),y&&(this.animationValues=u,kw(u,c,this.latestValues,T,f,g)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=T
}
,this.mixTargetDelta(this.options.layoutRoot?1e3:0)
}
startAnimation(s){
this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(mt(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=J.update(()=>{
oa.hasAnimatedSinceResize=!0,this.currentAnimation=Fw(0,wp,{
...s,onUpdate:a=>{
this.mixTargetDelta(a),s.onUpdate&&s.onUpdate(a)
}
,onComplete:()=>{
s.onComplete&&s.onComplete(),this.completeAnimation()
}

}
),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0
}
)
}
completeAnimation(){
this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);
const s=this.getStack();
s&&s.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")
}
finishAnimation(){
this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(wp),this.currentAnimation.stop()),this.completeAnimation()
}
applyTransformsToTarget(){
const s=this.getLead();
let{
targetWithTransforms:a,target:l,layout:c,latestValues:u
}
=s;
if(!(!a||!l||!c)){
if(this!==s&&this.layout&&c&&l3(this.options.animationType,this.layout.layoutBox,c.layoutBox)){
l=this.target||he();
const d=Ze(this.layout.layoutBox.x);
l.x.min=s.target.x.min,l.x.max=l.x.min+d;
const h=Ze(this.layout.layoutBox.y);
l.y.min=s.target.y.min,l.y.max=l.y.min+h
}
ot(a,l),ni(a,u),yo(this.projectionDeltaWithTransform,this.layoutCorrected,a,u)
}

}
registerSharedNode(s,a){
this.sharedNodes.has(s)||this.sharedNodes.set(s,new zw),this.sharedNodes.get(s).add(a);
const c=a.options.initialPromotionConfig;
a.promote({
transition:c?c.transition:void 0,preserveFollowOpacity:c&&c.shouldPreserveFollowOpacity?c.shouldPreserveFollowOpacity(a):void 0
}
)
}
isLead(){
const s=this.getStack();
return s?s.lead===this:!0
}
getLead(){
var s;
const{
layoutId:a
}
=this.options;
return a?((s=this.getStack())===null||s===void 0?void 0:s.lead)||this:this
}
getPrevLead(){
var s;
const{
layoutId:a
}
=this.options;
return a?(s=this.getStack())===null||s===void 0?void 0:s.prevLead:void 0
}
getStack(){
const{
layoutId:s
}
=this.options;
if(s)return this.root.sharedNodes.get(s)
}
promote({
needsReset:s,transition:a,preserveFollowOpacity:l
}
={

}
){
const c=this.getStack();
c&&c.promote(this,l),s&&(this.projectionDelta=void 0,this.needsReset=!0),a&&this.setOptions({
transition:a
}
)
}
relegate(){
const s=this.getStack();
return s?s.relegate(this):!1
}
resetRotation(){
const{
visualElement:s
}
=this.options;
if(!s)return;
let a=!1;
const{
latestValues:l
}
=s;
if((l.rotate||l.rotateX||l.rotateY||l.rotateZ)&&(a=!0),!a)return;
const c={

}
;
for(let u=0;
u<yp.length;
u++){
const d="rotate"+yp[u];
l[d]&&(c[d]=l[d],s.setStaticValue(d,0))
}
s.render();
for(const u in c)s.setStaticValue(u,c[u]);
s.scheduleRender()
}
getProjectionStyles(s={

}
){
var a,l;
const c={

}
;
if(!this.instance||this.isSVG)return c;
if(this.isVisible)c.visibility="";
else return{
visibility:"hidden"
}
;
const u=this.getTransformTemplate();
if(this.needsReset)return this.needsReset=!1,c.opacity="",c.pointerEvents=ia(s.pointerEvents)||"",c.transform=u?u(this.latestValues,""):"none",c;
const d=this.getLead();
if(!this.projectionDelta||!this.layout||!d.target){
const y={

}
;
return this.options.layoutId&&(y.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,y.pointerEvents=ia(s.pointerEvents)||""),this.hasProjected&&!rr(this.latestValues)&&(y.transform=u?u({

}
,""):"none",this.hasProjected=!1),y
}
const h=d.animationValues||d.latestValues;
this.applyTransformsToTarget(),c.transform=vp(this.projectionDeltaWithTransform,this.treeScale,h),u&&(c.transform=u(h,c.transform));
const{
x:p,y:v
}
=this.projectionDelta;
c.transformOrigin=`${
p.origin*100
}
% ${
v.origin*100
}
% 0`,d.animationValues?c.opacity=d===this?(l=(a=h.opacity)!==null&&a!==void 0?a:this.latestValues.opacity)!==null&&l!==void 0?l:1:this.preserveOpacity?this.latestValues.opacity:h.opacityExit:c.opacity=d===this?h.opacity!==void 0?h.opacity:"":h.opacityExit!==void 0?h.opacityExit:0;
for(const y in Da){
if(h[y]===void 0)continue;
const{
correct:S,applyTo:g
}
=Da[y],f=c.transform==="none"?h[y]:S(h[y],d);
if(g){
const m=g.length;
for(let w=0;
w<m;
w++)c[g[w]]=f
}
else c[y]=f
}
return this.options.layoutId&&(c.pointerEvents=d===this?ia(s.pointerEvents)||"":"none"),c
}
clearSnapshot(){
this.resumeFrom=this.snapshot=void 0
}
resetTree(){
this.root.nodes.forEach(s=>{
var a;
return(a=s.currentAnimation)===null||a===void 0?void 0:a.stop()
}
),this.root.nodes.forEach(xp),this.root.sharedNodes.clear()
}

}

}
function $w(e){
e.updateLayout()
}
function Hw(e){
var t;
const n=((t=e.resumeFrom)===null||t===void 0?void 0:t.snapshot)||e.snapshot;
if(e.isLead()&&e.layout&&n&&e.hasListeners("didUpdate")){
const{
layoutBox:r,measuredBox:i
}
=e.layout,{
animationType:o
}
=e.options,s=n.source!==e.layout.source;
o==="size"?Ot(d=>{
const h=s?n.measuredBox[d]:n.layoutBox[d],p=Ze(h);
h.min=r[d].min,h.max=h.min+p
}
):l3(o,n.layoutBox,r)&&Ot(d=>{
const h=s?n.measuredBox[d]:n.layoutBox[d],p=Ze(r[d]);
h.max=h.min+p,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[d].max=e.relativeTarget[d].min+p)
}
);
const a=ti();
yo(a,r,n.layoutBox);
const l=ti();
s?yo(l,e.applyTransform(i,!0),n.measuredBox):yo(l,r,n.layoutBox);
const c=!o3(a);
let u=!1;
if(!e.resumeFrom){
const d=e.getClosestProjectingParent();
if(d&&!d.resumeFrom){
const{
snapshot:h,layout:p
}
=d;
if(h&&p){
const v=he();
wo(v,n.layoutBox,h.layoutBox);
const y=he();
wo(y,r,p.layoutBox),s3(v,y)||(u=!0),d.options.layoutRoot&&(e.relativeTarget=y,e.relativeTargetOrigin=v,e.relativeParent=d)
}

}

}
e.notifyListeners("didUpdate",{
layout:r,snapshot:n,delta:l,layoutDelta:a,hasLayoutChanged:c,hasRelativeTargetChanged:u
}
)
}
else if(e.isLead()){
const{
onExitComplete:r
}
=e.options;
r&&r()
}
e.options.transition=void 0
}
function Uw(e){
ir.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))
}
function Ww(e){
e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1
}
function Gw(e){
e.clearSnapshot()
}
function xp(e){
e.clearMeasurements()
}
function Kw(e){
e.isLayoutDirty=!1
}
function Yw(e){
const{
visualElement:t
}
=e.options;
t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()
}
function Sp(e){
e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0
}
function Xw(e){
e.resolveTargetDelta()
}
function qw(e){
e.calcProjection()
}
function Qw(e){
e.resetRotation()
}
function Jw(e){
e.removeLeadSnapshot()
}
function Tp(e,t,n){
e.translate=ae(t.translate,0,n),e.scale=ae(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint
}
function Ep(e,t,n,r){
e.min=ae(t.min,n.min,r),e.max=ae(t.max,n.max,r)
}
function Zw(e,t,n,r){
Ep(e.x,t.x,n.x,r),Ep(e.y,t.y,n.y,r)
}
function ex(e){
return e.animationValues&&e.animationValues.opacityExit!==void 0
}
const tx={
duration:.45,ease:[.4,0,.1,1]
}
,Cp=e=>typeof navigator<"u"&&navigator.userAgent.toLowerCase().includes(e),bp=Cp("applewebkit/")&&!Cp("chrome/")?Math.round:de;
function Pp(e){
e.min=bp(e.min),e.max=bp(e.max)
}
function nx(e){
Pp(e.x),Pp(e.y)
}
function l3(e,t,n){
return e==="position"||e==="preserve-aspect"&&!Xu(gp(t),gp(n),.2)
}
const rx=a3({
attachResizeListener:(e,t)=>Zt(e,"resize",t),measureScroll:()=>({
x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop
}
),checkIsScrollRoot:()=>!0
}
),kc={
current:void 0
}
,c3=a3({
measureScroll:e=>({
x:e.scrollLeft,y:e.scrollTop
}
),defaultParent:()=>{
if(!kc.current){
const e=new rx({

}
);
e.mount(window),e.setOptions({
layoutScroll:!0
}
),kc.current=e
}
return kc.current
}
,resetTransform:(e,t)=>{
e.style.transform=t!==void 0?t:"none"
}
,checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"
}
),ix={
pan:{
Feature:Sw
}
,drag:{
Feature:xw,ProjectionNode:c3,MeasureLayout:n3
}

}
,ox=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;
function sx(e){
const t=ox.exec(e);
if(!t)return[,];
const[,n,r]=t;
return[n,r]
}
function Zu(e,t,n=1){
const[r,i]=sx(e);
if(!r)return;
const o=window.getComputedStyle(t).getPropertyValue(r);
if(o){
const s=o.trim();
return Gg(s)?parseFloat(s):s
}
else return $u(i)?Zu(i,t,n+1):i
}
function ax(e,{
...t
}
,n){
const r=e.current;
if(!(r instanceof Element))return{
target:t,transitionEnd:n
}
;
n&&(n={
...n
}
),e.values.forEach(i=>{
const o=i.get();
if(!$u(o))return;
const s=Zu(o,r);
s&&i.set(s)
}
);
for(const i in t){
const o=t[i];
if(!$u(o))continue;
const s=Zu(o,r);
s&&(t[i]=s,n||(n={

}
),n[i]===void 0&&(n[i]=o))
}
return{
target:t,transitionEnd:n
}

}
const lx=new Set(["width","height","top","left","right","bottom","x","y","translateX","translateY"]),u3=e=>lx.has(e),cx=e=>Object.keys(e).some(u3),kp=e=>e===Mr||e===G,Lp=(e,t)=>parseFloat(e.split(", ")[t]),Ap=(e,t)=>(n,{
transform:r
}
)=>{
if(r==="none"||!r)return 0;
const i=r.match(/^matrix3d\((.+)\)$/);
if(i)return Lp(i[1],t);
{
const o=r.match(/^matrix\((.+)\)$/);
return o?Lp(o[1],e):0
}

}
,ux=new Set(["x","y","z"]),dx=ts.filter(e=>!ux.has(e));
function fx(e){
const t=[];
return dx.forEach(n=>{
const r=e.getValue(n);
r!==void 0&&(t.push([n,r.get()]),r.set(n.startsWith("scale")?1:0))
}
),t.length&&e.render(),t
}
const Si={
width:({
x:e
}
,{
paddingLeft:t="0",paddingRight:n="0"
}
)=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({
y:e
}
,{
paddingTop:t="0",paddingBottom:n="0"
}
)=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{
top:t
}
)=>parseFloat(t),left:(e,{
left:t
}
)=>parseFloat(t),bottom:({
y:e
}
,{
top:t
}
)=>parseFloat(t)+(e.max-e.min),right:({
x:e
}
,{
left:t
}
)=>parseFloat(t)+(e.max-e.min),x:Ap(4,13),y:Ap(5,14)
}
;
Si.translateX=Si.x;
Si.translateY=Si.y;
const px=(e,t,n)=>{
const r=t.measureViewportBox(),i=t.current,o=getComputedStyle(i),{
display:s
}
=o,a={

}
;
s==="none"&&t.setStaticValue("display",e.display||"block"),n.forEach(c=>{
a[c]=Si[c](r,o)
}
),t.render();
const l=t.measureViewportBox();
return n.forEach(c=>{
const u=t.getValue(c);
u&&u.jump(a[c]),e[c]=Si[c](l,o)
}
),e
}
,hx=(e,t,n={

}
,r={

}
)=>{
t={
...t
}
,r={
...r
}
;
const i=Object.keys(t).filter(u3);
let o=[],s=!1;
const a=[];
if(i.forEach(l=>{
const c=e.getValue(l);
if(!e.hasValue(l))return;
let u=n[l],d=Yi(u);
const h=t[l];
let p;
if(Fa(h)){
const v=h.length,y=h[0]===null?1:0;
u=h[y],d=Yi(u);
for(let S=y;
S<v&&h[S]!==null;
S++)p?Pl(Yi(h[S])===p):p=Yi(h[S])
}
else p=Yi(h);
if(d!==p)if(kp(d)&&kp(p)){
const v=c.get();
typeof v=="string"&&c.set(parseFloat(v)),typeof h=="string"?t[l]=parseFloat(h):Array.isArray(h)&&p===G&&(t[l]=h.map(parseFloat))
}
else d!=null&&d.transform&&(p!=null&&p.transform)&&(u===0||h===0)?u===0?c.set(p.transform(u)):t[l]=d.transform(h):(s||(o=fx(e),s=!0),a.push(l),r[l]=r[l]!==void 0?r[l]:t[l],c.jump(h))
}
),a.length){
const l=a.indexOf("height")>=0?window.pageYOffset:null,c=px(t,e,a);
return o.length&&o.forEach(([u,d])=>{
e.getValue(u).set(d)
}
),e.render(),yl&&l!==null&&window.scrollTo({
top:l
}
),{
target:c,transitionEnd:r
}

}
else return{
target:t,transitionEnd:r
}

}
;
function mx(e,t,n,r){
return cx(t)?hx(e,t,n,r):{
target:t,transitionEnd:r
}

}
const gx=(e,t,n,r)=>{
const i=ax(e,t,r);
return t=i.target,r=i.transitionEnd,mx(e,t,n,r)
}
,ed={
current:null
}
,d3={
current:!1
}
;
function vx(){
if(d3.current=!0,!!yl)if(window.matchMedia){
const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>ed.current=e.matches;
e.addListener(t),t()
}
else ed.current=!1
}
function yx(e,t,n){
const{
willChange:r
}
=t;
for(const i in t){
const o=t[i],s=n[i];
if(Me(o))e.addValue(i,o),Ha(r)&&r.add(i);
else if(Me(s))e.addValue(i,Tt(o,{
owner:e
}
)),Ha(r)&&r.remove(i);
else if(s!==o)if(e.hasValue(i)){
const a=e.getValue(i);
!a.hasAnimated&&a.set(o)
}
else{
const a=e.getStaticValue(i);
e.addValue(i,Tt(a!==void 0?a:o,{
owner:e
}
))
}

}
for(const i in n)t[i]===void 0&&e.removeValue(i);
return t
}
const Mp=new WeakMap,f3=Object.keys(Ho),wx=f3.length,Op=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],xx=gf.length;
class Sx{
constructor({
parent:t,props:n,presenceContext:r,reducedMotionConfig:i,visualState:o
}
,s={

}
){
this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.features={

}
,this.valueSubscriptions=new Map,this.prevMotionValues={

}
,this.events={

}
,this.propEventSubscriptions={

}
,this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{
this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))
}
,this.scheduleRender=()=>J.render(this.render,!1,!0);
const{
latestValues:a,renderState:l
}
=o;
this.latestValues=a,this.baseTarget={
...a
}
,this.initialValues=n.initial?{
...a
}
:{

}
,this.renderState=l,this.parent=t,this.props=n,this.presenceContext=r,this.depth=t?t.depth+1:0,this.reducedMotionConfig=i,this.options=s,this.isControllingVariants=Sl(n),this.isVariantNode=q2(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);
const{
willChange:c,...u
}
=this.scrapeMotionValuesFromProps(n,{

}
);
for(const d in u){
const h=u[d];
a[d]!==void 0&&Me(h)&&(h.set(a[d],!1),Ha(c)&&c.add(d))
}

}
scrapeMotionValuesFromProps(t,n){
return{

}

}
mount(t){
this.current=t,Mp.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,r)=>this.bindToMotionValue(r,n)),d3.current||vx(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:ed.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)
}
unmount(){
Mp.delete(this.current),this.projection&&this.projection.unmount(),mt(this.notifyUpdate),mt(this.render),this.valueSubscriptions.forEach(t=>t()),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);
for(const t in this.events)this.events[t].clear();
for(const t in this.features)this.features[t].unmount();
this.current=null
}
bindToMotionValue(t,n){
const r=Ar.has(t),i=n.on("change",s=>{
this.latestValues[t]=s,this.props.onUpdate&&J.update(this.notifyUpdate,!1,!0),r&&this.projection&&(this.projection.isTransformDirty=!0)
}
),o=n.on("renderRequest",this.scheduleRender);
this.valueSubscriptions.set(t,()=>{
i(),o()
}
)
}
sortNodePosition(t){
return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)
}
loadFeatures({
children:t,...n
}
,r,i,o){
let s,a;
for(let l=0;
l<wx;
l++){
const c=f3[l],{
isEnabled:u,Feature:d,ProjectionNode:h,MeasureLayout:p
}
=Ho[c];
h&&(s=h),u(n)&&(!this.features[c]&&d&&(this.features[c]=new d(this)),p&&(a=p))
}
if(!this.projection&&s){
this.projection=new s(this.latestValues,this.parent&&this.parent.projection);
const{
layoutId:l,layout:c,drag:u,dragConstraints:d,layoutScroll:h,layoutRoot:p
}
=n;
this.projection.setOptions({
layoutId:l,layout:c,alwaysMeasureLayout:!!u||d&&Zr(d),visualElement:this,scheduleRender:()=>this.scheduleRender(),animationType:typeof c=="string"?c:"both",initialPromotionConfig:o,layoutScroll:h,layoutRoot:p
}
)
}
return a
}
updateFeatures(){
for(const t in this.features){
const n=this.features[t];
n.isMounted?n.update():(n.mount(),n.isMounted=!0)
}

}
triggerBuild(){
this.build(this.renderState,this.latestValues,this.options,this.props)
}
measureViewportBox(){
return this.current?this.measureInstanceViewportBox(this.current,this.props):he()
}
getStaticValue(t){
return this.latestValues[t]
}
setStaticValue(t,n){
this.latestValues[t]=n
}
makeTargetAnimatable(t,n=!0){
return this.makeTargetAnimatableFromInstance(t,this.props,n)
}
update(t,n){
(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;
for(let r=0;
r<Op.length;
r++){
const i=Op[r];
this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),delete this.propEventSubscriptions[i]);
const o=t["on"+i];
o&&(this.propEventSubscriptions[i]=this.on(i,o))
}
this.prevMotionValues=yx(this,this.scrapeMotionValuesFromProps(t,this.prevProps),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()
}
getProps(){
return this.props
}
getVariant(t){
return this.props.variants?this.props.variants[t]:void 0
}
getDefaultTransition(){
return this.props.transition
}
getTransformPagePoint(){
return this.props.transformPagePoint
}
getClosestVariantNode(){
return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0
}
getVariantContext(t=!1){
if(t)return this.parent?this.parent.getVariantContext():void 0;
if(!this.isControllingVariants){
const r=this.parent?this.parent.getVariantContext()||{

}
:{

}
;
return this.props.initial!==void 0&&(r.initial=this.props.initial),r
}
const n={

}
;
for(let r=0;
r<xx;
r++){
const i=gf[r],o=this.props[i];
($o(o)||o===!1)&&(n[i]=o)
}
return n
}
addVariantChild(t){
const n=this.getClosestVariantNode();
if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)
}
addValue(t,n){
n!==this.values.get(t)&&(this.removeValue(t),this.bindToMotionValue(t,n)),this.values.set(t,n),this.latestValues[t]=n.get()
}
removeValue(t){
this.values.delete(t);
const n=this.valueSubscriptions.get(t);
n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)
}
hasValue(t){
return this.values.has(t)
}
getValue(t,n){
if(this.props.values&&this.props.values[t])return this.props.values[t];
let r=this.values.get(t);
return r===void 0&&n!==void 0&&(r=Tt(n,{
owner:this
}
),this.addValue(t,r)),r
}
readValue(t){
var n;
return this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:(n=this.getBaseTargetFromProps(this.props,t))!==null&&n!==void 0?n:this.readValueFromInstance(this.current,t,this.options)
}
setBaseTarget(t,n){
this.baseTarget[t]=n
}
getBaseTarget(t){
var n;
const{
initial:r
}
=this.props,i=typeof r=="string"||typeof r=="object"?(n=Cf(this.props,r))===null||n===void 0?void 0:n[t]:void 0;
if(r&&i!==void 0)return i;
const o=this.getBaseTargetFromProps(this.props,t);
return o!==void 0&&!Me(o)?o:this.initialValues[t]!==void 0&&i===void 0?void 0:this.baseTarget[t]
}
on(t,n){
return this.events[t]||(this.events[t]=new _f),this.events[t].add(n)
}
notify(t,...n){
this.events[t]&&this.events[t].notify(...n)
}

}
class p3 extends Sx{
sortInstanceNodePosition(t,n){
return t.compareDocumentPosition(n)&2?1:-1
}
getBaseTargetFromProps(t,n){
return t.style?t.style[n]:void 0
}
removeValueFromRenderState(t,{
vars:n,style:r
}
){
delete n[t],delete r[t]
}
makeTargetAnimatableFromInstance({
transition:t,transitionEnd:n,...r
}
,{
transformValues:i
}
,o){
let s=F9(r,t||{

}
,this);
if(i&&(n&&(n=i(n)),r&&(r=i(r)),s&&(s=i(s))),o){
D9(this,r,s);
const a=gx(this,r,s,n);
n=a.transitionEnd,r=a.target
}
return{
transition:t,transitionEnd:n,...r
}

}

}
function Tx(e){
return window.getComputedStyle(e)
}
class Ex extends p3{
readValueFromInstance(t,n){
if(Ar.has(n)){
const r=Af(n);
return r&&r.default||0
}
else{
const r=Tx(t),i=(tg(n)?r.getPropertyValue(n):r[n])||0;
return typeof i=="string"?i.trim():i
}

}
measureInstanceViewportBox(t,{
transformPagePoint:n
}
){
return t3(t,n)
}
build(t,n,r,i){
yf(t,n,r,i.transformTemplate)
}
scrapeMotionValuesFromProps(t,n){
return Ef(t,n)
}
handleChildMotionValue(){
this.childSubscription&&(this.childSubscription(),delete this.childSubscription);
const{
children:t
}
=this.props;
Me(t)&&(this.childSubscription=t.on("change",n=>{
this.current&&(this.current.textContent=`${
n
}
`)
}
))
}
renderInstance(t,n,r,i){
ag(t,n,r,i)
}

}
class Cx extends p3{
constructor(){
super(...arguments),this.isSVGTag=!1
}
getBaseTargetFromProps(t,n){
return t[n]
}
readValueFromInstance(t,n){
if(Ar.has(n)){
const r=Af(n);
return r&&r.default||0
}
return n=lg.has(n)?n:Tf(n),t.getAttribute(n)
}
measureInstanceViewportBox(){
return he()
}
scrapeMotionValuesFromProps(t,n){
return ug(t,n)
}
build(t,n,r,i){
xf(t,n,r,this.isSVGTag,i.transformTemplate)
}
renderInstance(t,n,r,i){
cg(t,n,r,i)
}
mount(t){
this.isSVGTag=Sf(t.tagName),super.mount(t)
}

}
const bx=(e,t)=>vf(e)?new Cx(t,{
enableHardwareAcceleration:!1
}
):new Ex(t,{
enableHardwareAcceleration:!0
}
),Px={
layout:{
ProjectionNode:c3,MeasureLayout:n3
}

}
,kx={
...ew,...T8,...ix,...Px
}
,h3=O7((e,t)=>c8(e,t,kx,bx));
function Ll(e){
const t=El(()=>Tt(e)),{
isStatic:n
}
=x.useContext(es);
if(n){
const[,r]=x.useState(e);
x.useEffect(()=>t.on("change",r),[])
}
return t
}
const Lx=e=>typeof e=="object"&&e.mix,Ax=e=>Lx(e)?e.mix:void 0;
function Mx(...e){
const t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],o=e[2+n],s=e[3+n],a=kl(i,o,{
mixer:Ax(o[0]),...s
}
);
return t?a(r):a
}
function m3(e,t){
const n=Ll(t()),r=()=>n.set(t());
return r(),wl(()=>{
const i=()=>J.update(r,!1,!0),o=e.map(s=>s.on("change",i));
return()=>{
o.forEach(s=>s()),mt(r)
}

}
),n
}
function Ox(e){
vo.current=[],e();
const t=m3(vo.current,e);
return vo.current=void 0,t
}
function Rp(e,t,n,r){
if(typeof e=="function")return Ox(e);
const i=typeof t=="function"?t:Mx(t,n,r);
return Array.isArray(e)?_p(e,i):_p([e],([o])=>i(o))
}
function _p(e,t){
const n=El(()=>[]);
return m3(e,()=>{
n.length=0;
const r=e.length;
for(let i=0;
i<r;
i++)n[i]=e[i].get();
return t(n)
}
)
}
function g3(e,t={

}
){
const{
isStatic:n
}
=x.useContext(es),r=x.useRef(null),i=Ll(Me(e)?e.get():e),o=()=>{
r.current&&r.current.stop()
}
;
return x.useInsertionEffect(()=>i.attach((s,a)=>{
if(n)return a(s);
if(o(),r.current=Uo({
keyframes:[i.get(),s],velocity:i.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...t,onUpdate:a
}
),!fe.isProcessing){
const l=performance.now()-fe.timestamp;
l<30&&(r.current.time=jt(l))
}
return i.get()
}
,o),[JSON.stringify(t)]),wl(()=>{
if(Me(e))return e.on("change",s=>i.set(parseFloat(s)))
}
,[i]),i
}
function Rx(e,t,n){
x.useInsertionEffect(()=>e.on(t,n),[e,t,n])
}
function _x(e){
const t=Ll(e.getVelocity());
return Rx(e,"velocityChange",n=>{
t.set(n)
}
),t
}
function zx(e,t,n){
var r;
if(typeof e=="string"){
let i=document;
t&&(Pl(!!t.current),i=t.current),n?((r=n[e])!==null&&r!==void 0||(n[e]=i.querySelectorAll(e)),e=n[e]):e=i.querySelectorAll(e)
}
else e instanceof Element&&(e=[e]);
return Array.from(e||[])
}
const sa=new WeakMap;
let vn;
function Ix(e,t){
if(t){
const{
inlineSize:n,blockSize:r
}
=t[0];
return{
width:n,height:r
}

}
else return e instanceof SVGElement&&"getBBox"in e?e.getBBox():{
width:e.offsetWidth,height:e.offsetHeight
}

}
function Nx({
target:e,contentRect:t,borderBoxSize:n
}
){
var r;
(r=sa.get(e))===null||r===void 0||r.forEach(i=>{
i({
target:e,contentSize:t,get size(){
return Ix(e,n)
}

}
)
}
)
}
function jx(e){
e.forEach(Nx)
}
function Dx(){
typeof ResizeObserver>"u"||(vn=new ResizeObserver(jx))
}
function Vx(e,t){
vn||Dx();
const n=zx(e);
return n.forEach(r=>{
let i=sa.get(r);
i||(i=new Set,sa.set(r,i)),i.add(t),vn==null||vn.observe(r)
}
),()=>{
n.forEach(r=>{
const i=sa.get(r);
i==null||i.delete(t),i!=null&&i.size||vn==null||vn.unobserve(r)
}
)
}

}
const aa=new Set;
let xo;
function Fx(){
xo=()=>{
const e={
width:window.innerWidth,height:window.innerHeight
}
,t={
target:window,size:e,contentSize:e
}
;
aa.forEach(n=>n(t))
}
,window.addEventListener("resize",xo)
}
function Bx(e){
return aa.add(e),xo||Fx(),()=>{
aa.delete(e),!aa.size&&xo&&(xo=void 0)
}

}
function $x(e,t){
return typeof e=="function"?Bx(e):Vx(e,t)
}
const Hx=50,zp=()=>({
current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0
}
),Ux=()=>({
time:0,x:zp(),y:zp()
}
),Wx={
x:{
length:"Width",position:"Left"
}
,y:{
length:"Height",position:"Top"
}

}
;
function Ip(e,t,n,r){
const i=n[t],{
length:o,position:s
}
=Wx[t],a=i.current,l=n.time;
i.current=e["scroll"+s],i.scrollLength=e["scroll"+o]-e["client"+o],i.offset.length=0,i.offset[0]=0,i.offset[1]=i.scrollLength,i.progress=xi(0,i.scrollLength,i.current);
const c=r-l;
i.velocity=c>Hx?0:Lf(i.current-a,c)
}
function Gx(e,t,n){
Ip(e,"x",t,n),Ip(e,"y",t,n),t.time=n
}
function Kx(e,t){
const n={
x:0,y:0
}
;
let r=e;
for(;
r&&r!==t;
)if(r instanceof HTMLElement)n.x+=r.offsetLeft,n.y+=r.offsetTop,r=r.offsetParent;
else if(r.tagName==="svg"){
const i=r.getBoundingClientRect();
r=r.parentElement;
const o=r.getBoundingClientRect();
n.x+=i.left-o.left,n.y+=i.top-o.top
}
else if(r instanceof SVGGraphicsElement){
const{
x:i,y:o
}
=r.getBBox();
n.x+=i,n.y+=o;
let s=null,a=r.parentNode;
for(;
!s;
)a.tagName==="svg"&&(s=a),a=r.parentNode;
r=s
}
else break;
return n
}
const Yx={
Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]
}
,td={
start:0,center:.5,end:1
}
;
function Np(e,t,n=0){
let r=0;
if(td[e]!==void 0&&(e=td[e]),typeof e=="string"){
const i=parseFloat(e);
e.endsWith("px")?r=i:e.endsWith("%")?e=i/100:e.endsWith("vw")?r=i/100*document.documentElement.clientWidth:e.endsWith("vh")?r=i/100*document.documentElement.clientHeight:e=i
}
return typeof e=="number"&&(r=t*e),n+r
}
const Xx=[0,0];
function qx(e,t,n,r){
let i=Array.isArray(e)?e:Xx,o=0,s=0;
return typeof e=="number"?i=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?i=e.split(" "):i=[e,td[e]?e:"0"]),o=Np(i[0],n,r),s=Np(i[1],t),o-s
}
const Qx={
x:0,y:0
}
;
function Jx(e){
return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{
width:e.clientWidth,height:e.clientHeight
}

}
function Zx(e,t,n){
let{
offset:r=Yx.All
}
=n;
const{
target:i=e,axis:o="y"
}
=n,s=o==="y"?"height":"width",a=i!==e?Kx(i,e):Qx,l=i===e?{
width:e.scrollWidth,height:e.scrollHeight
}
:Jx(i),c={
width:e.clientWidth,height:e.clientHeight
}
;
t[o].offset.length=0;
let u=!t[o].interpolate;
const d=r.length;
for(let h=0;
h<d;
h++){
const p=qx(r[h],c[s],l[s],a[o]);
!u&&p!==t[o].interpolatorOffsets[h]&&(u=!0),t[o].offset[h]=p
}
u&&(t[o].interpolate=kl(t[o].offset,Fg(r)),t[o].interpolatorOffsets=[...t[o].offset]),t[o].progress=t[o].interpolate(t[o].current)
}
function eS(e,t=e,n){
if(n.x.targetOffset=0,n.y.targetOffset=0,t!==e){
let r=t;
for(;
r&&r!==e;
)n.x.targetOffset+=r.offsetLeft,n.y.targetOffset+=r.offsetTop,r=r.offsetParent
}
n.x.targetLength=t===e?t.scrollWidth:t.clientWidth,n.y.targetLength=t===e?t.scrollHeight:t.clientHeight,n.x.containerLength=e.clientWidth,n.y.containerLength=e.clientHeight
}
function tS(e,t,n,r={

}
){
return{
measure:()=>eS(e,r.target,n),update:i=>{
Gx(e,n,i),(r.offset||r.target)&&Zx(e,n,r)
}
,notify:()=>t(n)
}

}
const qi=new WeakMap,jp=new WeakMap,Lc=new WeakMap,Dp=e=>e===document.documentElement?window:e;
function nS(e,{
container:t=document.documentElement,...n
}
={

}
){
let r=Lc.get(t);
r||(r=new Set,Lc.set(t,r));
const i=Ux(),o=tS(t,e,i,n);
if(r.add(o),!qi.has(t)){
const a=()=>{
for(const h of r)h.measure()
}
,l=()=>{
for(const h of r)h.update(fe.timestamp)
}
,c=()=>{
for(const h of r)h.notify()
}
,u=()=>{
J.read(a,!1,!0),J.update(l,!1,!0),J.update(c,!1,!0)
}
;
qi.set(t,u);
const d=Dp(t);
window.addEventListener("resize",u,{
passive:!0
}
),t!==document.documentElement&&jp.set(t,$x(t,u)),d.addEventListener("scroll",u,{
passive:!0
}
)
}
const s=qi.get(t);
return J.read(s,!1,!0),()=>{
var a;
mt(s);
const l=Lc.get(t);
if(!l||(l.delete(o),l.size))return;
const c=qi.get(t);
qi.delete(t),c&&(Dp(t).removeEventListener("scroll",c),(a=jp.get(t))===null||a===void 0||a(),window.removeEventListener("resize",c))
}

}
function Vp(e,t){
yg(!!(!t||t.current))
}
const rS=()=>({
scrollX:Tt(0),scrollY:Tt(0),scrollXProgress:Tt(0),scrollYProgress:Tt(0)
}
);
function v3({
container:e,target:t,layoutEffect:n=!0,...r
}
={

}
){
const i=El(rS);
return(n?wl:x.useEffect)(()=>(Vp("target",t),Vp("container",e),nS(({
x:s,y:a
}
)=>{
i.scrollX.set(s.current),i.scrollXProgress.set(s.progress),i.scrollY.set(a.current),i.scrollYProgress.set(a.progress)
}
,{
...r,container:(e==null?void 0:e.current)||void 0,target:(t==null?void 0:t.current)||void 0
}
)),[e,t,JSON.stringify(r.offset)]),i
}
function iS(e){
const t=x.useRef(0),{
isStatic:n
}
=x.useContext(es);
x.useEffect(()=>{
if(n)return;
const r=({
timestamp:i,delta:o
}
)=>{
t.current||(t.current=i),e(i-t.current,o)
}
;
return J.update(r,!0),()=>mt(r)
}
,[e])
}
const oS=({
position:e,color:t,height:n,smoothness:r
}
)=>{
const{
scrollYProgress:i
}
=v3(),[o,s]=x.useState(e),a=g3(i,{
stiffness:100,damping:30,restDelta:.001
}
);
x.useEffect(()=>{
e==="left"?s("0%"):e==="center"?s("50%"):e==="right"&&s("100%")
}
,[e]);
const l=r?{
scaleX:a
}
:{
scaleX:i
}
;
return E.jsx(h3.div,{
className:"fixed top-0 left-0 right-0 z-50 ",style:{
...l,height:n,backgroundColor:`var(--${
t
}
)`,originX:o
}

}
)
}
,Dr=({
direction:e,color:t,thickness:n,height:r,dividerStyle:i
}
)=>{
const o={
borderColor:`var(--${
t
}
)`,borderStyle:`${
i
}
`
}
,s=u7[r],a=c7[e],l=d7[e],c=f7[e];
return E.jsxs("div",{
style:a,className:"relative",children:[E.jsx("div",{
className:"flex justify-end mb-10 ",style:{
height:s==null?void 0:s.heights[0],...l
}
,children:E.jsx("div",{
className:"h-full",style:{
...o,borderRightWidth:n,borderBottomWidth:n,width:c==null?void 0:c.widths[0]
}

}
)
}
),E.jsx("div",{
className:"flex justify-end -mt-10",style:{
height:s==null?void 0:s.heights[1]
}
,children:E.jsx("div",{
className:"h-full",style:{
...o,borderLeftWidth:n,width:c==null?void 0:c.widths[1]
}

}
)
}
)]
}
)
}
,sS="/assets/bannerbg-cef79174.webp",mn=({
onClick:e,label:t,link:n,value:r,iconSVG:i,buttoncolor:o,buttonhovercolor:s,type:a,elementType:l
}
)=>{
const c={
onClick:e,type:a,className:`text-white drop-shadow-2xl border-none py-4 px-8 rounded-lg text-[1.6rem] transition-all duration-200 flex flex-row gap-4 justify-center items-center cursor-pointer ${
o
}
 ${
s
}
 max-lg:text-3xl max-lg:py-8 max-lg:px-16 max-lg:rounded-xl
    shadow-xl hover:scale-100 hover:-translate-y-2 hover:drop-shadow-xl transition-all duration-200 w-max`
}
;
return l==="input"?E.jsx("input",{
...c,value:r
}
):E.jsx(B2,{
to:n||"",className:"no-underline",children:E.jsxs("button",{
...c,children:[i?E.jsx(i,{
className:"w-max h-10"
}
):E.jsx("img",{
src:o||"",alt:`${
t
}
-icon`,className:`bg-[${
o||""
}
] w-16 `
}
),t]
}
)
}
)
}
,aS=(e,t,n)=>{
const r=t-e;
return((n-e)%r+r)%r+e
}
;
function lS({
children:e,baseVelocity:t=100
}
){
const[n,r]=x.useState(!1),i=Ll(0),{
scrollY:o
}
=v3(),s=_x(o),a=g3(s,{
damping:50,stiffness:400
}
),l=Rp(a,[0,1e3],[0,5],{
clamp:!1
}
),c=Rp(i,d=>`${
aS(-20,-45,d)
}
%`),u=x.useRef(1);
return iS((d,h)=>{
let p=u.current*t*(h/1e3);
l.get()<0?u.current=-1:l.get()>0&&(u.current=1),p+=u.current*p*l.get(),i.set(i.get()+p)
}
),x.useEffect(()=>{
const d=()=>{
window.innerWidth<=1024?r(!0):r(!1)
}
;
return window.addEventListener("resize",d),d(),()=>{
window.removeEventListener("resize",d)
}

}
,[]),E.jsx("div",{
className:" overflow-hidden whitespace-nowrap flex flex-nowrap m-0",children:E.jsx(h3.div,{
className:"font-semibold text-9xl flex whitespace-nowrap flex-nowrap",style:{
x:c
}
,children:n?E.jsxs(E.Fragment,{
children:[E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
)]
}
):E.jsxs(E.Fragment,{
children:[E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
),E.jsx("p",{
className:"block mr-12 text-black",children:e
}
)]
}
)
}
)
}
)
}
function cS(){
const{
language:e
}
=Zo();
return E.jsx(E.Fragment,{
children:E.jsx("div",{
className:"bg-[--lightblue] h-[4.8vh] -rotate-3 flex justify-center items-center scale-110 relative z-[1] w-full min-[1921px]:h-[3.3vh]",children:E.jsx(lS,{
baseVelocity:-2,children:E.jsxs("span",{
children:[E.jsx("span",{
className:"text-[--orange]",children:"<"
}
),e==="JP"?T0.content.jp:T0.content.en,E.jsx("span",{
className:"text-[--orange]",children:"/>"
}
)]
}
)
}
)
}
)
}
)
}
function Fp(e){
return e!==null&&typeof e=="object"&&"constructor"in e&&e.constructor===Object
}
function zf(e,t){
e===void 0&&(e={

}
),t===void 0&&(t={

}
),Object.keys(t).forEach(n=>{
typeof e[n]>"u"?e[n]=t[n]:Fp(t[n])&&Fp(e[n])&&Object.keys(t[n]).length>0&&zf(e[n],t[n])
}
)
}
const y3={
body:{

}
,addEventListener(){

}
,removeEventListener(){

}
,activeElement:{
blur(){

}
,nodeName:""
}
,querySelector(){
return null
}
,querySelectorAll(){
return[]
}
,getElementById(){
return null
}
,createEvent(){
return{
initEvent(){

}

}

}
,createElement(){
return{
children:[],childNodes:[],style:{

}
,setAttribute(){

}
,getElementsByTagName(){
return[]
}

}

}
,createElementNS(){
return{

}

}
,importNode(){
return null
}
,location:{
hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""
}

}
;
function Dt(){
const e=typeof document<"u"?document:{

}
;
return zf(e,y3),e
}
const uS={
document:y3,navigator:{
userAgent:""
}
,location:{
hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""
}
,history:{
replaceState(){

}
,pushState(){

}
,go(){

}
,back(){

}

}
,CustomEvent:function(){
return this
}
,addEventListener(){

}
,removeEventListener(){

}
,getComputedStyle(){
return{
getPropertyValue(){
return""
}

}

}
,Image(){

}
,Date(){

}
,screen:{

}
,setTimeout(){

}
,clearTimeout(){

}
,matchMedia(){
return{

}

}
,requestAnimationFrame(e){
return typeof setTimeout>"u"?(e(),null):setTimeout(e,0)
}
,cancelAnimationFrame(e){
typeof setTimeout>"u"||clearTimeout(e)
}

}
;
function nt(){
const e=typeof window<"u"?window:{

}
;
return zf(e,uS),e
}
function dS(e){
const t=e;
Object.keys(t).forEach(n=>{
try{
t[n]=null
}
catch{

}
try{
delete t[n]
}
catch{

}

}
)
}
function nd(e,t){
return t===void 0&&(t=0),setTimeout(e,t)
}
function Wa(){
return Date.now()
}
function fS(e){
const t=nt();
let n;
return t.getComputedStyle&&(n=t.getComputedStyle(e,null)),!n&&e.currentStyle&&(n=e.currentStyle),n||(n=e.style),n
}
function pS(e,t){
t===void 0&&(t="x");
const n=nt();
let r,i,o;
const s=fS(e);
return n.WebKitCSSMatrix?(i=s.transform||s.webkitTransform,i.split(",").length>6&&(i=i.split(", ").map(a=>a.replace(",",".")).join(", ")),o=new n.WebKitCSSMatrix(i==="none"?"":i)):(o=s.MozTransform||s.OTransform||s.MsTransform||s.msTransform||s.transform||s.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),r=o.toString().split(",")),t==="x"&&(n.WebKitCSSMatrix?i=o.m41:r.length===16?i=parseFloat(r[12]):i=parseFloat(r[4])),t==="y"&&(n.WebKitCSSMatrix?i=o.m42:r.length===16?i=parseFloat(r[13]):i=parseFloat(r[5])),i||0
}
function Ns(e){
return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"
}
function hS(e){
return typeof window<"u"&&typeof window.HTMLElement<"u"?e instanceof HTMLElement:e&&(e.nodeType===1||e.nodeType===11)
}
function Ye(){
const e=Object(arguments.length<=0?void 0:arguments[0]),t=["__proto__","constructor","prototype"];
for(let n=1;
n<arguments.length;
n+=1){
const r=n<0||arguments.length<=n?void 0:arguments[n];
if(r!=null&&!hS(r)){
const i=Object.keys(Object(r)).filter(o=>t.indexOf(o)<0);
for(let o=0,s=i.length;
o<s;
o+=1){
const a=i[o],l=Object.getOwnPropertyDescriptor(r,a);
l!==void 0&&l.enumerable&&(Ns(e[a])&&Ns(r[a])?r[a].__swiper__?e[a]=r[a]:Ye(e[a],r[a]):!Ns(e[a])&&Ns(r[a])?(e[a]={

}
,r[a].__swiper__?e[a]=r[a]:Ye(e[a],r[a])):e[a]=r[a])
}

}

}
return e
}
function js(e,t,n){
e.style.setProperty(t,n)
}
function w3(e){
let{
swiper:t,targetPosition:n,side:r
}
=e;
const i=nt(),o=-t.translate;
let s=null,a;
const l=t.params.speed;
t.wrapperEl.style.scrollSnapType="none",i.cancelAnimationFrame(t.cssModeFrameID);
const c=n>o?"next":"prev",u=(h,p)=>c==="next"&&h>=p||c==="prev"&&h<=p,d=()=>{
a=new Date().getTime(),s===null&&(s=a);
const h=Math.max(Math.min((a-s)/l,1),0),p=.5-Math.cos(h*Math.PI)/2;
let v=o+p*(n-o);
if(u(v,n)&&(v=n),t.wrapperEl.scrollTo({
[r]:v
}
),u(v,n)){
t.wrapperEl.style.overflow="hidden",t.wrapperEl.style.scrollSnapType="",setTimeout(()=>{
t.wrapperEl.style.overflow="",t.wrapperEl.scrollTo({
[r]:v
}
)
}
),i.cancelAnimationFrame(t.cssModeFrameID);
return
}
t.cssModeFrameID=i.requestAnimationFrame(d)
}
;
d()
}
function If(e){
return e.querySelector(".swiper-slide-transform")||e.shadowRoot&&e.shadowRoot.querySelector(".swiper-slide-transform")||e
}
function _t(e,t){
return t===void 0&&(t=""),[...e.children].filter(n=>n.matches(t))
}
function Nf(e,t){
t===void 0&&(t=[]);
const n=document.createElement(e);
return n.classList.add(...Array.isArray(t)?t:[t]),n
}
function mS(e,t){
const n=[];
for(;
e.previousElementSibling;
){
const r=e.previousElementSibling;
t?r.matches(t)&&n.push(r):n.push(r),e=r
}
return n
}
function gS(e,t){
const n=[];
for(;
e.nextElementSibling;
){
const r=e.nextElementSibling;
t?r.matches(t)&&n.push(r):n.push(r),e=r
}
return n
}
function Pn(e,t){
return nt().getComputedStyle(e,null).getPropertyValue(t)
}
function Ga(e){
let t=e,n;
if(t){
for(n=0;
(t=t.previousSibling)!==null;
)t.nodeType===1&&(n+=1);
return n
}

}
function x3(e,t){
const n=[];
let r=e.parentElement;
for(;
r;
)t?r.matches(t)&&n.push(r):n.push(r),r=r.parentElement;
return n
}
function vS(e,t){
function n(r){
r.target===e&&(t.call(e,r),e.removeEventListener("transitionend",n))
}
t&&e.addEventListener("transitionend",n)
}
function rd(e,t,n){
const r=nt();
return n?e[t==="width"?"offsetWidth":"offsetHeight"]+parseFloat(r.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-right":"margin-top"))+parseFloat(r.getComputedStyle(e,null).getPropertyValue(t==="width"?"margin-left":"margin-bottom")):e.offsetWidth
}
let Ac;
function yS(){
const e=nt(),t=Dt();
return{
smoothScroll:t.documentElement&&t.documentElement.style&&"scrollBehavior"in t.documentElement.style,touch:!!("ontouchstart"in e||e.DocumentTouch&&t instanceof e.DocumentTouch)
}

}
function S3(){
return Ac||(Ac=yS()),Ac
}
let Mc;
function wS(e){
let{
userAgent:t
}
=e===void 0?{

}
:e;
const n=S3(),r=nt(),i=r.navigator.platform,o=t||r.navigator.userAgent,s={
ios:!1,android:!1
}
,a=r.screen.width,l=r.screen.height,c=o.match(/(Android);
?[\s\/]+([\d.]+)?/);
let u=o.match(/(iPad).*OS\s([\d_]+)/);
const d=o.match(/(iPod)(.*OS\s([\d_]+))?/),h=!u&&o.match(/(iPhone\sOS|iOS)\s([\d_]+)/),p=i==="Win32";
let v=i==="MacIntel";
const y=["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"];
return!u&&v&&n.touch&&y.indexOf(`${
a
}
x${
l
}
`)>=0&&(u=o.match(/(Version)\/([\d.]+)/),u||(u=[0,1,"13_0_0"]),v=!1),c&&!p&&(s.os="android",s.android=!0),(u||h||d)&&(s.os="ios",s.ios=!0),s
}
function xS(e){
return e===void 0&&(e={

}
),Mc||(Mc=wS(e)),Mc
}
let Oc;
function SS(){
const e=nt();
let t=!1;
function n(){
const r=e.navigator.userAgent.toLowerCase();
return r.indexOf("safari")>=0&&r.indexOf("chrome")<0&&r.indexOf("android")<0
}
if(n()){
const r=String(e.navigator.userAgent);
if(r.includes("Version/")){
const[i,o]=r.split("Version/")[1].split(" ")[0].split(".").map(s=>Number(s));
t=i<16||i===16&&o<2
}

}
return{
isSafari:t||n(),needPerspectiveFix:t,isWebView:/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent)
}

}
function TS(){
return Oc||(Oc=SS()),Oc
}
function ES(e){
let{
swiper:t,on:n,emit:r
}
=e;
const i=nt();
let o=null,s=null;
const a=()=>{
!t||t.destroyed||!t.initialized||(r("beforeResize"),r("resize"))
}
,l=()=>{
!t||t.destroyed||!t.initialized||(o=new ResizeObserver(d=>{
s=i.requestAnimationFrame(()=>{
const{
width:h,height:p
}
=t;
let v=h,y=p;
d.forEach(S=>{
let{
contentBoxSize:g,contentRect:f,target:m
}
=S;
m&&m!==t.el||(v=f?f.width:(g[0]||g).inlineSize,y=f?f.height:(g[0]||g).blockSize)
}
),(v!==h||y!==p)&&a()
}
)
}
),o.observe(t.el))
}
,c=()=>{
s&&i.cancelAnimationFrame(s),o&&o.unobserve&&t.el&&(o.unobserve(t.el),o=null)
}
,u=()=>{
!t||t.destroyed||!t.initialized||r("orientationchange")
}
;
n("init",()=>{
if(t.params.resizeObserver&&typeof i.ResizeObserver<"u"){
l();
return
}
i.addEventListener("resize",a),i.addEventListener("orientationchange",u)
}
),n("destroy",()=>{
c(),i.removeEventListener("resize",a),i.removeEventListener("orientationchange",u)
}
)
}
function CS(e){
let{
swiper:t,extendParams:n,on:r,emit:i
}
=e;
const o=[],s=nt(),a=function(u,d){
d===void 0&&(d={

}
);
const h=s.MutationObserver||s.WebkitMutationObserver,p=new h(v=>{
if(t.__preventObserver__)return;
if(v.length===1){
i("observerUpdate",v[0]);
return
}
const y=function(){
i("observerUpdate",v[0])
}
;
s.requestAnimationFrame?s.requestAnimationFrame(y):s.setTimeout(y,0)
}
);
p.observe(u,{
attributes:typeof d.attributes>"u"?!0:d.attributes,childList:typeof d.childList>"u"?!0:d.childList,characterData:typeof d.characterData>"u"?!0:d.characterData
}
),o.push(p)
}
,l=()=>{
if(t.params.observer){
if(t.params.observeParents){
const u=x3(t.hostEl);
for(let d=0;
d<u.length;
d+=1)a(u[d])
}
a(t.hostEl,{
childList:t.params.observeSlideChildren
}
),a(t.wrapperEl,{
attributes:!1
}
)
}

}
,c=()=>{
o.forEach(u=>{
u.disconnect()
}
),o.splice(0,o.length)
}
;
n({
observer:!1,observeParents:!1,observeSlideChildren:!1
}
),r("init",l),r("destroy",c)
}
var bS={
on(e,t,n){
const r=this;
if(!r.eventsListeners||r.destroyed||typeof t!="function")return r;
const i=n?"unshift":"push";
return e.split(" ").forEach(o=>{
r.eventsListeners[o]||(r.eventsListeners[o]=[]),r.eventsListeners[o][i](t)
}
),r
}
,once(e,t,n){
const r=this;
if(!r.eventsListeners||r.destroyed||typeof t!="function")return r;
function i(){
r.off(e,i),i.__emitterProxy&&delete i.__emitterProxy;
for(var o=arguments.length,s=new Array(o),a=0;
a<o;
a++)s[a]=arguments[a];
t.apply(r,s)
}
return i.__emitterProxy=t,r.on(e,i,n)
}
,onAny(e,t){
const n=this;
if(!n.eventsListeners||n.destroyed||typeof e!="function")return n;
const r=t?"unshift":"push";
return n.eventsAnyListeners.indexOf(e)<0&&n.eventsAnyListeners[r](e),n
}
,offAny(e){
const t=this;
if(!t.eventsListeners||t.destroyed||!t.eventsAnyListeners)return t;
const n=t.eventsAnyListeners.indexOf(e);
return n>=0&&t.eventsAnyListeners.splice(n,1),t
}
,off(e,t){
const n=this;
return!n.eventsListeners||n.destroyed||!n.eventsListeners||e.split(" ").forEach(r=>{
typeof t>"u"?n.eventsListeners[r]=[]:n.eventsListeners[r]&&n.eventsListeners[r].forEach((i,o)=>{
(i===t||i.__emitterProxy&&i.__emitterProxy===t)&&n.eventsListeners[r].splice(o,1)
}
)
}
),n
}
,emit(){
const e=this;
if(!e.eventsListeners||e.destroyed||!e.eventsListeners)return e;
let t,n,r;
for(var i=arguments.length,o=new Array(i),s=0;
s<i;
s++)o[s]=arguments[s];
return typeof o[0]=="string"||Array.isArray(o[0])?(t=o[0],n=o.slice(1,o.length),r=e):(t=o[0].events,n=o[0].data,r=o[0].context||e),n.unshift(r),(Array.isArray(t)?t:t.split(" ")).forEach(l=>{
e.eventsAnyListeners&&e.eventsAnyListeners.length&&e.eventsAnyListeners.forEach(c=>{
c.apply(r,[l,...n])
}
),e.eventsListeners&&e.eventsListeners[l]&&e.eventsListeners[l].forEach(c=>{
c.apply(r,n)
}
)
}
),e
}

}
;
function PS(){
const e=this;
let t,n;
const r=e.el;
typeof e.params.width<"u"&&e.params.width!==null?t=e.params.width:t=r.clientWidth,typeof e.params.height<"u"&&e.params.height!==null?n=e.params.height:n=r.clientHeight,!(t===0&&e.isHorizontal()||n===0&&e.isVertical())&&(t=t-parseInt(Pn(r,"padding-left")||0,10)-parseInt(Pn(r,"padding-right")||0,10),n=n-parseInt(Pn(r,"padding-top")||0,10)-parseInt(Pn(r,"padding-bottom")||0,10),Number.isNaN(t)&&(t=0),Number.isNaN(n)&&(n=0),Object.assign(e,{
width:t,height:n,size:e.isHorizontal()?t:n
}
))
}
function kS(){
const e=this;
function t(L){
return e.isHorizontal()?L:{
width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"
}
[L]
}
function n(L,M){
return parseFloat(L.getPropertyValue(t(M))||0)
}
const r=e.params,{
wrapperEl:i,slidesEl:o,size:s,rtlTranslate:a,wrongRTL:l
}
=e,c=e.virtual&&r.virtual.enabled,u=c?e.virtual.slides.length:e.slides.length,d=_t(o,`.${
e.params.slideClass
}
, swiper-slide`),h=c?e.virtual.slides.length:d.length;
let p=[];
const v=[],y=[];
let S=r.slidesOffsetBefore;
typeof S=="function"&&(S=r.slidesOffsetBefore.call(e));
let g=r.slidesOffsetAfter;
typeof g=="function"&&(g=r.slidesOffsetAfter.call(e));
const f=e.snapGrid.length,m=e.slidesGrid.length;
let w=r.spaceBetween,T=-S,k=0,C=0;
if(typeof s>"u")return;
typeof w=="string"&&w.indexOf("%")>=0?w=parseFloat(w.replace("%",""))/100*s:typeof w=="string"&&(w=parseFloat(w)),e.virtualSize=-w,d.forEach(L=>{
a?L.style.marginLeft="":L.style.marginRight="",L.style.marginBottom="",L.style.marginTop=""
}
),r.centeredSlides&&r.cssMode&&(js(i,"--swiper-centered-offset-before",""),js(i,"--swiper-centered-offset-after",""));
const b=r.grid&&r.grid.rows>1&&e.grid;
b&&e.grid.initSlides(h);
let P;
const R=r.slidesPerView==="auto"&&r.breakpoints&&Object.keys(r.breakpoints).filter(L=>typeof r.breakpoints[L].slidesPerView<"u").length>0;
for(let L=0;
L<h;
L+=1){
P=0;
let M;
if(d[L]&&(M=d[L]),b&&e.grid.updateSlide(L,M,h,t),!(d[L]&&Pn(M,"display")==="none")){
if(r.slidesPerView==="auto"){
R&&(d[L].style[t("width")]="");
const O=getComputedStyle(M),A=M.style.transform,j=M.style.webkitTransform;
if(A&&(M.style.transform="none"),j&&(M.style.webkitTransform="none"),r.roundLengths)P=e.isHorizontal()?rd(M,"width",!0):rd(M,"height",!0);
else{
const U=n(O,"width"),B=n(O,"padding-left"),_=n(O,"padding-right"),z=n(O,"margin-left"),F=n(O,"margin-right"),$=O.getPropertyValue("box-sizing");
if($&&$==="border-box")P=U+z+F;
else{
const{
clientWidth:K,offsetWidth:Ve
}
=M;
P=U+B+_+z+F+(Ve-K)
}

}
A&&(M.style.transform=A),j&&(M.style.webkitTransform=j),r.roundLengths&&(P=Math.floor(P))
}
else P=(s-(r.slidesPerView-1)*w)/r.slidesPerView,r.roundLengths&&(P=Math.floor(P)),d[L]&&(d[L].style[t("width")]=`${
P
}
px`);
d[L]&&(d[L].swiperSlideSize=P),y.push(P),r.centeredSlides?(T=T+P/2+k/2+w,k===0&&L!==0&&(T=T-s/2-w),L===0&&(T=T-s/2-w),Math.abs(T)<1/1e3&&(T=0),r.roundLengths&&(T=Math.floor(T)),C%r.slidesPerGroup===0&&p.push(T),v.push(T)):(r.roundLengths&&(T=Math.floor(T)),(C-Math.min(e.params.slidesPerGroupSkip,C))%e.params.slidesPerGroup===0&&p.push(T),v.push(T),T=T+P+w),e.virtualSize+=P+w,k=P,C+=1
}

}
if(e.virtualSize=Math.max(e.virtualSize,s)+g,a&&l&&(r.effect==="slide"||r.effect==="coverflow")&&(i.style.width=`${
e.virtualSize+w
}
px`),r.setWrapperSize&&(i.style[t("width")]=`${
e.virtualSize+w
}
px`),b&&e.grid.updateWrapperSize(P,p,t),!r.centeredSlides){
const L=[];
for(let M=0;
M<p.length;
M+=1){
let O=p[M];
r.roundLengths&&(O=Math.floor(O)),p[M]<=e.virtualSize-s&&L.push(O)
}
p=L,Math.floor(e.virtualSize-s)-Math.floor(p[p.length-1])>1&&p.push(e.virtualSize-s)
}
if(c&&r.loop){
const L=y[0]+w;
if(r.slidesPerGroup>1){
const M=Math.ceil((e.virtual.slidesBefore+e.virtual.slidesAfter)/r.slidesPerGroup),O=L*r.slidesPerGroup;
for(let A=0;
A<M;
A+=1)p.push(p[p.length-1]+O)
}
for(let M=0;
M<e.virtual.slidesBefore+e.virtual.slidesAfter;
M+=1)r.slidesPerGroup===1&&p.push(p[p.length-1]+L),v.push(v[v.length-1]+L),e.virtualSize+=L
}
if(p.length===0&&(p=[0]),w!==0){
const L=e.isHorizontal()&&a?"marginLeft":t("marginRight");
d.filter((M,O)=>!r.cssMode||r.loop?!0:O!==d.length-1).forEach(M=>{
M.style[L]=`${
w
}
px`
}
)
}
if(r.centeredSlides&&r.centeredSlidesBounds){
let L=0;
y.forEach(O=>{
L+=O+(w||0)
}
),L-=w;
const M=L-s;
p=p.map(O=>O<=0?-S:O>M?M+g:O)
}
if(r.centerInsufficientSlides){
let L=0;
if(y.forEach(M=>{
L+=M+(w||0)
}
),L-=w,L<s){
const M=(s-L)/2;
p.forEach((O,A)=>{
p[A]=O-M
}
),v.forEach((O,A)=>{
v[A]=O+M
}
)
}

}
if(Object.assign(e,{
slides:d,snapGrid:p,slidesGrid:v,slidesSizesGrid:y
}
),r.centeredSlides&&r.cssMode&&!r.centeredSlidesBounds){
js(i,"--swiper-centered-offset-before",`${
-p[0]
}
px`),js(i,"--swiper-centered-offset-after",`${
e.size/2-y[y.length-1]/2
}
px`);
const L=-e.snapGrid[0],M=-e.slidesGrid[0];
e.snapGrid=e.snapGrid.map(O=>O+L),e.slidesGrid=e.slidesGrid.map(O=>O+M)
}
if(h!==u&&e.emit("slidesLengthChange"),p.length!==f&&(e.params.watchOverflow&&e.checkOverflow(),e.emit("snapGridLengthChange")),v.length!==m&&e.emit("slidesGridLengthChange"),r.watchSlidesProgress&&e.updateSlidesOffset(),!c&&!r.cssMode&&(r.effect==="slide"||r.effect==="fade")){
const L=`${
r.containerModifierClass
}
backface-hidden`,M=e.el.classList.contains(L);
h<=r.maxBackfaceHiddenSlides?M||e.el.classList.add(L):M&&e.el.classList.remove(L)
}

}
function LS(e){
const t=this,n=[],r=t.virtual&&t.params.virtual.enabled;
let i=0,o;
typeof e=="number"?t.setTransition(e):e===!0&&t.setTransition(t.params.speed);
const s=a=>r?t.slides[t.getSlideIndexByData(a)]:t.slides[a];
if(t.params.slidesPerView!=="auto"&&t.params.slidesPerView>1)if(t.params.centeredSlides)(t.visibleSlides||[]).forEach(a=>{
n.push(a)
}
);
else for(o=0;
o<Math.ceil(t.params.slidesPerView);
o+=1){
const a=t.activeIndex+o;
if(a>t.slides.length&&!r)break;
n.push(s(a))
}
else n.push(s(t.activeIndex));
for(o=0;
o<n.length;
o+=1)if(typeof n[o]<"u"){
const a=n[o].offsetHeight;
i=a>i?a:i
}
(i||i===0)&&(t.wrapperEl.style.height=`${
i
}
px`)
}
function AS(){
const e=this,t=e.slides,n=e.isElement?e.isHorizontal()?e.wrapperEl.offsetLeft:e.wrapperEl.offsetTop:0;
for(let r=0;
r<t.length;
r+=1)t[r].swiperSlideOffset=(e.isHorizontal()?t[r].offsetLeft:t[r].offsetTop)-n-e.cssOverflowAdjustment()
}
function MS(e){
e===void 0&&(e=this&&this.translate||0);
const t=this,n=t.params,{
slides:r,rtlTranslate:i,snapGrid:o
}
=t;
if(r.length===0)return;
typeof r[0].swiperSlideOffset>"u"&&t.updateSlidesOffset();
let s=-e;
i&&(s=e),r.forEach(l=>{
l.classList.remove(n.slideVisibleClass)
}
),t.visibleSlidesIndexes=[],t.visibleSlides=[];
let a=n.spaceBetween;
typeof a=="string"&&a.indexOf("%")>=0?a=parseFloat(a.replace("%",""))/100*t.size:typeof a=="string"&&(a=parseFloat(a));
for(let l=0;
l<r.length;
l+=1){
const c=r[l];
let u=c.swiperSlideOffset;
n.cssMode&&n.centeredSlides&&(u-=r[0].swiperSlideOffset);
const d=(s+(n.centeredSlides?t.minTranslate():0)-u)/(c.swiperSlideSize+a),h=(s-o[0]+(n.centeredSlides?t.minTranslate():0)-u)/(c.swiperSlideSize+a),p=-(s-u),v=p+t.slidesSizesGrid[l];
(p>=0&&p<t.size-1||v>1&&v<=t.size||p<=0&&v>=t.size)&&(t.visibleSlides.push(c),t.visibleSlidesIndexes.push(l),r[l].classList.add(n.slideVisibleClass)),c.progress=i?-d:d,c.originalProgress=i?-h:h
}

}
function OS(e){
const t=this;
if(typeof e>"u"){
const u=t.rtlTranslate?-1:1;
e=t&&t.translate&&t.translate*u||0
}
const n=t.params,r=t.maxTranslate()-t.minTranslate();
let{
progress:i,isBeginning:o,isEnd:s,progressLoop:a
}
=t;
const l=o,c=s;
if(r===0)i=0,o=!0,s=!0;
else{
i=(e-t.minTranslate())/r;
const u=Math.abs(e-t.minTranslate())<1,d=Math.abs(e-t.maxTranslate())<1;
o=u||i<=0,s=d||i>=1,u&&(i=0),d&&(i=1)
}
if(n.loop){
const u=t.getSlideIndexByData(0),d=t.getSlideIndexByData(t.slides.length-1),h=t.slidesGrid[u],p=t.slidesGrid[d],v=t.slidesGrid[t.slidesGrid.length-1],y=Math.abs(e);
y>=h?a=(y-h)/v:a=(y+v-p)/v,a>1&&(a-=1)
}
Object.assign(t,{
progress:i,progressLoop:a,isBeginning:o,isEnd:s
}
),(n.watchSlidesProgress||n.centeredSlides&&n.autoHeight)&&t.updateSlidesProgress(e),o&&!l&&t.emit("reachBeginning toEdge"),s&&!c&&t.emit("reachEnd toEdge"),(l&&!o||c&&!s)&&t.emit("fromEdge"),t.emit("progress",i)
}
function RS(){
const e=this,{
slides:t,params:n,slidesEl:r,activeIndex:i
}
=e,o=e.virtual&&n.virtual.enabled,s=l=>_t(r,`.${
n.slideClass
}
${
l
}
, swiper-slide${
l
}
`)[0];
t.forEach(l=>{
l.classList.remove(n.slideActiveClass,n.slideNextClass,n.slidePrevClass)
}
);
let a;
if(o)if(n.loop){
let l=i-e.virtual.slidesBefore;
l<0&&(l=e.virtual.slides.length+l),l>=e.virtual.slides.length&&(l-=e.virtual.slides.length),a=s(`[data-swiper-slide-index="${
l
}
"]`)
}
else a=s(`[data-swiper-slide-index="${
i
}
"]`);
else a=t[i];
if(a){
a.classList.add(n.slideActiveClass);
let l=gS(a,`.${
n.slideClass
}
, swiper-slide`)[0];
n.loop&&!l&&(l=t[0]),l&&l.classList.add(n.slideNextClass);
let c=mS(a,`.${
n.slideClass
}
, swiper-slide`)[0];
n.loop&&!c===0&&(c=t[t.length-1]),c&&c.classList.add(n.slidePrevClass)
}
e.emitSlidesClasses()
}
const la=(e,t)=>{
if(!e||e.destroyed||!e.params)return;
const n=()=>e.isElement?"swiper-slide":`.${
e.params.slideClass
}
`,r=t.closest(n());
if(r){
let i=r.querySelector(`.${
e.params.lazyPreloaderClass
}
`);
!i&&e.isElement&&(r.shadowRoot?i=r.shadowRoot.querySelector(`.${
e.params.lazyPreloaderClass
}
`):requestAnimationFrame(()=>{
r.shadowRoot&&(i=r.shadowRoot.querySelector(`.${
e.params.lazyPreloaderClass
}
`),i&&i.remove())
}
)),i&&i.remove()
}

}
,Rc=(e,t)=>{
if(!e.slides[t])return;
const n=e.slides[t].querySelector('[loading="lazy"]');
n&&n.removeAttribute("loading")
}
,id=e=>{
if(!e||e.destroyed||!e.params)return;
let t=e.params.lazyPreloadPrevNext;
const n=e.slides.length;
if(!n||!t||t<0)return;
t=Math.min(t,n);
const r=e.params.slidesPerView==="auto"?e.slidesPerViewDynamic():Math.ceil(e.params.slidesPerView),i=e.activeIndex;
if(e.params.grid&&e.params.grid.rows>1){
const s=i,a=[s-t];
a.push(...Array.from({
length:t
}
).map((l,c)=>s+r+c)),e.slides.forEach((l,c)=>{
a.includes(l.column)&&Rc(e,c)
}
);
return
}
const o=i+r-1;
if(e.params.rewind||e.params.loop)for(let s=i-t;
s<=o+t;
s+=1){
const a=(s%n+n)%n;
(a<i||a>o)&&Rc(e,a)
}
else for(let s=Math.max(i-t,0);
s<=Math.min(o+t,n-1);
s+=1)s!==i&&(s>o||s<i)&&Rc(e,s)
}
;
function _S(e){
const{
slidesGrid:t,params:n
}
=e,r=e.rtlTranslate?e.translate:-e.translate;
let i;
for(let o=0;
o<t.length;
o+=1)typeof t[o+1]<"u"?r>=t[o]&&r<t[o+1]-(t[o+1]-t[o])/2?i=o:r>=t[o]&&r<t[o+1]&&(i=o+1):r>=t[o]&&(i=o);
return n.normalizeSlideIndex&&(i<0||typeof i>"u")&&(i=0),i
}
function zS(e){
const t=this,n=t.rtlTranslate?t.translate:-t.translate,{
snapGrid:r,params:i,activeIndex:o,realIndex:s,snapIndex:a
}
=t;
let l=e,c;
const u=h=>{
let p=h-t.virtual.slidesBefore;
return p<0&&(p=t.virtual.slides.length+p),p>=t.virtual.slides.length&&(p-=t.virtual.slides.length),p
}
;
if(typeof l>"u"&&(l=_S(t)),r.indexOf(n)>=0)c=r.indexOf(n);
else{
const h=Math.min(i.slidesPerGroupSkip,l);
c=h+Math.floor((l-h)/i.slidesPerGroup)
}
if(c>=r.length&&(c=r.length-1),l===o){
c!==a&&(t.snapIndex=c,t.emit("snapIndexChange")),t.params.loop&&t.virtual&&t.params.virtual.enabled&&(t.realIndex=u(l));
return
}
let d;
t.virtual&&i.virtual.enabled&&i.loop?d=u(l):t.slides[l]?d=parseInt(t.slides[l].getAttribute("data-swiper-slide-index")||l,10):d=l,Object.assign(t,{
previousSnapIndex:a,snapIndex:c,previousRealIndex:s,realIndex:d,previousIndex:o,activeIndex:l
}
),t.initialized&&id(t),t.emit("activeIndexChange"),t.emit("snapIndexChange"),(t.initialized||t.params.runCallbacksOnInit)&&(s!==d&&t.emit("realIndexChange"),t.emit("slideChange"))
}
function IS(e,t){
const n=this,r=n.params;
let i=e.closest(`.${
r.slideClass
}
, swiper-slide`);
!i&&n.isElement&&t&&t.length>1&&t.includes(e)&&[...t.slice(t.indexOf(e)+1,t.length)].forEach(a=>{
!i&&a.matches&&a.matches(`.${
r.slideClass
}
, swiper-slide`)&&(i=a)
}
);
let o=!1,s;
if(i){
for(let a=0;
a<n.slides.length;
a+=1)if(n.slides[a]===i){
o=!0,s=a;
break
}

}
if(i&&o)n.clickedSlide=i,n.virtual&&n.params.virtual.enabled?n.clickedIndex=parseInt(i.getAttribute("data-swiper-slide-index"),10):n.clickedIndex=s;
else{
n.clickedSlide=void 0,n.clickedIndex=void 0;
return
}
r.slideToClickedSlide&&n.clickedIndex!==void 0&&n.clickedIndex!==n.activeIndex&&n.slideToClickedSlide()
}
var NS={
updateSize:PS,updateSlides:kS,updateAutoHeight:LS,updateSlidesOffset:AS,updateSlidesProgress:MS,updateProgress:OS,updateSlidesClasses:RS,updateActiveIndex:zS,updateClickedSlide:IS
}
;
function jS(e){
e===void 0&&(e=this.isHorizontal()?"x":"y");
const t=this,{
params:n,rtlTranslate:r,translate:i,wrapperEl:o
}
=t;
if(n.virtualTranslate)return r?-i:i;
if(n.cssMode)return i;
let s=pS(o,e);
return s+=t.cssOverflowAdjustment(),r&&(s=-s),s||0
}
function DS(e,t){
const n=this,{
rtlTranslate:r,params:i,wrapperEl:o,progress:s
}
=n;
let a=0,l=0;
const c=0;
n.isHorizontal()?a=r?-e:e:l=e,i.roundLengths&&(a=Math.floor(a),l=Math.floor(l)),n.previousTranslate=n.translate,n.translate=n.isHorizontal()?a:l,i.cssMode?o[n.isHorizontal()?"scrollLeft":"scrollTop"]=n.isHorizontal()?-a:-l:i.virtualTranslate||(n.isHorizontal()?a-=n.cssOverflowAdjustment():l-=n.cssOverflowAdjustment(),o.style.transform=`translate3d(${
a
}
px, ${
l
}
px, ${
c
}
px)`);
let u;
const d=n.maxTranslate()-n.minTranslate();
d===0?u=0:u=(e-n.minTranslate())/d,u!==s&&n.updateProgress(e),n.emit("setTranslate",n.translate,t)
}
function VS(){
return-this.snapGrid[0]
}
function FS(){
return-this.snapGrid[this.snapGrid.length-1]
}
function BS(e,t,n,r,i){
e===void 0&&(e=0),t===void 0&&(t=this.params.speed),n===void 0&&(n=!0),r===void 0&&(r=!0);
const o=this,{
params:s,wrapperEl:a
}
=o;
if(o.animating&&s.preventInteractionOnTransition)return!1;
const l=o.minTranslate(),c=o.maxTranslate();
let u;
if(r&&e>l?u=l:r&&e<c?u=c:u=e,o.updateProgress(u),s.cssMode){
const d=o.isHorizontal();
if(t===0)a[d?"scrollLeft":"scrollTop"]=-u;
else{
if(!o.support.smoothScroll)return w3({
swiper:o,targetPosition:-u,side:d?"left":"top"
}
),!0;
a.scrollTo({
[d?"left":"top"]:-u,behavior:"smooth"
}
)
}
return!0
}
return t===0?(o.setTransition(0),o.setTranslate(u),n&&(o.emit("beforeTransitionStart",t,i),o.emit("transitionEnd"))):(o.setTransition(t),o.setTranslate(u),n&&(o.emit("beforeTransitionStart",t,i),o.emit("transitionStart")),o.animating||(o.animating=!0,o.onTranslateToWrapperTransitionEnd||(o.onTranslateToWrapperTransitionEnd=function(h){
!o||o.destroyed||h.target===this&&(o.wrapperEl.removeEventListener("transitionend",o.onTranslateToWrapperTransitionEnd),o.onTranslateToWrapperTransitionEnd=null,delete o.onTranslateToWrapperTransitionEnd,n&&o.emit("transitionEnd"))
}
),o.wrapperEl.addEventListener("transitionend",o.onTranslateToWrapperTransitionEnd))),!0
}
var $S={
getTranslate:jS,setTranslate:DS,minTranslate:VS,maxTranslate:FS,translateTo:BS
}
;
function HS(e,t){
const n=this;
n.params.cssMode||(n.wrapperEl.style.transitionDuration=`${
e
}
ms`,n.wrapperEl.style.transitionDelay=e===0?"0ms":""),n.emit("setTransition",e,t)
}
function T3(e){
let{
swiper:t,runCallbacks:n,direction:r,step:i
}
=e;
const{
activeIndex:o,previousIndex:s
}
=t;
let a=r;
if(a||(o>s?a="next":o<s?a="prev":a="reset"),t.emit(`transition${
i
}
`),n&&o!==s){
if(a==="reset"){
t.emit(`slideResetTransition${
i
}
`);
return
}
t.emit(`slideChangeTransition${
i
}
`),a==="next"?t.emit(`slideNextTransition${
i
}
`):t.emit(`slidePrevTransition${
i
}
`)
}

}
function US(e,t){
e===void 0&&(e=!0);
const n=this,{
params:r
}
=n;
r.cssMode||(r.autoHeight&&n.updateAutoHeight(),T3({
swiper:n,runCallbacks:e,direction:t,step:"Start"
}
))
}
function WS(e,t){
e===void 0&&(e=!0);
const n=this,{
params:r
}
=n;
n.animating=!1,!r.cssMode&&(n.setTransition(0),T3({
swiper:n,runCallbacks:e,direction:t,step:"End"
}
))
}
var GS={
setTransition:HS,transitionStart:US,transitionEnd:WS
}
;
function KS(e,t,n,r,i){
e===void 0&&(e=0),t===void 0&&(t=this.params.speed),n===void 0&&(n=!0),typeof e=="string"&&(e=parseInt(e,10));
const o=this;
let s=e;
s<0&&(s=0);
const{
params:a,snapGrid:l,slidesGrid:c,previousIndex:u,activeIndex:d,rtlTranslate:h,wrapperEl:p,enabled:v
}
=o;
if(o.animating&&a.preventInteractionOnTransition||!v&&!r&&!i)return!1;
const y=Math.min(o.params.slidesPerGroupSkip,s);
let S=y+Math.floor((s-y)/o.params.slidesPerGroup);
S>=l.length&&(S=l.length-1);
const g=-l[S];
if(a.normalizeSlideIndex)for(let m=0;
m<c.length;
m+=1){
const w=-Math.floor(g*100),T=Math.floor(c[m]*100),k=Math.floor(c[m+1]*100);
typeof c[m+1]<"u"?w>=T&&w<k-(k-T)/2?s=m:w>=T&&w<k&&(s=m+1):w>=T&&(s=m)
}
if(o.initialized&&s!==d&&(!o.allowSlideNext&&(h?g>o.translate&&g>o.minTranslate():g<o.translate&&g<o.minTranslate())||!o.allowSlidePrev&&g>o.translate&&g>o.maxTranslate()&&(d||0)!==s))return!1;
s!==(u||0)&&n&&o.emit("beforeSlideChangeStart"),o.updateProgress(g);
let f;
if(s>d?f="next":s<d?f="prev":f="reset",h&&-g===o.translate||!h&&g===o.translate)return o.updateActiveIndex(s),a.autoHeight&&o.updateAutoHeight(),o.updateSlidesClasses(),a.effect!=="slide"&&o.setTranslate(g),f!=="reset"&&(o.transitionStart(n,f),o.transitionEnd(n,f)),!1;
if(a.cssMode){
const m=o.isHorizontal(),w=h?g:-g;
if(t===0){
const T=o.virtual&&o.params.virtual.enabled;
T&&(o.wrapperEl.style.scrollSnapType="none",o._immediateVirtual=!0),T&&!o._cssModeVirtualInitialSet&&o.params.initialSlide>0?(o._cssModeVirtualInitialSet=!0,requestAnimationFrame(()=>{
p[m?"scrollLeft":"scrollTop"]=w
}
)):p[m?"scrollLeft":"scrollTop"]=w,T&&requestAnimationFrame(()=>{
o.wrapperEl.style.scrollSnapType="",o._immediateVirtual=!1
}
)
}
else{
if(!o.support.smoothScroll)return w3({
swiper:o,targetPosition:w,side:m?"left":"top"
}
),!0;
p.scrollTo({
[m?"left":"top"]:w,behavior:"smooth"
}
)
}
return!0
}
return o.setTransition(t),o.setTranslate(g),o.updateActiveIndex(s),o.updateSlidesClasses(),o.emit("beforeTransitionStart",t,r),o.transitionStart(n,f),t===0?o.transitionEnd(n,f):o.animating||(o.animating=!0,o.onSlideToWrapperTransitionEnd||(o.onSlideToWrapperTransitionEnd=function(w){
!o||o.destroyed||w.target===this&&(o.wrapperEl.removeEventListener("transitionend",o.onSlideToWrapperTransitionEnd),o.onSlideToWrapperTransitionEnd=null,delete o.onSlideToWrapperTransitionEnd,o.transitionEnd(n,f))
}
),o.wrapperEl.addEventListener("transitionend",o.onSlideToWrapperTransitionEnd)),!0
}
function YS(e,t,n,r){
e===void 0&&(e=0),t===void 0&&(t=this.params.speed),n===void 0&&(n=!0),typeof e=="string"&&(e=parseInt(e,10));
const i=this;
let o=e;
return i.params.loop&&(i.virtual&&i.params.virtual.enabled?o=o+i.virtual.slidesBefore:o=i.getSlideIndexByData(o)),i.slideTo(o,t,n,r)
}
function XS(e,t,n){
e===void 0&&(e=this.params.speed),t===void 0&&(t=!0);
const r=this,{
enabled:i,params:o,animating:s
}
=r;
if(!i)return r;
let a=o.slidesPerGroup;
o.slidesPerView==="auto"&&o.slidesPerGroup===1&&o.slidesPerGroupAuto&&(a=Math.max(r.slidesPerViewDynamic("current",!0),1));
const l=r.activeIndex<o.slidesPerGroupSkip?1:a,c=r.virtual&&o.virtual.enabled;
if(o.loop){
if(s&&!c&&o.loopPreventsSliding)return!1;
if(r.loopFix({
direction:"next"
}
),r._clientLeft=r.wrapperEl.clientLeft,r.activeIndex===r.slides.length-1&&o.cssMode)return requestAnimationFrame(()=>{
r.slideTo(r.activeIndex+l,e,t,n)
}
),!0
}
return o.rewind&&r.isEnd?r.slideTo(0,e,t,n):r.slideTo(r.activeIndex+l,e,t,n)
}
function qS(e,t,n){
e===void 0&&(e=this.params.speed),t===void 0&&(t=!0);
const r=this,{
params:i,snapGrid:o,slidesGrid:s,rtlTranslate:a,enabled:l,animating:c
}
=r;
if(!l)return r;
const u=r.virtual&&i.virtual.enabled;
if(i.loop){
if(c&&!u&&i.loopPreventsSliding)return!1;
r.loopFix({
direction:"prev"
}
),r._clientLeft=r.wrapperEl.clientLeft
}
const d=a?r.translate:-r.translate;
function h(g){
return g<0?-Math.floor(Math.abs(g)):Math.floor(g)
}
const p=h(d),v=o.map(g=>h(g));
let y=o[v.indexOf(p)-1];
if(typeof y>"u"&&i.cssMode){
let g;
o.forEach((f,m)=>{
p>=f&&(g=m)
}
),typeof g<"u"&&(y=o[g>0?g-1:g])
}
let S=0;
if(typeof y<"u"&&(S=s.indexOf(y),S<0&&(S=r.activeIndex-1),i.slidesPerView==="auto"&&i.slidesPerGroup===1&&i.slidesPerGroupAuto&&(S=S-r.slidesPerViewDynamic("previous",!0)+1,S=Math.max(S,0))),i.rewind&&r.isBeginning){
const g=r.params.virtual&&r.params.virtual.enabled&&r.virtual?r.virtual.slides.length-1:r.slides.length-1;
return r.slideTo(g,e,t,n)
}
else if(i.loop&&r.activeIndex===0&&i.cssMode)return requestAnimationFrame(()=>{
r.slideTo(S,e,t,n)
}
),!0;
return r.slideTo(S,e,t,n)
}
function QS(e,t,n){
e===void 0&&(e=this.params.speed),t===void 0&&(t=!0);
const r=this;
return r.slideTo(r.activeIndex,e,t,n)
}
function JS(e,t,n,r){
e===void 0&&(e=this.params.speed),t===void 0&&(t=!0),r===void 0&&(r=.5);
const i=this;
let o=i.activeIndex;
const s=Math.min(i.params.slidesPerGroupSkip,o),a=s+Math.floor((o-s)/i.params.slidesPerGroup),l=i.rtlTranslate?i.translate:-i.translate;
if(l>=i.snapGrid[a]){
const c=i.snapGrid[a],u=i.snapGrid[a+1];
l-c>(u-c)*r&&(o+=i.params.slidesPerGroup)
}
else{
const c=i.snapGrid[a-1],u=i.snapGrid[a];
l-c<=(u-c)*r&&(o-=i.params.slidesPerGroup)
}
return o=Math.max(o,0),o=Math.min(o,i.slidesGrid.length-1),i.slideTo(o,e,t,n)
}
function ZS(){
const e=this,{
params:t,slidesEl:n
}
=e,r=t.slidesPerView==="auto"?e.slidesPerViewDynamic():t.slidesPerView;
let i=e.clickedIndex,o;
const s=e.isElement?"swiper-slide":`.${
t.slideClass
}
`;
if(t.loop){
if(e.animating)return;
o=parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"),10),t.centeredSlides?i<e.loopedSlides-r/2||i>e.slides.length-e.loopedSlides+r/2?(e.loopFix(),i=e.getSlideIndex(_t(n,`${
s
}
[data-swiper-slide-index="${
o
}
"]`)[0]),nd(()=>{
e.slideTo(i)
}
)):e.slideTo(i):i>e.slides.length-r?(e.loopFix(),i=e.getSlideIndex(_t(n,`${
s
}
[data-swiper-slide-index="${
o
}
"]`)[0]),nd(()=>{
e.slideTo(i)
}
)):e.slideTo(i)
}
else e.slideTo(i)
}
var eT={
slideTo:KS,slideToLoop:YS,slideNext:XS,slidePrev:qS,slideReset:QS,slideToClosest:JS,slideToClickedSlide:ZS
}
;
function tT(e){
const t=this,{
params:n,slidesEl:r
}
=t;
if(!n.loop||t.virtual&&t.params.virtual.enabled)return;
_t(r,`.${
n.slideClass
}
, swiper-slide`).forEach((o,s)=>{
o.setAttribute("data-swiper-slide-index",s)
}
),t.loopFix({
slideRealIndex:e,direction:n.centeredSlides?void 0:"next"
}
)
}
function nT(e){
let{
slideRealIndex:t,slideTo:n=!0,direction:r,setTranslate:i,activeSlideIndex:o,byController:s,byMousewheel:a
}
=e===void 0?{

}
:e;
const l=this;
if(!l.params.loop)return;
l.emit("beforeLoopFix");
const{
slides:c,allowSlidePrev:u,allowSlideNext:d,slidesEl:h,params:p
}
=l;
if(l.allowSlidePrev=!0,l.allowSlideNext=!0,l.virtual&&p.virtual.enabled){
n&&(!p.centeredSlides&&l.snapIndex===0?l.slideTo(l.virtual.slides.length,0,!1,!0):p.centeredSlides&&l.snapIndex<p.slidesPerView?l.slideTo(l.virtual.slides.length+l.snapIndex,0,!1,!0):l.snapIndex===l.snapGrid.length-1&&l.slideTo(l.virtual.slidesBefore,0,!1,!0)),l.allowSlidePrev=u,l.allowSlideNext=d,l.emit("loopFix");
return
}
const v=p.slidesPerView==="auto"?l.slidesPerViewDynamic():Math.ceil(parseFloat(p.slidesPerView,10));
let y=p.loopedSlides||v;
y%p.slidesPerGroup!==0&&(y+=p.slidesPerGroup-y%p.slidesPerGroup),l.loopedSlides=y;
const S=[],g=[];
let f=l.activeIndex;
typeof o>"u"?o=l.getSlideIndex(l.slides.filter(C=>C.classList.contains(p.slideActiveClass))[0]):f=o;
const m=r==="next"||!r,w=r==="prev"||!r;
let T=0,k=0;
if(o<y){
T=Math.max(y-o,p.slidesPerGroup);
for(let C=0;
C<y-o;
C+=1){
const b=C-Math.floor(C/c.length)*c.length;
S.push(c.length-b-1)
}

}
else if(o>l.slides.length-y*2){
k=Math.max(o-(l.slides.length-y*2),p.slidesPerGroup);
for(let C=0;
C<k;
C+=1){
const b=C-Math.floor(C/c.length)*c.length;
g.push(b)
}

}
if(w&&S.forEach(C=>{
l.slides[C].swiperLoopMoveDOM=!0,h.prepend(l.slides[C]),l.slides[C].swiperLoopMoveDOM=!1
}
),m&&g.forEach(C=>{
l.slides[C].swiperLoopMoveDOM=!0,h.append(l.slides[C]),l.slides[C].swiperLoopMoveDOM=!1
}
),l.recalcSlides(),p.slidesPerView==="auto"&&l.updateSlides(),p.watchSlidesProgress&&l.updateSlidesOffset(),n){
if(S.length>0&&w)if(typeof t>"u"){
const C=l.slidesGrid[f],P=l.slidesGrid[f+T]-C;
a?l.setTranslate(l.translate-P):(l.slideTo(f+T,0,!1,!0),i&&(l.touches[l.isHorizontal()?"startX":"startY"]+=P,l.touchEventsData.currentTranslate=l.translate))
}
else i&&(l.slideToLoop(t,0,!1,!0),l.touchEventsData.currentTranslate=l.translate);
else if(g.length>0&&m)if(typeof t>"u"){
const C=l.slidesGrid[f],P=l.slidesGrid[f-k]-C;
a?l.setTranslate(l.translate-P):(l.slideTo(f-k,0,!1,!0),i&&(l.touches[l.isHorizontal()?"startX":"startY"]+=P,l.touchEventsData.currentTranslate=l.translate))
}
else l.slideToLoop(t,0,!1,!0)
}
if(l.allowSlidePrev=u,l.allowSlideNext=d,l.controller&&l.controller.control&&!s){
const C={
slideRealIndex:t,direction:r,setTranslate:i,activeSlideIndex:o,byController:!0
}
;
Array.isArray(l.controller.control)?l.controller.control.forEach(b=>{
!b.destroyed&&b.params.loop&&b.loopFix({
...C,slideTo:b.params.slidesPerView===p.slidesPerView?n:!1
}
)
}
):l.controller.control instanceof l.constructor&&l.controller.control.params.loop&&l.controller.control.loopFix({
...C,slideTo:l.controller.control.params.slidesPerView===p.slidesPerView?n:!1
}
)
}
l.emit("loopFix")
}
function rT(){
const e=this,{
params:t,slidesEl:n
}
=e;
if(!t.loop||e.virtual&&e.params.virtual.enabled)return;
e.recalcSlides();
const r=[];
e.slides.forEach(i=>{
const o=typeof i.swiperSlideIndex>"u"?i.getAttribute("data-swiper-slide-index")*1:i.swiperSlideIndex;
r[o]=i
}
),e.slides.forEach(i=>{
i.removeAttribute("data-swiper-slide-index")
}
),r.forEach(i=>{
n.append(i)
}
),e.recalcSlides(),e.slideTo(e.realIndex,0)
}
var iT={
loopCreate:tT,loopFix:nT,loopDestroy:rT
}
;
function oT(e){
const t=this;
if(!t.params.simulateTouch||t.params.watchOverflow&&t.isLocked||t.params.cssMode)return;
const n=t.params.touchEventsTarget==="container"?t.el:t.wrapperEl;
t.isElement&&(t.__preventObserver__=!0),n.style.cursor="move",n.style.cursor=e?"grabbing":"grab",t.isElement&&requestAnimationFrame(()=>{
t.__preventObserver__=!1
}
)
}
function sT(){
const e=this;
e.params.watchOverflow&&e.isLocked||e.params.cssMode||(e.isElement&&(e.__preventObserver__=!0),e[e.params.touchEventsTarget==="container"?"el":"wrapperEl"].style.cursor="",e.isElement&&requestAnimationFrame(()=>{
e.__preventObserver__=!1
}
))
}
var aT={
setGrabCursor:oT,unsetGrabCursor:sT
}
;
function lT(e,t){
t===void 0&&(t=this);
function n(r){
if(!r||r===Dt()||r===nt())return null;
r.assignedSlot&&(r=r.assignedSlot);
const i=r.closest(e);
return!i&&!r.getRootNode?null:i||n(r.getRootNode().host)
}
return n(t)
}
function cT(e){
const t=this,n=Dt(),r=nt(),i=t.touchEventsData;
i.evCache.push(e);
const{
params:o,touches:s,enabled:a
}
=t;
if(!a||!o.simulateTouch&&e.pointerType==="mouse"||t.animating&&o.preventInteractionOnTransition)return;
!t.animating&&o.cssMode&&o.loop&&t.loopFix();
let l=e;
l.originalEvent&&(l=l.originalEvent);
let c=l.target;
if(o.touchEventsTarget==="wrapper"&&!t.wrapperEl.contains(c)||"which"in l&&l.which===3||"button"in l&&l.button>0||i.isTouched&&i.isMoved)return;
const u=!!o.noSwipingClass&&o.noSwipingClass!=="",d=e.composedPath?e.composedPath():e.path;
u&&l.target&&l.target.shadowRoot&&d&&(c=d[0]);
const h=o.noSwipingSelector?o.noSwipingSelector:`.${
o.noSwipingClass
}
`,p=!!(l.target&&l.target.shadowRoot);
if(o.noSwiping&&(p?lT(h,c):c.closest(h))){
t.allowClick=!0;
return
}
if(o.swipeHandler&&!c.closest(o.swipeHandler))return;
s.currentX=l.pageX,s.currentY=l.pageY;
const v=s.currentX,y=s.currentY,S=o.edgeSwipeDetection||o.iOSEdgeSwipeDetection,g=o.edgeSwipeThreshold||o.iOSEdgeSwipeThreshold;
if(S&&(v<=g||v>=r.innerWidth-g))if(S==="prevent")e.preventDefault();
else return;
Object.assign(i,{
isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0
}
),s.startX=v,s.startY=y,i.touchStartTime=Wa(),t.allowClick=!0,t.updateSize(),t.swipeDirection=void 0,o.threshold>0&&(i.allowThresholdMove=!1);
let f=!0;
c.matches(i.focusableElements)&&(f=!1,c.nodeName==="SELECT"&&(i.isTouched=!1)),n.activeElement&&n.activeElement.matches(i.focusableElements)&&n.activeElement!==c&&n.activeElement.blur();
const m=f&&t.allowTouchMove&&o.touchStartPreventDefault;
(o.touchStartForcePreventDefault||m)&&!c.isContentEditable&&l.preventDefault(),o.freeMode&&o.freeMode.enabled&&t.freeMode&&t.animating&&!o.cssMode&&t.freeMode.onTouchStart(),t.emit("touchStart",l)
}
function uT(e){
const t=Dt(),n=this,r=n.touchEventsData,{
params:i,touches:o,rtlTranslate:s,enabled:a
}
=n;
if(!a||!i.simulateTouch&&e.pointerType==="mouse")return;
let l=e;
if(l.originalEvent&&(l=l.originalEvent),!r.isTouched){
r.startMoving&&r.isScrolling&&n.emit("touchMoveOpposite",l);
return
}
const c=r.evCache.findIndex(C=>C.pointerId===l.pointerId);
c>=0&&(r.evCache[c]=l);
const u=r.evCache.length>1?r.evCache[0]:l,d=u.pageX,h=u.pageY;
if(l.preventedByNestedSwiper){
o.startX=d,o.startY=h;
return
}
if(!n.allowTouchMove){
l.target.matches(r.focusableElements)||(n.allowClick=!1),r.isTouched&&(Object.assign(o,{
startX:d,startY:h,prevX:n.touches.currentX,prevY:n.touches.currentY,currentX:d,currentY:h
}
),r.touchStartTime=Wa());
return
}
if(i.touchReleaseOnEdges&&!i.loop){
if(n.isVertical()){
if(h<o.startY&&n.translate<=n.maxTranslate()||h>o.startY&&n.translate>=n.minTranslate()){
r.isTouched=!1,r.isMoved=!1;
return
}

}
else if(d<o.startX&&n.translate<=n.maxTranslate()||d>o.startX&&n.translate>=n.minTranslate())return
}
if(t.activeElement&&l.target===t.activeElement&&l.target.matches(r.focusableElements)){
r.isMoved=!0,n.allowClick=!1;
return
}
if(r.allowTouchCallbacks&&n.emit("touchMove",l),l.targetTouches&&l.targetTouches.length>1)return;
o.currentX=d,o.currentY=h;
const p=o.currentX-o.startX,v=o.currentY-o.startY;
if(n.params.threshold&&Math.sqrt(p**2+v**2)<n.params.threshold)return;
if(typeof r.isScrolling>"u"){
let C;
n.isHorizontal()&&o.currentY===o.startY||n.isVertical()&&o.currentX===o.startX?r.isScrolling=!1:p*p+v*v>=25&&(C=Math.atan2(Math.abs(v),Math.abs(p))*180/Math.PI,r.isScrolling=n.isHorizontal()?C>i.touchAngle:90-C>i.touchAngle)
}
if(r.isScrolling&&n.emit("touchMoveOpposite",l),typeof r.startMoving>"u"&&(o.currentX!==o.startX||o.currentY!==o.startY)&&(r.startMoving=!0),r.isScrolling||n.zoom&&n.params.zoom&&n.params.zoom.enabled&&r.evCache.length>1){
r.isTouched=!1;
return
}
if(!r.startMoving)return;
n.allowClick=!1,!i.cssMode&&l.cancelable&&l.preventDefault(),i.touchMoveStopPropagation&&!i.nested&&l.stopPropagation();
let y=n.isHorizontal()?p:v,S=n.isHorizontal()?o.currentX-o.previousX:o.currentY-o.previousY;
i.oneWayMovement&&(y=Math.abs(y)*(s?1:-1),S=Math.abs(S)*(s?1:-1)),o.diff=y,y*=i.touchRatio,s&&(y=-y,S=-S);
const g=n.touchesDirection;
n.swipeDirection=y>0?"prev":"next",n.touchesDirection=S>0?"prev":"next";
const f=n.params.loop&&!i.cssMode,m=n.swipeDirection==="next"&&n.allowSlideNext||n.swipeDirection==="prev"&&n.allowSlidePrev;
if(!r.isMoved){
if(f&&m&&n.loopFix({
direction:n.swipeDirection
}
),r.startTranslate=n.getTranslate(),n.setTransition(0),n.animating){
const C=new window.CustomEvent("transitionend",{
bubbles:!0,cancelable:!0
}
);
n.wrapperEl.dispatchEvent(C)
}
r.allowMomentumBounce=!1,i.grabCursor&&(n.allowSlideNext===!0||n.allowSlidePrev===!0)&&n.setGrabCursor(!0),n.emit("sliderFirstMove",l)
}
let w;
r.isMoved&&g!==n.touchesDirection&&f&&m&&Math.abs(y)>=1&&(n.loopFix({
direction:n.swipeDirection,setTranslate:!0
}
),w=!0),n.emit("sliderMove",l),r.isMoved=!0,r.currentTranslate=y+r.startTranslate;
let T=!0,k=i.resistanceRatio;
if(i.touchReleaseOnEdges&&(k=0),y>0?(f&&m&&!w&&r.currentTranslate>(i.centeredSlides?n.minTranslate()-n.size/2:n.minTranslate())&&n.loopFix({
direction:"prev",setTranslate:!0,activeSlideIndex:0
}
),r.currentTranslate>n.minTranslate()&&(T=!1,i.resistance&&(r.currentTranslate=n.minTranslate()-1+(-n.minTranslate()+r.startTranslate+y)**k))):y<0&&(f&&m&&!w&&r.currentTranslate<(i.centeredSlides?n.maxTranslate()+n.size/2:n.maxTranslate())&&n.loopFix({
direction:"next",setTranslate:!0,activeSlideIndex:n.slides.length-(i.slidesPerView==="auto"?n.slidesPerViewDynamic():Math.ceil(parseFloat(i.slidesPerView,10)))
}
),r.currentTranslate<n.maxTranslate()&&(T=!1,i.resistance&&(r.currentTranslate=n.maxTranslate()+1-(n.maxTranslate()-r.startTranslate-y)**k))),T&&(l.preventedByNestedSwiper=!0),!n.allowSlideNext&&n.swipeDirection==="next"&&r.currentTranslate<r.startTranslate&&(r.currentTranslate=r.startTranslate),!n.allowSlidePrev&&n.swipeDirection==="prev"&&r.currentTranslate>r.startTranslate&&(r.currentTranslate=r.startTranslate),!n.allowSlidePrev&&!n.allowSlideNext&&(r.currentTranslate=r.startTranslate),i.threshold>0)if(Math.abs(y)>i.threshold||r.allowThresholdMove){
if(!r.allowThresholdMove){
r.allowThresholdMove=!0,o.startX=o.currentX,o.startY=o.currentY,r.currentTranslate=r.startTranslate,o.diff=n.isHorizontal()?o.currentX-o.startX:o.currentY-o.startY;
return
}

}
else{
r.currentTranslate=r.startTranslate;
return
}
!i.followFinger||i.cssMode||((i.freeMode&&i.freeMode.enabled&&n.freeMode||i.watchSlidesProgress)&&(n.updateActiveIndex(),n.updateSlidesClasses()),i.freeMode&&i.freeMode.enabled&&n.freeMode&&n.freeMode.onTouchMove(),n.updateProgress(r.currentTranslate),n.setTranslate(r.currentTranslate))
}
function dT(e){
const t=this,n=t.touchEventsData,r=n.evCache.findIndex(m=>m.pointerId===e.pointerId);
if(r>=0&&n.evCache.splice(r,1),["pointercancel","pointerout","pointerleave","contextmenu"].includes(e.type)&&!(["pointercancel","contextmenu"].includes(e.type)&&(t.browser.isSafari||t.browser.isWebView)))return;
const{
params:i,touches:o,rtlTranslate:s,slidesGrid:a,enabled:l
}
=t;
if(!l||!i.simulateTouch&&e.pointerType==="mouse")return;
let c=e;
if(c.originalEvent&&(c=c.originalEvent),n.allowTouchCallbacks&&t.emit("touchEnd",c),n.allowTouchCallbacks=!1,!n.isTouched){
n.isMoved&&i.grabCursor&&t.setGrabCursor(!1),n.isMoved=!1,n.startMoving=!1;
return
}
i.grabCursor&&n.isMoved&&n.isTouched&&(t.allowSlideNext===!0||t.allowSlidePrev===!0)&&t.setGrabCursor(!1);
const u=Wa(),d=u-n.touchStartTime;
if(t.allowClick){
const m=c.path||c.composedPath&&c.composedPath();
t.updateClickedSlide(m&&m[0]||c.target,m),t.emit("tap click",c),d<300&&u-n.lastClickTime<300&&t.emit("doubleTap doubleClick",c)
}
if(n.lastClickTime=Wa(),nd(()=>{
t.destroyed||(t.allowClick=!0)
}
),!n.isTouched||!n.isMoved||!t.swipeDirection||o.diff===0||n.currentTranslate===n.startTranslate){
n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;
return
}
n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;
let h;
if(i.followFinger?h=s?t.translate:-t.translate:h=-n.currentTranslate,i.cssMode)return;
if(i.freeMode&&i.freeMode.enabled){
t.freeMode.onTouchEnd({
currentPos:h
}
);
return
}
let p=0,v=t.slidesSizesGrid[0];
for(let m=0;
m<a.length;
m+=m<i.slidesPerGroupSkip?1:i.slidesPerGroup){
const w=m<i.slidesPerGroupSkip-1?1:i.slidesPerGroup;
typeof a[m+w]<"u"?h>=a[m]&&h<a[m+w]&&(p=m,v=a[m+w]-a[m]):h>=a[m]&&(p=m,v=a[a.length-1]-a[a.length-2])
}
let y=null,S=null;
i.rewind&&(t.isBeginning?S=i.virtual&&i.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1:t.isEnd&&(y=0));
const g=(h-a[p])/v,f=p<i.slidesPerGroupSkip-1?1:i.slidesPerGroup;
if(d>i.longSwipesMs){
if(!i.longSwipes){
t.slideTo(t.activeIndex);
return
}
t.swipeDirection==="next"&&(g>=i.longSwipesRatio?t.slideTo(i.rewind&&t.isEnd?y:p+f):t.slideTo(p)),t.swipeDirection==="prev"&&(g>1-i.longSwipesRatio?t.slideTo(p+f):S!==null&&g<0&&Math.abs(g)>i.longSwipesRatio?t.slideTo(S):t.slideTo(p))
}
else{
if(!i.shortSwipes){
t.slideTo(t.activeIndex);
return
}
t.navigation&&(c.target===t.navigation.nextEl||c.target===t.navigation.prevEl)?c.target===t.navigation.nextEl?t.slideTo(p+f):t.slideTo(p):(t.swipeDirection==="next"&&t.slideTo(y!==null?y:p+f),t.swipeDirection==="prev"&&t.slideTo(S!==null?S:p))
}

}
function Bp(){
const e=this,{
params:t,el:n
}
=e;
if(n&&n.offsetWidth===0)return;
t.breakpoints&&e.setBreakpoint();
const{
allowSlideNext:r,allowSlidePrev:i,snapGrid:o
}
=e,s=e.virtual&&e.params.virtual.enabled;
e.allowSlideNext=!0,e.allowSlidePrev=!0,e.updateSize(),e.updateSlides(),e.updateSlidesClasses();
const a=s&&t.loop;
(t.slidesPerView==="auto"||t.slidesPerView>1)&&e.isEnd&&!e.isBeginning&&!e.params.centeredSlides&&!a?e.slideTo(e.slides.length-1,0,!1,!0):e.params.loop&&!s?e.slideToLoop(e.realIndex,0,!1,!0):e.slideTo(e.activeIndex,0,!1,!0),e.autoplay&&e.autoplay.running&&e.autoplay.paused&&(clearTimeout(e.autoplay.resizeTimeout),e.autoplay.resizeTimeout=setTimeout(()=>{
e.autoplay&&e.autoplay.running&&e.autoplay.paused&&e.autoplay.resume()
}
,500)),e.allowSlidePrev=i,e.allowSlideNext=r,e.params.watchOverflow&&o!==e.snapGrid&&e.checkOverflow()
}
function fT(e){
const t=this;
t.enabled&&(t.allowClick||(t.params.preventClicks&&e.preventDefault(),t.params.preventClicksPropagation&&t.animating&&(e.stopPropagation(),e.stopImmediatePropagation())))
}
function pT(){
const e=this,{
wrapperEl:t,rtlTranslate:n,enabled:r
}
=e;
if(!r)return;
e.previousTranslate=e.translate,e.isHorizontal()?e.translate=-t.scrollLeft:e.translate=-t.scrollTop,e.translate===0&&(e.translate=0),e.updateActiveIndex(),e.updateSlidesClasses();
let i;
const o=e.maxTranslate()-e.minTranslate();
o===0?i=0:i=(e.translate-e.minTranslate())/o,i!==e.progress&&e.updateProgress(n?-e.translate:e.translate),e.emit("setTranslate",e.translate,!1)
}
function hT(e){
const t=this;
la(t,e.target),!(t.params.cssMode||t.params.slidesPerView!=="auto"&&!t.params.autoHeight)&&t.update()
}
let $p=!1;
function mT(){

}
const E3=(e,t)=>{
const n=Dt(),{
params:r,el:i,wrapperEl:o,device:s
}
=e,a=!!r.nested,l=t==="on"?"addEventListener":"removeEventListener",c=t;
i[l]("pointerdown",e.onTouchStart,{
passive:!1
}
),n[l]("pointermove",e.onTouchMove,{
passive:!1,capture:a
}
),n[l]("pointerup",e.onTouchEnd,{
passive:!0
}
),n[l]("pointercancel",e.onTouchEnd,{
passive:!0
}
),n[l]("pointerout",e.onTouchEnd,{
passive:!0
}
),n[l]("pointerleave",e.onTouchEnd,{
passive:!0
}
),n[l]("contextmenu",e.onTouchEnd,{
passive:!0
}
),(r.preventClicks||r.preventClicksPropagation)&&i[l]("click",e.onClick,!0),r.cssMode&&o[l]("scroll",e.onScroll),r.updateOnWindowResize?e[c](s.ios||s.android?"resize orientationchange observerUpdate":"resize observerUpdate",Bp,!0):e[c]("observerUpdate",Bp,!0),i[l]("load",e.onLoad,{
capture:!0
}
)
}
;
function gT(){
const e=this,t=Dt(),{
params:n
}
=e;
e.onTouchStart=cT.bind(e),e.onTouchMove=uT.bind(e),e.onTouchEnd=dT.bind(e),n.cssMode&&(e.onScroll=pT.bind(e)),e.onClick=fT.bind(e),e.onLoad=hT.bind(e),$p||(t.addEventListener("touchstart",mT),$p=!0),E3(e,"on")
}
function vT(){
E3(this,"off")
}
var yT={
attachEvents:gT,detachEvents:vT
}
;
const Hp=(e,t)=>e.grid&&t.grid&&t.grid.rows>1;
function wT(){
const e=this,{
realIndex:t,initialized:n,params:r,el:i
}
=e,o=r.breakpoints;
if(!o||o&&Object.keys(o).length===0)return;
const s=e.getBreakpoint(o,e.params.breakpointsBase,e.el);
if(!s||e.currentBreakpoint===s)return;
const l=(s in o?o[s]:void 0)||e.originalParams,c=Hp(e,r),u=Hp(e,l),d=r.enabled;
c&&!u?(i.classList.remove(`${
r.containerModifierClass
}
grid`,`${
r.containerModifierClass
}
grid-column`),e.emitContainerClasses()):!c&&u&&(i.classList.add(`${
r.containerModifierClass
}
grid`),(l.grid.fill&&l.grid.fill==="column"||!l.grid.fill&&r.grid.fill==="column")&&i.classList.add(`${
r.containerModifierClass
}
grid-column`),e.emitContainerClasses()),["navigation","pagination","scrollbar"].forEach(g=>{
if(typeof l[g]>"u")return;
const f=r[g]&&r[g].enabled,m=l[g]&&l[g].enabled;
f&&!m&&e[g].disable(),!f&&m&&e[g].enable()
}
);
const h=l.direction&&l.direction!==r.direction,p=r.loop&&(l.slidesPerView!==r.slidesPerView||h),v=r.loop;
h&&n&&e.changeDirection(),Ye(e.params,l);
const y=e.params.enabled,S=e.params.loop;
Object.assign(e,{
allowTouchMove:e.params.allowTouchMove,allowSlideNext:e.params.allowSlideNext,allowSlidePrev:e.params.allowSlidePrev
}
),d&&!y?e.disable():!d&&y&&e.enable(),e.currentBreakpoint=s,e.emit("_beforeBreakpoint",l),n&&(p?(e.loopDestroy(),e.loopCreate(t),e.updateSlides()):!v&&S?(e.loopCreate(t),e.updateSlides()):v&&!S&&e.loopDestroy()),e.emit("breakpoint",l)
}
function xT(e,t,n){
if(t===void 0&&(t="window"),!e||t==="container"&&!n)return;
let r=!1;
const i=nt(),o=t==="window"?i.innerHeight:n.clientHeight,s=Object.keys(e).map(a=>{
if(typeof a=="string"&&a.indexOf("@")===0){
const l=parseFloat(a.substr(1));
return{
value:o*l,point:a
}

}
return{
value:a,point:a
}

}
);
s.sort((a,l)=>parseInt(a.value,10)-parseInt(l.value,10));
for(let a=0;
a<s.length;
a+=1){
const{
point:l,value:c
}
=s[a];
t==="window"?i.matchMedia(`(min-width: ${
c
}
px)`).matches&&(r=l):c<=n.clientWidth&&(r=l)
}
return r||"max"
}
var ST={
setBreakpoint:wT,getBreakpoint:xT
}
;
function TT(e,t){
const n=[];
return e.forEach(r=>{
typeof r=="object"?Object.keys(r).forEach(i=>{
r[i]&&n.push(t+i)
}
):typeof r=="string"&&n.push(t+r)
}
),n
}
function ET(){
const e=this,{
classNames:t,params:n,rtl:r,el:i,device:o
}
=e,s=TT(["initialized",n.direction,{
"free-mode":e.params.freeMode&&n.freeMode.enabled
}
,{
autoheight:n.autoHeight
}
,{
rtl:r
}
,{
grid:n.grid&&n.grid.rows>1
}
,{
"grid-column":n.grid&&n.grid.rows>1&&n.grid.fill==="column"
}
,{
android:o.android
}
,{
ios:o.ios
}
,{
"css-mode":n.cssMode
}
,{
centered:n.cssMode&&n.centeredSlides
}
,{
"watch-progress":n.watchSlidesProgress
}
],n.containerModifierClass);
t.push(...s),i.classList.add(...t),e.emitContainerClasses()
}
function CT(){
const e=this,{
el:t,classNames:n
}
=e;
t.classList.remove(...n),e.emitContainerClasses()
}
var bT={
addClasses:ET,removeClasses:CT
}
;
function PT(){
const e=this,{
isLocked:t,params:n
}
=e,{
slidesOffsetBefore:r
}
=n;
if(r){
const i=e.slides.length-1,o=e.slidesGrid[i]+e.slidesSizesGrid[i]+r*2;
e.isLocked=e.size>o
}
else e.isLocked=e.snapGrid.length===1;
n.allowSlideNext===!0&&(e.allowSlideNext=!e.isLocked),n.allowSlidePrev===!0&&(e.allowSlidePrev=!e.isLocked),t&&t!==e.isLocked&&(e.isEnd=!1),t!==e.isLocked&&e.emit(e.isLocked?"lock":"unlock")
}
var kT={
checkOverflow:PT
}
,od={
init:!0,direction:"horizontal",oneWayMovement:!1,touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:5,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,loop:!1,loopedSlides:null,loopPreventsSliding:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideActiveClass:"swiper-slide-active",slideVisibleClass:"swiper-slide-visible",slideNextClass:"swiper-slide-next",slidePrevClass:"swiper-slide-prev",wrapperClass:"swiper-wrapper",lazyPreloaderClass:"swiper-lazy-preloader",lazyPreloadPrevNext:0,runCallbacksOnInit:!0,_emitClasses:!1
}
;
function LT(e,t){
return function(r){
r===void 0&&(r={

}
);
const i=Object.keys(r)[0],o=r[i];
if(typeof o!="object"||o===null){
Ye(t,r);
return
}
if(e[i]===!0&&(e[i]={
enabled:!0
}
),i==="navigation"&&e[i]&&e[i].enabled&&!e[i].prevEl&&!e[i].nextEl&&(e[i].auto=!0),["pagination","scrollbar"].indexOf(i)>=0&&e[i]&&e[i].enabled&&!e[i].el&&(e[i].auto=!0),!(i in e&&"enabled"in o)){
Ye(t,r);
return
}
typeof e[i]=="object"&&!("enabled"in e[i])&&(e[i].enabled=!0),e[i]||(e[i]={
enabled:!1
}
),Ye(t,r)
}

}
const _c={
eventsEmitter:bS,update:NS,translate:$S,transition:GS,slide:eT,loop:iT,grabCursor:aT,events:yT,breakpoints:ST,checkOverflow:kT,classes:bT
}
,zc={

}
;
let jf=class Gt{
constructor(){
let t,n;
for(var r=arguments.length,i=new Array(r),o=0;
o<r;
o++)i[o]=arguments[o];
i.length===1&&i[0].constructor&&Object.prototype.toString.call(i[0]).slice(8,-1)==="Object"?n=i[0]:[t,n]=i,n||(n={

}
),n=Ye({

}
,n),t&&!n.el&&(n.el=t);
const s=Dt();
if(n.el&&typeof n.el=="string"&&s.querySelectorAll(n.el).length>1){
const u=[];
return s.querySelectorAll(n.el).forEach(d=>{
const h=Ye({

}
,n,{
el:d
}
);
u.push(new Gt(h))
}
),u
}
const a=this;
a.__swiper__=!0,a.support=S3(),a.device=xS({
userAgent:n.userAgent
}
),a.browser=TS(),a.eventsListeners={

}
,a.eventsAnyListeners=[],a.modules=[...a.__modules__],n.modules&&Array.isArray(n.modules)&&a.modules.push(...n.modules);
const l={

}
;
a.modules.forEach(u=>{
u({
params:n,swiper:a,extendParams:LT(n,l),on:a.on.bind(a),once:a.once.bind(a),off:a.off.bind(a),emit:a.emit.bind(a)
}
)
}
);
const c=Ye({

}
,od,l);
return a.params=Ye({

}
,c,zc,n),a.originalParams=Ye({

}
,a.params),a.passedParams=Ye({

}
,n),a.params&&a.params.on&&Object.keys(a.params.on).forEach(u=>{
a.on(u,a.params.on[u])
}
),a.params&&a.params.onAny&&a.onAny(a.params.onAny),Object.assign(a,{
enabled:a.params.enabled,el:t,classNames:[],slides:[],slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal(){
return a.params.direction==="horizontal"
}
,isVertical(){
return a.params.direction==="vertical"
}
,activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,cssOverflowAdjustment(){
return Math.trunc(this.translate/2**23)*2**23
}
,allowSlideNext:a.params.allowSlideNext,allowSlidePrev:a.params.allowSlidePrev,touchEventsData:{
isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:a.params.focusableElements,lastClickTime:0,clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,startMoving:void 0,evCache:[]
}
,allowClick:!0,allowTouchMove:a.params.allowTouchMove,touches:{
startX:0,startY:0,currentX:0,currentY:0,diff:0
}
,imagesToLoad:[],imagesLoaded:0
}
),a.emit("_swiper"),a.params.init&&a.init(),a
}
getSlideIndex(t){
const{
slidesEl:n,params:r
}
=this,i=_t(n,`.${
r.slideClass
}
, swiper-slide`),o=Ga(i[0]);
return Ga(t)-o
}
getSlideIndexByData(t){
return this.getSlideIndex(this.slides.filter(n=>n.getAttribute("data-swiper-slide-index")*1===t)[0])
}
recalcSlides(){
const t=this,{
slidesEl:n,params:r
}
=t;
t.slides=_t(n,`.${
r.slideClass
}
, swiper-slide`)
}
enable(){
const t=this;
t.enabled||(t.enabled=!0,t.params.grabCursor&&t.setGrabCursor(),t.emit("enable"))
}
disable(){
const t=this;
t.enabled&&(t.enabled=!1,t.params.grabCursor&&t.unsetGrabCursor(),t.emit("disable"))
}
setProgress(t,n){
const r=this;
t=Math.min(Math.max(t,0),1);
const i=r.minTranslate(),s=(r.maxTranslate()-i)*t+i;
r.translateTo(s,typeof n>"u"?0:n),r.updateActiveIndex(),r.updateSlidesClasses()
}
emitContainerClasses(){
const t=this;
if(!t.params._emitClasses||!t.el)return;
const n=t.el.className.split(" ").filter(r=>r.indexOf("swiper")===0||r.indexOf(t.params.containerModifierClass)===0);
t.emit("_containerClasses",n.join(" "))
}
getSlideClasses(t){
const n=this;
return n.destroyed?"":t.className.split(" ").filter(r=>r.indexOf("swiper-slide")===0||r.indexOf(n.params.slideClass)===0).join(" ")
}
emitSlidesClasses(){
const t=this;
if(!t.params._emitClasses||!t.el)return;
const n=[];
t.slides.forEach(r=>{
const i=t.getSlideClasses(r);
n.push({
slideEl:r,classNames:i
}
),t.emit("_slideClass",r,i)
}
),t.emit("_slideClasses",n)
}
slidesPerViewDynamic(t,n){
t===void 0&&(t="current"),n===void 0&&(n=!1);
const r=this,{
params:i,slides:o,slidesGrid:s,slidesSizesGrid:a,size:l,activeIndex:c
}
=r;
let u=1;
if(typeof i.slidesPerView=="number")return i.slidesPerView;
if(i.centeredSlides){
let d=o[c]?o[c].swiperSlideSize:0,h;
for(let p=c+1;
p<o.length;
p+=1)o[p]&&!h&&(d+=o[p].swiperSlideSize,u+=1,d>l&&(h=!0));
for(let p=c-1;
p>=0;
p-=1)o[p]&&!h&&(d+=o[p].swiperSlideSize,u+=1,d>l&&(h=!0))
}
else if(t==="current")for(let d=c+1;
d<o.length;
d+=1)(n?s[d]+a[d]-s[c]<l:s[d]-s[c]<l)&&(u+=1);
else for(let d=c-1;
d>=0;
d-=1)s[c]-s[d]<l&&(u+=1);
return u
}
update(){
const t=this;
if(!t||t.destroyed)return;
const{
snapGrid:n,params:r
}
=t;
r.breakpoints&&t.setBreakpoint(),[...t.el.querySelectorAll('[loading="lazy"]')].forEach(s=>{
s.complete&&la(t,s)
}
),t.updateSize(),t.updateSlides(),t.updateProgress(),t.updateSlidesClasses();
function i(){
const s=t.rtlTranslate?t.translate*-1:t.translate,a=Math.min(Math.max(s,t.maxTranslate()),t.minTranslate());
t.setTranslate(a),t.updateActiveIndex(),t.updateSlidesClasses()
}
let o;
if(r.freeMode&&r.freeMode.enabled&&!r.cssMode)i(),r.autoHeight&&t.updateAutoHeight();
else{
if((r.slidesPerView==="auto"||r.slidesPerView>1)&&t.isEnd&&!r.centeredSlides){
const s=t.virtual&&r.virtual.enabled?t.virtual.slides:t.slides;
o=t.slideTo(s.length-1,0,!1,!0)
}
else o=t.slideTo(t.activeIndex,0,!1,!0);
o||i()
}
r.watchOverflow&&n!==t.snapGrid&&t.checkOverflow(),t.emit("update")
}
changeDirection(t,n){
n===void 0&&(n=!0);
const r=this,i=r.params.direction;
return t||(t=i==="horizontal"?"vertical":"horizontal"),t===i||t!=="horizontal"&&t!=="vertical"||(r.el.classList.remove(`${
r.params.containerModifierClass
}
${
i
}
`),r.el.classList.add(`${
r.params.containerModifierClass
}
${
t
}
`),r.emitContainerClasses(),r.params.direction=t,r.slides.forEach(o=>{
t==="vertical"?o.style.width="":o.style.height=""
}
),r.emit("changeDirection"),n&&r.update()),r
}
changeLanguageDirection(t){
const n=this;
n.rtl&&t==="rtl"||!n.rtl&&t==="ltr"||(n.rtl=t==="rtl",n.rtlTranslate=n.params.direction==="horizontal"&&n.rtl,n.rtl?(n.el.classList.add(`${
n.params.containerModifierClass
}
rtl`),n.el.dir="rtl"):(n.el.classList.remove(`${
n.params.containerModifierClass
}
rtl`),n.el.dir="ltr"),n.update())
}
mount(t){
const n=this;
if(n.mounted)return!0;
let r=t||n.params.el;
if(typeof r=="string"&&(r=document.querySelector(r)),!r)return!1;
r.swiper=n,r.parentNode&&r.parentNode.host&&r.parentNode.host.nodeName==="SWIPER-CONTAINER"&&(n.isElement=!0);
const i=()=>`.${
(n.params.wrapperClass||"").trim().split(" ").join(".")
}
`;
let s=(()=>r&&r.shadowRoot&&r.shadowRoot.querySelector?r.shadowRoot.querySelector(i()):_t(r,i())[0])();
return!s&&n.params.createElements&&(s=Nf("div",n.params.wrapperClass),r.append(s),_t(r,`.${
n.params.slideClass
}
`).forEach(a=>{
s.append(a)
}
)),Object.assign(n,{
el:r,wrapperEl:s,slidesEl:n.isElement&&!r.parentNode.host.slideSlots?r.parentNode.host:s,hostEl:n.isElement?r.parentNode.host:r,mounted:!0,rtl:r.dir.toLowerCase()==="rtl"||Pn(r,"direction")==="rtl",rtlTranslate:n.params.direction==="horizontal"&&(r.dir.toLowerCase()==="rtl"||Pn(r,"direction")==="rtl"),wrongRTL:Pn(s,"display")==="-webkit-box"
}
),!0
}
init(t){
const n=this;
if(n.initialized||n.mount(t)===!1)return n;
n.emit("beforeInit"),n.params.breakpoints&&n.setBreakpoint(),n.addClasses(),n.updateSize(),n.updateSlides(),n.params.watchOverflow&&n.checkOverflow(),n.params.grabCursor&&n.enabled&&n.setGrabCursor(),n.params.loop&&n.virtual&&n.params.virtual.enabled?n.slideTo(n.params.initialSlide+n.virtual.slidesBefore,0,n.params.runCallbacksOnInit,!1,!0):n.slideTo(n.params.initialSlide,0,n.params.runCallbacksOnInit,!1,!0),n.params.loop&&n.loopCreate(),n.attachEvents();
const i=[...n.el.querySelectorAll('[loading="lazy"]')];
return n.isElement&&i.push(...n.hostEl.querySelectorAll('[loading="lazy"]')),i.forEach(o=>{
o.complete?la(n,o):o.addEventListener("load",s=>{
la(n,s.target)
}
)
}
),id(n),n.initialized=!0,id(n),n.emit("init"),n.emit("afterInit"),n
}
destroy(t,n){
t===void 0&&(t=!0),n===void 0&&(n=!0);
const r=this,{
params:i,el:o,wrapperEl:s,slides:a
}
=r;
return typeof r.params>"u"||r.destroyed||(r.emit("beforeDestroy"),r.initialized=!1,r.detachEvents(),i.loop&&r.loopDestroy(),n&&(r.removeClasses(),o.removeAttribute("style"),s.removeAttribute("style"),a&&a.length&&a.forEach(l=>{
l.classList.remove(i.slideVisibleClass,i.slideActiveClass,i.slideNextClass,i.slidePrevClass),l.removeAttribute("style"),l.removeAttribute("data-swiper-slide-index")
}
)),r.emit("destroy"),Object.keys(r.eventsListeners).forEach(l=>{
r.off(l)
}
),t!==!1&&(r.el.swiper=null,dS(r)),r.destroyed=!0),null
}
static extendDefaults(t){
Ye(zc,t)
}
static get extendedDefaults(){
return zc
}
static get defaults(){
return od
}
static installModule(t){
Gt.prototype.__modules__||(Gt.prototype.__modules__=[]);
const n=Gt.prototype.__modules__;
typeof t=="function"&&n.indexOf(t)<0&&n.push(t)
}
static use(t){
return Array.isArray(t)?(t.forEach(n=>Gt.installModule(n)),Gt):(Gt.installModule(t),Gt)
}

}
;
Object.keys(_c).forEach(e=>{
Object.keys(_c[e]).forEach(t=>{
jf.prototype[t]=_c[e][t]
}
)
}
);
jf.use([ES,CS]);
const C3=["eventsPrefix","injectStyles","injectStylesUrls","modules","init","_direction","oneWayMovement","touchEventsTarget","initialSlide","_speed","cssMode","updateOnWindowResize","resizeObserver","nested","focusableElements","_enabled","_width","_height","preventInteractionOnTransition","userAgent","url","_edgeSwipeDetection","_edgeSwipeThreshold","_freeMode","_autoHeight","setWrapperSize","virtualTranslate","_effect","breakpoints","breakpointsBase","_spaceBetween","_slidesPerView","maxBackfaceHiddenSlides","_grid","_slidesPerGroup","_slidesPerGroupSkip","_slidesPerGroupAuto","_centeredSlides","_centeredSlidesBounds","_slidesOffsetBefore","_slidesOffsetAfter","normalizeSlideIndex","_centerInsufficientSlides","_watchOverflow","roundLengths","touchRatio","touchAngle","simulateTouch","_shortSwipes","_longSwipes","longSwipesRatio","longSwipesMs","_followFinger","allowTouchMove","_threshold","touchMoveStopPropagation","touchStartPreventDefault","touchStartForcePreventDefault","touchReleaseOnEdges","uniqueNavElements","_resistance","_resistanceRatio","_watchSlidesProgress","_grabCursor","preventClicks","preventClicksPropagation","_slideToClickedSlide","_loop","loopedSlides","loopPreventsSliding","_rewind","_allowSlidePrev","_allowSlideNext","_swipeHandler","_noSwiping","noSwipingClass","noSwipingSelector","passiveListeners","containerModifierClass","slideClass","slideActiveClass","slideVisibleClass","slideNextClass","slidePrevClass","wrapperClass","lazyPreloaderClass","lazyPreloadPrevNext","runCallbacksOnInit","observer","observeParents","observeSlideChildren","a11y","_autoplay","_controller","coverflowEffect","cubeEffect","fadeEffect","flipEffect","creativeEffect","cardsEffect","hashNavigation","history","keyboard","mousewheel","_navigation","_pagination","parallax","_scrollbar","_thumbs","virtual","zoom","control"];
function xr(e){
return typeof e=="object"&&e!==null&&e.constructor&&Object.prototype.toString.call(e).slice(8,-1)==="Object"&&!e.__swiper__
}
function pr(e,t){
const n=["__proto__","constructor","prototype"];
Object.keys(t).filter(r=>n.indexOf(r)<0).forEach(r=>{
typeof e[r]>"u"?e[r]=t[r]:xr(t[r])&&xr(e[r])&&Object.keys(t[r]).length>0?t[r].__swiper__?e[r]=t[r]:pr(e[r],t[r]):e[r]=t[r]
}
)
}
function b3(e){
return e===void 0&&(e={

}
),e.navigation&&typeof e.navigation.nextEl>"u"&&typeof e.navigation.prevEl>"u"
}
function P3(e){
return e===void 0&&(e={

}
),e.pagination&&typeof e.pagination.el>"u"
}
function k3(e){
return e===void 0&&(e={

}
),e.scrollbar&&typeof e.scrollbar.el>"u"
}
function L3(e){
e===void 0&&(e="");
const t=e.split(" ").map(r=>r.trim()).filter(r=>!!r),n=[];
return t.forEach(r=>{
n.indexOf(r)<0&&n.push(r)
}
),n.join(" ")
}
function AT(e){
return e===void 0&&(e=""),e?e.includes("swiper-wrapper")?e:`swiper-wrapper ${
e
}
`:"swiper-wrapper"
}
function MT(e){
let{
swiper:t,slides:n,passedParams:r,changedParams:i,nextEl:o,prevEl:s,scrollbarEl:a,paginationEl:l
}
=e;
const c=i.filter(P=>P!=="children"&&P!=="direction"&&P!=="wrapperClass"),{
params:u,pagination:d,navigation:h,scrollbar:p,virtual:v,thumbs:y
}
=t;
let S,g,f,m,w,T,k,C;
i.includes("thumbs")&&r.thumbs&&r.thumbs.swiper&&u.thumbs&&!u.thumbs.swiper&&(S=!0),i.includes("controller")&&r.controller&&r.controller.control&&u.controller&&!u.controller.control&&(g=!0),i.includes("pagination")&&r.pagination&&(r.pagination.el||l)&&(u.pagination||u.pagination===!1)&&d&&!d.el&&(f=!0),i.includes("scrollbar")&&r.scrollbar&&(r.scrollbar.el||a)&&(u.scrollbar||u.scrollbar===!1)&&p&&!p.el&&(m=!0),i.includes("navigation")&&r.navigation&&(r.navigation.prevEl||s)&&(r.navigation.nextEl||o)&&(u.navigation||u.navigation===!1)&&h&&!h.prevEl&&!h.nextEl&&(w=!0);
const b=P=>{
t[P]&&(t[P].destroy(),P==="navigation"?(t.isElement&&(t[P].prevEl.remove(),t[P].nextEl.remove()),u[P].prevEl=void 0,u[P].nextEl=void 0,t[P].prevEl=void 0,t[P].nextEl=void 0):(t.isElement&&t[P].el.remove(),u[P].el=void 0,t[P].el=void 0))
}
;
i.includes("loop")&&t.isElement&&(u.loop&&!r.loop?T=!0:!u.loop&&r.loop?k=!0:C=!0),c.forEach(P=>{
if(xr(u[P])&&xr(r[P]))pr(u[P],r[P]),(P==="navigation"||P==="pagination"||P==="scrollbar")&&"enabled"in r[P]&&!r[P].enabled&&b(P);
else{
const R=r[P];
(R===!0||R===!1)&&(P==="navigation"||P==="pagination"||P==="scrollbar")?R===!1&&b(P):u[P]=r[P]
}

}
),c.includes("controller")&&!g&&t.controller&&t.controller.control&&u.controller&&u.controller.control&&(t.controller.control=u.controller.control),i.includes("children")&&n&&v&&u.virtual.enabled&&(v.slides=n,v.update(!0)),i.includes("children")&&n&&u.loop&&(C=!0),S&&y.init()&&y.update(!0),g&&(t.controller.control=u.controller.control),f&&(t.isElement&&(!l||typeof l=="string")&&(l=document.createElement("div"),l.classList.add("swiper-pagination"),l.part.add("pagination"),t.el.appendChild(l)),l&&(u.pagination.el=l),d.init(),d.render(),d.update()),m&&(t.isElement&&(!a||typeof a=="string")&&(a=document.createElement("div"),a.classList.add("swiper-scrollbar"),a.part.add("scrollbar"),t.el.appendChild(a)),a&&(u.scrollbar.el=a),p.init(),p.updateSize(),p.setTranslate()),w&&(t.isElement&&((!o||typeof o=="string")&&(o=document.createElement("div"),o.classList.add("swiper-button-next"),o.innerHTML=t.hostEl.constructor.nextButtonSvg,o.part.add("button-next"),t.el.appendChild(o)),(!s||typeof s=="string")&&(s=document.createElement("div"),s.classList.add("swiper-button-prev"),s.innerHTML=t.hostEl.constructor.prevButtonSvg,s.part.add("button-prev"),t.el.appendChild(s))),o&&(u.navigation.nextEl=o),s&&(u.navigation.prevEl=s),h.init(),h.update()),i.includes("allowSlideNext")&&(t.allowSlideNext=r.allowSlideNext),i.includes("allowSlidePrev")&&(t.allowSlidePrev=r.allowSlidePrev),i.includes("direction")&&t.changeDirection(r.direction,!1),(T||C)&&t.loopDestroy(),(k||C)&&t.loopCreate(),t.update()
}
function OT(e,t){
e===void 0&&(e={

}
),t===void 0&&(t=!0);
const n={
on:{

}

}
,r={

}
,i={

}
;
pr(n,od),n._emitClasses=!0,n.init=!1;
const o={

}
,s=C3.map(l=>l.replace(/_/,"")),a=Object.assign({

}
,e);
return Object.keys(a).forEach(l=>{
typeof e[l]>"u"||(s.indexOf(l)>=0?xr(e[l])?(n[l]={

}
,i[l]={

}
,pr(n[l],e[l]),pr(i[l],e[l])):(n[l]=e[l],i[l]=e[l]):l.search(/on[A-Z]/)===0&&typeof e[l]=="function"?t?r[`${
l[2].toLowerCase()
}
${
l.substr(3)
}
`]=e[l]:n.on[`${
l[2].toLowerCase()
}
${
l.substr(3)
}
`]=e[l]:o[l]=e[l])
}
),["navigation","pagination","scrollbar"].forEach(l=>{
n[l]===!0&&(n[l]={

}
),n[l]===!1&&delete n[l]
}
),{
params:n,passedParams:i,rest:o,events:r
}

}
function RT(e,t){
let{
el:n,nextEl:r,prevEl:i,paginationEl:o,scrollbarEl:s,swiper:a
}
=e;
b3(t)&&r&&i&&(a.params.navigation.nextEl=r,a.originalParams.navigation.nextEl=r,a.params.navigation.prevEl=i,a.originalParams.navigation.prevEl=i),P3(t)&&o&&(a.params.pagination.el=o,a.originalParams.pagination.el=o),k3(t)&&s&&(a.params.scrollbar.el=s,a.originalParams.scrollbar.el=s),a.init(n)
}
function _T(e,t,n,r,i){
const o=[];
if(!t)return o;
const s=l=>{
o.indexOf(l)<0&&o.push(l)
}
;
if(n&&r){
const l=r.map(i),c=n.map(i);
l.join("")!==c.join("")&&s("children"),r.length!==n.length&&s("children")
}
return C3.filter(l=>l[0]==="_").map(l=>l.replace(/_/,"")).forEach(l=>{
if(l in e&&l in t)if(xr(e[l])&&xr(t[l])){
const c=Object.keys(e[l]),u=Object.keys(t[l]);
c.length!==u.length?s(l):(c.forEach(d=>{
e[l][d]!==t[l][d]&&s(l)
}
),u.forEach(d=>{
e[l][d]!==t[l][d]&&s(l)
}
))
}
else e[l]!==t[l]&&s(l)
}
),o
}
const zT=e=>{
!e||e.destroyed||!e.params.virtual||e.params.virtual&&!e.params.virtual.enabled||(e.updateSlides(),e.updateProgress(),e.updateSlidesClasses(),e.parallax&&e.params.parallax&&e.params.parallax.enabled&&e.parallax.setTranslate())
}
;
function Ka(){
return Ka=Object.assign?Object.assign.bind():function(e){
for(var t=1;
t<arguments.length;
t++){
var n=arguments[t];
for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])
}
return e
}
,Ka.apply(this,arguments)
}
function A3(e){
return e.type&&e.type.displayName&&e.type.displayName.includes("SwiperSlide")
}
function M3(e){
const t=[];
return N.Children.toArray(e).forEach(n=>{
A3(n)?t.push(n):n.props&&n.props.children&&M3(n.props.children).forEach(r=>t.push(r))
}
),t
}
function IT(e){
const t=[],n={
"container-start":[],"container-end":[],"wrapper-start":[],"wrapper-end":[]
}
;
return N.Children.toArray(e).forEach(r=>{
if(A3(r))t.push(r);
else if(r.props&&r.props.slot&&n[r.props.slot])n[r.props.slot].push(r);
else if(r.props&&r.props.children){
const i=M3(r.props.children);
i.length>0?i.forEach(o=>t.push(o)):n["container-end"].push(r)
}
else n["container-end"].push(r)
}
),{
slides:t,slots:n
}

}
function NT(e,t,n){
if(!n)return null;
const r=u=>{
let d=u;
return u<0?d=t.length+u:d>=t.length&&(d=d-t.length),d
}
,i=e.isHorizontal()?{
[e.rtlTranslate?"right":"left"]:`${
n.offset
}
px`
}
:{
top:`${
n.offset
}
px`
}
,{
from:o,to:s
}
=n,a=e.params.loop?-t.length:0,l=e.params.loop?t.length*2:t.length,c=[];
for(let u=a;
u<l;
u+=1)u>=o&&u<=s&&c.push(t[r(u)]);
return c.map((u,d)=>N.cloneElement(u,{
swiper:e,style:i,key:`slide-${
d
}
`
}
))
}
function So(e,t){
return typeof window>"u"?x.useEffect(e,t):x.useLayoutEffect(e,t)
}
const Up=x.createContext(null),jT=x.createContext(null),sd=x.forwardRef(function(e,t){
let{
className:n,tag:r="div",wrapperTag:i="div",children:o,onSwiper:s,...a
}
=e===void 0?{

}
:e,l=!1;
const[c,u]=x.useState("swiper"),[d,h]=x.useState(null),[p,v]=x.useState(!1),y=x.useRef(!1),S=x.useRef(null),g=x.useRef(null),f=x.useRef(null),m=x.useRef(null),w=x.useRef(null),T=x.useRef(null),k=x.useRef(null),C=x.useRef(null),{
params:b,passedParams:P,rest:R,events:L
}
=OT(a),{
slides:M,slots:O
}
=IT(o),A=()=>{
v(!p)
}
;
Object.assign(b.on,{
_containerClasses(z,F){
u(F)
}

}
);
const j=()=>{
Object.assign(b.on,L),l=!0;
const z={
...b
}
;
if(delete z.wrapperClass,g.current=new jf(z),g.current.virtual&&g.current.params.virtual.enabled){
g.current.virtual.slides=M;
const F={
cache:!1,slides:M,renderExternal:h,renderExternalUpdate:!1
}
;
pr(g.current.params.virtual,F),pr(g.current.originalParams.virtual,F)
}

}
;
S.current||j(),g.current&&g.current.on("_beforeBreakpoint",A);
const U=()=>{
l||!L||!g.current||Object.keys(L).forEach(z=>{
g.current.on(z,L[z])
}
)
}
,B=()=>{
!L||!g.current||Object.keys(L).forEach(z=>{
g.current.off(z,L[z])
}
)
}
;
x.useEffect(()=>()=>{
g.current&&g.current.off("_beforeBreakpoint",A)
}
),x.useEffect(()=>{
!y.current&&g.current&&(g.current.emitSlidesClasses(),y.current=!0)
}
),So(()=>{
if(t&&(t.current=S.current),!!S.current)return g.current.destroyed&&j(),RT({
el:S.current,nextEl:w.current,prevEl:T.current,paginationEl:k.current,scrollbarEl:C.current,swiper:g.current
}
,b),s&&s(g.current),()=>{
g.current&&!g.current.destroyed&&g.current.destroy(!0,!1)
}

}
,[]),So(()=>{
U();
const z=_T(P,f.current,M,m.current,F=>F.key);
return f.current=P,m.current=M,z.length&&g.current&&!g.current.destroyed&&MT({
swiper:g.current,slides:M,passedParams:P,changedParams:z,nextEl:w.current,prevEl:T.current,scrollbarEl:C.current,paginationEl:k.current
}
),()=>{
B()
}

}
),So(()=>{
zT(g.current)
}
,[d]);
function _(){
return b.virtual?NT(g.current,M,d):M.map((z,F)=>N.cloneElement(z,{
swiper:g.current,swiperSlideIndex:F
}
))
}
return N.createElement(r,Ka({
ref:S,className:L3(`${
c
}
${
n?` ${
n
}
`:""
}
`)
}
,R),N.createElement(jT.Provider,{
value:g.current
}
,O["container-start"],N.createElement(i,{
className:AT(b.wrapperClass)
}
,O["wrapper-start"],_(),O["wrapper-end"]),b3(b)&&N.createElement(N.Fragment,null,N.createElement("div",{
ref:T,className:"swiper-button-prev"
}
),N.createElement("div",{
ref:w,className:"swiper-button-next"
}
)),k3(b)&&N.createElement("div",{
ref:C,className:"swiper-scrollbar"
}
),P3(b)&&N.createElement("div",{
ref:k,className:"swiper-pagination"
}
),O["container-end"]))
}
);
sd.displayName="Swiper";
const ad=x.forwardRef(function(e,t){
let{
tag:n="div",children:r,className:i="",swiper:o,zoom:s,lazy:a,virtualIndex:l,swiperSlideIndex:c,...u
}
=e===void 0?{

}
:e;
const d=x.useRef(null),[h,p]=x.useState("swiper-slide"),[v,y]=x.useState(!1);
function S(w,T,k){
T===d.current&&p(k)
}
So(()=>{
if(typeof c<"u"&&(d.current.swiperSlideIndex=c),t&&(t.current=d.current),!(!d.current||!o)){
if(o.destroyed){
h!=="swiper-slide"&&p("swiper-slide");
return
}
return o.on("_slideClass",S),()=>{
o&&o.off("_slideClass",S)
}

}

}
),So(()=>{
o&&d.current&&!o.destroyed&&p(o.getSlideClasses(d.current))
}
,[o]);
const g={
isActive:h.indexOf("swiper-slide-active")>=0,isVisible:h.indexOf("swiper-slide-visible")>=0,isPrev:h.indexOf("swiper-slide-prev")>=0,isNext:h.indexOf("swiper-slide-next")>=0
}
,f=()=>typeof r=="function"?r(g):r,m=()=>{
y(!0)
}
;
return N.createElement(n,Ka({
ref:d,className:L3(`${
h
}
${
i?` ${
i
}
`:""
}
`),"data-swiper-slide-index":l,onLoad:m
}
,u),s&&N.createElement(Up.Provider,{
value:g
}
,N.createElement("div",{
className:"swiper-zoom-container","data-swiper-zoom":typeof s=="number"?s:void 0
}
,f(),a&&!v&&N.createElement("div",{
className:"swiper-lazy-preloader"
}
))),!s&&N.createElement(Up.Provider,{
value:g
}
,f(),a&&!v&&N.createElement("div",{
className:"swiper-lazy-preloader"
}
)))
}
);
ad.displayName="SwiperSlide";
function DT(e,t,n,r){
return e.params.createElements&&Object.keys(r).forEach(i=>{
if(!n[i]&&n.auto===!0){
let o=_t(e.el,`.${
r[i]
}
`)[0];
o||(o=Nf("div",r[i]),o.className=r[i],e.el.append(o)),n[i]=o,t[i]=o
}

}
),n
}
function Qi(e){
return e===void 0&&(e=""),`.${
e.trim().replace(/([\.:!+\/])/g,"\\$1").replace(/ /g,".")
}
`
}
function Wp(e){
let{
swiper:t,extendParams:n,on:r,emit:i
}
=e;
const o="swiper-pagination";
n({
pagination:{
el:null,bulletElement:"span",clickable:!1,hideOnClick:!1,renderBullet:null,renderProgressbar:null,renderFraction:null,renderCustom:null,progressbarOpposite:!1,type:"bullets",dynamicBullets:!1,dynamicMainBullets:1,formatFractionCurrent:f=>f,formatFractionTotal:f=>f,bulletClass:`${
o
}
-bullet`,bulletActiveClass:`${
o
}
-bullet-active`,modifierClass:`${
o
}
-`,currentClass:`${
o
}
-current`,totalClass:`${
o
}
-total`,hiddenClass:`${
o
}
-hidden`,progressbarFillClass:`${
o
}
-progressbar-fill`,progressbarOppositeClass:`${
o
}
-progressbar-opposite`,clickableClass:`${
o
}
-clickable`,lockClass:`${
o
}
-lock`,horizontalClass:`${
o
}
-horizontal`,verticalClass:`${
o
}
-vertical`,paginationDisabledClass:`${
o
}
-disabled`
}

}
),t.pagination={
el:null,bullets:[]
}
;
let s,a=0;
const l=f=>(Array.isArray(f)?f:[f]).filter(m=>!!m);
function c(){
return!t.params.pagination.el||!t.pagination.el||Array.isArray(t.pagination.el)&&t.pagination.el.length===0
}
function u(f,m){
const{
bulletActiveClass:w
}
=t.params.pagination;
f&&(f=f[`${
m==="prev"?"previous":"next"
}
ElementSibling`],f&&(f.classList.add(`${
w
}
-${
m
}
`),f=f[`${
m==="prev"?"previous":"next"
}
ElementSibling`],f&&f.classList.add(`${
w
}
-${
m
}
-${
m
}
`)))
}
function d(f){
const m=f.target.closest(Qi(t.params.pagination.bulletClass));
if(!m)return;
f.preventDefault();
const w=Ga(m)*t.params.slidesPerGroup;
if(t.params.loop){
if(t.realIndex===w)return;
const T=t.realIndex,k=t.getSlideIndexByData(w),C=t.getSlideIndexByData(t.realIndex),b=P=>{
const R=t.activeIndex;
t.loopFix({
direction:P,activeSlideIndex:k,slideTo:!1
}
);
const L=t.activeIndex;
R===L&&t.slideToLoop(T,0,!1,!0)
}
;
if(k>t.slides.length-t.loopedSlides)b(k>C?"next":"prev");
else if(t.params.centeredSlides){
const P=t.params.slidesPerView==="auto"?t.slidesPerViewDynamic():Math.ceil(parseFloat(t.params.slidesPerView,10));
k<Math.floor(P/2)&&b("prev")
}
t.slideToLoop(w)
}
else t.slideTo(w)
}
function h(){
const f=t.rtl,m=t.params.pagination;
if(c())return;
let w=t.pagination.el;
w=l(w);
let T,k;
const C=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length,b=t.params.loop?Math.ceil(C/t.params.slidesPerGroup):t.snapGrid.length;
if(t.params.loop?(k=t.previousRealIndex||0,T=t.params.slidesPerGroup>1?Math.floor(t.realIndex/t.params.slidesPerGroup):t.realIndex):typeof t.snapIndex<"u"?(T=t.snapIndex,k=t.previousSnapIndex):(k=t.previousIndex||0,T=t.activeIndex||0),m.type==="bullets"&&t.pagination.bullets&&t.pagination.bullets.length>0){
const P=t.pagination.bullets;
let R,L,M;
if(m.dynamicBullets&&(s=rd(P[0],t.isHorizontal()?"width":"height",!0),w.forEach(O=>{
O.style[t.isHorizontal()?"width":"height"]=`${
s*(m.dynamicMainBullets+4)
}
px`
}
),m.dynamicMainBullets>1&&k!==void 0&&(a+=T-(k||0),a>m.dynamicMainBullets-1?a=m.dynamicMainBullets-1:a<0&&(a=0)),R=Math.max(T-a,0),L=R+(Math.min(P.length,m.dynamicMainBullets)-1),M=(L+R)/2),P.forEach(O=>{
const A=[...["","-next","-next-next","-prev","-prev-prev","-main"].map(j=>`${
m.bulletActiveClass
}
${
j
}
`)].map(j=>typeof j=="string"&&j.includes(" ")?j.split(" "):j).flat();
O.classList.remove(...A)
}
),w.length>1)P.forEach(O=>{
const A=Ga(O);
A===T?O.classList.add(...m.bulletActiveClass.split(" ")):t.isElement&&O.setAttribute("part","bullet"),m.dynamicBullets&&(A>=R&&A<=L&&O.classList.add(...`${
m.bulletActiveClass
}
-main`.split(" ")),A===R&&u(O,"prev"),A===L&&u(O,"next"))
}
);
else{
const O=P[T];
if(O&&O.classList.add(...m.bulletActiveClass.split(" ")),t.isElement&&P.forEach((A,j)=>{
A.setAttribute("part",j===T?"bullet-active":"bullet")
}
),m.dynamicBullets){
const A=P[R],j=P[L];
for(let U=R;
U<=L;
U+=1)P[U]&&P[U].classList.add(...`${
m.bulletActiveClass
}
-main`.split(" "));
u(A,"prev"),u(j,"next")
}

}
if(m.dynamicBullets){
const O=Math.min(P.length,m.dynamicMainBullets+4),A=(s*O-s)/2-M*s,j=f?"right":"left";
P.forEach(U=>{
U.style[t.isHorizontal()?j:"top"]=`${
A
}
px`
}
)
}

}
w.forEach((P,R)=>{
if(m.type==="fraction"&&(P.querySelectorAll(Qi(m.currentClass)).forEach(L=>{
L.textContent=m.formatFractionCurrent(T+1)
}
),P.querySelectorAll(Qi(m.totalClass)).forEach(L=>{
L.textContent=m.formatFractionTotal(b)
}
)),m.type==="progressbar"){
let L;
m.progressbarOpposite?L=t.isHorizontal()?"vertical":"horizontal":L=t.isHorizontal()?"horizontal":"vertical";
const M=(T+1)/b;
let O=1,A=1;
L==="horizontal"?O=M:A=M,P.querySelectorAll(Qi(m.progressbarFillClass)).forEach(j=>{
j.style.transform=`translate3d(0,0,0) scaleX(${
O
}
) scaleY(${
A
}
)`,j.style.transitionDuration=`${
t.params.speed
}
ms`
}
)
}
m.type==="custom"&&m.renderCustom?(P.innerHTML=m.renderCustom(t,T+1,b),R===0&&i("paginationRender",P)):(R===0&&i("paginationRender",P),i("paginationUpdate",P)),t.params.watchOverflow&&t.enabled&&P.classList[t.isLocked?"add":"remove"](m.lockClass)
}
)
}
function p(){
const f=t.params.pagination;
if(c())return;
const m=t.virtual&&t.params.virtual.enabled?t.virtual.slides.length:t.slides.length;
let w=t.pagination.el;
w=l(w);
let T="";
if(f.type==="bullets"){
let k=t.params.loop?Math.ceil(m/t.params.slidesPerGroup):t.snapGrid.length;
t.params.freeMode&&t.params.freeMode.enabled&&k>m&&(k=m);
for(let C=0;
C<k;
C+=1)f.renderBullet?T+=f.renderBullet.call(t,C,f.bulletClass):T+=`<${
f.bulletElement
}
 ${
t.isElement?'part="bullet"':""
}
 class="${
f.bulletClass
}
"></${
f.bulletElement
}
>`
}
f.type==="fraction"&&(f.renderFraction?T=f.renderFraction.call(t,f.currentClass,f.totalClass):T=`<span class="${
f.currentClass
}
"></span> / <span class="${
f.totalClass
}
"></span>`),f.type==="progressbar"&&(f.renderProgressbar?T=f.renderProgressbar.call(t,f.progressbarFillClass):T=`<span class="${
f.progressbarFillClass
}
"></span>`),t.pagination.bullets=[],w.forEach(k=>{
f.type!=="custom"&&(k.innerHTML=T||""),f.type==="bullets"&&t.pagination.bullets.push(...k.querySelectorAll(Qi(f.bulletClass)))
}
),f.type!=="custom"&&i("paginationRender",w[0])
}
function v(){
t.params.pagination=DT(t,t.originalParams.pagination,t.params.pagination,{
el:"swiper-pagination"
}
);
const f=t.params.pagination;
if(!f.el)return;
let m;
typeof f.el=="string"&&t.isElement&&(m=t.el.querySelector(f.el)),!m&&typeof f.el=="string"&&(m=[...document.querySelectorAll(f.el)]),m||(m=f.el),!(!m||m.length===0)&&(t.params.uniqueNavElements&&typeof f.el=="string"&&Array.isArray(m)&&m.length>1&&(m=[...t.el.querySelectorAll(f.el)],m.length>1&&(m=m.filter(w=>x3(w,".swiper")[0]===t.el)[0])),Array.isArray(m)&&m.length===1&&(m=m[0]),Object.assign(t.pagination,{
el:m
}
),m=l(m),m.forEach(w=>{
f.type==="bullets"&&f.clickable&&w.classList.add(...(f.clickableClass||"").split(" ")),w.classList.add(f.modifierClass+f.type),w.classList.add(t.isHorizontal()?f.horizontalClass:f.verticalClass),f.type==="bullets"&&f.dynamicBullets&&(w.classList.add(`${
f.modifierClass
}
${
f.type
}
-dynamic`),a=0,f.dynamicMainBullets<1&&(f.dynamicMainBullets=1)),f.type==="progressbar"&&f.progressbarOpposite&&w.classList.add(f.progressbarOppositeClass),f.clickable&&w.addEventListener("click",d),t.enabled||w.classList.add(f.lockClass)
}
))
}
function y(){
const f=t.params.pagination;
if(c())return;
let m=t.pagination.el;
m&&(m=l(m),m.forEach(w=>{
w.classList.remove(f.hiddenClass),w.classList.remove(f.modifierClass+f.type),w.classList.remove(t.isHorizontal()?f.horizontalClass:f.verticalClass),f.clickable&&(w.classList.remove(...(f.clickableClass||"").split(" ")),w.removeEventListener("click",d))
}
)),t.pagination.bullets&&t.pagination.bullets.forEach(w=>w.classList.remove(...f.bulletActiveClass.split(" ")))
}
r("changeDirection",()=>{
if(!t.pagination||!t.pagination.el)return;
const f=t.params.pagination;
let{
el:m
}
=t.pagination;
m=l(m),m.forEach(w=>{
w.classList.remove(f.horizontalClass,f.verticalClass),w.classList.add(t.isHorizontal()?f.horizontalClass:f.verticalClass)
}
)
}
),r("init",()=>{
t.params.pagination.enabled===!1?g():(v(),p(),h())
}
),r("activeIndexChange",()=>{
typeof t.snapIndex>"u"&&h()
}
),r("snapIndexChange",()=>{
h()
}
),r("snapGridLengthChange",()=>{
p(),h()
}
),r("destroy",()=>{
y()
}
),r("enable disable",()=>{
let{
el:f
}
=t.pagination;
f&&(f=l(f),f.forEach(m=>m.classList[t.enabled?"remove":"add"](t.params.pagination.lockClass)))
}
),r("lock unlock",()=>{
h()
}
),r("click",(f,m)=>{
const w=m.target,T=l(t.pagination.el);
if(t.params.pagination.el&&t.params.pagination.hideOnClick&&T&&T.length>0&&!w.classList.contains(t.params.pagination.bulletClass)){
if(t.navigation&&(t.navigation.nextEl&&w===t.navigation.nextEl||t.navigation.prevEl&&w===t.navigation.prevEl))return;
const k=T[0].classList.contains(t.params.pagination.hiddenClass);
i(k===!0?"paginationShow":"paginationHide"),T.forEach(C=>C.classList.toggle(t.params.pagination.hiddenClass))
}

}
);
const S=()=>{
t.el.classList.remove(t.params.pagination.paginationDisabledClass);
let{
el:f
}
=t.pagination;
f&&(f=l(f),f.forEach(m=>m.classList.remove(t.params.pagination.paginationDisabledClass))),v(),p(),h()
}
,g=()=>{
t.el.classList.add(t.params.pagination.paginationDisabledClass);
let{
el:f
}
=t.pagination;
f&&(f=l(f),f.forEach(m=>m.classList.add(t.params.pagination.paginationDisabledClass))),y()
}
;
Object.assign(t.pagination,{
enable:S,disable:g,render:p,update:h,init:v,destroy:y
}
)
}
function Gp(e){
let{
swiper:t,extendParams:n,on:r,emit:i,params:o
}
=e;
t.autoplay={
running:!1,paused:!1,timeLeft:0
}
,n({
autoplay:{
enabled:!1,delay:3e3,waitForTransition:!0,disableOnInteraction:!0,stopOnLastSlide:!1,reverseDirection:!1,pauseOnMouseEnter:!1
}

}
);
let s,a,l=o&&o.autoplay?o.autoplay.delay:3e3,c=o&&o.autoplay?o.autoplay.delay:3e3,u,d=new Date().getTime,h,p,v,y,S,g;
function f(B){
!t||t.destroyed||!t.wrapperEl||B.target===t.wrapperEl&&(t.wrapperEl.removeEventListener("transitionend",f),P())
}
const m=()=>{
if(t.destroyed||!t.autoplay.running)return;
t.autoplay.paused?h=!0:h&&(c=u,h=!1);
const B=t.autoplay.paused?u:d+c-new Date().getTime();
t.autoplay.timeLeft=B,i("autoplayTimeLeft",B,B/l),a=requestAnimationFrame(()=>{
m()
}
)
}
,w=()=>{
let B;
return t.virtual&&t.params.virtual.enabled?B=t.slides.filter(z=>z.classList.contains("swiper-slide-active"))[0]:B=t.slides[t.activeIndex],B?parseInt(B.getAttribute("data-swiper-autoplay"),10):void 0
}
,T=B=>{
if(t.destroyed||!t.autoplay.running)return;
cancelAnimationFrame(a),m();
let _=typeof B>"u"?t.params.autoplay.delay:B;
l=t.params.autoplay.delay,c=t.params.autoplay.delay;
const z=w();
!Number.isNaN(z)&&z>0&&typeof B>"u"&&(_=z,l=z,c=z),u=_;
const F=t.params.speed,$=()=>{
!t||t.destroyed||(t.params.autoplay.reverseDirection?!t.isBeginning||t.params.loop||t.params.rewind?(t.slidePrev(F,!0,!0),i("autoplay")):t.params.autoplay.stopOnLastSlide||(t.slideTo(t.slides.length-1,F,!0,!0),i("autoplay")):!t.isEnd||t.params.loop||t.params.rewind?(t.slideNext(F,!0,!0),i("autoplay")):t.params.autoplay.stopOnLastSlide||(t.slideTo(0,F,!0,!0),i("autoplay")),t.params.cssMode&&(d=new Date().getTime(),requestAnimationFrame(()=>{
T()
}
)))
}
;
return _>0?(clearTimeout(s),s=setTimeout(()=>{
$()
}
,_)):requestAnimationFrame(()=>{
$()
}
),_
}
,k=()=>{
t.autoplay.running=!0,T(),i("autoplayStart")
}
,C=()=>{
t.autoplay.running=!1,clearTimeout(s),cancelAnimationFrame(a),i("autoplayStop")
}
,b=(B,_)=>{
if(t.destroyed||!t.autoplay.running)return;
clearTimeout(s),B||(g=!0);
const z=()=>{
i("autoplayPause"),t.params.autoplay.waitForTransition?t.wrapperEl.addEventListener("transitionend",f):P()
}
;
if(t.autoplay.paused=!0,_){
S&&(u=t.params.autoplay.delay),S=!1,z();
return
}
u=(u||t.params.autoplay.delay)-(new Date().getTime()-d),!(t.isEnd&&u<0&&!t.params.loop)&&(u<0&&(u=0),z())
}
,P=()=>{
t.isEnd&&u<0&&!t.params.loop||t.destroyed||!t.autoplay.running||(d=new Date().getTime(),g?(g=!1,T(u)):T(),t.autoplay.paused=!1,i("autoplayResume"))
}
,R=()=>{
if(t.destroyed||!t.autoplay.running)return;
const B=Dt();
B.visibilityState==="hidden"&&(g=!0,b(!0)),B.visibilityState==="visible"&&P()
}
,L=B=>{
B.pointerType==="mouse"&&(g=!0,!(t.animating||t.autoplay.paused)&&b(!0))
}
,M=B=>{
B.pointerType==="mouse"&&t.autoplay.paused&&P()
}
,O=()=>{
t.params.autoplay.pauseOnMouseEnter&&(t.el.addEventListener("pointerenter",L),t.el.addEventListener("pointerleave",M))
}
,A=()=>{
t.el.removeEventListener("pointerenter",L),t.el.removeEventListener("pointerleave",M)
}
,j=()=>{
Dt().addEventListener("visibilitychange",R)
}
,U=()=>{
Dt().removeEventListener("visibilitychange",R)
}
;
r("init",()=>{
t.params.autoplay.enabled&&(O(),j(),d=new Date().getTime(),k())
}
),r("destroy",()=>{
A(),U(),t.autoplay.running&&C()
}
),r("beforeTransitionStart",(B,_,z)=>{
t.destroyed||!t.autoplay.running||(z||!t.params.autoplay.disableOnInteraction?b(!0,!0):C())
}
),r("sliderFirstMove",()=>{
if(!(t.destroyed||!t.autoplay.running)){
if(t.params.autoplay.disableOnInteraction){
C();
return
}
p=!0,v=!1,g=!1,y=setTimeout(()=>{
g=!0,v=!0,b(!0)
}
,200)
}

}
),r("touchEnd",()=>{
if(!(t.destroyed||!t.autoplay.running||!p)){
if(clearTimeout(y),clearTimeout(s),t.params.autoplay.disableOnInteraction){
v=!1,p=!1;
return
}
v&&t.params.cssMode&&P(),v=!1,p=!1
}

}
),r("slideChange",()=>{
t.destroyed||!t.autoplay.running||(S=!0)
}
),Object.assign(t.autoplay,{
start:k,stop:C,pause:b,resume:P
}
)
}
function VT(e){
const{
effect:t,swiper:n,on:r,setTranslate:i,setTransition:o,overwriteParams:s,perspective:a,recreateShadows:l,getEffectParams:c
}
=e;
r("beforeInit",()=>{
if(n.params.effect!==t)return;
n.classNames.push(`${
n.params.containerModifierClass
}
${
t
}
`),a&&a()&&n.classNames.push(`${
n.params.containerModifierClass
}
3d`);
const d=s?s():{

}
;
Object.assign(n.params,d),Object.assign(n.originalParams,d)
}
),r("setTranslate",()=>{
n.params.effect===t&&i()
}
),r("setTransition",(d,h)=>{
n.params.effect===t&&o(h)
}
),r("transitionEnd",()=>{
if(n.params.effect===t&&l){
if(!c||!c().slideShadows)return;
n.slides.forEach(d=>{
d.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach(h=>h.remove())
}
),l()
}

}
);
let u;
r("virtualUpdate",()=>{
n.params.effect===t&&(n.slides.length||(u=!0),requestAnimationFrame(()=>{
u&&n.slides&&n.slides.length&&(i(),u=!1)
}
))
}
)
}
function FT(e,t){
const n=If(t);
return n!==t&&(n.style.backfaceVisibility="hidden",n.style["-webkit-backface-visibility"]="hidden"),n
}
function BT(e){
let{
swiper:t,duration:n,transformElements:r,allSlides:i
}
=e;
const{
activeIndex:o
}
=t,s=a=>a.parentElement?a.parentElement:t.slides.filter(c=>c.shadowRoot&&c.shadowRoot===a.parentNode)[0];
if(t.params.virtualTranslate&&n!==0){
let a=!1,l;
i?l=r:l=r.filter(c=>{
const u=c.classList.contains("swiper-slide-transform")?s(c):c;
return t.getSlideIndex(u)===o
}
),l.forEach(c=>{
vS(c,()=>{
if(a||!t||t.destroyed)return;
a=!0,t.animating=!1;
const u=new window.CustomEvent("transitionend",{
bubbles:!0,cancelable:!0
}
);
t.wrapperEl.dispatchEvent(u)
}
)
}
)
}

}
function $T(e,t,n){
const r=`swiper-slide-shadow${
n?`-${
n
}
`:""
}
${
e?` swiper-slide-shadow-${
e
}
`:""
}
`,i=If(t);
let o=i.querySelector(`.${
r.split(" ").join(".")
}
`);
return o||(o=Nf("div",r.split(" ")),i.append(o)),o
}
function Kp(e){
let{
swiper:t,extendParams:n,on:r
}
=e;
n({
cardsEffect:{
slideShadows:!0,rotate:!0,perSlideRotate:2,perSlideOffset:8
}

}
),VT({
effect:"cards",swiper:t,on:r,setTranslate:()=>{
const{
slides:s,activeIndex:a,rtlTranslate:l
}
=t,c=t.params.cardsEffect,{
startTranslate:u,isTouched:d
}
=t.touchEventsData,h=l?-t.translate:t.translate;
for(let p=0;
p<s.length;
p+=1){
const v=s[p],y=v.progress,S=Math.min(Math.max(y,-4),4);
let g=v.swiperSlideOffset;
t.params.centeredSlides&&!t.params.cssMode&&(t.wrapperEl.style.transform=`translateX(${
t.minTranslate()
}
px)`),t.params.centeredSlides&&t.params.cssMode&&(g-=s[0].swiperSlideOffset);
let f=t.params.cssMode?-g-t.translate:-g,m=0;
const w=-100*Math.abs(S);
let T=1,k=-c.perSlideRotate*S,C=c.perSlideOffset-Math.abs(S)*.75;
const b=t.virtual&&t.params.virtual.enabled?t.virtual.from+p:p,P=(b===a||b===a-1)&&S>0&&S<1&&(d||t.params.cssMode)&&h<u,R=(b===a||b===a+1)&&S<0&&S>-1&&(d||t.params.cssMode)&&h>u;
if(P||R){
const A=(1-Math.abs((Math.abs(S)-.5)/.5))**.5;
k+=-28*S*A,T+=-.5*A,C+=96*A,m=`${
-25*A*Math.abs(S)
}
%`
}
if(S<0?f=`calc(${
f
}
px ${
l?"-":"+"
}
 (${
C*Math.abs(S)
}
%))`:S>0?f=`calc(${
f
}
px ${
l?"-":"+"
}
 (-${
C*Math.abs(S)
}
%))`:f=`${
f
}
px`,!t.isHorizontal()){
const A=m;
m=f,f=A
}
const L=S<0?`${
1+(1-T)*S
}
`:`${
1-(1-T)*S
}
`,M=`
        translate3d(${
f
}
, ${
m
}
, ${
w
}
px)
        rotateZ(${
c.rotate?l?-k:k:0
}
deg)
        scale(${
L
}
)
      `;
if(c.slideShadows){
let A=v.querySelector(".swiper-slide-shadow");
A||(A=$T("cards",v)),A&&(A.style.opacity=Math.min(Math.max((Math.abs(S)-.5)/.5,0),1))
}
v.style.zIndex=-Math.abs(Math.round(y))+s.length;
const O=FT(c,v);
O.style.transform=M
}

}
,setTransition:s=>{
const a=t.slides.map(l=>If(l));
a.forEach(l=>{
l.style.transitionDuration=`${
s
}
ms`,l.querySelectorAll(".swiper-slide-shadow").forEach(c=>{
c.style.transitionDuration=`${
s
}
ms`
}
)
}
),BT({
swiper:t,duration:s,transformElements:a
}
)
}
,perspective:()=>!0,overwriteParams:()=>({
watchSlidesProgress:!0,virtualTranslate:!t.params.cssMode
}
)
}
)
}
function O3(e){
var t,n,r="";
if(typeof e=="string"||typeof e=="number")r+=e;
else if(typeof e=="object")if(Array.isArray(e))for(t=0;
t<e.length;
t++)e[t]&&(n=O3(e[t]))&&(r&&(r+=" "),r+=n);
else for(t in e)e[t]&&(r&&(r+=" "),r+=t);
return r
}
function kn(){
for(var e,t,n=0,r="";
n<arguments.length;
)(e=arguments[n++])&&(t=O3(e))&&(r&&(r+=" "),r+=t);
return r
}
const To=e=>typeof e=="number"&&!isNaN(e),Sr=e=>typeof e=="string",$e=e=>typeof e=="function",ca=e=>Sr(e)||$e(e)?e:null,Ic=e=>x.isValidElement(e)||Sr(e)||$e(e)||To(e);
function HT(e,t,n){
n===void 0&&(n=300);
const{
scrollHeight:r,style:i
}
=e;
requestAnimationFrame(()=>{
i.minHeight="initial",i.height=r+"px",i.transition=`all ${
n
}
ms`,requestAnimationFrame(()=>{
i.height="0",i.padding="0",i.margin="0",setTimeout(t,n)
}
)
}
)
}
function Al(e){
let{
enter:t,exit:n,appendPosition:r=!1,collapse:i=!0,collapseDuration:o=300
}
=e;
return function(s){
let{
children:a,position:l,preventExitTransition:c,done:u,nodeRef:d,isIn:h
}
=s;
const p=r?`${
t
}
--${
l
}
`:t,v=r?`${
n
}
--${
l
}
`:n,y=x.useRef(0);
return x.useLayoutEffect(()=>{
const S=d.current,g=p.split(" "),f=m=>{
m.target===d.current&&(S.dispatchEvent(new Event("d")),S.removeEventListener("animationend",f),S.removeEventListener("animationcancel",f),y.current===0&&m.type!=="animationcancel"&&S.classList.remove(...g))
}
;
S.classList.add(...g),S.addEventListener("animationend",f),S.addEventListener("animationcancel",f)
}
,[]),x.useEffect(()=>{
const S=d.current,g=()=>{
S.removeEventListener("animationend",g),i?HT(S,u,o):u()
}
;
h||(c?g():(y.current=1,S.className+=` ${
v
}
`,S.addEventListener("animationend",g)))
}
,[h]),N.createElement(N.Fragment,null,a)
}

}
function Yp(e,t){
return e!=null?{
content:e.content,containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{

}
,isLoading:e.props.isLoading,icon:e.props.icon,status:t
}
:{

}

}
const lt={
list:new Map,emitQueue:new Map,on(e,t){
return this.list.has(e)||this.list.set(e,[]),this.list.get(e).push(t),this
}
,off(e,t){
if(t){
const n=this.list.get(e).filter(r=>r!==t);
return this.list.set(e,n),this
}
return this.list.delete(e),this
}
,cancelEmit(e){
const t=this.emitQueue.get(e);
return t&&(t.forEach(clearTimeout),this.emitQueue.delete(e)),this
}
,emit(e){
this.list.has(e)&&this.list.get(e).forEach(t=>{
const n=setTimeout(()=>{
t(...[].slice.call(arguments,1))
}
,0);
this.emitQueue.has(e)||this.emitQueue.set(e,[]),this.emitQueue.get(e).push(n)
}
)
}

}
,Ds=e=>{
let{
theme:t,type:n,...r
}
=e;
return N.createElement("svg",{
viewBox:"0 0 24 24",width:"100%",height:"100%",fill:t==="colored"?"currentColor":`var(--toastify-icon-color-${
n
}
)`,...r
}
)
}
,Nc={
info:function(e){
return N.createElement(Ds,{
...e
}
,N.createElement("path",{
d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"
}
))
}
,warning:function(e){
return N.createElement(Ds,{
...e
}
,N.createElement("path",{
d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"
}
))
}
,success:function(e){
return N.createElement(Ds,{
...e
}
,N.createElement("path",{
d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"
}
))
}
,error:function(e){
return N.createElement(Ds,{
...e
}
,N.createElement("path",{
d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"
}
))
}
,spinner:function(){
return N.createElement("div",{
className:"Toastify__spinner"
}
)
}

}
;
function UT(e){
const[,t]=x.useReducer(p=>p+1,0),[n,r]=x.useState([]),i=x.useRef(null),o=x.useRef(new Map).current,s=p=>n.indexOf(p)!==-1,a=x.useRef({
toastKey:1,displayedToast:0,count:0,queue:[],props:e,containerId:null,isToastActive:s,getToast:p=>o.get(p)
}
).current;
function l(p){
let{
containerId:v
}
=p;
const{
limit:y
}
=a.props;
!y||v&&a.containerId!==v||(a.count-=a.queue.length,a.queue=[])
}
function c(p){
r(v=>p==null?[]:v.filter(y=>y!==p))
}
function u(){
const{
toastContent:p,toastProps:v,staleId:y
}
=a.queue.shift();
h(p,v,y)
}
function d(p,v){
let{
delay:y,staleId:S,...g
}
=v;
if(!Ic(p)||function(M){
return!i.current||a.props.enableMultiContainer&&M.containerId!==a.props.containerId||o.has(M.toastId)&&M.updateId==null
}
(g))return;
const{
toastId:f,updateId:m,data:w
}
=g,{
props:T
}
=a,k=()=>c(f),C=m==null;
C&&a.count++;
const b={
...T,style:T.toastStyle,key:a.toastKey++,...Object.fromEntries(Object.entries(g).filter(M=>{
let[O,A]=M;
return A!=null
}
)),toastId:f,updateId:m,data:w,closeToast:k,isIn:!1,className:ca(g.className||T.toastClassName),bodyClassName:ca(g.bodyClassName||T.bodyClassName),progressClassName:ca(g.progressClassName||T.progressClassName),autoClose:!g.isLoading&&(P=g.autoClose,R=T.autoClose,P===!1||To(P)&&P>0?P:R),deleteToast(){
const M=Yp(o.get(f),"removed");
o.delete(f),lt.emit(4,M);
const O=a.queue.length;
if(a.count=f==null?a.count-a.displayedToast:a.count-1,a.count<0&&(a.count=0),O>0){
const A=f==null?a.props.limit:1;
if(O===1||A===1)a.displayedToast++,u();
else{
const j=A>O?O:A;
a.displayedToast=j;
for(let U=0;
U<j;
U++)u()
}

}
else t()
}

}
;
var P,R;
b.iconOut=function(M){
let{
theme:O,type:A,isLoading:j,icon:U
}
=M,B=null;
const _={
theme:O,type:A
}
;
return U===!1||($e(U)?B=U(_):x.isValidElement(U)?B=x.cloneElement(U,_):Sr(U)||To(U)?B=U:j?B=Nc.spinner():(z=>z in Nc)(A)&&(B=Nc[A](_))),B
}
(b),$e(g.onOpen)&&(b.onOpen=g.onOpen),$e(g.onClose)&&(b.onClose=g.onClose),b.closeButton=T.closeButton,g.closeButton===!1||Ic(g.closeButton)?b.closeButton=g.closeButton:g.closeButton===!0&&(b.closeButton=!Ic(T.closeButton)||T.closeButton);
let L=p;
x.isValidElement(p)&&!Sr(p.type)?L=x.cloneElement(p,{
closeToast:k,toastProps:b,data:w
}
):$e(p)&&(L=p({
closeToast:k,toastProps:b,data:w
}
)),T.limit&&T.limit>0&&a.count>T.limit&&C?a.queue.push({
toastContent:L,toastProps:b,staleId:S
}
):To(y)?setTimeout(()=>{
h(L,b,S)
}
,y):h(L,b,S)
}
function h(p,v,y){
const{
toastId:S
}
=v;
y&&o.delete(y);
const g={
content:p,props:v
}
;
o.set(S,g),r(f=>[...f,S].filter(m=>m!==y)),lt.emit(4,Yp(g,g.props.updateId==null?"added":"updated"))
}
return x.useEffect(()=>(a.containerId=e.containerId,lt.cancelEmit(3).on(0,d).on(1,p=>i.current&&c(p)).on(5,l).emit(2,a),()=>{
o.clear(),lt.emit(3,a)
}
),[]),x.useEffect(()=>{
a.props=e,a.isToastActive=s,a.displayedToast=n.length
}
),{
getToastToRender:function(p){
const v=new Map,y=Array.from(o.values());
return e.newestOnTop&&y.reverse(),y.forEach(S=>{
const{
position:g
}
=S.props;
v.has(g)||v.set(g,[]),v.get(g).push(S)
}
),Array.from(v,S=>p(S[0],S[1]))
}
,containerRef:i,isToastActive:s
}

}
function Xp(e){
return e.targetTouches&&e.targetTouches.length>=1?e.targetTouches[0].clientX:e.clientX
}
function qp(e){
return e.targetTouches&&e.targetTouches.length>=1?e.targetTouches[0].clientY:e.clientY
}
function WT(e){
const[t,n]=x.useState(!1),[r,i]=x.useState(!1),o=x.useRef(null),s=x.useRef({
start:0,x:0,y:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,boundingRect:null,didMove:!1
}
).current,a=x.useRef(e),{
autoClose:l,pauseOnHover:c,closeToast:u,onClick:d,closeOnClick:h
}
=e;
function p(w){
if(e.draggable){
w.nativeEvent.type==="touchstart"&&w.nativeEvent.preventDefault(),s.didMove=!1,document.addEventListener("mousemove",g),document.addEventListener("mouseup",f),document.addEventListener("touchmove",g),document.addEventListener("touchend",f);
const T=o.current;
s.canCloseOnClick=!0,s.canDrag=!0,s.boundingRect=T.getBoundingClientRect(),T.style.transition="",s.x=Xp(w.nativeEvent),s.y=qp(w.nativeEvent),e.draggableDirection==="x"?(s.start=s.x,s.removalDistance=T.offsetWidth*(e.draggablePercent/100)):(s.start=s.y,s.removalDistance=T.offsetHeight*(e.draggablePercent===80?1.5*e.draggablePercent:e.draggablePercent/100))
}

}
function v(w){
if(s.boundingRect){
const{
top:T,bottom:k,left:C,right:b
}
=s.boundingRect;
w.nativeEvent.type!=="touchend"&&e.pauseOnHover&&s.x>=C&&s.x<=b&&s.y>=T&&s.y<=k?S():y()
}

}
function y(){
n(!0)
}
function S(){
n(!1)
}
function g(w){
const T=o.current;
s.canDrag&&T&&(s.didMove=!0,t&&S(),s.x=Xp(w),s.y=qp(w),s.delta=e.draggableDirection==="x"?s.x-s.start:s.y-s.start,s.start!==s.x&&(s.canCloseOnClick=!1),T.style.transform=`translate${
e.draggableDirection
}
(${
s.delta
}
px)`,T.style.opacity=""+(1-Math.abs(s.delta/s.removalDistance)))
}
function f(){
document.removeEventListener("mousemove",g),document.removeEventListener("mouseup",f),document.removeEventListener("touchmove",g),document.removeEventListener("touchend",f);
const w=o.current;
if(s.canDrag&&s.didMove&&w){
if(s.canDrag=!1,Math.abs(s.delta)>s.removalDistance)return i(!0),void e.closeToast();
w.style.transition="transform 0.2s, opacity 0.2s",w.style.transform=`translate${
e.draggableDirection
}
(0)`,w.style.opacity="1"
}

}
x.useEffect(()=>{
a.current=e
}
),x.useEffect(()=>(o.current&&o.current.addEventListener("d",y,{
once:!0
}
),$e(e.onOpen)&&e.onOpen(x.isValidElement(e.children)&&e.children.props),()=>{
const w=a.current;
$e(w.onClose)&&w.onClose(x.isValidElement(w.children)&&w.children.props)
}
),[]),x.useEffect(()=>(e.pauseOnFocusLoss&&(document.hasFocus()||S(),window.addEventListener("focus",y),window.addEventListener("blur",S)),()=>{
e.pauseOnFocusLoss&&(window.removeEventListener("focus",y),window.removeEventListener("blur",S))
}
),[e.pauseOnFocusLoss]);
const m={
onMouseDown:p,onTouchStart:p,onMouseUp:v,onTouchEnd:v
}
;
return l&&c&&(m.onMouseEnter=S,m.onMouseLeave=y),h&&(m.onClick=w=>{
d&&d(w),s.canCloseOnClick&&u()
}
),{
playToast:y,pauseToast:S,isRunning:t,preventExitTransition:r,toastRef:o,eventHandlers:m
}

}
function R3(e){
let{
closeToast:t,theme:n,ariaLabel:r="close"
}
=e;
return N.createElement("button",{
className:`Toastify__close-button Toastify__close-button--${
n
}
`,type:"button",onClick:i=>{
i.stopPropagation(),t(i)
}
,"aria-label":r
}
,N.createElement("svg",{
"aria-hidden":"true",viewBox:"0 0 14 16"
}
,N.createElement("path",{
fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"
}
)))
}
function GT(e){
let{
delay:t,isRunning:n,closeToast:r,type:i="default",hide:o,className:s,style:a,controlledProgress:l,progress:c,rtl:u,isIn:d,theme:h
}
=e;
const p=o||l&&c===0,v={
...a,animationDuration:`${
t
}
ms`,animationPlayState:n?"running":"paused",opacity:p?0:1
}
;
l&&(v.transform=`scaleX(${
c
}
)`);
const y=kn("Toastify__progress-bar",l?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${
h
}
`,`Toastify__progress-bar--${
i
}
`,{
"Toastify__progress-bar--rtl":u
}
),S=$e(s)?s({
rtl:u,type:i,defaultClassName:y
}
):kn(y,s);
return N.createElement("div",{
role:"progressbar","aria-hidden":p?"true":"false","aria-label":"notification timer",className:S,style:v,[l&&c>=1?"onTransitionEnd":"onAnimationEnd"]:l&&c<1?null:()=>{
d&&r()
}

}
)
}
const KT=e=>{
const{
isRunning:t,preventExitTransition:n,toastRef:r,eventHandlers:i
}
=WT(e),{
closeButton:o,children:s,autoClose:a,onClick:l,type:c,hideProgressBar:u,closeToast:d,transition:h,position:p,className:v,style:y,bodyClassName:S,bodyStyle:g,progressClassName:f,progressStyle:m,updateId:w,role:T,progress:k,rtl:C,toastId:b,deleteToast:P,isIn:R,isLoading:L,iconOut:M,closeOnClick:O,theme:A
}
=e,j=kn("Toastify__toast",`Toastify__toast-theme--${
A
}
`,`Toastify__toast--${
c
}
`,{
"Toastify__toast--rtl":C
}
,{
"Toastify__toast--close-on-click":O
}
),U=$e(v)?v({
rtl:C,position:p,type:c,defaultClassName:j
}
):kn(j,v),B=!!k||!a,_={
closeToast:d,type:c,theme:A
}
;
let z=null;
return o===!1||(z=$e(o)?o(_):x.isValidElement(o)?x.cloneElement(o,_):R3(_)),N.createElement(h,{
isIn:R,done:P,position:p,preventExitTransition:n,nodeRef:r
}
,N.createElement("div",{
id:b,onClick:l,className:U,...i,style:y,ref:r
}
,N.createElement("div",{
...R&&{
role:T
}
,className:$e(S)?S({
type:c
}
):kn("Toastify__toast-body",S),style:g
}
,M!=null&&N.createElement("div",{
className:kn("Toastify__toast-icon",{
"Toastify--animate-icon Toastify__zoom-enter":!L
}
)
}
,M),N.createElement("div",null,s)),z,N.createElement(GT,{
...w&&!B?{
key:`pb-${
w
}
`
}
:{

}
,rtl:C,theme:A,delay:a,isRunning:t,isIn:R,closeToast:d,hide:u,type:c,style:m,className:f,controlledProgress:B,progress:k||0
}
)))
}
,Ml=function(e,t){
return t===void 0&&(t=!1),{
enter:`Toastify--animate Toastify__${
e
}
-enter`,exit:`Toastify--animate Toastify__${
e
}
-exit`,appendPosition:t
}

}
,YT=Al(Ml("bounce",!0));
Al(Ml("slide",!0));
Al(Ml("zoom"));
Al(Ml("flip"));
const ld=x.forwardRef((e,t)=>{
const{
getToastToRender:n,containerRef:r,isToastActive:i
}
=UT(e),{
className:o,style:s,rtl:a,containerId:l
}
=e;
function c(u){
const d=kn("Toastify__toast-container",`Toastify__toast-container--${
u
}
`,{
"Toastify__toast-container--rtl":a
}
);
return $e(o)?o({
position:u,rtl:a,defaultClassName:d
}
):kn(d,ca(o))
}
return x.useEffect(()=>{
t&&(t.current=r.current)
}
,[]),N.createElement("div",{
ref:r,className:"Toastify",id:l
}
,n((u,d)=>{
const h=d.length?{
...s
}
:{
...s,pointerEvents:"none"
}
;
return N.createElement("div",{
className:c(u),style:h,key:`container-${
u
}
`
}
,d.map((p,v)=>{
let{
content:y,props:S
}
=p;
return N.createElement(KT,{
...S,isIn:i(S.toastId),style:{
...S.style,"--nth":v+1,"--len":d.length
}
,key:`toast-${
S.key
}
`
}
,y)
}
))
}
))
}
);
ld.displayName="ToastContainer",ld.defaultProps={
position:"top-right",transition:YT,autoClose:5e3,closeButton:R3,pauseOnHover:!0,pauseOnFocusLoss:!0,closeOnClick:!0,draggable:!0,draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light"
}
;
let jc,or=new Map,io=[],XT=1;
function _3(){
return""+XT++
}
function qT(e){
return e&&(Sr(e.toastId)||To(e.toastId))?e.toastId:_3()
}
function Eo(e,t){
return or.size>0?lt.emit(0,e,t):io.push({
content:e,options:t
}
),t.toastId
}
function Ya(e,t){
return{
...t,type:t&&t.type||e,toastId:qT(t)
}

}
function Vs(e){
return(t,n)=>Eo(t,Ya(e,n))
}
function re(e,t){
return Eo(e,Ya("default",t))
}
re.loading=(e,t)=>Eo(e,Ya("default",{
isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t
}
)),re.promise=function(e,t,n){
let r,{
pending:i,error:o,success:s
}
=t;
i&&(r=Sr(i)?re.loading(i,n):re.loading(i.render,{
...n,...i
}
));
const a={
isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null
}
,l=(u,d,h)=>{
if(d==null)return void re.dismiss(r);
const p={
type:u,...a,...n,data:h
}
,v=Sr(d)?{
render:d
}
:d;
return r?re.update(r,{
...p,...v
}
):re(v.render,{
...p,...v
}
),h
}
,c=$e(e)?e():e;
return c.then(u=>l("success",s,u)).catch(u=>l("error",o,u)),c
}
,re.success=Vs("success"),re.info=Vs("info"),re.error=Vs("error"),re.warning=Vs("warning"),re.warn=re.warning,re.dark=(e,t)=>Eo(e,Ya("default",{
theme:"dark",...t
}
)),re.dismiss=e=>{
or.size>0?lt.emit(1,e):io=io.filter(t=>e!=null&&t.options.toastId!==e)
}
,re.clearWaitingQueue=function(e){
return e===void 0&&(e={

}
),lt.emit(5,e)
}
,re.isActive=e=>{
let t=!1;
return or.forEach(n=>{
n.isToastActive&&n.isToastActive(e)&&(t=!0)
}
),t
}
,re.update=function(e,t){
t===void 0&&(t={

}
),setTimeout(()=>{
const n=function(r,i){
let{
containerId:o
}
=i;
const s=or.get(o||jc);
return s&&s.getToast(r)
}
(e,t);
if(n){
const{
props:r,content:i
}
=n,o={
delay:100,...r,...t,toastId:t.toastId||e,updateId:_3()
}
;
o.toastId!==e&&(o.staleId=e);
const s=o.render||i;
delete o.render,Eo(s,o)
}

}
,0)
}
,re.done=e=>{
re.update(e,{
progress:1
}
)
}
,re.onChange=e=>(lt.on(4,e),()=>{
lt.off(4,e)
}
),re.POSITION={
TOP_LEFT:"top-left",TOP_RIGHT:"top-right",TOP_CENTER:"top-center",BOTTOM_LEFT:"bottom-left",BOTTOM_RIGHT:"bottom-right",BOTTOM_CENTER:"bottom-center"
}
,re.TYPE={
INFO:"info",SUCCESS:"success",WARNING:"warning",ERROR:"error",DEFAULT:"default"
}
,lt.on(2,e=>{
jc=e.containerId||e,or.set(jc,e),io.forEach(t=>{
lt.emit(0,t.content,t.options)
}
),io=[]
}
).on(3,e=>{
or.delete(e.containerId||e),or.size===0&&lt.off(0).off(1).off(5)
}
);
const Ti=Math.min,hr=Math.max,Xa=Math.round,Fs=Math.floor,Un=e=>({
x:e,y:e
}
),QT={
left:"right",right:"left",bottom:"top",top:"bottom"
}
,JT={
start:"end",end:"start"
}
;
function cd(e,t,n){
return hr(e,Ti(t,n))
}
function os(e,t){
return typeof e=="function"?e(t):e
}
function Tr(e){
return e.split("-")[0]
}
function ss(e){
return e.split("-")[1]
}
function z3(e){
return e==="x"?"y":"x"
}
function Df(e){
return e==="y"?"height":"width"
}
function Ol(e){
return["top","bottom"].includes(Tr(e))?"y":"x"
}
function Vf(e){
return z3(Ol(e))
}
function ZT(e,t,n){
n===void 0&&(n=!1);
const r=ss(e),i=Vf(e),o=Df(i);
let s=i==="x"?r===(n?"end":"start")?"right":"left":r==="start"?"bottom":"top";
return t.reference[o]>t.floating[o]&&(s=qa(s)),[s,qa(s)]
}
function eE(e){
const t=qa(e);
return[ud(e),t,ud(t)]
}
function ud(e){
return e.replace(/start|end/g,t=>JT[t])
}
function tE(e,t,n){
const r=["left","right"],i=["right","left"],o=["top","bottom"],s=["bottom","top"];
switch(e){
case"top":case"bottom":return n?t?i:r:t?r:i;
case"left":case"right":return t?o:s;
default:return[]
}

}
function nE(e,t,n,r){
const i=ss(e);
let o=tE(Tr(e),n==="start",r);
return i&&(o=o.map(s=>s+"-"+i),t&&(o=o.concat(o.map(ud)))),o
}
function qa(e){
return e.replace(/left|right|bottom|top/g,t=>QT[t])
}
function rE(e){
return{
top:0,right:0,bottom:0,left:0,...e
}

}
function I3(e){
return typeof e!="number"?rE(e):{
top:e,right:e,bottom:e,left:e
}

}
function Qa(e){
return{
...e,top:e.y,left:e.x,right:e.x+e.width,bottom:e.y+e.height
}

}
function Qp(e,t,n){
let{
reference:r,floating:i
}
=e;
const o=Ol(t),s=Vf(t),a=Df(s),l=Tr(t),c=o==="y",u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,h=r[a]/2-i[a]/2;
let p;
switch(l){
case"top":p={
x:u,y:r.y-i.height
}
;
break;
case"bottom":p={
x:u,y:r.y+r.height
}
;
break;
case"right":p={
x:r.x+r.width,y:d
}
;
break;
case"left":p={
x:r.x-i.width,y:d
}
;
break;
default:p={
x:r.x,y:r.y
}

}
switch(ss(t)){
case"start":p[s]-=h*(n&&c?-1:1);
break;
case"end":p[s]+=h*(n&&c?-1:1);
break
}
return p
}
const iE=async(e,t,n)=>{
const{
placement:r="bottom",strategy:i="absolute",middleware:o=[],platform:s
}
=n,a=o.filter(Boolean),l=await(s.isRTL==null?void 0:s.isRTL(t));
let c=await s.getElementRects({
reference:e,floating:t,strategy:i
}
),{
x:u,y:d
}
=Qp(c,r,l),h=r,p={

}
,v=0;
for(let y=0;
y<a.length;
y++){
const{
name:S,fn:g
}
=a[y],{
x:f,y:m,data:w,reset:T
}
=await g({
x:u,y:d,initialPlacement:r,placement:h,strategy:i,middlewareData:p,rects:c,platform:s,elements:{
reference:e,floating:t
}

}
);
if(u=f??u,d=m??d,p={
...p,[S]:{
...p[S],...w
}

}
,T&&v<=50){
v++,typeof T=="object"&&(T.placement&&(h=T.placement),T.rects&&(c=T.rects===!0?await s.getElementRects({
reference:e,floating:t,strategy:i
}
):T.rects),{
x:u,y:d
}
=Qp(c,h,l)),y=-1;
continue
}

}
return{
x:u,y:d,placement:h,strategy:i,middlewareData:p
}

}
;
async function N3(e,t){
var n;
t===void 0&&(t={

}
);
const{
x:r,y:i,platform:o,rects:s,elements:a,strategy:l
}
=e,{
boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:h=!1,padding:p=0
}
=os(t,e),v=I3(p),S=a[h?d==="floating"?"reference":"floating":d],g=Qa(await o.getClippingRect({
element:(n=await(o.isElement==null?void 0:o.isElement(S)))==null||n?S:S.contextElement||await(o.getDocumentElement==null?void 0:o.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:l
}
)),f=d==="floating"?{
...s.floating,x:r,y:i
}
:s.reference,m=await(o.getOffsetParent==null?void 0:o.getOffsetParent(a.floating)),w=await(o.isElement==null?void 0:o.isElement(m))?await(o.getScale==null?void 0:o.getScale(m))||{
x:1,y:1
}
:{
x:1,y:1
}
,T=Qa(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({
rect:f,offsetParent:m,strategy:l
}
):f);
return{
top:(g.top-T.top+v.top)/w.y,bottom:(T.bottom-g.bottom+v.bottom)/w.y,left:(g.left-T.left+v.left)/w.x,right:(T.right-g.right+v.right)/w.x
}

}
const oE=e=>({
name:"arrow",options:e,async fn(t){
const{
x:n,y:r,placement:i,rects:o,platform:s,elements:a,middlewareData:l
}
=t,{
element:c,padding:u=0
}
=os(e,t)||{

}
;
if(c==null)return{

}
;
const d=I3(u),h={
x:n,y:r
}
,p=Vf(i),v=Df(p),y=await s.getDimensions(c),S=p==="y",g=S?"top":"left",f=S?"bottom":"right",m=S?"clientHeight":"clientWidth",w=o.reference[v]+o.reference[p]-h[p]-o.floating[v],T=h[p]-o.reference[p],k=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c));
let C=k?k[m]:0;
(!C||!await(s.isElement==null?void 0:s.isElement(k)))&&(C=a.floating[m]||o.floating[v]);
const b=w/2-T/2,P=C/2-y[v]/2-1,R=Ti(d[g],P),L=Ti(d[f],P),M=R,O=C-y[v]-L,A=C/2-y[v]/2+b,j=cd(M,A,O),U=!l.arrow&&ss(i)!=null&&A!=j&&o.reference[v]/2-(A<M?R:L)-y[v]/2<0,B=U?A<M?A-M:A-O:0;
return{
[p]:h[p]+B,data:{
[p]:j,centerOffset:A-j-B,...U&&{
alignmentOffset:B
}

}
,reset:U
}

}

}
),sE=function(e){
return e===void 0&&(e={

}
),{
name:"flip",options:e,async fn(t){
var n,r;
const{
placement:i,middlewareData:o,rects:s,initialPlacement:a,platform:l,elements:c
}
=t,{
mainAxis:u=!0,crossAxis:d=!0,fallbackPlacements:h,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:v="none",flipAlignment:y=!0,...S
}
=os(e,t);
if((n=o.arrow)!=null&&n.alignmentOffset)return{

}
;
const g=Tr(i),f=Tr(a)===a,m=await(l.isRTL==null?void 0:l.isRTL(c.floating)),w=h||(f||!y?[qa(a)]:eE(a));
!h&&v!=="none"&&w.push(...nE(a,y,v,m));
const T=[a,...w],k=await N3(t,S),C=[];
let b=((r=o.flip)==null?void 0:r.overflows)||[];
if(u&&C.push(k[g]),d){
const M=ZT(i,s,m);
C.push(k[M[0]],k[M[1]])
}
if(b=[...b,{
placement:i,overflows:C
}
],!C.every(M=>M<=0)){
var P,R;
const M=(((P=o.flip)==null?void 0:P.index)||0)+1,O=T[M];
if(O)return{
data:{
index:M,overflows:b
}
,reset:{
placement:O
}

}
;
let A=(R=b.filter(j=>j.overflows[0]<=0).sort((j,U)=>j.overflows[1]-U.overflows[1])[0])==null?void 0:R.placement;
if(!A)switch(p){
case"bestFit":{
var L;
const j=(L=b.map(U=>[U.placement,U.overflows.filter(B=>B>0).reduce((B,_)=>B+_,0)]).sort((U,B)=>U[1]-B[1])[0])==null?void 0:L[0];
j&&(A=j);
break
}
case"initialPlacement":A=a;
break
}
if(i!==A)return{
reset:{
placement:A
}

}

}
return{

}

}

}

}
;
async function aE(e,t){
const{
placement:n,platform:r,elements:i
}
=e,o=await(r.isRTL==null?void 0:r.isRTL(i.floating)),s=Tr(n),a=ss(n),l=Ol(n)==="y",c=["left","top"].includes(s)?-1:1,u=o&&l?-1:1,d=os(t,e);
let{
mainAxis:h,crossAxis:p,alignmentAxis:v
}
=typeof d=="number"?{
mainAxis:d,crossAxis:0,alignmentAxis:null
}
:{
mainAxis:0,crossAxis:0,alignmentAxis:null,...d
}
;
return a&&typeof v=="number"&&(p=a==="end"?v*-1:v),l?{
x:p*u,y:h*c
}
:{
x:h*c,y:p*u
}

}
const lE=function(e){
return e===void 0&&(e=0),{
name:"offset",options:e,async fn(t){
const{
x:n,y:r
}
=t,i=await aE(t,e);
return{
x:n+i.x,y:r+i.y,data:i
}

}

}

}
,cE=function(e){
return e===void 0&&(e={

}
),{
name:"shift",options:e,async fn(t){
const{
x:n,y:r,placement:i
}
=t,{
mainAxis:o=!0,crossAxis:s=!1,limiter:a={
fn:S=>{
let{
x:g,y:f
}
=S;
return{
x:g,y:f
}

}

}
,...l
}
=os(e,t),c={
x:n,y:r
}
,u=await N3(t,l),d=Ol(Tr(i)),h=z3(d);
let p=c[h],v=c[d];
if(o){
const S=h==="y"?"top":"left",g=h==="y"?"bottom":"right",f=p+u[S],m=p-u[g];
p=cd(f,p,m)
}
if(s){
const S=d==="y"?"top":"left",g=d==="y"?"bottom":"right",f=v+u[S],m=v-u[g];
v=cd(f,v,m)
}
const y=a.fn({
...t,[h]:p,[d]:v
}
);
return{
...y,data:{
x:y.x-n,y:y.y-r
}

}

}

}

}
;
function Wn(e){
return j3(e)?(e.nodeName||"").toLowerCase():"#document"
}
function Qe(e){
var t;
return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window
}
function cn(e){
var t;
return(t=(j3(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement
}
function j3(e){
return e instanceof Node||e instanceof Qe(e).Node
}
function an(e){
return e instanceof Element||e instanceof Qe(e).Element
}
function Vt(e){
return e instanceof HTMLElement||e instanceof Qe(e).HTMLElement
}
function Jp(e){
return typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Qe(e).ShadowRoot
}
function as(e){
const{
overflow:t,overflowX:n,overflowY:r,display:i
}
=gt(e);
return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&!["inline","contents"].includes(i)
}
function uE(e){
return["table","td","th"].includes(Wn(e))
}
function Ff(e){
const t=Bf(),n=gt(e);
return n.transform!=="none"||n.perspective!=="none"||(n.containerType?n.containerType!=="normal":!1)||!t&&(n.backdropFilter?n.backdropFilter!=="none":!1)||!t&&(n.filter?n.filter!=="none":!1)||["transform","perspective","filter"].some(r=>(n.willChange||"").includes(r))||["paint","layout","strict","content"].some(r=>(n.contain||"").includes(r))
}
function dE(e){
let t=Ei(e);
for(;
Vt(t)&&!Rl(t);
){
if(Ff(t))return t;
t=Ei(t)
}
return null
}
function Bf(){
return typeof CSS>"u"||!CSS.supports?!1:CSS.supports("-webkit-backdrop-filter","none")
}
function Rl(e){
return["html","body","#document"].includes(Wn(e))
}
function gt(e){
return Qe(e).getComputedStyle(e)
}
function _l(e){
return an(e)?{
scrollLeft:e.scrollLeft,scrollTop:e.scrollTop
}
:{
scrollLeft:e.pageXOffset,scrollTop:e.pageYOffset
}

}
function Ei(e){
if(Wn(e)==="html")return e;
const t=e.assignedSlot||e.parentNode||Jp(e)&&e.host||cn(e);
return Jp(t)?t.host:t
}
function D3(e){
const t=Ei(e);
return Rl(t)?e.ownerDocument?e.ownerDocument.body:e.body:Vt(t)&&as(t)?t:D3(t)
}
function Wo(e,t,n){
var r;
t===void 0&&(t=[]),n===void 0&&(n=!0);
const i=D3(e),o=i===((r=e.ownerDocument)==null?void 0:r.body),s=Qe(i);
return o?t.concat(s,s.visualViewport||[],as(i)?i:[],s.frameElement&&n?Wo(s.frameElement):[]):t.concat(i,Wo(i,[],n))
}
function V3(e){
const t=gt(e);
let n=parseFloat(t.width)||0,r=parseFloat(t.height)||0;
const i=Vt(e),o=i?e.offsetWidth:n,s=i?e.offsetHeight:r,a=Xa(n)!==o||Xa(r)!==s;
return a&&(n=o,r=s),{
width:n,height:r,$:a
}

}
function $f(e){
return an(e)?e:e.contextElement
}
function di(e){
const t=$f(e);
if(!Vt(t))return Un(1);
const n=t.getBoundingClientRect(),{
width:r,height:i,$:o
}
=V3(t);
let s=(o?Xa(n.width):n.width)/r,a=(o?Xa(n.height):n.height)/i;
return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{
x:s,y:a
}

}
const fE=Un(0);
function F3(e){
const t=Qe(e);
return!Bf()||!t.visualViewport?fE:{
x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop
}

}
function pE(e,t,n){
return t===void 0&&(t=!1),!n||t&&n!==Qe(e)?!1:t
}
function Er(e,t,n,r){
t===void 0&&(t=!1),n===void 0&&(n=!1);
const i=e.getBoundingClientRect(),o=$f(e);
let s=Un(1);
t&&(r?an(r)&&(s=di(r)):s=di(e));
const a=pE(o,n,r)?F3(o):Un(0);
let l=(i.left+a.x)/s.x,c=(i.top+a.y)/s.y,u=i.width/s.x,d=i.height/s.y;
if(o){
const h=Qe(o),p=r&&an(r)?Qe(r):r;
let v=h.frameElement;
for(;
v&&r&&p!==h;
){
const y=di(v),S=v.getBoundingClientRect(),g=gt(v),f=S.left+(v.clientLeft+parseFloat(g.paddingLeft))*y.x,m=S.top+(v.clientTop+parseFloat(g.paddingTop))*y.y;
l*=y.x,c*=y.y,u*=y.x,d*=y.y,l+=f,c+=m,v=Qe(v).frameElement
}

}
return Qa({
width:u,height:d,x:l,y:c
}
)
}
function hE(e){
let{
rect:t,offsetParent:n,strategy:r
}
=e;
const i=Vt(n),o=cn(n);
if(n===o)return t;
let s={
scrollLeft:0,scrollTop:0
}
,a=Un(1);
const l=Un(0);
if((i||!i&&r!=="fixed")&&((Wn(n)!=="body"||as(o))&&(s=_l(n)),Vt(n))){
const c=Er(n);
a=di(n),l.x=c.x+n.clientLeft,l.y=c.y+n.clientTop
}
return{
width:t.width*a.x,height:t.height*a.y,x:t.x*a.x-s.scrollLeft*a.x+l.x,y:t.y*a.y-s.scrollTop*a.y+l.y
}

}
function mE(e){
return Array.from(e.getClientRects())
}
function B3(e){
return Er(cn(e)).left+_l(e).scrollLeft
}
function gE(e){
const t=cn(e),n=_l(e),r=e.ownerDocument.body,i=hr(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),o=hr(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight);
let s=-n.scrollLeft+B3(e);
const a=-n.scrollTop;
return gt(r).direction==="rtl"&&(s+=hr(t.clientWidth,r.clientWidth)-i),{
width:i,height:o,x:s,y:a
}

}
function vE(e,t){
const n=Qe(e),r=cn(e),i=n.visualViewport;
let o=r.clientWidth,s=r.clientHeight,a=0,l=0;
if(i){
o=i.width,s=i.height;
const c=Bf();
(!c||c&&t==="fixed")&&(a=i.offsetLeft,l=i.offsetTop)
}
return{
width:o,height:s,x:a,y:l
}

}
function yE(e,t){
const n=Er(e,!0,t==="fixed"),r=n.top+e.clientTop,i=n.left+e.clientLeft,o=Vt(e)?di(e):Un(1),s=e.clientWidth*o.x,a=e.clientHeight*o.y,l=i*o.x,c=r*o.y;
return{
width:s,height:a,x:l,y:c
}

}
function Zp(e,t,n){
let r;
if(t==="viewport")r=vE(e,n);
else if(t==="document")r=gE(cn(e));
else if(an(t))r=yE(t,n);
else{
const i=F3(e);
r={
...t,x:t.x-i.x,y:t.y-i.y
}

}
return Qa(r)
}
function $3(e,t){
const n=Ei(e);
return n===t||!an(n)||Rl(n)?!1:gt(n).position==="fixed"||$3(n,t)
}
function wE(e,t){
const n=t.get(e);
if(n)return n;
let r=Wo(e,[],!1).filter(a=>an(a)&&Wn(a)!=="body"),i=null;
const o=gt(e).position==="fixed";
let s=o?Ei(e):e;
for(;
an(s)&&!Rl(s);
){
const a=gt(s),l=Ff(s);
!l&&a.position==="fixed"&&(i=null),(o?!l&&!i:!l&&a.position==="static"&&!!i&&["absolute","fixed"].includes(i.position)||as(s)&&!l&&$3(e,s))?r=r.filter(u=>u!==s):i=a,s=Ei(s)
}
return t.set(e,r),r
}
function xE(e){
let{
element:t,boundary:n,rootBoundary:r,strategy:i
}
=e;
const s=[...n==="clippingAncestors"?wE(t,this._c):[].concat(n),r],a=s[0],l=s.reduce((c,u)=>{
const d=Zp(t,u,i);
return c.top=hr(d.top,c.top),c.right=Ti(d.right,c.right),c.bottom=Ti(d.bottom,c.bottom),c.left=hr(d.left,c.left),c
}
,Zp(t,a,i));
return{
width:l.right-l.left,height:l.bottom-l.top,x:l.left,y:l.top
}

}
function SE(e){
return V3(e)
}
function TE(e,t,n){
const r=Vt(t),i=cn(t),o=n==="fixed",s=Er(e,!0,o,t);
let a={
scrollLeft:0,scrollTop:0
}
;
const l=Un(0);
if(r||!r&&!o)if((Wn(t)!=="body"||as(i))&&(a=_l(t)),r){
const c=Er(t,!0,o,t);
l.x=c.x+t.clientLeft,l.y=c.y+t.clientTop
}
else i&&(l.x=B3(i));
return{
x:s.left+a.scrollLeft-l.x,y:s.top+a.scrollTop-l.y,width:s.width,height:s.height
}

}
function eh(e,t){
return!Vt(e)||gt(e).position==="fixed"?null:t?t(e):e.offsetParent
}
function H3(e,t){
const n=Qe(e);
if(!Vt(e))return n;
let r=eh(e,t);
for(;
r&&uE(r)&&gt(r).position==="static";
)r=eh(r,t);
return r&&(Wn(r)==="html"||Wn(r)==="body"&&gt(r).position==="static"&&!Ff(r))?n:r||dE(e)||n
}
const EE=async function(e){
let{
reference:t,floating:n,strategy:r
}
=e;
const i=this.getOffsetParent||H3,o=this.getDimensions;
return{
reference:TE(t,await i(n),r),floating:{
x:0,y:0,...await o(n)
}

}

}
;
function CE(e){
return gt(e).direction==="rtl"
}
const bE={
convertOffsetParentRelativeRectToViewportRelativeRect:hE,getDocumentElement:cn,getClippingRect:xE,getOffsetParent:H3,getElementRects:EE,getClientRects:mE,getDimensions:SE,getScale:di,isElement:an,isRTL:CE
}
;
function PE(e,t){
let n=null,r;
const i=cn(e);
function o(){
clearTimeout(r),n&&n.disconnect(),n=null
}
function s(a,l){
a===void 0&&(a=!1),l===void 0&&(l=1),o();
const{
left:c,top:u,width:d,height:h
}
=e.getBoundingClientRect();
if(a||t(),!d||!h)return;
const p=Fs(u),v=Fs(i.clientWidth-(c+d)),y=Fs(i.clientHeight-(u+h)),S=Fs(c),f={
rootMargin:-p+"px "+-v+"px "+-y+"px "+-S+"px",threshold:hr(0,Ti(1,l))||1
}
;
let m=!0;
function w(T){
const k=T[0].intersectionRatio;
if(k!==l){
if(!m)return s();
k?s(!1,k):r=setTimeout(()=>{
s(!1,1e-7)
}
,100)
}
m=!1
}
try{
n=new IntersectionObserver(w,{
...f,root:i.ownerDocument
}
)
}
catch{
n=new IntersectionObserver(w,f)
}
n.observe(e)
}
return s(!0),o
}
function kE(e,t,n,r){
r===void 0&&(r={

}
);
const{
ancestorScroll:i=!0,ancestorResize:o=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1
}
=r,c=$f(e),u=i||o?[...c?Wo(c):[],...Wo(t)]:[];
u.forEach(g=>{
i&&g.addEventListener("scroll",n,{
passive:!0
}
),o&&g.addEventListener("resize",n)
}
);
const d=c&&a?PE(c,n):null;
let h=-1,p=null;
s&&(p=new ResizeObserver(g=>{
let[f]=g;
f&&f.target===c&&p&&(p.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{
p&&p.observe(t)
}
)),n()
}
),c&&!l&&p.observe(c),p.observe(t));
let v,y=l?Er(e):null;
l&&S();
function S(){
const g=Er(e);
y&&(g.x!==y.x||g.y!==y.y||g.width!==y.width||g.height!==y.height)&&n(),y=g,v=requestAnimationFrame(S)
}
return n(),()=>{
u.forEach(g=>{
i&&g.removeEventListener("scroll",n),o&&g.removeEventListener("resize",n)
}
),d&&d(),p&&p.disconnect(),p=null,l&&cancelAnimationFrame(v)
}

}
const th=(e,t,n)=>{
const r=new Map,i={
platform:bE,...n
}
,o={
...i.platform,_c:r
}
;
return iE(e,t,{
...i,platform:o
}
)
}
;
var U3={
exports:{

}

}
;
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/(function(e){
(function(){
var t={

}
.hasOwnProperty;
function n(){
for(var r=[],i=0;
i<arguments.length;
i++){
var o=arguments[i];
if(o){
var s=typeof o;
if(s==="string"||s==="number")r.push(o);
else if(Array.isArray(o)){
if(o.length){
var a=n.apply(null,o);
a&&r.push(a)
}

}
else if(s==="object"){
if(o.toString!==Object.prototype.toString&&!o.toString.toString().includes("[native code]")){
r.push(o.toString());
continue
}
for(var l in o)t.call(o,l)&&o[l]&&r.push(l)
}

}

}
return r.join(" ")
}
e.exports?(n.default=n,e.exports=n):window.classNames=n
}
)()
}
)(U3);
var LE=U3.exports;
const nh=Go(LE);
/*
* React Tooltip
* {
@link https://github.com/ReactTooltip/react-tooltip
}

* @copyright ReactTooltip Team
* @license MIT
*/const AE="react-tooltip-core-styles",ME="react-tooltip-base-styles",rh={
core:!1,base:!1
}
;
function ih({
css:e,id:t=ME,type:n="base",ref:r
}
){
var i,o;
if(!e||typeof document>"u"||rh[n]||n==="core"&&typeof process<"u"&&(!((i=process==null?void 0:process.env)===null||i===void 0)&&i.REACT_TOOLTIP_DISABLE_CORE_STYLES)||n!=="base"&&typeof process<"u"&&(!((o=process==null?void 0:process.env)===null||o===void 0)&&o.REACT_TOOLTIP_DISABLE_BASE_STYLES))return;
n==="core"&&(t=AE),r||(r={

}
);
const{
insertAt:s
}
=r;
if(document.getElementById(t))return void console.warn(`[react-tooltip] Element with id '${
t
}
' already exists. Call \`removeStyle()\` first`);
const a=document.head||document.getElementsByTagName("head")[0],l=document.createElement("style");
l.id=t,l.type="text/css",s==="top"&&a.firstChild?a.insertBefore(l,a.firstChild):a.appendChild(l),l.styleSheet?l.styleSheet.cssText=e:l.appendChild(document.createTextNode(e)),rh[n]=!0
}
const oh=(e,t,n)=>{
let r=null;
return function(...i){
const o=()=>{
r=null,n||e.apply(this,i)
}
;
n&&!r&&(e.apply(this,i),r=setTimeout(o,t)),n||(r&&clearTimeout(r),r=setTimeout(o,t))
}

}
,OE="DEFAULT_TOOLTIP_ID",RE={
anchorRefs:new Set,activeAnchor:{
current:null
}
,attach:()=>{

}
,detach:()=>{

}
,setActiveAnchor:()=>{

}

}
,_E=x.createContext({
getTooltipData:()=>RE
}
);
function W3(e=OE){
return x.useContext(_E).getTooltipData(e)
}
const zE=typeof window<"u"?x.useLayoutEffect:x.useEffect,IE=e=>{
if(!(e instanceof HTMLElement||e instanceof SVGElement))return!1;
const t=getComputedStyle(e);
return["overflow","overflow-x","overflow-y"].some(n=>{
const r=t.getPropertyValue(n);
return r==="auto"||r==="scroll"
}
)
}
,sh=e=>{
if(!e)return null;
let t=e.parentElement;
for(;
t;
){
if(IE(t))return t;
t=t.parentElement
}
return document.scrollingElement||document.documentElement
}
,ah=async({
elementReference:e=null,tooltipReference:t=null,tooltipArrowReference:n=null,place:r="top",offset:i=10,strategy:o="absolute",middlewares:s=[lE(Number(i)),sE(),cE({
padding:5
}
)],border:a
}
)=>{
if(!e)return{
tooltipStyles:{

}
,tooltipArrowStyles:{

}
,place:r
}
;
if(t===null)return{
tooltipStyles:{

}
,tooltipArrowStyles:{

}
,place:r
}
;
const l=s;
return n?(l.push(oE({
element:n,padding:5
}
)),th(e,t,{
placement:r,strategy:o,middleware:l
}
).then(({
x:c,y:u,placement:d,middlewareData:h
}
)=>{
var p,v;
const y={
left:`${
c
}
px`,top:`${
u
}
px`,border:a
}
,{
x:S,y:g
}
=(p=h.arrow)!==null&&p!==void 0?p:{
x:0,y:0
}
,f=(v={
top:"bottom",right:"left",bottom:"top",left:"right"
}
[d.split("-")[0]])!==null&&v!==void 0?v:"bottom",m=a&&{
borderBottom:a,borderRight:a
}
;
let w=0;
if(a){
const T=`${
a
}
`.match(/(\d+)px/);
w=T!=null&&T[1]?Number(T[1]):1
}
return{
tooltipStyles:y,tooltipArrowStyles:{
left:S!=null?`${
S
}
px`:"",top:g!=null?`${
g
}
px`:"",right:"",bottom:"",...m,[f]:`-${
4+w
}
px`
}
,place:d
}

}
)):th(e,t,{
placement:"bottom",strategy:o,middleware:l
}
).then(({
x:c,y:u,placement:d
}
)=>({
tooltipStyles:{
left:`${
c
}
px`,top:`${
u
}
px`
}
,tooltipArrowStyles:{

}
,place:d
}
))
}
;
var NE="core-styles-module_tooltip__3vRRp",jE="core-styles-module_fixed__pcSol",DE="core-styles-module_arrow__cvMwQ",VE="core-styles-module_noArrow__xock6",FE="core-styles-module_clickable__ZuTTB",BE="core-styles-module_show__Nt9eE",Dc={
tooltip:"styles-module_tooltip__mnnfp",arrow:"styles-module_arrow__K0L3T",dark:"styles-module_dark__xNqje",light:"styles-module_light__Z6W-X",success:"styles-module_success__A2AKt",warning:"styles-module_warning__SCK0X",error:"styles-module_error__JvumD",info:"styles-module_info__BWdHW"
}
;
const $E=({
id:e,className:t,classNameArrow:n,variant:r="dark",anchorId:i,anchorSelect:o,place:s="top",offset:a=10,events:l=["hover"],openOnClick:c=!1,positionStrategy:u="absolute",middlewares:d,wrapper:h,delayShow:p=0,delayHide:v=0,float:y=!1,hidden:S=!1,noArrow:g=!1,clickable:f=!1,closeOnEsc:m=!1,closeOnScroll:w=!1,closeOnResize:T=!1,style:k,position:C,afterShow:b,afterHide:P,content:R,contentWrapperRef:L,isOpen:M,setIsOpen:O,activeAnchor:A,setActiveAnchor:j,border:U,opacity:B,arrowColor:_
}
)=>{
const z=x.useRef(null),F=x.useRef(null),$=x.useRef(null),K=x.useRef(null),[Ve,Oe]=x.useState(s),[rt,we]=x.useState({

}
),[it,Or]=x.useState({

}
),[Re,Ft]=x.useState(!1),[Ge,Bt]=x.useState(!1),un=x.useRef(!1),Li=x.useRef(null),{
anchorRefs:Ai,setActiveAnchor:ls
}
=W3(e),Rr=x.useRef(!1),[dn,Mi]=x.useState([]),qn=x.useRef(!1),_r=c||l.includes("click");
zE(()=>(qn.current=!0,()=>{
qn.current=!1
}
),[]),x.useEffect(()=>{
if(!Re){
const V=setTimeout(()=>{
Bt(!1)
}
,150);
return()=>{
clearTimeout(V)
}

}
return()=>null
}
,[Re]);
const kt=V=>{
qn.current&&(V&&Bt(!0),setTimeout(()=>{
qn.current&&(O==null||O(V),M===void 0&&Ft(V))
}
,10))
}
;
x.useEffect(()=>{
if(M===void 0)return()=>null;
M&&Bt(!0);
const V=setTimeout(()=>{
Ft(M)
}
,10);
return()=>{
clearTimeout(V)
}

}
,[M]),x.useEffect(()=>{
Re!==un.current&&(un.current=Re,Re?b==null||b():P==null||P())
}
,[Re]);
const zr=(V=v)=>{
K.current&&clearTimeout(K.current),K.current=setTimeout(()=>{
Rr.current||kt(!1)
}
,V)
}
,fn=V=>{
var Y;
if(!V)return;
const D=(Y=V.currentTarget)!==null&&Y!==void 0?Y:V.target;
if(!(D!=null&&D.isConnected))return j(null),void ls({
current:null
}
);
p?($.current&&clearTimeout($.current),$.current=setTimeout(()=>{
kt(!0)
}
,p)):kt(!0),j(D),ls({
current:D
}
),K.current&&clearTimeout(K.current)
}
,cs=()=>{
f?zr(v||100):v?zr():kt(!1),$.current&&clearTimeout($.current)
}
,Oi=({
x:V,y:Y
}
)=>{
ah({
place:s,offset:a,elementReference:{
getBoundingClientRect:()=>({
x:V,y:Y,width:0,height:0,top:Y,left:V,right:V,bottom:Y
}
)
}
,tooltipReference:z.current,tooltipArrowReference:F.current,strategy:u,middlewares:d,border:U
}
).then(D=>{
Object.keys(D.tooltipStyles).length&&we(D.tooltipStyles),Object.keys(D.tooltipArrowStyles).length&&Or(D.tooltipArrowStyles),Oe(D.place)
}
)
}
,us=V=>{
if(!V)return;
const Y=V,D={
x:Y.clientX,y:Y.clientY
}
;
Oi(D),Li.current=D
}
,ds=V=>{
fn(V),v&&zr()
}
,Ri=V=>{
var Y;
[document.querySelector(`[id='${
i
}
']`),...dn].some(D=>D==null?void 0:D.contains(V.target))||!((Y=z.current)===null||Y===void 0)&&Y.contains(V.target)||(kt(!1),$.current&&clearTimeout($.current))
}
,_i=oh(fn,50,!0),Qn=oh(cs,50,!0),pn=x.useCallback(()=>{
C?Oi(C):y?Li.current&&Oi(Li.current):ah({
place:s,offset:a,elementReference:A,tooltipReference:z.current,tooltipArrowReference:F.current,strategy:u,middlewares:d,border:U
}
).then(V=>{
qn.current&&(Object.keys(V.tooltipStyles).length&&we(V.tooltipStyles),Object.keys(V.tooltipArrowStyles).length&&Or(V.tooltipArrowStyles),Oe(V.place))
}
)
}
,[Re,A,R,k,s,a,u,C,y]);
x.useEffect(()=>{
var V,Y;
const D=new Set(Ai);
dn.forEach(Ht=>{
D.add({
current:Ht
}
)
}
);
const X=document.querySelector(`[id='${
i
}
']`);
X&&D.add({
current:X
}
);
const ee=()=>{
kt(!1)
}
,_e=sh(A),be=sh(z.current);
w&&(window.addEventListener("scroll",ee),_e==null||_e.addEventListener("scroll",ee),be==null||be.addEventListener("scroll",ee));
let Lt=null;
T?window.addEventListener("resize",ee):A&&z.current&&(Lt=kE(A,z.current,pn,{
ancestorResize:!0,elementResize:!0,layoutShift:!0
}
));
const Ii=Ht=>{
Ht.key==="Escape"&&kt(!1)
}
;
m&&window.addEventListener("keydown",Ii);
const $t=[];
_r?(window.addEventListener("click",Ri),$t.push({
event:"click",listener:ds
}
)):($t.push({
event:"mouseenter",listener:_i
}
,{
event:"mouseleave",listener:Qn
}
,{
event:"focus",listener:_i
}
,{
event:"blur",listener:Qn
}
),y&&$t.push({
event:"mousemove",listener:us
}
));
const fs=()=>{
Rr.current=!0
}
,Hf=()=>{
Rr.current=!1,cs()
}
;
return f&&!_r&&((V=z.current)===null||V===void 0||V.addEventListener("mouseenter",fs),(Y=z.current)===null||Y===void 0||Y.addEventListener("mouseleave",Hf)),$t.forEach(({
event:Ht,listener:Ni
}
)=>{
D.forEach(zl=>{
var ji;
(ji=zl.current)===null||ji===void 0||ji.addEventListener(Ht,Ni)
}
)
}
),()=>{
var Ht,Ni;
w&&(window.removeEventListener("scroll",ee),_e==null||_e.removeEventListener("scroll",ee),be==null||be.removeEventListener("scroll",ee)),T?window.removeEventListener("resize",ee):Lt==null||Lt(),_r&&window.removeEventListener("click",Ri),m&&window.removeEventListener("keydown",Ii),f&&!_r&&((Ht=z.current)===null||Ht===void 0||Ht.removeEventListener("mouseenter",fs),(Ni=z.current)===null||Ni===void 0||Ni.removeEventListener("mouseleave",Hf)),$t.forEach(({
event:zl,listener:ji
}
)=>{
D.forEach(K3=>{
var Il;
(Il=K3.current)===null||Il===void 0||Il.removeEventListener(zl,ji)
}
)
}
)
}

}
,[A,pn,Ge,Ai,dn,m,l]),x.useEffect(()=>{
let V=o??"";
!V&&e&&(V=`[data-tooltip-id='${
e
}
']`);
const Y=new MutationObserver(D=>{
const X=[];
D.forEach(ee=>{
if(ee.type==="attributes"&&ee.attributeName==="data-tooltip-id"&&ee.target.getAttribute("data-tooltip-id")===e&&X.push(ee.target),ee.type==="childList"&&(A&&[...ee.removedNodes].some(_e=>{
var be;
return!!(!((be=_e==null?void 0:_e.contains)===null||be===void 0)&&be.call(_e,A))&&(Bt(!1),kt(!1),j(null),$.current&&clearTimeout($.current),K.current&&clearTimeout(K.current),!0)
}
),V))try{
const _e=[...ee.addedNodes].filter(be=>be.nodeType===1);
X.push(..._e.filter(be=>be.matches(V))),X.push(..._e.flatMap(be=>[...be.querySelectorAll(V)]))
}
catch{

}

}
),X.length&&Mi(ee=>[...ee,...X])
}
);
return Y.observe(document.body,{
childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-tooltip-id"]
}
),()=>{
Y.disconnect()
}

}
,[e,o,A]),x.useEffect(()=>{
pn()
}
,[pn]),x.useEffect(()=>{
if(!(L!=null&&L.current))return()=>null;
const V=new ResizeObserver(()=>{
pn()
}
);
return V.observe(L.current),()=>{
V.disconnect()
}

}
,[R,L==null?void 0:L.current]),x.useEffect(()=>{
var V;
const Y=document.querySelector(`[id='${
i
}
']`),D=[...dn,Y];
A&&D.includes(A)||j((V=dn[0])!==null&&V!==void 0?V:Y)
}
,[i,dn,A]),x.useEffect(()=>()=>{
$.current&&clearTimeout($.current),K.current&&clearTimeout(K.current)
}
,[]),x.useEffect(()=>{
let V=o;
if(!V&&e&&(V=`[data-tooltip-id='${
e
}
']`),V)try{
const Y=Array.from(document.querySelectorAll(V));
Mi(Y)
}
catch{
Mi([])
}

}
,[e,o]);
const zi=!S&&R&&Re&&Object.keys(rt).length>0;
return Ge?N.createElement(h,{
id:e,role:"tooltip",className:nh("react-tooltip",NE,Dc.tooltip,Dc[r],t,`react-tooltip__place-${
Ve
}
`,{
"react-tooltip__show":zi,[BE]:zi,[jE]:u==="fixed",[FE]:f
}
),style:{
...k,...rt,opacity:B!==void 0&&zi?B:void 0
}
,ref:z
}
,R,N.createElement(h,{
className:nh("react-tooltip-arrow",DE,Dc.arrow,n,{
[VE]:g
}
),style:{
...it,background:_?`linear-gradient(to right bottom, transparent 50%, ${
_
}
 50%)`:void 0
}
,ref:F
}
)):null
}
,HE=({
content:e
}
)=>N.createElement("span",{
dangerouslySetInnerHTML:{
__html:e
}

}
),UE=({
id:e,anchorId:t,anchorSelect:n,content:r,html:i,render:o,className:s,classNameArrow:a,variant:l="dark",place:c="top",offset:u=10,wrapper:d="div",children:h=null,events:p=["hover"],openOnClick:v=!1,positionStrategy:y="absolute",middlewares:S,delayShow:g=0,delayHide:f=0,float:m=!1,hidden:w=!1,noArrow:T=!1,clickable:k=!1,closeOnEsc:C=!1,closeOnScroll:b=!1,closeOnResize:P=!1,style:R,position:L,isOpen:M,disableStyleInjection:O=!1,border:A,opacity:j,arrowColor:U,setIsOpen:B,afterShow:_,afterHide:z
}
)=>{
const[F,$]=x.useState(r),[K,Ve]=x.useState(i),[Oe,rt]=x.useState(c),[we,it]=x.useState(l),[Or,Re]=x.useState(u),[Ft,Ge]=x.useState(g),[Bt,un]=x.useState(f),[Li,Ai]=x.useState(m),[ls,Rr]=x.useState(w),[dn,Mi]=x.useState(d),[qn,_r]=x.useState(p),[kt,zr]=x.useState(y),[fn,cs]=x.useState(null),Oi=x.useRef(O),{
anchorRefs:us,activeAnchor:ds
}
=W3(e),Ri=V=>V==null?void 0:V.getAttributeNames().reduce((Y,D)=>{
var X;
return D.startsWith("data-tooltip-")&&(Y[D.replace(/^data-tooltip-/,"")]=(X=V==null?void 0:V.getAttribute(D))!==null&&X!==void 0?X:null),Y
}
,{

}
),_i=V=>{
const Y={
place:D=>{
var X;
rt((X=D)!==null&&X!==void 0?X:c)
}
,content:D=>{
$(D??r)
}
,html:D=>{
Ve(D??i)
}
,variant:D=>{
var X;
it((X=D)!==null&&X!==void 0?X:l)
}
,offset:D=>{
Re(D===null?u:Number(D))
}
,wrapper:D=>{
var X;
Mi((X=D)!==null&&X!==void 0?X:d)
}
,events:D=>{
const X=D==null?void 0:D.split(" ");
_r(X??p)
}
,"position-strategy":D=>{
var X;
zr((X=D)!==null&&X!==void 0?X:y)
}
,"delay-show":D=>{
Ge(D===null?g:Number(D))
}
,"delay-hide":D=>{
un(D===null?f:Number(D))
}
,float:D=>{
Ai(D===null?m:D==="true")
}
,hidden:D=>{
Rr(D===null?w:D==="true")
}

}
;
Object.values(Y).forEach(D=>D(null)),Object.entries(V).forEach(([D,X])=>{
var ee;
(ee=Y[D])===null||ee===void 0||ee.call(Y,X)
}
)
}
;
x.useEffect(()=>{
$(r)
}
,[r]),x.useEffect(()=>{
Ve(i)
}
,[i]),x.useEffect(()=>{
rt(c)
}
,[c]),x.useEffect(()=>{
it(l)
}
,[l]),x.useEffect(()=>{
Re(u)
}
,[u]),x.useEffect(()=>{
Ge(g)
}
,[g]),x.useEffect(()=>{
un(f)
}
,[f]),x.useEffect(()=>{
Ai(m)
}
,[m]),x.useEffect(()=>{
Rr(w)
}
,[w]),x.useEffect(()=>{
zr(y)
}
,[y]),x.useEffect(()=>{
Oi.current!==O&&console.warn("[react-tooltip] Do not change `disableStyleInjection` dynamically.")
}
,[O]),x.useEffect(()=>{
typeof window<"u"&&window.dispatchEvent(new CustomEvent("react-tooltip-inject-styles",{
detail:{
disableCore:O==="core",disableBase:O
}

}
))
}
,[]),x.useEffect(()=>{
var V;
const Y=new Set(us);
let D=n;
if(!D&&e&&(D=`[data-tooltip-id='${
e
}
']`),D)try{
document.querySelectorAll(D).forEach(Lt=>{
Y.add({
current:Lt
}
)
}
)
}
catch{
console.warn(`[react-tooltip] "${
D
}
" is not a valid CSS selector`)
}
const X=document.querySelector(`[id='${
t
}
']`);
if(X&&Y.add({
current:X
}
),!Y.size)return()=>null;
const ee=(V=fn??X)!==null&&V!==void 0?V:ds.current,_e=new MutationObserver(Lt=>{
Lt.forEach(Ii=>{
var $t;
if(!ee||Ii.type!=="attributes"||!(!(($t=Ii.attributeName)===null||$t===void 0)&&$t.startsWith("data-tooltip-")))return;
const fs=Ri(ee);
_i(fs)
}
)
}
),be={
attributes:!0,childList:!1,subtree:!1
}
;
if(ee){
const Lt=Ri(ee);
_i(Lt),_e.observe(ee,be)
}
return()=>{
_e.disconnect()
}

}
,[us,ds,fn,t,n]),x.useEffect(()=>{
R!=null&&R.border&&console.warn("[react-tooltip] Do not set `style.border`. Use `border` prop instead."),A&&!CSS.supports("border",`${
A
}
`)&&console.warn(`[react-tooltip] "${
A
}
" is not a valid \`border\`.`),R!=null&&R.opacity&&console.warn("[react-tooltip] Do not set `style.opacity`. Use `opacity` prop instead."),j&&!CSS.supports("opacity",`${
j
}
`)&&console.warn(`[react-tooltip] "${
j
}
" is not a valid \`opacity\`.`)
}
,[]);
let Qn=h;
const pn=x.useRef(null);
if(o){
const V=o({
content:F??null,activeAnchor:fn
}
);
Qn=V?N.createElement("div",{
ref:pn,className:"react-tooltip-content-wrapper"
}
,V):null
}
else F&&(Qn=F);
K&&(Qn=N.createElement(HE,{
content:K
}
));
const zi={
id:e,anchorId:t,anchorSelect:n,className:s,classNameArrow:a,content:Qn,contentWrapperRef:pn,place:Oe,variant:we,offset:Or,wrapper:dn,events:qn,openOnClick:v,positionStrategy:kt,middlewares:S,delayShow:Ft,delayHide:Bt,float:Li,hidden:ls,noArrow:T,clickable:k,closeOnEsc:C,closeOnScroll:b,closeOnResize:P,style:R,position:L,isOpen:M,border:A,opacity:j,arrowColor:U,setIsOpen:B,afterShow:_,afterHide:z,activeAnchor:fn,setActiveAnchor:V=>cs(V)
}
;
return N.createElement($E,{
...zi
}
)
}
;
typeof window<"u"&&window.addEventListener("react-tooltip-inject-styles",e=>{
e.detail.disableCore||ih({
css:":root{
--rt-color-white:#fff;
--rt-color-dark:#222;
--rt-color-success:#8dc572;
--rt-color-error:#be6464;
--rt-color-warning:#f0ad4e;
--rt-color-info:#337ab7;
--rt-opacity:0.9
}
.core-styles-module_tooltip__3vRRp{
visibility:hidden;
position:absolute;
top:0;
left:0;
pointer-events:none;
opacity:0;
transition:opacity 0.3s ease-out;
will-change:opacity,visibility
}
.core-styles-module_fixed__pcSol{
position:fixed
}
.core-styles-module_arrow__cvMwQ{
position:absolute;
background:inherit
}
.core-styles-module_noArrow__xock6{
display:none
}
.core-styles-module_clickable__ZuTTB{
pointer-events:auto
}
.core-styles-module_show__Nt9eE{
visibility:visible;
opacity:var(--rt-opacity)
}
",type:"core"
}
),e.detail.disableBase||ih({
css:`
.styles-module_tooltip__mnnfp{
padding:8px 16px;
border-radius:3px;
font-size:90%;
width:max-content
}
.styles-module_arrow__K0L3T{
width:8px;
height:8px
}
[class*='react-tooltip__place-top']>.styles-module_arrow__K0L3T{
transform:rotate(45deg)
}
[class*='react-tooltip__place-right']>.styles-module_arrow__K0L3T{
transform:rotate(135deg)
}
[class*='react-tooltip__place-bottom']>.styles-module_arrow__K0L3T{
transform:rotate(225deg)
}
[class*='react-tooltip__place-left']>.styles-module_arrow__K0L3T{
transform:rotate(315deg)
}
.styles-module_dark__xNqje{
background:var(--rt-color-dark);
color:var(--rt-color-white)
}
.styles-module_light__Z6W-X{
background-color:var(--rt-color-white);
color:var(--rt-color-dark)
}
.styles-module_success__A2AKt{
background-color:var(--rt-color-success);
color:var(--rt-color-white)
}
.styles-module_warning__SCK0X{
background-color:var(--rt-color-warning);
color:var(--rt-color-white)
}
.styles-module_error__JvumD{
background-color:var(--rt-color-error);
color:var(--rt-color-white)
}
.styles-module_info__BWdHW{
background-color:var(--rt-color-info);
color:var(--rt-color-white)
}
`,type:"base"
}
)
}
);
var dd=new Map,Bs=new WeakMap,lh=0,WE=void 0;
function GE(e){
return e?(Bs.has(e)||(lh+=1,Bs.set(e,lh.toString())),Bs.get(e)):"0"
}
function KE(e){
return Object.keys(e).sort().filter(t=>e[t]!==void 0).map(t=>`${
t
}
_${
t==="root"?GE(e.root):e[t]
}
`).toString()
}
function YE(e){
let t=KE(e),n=dd.get(t);
if(!n){
const r=new Map;
let i;
const o=new IntersectionObserver(s=>{
s.forEach(a=>{
var l;
const c=a.isIntersecting&&i.some(u=>a.intersectionRatio>=u);
e.trackVisibility&&typeof a.isVisible>"u"&&(a.isVisible=c),(l=r.get(a.target))==null||l.forEach(u=>{
u(c,a)
}
)
}
)
}
,e);
i=o.thresholds||(Array.isArray(e.threshold)?e.threshold:[e.threshold||0]),n={
id:t,observer:o,elements:r
}
,dd.set(t,n)
}
return n
}
function XE(e,t,n={

}
,r=WE){
if(typeof window.IntersectionObserver>"u"&&r!==void 0){
const l=e.getBoundingClientRect();
return t(r,{
isIntersecting:r,target:e,intersectionRatio:typeof n.threshold=="number"?n.threshold:0,time:0,boundingClientRect:l,intersectionRect:l,rootBounds:l
}
),()=>{

}

}
const{
id:i,observer:o,elements:s
}
=YE(n);
let a=s.get(e)||[];
return s.has(e)||s.set(e,a),a.push(t),o.observe(e),function(){
a.splice(a.indexOf(t),1),a.length===0&&(s.delete(e),o.unobserve(e)),s.size===0&&(o.disconnect(),dd.delete(i))
}

}
function qE({
threshold:e,delay:t,trackVisibility:n,rootMargin:r,root:i,triggerOnce:o,skip:s,initialInView:a,fallbackInView:l,onChange:c
}
={

}
){
var u;
const[d,h]=x.useState(null),p=x.useRef(),[v,y]=x.useState({
inView:!!a,entry:void 0
}
);
p.current=c,x.useEffect(()=>{
if(s||!d)return;
let m;
return m=XE(d,(w,T)=>{
y({
inView:w,entry:T
}
),p.current&&p.current(w,T),T.isIntersecting&&o&&m&&(m(),m=void 0)
}
,{
root:i,rootMargin:r,threshold:e,trackVisibility:n,delay:t
}
,l),()=>{
m&&m()
}

}
,[Array.isArray(e)?e.toString():e,d,i,r,o,s,n,l,t]);
const S=(u=v.entry)==null?void 0:u.target,g=x.useRef();
!d&&S&&!o&&!s&&g.current!==S&&(g.current=S,y({
inView:!!a,entry:void 0
}
));
const f=[h,v.inView,v.entry];
return f.ref=f[0],f.inView=f[1],f.entry=f[2],f
}
function QE(e,t=.75){
const n=window.innerWidth<=1024,{
ref:r,inView:i
}
=qE({
threshold:n?.1:t
}
),{
setActiveSection:o,timeOfLastClick:s
}
=K2();
return x.useEffect(()=>{
i&&Date.now()-s>1e3&&o(e)
}
,[i,o,s,e]),{
ref:r
}

}
const JE=()=>{
const{
ref:e
}
=QE("Projects",.25),{
language:t
}
=Zo(),n=x.useRef(null),r=x.useRef(null),i=x.useRef(null),o=S0.filter(c=>c.category==="web"),s=S0.filter(c=>c.category==="mobile"),a=c=>{
if(typeof c.icon=="function"){
const u=c.icon,d=c.color||"#ffffff";
return E.jsx(u,{
className:"h-[5rem] w-[5rem]",style:{
color:d
}

}
)
}
return typeof c.icon=="string"?E.jsx("img",{
src:c.icon,alt:`${
c.name
}
-icon`,className:"h-[5rem] w-[60%]"
}
):null
}
,l=()=>{
t==="JP"?re.info(C0.loadingProject.de):re.info(C0.loadingProject.en)
}
;
return E.jsxs(N.Fragment,{
children:[E.jsxs("section",{
className:" skill-banner relative overflow-x-clip h-100% w-full flex flex-col gap-2 ",id:"projects",ref:e,children:[E.jsx(ld,{
className:"w-max text-3xl block p-3 ",position:"bottom-center",autoClose:5e3,hideProgressBar:!1,newestOnTop:!1,closeOnClick:!0,rtl:!1,pauseOnFocusLoss:!0,draggable:!0,pauseOnHover:!0,theme:"light"
}
),E.jsx("div",{
className:"quote-outer-container bg-[--darkblue] -rotate-3 flex justify-center items-center scale-110 pt-32 pb-32 max-lg:pt-16 max-lg:pb-16 max-lg:-ml-44 max-lg:-mr-44 max-lg:scale-100 ",style:{
backgroundImage:`url(${
sS
}
)`,backgroundPosition:"center",backgroundSize:"cover",backgroundRepeat:"no-repeat"
}
,children:E.jsxs("div",{
className:"title-container flex flex-col gap-6 mb-24 rotate-3 justify-between items-center max-lg:w-[100vw]",children:[E.jsxs("div",{
ref:n,style:{
textAlign:"center"
}
,children:[E.jsxs("p",{
className:"text-[--white] mt-16 mb-6",children:[E.jsx("span",{
className:"text-[--orange]",children:"<"
}
),t==="JP"?"プロジェクト":"Projects",E.jsx("span",{
className:"text-[--orange]",children:"/>"
}
)]
}
),E.jsx("h2",{
className:"text-[--white] mb-16",children:t==="JP"?"私のプロジェクト":"My Projects"
}
)]
}
),E.jsx("h3",{
className:"text-[--white] mb-6 text-center",children:t==="JP"?"モバイル":"Mobile"
}
),E.jsxs("div",{
className:"relative w-[60vw] max-lg:hidden min-[1921px]:px-96",children:[E.jsx(sd,{
onSwiper:c=>r.current=c,effect:"cards",grabCursor:!0,modules:[Kp,Gp,Wp],className:" w-full",loop:!0,autoplay:{
delay:4e3,disableOnInteraction:!0,pauseOnMouseEnter:!0
}
,pagination:{
clickable:!0
}
,children:s.map((c,u)=>E.jsxs(ad,{
className:"quote-outer-container bg-[--darkblue] text-[--white] flex flex-row justify-between  rounded-2xl p-20 text-left max-lg:hidden ",children:[E.jsxs("div",{
className:" w-[55%] flex flex-col gap-12 justify-between ",children:[E.jsx("h2",{
children:c.title
}
),E.jsx("p",{
className:"text-white",children:t==="JP"?c.description:c.description_EN
}
),E.jsxs("div",{
className:"technologies",children:[E.jsx("h3",{
children:t==="JP"?"技術":"Technologies"
}
),E.jsx("div",{
className:"grid grid-cols-6 gap-10 p-4",children:c.technologies.map((d,h)=>E.jsx("div",{
className:"flex justify-center items-center","data-tooltip-id":"my-tooltip","data-tooltip-content":d.name,children:a(d)
}
,h))
}
)]
}
),E.jsx("div",{
className:"buttons flex gap-10",children:c.appstoreurl||c.playstoreurl?E.jsxs(E.Fragment,{
children:[c.appstoreurl&&E.jsx(mn,{
label:"App Store",link:c.appstoreurl,iconSVG:typeof c.appstoreicon=="function"?c.appstoreicon:void 0,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
),c.playstoreurl&&E.jsx(mn,{
label:"Play Store",link:c.playstoreurl,iconSVG:typeof c.playstoreicon=="function"?c.playstoreicon:void 0,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
)]
}
):c.deploymenturl?E.jsx(mn,{
label:"Live Demo",link:c.deploymenturl,iconSVG:typeof c.deploymenticon=="function"?c.deploymenticon:Os,buttoncolor:c.colors.main,iconcolor:c.colors.icon,onClick:l
}
):null
}
)]
}
),E.jsx("div",{
className:"right-content relative h-[40rem] overflow-hidden rounded-xl w-[40%] transition-all duration-200 shadow-2xl",children:E.jsx("img",{
src:c.image,alt:`${
c.title
}
-project-mockup`,className:`w-full h-auto transition-all duration-[6000ms] transform opacity-100 hover:translate-y-[-50%] 
                      `
}
)
}
)]
}
,u))
}
),E.jsx("button",{
"aria-label":"Previous mobile project",onClick:()=>{
var c;
return(c=r.current)==null?void 0:c.slidePrev()
}
,className:"absolute left-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange",children:E.jsx(w0,{
className:"w-9 h-9"
}
)
}
),E.jsx("button",{
"aria-label":"Next mobile project",onClick:()=>{
var c;
return(c=r.current)==null?void 0:c.slideNext()
}
,className:"absolute right-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange",children:E.jsx(x0,{
className:"w-9 h-9"
}
)
}
)]
}
),s.map((c,u)=>E.jsxs("article",{
className:"bg-darkblue flex flex-col gap-10 w-[80%] h-full  border-lightblue border-[0.4rem] p-8 rounded-xl mb-10 min-[1024px]:hidden max-lg:w-[90%]",children:[E.jsx("h2",{
className:"text-white",children:c.title
}
),E.jsx("img",{
src:c.image,alt:c.image,className:"h-[35vh] w-full object-cover object-top rounded-3xl"
}
),E.jsx("div",{
className:"buttons flex gap-10 max-lg:flex-col",children:c.appstoreurl||c.playstoreurl?E.jsxs(E.Fragment,{
children:[c.appstoreurl&&E.jsx(mn,{
label:"App Store",link:c.appstoreurl,iconSVG:typeof c.appstoreicon=="function"?c.appstoreicon:void 0,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
),c.playstoreurl&&E.jsx(mn,{
label:"Play Store",link:c.playstoreurl,iconSVG:typeof c.playstoreicon=="function"?c.playstoreicon:void 0,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
)]
}
):c.deploymenturl?E.jsx(mn,{
label:"Live Demo",link:c.deploymenturl,iconSVG:typeof c.deploymenticon=="function"?c.deploymenticon:Os,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
):null
}
),E.jsx("p",{
className:"text-white  max-lg:text-4xl",children:t==="JP"?c.description:c.description_EN
}
),E.jsxs("div",{
className:"technologies",children:[E.jsx("h3",{
className:"text-white",children:t==="JP"?"技術":"Technologies"
}
),E.jsx("div",{
className:"grid grid-cols-3 gap-10 p-4",children:c.technologies.map((d,h)=>E.jsx("div",{
className:"flex justify-center items-center","data-tooltip-id":"my-tooltip","data-tooltip-content":d.name,children:a(d)
}
,h))
}
)]
}
)]
}
,u)),E.jsx("h3",{
className:"text-[--white] mt-16 mb-6 text-center",children:t==="JP"?"ウェブ":"Web"
}
),E.jsxs("div",{
className:"relative w-[60vw] max-lg:hidden min-[1921px]:px-96",children:[E.jsx(sd,{
onSwiper:c=>i.current=c,effect:"cards",grabCursor:!0,modules:[Kp,Gp,Wp],className:" w-full",loop:!0,autoplay:{
delay:4e3,disableOnInteraction:!0,pauseOnMouseEnter:!0
}
,pagination:{
clickable:!0
}
,children:o.map((c,u)=>E.jsxs(ad,{
className:"quote-outer-container bg-[--darkblue] text-[--white] flex flex-row justify-between  rounded-2xl p-20 text-left max-lg:hidden ",children:[E.jsxs("div",{
className:" w-[55%] flex flex-col gap-12 justify-between ",children:[E.jsx("h2",{
children:c.title
}
),E.jsx("p",{
className:"text-white",children:t==="JP"?c.description:c.description_EN
}
),E.jsxs("div",{
className:"technologies",children:[E.jsx("h3",{
children:t==="JP"?"技術":"Technologies"
}
),E.jsx("div",{
className:"grid grid-cols-6 gap-10 p-4",children:c.technologies.map((d,h)=>E.jsx("div",{
className:"flex justify-center items-center","data-tooltip-id":"my-tooltip","data-tooltip-content":d.name,children:a(d)
}
,h))
}
)]
}
),E.jsx("div",{
className:"buttons flex gap-10",children:c.deploymenturl?E.jsx(mn,{
label:"Live Demo",link:c.deploymenturl,iconSVG:typeof c.deploymenticon=="function"?c.deploymenticon:Os,buttoncolor:c.colors.main,iconcolor:c.colors.icon,onClick:l
}
):null
}
)]
}
),E.jsx("div",{
className:"right-content relative h-[40rem] overflow-hidden rounded-xl w-[40%] transition-all duration-200 shadow-2xl",children:E.jsx("img",{
src:c.image,alt:`${
c.title
}
-project-mockup`,className:`w-full h-auto transition-all duration-[6000ms] transform opacity-100 hover:translate-y-[-50%] 
                      `
}
)
}
)]
}
,u))
}
),E.jsx("button",{
"aria-label":"Previous web project",onClick:()=>{
var c;
return(c=i.current)==null?void 0:c.slidePrev()
}
,className:"absolute left-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange",children:E.jsx(w0,{
className:"w-9 h-9"
}
)
}
),E.jsx("button",{
"aria-label":"Next web project",onClick:()=>{
var c;
return(c=i.current)==null?void 0:c.slideNext()
}
,className:"absolute right-[-20rem] top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-transparent text-[--white] flex items-center justify-center cursor-pointer hover:text-orange transition border-2 border-[--lightblue] hover:border-orange",children:E.jsx(x0,{
className:"w-9 h-9"
}
)
}
)]
}
),o.map((c,u)=>E.jsxs("article",{
className:"bg-darkblue flex flex-col gap-10 w-[80%] h-full  border-lightblue border-[0.4rem] p-8 rounded-xl mb-10 min-[1024px]:hidden max-lg:w-[90%]",children:[E.jsx("h2",{
className:"text-white",children:c.title
}
),E.jsx("img",{
src:c.image,alt:c.image,className:"h-[35vh] w-full object-cover object-top rounded-3xl"
}
),E.jsx("div",{
className:"buttons flex gap-10 max-lg:flex-col",children:c.deploymenturl?E.jsx(mn,{
label:"Live Demo",link:c.deploymenturl,iconSVG:typeof c.deploymenticon=="function"?c.deploymenticon:Os,buttoncolor:c.colors.main,iconcolor:c.colors.icon
}
):null
}
),E.jsx("p",{
className:"text-white  max-lg:text-4xl",children:t==="JP"?c.description:c.description_EN
}
),E.jsxs("div",{
className:"technologies",children:[E.jsx("h3",{
className:"text-white",children:t==="JP"?"技術":"Technologies"
}
),E.jsx("div",{
className:"grid grid-cols-3 gap-10 p-4",children:c.technologies.map((d,h)=>E.jsx("div",{
className:"flex justify-center items-center","data-tooltip-id":"my-tooltip","data-tooltip-content":d.name,children:a(d)
}
,h))
}
)]
}
)]
}
,u))]
}
)
}
),E.jsx(cS,{

}
)]
}
),E.jsx(UE,{
place:"top",id:"my-tooltip",style:{
fontSize:"1.5rem",backgroundColor:"var(--orange)"
}

}
)]
}
)
}
,ZE=x.lazy(()=>Pt(()=>import("./RecentProjects-3b3f478d.js"),[])),ch=x.lazy(()=>Pt(()=>import("./BannerQuote-45319a7b.js"),[])),eC=x.lazy(()=>Pt(()=>import("./SideBarRight-052b855b.js"),[])),tC=x.lazy(()=>Pt(()=>import("./SiteBarLeft-ff746cd1.js"),[])),nC=x.lazy(()=>Pt(()=>import("./TechStack-17a35db9.js"),["assets/TechStack-17a35db9.js","assets/RadialGradient-af55b815.js"])),rC=x.lazy(()=>Pt(()=>import("./AboutMe-4eaacfaf.js"),["assets/AboutMe-4eaacfaf.js","assets/AboutMe-3a5b0a22.css"])),iC=x.lazy(()=>Pt(()=>import("./HeaderIntro-f53c3852.js"),["assets/HeaderIntro-f53c3852.js","assets/RadialGradient-af55b815.js"])),oC=x.lazy(()=>Pt(()=>import("./RadialGradient-af55b815.js"),[])),sC=x.lazy(()=>Pt(()=>import("./ClientStories-b93274e8.js"),[]));
x.lazy(()=>Pt(()=>import("./Family-71667170.js"),[]));
const Vc=()=>{
const{
theme:e
}
=gl();
return E.jsx(E.Fragment,{
children:E.jsxs(v7,{
children:[E.jsx(T7,{

}
),E.jsxs("header",{
className:"h-screen",children:[E.jsx(oS,{
position:"left",color:"orange",height:10,smoothness:!0
}
),E.jsxs(x.Suspense,{
fallback:E.jsx("div",{
children:"Loading..."
}
),children:[E.jsx(tC,{

}
),E.jsx(iC,{

}
),E.jsx(eC,{

}
)]
}
)]
}
),E.jsx("main",{
className:"relative",children:E.jsxs(x.Suspense,{
fallback:E.jsx("div",{
children:"Loading..."
}
),children:[E.jsx(ch,{
style:"withBG",quoteIndex:0,containerType:"quote"
}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"outer-right-to-inner-left",color:"lightblue",height:"small",dividerStyle:"solid"
}
),E.jsx(nC,{

}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"inner-right-to-middle",color:"lightblue",height:"middle",dividerStyle:"solid"
}
),E.jsx(ch,{
style:"noBG",quoteIndex:1,containerType:"statement"
}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"middle",color:"lightblue",height:"extraLarge",dividerStyle:"solid"
}
),E.jsx(JE,{

}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"middle",color:"lightblue",height:"large",dividerStyle:"solid"
}
),E.jsx(ZE,{

}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"middle-to-inner-right",color:"lightblue",height:"middle",dividerStyle:"solid"
}
),E.jsx(sC,{

}
),E.jsxs("div",{
className:"relative -mt-10",children:[E.jsx(oC,{
opacity:"opacity-30",scale:"scale-y-100",position:"-top-24"
}
),E.jsx(Dr,{
thickness:"0.25rem",direction:"middle-to-inner-right",color:"lightblue",height:"middle",dividerStyle:"solid"
}
),E.jsx(rC,{

}
)]
}
),null]
}
)
}
),E.jsx(w7,{

}
)]
}
)
}
)
}
;
function aC(){
var t;
const e=(t={

}
.VITE_SITE_URL)==null?void 0:t.trim().replace(/\/$/,"");
return e||(typeof window<"u"?window.location.origin:"")
}
function lC(){
const e={

}
.VITE_PROFILE_URLS;
return e!=null&&e.trim()?e.split(",").map(t=>t.trim()).filter(Boolean):[]
}
const G3={
title:"Riku Sato — Fullstack Mobile & Web Developer | Portfolio",description:"Riku Sato, a fullstack mobile and web developer from Japan, showcases projects built with React, Node.js, and modern mobile stacks."
}
,cC={
title:"Site notice — Riku Sato",description:"Legal site notice (Impressum) for Riku Sato’s portfolio."
}
,uC={
title:"Privacy policy — Riku Sato",description:"Privacy policy and data protection information for Riku Sato’s portfolio and contact forms."
}
,dC={
"/":G3,"/imprint":cC,"/privacy":uC
}
,fC=(e,t)=>{
const n={
"@context":"https://schema.org","@type":"Person",name:"Riku Sato",url:e||void 0,jobTitle:"Fullstack Mobile & Web Developer",image:e?`${
e
}
/og.jpg`:void 0
}
;
return t.length&&(n.sameAs=t),JSON.stringify(n)
}
,pC=()=>{
const{
pathname:e
}
=Lr(),t=dC[e]??G3,n=aC(),r=`${
n
}
${
e==="/"?"/":e
}
`,i=lC(),o=n?`${
n
}
/og.jpg`:"/og.jpg";
return E.jsxs(Jv,{
prioritizeSeoTags:!0,children:[E.jsx("title",{
children:t.title
}
),E.jsx("meta",{
name:"description",content:t.description
}
),E.jsx("link",{
rel:"canonical",href:r
}
),E.jsx("meta",{
name:"robots",content:"index, follow"
}
),E.jsx("meta",{
property:"og:type",content:"website"
}
),E.jsx("meta",{
property:"og:site_name",content:"Riku Sato — Portfolio"
}
),E.jsx("meta",{
property:"og:title",content:t.title
}
),E.jsx("meta",{
property:"og:description",content:t.description
}
),E.jsx("meta",{
property:"og:url",content:r
}
),E.jsx("meta",{
property:"og:image",content:o
}
),E.jsx("meta",{
name:"twitter:card",content:"summary_large_image"
}
),E.jsx("meta",{
name:"twitter:title",content:t.title
}
),E.jsx("meta",{
name:"twitter:description",content:t.description
}
),E.jsx("meta",{
name:"twitter:image",content:o
}
),n?E.jsx("script",{
type:"application/ld+json",children:fC(n.replace(/\/$/,""),i)
}
):null]
}
)
}
;
function hC(){
return E.jsx(A2,{
children:E.jsxs(Gy,{
children:[E.jsx(pC,{

}
),E.jsx(m7,{
children:E.jsx(a7,{
children:E.jsx(h7,{
children:E.jsxs(Fy,{
children:[E.jsx(ra,{
path:"/",element:E.jsx(Vc,{

}
)
}
),E.jsx(ra,{
path:"/imprint",element:E.jsx(Vc,{

}
)
}
),E.jsx(ra,{
path:"/privacy",element:E.jsx(Vc,{

}
)
}
)]
}
)
}
)
}
)
}
)]
}
)
}
)
}
Bc.createRoot(document.getElementById("root")).render(E.jsx(N.StrictMode,{
children:E.jsx(hC,{

}
)
}
));
export{
Gp as A,mn as B,TC as C,EC as D,CC as E,w0 as F,W as G,B2 as L,Wp as P,N as R,sd as S,UE as W,QE as a,sS as b,yC as c,ad as d,x0 as e,PC as f,gl as g,v3 as h,Rp as i,E as j,wC as k,xC as l,h3 as m,DT as n,qE as o,LC as p,kC as q,x as r,bC as s,L6 as t,Zo as u,gC as v,K2 as w,vC as x,AC as y,SC as z
}
;



