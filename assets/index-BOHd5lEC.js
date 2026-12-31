(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var Cd={exports:{}},Ll={};var z_;function gy(){if(z_)return Ll;z_=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(s,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:a,type:s,key:c,ref:o!==void 0?o:null,props:u}}return Ll.Fragment=t,Ll.jsx=n,Ll.jsxs=n,Ll}var F_;function vy(){return F_||(F_=1,Cd.exports=gy()),Cd.exports}var Bt=vy(),Dd={exports:{}},fe={};var H_;function _y(){if(H_)return fe;H_=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.iterator;function S(N){return N===null||typeof N!="object"?null:(N=v&&N[v]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,x={};function M(N,j,St){this.props=N,this.context=j,this.refs=x,this.updater=St||T}M.prototype.isReactComponent={},M.prototype.setState=function(N,j){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,j,"setState")},M.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function R(){}R.prototype=M.prototype;function P(N,j,St){this.props=N,this.context=j,this.refs=x,this.updater=St||T}var D=P.prototype=new R;D.constructor=P,E(D,M.prototype),D.isPureReactComponent=!0;var I=Array.isArray;function U(){}var b={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function H(N,j,St){var Q=St.ref;return{$$typeof:a,type:N,key:j,ref:Q!==void 0?Q:null,props:St}}function F(N,j){return H(N.type,j,N.props)}function X(N){return typeof N=="object"&&N!==null&&N.$$typeof===a}function Y(N){var j={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(St){return j[St]})}var rt=/\/+/g;function W(N,j){return typeof N=="object"&&N!==null&&N.key!=null?Y(""+N.key):j.toString(36)}function at(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(U,U):(N.status="pending",N.then(function(j){N.status==="pending"&&(N.status="fulfilled",N.value=j)},function(j){N.status==="pending"&&(N.status="rejected",N.reason=j)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function B(N,j,St,Q,dt){var yt=typeof N;(yt==="undefined"||yt==="boolean")&&(N=null);var At=!1;if(N===null)At=!0;else switch(yt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(N.$$typeof){case a:case t:At=!0;break;case g:return At=N._init,B(At(N._payload),j,St,Q,dt)}}if(At)return dt=dt(N),At=Q===""?"."+W(N,0):Q,I(dt)?(St="",At!=null&&(St=At.replace(rt,"$&/")+"/"),B(dt,j,St,"",function(Qe){return Qe})):dt!=null&&(X(dt)&&(dt=F(dt,St+(dt.key==null||N&&N.key===dt.key?"":(""+dt.key).replace(rt,"$&/")+"/")+At)),j.push(dt)),1;At=0;var Rt=Q===""?".":Q+":";if(I(N))for(var Wt=0;Wt<N.length;Wt++)Q=N[Wt],yt=Rt+W(Q,Wt),At+=B(Q,j,St,yt,dt);else if(Wt=S(N),typeof Wt=="function")for(N=Wt.call(N),Wt=0;!(Q=N.next()).done;)Q=Q.value,yt=Rt+W(Q,Wt++),At+=B(Q,j,St,yt,dt);else if(yt==="object"){if(typeof N.then=="function")return B(at(N),j,St,Q,dt);throw j=String(N),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return At}function z(N,j,St){if(N==null)return N;var Q=[],dt=0;return B(N,Q,"","",function(yt){return j.call(St,yt,dt++)}),Q}function lt(N){if(N._status===-1){var j=N._result;j=j(),j.then(function(St){(N._status===0||N._status===-1)&&(N._status=1,N._result=St)},function(St){(N._status===0||N._status===-1)&&(N._status=2,N._result=St)}),N._status===-1&&(N._status=0,N._result=j)}if(N._status===1)return N._result.default;throw N._result}var tt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},ct={map:z,forEach:function(N,j,St){z(N,function(){j.apply(this,arguments)},St)},count:function(N){var j=0;return z(N,function(){j++}),j},toArray:function(N){return z(N,function(j){return j})||[]},only:function(N){if(!X(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return fe.Activity=_,fe.Children=ct,fe.Component=M,fe.Fragment=n,fe.Profiler=o,fe.PureComponent=P,fe.StrictMode=s,fe.Suspense=p,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,fe.__COMPILER_RUNTIME={__proto__:null,c:function(N){return b.H.useMemoCache(N)}},fe.cache=function(N){return function(){return N.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(N,j,St){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Q=E({},N.props),dt=N.key;if(j!=null)for(yt in j.key!==void 0&&(dt=""+j.key),j)!L.call(j,yt)||yt==="key"||yt==="__self"||yt==="__source"||yt==="ref"&&j.ref===void 0||(Q[yt]=j[yt]);var yt=arguments.length-2;if(yt===1)Q.children=St;else if(1<yt){for(var At=Array(yt),Rt=0;Rt<yt;Rt++)At[Rt]=arguments[Rt+2];Q.children=At}return H(N.type,dt,Q)},fe.createContext=function(N){return N={$$typeof:c,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:u,_context:N},N},fe.createElement=function(N,j,St){var Q,dt={},yt=null;if(j!=null)for(Q in j.key!==void 0&&(yt=""+j.key),j)L.call(j,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(dt[Q]=j[Q]);var At=arguments.length-2;if(At===1)dt.children=St;else if(1<At){for(var Rt=Array(At),Wt=0;Wt<At;Wt++)Rt[Wt]=arguments[Wt+2];dt.children=Rt}if(N&&N.defaultProps)for(Q in At=N.defaultProps,At)dt[Q]===void 0&&(dt[Q]=At[Q]);return H(N,yt,dt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(N){return{$$typeof:f,render:N}},fe.isValidElement=X,fe.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:lt}},fe.memo=function(N,j){return{$$typeof:d,type:N,compare:j===void 0?null:j}},fe.startTransition=function(N){var j=b.T,St={};b.T=St;try{var Q=N(),dt=b.S;dt!==null&&dt(St,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(U,tt)}catch(yt){tt(yt)}finally{j!==null&&St.types!==null&&(j.types=St.types),b.T=j}},fe.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},fe.use=function(N){return b.H.use(N)},fe.useActionState=function(N,j,St){return b.H.useActionState(N,j,St)},fe.useCallback=function(N,j){return b.H.useCallback(N,j)},fe.useContext=function(N){return b.H.useContext(N)},fe.useDebugValue=function(){},fe.useDeferredValue=function(N,j){return b.H.useDeferredValue(N,j)},fe.useEffect=function(N,j){return b.H.useEffect(N,j)},fe.useEffectEvent=function(N){return b.H.useEffectEvent(N)},fe.useId=function(){return b.H.useId()},fe.useImperativeHandle=function(N,j,St){return b.H.useImperativeHandle(N,j,St)},fe.useInsertionEffect=function(N,j){return b.H.useInsertionEffect(N,j)},fe.useLayoutEffect=function(N,j){return b.H.useLayoutEffect(N,j)},fe.useMemo=function(N,j){return b.H.useMemo(N,j)},fe.useOptimistic=function(N,j){return b.H.useOptimistic(N,j)},fe.useReducer=function(N,j,St){return b.H.useReducer(N,j,St)},fe.useRef=function(N){return b.H.useRef(N)},fe.useState=function(N){return b.H.useState(N)},fe.useSyncExternalStore=function(N,j,St){return b.H.useSyncExternalStore(N,j,St)},fe.useTransition=function(){return b.H.useTransition()},fe.version="19.2.4",fe}var G_;function Mm(){return G_||(G_=1,Dd.exports=_y()),Dd.exports}var xa=Mm(),Ld={exports:{}},Nl={},Nd={exports:{}},Ud={};var V_;function Sy(){return V_||(V_=1,(function(a){function t(B,z){var lt=B.length;B.push(z);t:for(;0<lt;){var tt=lt-1>>>1,ct=B[tt];if(0<o(ct,z))B[tt]=z,B[lt]=ct,lt=tt;else break t}}function n(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var z=B[0],lt=B.pop();if(lt!==z){B[0]=lt;t:for(var tt=0,ct=B.length,N=ct>>>1;tt<N;){var j=2*(tt+1)-1,St=B[j],Q=j+1,dt=B[Q];if(0>o(St,lt))Q<ct&&0>o(dt,St)?(B[tt]=dt,B[Q]=lt,tt=Q):(B[tt]=St,B[j]=lt,tt=j);else if(Q<ct&&0>o(dt,lt))B[tt]=dt,B[Q]=lt,tt=Q;else break t}}return z}function o(B,z){var lt=B.sortIndex-z.sortIndex;return lt!==0?lt:B.id-z.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;a.unstable_now=function(){return u.now()}}else{var c=Date,f=c.now();a.unstable_now=function(){return c.now()-f}}var p=[],d=[],g=1,_=null,v=3,S=!1,T=!1,E=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(B){for(var z=n(d);z!==null;){if(z.callback===null)s(d);else if(z.startTime<=B)s(d),z.sortIndex=z.expirationTime,t(p,z);else break;z=n(d)}}function I(B){if(E=!1,D(B),!T)if(n(p)!==null)T=!0,U||(U=!0,Y());else{var z=n(d);z!==null&&at(I,z.startTime-B)}}var U=!1,b=-1,L=5,H=-1;function F(){return x?!0:!(a.unstable_now()-H<L)}function X(){if(x=!1,U){var B=a.unstable_now();H=B;var z=!0;try{t:{T=!1,E&&(E=!1,R(b),b=-1),S=!0;var lt=v;try{e:{for(D(B),_=n(p);_!==null&&!(_.expirationTime>B&&F());){var tt=_.callback;if(typeof tt=="function"){_.callback=null,v=_.priorityLevel;var ct=tt(_.expirationTime<=B);if(B=a.unstable_now(),typeof ct=="function"){_.callback=ct,D(B),z=!0;break e}_===n(p)&&s(p),D(B)}else s(p);_=n(p)}if(_!==null)z=!0;else{var N=n(d);N!==null&&at(I,N.startTime-B),z=!1}}break t}finally{_=null,v=lt,S=!1}z=void 0}}finally{z?Y():U=!1}}}var Y;if(typeof P=="function")Y=function(){P(X)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,W=rt.port2;rt.port1.onmessage=X,Y=function(){W.postMessage(null)}}else Y=function(){M(X,0)};function at(B,z){b=M(function(){B(a.unstable_now())},z)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(B){B.callback=null},a.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<B?Math.floor(1e3/B):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_next=function(B){switch(v){case 1:case 2:case 3:var z=3;break;default:z=v}var lt=v;v=z;try{return B()}finally{v=lt}},a.unstable_requestPaint=function(){x=!0},a.unstable_runWithPriority=function(B,z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var lt=v;v=B;try{return z()}finally{v=lt}},a.unstable_scheduleCallback=function(B,z,lt){var tt=a.unstable_now();switch(typeof lt=="object"&&lt!==null?(lt=lt.delay,lt=typeof lt=="number"&&0<lt?tt+lt:tt):lt=tt,B){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=lt+ct,B={id:g++,callback:z,priorityLevel:B,startTime:lt,expirationTime:ct,sortIndex:-1},lt>tt?(B.sortIndex=lt,t(d,B),n(p)===null&&B===n(d)&&(E?(R(b),b=-1):E=!0,at(I,lt-tt))):(B.sortIndex=ct,t(p,B),T||S||(T=!0,U||(U=!0,Y()))),B},a.unstable_shouldYield=F,a.unstable_wrapCallback=function(B){var z=v;return function(){var lt=v;v=z;try{return B.apply(this,arguments)}finally{v=lt}}}})(Ud)),Ud}var k_;function My(){return k_||(k_=1,Nd.exports=Sy()),Nd.exports}var Pd={exports:{}},Jn={};var X_;function xy(){if(X_)return Jn;X_=1;var a=Mm();function t(p){var d="https://react.dev/errors/"+p;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)d+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var s={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function u(p,d,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:""+_,children:p,containerInfo:d,implementation:g}}var c=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(p,d){if(p==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Jn.createPortal=function(p,d){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(t(299));return u(p,d,null,g)},Jn.flushSync=function(p){var d=c.T,g=s.p;try{if(c.T=null,s.p=2,p)return p()}finally{c.T=d,s.p=g,s.d.f()}},Jn.preconnect=function(p,d){typeof p=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,s.d.C(p,d))},Jn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Jn.preinit=function(p,d){if(typeof p=="string"&&d&&typeof d.as=="string"){var g=d.as,_=f(g,d.crossOrigin),v=typeof d.integrity=="string"?d.integrity:void 0,S=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;g==="style"?s.d.S(p,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:_,integrity:v,fetchPriority:S}):g==="script"&&s.d.X(p,{crossOrigin:_,integrity:v,fetchPriority:S,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Jn.preinitModule=function(p,d){if(typeof p=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var g=f(d.as,d.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&s.d.M(p)},Jn.preload=function(p,d){if(typeof p=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var g=d.as,_=f(g,d.crossOrigin);s.d.L(p,g,{crossOrigin:_,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Jn.preloadModule=function(p,d){if(typeof p=="string")if(d){var g=f(d.as,d.crossOrigin);s.d.m(p,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else s.d.m(p)},Jn.requestFormReset=function(p){s.d.r(p)},Jn.unstable_batchedUpdates=function(p,d){return p(d)},Jn.useFormState=function(p,d,g){return c.H.useFormState(p,d,g)},Jn.useFormStatus=function(){return c.H.useHostTransitionStatus()},Jn.version="19.2.4",Jn}var W_;function yy(){if(W_)return Pd.exports;W_=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),Pd.exports=xy(),Pd.exports}var q_;function Ty(){if(q_)return Nl;q_=1;var a=My(),t=Mm(),n=yy();function s(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var i=e,r=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(r=i.return),e=i.return;while(e)}return i.tag===3?r:null}function c(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function f(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function d(e){var i=e.alternate;if(!i){if(i=u(e),i===null)throw Error(s(188));return i!==e?null:e}for(var r=e,l=i;;){var h=r.return;if(h===null)break;var m=h.alternate;if(m===null){if(l=h.return,l!==null){r=l;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===r)return p(h),e;if(m===l)return p(h),i;m=m.sibling}throw Error(s(188))}if(r.return!==l.return)r=h,l=m;else{for(var y=!1,C=h.child;C;){if(C===r){y=!0,r=h,l=m;break}if(C===l){y=!0,l=h,r=m;break}C=C.sibling}if(!y){for(C=m.child;C;){if(C===r){y=!0,r=m,l=h;break}if(C===l){y=!0,l=m,r=h;break}C=C.sibling}if(!y)throw Error(s(189))}}if(r.alternate!==l)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var _=Object.assign,v=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),x=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),P=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),b=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),H=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),X=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=X&&e[X]||e["@@iterator"],typeof e=="function"?e:null)}var rt=Symbol.for("react.client.reference");function W(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case M:return"Profiler";case x:return"StrictMode";case I:return"Suspense";case U:return"SuspenseList";case H:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case P:return e.displayName||"Context";case R:return(e._context.displayName||"Context")+".Consumer";case D:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case b:return i=e.displayName||null,i!==null?i:W(e.type)||"Memo";case L:i=e._payload,e=e._init;try{return W(e(i))}catch{}}return null}var at=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,lt={pending:!1,data:null,method:null,action:null},tt=[],ct=-1;function N(e){return{current:e}}function j(e){0>ct||(e.current=tt[ct],tt[ct]=null,ct--)}function St(e,i){ct++,tt[ct]=e.current,e.current=i}var Q=N(null),dt=N(null),yt=N(null),At=N(null);function Rt(e,i){switch(St(yt,i),St(dt,e),St(Q,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?o_(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=o_(i),e=l_(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}j(Q),St(Q,e)}function Wt(){j(Q),j(dt),j(yt)}function Qe(e){e.memoizedState!==null&&St(At,e);var i=Q.current,r=l_(i,e.type);i!==r&&(St(dt,e),St(Q,r))}function jt(e){dt.current===e&&(j(Q),j(dt)),At.current===e&&(j(At),wl._currentValue=lt)}var we,Ie;function ue(e){if(we===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);we=i&&i[1]||"",Ie=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+we+e+Ie}var mn=!1;function rn(e,i){if(!e||mn)return"";mn=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(ft){var ot=ft}Reflect.construct(e,[],xt)}else{try{xt.call()}catch(ft){ot=ft}e.call(xt.prototype)}}else{try{throw Error()}catch(ft){ot=ft}(xt=e())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(ft){if(ft&&ot&&typeof ft.stack=="string")return[ft.stack,ot.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var h=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");h&&h.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),y=m[0],C=m[1];if(y&&C){var V=y.split(`
`),st=C.split(`
`);for(h=l=0;l<V.length&&!V[l].includes("DetermineComponentFrameRoot");)l++;for(;h<st.length&&!st[h].includes("DetermineComponentFrameRoot");)h++;if(l===V.length||h===st.length)for(l=V.length-1,h=st.length-1;1<=l&&0<=h&&V[l]!==st[h];)h--;for(;1<=l&&0<=h;l--,h--)if(V[l]!==st[h]){if(l!==1||h!==1)do if(l--,h--,0>h||V[l]!==st[h]){var _t=`
`+V[l].replace(" at new "," at ");return e.displayName&&_t.includes("<anonymous>")&&(_t=_t.replace("<anonymous>",e.displayName)),_t}while(1<=l&&0<=h);break}}}finally{mn=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?ue(r):""}function Zn(e,i){switch(e.tag){case 26:case 27:case 5:return ue(e.type);case 16:return ue("Lazy");case 13:return e.child!==i&&i!==null?ue("Suspense Fallback"):ue("Suspense");case 19:return ue("SuspenseList");case 0:case 15:return rn(e.type,!1);case 11:return rn(e.type.render,!1);case 1:return rn(e.type,!0);case 31:return ue("Activity");default:return""}}function Je(e){try{var i="",r=null;do i+=Zn(e,r),r=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ui=Object.prototype.hasOwnProperty,un=a.unstable_scheduleCallback,Kn=a.unstable_cancelCallback,ci=a.unstable_shouldYield,fi=a.unstable_requestPaint,K=a.unstable_now,hi=a.unstable_getCurrentPriorityLevel,Ye=a.unstable_ImmediatePriority,Ze=a.unstable_UserBlockingPriority,Pt=a.unstable_NormalPriority,gn=a.unstable_LowPriority,$t=a.unstable_IdlePriority,re=a.log,O=a.unstable_setDisableYieldValue,A=null,$=null;function Tt(e){if(typeof re=="function"&&O(e),$&&typeof $.setStrictMode=="function")try{$.setStrictMode(A,e)}catch{}}var pt=Math.clz32?Math.clz32:gt,Nt=Math.log,Ot=Math.LN2;function gt(e){return e>>>=0,e===0?32:31-(Nt(e)/Ot|0)|0}var vt=256,Dt=262144,G=4194304;function mt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ht(e,i,r){var l=e.pendingLanes;if(l===0)return 0;var h=0,m=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var C=l&134217727;return C!==0?(l=C&~m,l!==0?h=mt(l):(y&=C,y!==0?h=mt(y):r||(r=C&~e,r!==0&&(h=mt(r))))):(C=l&~m,C!==0?h=mt(C):y!==0?h=mt(y):r||(r=l&~e,r!==0&&(h=mt(r)))),h===0?0:i!==0&&i!==h&&(i&m)===0&&(m=h&-h,r=i&-i,m>=r||m===32&&(r&4194048)!==0)?i:h}function Ct(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function wt(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Lt(){var e=G;return G<<=1,(G&62914560)===0&&(G=4194304),e}function Zt(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function oe(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Et(e,i,r,l,h,m){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var C=e.entanglements,V=e.expirationTimes,st=e.hiddenUpdates;for(r=y&~r;0<r;){var _t=31-pt(r),xt=1<<_t;C[_t]=0,V[_t]=-1;var ot=st[_t];if(ot!==null)for(st[_t]=null,_t=0;_t<ot.length;_t++){var ft=ot[_t];ft!==null&&(ft.lane&=-536870913)}r&=~xt}l!==0&&Qt(e,l,0),m!==0&&h===0&&e.tag!==0&&(e.suspendedLanes|=m&~(y&~i))}function Qt(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-pt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|r&261930}function ce(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var l=31-pt(r),h=1<<l;h&i|e[l]&i&&(e[l]|=i),r&=~h}}function It(e,i){var r=i&-i;return r=(r&42)!==0?1:Re(r),(r&(e.suspendedLanes|i))!==0?0:r}function Re(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cn(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Yi(){var e=z.p;return e!==0?e:(e=window.event,e===void 0?32:L_(e.type))}function Go(e,i){var r=z.p;try{return z.p=e,i()}finally{z.p=r}}var Ni=Math.random().toString(36).slice(2),Dn="__reactFiber$"+Ni,Gn="__reactProps$"+Ni,Ea="__reactContainer$"+Ni,Zi="__reactEvents$"+Ni,Vo="__reactListeners$"+Ni,hu="__reactHandles$"+Ni,ko="__reactResources$"+Ni,ca="__reactMarker$"+Ni;function Cr(e){delete e[Dn],delete e[Gn],delete e[Zi],delete e[Vo],delete e[hu]}function Aa(e){var i=e[Dn];if(i)return i;for(var r=e.parentNode;r;){if(i=r[Ea]||r[Dn]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=m_(e);e!==null;){if(r=e[Dn])return r;e=m_(e)}return i}e=r,r=e.parentNode}return null}function Ui(e){if(e=e[Dn]||e[Ea]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function Zs(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(s(33))}function wa(e){var i=e[ko];return i||(i=e[ko]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function vn(e){e[ca]=!0}var du=new Set,pu={};function Ra(e,i){Ca(e,i),Ca(e+"Capture",i)}function Ca(e,i){for(pu[e]=i,e=0;e<i.length;e++)du.add(i[e])}var w=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),q={},ut={};function et(e){return ui.call(ut,e)?!0:ui.call(q,e)?!1:w.test(e)?ut[e]=!0:(q[e]=!0,!1)}function nt(e,i,r){if(et(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+r)}}function Ut(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+r)}}function Gt(e,i,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,""+l)}}function bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function zt(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Yt(e,i,r){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var h=l.get,m=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return h.call(this)},set:function(y){r=""+y,m.call(this,y)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function ae(e){if(!e._valueTracker){var i=zt(e)?"checked":"value";e._valueTracker=Yt(e,i,""+e[i])}}function me(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return e&&(l=zt(e)?e.checked?"true":"false":e.value),e=l,e!==r?(i.setValue(e),!0):!1}function kt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ge=/[\n"\\]/g;function Ce(e){return e.replace(ge,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Be(e,i,r,l,h,m,y,C){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),i!=null?y==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+bt(i)):e.value!==""+bt(i)&&(e.value=""+bt(i)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),i!=null?Tn(e,y,bt(i)):r!=null?Tn(e,y,bt(r)):l!=null&&e.removeAttribute("value"),h==null&&m!=null&&(e.defaultChecked=!!m),h!=null&&(e.checked=h&&typeof h!="function"&&typeof h!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+bt(C):e.removeAttribute("name")}function ze(e,i,r,l,h,m,y,C){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),i!=null||r!=null){if(!(m!=="submit"&&m!=="reset"||i!=null)){ae(e);return}r=r!=null?""+bt(r):"",i=i!=null?""+bt(i):r,C||i===e.value||(e.value=i),e.defaultValue=i}l=l??h,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=C?e.checked:!!l,e.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),ae(e)}function Tn(e,i,r){i==="number"&&kt(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function Vt(e,i,r,l){if(e=e.options,i){i={};for(var h=0;h<r.length;h++)i["$"+r[h]]=!0;for(r=0;r<e.length;r++)h=i.hasOwnProperty("$"+e[r].value),e[r].selected!==h&&(e[r].selected=h),h&&l&&(e[r].defaultSelected=!0)}else{for(r=""+bt(r),i=null,h=0;h<e.length;h++){if(e[h].value===r){e[h].selected=!0,l&&(e[h].defaultSelected=!0);return}i!==null||e[h].disabled||(i=e[h])}i!==null&&(i.selected=!0)}}function On(e,i,r){if(i!=null&&(i=""+bt(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+bt(r):""}function Ae(e,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(s(92));if(at(l)){if(1<l.length)throw Error(s(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=bt(i),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l),ae(e)}function di(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var In=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ks(e,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,r):typeof r!="number"||r===0||In.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function Ki(e,i,r){if(i!=null&&typeof i!="object")throw Error(s(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var h in i)l=i[h],i.hasOwnProperty(h)&&r[h]!==l&&Ks(e,h,l)}else for(var m in i)i.hasOwnProperty(m)&&Ks(e,m,i[m])}function Qi(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var be=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ln=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qn(e){return Ln.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function De(){}var fn=null;function xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Da=null,Dr=null;function r0(e){var i=Ui(e);if(i&&(e=i.stateNode)){var r=e[Gn]||null;t:switch(e=i.stateNode,i.type){case"input":if(Be(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Ce(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==e&&l.form===e.form){var h=l[Gn]||null;if(!h)throw Error(s(90));Be(l,h.value,h.defaultValue,h.defaultValue,h.checked,h.defaultChecked,h.type,h.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===e.form&&me(l)}break t;case"textarea":On(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&Vt(e,!!r.multiple,i,!1)}}}var Rf=!1;function o0(e,i,r){if(Rf)return e(i,r);Rf=!0;try{var l=e(i);return l}finally{if(Rf=!1,(Da!==null||Dr!==null)&&(ec(),Da&&(i=Da,e=Dr,Dr=Da=null,r0(i),e)))for(i=0;i<e.length;i++)r0(e[i])}}function Xo(e,i){var r=e.stateNode;if(r===null)return null;var l=r[Gn]||null;if(l===null)return null;r=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(s(231,i,typeof r));return r}var La=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=!1;if(La)try{var Wo={};Object.defineProperty(Wo,"passive",{get:function(){Cf=!0}}),window.addEventListener("test",Wo,Wo),window.removeEventListener("test",Wo,Wo)}catch{Cf=!1}var fs=null,Df=null,mu=null;function l0(){if(mu)return mu;var e,i=Df,r=i.length,l,h="value"in fs?fs.value:fs.textContent,m=h.length;for(e=0;e<r&&i[e]===h[e];e++);var y=r-e;for(l=1;l<=y&&i[r-l]===h[m-l];l++);return mu=h.slice(e,1<l?1-l:void 0)}function gu(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function vu(){return!0}function u0(){return!1}function pi(e){function i(r,l,h,m,y){this._reactName=r,this._targetInst=h,this.type=l,this.nativeEvent=m,this.target=y,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(r=e[C],this[C]=r?r(m):m[C]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?vu:u0,this.isPropagationStopped=u0,this}return _(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=vu)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=vu)},persist:function(){},isPersistent:vu}),i}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_u=pi(Qs),qo=_({},Qs,{view:0,detail:0}),pM=pi(qo),Lf,Nf,Yo,Su=_({},qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yo&&(Yo&&e.type==="mousemove"?(Lf=e.screenX-Yo.screenX,Nf=e.screenY-Yo.screenY):Nf=Lf=0,Yo=e),Lf)},movementY:function(e){return"movementY"in e?e.movementY:Nf}}),c0=pi(Su),mM=_({},Su,{dataTransfer:0}),gM=pi(mM),vM=_({},qo,{relatedTarget:0}),Uf=pi(vM),_M=_({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),SM=pi(_M),MM=_({},Qs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),xM=pi(MM),yM=_({},Qs,{data:0}),f0=pi(yM),TM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},EM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AM(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=EM[e])?!!i[e]:!1}function Pf(){return AM}var wM=_({},qo,{key:function(e){if(e.key){var i=TM[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=gu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pf,charCode:function(e){return e.type==="keypress"?gu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?gu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),RM=pi(wM),CM=_({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),h0=pi(CM),DM=_({},qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pf}),LM=pi(DM),NM=_({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),UM=pi(NM),PM=_({},Su,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),OM=pi(PM),IM=_({},Qs,{newState:0,oldState:0}),BM=pi(IM),zM=[9,13,27,32],Of=La&&"CompositionEvent"in window,Zo=null;La&&"documentMode"in document&&(Zo=document.documentMode);var FM=La&&"TextEvent"in window&&!Zo,d0=La&&(!Of||Zo&&8<Zo&&11>=Zo),p0=" ",m0=!1;function g0(e,i){switch(e){case"keyup":return zM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function v0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Lr=!1;function HM(e,i){switch(e){case"compositionend":return v0(i);case"keypress":return i.which!==32?null:(m0=!0,p0);case"textInput":return e=i.data,e===p0&&m0?null:e;default:return null}}function GM(e,i){if(Lr)return e==="compositionend"||!Of&&g0(e,i)?(e=l0(),mu=Df=fs=null,Lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return d0&&i.locale!=="ko"?null:i.data;default:return null}}var VM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _0(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!VM[e.type]:i==="textarea"}function S0(e,i,r,l){Da?Dr?Dr.push(l):Dr=[l]:Da=l,i=lc(i,"onChange"),0<i.length&&(r=new _u("onChange","change",null,r,l),e.push({event:r,listeners:i}))}var Ko=null,Qo=null;function kM(e){e_(e,0)}function Mu(e){var i=Zs(e);if(me(i))return e}function M0(e,i){if(e==="change")return i}var x0=!1;if(La){var If;if(La){var Bf="oninput"in document;if(!Bf){var y0=document.createElement("div");y0.setAttribute("oninput","return;"),Bf=typeof y0.oninput=="function"}If=Bf}else If=!1;x0=If&&(!document.documentMode||9<document.documentMode)}function T0(){Ko&&(Ko.detachEvent("onpropertychange",b0),Qo=Ko=null)}function b0(e){if(e.propertyName==="value"&&Mu(Qo)){var i=[];S0(i,Qo,e,xi(e)),o0(kM,i)}}function XM(e,i,r){e==="focusin"?(T0(),Ko=i,Qo=r,Ko.attachEvent("onpropertychange",b0)):e==="focusout"&&T0()}function WM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Mu(Qo)}function qM(e,i){if(e==="click")return Mu(i)}function YM(e,i){if(e==="input"||e==="change")return Mu(i)}function ZM(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var yi=typeof Object.is=="function"?Object.is:ZM;function Jo(e,i){if(yi(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var h=r[l];if(!ui.call(i,h)||!yi(e[h],i[h]))return!1}return!0}function E0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function A0(e,i){var r=E0(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=i&&l>=i)return{node:r,offset:i-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=E0(r)}}function w0(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?w0(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function R0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=kt(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=kt(e.document)}return i}function zf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var KM=La&&"documentMode"in document&&11>=document.documentMode,Nr=null,Ff=null,jo=null,Hf=!1;function C0(e,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Hf||Nr==null||Nr!==kt(l)||(l=Nr,"selectionStart"in l&&zf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),jo&&Jo(jo,l)||(jo=l,l=lc(Ff,"onSelect"),0<l.length&&(i=new _u("onSelect","select",null,i,r),e.push({event:i,listeners:l}),i.target=Nr)))}function Js(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var Ur={animationend:Js("Animation","AnimationEnd"),animationiteration:Js("Animation","AnimationIteration"),animationstart:Js("Animation","AnimationStart"),transitionrun:Js("Transition","TransitionRun"),transitionstart:Js("Transition","TransitionStart"),transitioncancel:Js("Transition","TransitionCancel"),transitionend:Js("Transition","TransitionEnd")},Gf={},D0={};La&&(D0=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function js(e){if(Gf[e])return Gf[e];if(!Ur[e])return e;var i=Ur[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in D0)return Gf[e]=i[r];return e}var L0=js("animationend"),N0=js("animationiteration"),U0=js("animationstart"),QM=js("transitionrun"),JM=js("transitionstart"),jM=js("transitioncancel"),P0=js("transitionend"),O0=new Map,Vf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vf.push("scrollEnd");function Ji(e,i){O0.set(e,i),Ra(i,[e])}var xu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Pi=[],Pr=0,kf=0;function yu(){for(var e=Pr,i=kf=Pr=0;i<e;){var r=Pi[i];Pi[i++]=null;var l=Pi[i];Pi[i++]=null;var h=Pi[i];Pi[i++]=null;var m=Pi[i];if(Pi[i++]=null,l!==null&&h!==null){var y=l.pending;y===null?h.next=h:(h.next=y.next,y.next=h),l.pending=h}m!==0&&I0(r,h,m)}}function Tu(e,i,r,l){Pi[Pr++]=e,Pi[Pr++]=i,Pi[Pr++]=r,Pi[Pr++]=l,kf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Xf(e,i,r,l){return Tu(e,i,r,l),bu(e)}function $s(e,i){return Tu(e,null,null,i),bu(e)}function I0(e,i,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var h=!1,m=e.return;m!==null;)m.childLanes|=r,l=m.alternate,l!==null&&(l.childLanes|=r),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(h=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,h&&i!==null&&(h=31-pt(r),e=m.hiddenUpdates,l=e[h],l===null?e[h]=[i]:l.push(i),i.lane=r|536870912),m):null}function bu(e){if(50<Ml)throw Ml=0,$h=null,Error(s(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var Or={};function $M(e,i,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(e,i,r,l){return new $M(e,i,r,l)}function Wf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Na(e,i){var r=e.alternate;return r===null?(r=Ti(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function B0(e,i){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Eu(e,i,r,l,h,m){var y=0;if(l=e,typeof e=="function")Wf(e)&&(y=1);else if(typeof e=="string")y=ay(e,r,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case H:return e=Ti(31,r,i,h),e.elementType=H,e.lanes=m,e;case E:return tr(r.children,h,m,i);case x:y=8,h|=24;break;case M:return e=Ti(12,r,i,h|2),e.elementType=M,e.lanes=m,e;case I:return e=Ti(13,r,i,h),e.elementType=I,e.lanes=m,e;case U:return e=Ti(19,r,i,h),e.elementType=U,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case P:y=10;break t;case R:y=9;break t;case D:y=11;break t;case b:y=14;break t;case L:y=16,l=null;break t}y=29,r=Error(s(130,e===null?"null":typeof e,"")),l=null}return i=Ti(y,r,i,h),i.elementType=e,i.type=l,i.lanes=m,i}function tr(e,i,r,l){return e=Ti(7,e,l,i),e.lanes=r,e}function qf(e,i,r){return e=Ti(6,e,null,i),e.lanes=r,e}function z0(e){var i=Ti(18,null,null,0);return i.stateNode=e,i}function Yf(e,i,r){return i=Ti(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var F0=new WeakMap;function Oi(e,i){if(typeof e=="object"&&e!==null){var r=F0.get(e);return r!==void 0?r:(i={value:e,source:i,stack:Je(i)},F0.set(e,i),i)}return{value:e,source:i,stack:Je(i)}}var Ir=[],Br=0,Au=null,$o=0,Ii=[],Bi=0,hs=null,fa=1,ha="";function Ua(e,i){Ir[Br++]=$o,Ir[Br++]=Au,Au=e,$o=i}function H0(e,i,r){Ii[Bi++]=fa,Ii[Bi++]=ha,Ii[Bi++]=hs,hs=e;var l=fa;e=ha;var h=32-pt(l)-1;l&=~(1<<h),r+=1;var m=32-pt(i)+h;if(30<m){var y=h-h%5;m=(l&(1<<y)-1).toString(32),l>>=y,h-=y,fa=1<<32-pt(i)+h|r<<h|l,ha=m+e}else fa=1<<m|r<<h|l,ha=e}function Zf(e){e.return!==null&&(Ua(e,1),H0(e,1,0))}function Kf(e){for(;e===Au;)Au=Ir[--Br],Ir[Br]=null,$o=Ir[--Br],Ir[Br]=null;for(;e===hs;)hs=Ii[--Bi],Ii[Bi]=null,ha=Ii[--Bi],Ii[Bi]=null,fa=Ii[--Bi],Ii[Bi]=null}function G0(e,i){Ii[Bi++]=fa,Ii[Bi++]=ha,Ii[Bi++]=hs,fa=i.id,ha=i.overflow,hs=e}var Vn=null,tn=null,Ee=!1,ds=null,zi=!1,Qf=Error(s(519));function ps(e){var i=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tl(Oi(i,e)),Qf}function V0(e){var i=e.stateNode,r=e.type,l=e.memoizedProps;switch(i[Dn]=e,i[Gn]=l,r){case"dialog":_e("cancel",i),_e("close",i);break;case"iframe":case"object":case"embed":_e("load",i);break;case"video":case"audio":for(r=0;r<yl.length;r++)_e(yl[r],i);break;case"source":_e("error",i);break;case"img":case"image":case"link":_e("error",i),_e("load",i);break;case"details":_e("toggle",i);break;case"input":_e("invalid",i),ze(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":_e("invalid",i);break;case"textarea":_e("invalid",i),Ae(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||s_(i.textContent,r)?(l.popover!=null&&(_e("beforetoggle",i),_e("toggle",i)),l.onScroll!=null&&_e("scroll",i),l.onScrollEnd!=null&&_e("scrollend",i),l.onClick!=null&&(i.onclick=De),i=!0):i=!1,i||ps(e,!0)}function k0(e){for(Vn=e.return;Vn;)switch(Vn.tag){case 5:case 31:case 13:zi=!1;return;case 27:case 3:zi=!0;return;default:Vn=Vn.return}}function zr(e){if(e!==Vn)return!1;if(!Ee)return k0(e),Ee=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||pd(e.type,e.memoizedProps)),r=!r),r&&tn&&ps(e),k0(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));tn=p_(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));tn=p_(e)}else i===27?(i=tn,Rs(e.type)?(e=Sd,Sd=null,tn=e):tn=i):tn=Vn?Hi(e.stateNode.nextSibling):null;return!0}function er(){tn=Vn=null,Ee=!1}function Jf(){var e=ds;return e!==null&&(_i===null?_i=e:_i.push.apply(_i,e),ds=null),e}function tl(e){ds===null?ds=[e]:ds.push(e)}var jf=N(null),nr=null,Pa=null;function ms(e,i,r){St(jf,i._currentValue),i._currentValue=r}function Oa(e){e._currentValue=jf.current,j(jf)}function $f(e,i,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===r)break;e=e.return}}function th(e,i,r,l){var h=e.child;for(h!==null&&(h.return=e);h!==null;){var m=h.dependencies;if(m!==null){var y=h.child;m=m.firstContext;t:for(;m!==null;){var C=m;m=h;for(var V=0;V<i.length;V++)if(C.context===i[V]){m.lanes|=r,C=m.alternate,C!==null&&(C.lanes|=r),$f(m.return,r,e),l||(y=null);break t}m=C.next}}else if(h.tag===18){if(y=h.return,y===null)throw Error(s(341));y.lanes|=r,m=y.alternate,m!==null&&(m.lanes|=r),$f(y,r,e),y=null}else y=h.child;if(y!==null)y.return=h;else for(y=h;y!==null;){if(y===e){y=null;break}if(h=y.sibling,h!==null){h.return=y.return,y=h;break}y=y.return}h=y}}function Fr(e,i,r,l){e=null;for(var h=i,m=!1;h!==null;){if(!m){if((h.flags&524288)!==0)m=!0;else if((h.flags&262144)!==0)break}if(h.tag===10){var y=h.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var C=h.type;yi(h.pendingProps.value,y.value)||(e!==null?e.push(C):e=[C])}}else if(h===At.current){if(y=h.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==h.memoizedState.memoizedState&&(e!==null?e.push(wl):e=[wl])}h=h.return}e!==null&&th(i,e,r,l),i.flags|=262144}function wu(e){for(e=e.firstContext;e!==null;){if(!yi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ir(e){nr=e,Pa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function kn(e){return X0(nr,e)}function Ru(e,i){return nr===null&&ir(e),X0(e,i)}function X0(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},Pa===null){if(e===null)throw Error(s(308));Pa=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else Pa=Pa.next=i;return r}var tx=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},ex=a.unstable_scheduleCallback,nx=a.unstable_NormalPriority,bn={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function eh(){return{controller:new tx,data:new Map,refCount:0}}function el(e){e.refCount--,e.refCount===0&&ex(nx,function(){e.controller.abort()})}var nl=null,nh=0,Hr=0,Gr=null;function ix(e,i){if(nl===null){var r=nl=[];nh=0,Hr=sd(),Gr={status:"pending",value:void 0,then:function(l){r.push(l)}}}return nh++,i.then(W0,W0),i}function W0(){if(--nh===0&&nl!==null){Gr!==null&&(Gr.status="fulfilled");var e=nl;nl=null,Hr=0,Gr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function ax(e,i){var r=[],l={status:"pending",value:null,reason:null,then:function(h){r.push(h)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var h=0;h<r.length;h++)(0,r[h])(i)},function(h){for(l.status="rejected",l.reason=h,h=0;h<r.length;h++)(0,r[h])(void 0)}),l}var q0=B.S;B.S=function(e,i){Cv=K(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&ix(e,i),q0!==null&&q0(e,i)};var ar=N(null);function ih(){var e=ar.current;return e!==null?e:Ke.pooledCache}function Cu(e,i){i===null?St(ar,ar.current):St(ar,i.pool)}function Y0(){var e=ih();return e===null?null:{parent:bn._currentValue,pool:e}}var Vr=Error(s(460)),ah=Error(s(474)),Du=Error(s(542)),Lu={then:function(){}};function Z0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function K0(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(De,De),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,J0(e),e;default:if(typeof i.status=="string")i.then(De,De);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var h=i;h.status="fulfilled",h.value=l}},function(l){if(i.status==="pending"){var h=i;h.status="rejected",h.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,J0(e),e}throw rr=i,Vr}}function sr(e){try{var i=e._init;return i(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(rr=r,Vr):r}}var rr=null;function Q0(){if(rr===null)throw Error(s(459));var e=rr;return rr=null,e}function J0(e){if(e===Vr||e===Du)throw Error(s(483))}var kr=null,il=0;function Nu(e){var i=il;return il+=1,kr===null&&(kr=[]),K0(kr,e,i)}function al(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Uu(e,i){throw i.$$typeof===v?Error(s(525)):(e=Object.prototype.toString.call(i),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function j0(e){function i(J,Z){if(e){var it=J.deletions;it===null?(J.deletions=[Z],J.flags|=16):it.push(Z)}}function r(J,Z){if(!e)return null;for(;Z!==null;)i(J,Z),Z=Z.sibling;return null}function l(J){for(var Z=new Map;J!==null;)J.key!==null?Z.set(J.key,J):Z.set(J.index,J),J=J.sibling;return Z}function h(J,Z){return J=Na(J,Z),J.index=0,J.sibling=null,J}function m(J,Z,it){return J.index=it,e?(it=J.alternate,it!==null?(it=it.index,it<Z?(J.flags|=67108866,Z):it):(J.flags|=67108866,Z)):(J.flags|=1048576,Z)}function y(J){return e&&J.alternate===null&&(J.flags|=67108866),J}function C(J,Z,it,Mt){return Z===null||Z.tag!==6?(Z=qf(it,J.mode,Mt),Z.return=J,Z):(Z=h(Z,it),Z.return=J,Z)}function V(J,Z,it,Mt){var Jt=it.type;return Jt===E?_t(J,Z,it.props.children,Mt,it.key):Z!==null&&(Z.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===L&&sr(Jt)===Z.type)?(Z=h(Z,it.props),al(Z,it),Z.return=J,Z):(Z=Eu(it.type,it.key,it.props,null,J.mode,Mt),al(Z,it),Z.return=J,Z)}function st(J,Z,it,Mt){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==it.containerInfo||Z.stateNode.implementation!==it.implementation?(Z=Yf(it,J.mode,Mt),Z.return=J,Z):(Z=h(Z,it.children||[]),Z.return=J,Z)}function _t(J,Z,it,Mt,Jt){return Z===null||Z.tag!==7?(Z=tr(it,J.mode,Mt,Jt),Z.return=J,Z):(Z=h(Z,it),Z.return=J,Z)}function xt(J,Z,it){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Z=qf(""+Z,J.mode,it),Z.return=J,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case S:return it=Eu(Z.type,Z.key,Z.props,null,J.mode,it),al(it,Z),it.return=J,it;case T:return Z=Yf(Z,J.mode,it),Z.return=J,Z;case L:return Z=sr(Z),xt(J,Z,it)}if(at(Z)||Y(Z))return Z=tr(Z,J.mode,it,null),Z.return=J,Z;if(typeof Z.then=="function")return xt(J,Nu(Z),it);if(Z.$$typeof===P)return xt(J,Ru(J,Z),it);Uu(J,Z)}return null}function ot(J,Z,it,Mt){var Jt=Z!==null?Z.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Jt!==null?null:C(J,Z,""+it,Mt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case S:return it.key===Jt?V(J,Z,it,Mt):null;case T:return it.key===Jt?st(J,Z,it,Mt):null;case L:return it=sr(it),ot(J,Z,it,Mt)}if(at(it)||Y(it))return Jt!==null?null:_t(J,Z,it,Mt,null);if(typeof it.then=="function")return ot(J,Z,Nu(it),Mt);if(it.$$typeof===P)return ot(J,Z,Ru(J,it),Mt);Uu(J,it)}return null}function ft(J,Z,it,Mt,Jt){if(typeof Mt=="string"&&Mt!==""||typeof Mt=="number"||typeof Mt=="bigint")return J=J.get(it)||null,C(Z,J,""+Mt,Jt);if(typeof Mt=="object"&&Mt!==null){switch(Mt.$$typeof){case S:return J=J.get(Mt.key===null?it:Mt.key)||null,V(Z,J,Mt,Jt);case T:return J=J.get(Mt.key===null?it:Mt.key)||null,st(Z,J,Mt,Jt);case L:return Mt=sr(Mt),ft(J,Z,it,Mt,Jt)}if(at(Mt)||Y(Mt))return J=J.get(it)||null,_t(Z,J,Mt,Jt,null);if(typeof Mt.then=="function")return ft(J,Z,it,Nu(Mt),Jt);if(Mt.$$typeof===P)return ft(J,Z,it,Ru(Z,Mt),Jt);Uu(Z,Mt)}return null}function qt(J,Z,it,Mt){for(var Jt=null,Le=null,Kt=Z,de=Z=0,ye=null;Kt!==null&&de<it.length;de++){Kt.index>de?(ye=Kt,Kt=null):ye=Kt.sibling;var Ne=ot(J,Kt,it[de],Mt);if(Ne===null){Kt===null&&(Kt=ye);break}e&&Kt&&Ne.alternate===null&&i(J,Kt),Z=m(Ne,Z,de),Le===null?Jt=Ne:Le.sibling=Ne,Le=Ne,Kt=ye}if(de===it.length)return r(J,Kt),Ee&&Ua(J,de),Jt;if(Kt===null){for(;de<it.length;de++)Kt=xt(J,it[de],Mt),Kt!==null&&(Z=m(Kt,Z,de),Le===null?Jt=Kt:Le.sibling=Kt,Le=Kt);return Ee&&Ua(J,de),Jt}for(Kt=l(Kt);de<it.length;de++)ye=ft(Kt,J,de,it[de],Mt),ye!==null&&(e&&ye.alternate!==null&&Kt.delete(ye.key===null?de:ye.key),Z=m(ye,Z,de),Le===null?Jt=ye:Le.sibling=ye,Le=ye);return e&&Kt.forEach(function(Us){return i(J,Us)}),Ee&&Ua(J,de),Jt}function ne(J,Z,it,Mt){if(it==null)throw Error(s(151));for(var Jt=null,Le=null,Kt=Z,de=Z=0,ye=null,Ne=it.next();Kt!==null&&!Ne.done;de++,Ne=it.next()){Kt.index>de?(ye=Kt,Kt=null):ye=Kt.sibling;var Us=ot(J,Kt,Ne.value,Mt);if(Us===null){Kt===null&&(Kt=ye);break}e&&Kt&&Us.alternate===null&&i(J,Kt),Z=m(Us,Z,de),Le===null?Jt=Us:Le.sibling=Us,Le=Us,Kt=ye}if(Ne.done)return r(J,Kt),Ee&&Ua(J,de),Jt;if(Kt===null){for(;!Ne.done;de++,Ne=it.next())Ne=xt(J,Ne.value,Mt),Ne!==null&&(Z=m(Ne,Z,de),Le===null?Jt=Ne:Le.sibling=Ne,Le=Ne);return Ee&&Ua(J,de),Jt}for(Kt=l(Kt);!Ne.done;de++,Ne=it.next())Ne=ft(Kt,J,de,Ne.value,Mt),Ne!==null&&(e&&Ne.alternate!==null&&Kt.delete(Ne.key===null?de:Ne.key),Z=m(Ne,Z,de),Le===null?Jt=Ne:Le.sibling=Ne,Le=Ne);return e&&Kt.forEach(function(my){return i(J,my)}),Ee&&Ua(J,de),Jt}function qe(J,Z,it,Mt){if(typeof it=="object"&&it!==null&&it.type===E&&it.key===null&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case S:t:{for(var Jt=it.key;Z!==null;){if(Z.key===Jt){if(Jt=it.type,Jt===E){if(Z.tag===7){r(J,Z.sibling),Mt=h(Z,it.props.children),Mt.return=J,J=Mt;break t}}else if(Z.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===L&&sr(Jt)===Z.type){r(J,Z.sibling),Mt=h(Z,it.props),al(Mt,it),Mt.return=J,J=Mt;break t}r(J,Z);break}else i(J,Z);Z=Z.sibling}it.type===E?(Mt=tr(it.props.children,J.mode,Mt,it.key),Mt.return=J,J=Mt):(Mt=Eu(it.type,it.key,it.props,null,J.mode,Mt),al(Mt,it),Mt.return=J,J=Mt)}return y(J);case T:t:{for(Jt=it.key;Z!==null;){if(Z.key===Jt)if(Z.tag===4&&Z.stateNode.containerInfo===it.containerInfo&&Z.stateNode.implementation===it.implementation){r(J,Z.sibling),Mt=h(Z,it.children||[]),Mt.return=J,J=Mt;break t}else{r(J,Z);break}else i(J,Z);Z=Z.sibling}Mt=Yf(it,J.mode,Mt),Mt.return=J,J=Mt}return y(J);case L:return it=sr(it),qe(J,Z,it,Mt)}if(at(it))return qt(J,Z,it,Mt);if(Y(it)){if(Jt=Y(it),typeof Jt!="function")throw Error(s(150));return it=Jt.call(it),ne(J,Z,it,Mt)}if(typeof it.then=="function")return qe(J,Z,Nu(it),Mt);if(it.$$typeof===P)return qe(J,Z,Ru(J,it),Mt);Uu(J,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,Z!==null&&Z.tag===6?(r(J,Z.sibling),Mt=h(Z,it),Mt.return=J,J=Mt):(r(J,Z),Mt=qf(it,J.mode,Mt),Mt.return=J,J=Mt),y(J)):r(J,Z)}return function(J,Z,it,Mt){try{il=0;var Jt=qe(J,Z,it,Mt);return kr=null,Jt}catch(Kt){if(Kt===Vr||Kt===Du)throw Kt;var Le=Ti(29,Kt,null,J.mode);return Le.lanes=Mt,Le.return=J,Le}}}var or=j0(!0),$0=j0(!1),gs=!1;function sh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rh(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _s(e,i,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Pe&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,i=bu(e),I0(e,null,r),i}return Tu(e,l,i,r),bu(e)}function sl(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,ce(e,r)}}function oh(e,i){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var h=null,m=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};m===null?h=m=y:m=m.next=y,r=r.next}while(r!==null);m===null?h=m=i:m=m.next=i}else h=m=i;r={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var lh=!1;function rl(){if(lh){var e=Gr;if(e!==null)throw e}}function ol(e,i,r,l){lh=!1;var h=e.updateQueue;gs=!1;var m=h.firstBaseUpdate,y=h.lastBaseUpdate,C=h.shared.pending;if(C!==null){h.shared.pending=null;var V=C,st=V.next;V.next=null,y===null?m=st:y.next=st,y=V;var _t=e.alternate;_t!==null&&(_t=_t.updateQueue,C=_t.lastBaseUpdate,C!==y&&(C===null?_t.firstBaseUpdate=st:C.next=st,_t.lastBaseUpdate=V))}if(m!==null){var xt=h.baseState;y=0,_t=st=V=null,C=m;do{var ot=C.lane&-536870913,ft=ot!==C.lane;if(ft?(xe&ot)===ot:(l&ot)===ot){ot!==0&&ot===Hr&&(lh=!0),_t!==null&&(_t=_t.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var qt=e,ne=C;ot=i;var qe=r;switch(ne.tag){case 1:if(qt=ne.payload,typeof qt=="function"){xt=qt.call(qe,xt,ot);break t}xt=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=ne.payload,ot=typeof qt=="function"?qt.call(qe,xt,ot):qt,ot==null)break t;xt=_({},xt,ot);break t;case 2:gs=!0}}ot=C.callback,ot!==null&&(e.flags|=64,ft&&(e.flags|=8192),ft=h.callbacks,ft===null?h.callbacks=[ot]:ft.push(ot))}else ft={lane:ot,tag:C.tag,payload:C.payload,callback:C.callback,next:null},_t===null?(st=_t=ft,V=xt):_t=_t.next=ft,y|=ot;if(C=C.next,C===null){if(C=h.shared.pending,C===null)break;ft=C,C=ft.next,ft.next=null,h.lastBaseUpdate=ft,h.shared.pending=null}}while(!0);_t===null&&(V=xt),h.baseState=V,h.firstBaseUpdate=st,h.lastBaseUpdate=_t,m===null&&(h.shared.lanes=0),Ts|=y,e.lanes=y,e.memoizedState=xt}}function tg(e,i){if(typeof e!="function")throw Error(s(191,e));e.call(i)}function eg(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)tg(r[e],i)}var Xr=N(null),Pu=N(0);function ng(e,i){e=Xa,St(Pu,e),St(Xr,i),Xa=e|i.baseLanes}function uh(){St(Pu,Xa),St(Xr,Xr.current)}function ch(){Xa=Pu.current,j(Xr),j(Pu)}var bi=N(null),Fi=null;function Ss(e){var i=e.alternate;St(_n,_n.current&1),St(bi,e),Fi===null&&(i===null||Xr.current!==null||i.memoizedState!==null)&&(Fi=e)}function fh(e){St(_n,_n.current),St(bi,e),Fi===null&&(Fi=e)}function ig(e){e.tag===22?(St(_n,_n.current),St(bi,e),Fi===null&&(Fi=e)):Ms()}function Ms(){St(_n,_n.current),St(bi,bi.current)}function Ei(e){j(bi),Fi===e&&(Fi=null),j(_n)}var _n=N(0);function Ou(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||vd(r)||_d(r)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ia=0,he=null,Xe=null,En=null,Iu=!1,Wr=!1,lr=!1,Bu=0,ll=0,qr=null,sx=0;function hn(){throw Error(s(321))}function hh(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!yi(e[r],i[r]))return!1;return!0}function dh(e,i,r,l,h,m){return Ia=m,he=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?Hg:Rh,lr=!1,m=r(l,h),lr=!1,Wr&&(m=sg(i,r,l,h)),ag(e),m}function ag(e){B.H=fl;var i=Xe!==null&&Xe.next!==null;if(Ia=0,En=Xe=he=null,Iu=!1,ll=0,qr=null,i)throw Error(s(300));e===null||An||(e=e.dependencies,e!==null&&wu(e)&&(An=!0))}function sg(e,i,r,l){he=e;var h=0;do{if(Wr&&(qr=null),ll=0,Wr=!1,25<=h)throw Error(s(301));if(h+=1,En=Xe=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}B.H=Gg,m=i(r,l)}while(Wr);return m}function rx(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?ul(i):i,e=e.useState()[0],(Xe!==null?Xe.memoizedState:null)!==e&&(he.flags|=1024),i}function ph(){var e=Bu!==0;return Bu=0,e}function mh(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function gh(e){if(Iu){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Iu=!1}Ia=0,En=Xe=he=null,Wr=!1,ll=Bu=0,qr=null}function si(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?he.memoizedState=En=e:En=En.next=e,En}function Sn(){if(Xe===null){var e=he.alternate;e=e!==null?e.memoizedState:null}else e=Xe.next;var i=En===null?he.memoizedState:En.next;if(i!==null)En=i,Xe=e;else{if(e===null)throw he.alternate===null?Error(s(467)):Error(s(310));Xe=e,e={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},En===null?he.memoizedState=En=e:En=En.next=e}return En}function zu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ul(e){var i=ll;return ll+=1,qr===null&&(qr=[]),e=K0(qr,e,i),i=he,(En===null?i.memoizedState:En.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?Hg:Rh),e}function Fu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ul(e);if(e.$$typeof===P)return kn(e)}throw Error(s(438,String(e)))}function vh(e){var i=null,r=he.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=he.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(h){return h.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=zu(),he.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),l=0;l<e;l++)r[l]=F;return i.index++,r}function Ba(e,i){return typeof i=="function"?i(e):i}function Hu(e){var i=Sn();return _h(i,Xe,e)}function _h(e,i,r){var l=e.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=r;var h=e.baseQueue,m=l.pending;if(m!==null){if(h!==null){var y=h.next;h.next=m.next,m.next=y}i.baseQueue=h=m,l.pending=null}if(m=e.baseState,h===null)e.memoizedState=m;else{i=h.next;var C=y=null,V=null,st=i,_t=!1;do{var xt=st.lane&-536870913;if(xt!==st.lane?(xe&xt)===xt:(Ia&xt)===xt){var ot=st.revertLane;if(ot===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null}),xt===Hr&&(_t=!0);else if((Ia&ot)===ot){st=st.next,ot===Hr&&(_t=!0);continue}else xt={lane:0,revertLane:st.revertLane,gesture:null,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null},V===null?(C=V=xt,y=m):V=V.next=xt,he.lanes|=ot,Ts|=ot;xt=st.action,lr&&r(m,xt),m=st.hasEagerState?st.eagerState:r(m,xt)}else ot={lane:xt,revertLane:st.revertLane,gesture:st.gesture,action:st.action,hasEagerState:st.hasEagerState,eagerState:st.eagerState,next:null},V===null?(C=V=ot,y=m):V=V.next=ot,he.lanes|=xt,Ts|=xt;st=st.next}while(st!==null&&st!==i);if(V===null?y=m:V.next=C,!yi(m,e.memoizedState)&&(An=!0,_t&&(r=Gr,r!==null)))throw r;e.memoizedState=m,e.baseState=y,e.baseQueue=V,l.lastRenderedState=m}return h===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Sh(e){var i=Sn(),r=i.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=e;var l=r.dispatch,h=r.pending,m=i.memoizedState;if(h!==null){r.pending=null;var y=h=h.next;do m=e(m,y.action),y=y.next;while(y!==h);yi(m,i.memoizedState)||(An=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),r.lastRenderedState=m}return[m,l]}function rg(e,i,r){var l=he,h=Sn(),m=Ee;if(m){if(r===void 0)throw Error(s(407));r=r()}else r=i();var y=!yi((Xe||h).memoizedState,r);if(y&&(h.memoizedState=r,An=!0),h=h.queue,yh(ug.bind(null,l,h,e),[e]),h.getSnapshot!==i||y||En!==null&&En.memoizedState.tag&1){if(l.flags|=2048,Yr(9,{destroy:void 0},lg.bind(null,l,h,r,i),null),Ke===null)throw Error(s(349));m||(Ia&127)!==0||og(l,i,r)}return r}function og(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=he.updateQueue,i===null?(i=zu(),he.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function lg(e,i,r,l){i.value=r,i.getSnapshot=l,cg(i)&&fg(e)}function ug(e,i,r){return r(function(){cg(i)&&fg(e)})}function cg(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!yi(e,r)}catch{return!0}}function fg(e){var i=$s(e,2);i!==null&&Si(i,e,2)}function Mh(e){var i=si();if(typeof e=="function"){var r=e;if(e=r(),lr){Tt(!0);try{r()}finally{Tt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:e},i}function hg(e,i,r,l){return e.baseState=r,_h(e,Xe,typeof l=="function"?l:Ba)}function ox(e,i,r,l,h){if(ku(e))throw Error(s(485));if(e=i.action,e!==null){var m={payload:h,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){m.listeners.push(y)}};B.T!==null?r(!0):m.isTransition=!1,l(m),r=i.pending,r===null?(m.next=i.pending=m,dg(i,m)):(m.next=r.next,i.pending=r.next=m)}}function dg(e,i){var r=i.action,l=i.payload,h=e.state;if(i.isTransition){var m=B.T,y={};B.T=y;try{var C=r(h,l),V=B.S;V!==null&&V(y,C),pg(e,i,C)}catch(st){xh(e,i,st)}finally{m!==null&&y.types!==null&&(m.types=y.types),B.T=m}}else try{m=r(h,l),pg(e,i,m)}catch(st){xh(e,i,st)}}function pg(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){mg(e,i,l)},function(l){return xh(e,i,l)}):mg(e,i,r)}function mg(e,i,r){i.status="fulfilled",i.value=r,gg(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,dg(e,r)))}function xh(e,i,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,gg(i),i=i.next;while(i!==l)}e.action=null}function gg(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function vg(e,i){return i}function _g(e,i){if(Ee){var r=Ke.formState;if(r!==null){t:{var l=he;if(Ee){if(tn){e:{for(var h=tn,m=zi;h.nodeType!==8;){if(!m){h=null;break e}if(h=Hi(h.nextSibling),h===null){h=null;break e}}m=h.data,h=m==="F!"||m==="F"?h:null}if(h){tn=Hi(h.nextSibling),l=h.data==="F!";break t}}ps(l)}l=!1}l&&(i=r[0])}}return r=si(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vg,lastRenderedState:i},r.queue=l,r=Bg.bind(null,he,l),l.dispatch=r,l=Mh(!1),m=wh.bind(null,he,!1,l.queue),l=si(),h={state:i,dispatch:null,action:e,pending:null},l.queue=h,r=ox.bind(null,he,h,m,r),h.dispatch=r,l.memoizedState=e,[i,r,!1]}function Sg(e){var i=Sn();return Mg(i,Xe,e)}function Mg(e,i,r){if(i=_h(e,i,vg)[0],e=Hu(Ba)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=ul(i)}catch(y){throw y===Vr?Du:y}else l=i;i=Sn();var h=i.queue,m=h.dispatch;return r!==i.memoizedState&&(he.flags|=2048,Yr(9,{destroy:void 0},lx.bind(null,h,r),null)),[l,m,e]}function lx(e,i){e.action=i}function xg(e){var i=Sn(),r=Xe;if(r!==null)return Mg(i,r,e);Sn(),i=i.memoizedState,r=Sn();var l=r.queue.dispatch;return r.memoizedState=e,[i,l,!1]}function Yr(e,i,r,l){return e={tag:e,create:r,deps:l,inst:i,next:null},i=he.updateQueue,i===null&&(i=zu(),he.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,i.lastEffect=e),e}function yg(){return Sn().memoizedState}function Gu(e,i,r,l){var h=si();he.flags|=e,h.memoizedState=Yr(1|i,{destroy:void 0},r,l===void 0?null:l)}function Vu(e,i,r,l){var h=Sn();l=l===void 0?null:l;var m=h.memoizedState.inst;Xe!==null&&l!==null&&hh(l,Xe.memoizedState.deps)?h.memoizedState=Yr(i,m,r,l):(he.flags|=e,h.memoizedState=Yr(1|i,m,r,l))}function Tg(e,i){Gu(8390656,8,e,i)}function yh(e,i){Vu(2048,8,e,i)}function ux(e){he.flags|=4;var i=he.updateQueue;if(i===null)i=zu(),he.updateQueue=i,i.events=[e];else{var r=i.events;r===null?i.events=[e]:r.push(e)}}function bg(e){var i=Sn().memoizedState;return ux({ref:i,nextImpl:e}),function(){if((Pe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}function Eg(e,i){return Vu(4,2,e,i)}function Ag(e,i){return Vu(4,4,e,i)}function wg(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function Rg(e,i,r){r=r!=null?r.concat([e]):null,Vu(4,4,wg.bind(null,i,e),r)}function Th(){}function Cg(e,i){var r=Sn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&hh(i,l[1])?l[0]:(r.memoizedState=[e,i],e)}function Dg(e,i){var r=Sn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&hh(i,l[1]))return l[0];if(l=e(),lr){Tt(!0);try{e()}finally{Tt(!1)}}return r.memoizedState=[l,i],l}function bh(e,i,r){return r===void 0||(Ia&1073741824)!==0&&(xe&261930)===0?e.memoizedState=i:(e.memoizedState=r,e=Lv(),he.lanes|=e,Ts|=e,r)}function Lg(e,i,r,l){return yi(r,i)?r:Xr.current!==null?(e=bh(e,r,l),yi(e,i)||(An=!0),e):(Ia&42)===0||(Ia&1073741824)!==0&&(xe&261930)===0?(An=!0,e.memoizedState=r):(e=Lv(),he.lanes|=e,Ts|=e,i)}function Ng(e,i,r,l,h){var m=z.p;z.p=m!==0&&8>m?m:8;var y=B.T,C={};B.T=C,wh(e,!1,i,r);try{var V=h(),st=B.S;if(st!==null&&st(C,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var _t=ax(V,l);cl(e,i,_t,Ri(e))}else cl(e,i,l,Ri(e))}catch(xt){cl(e,i,{then:function(){},status:"rejected",reason:xt},Ri())}finally{z.p=m,y!==null&&C.types!==null&&(y.types=C.types),B.T=y}}function cx(){}function Eh(e,i,r,l){if(e.tag!==5)throw Error(s(476));var h=Ug(e).queue;Ng(e,h,i,lt,r===null?cx:function(){return Pg(e),r(l)})}function Ug(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:lt,baseState:lt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:lt},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function Pg(e){var i=Ug(e);i.next===null&&(i=e.alternate.memoizedState),cl(e,i.next.queue,{},Ri())}function Ah(){return kn(wl)}function Og(){return Sn().memoizedState}function Ig(){return Sn().memoizedState}function fx(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=Ri();e=vs(r);var l=_s(i,e,r);l!==null&&(Si(l,i,r),sl(l,i,r)),i={cache:eh()},e.payload=i;return}i=i.return}}function hx(e,i,r){var l=Ri();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ku(e)?zg(i,r):(r=Xf(e,i,r,l),r!==null&&(Si(r,e,l),Fg(r,i,l)))}function Bg(e,i,r){var l=Ri();cl(e,i,r,l)}function cl(e,i,r,l){var h={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(ku(e))zg(i,h);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var y=i.lastRenderedState,C=m(y,r);if(h.hasEagerState=!0,h.eagerState=C,yi(C,y))return Tu(e,i,h,0),Ke===null&&yu(),!1}catch{}if(r=Xf(e,i,h,l),r!==null)return Si(r,e,l),Fg(r,i,l),!0}return!1}function wh(e,i,r,l){if(l={lane:2,revertLane:sd(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ku(e)){if(i)throw Error(s(479))}else i=Xf(e,r,l,2),i!==null&&Si(i,e,2)}function ku(e){var i=e.alternate;return e===he||i!==null&&i===he}function zg(e,i){Wr=Iu=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function Fg(e,i,r){if((r&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,ce(e,r)}}var fl={readContext:kn,use:Fu,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn};fl.useEffectEvent=hn;var Hg={readContext:kn,use:Fu,useCallback:function(e,i){return si().memoizedState=[e,i===void 0?null:i],e},useContext:kn,useEffect:Tg,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,Gu(4194308,4,wg.bind(null,i,e),r)},useLayoutEffect:function(e,i){return Gu(4194308,4,e,i)},useInsertionEffect:function(e,i){Gu(4,2,e,i)},useMemo:function(e,i){var r=si();i=i===void 0?null:i;var l=e();if(lr){Tt(!0);try{e()}finally{Tt(!1)}}return r.memoizedState=[l,i],l},useReducer:function(e,i,r){var l=si();if(r!==void 0){var h=r(i);if(lr){Tt(!0);try{r(i)}finally{Tt(!1)}}}else h=i;return l.memoizedState=l.baseState=h,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:h},l.queue=e,e=e.dispatch=hx.bind(null,he,e),[l.memoizedState,e]},useRef:function(e){var i=si();return e={current:e},i.memoizedState=e},useState:function(e){e=Mh(e);var i=e.queue,r=Bg.bind(null,he,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Th,useDeferredValue:function(e,i){var r=si();return bh(r,e,i)},useTransition:function(){var e=Mh(!1);return e=Ng.bind(null,he,e.queue,!0,!1),si().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var l=he,h=si();if(Ee){if(r===void 0)throw Error(s(407));r=r()}else{if(r=i(),Ke===null)throw Error(s(349));(xe&127)!==0||og(l,i,r)}h.memoizedState=r;var m={value:r,getSnapshot:i};return h.queue=m,Tg(ug.bind(null,l,m,e),[e]),l.flags|=2048,Yr(9,{destroy:void 0},lg.bind(null,l,m,r,i),null),r},useId:function(){var e=si(),i=Ke.identifierPrefix;if(Ee){var r=ha,l=fa;r=(l&~(1<<32-pt(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=Bu++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=sx++,i="_"+i+"r_"+r.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Ah,useFormState:_g,useActionState:_g,useOptimistic:function(e){var i=si();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=wh.bind(null,he,!0,r),r.dispatch=i,[e,i]},useMemoCache:vh,useCacheRefresh:function(){return si().memoizedState=fx.bind(null,he)},useEffectEvent:function(e){var i=si(),r={impl:e};return i.memoizedState=r,function(){if((Pe&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},Rh={readContext:kn,use:Fu,useCallback:Cg,useContext:kn,useEffect:yh,useImperativeHandle:Rg,useInsertionEffect:Eg,useLayoutEffect:Ag,useMemo:Dg,useReducer:Hu,useRef:yg,useState:function(){return Hu(Ba)},useDebugValue:Th,useDeferredValue:function(e,i){var r=Sn();return Lg(r,Xe.memoizedState,e,i)},useTransition:function(){var e=Hu(Ba)[0],i=Sn().memoizedState;return[typeof e=="boolean"?e:ul(e),i]},useSyncExternalStore:rg,useId:Og,useHostTransitionStatus:Ah,useFormState:Sg,useActionState:Sg,useOptimistic:function(e,i){var r=Sn();return hg(r,Xe,e,i)},useMemoCache:vh,useCacheRefresh:Ig};Rh.useEffectEvent=bg;var Gg={readContext:kn,use:Fu,useCallback:Cg,useContext:kn,useEffect:yh,useImperativeHandle:Rg,useInsertionEffect:Eg,useLayoutEffect:Ag,useMemo:Dg,useReducer:Sh,useRef:yg,useState:function(){return Sh(Ba)},useDebugValue:Th,useDeferredValue:function(e,i){var r=Sn();return Xe===null?bh(r,e,i):Lg(r,Xe.memoizedState,e,i)},useTransition:function(){var e=Sh(Ba)[0],i=Sn().memoizedState;return[typeof e=="boolean"?e:ul(e),i]},useSyncExternalStore:rg,useId:Og,useHostTransitionStatus:Ah,useFormState:xg,useActionState:xg,useOptimistic:function(e,i){var r=Sn();return Xe!==null?hg(r,Xe,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:vh,useCacheRefresh:Ig};Gg.useEffectEvent=bg;function Ch(e,i,r,l){i=e.memoizedState,r=r(l,i),r=r==null?i:_({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Dh={enqueueSetState:function(e,i,r){e=e._reactInternals;var l=Ri(),h=vs(l);h.payload=i,r!=null&&(h.callback=r),i=_s(e,h,l),i!==null&&(Si(i,e,l),sl(i,e,l))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var l=Ri(),h=vs(l);h.tag=1,h.payload=i,r!=null&&(h.callback=r),i=_s(e,h,l),i!==null&&(Si(i,e,l),sl(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=Ri(),l=vs(r);l.tag=2,i!=null&&(l.callback=i),i=_s(e,l,r),i!==null&&(Si(i,e,r),sl(i,e,r))}};function Vg(e,i,r,l,h,m,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,m,y):i.prototype&&i.prototype.isPureReactComponent?!Jo(r,l)||!Jo(h,m):!0}function kg(e,i,r,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==e&&Dh.enqueueReplaceState(i,i.state,null)}function ur(e,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(e=e.defaultProps){r===i&&(r=_({},r));for(var h in e)r[h]===void 0&&(r[h]=e[h])}return r}function Xg(e){xu(e)}function Wg(e){console.error(e)}function qg(e){xu(e)}function Xu(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Yg(e,i,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(h){setTimeout(function(){throw h})}}function Lh(e,i,r){return r=vs(r),r.tag=3,r.payload={element:null},r.callback=function(){Xu(e,i)},r}function Zg(e){return e=vs(e),e.tag=3,e}function Kg(e,i,r,l){var h=r.type.getDerivedStateFromError;if(typeof h=="function"){var m=l.value;e.payload=function(){return h(m)},e.callback=function(){Yg(i,r,l)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){Yg(i,r,l),typeof h!="function"&&(bs===null?bs=new Set([this]):bs.add(this));var C=l.stack;this.componentDidCatch(l.value,{componentStack:C!==null?C:""})})}function dx(e,i,r,l,h){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&Fr(i,r,h,!0),r=bi.current,r!==null){switch(r.tag){case 31:case 13:return Fi===null?nc():r.alternate===null&&dn===0&&(dn=3),r.flags&=-257,r.flags|=65536,r.lanes=h,l===Lu?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),nd(e,l,h)),!1;case 22:return r.flags|=65536,l===Lu?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),nd(e,l,h)),!1}throw Error(s(435,r.tag))}return nd(e,l,h),nc(),!1}if(Ee)return i=bi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=h,l!==Qf&&(e=Error(s(422),{cause:l}),tl(Oi(e,r)))):(l!==Qf&&(i=Error(s(423),{cause:l}),tl(Oi(i,r))),e=e.current.alternate,e.flags|=65536,h&=-h,e.lanes|=h,l=Oi(l,r),h=Lh(e.stateNode,l,h),oh(e,h),dn!==4&&(dn=2)),!1;var m=Error(s(520),{cause:l});if(m=Oi(m,r),Sl===null?Sl=[m]:Sl.push(m),dn!==4&&(dn=2),i===null)return!0;l=Oi(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=h&-h,r.lanes|=e,e=Lh(r.stateNode,l,e),oh(r,e),!1;case 1:if(i=r.type,m=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(bs===null||!bs.has(m))))return r.flags|=65536,h&=-h,r.lanes|=h,h=Zg(h),Kg(h,e,r,l),oh(r,h),!1}r=r.return}while(r!==null);return!1}var Nh=Error(s(461)),An=!1;function Xn(e,i,r,l){i.child=e===null?$0(i,null,r,l):or(i,e.child,r,l)}function Qg(e,i,r,l,h){r=r.render;var m=i.ref;if("ref"in l){var y={};for(var C in l)C!=="ref"&&(y[C]=l[C])}else y=l;return ir(i),l=dh(e,i,r,y,m,h),C=ph(),e!==null&&!An?(mh(e,i,h),za(e,i,h)):(Ee&&C&&Zf(i),i.flags|=1,Xn(e,i,l,h),i.child)}function Jg(e,i,r,l,h){if(e===null){var m=r.type;return typeof m=="function"&&!Wf(m)&&m.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=m,jg(e,i,m,l,h)):(e=Eu(r.type,null,l,i,i.mode,h),e.ref=i.ref,e.return=i,i.child=e)}if(m=e.child,!Hh(e,h)){var y=m.memoizedProps;if(r=r.compare,r=r!==null?r:Jo,r(y,l)&&e.ref===i.ref)return za(e,i,h)}return i.flags|=1,e=Na(m,l),e.ref=i.ref,e.return=i,i.child=e}function jg(e,i,r,l,h){if(e!==null){var m=e.memoizedProps;if(Jo(m,l)&&e.ref===i.ref)if(An=!1,i.pendingProps=l=m,Hh(e,h))(e.flags&131072)!==0&&(An=!0);else return i.lanes=e.lanes,za(e,i,h)}return Uh(e,i,r,l,h)}function $g(e,i,r,l){var h=l.children,m=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(m=m!==null?m.baseLanes|r:r,e!==null){for(l=i.child=e.child,h=0;l!==null;)h=h|l.lanes|l.childLanes,l=l.sibling;l=h&~m}else l=0,i.child=null;return tv(e,i,m,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Cu(i,m!==null?m.cachePool:null),m!==null?ng(i,m):uh(),ig(i);else return l=i.lanes=536870912,tv(e,i,m!==null?m.baseLanes|r:r,r,l)}else m!==null?(Cu(i,m.cachePool),ng(i,m),Ms(),i.memoizedState=null):(e!==null&&Cu(i,null),uh(),Ms());return Xn(e,i,h,r),i.child}function hl(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function tv(e,i,r,l,h){var m=ih();return m=m===null?null:{parent:bn._currentValue,pool:m},i.memoizedState={baseLanes:r,cachePool:m},e!==null&&Cu(i,null),uh(),ig(i),e!==null&&Fr(e,i,l,!0),i.childLanes=h,null}function Wu(e,i){return i=Yu({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function ev(e,i,r){return or(i,e.child,null,r),e=Wu(i,i.pendingProps),e.flags|=2,Ei(i),i.memoizedState=null,e}function px(e,i,r){var l=i.pendingProps,h=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Ee){if(l.mode==="hidden")return e=Wu(i,l),i.lanes=536870912,hl(null,e);if(fh(i),(e=tn)?(e=d_(e,zi),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:hs!==null?{id:fa,overflow:ha}:null,retryLane:536870912,hydrationErrors:null},r=z0(e),r.return=i,i.child=r,Vn=i,tn=null)):e=null,e===null)throw ps(i);return i.lanes=536870912,null}return Wu(i,l)}var m=e.memoizedState;if(m!==null){var y=m.dehydrated;if(fh(i),h)if(i.flags&256)i.flags&=-257,i=ev(e,i,r);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(s(558));else if(An||Fr(e,i,r,!1),h=(r&e.childLanes)!==0,An||h){if(l=Ke,l!==null&&(y=It(l,r),y!==0&&y!==m.retryLane))throw m.retryLane=y,$s(e,y),Si(l,e,y),Nh;nc(),i=ev(e,i,r)}else e=m.treeContext,tn=Hi(y.nextSibling),Vn=i,Ee=!0,ds=null,zi=!1,e!==null&&G0(i,e),i=Wu(i,l),i.flags|=4096;return i}return e=Na(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function qu(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function Uh(e,i,r,l,h){return ir(i),r=dh(e,i,r,l,void 0,h),l=ph(),e!==null&&!An?(mh(e,i,h),za(e,i,h)):(Ee&&l&&Zf(i),i.flags|=1,Xn(e,i,r,h),i.child)}function nv(e,i,r,l,h,m){return ir(i),i.updateQueue=null,r=sg(i,l,r,h),ag(e),l=ph(),e!==null&&!An?(mh(e,i,m),za(e,i,m)):(Ee&&l&&Zf(i),i.flags|=1,Xn(e,i,r,m),i.child)}function iv(e,i,r,l,h){if(ir(i),i.stateNode===null){var m=Or,y=r.contextType;typeof y=="object"&&y!==null&&(m=kn(y)),m=new r(l,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Dh,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=l,m.state=i.memoizedState,m.refs={},sh(i),y=r.contextType,m.context=typeof y=="object"&&y!==null?kn(y):Or,m.state=i.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(Ch(i,r,y,l),m.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(y=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),y!==m.state&&Dh.enqueueReplaceState(m,m.state,null),ol(i,l,m,h),rl(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){m=i.stateNode;var C=i.memoizedProps,V=ur(r,C);m.props=V;var st=m.context,_t=r.contextType;y=Or,typeof _t=="object"&&_t!==null&&(y=kn(_t));var xt=r.getDerivedStateFromProps;_t=typeof xt=="function"||typeof m.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,_t||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(C||st!==y)&&kg(i,m,l,y),gs=!1;var ot=i.memoizedState;m.state=ot,ol(i,l,m,h),rl(),st=i.memoizedState,C||ot!==st||gs?(typeof xt=="function"&&(Ch(i,r,xt,l),st=i.memoizedState),(V=gs||Vg(i,r,V,l,ot,st,y))?(_t||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=st),m.props=l,m.state=st,m.context=y,l=V):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{m=i.stateNode,rh(e,i),y=i.memoizedProps,_t=ur(r,y),m.props=_t,xt=i.pendingProps,ot=m.context,st=r.contextType,V=Or,typeof st=="object"&&st!==null&&(V=kn(st)),C=r.getDerivedStateFromProps,(st=typeof C=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(y!==xt||ot!==V)&&kg(i,m,l,V),gs=!1,ot=i.memoizedState,m.state=ot,ol(i,l,m,h),rl();var ft=i.memoizedState;y!==xt||ot!==ft||gs||e!==null&&e.dependencies!==null&&wu(e.dependencies)?(typeof C=="function"&&(Ch(i,r,C,l),ft=i.memoizedState),(_t=gs||Vg(i,r,_t,l,ot,ft,V)||e!==null&&e.dependencies!==null&&wu(e.dependencies))?(st||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,ft,V),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,ft,V)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ft),m.props=l,m.state=ft,m.context=V,l=_t):(typeof m.componentDidUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(i.flags|=1024),l=!1)}return m=l,qu(e,i),l=(i.flags&128)!==0,m||l?(m=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,e!==null&&l?(i.child=or(i,e.child,null,h),i.child=or(i,null,r,h)):Xn(e,i,r,h),i.memoizedState=m.state,e=i.child):e=za(e,i,h),e}function av(e,i,r,l){return er(),i.flags|=256,Xn(e,i,r,l),i.child}var Ph={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Oh(e){return{baseLanes:e,cachePool:Y0()}}function Ih(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=wi),e}function sv(e,i,r){var l=i.pendingProps,h=!1,m=(i.flags&128)!==0,y;if((y=m)||(y=e!==null&&e.memoizedState===null?!1:(_n.current&2)!==0),y&&(h=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,e===null){if(Ee){if(h?Ss(i):Ms(),(e=tn)?(e=d_(e,zi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:hs!==null?{id:fa,overflow:ha}:null,retryLane:536870912,hydrationErrors:null},r=z0(e),r.return=i,i.child=r,Vn=i,tn=null)):e=null,e===null)throw ps(i);return _d(e)?i.lanes=32:i.lanes=536870912,null}var C=l.children;return l=l.fallback,h?(Ms(),h=i.mode,C=Yu({mode:"hidden",children:C},h),l=tr(l,h,r,null),C.return=i,l.return=i,C.sibling=l,i.child=C,l=i.child,l.memoizedState=Oh(r),l.childLanes=Ih(e,y,r),i.memoizedState=Ph,hl(null,l)):(Ss(i),Bh(i,C))}var V=e.memoizedState;if(V!==null&&(C=V.dehydrated,C!==null)){if(m)i.flags&256?(Ss(i),i.flags&=-257,i=zh(e,i,r)):i.memoizedState!==null?(Ms(),i.child=e.child,i.flags|=128,i=null):(Ms(),C=l.fallback,h=i.mode,l=Yu({mode:"visible",children:l.children},h),C=tr(C,h,r,null),C.flags|=2,l.return=i,C.return=i,l.sibling=C,i.child=l,or(i,e.child,null,r),l=i.child,l.memoizedState=Oh(r),l.childLanes=Ih(e,y,r),i.memoizedState=Ph,i=hl(null,l));else if(Ss(i),_d(C)){if(y=C.nextSibling&&C.nextSibling.dataset,y)var st=y.dgst;y=st,l=Error(s(419)),l.stack="",l.digest=y,tl({value:l,source:null,stack:null}),i=zh(e,i,r)}else if(An||Fr(e,i,r,!1),y=(r&e.childLanes)!==0,An||y){if(y=Ke,y!==null&&(l=It(y,r),l!==0&&l!==V.retryLane))throw V.retryLane=l,$s(e,l),Si(y,e,l),Nh;vd(C)||nc(),i=zh(e,i,r)}else vd(C)?(i.flags|=192,i.child=e.child,i=null):(e=V.treeContext,tn=Hi(C.nextSibling),Vn=i,Ee=!0,ds=null,zi=!1,e!==null&&G0(i,e),i=Bh(i,l.children),i.flags|=4096);return i}return h?(Ms(),C=l.fallback,h=i.mode,V=e.child,st=V.sibling,l=Na(V,{mode:"hidden",children:l.children}),l.subtreeFlags=V.subtreeFlags&65011712,st!==null?C=Na(st,C):(C=tr(C,h,r,null),C.flags|=2),C.return=i,l.return=i,l.sibling=C,i.child=l,hl(null,l),l=i.child,C=e.child.memoizedState,C===null?C=Oh(r):(h=C.cachePool,h!==null?(V=bn._currentValue,h=h.parent!==V?{parent:V,pool:V}:h):h=Y0(),C={baseLanes:C.baseLanes|r,cachePool:h}),l.memoizedState=C,l.childLanes=Ih(e,y,r),i.memoizedState=Ph,hl(e.child,l)):(Ss(i),r=e.child,e=r.sibling,r=Na(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,e!==null&&(y=i.deletions,y===null?(i.deletions=[e],i.flags|=16):y.push(e)),i.child=r,i.memoizedState=null,r)}function Bh(e,i){return i=Yu({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function Yu(e,i){return e=Ti(22,e,null,i),e.lanes=0,e}function zh(e,i,r){return or(i,e.child,null,r),e=Bh(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function rv(e,i,r){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),$f(e.return,i,r)}function Fh(e,i,r,l,h,m){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:h,treeForkCount:m}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=r,y.tailMode=h,y.treeForkCount=m)}function ov(e,i,r){var l=i.pendingProps,h=l.revealOrder,m=l.tail;l=l.children;var y=_n.current,C=(y&2)!==0;if(C?(y=y&1|2,i.flags|=128):y&=1,St(_n,y),Xn(e,i,l,r),l=Ee?$o:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rv(e,r,i);else if(e.tag===19)rv(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(h){case"forwards":for(r=i.child,h=null;r!==null;)e=r.alternate,e!==null&&Ou(e)===null&&(h=r),r=r.sibling;r=h,r===null?(h=i.child,i.child=null):(h=r.sibling,r.sibling=null),Fh(i,!1,h,r,m,l);break;case"backwards":case"unstable_legacy-backwards":for(r=null,h=i.child,i.child=null;h!==null;){if(e=h.alternate,e!==null&&Ou(e)===null){i.child=h;break}e=h.sibling,h.sibling=r,r=h,h=e}Fh(i,!0,r,null,m,l);break;case"together":Fh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function za(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),Ts|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(Fr(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(s(153));if(i.child!==null){for(e=i.child,r=Na(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=Na(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function Hh(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&wu(e)))}function mx(e,i,r){switch(i.tag){case 3:Rt(i,i.stateNode.containerInfo),ms(i,bn,e.memoizedState.cache),er();break;case 27:case 5:Qe(i);break;case 4:Rt(i,i.stateNode.containerInfo);break;case 10:ms(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,fh(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ss(i),i.flags|=128,null):(r&i.child.childLanes)!==0?sv(e,i,r):(Ss(i),e=za(e,i,r),e!==null?e.sibling:null);Ss(i);break;case 19:var h=(e.flags&128)!==0;if(l=(r&i.childLanes)!==0,l||(Fr(e,i,r,!1),l=(r&i.childLanes)!==0),h){if(l)return ov(e,i,r);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),St(_n,_n.current),l)break;return null;case 22:return i.lanes=0,$g(e,i,r,i.pendingProps);case 24:ms(i,bn,e.memoizedState.cache)}return za(e,i,r)}function lv(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)An=!0;else{if(!Hh(e,r)&&(i.flags&128)===0)return An=!1,mx(e,i,r);An=(e.flags&131072)!==0}else An=!1,Ee&&(i.flags&1048576)!==0&&H0(i,$o,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=sr(i.elementType),i.type=e,typeof e=="function")Wf(e)?(l=ur(e,l),i.tag=1,i=iv(null,i,e,l,r)):(i.tag=0,i=Uh(null,i,e,l,r));else{if(e!=null){var h=e.$$typeof;if(h===D){i.tag=11,i=Qg(null,i,e,l,r);break t}else if(h===b){i.tag=14,i=Jg(null,i,e,l,r);break t}}throw i=W(e)||e,Error(s(306,i,""))}}return i;case 0:return Uh(e,i,i.type,i.pendingProps,r);case 1:return l=i.type,h=ur(l,i.pendingProps),iv(e,i,l,h,r);case 3:t:{if(Rt(i,i.stateNode.containerInfo),e===null)throw Error(s(387));l=i.pendingProps;var m=i.memoizedState;h=m.element,rh(e,i),ol(i,l,null,r);var y=i.memoizedState;if(l=y.cache,ms(i,bn,l),l!==m.cache&&th(i,[bn],r,!0),rl(),l=y.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=av(e,i,l,r);break t}else if(l!==h){h=Oi(Error(s(424)),i),tl(h),i=av(e,i,l,r);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,tn=Hi(e.firstChild),Vn=i,Ee=!0,ds=null,zi=!0,r=$0(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(er(),l===h){i=za(e,i,r);break t}Xn(e,i,l,r)}i=i.child}return i;case 26:return qu(e,i),e===null?(r=S_(i.type,null,i.pendingProps,null))?i.memoizedState=r:Ee||(r=i.type,e=i.pendingProps,l=uc(yt.current).createElement(r),l[Dn]=i,l[Gn]=e,Wn(l,r,e),vn(l),i.stateNode=l):i.memoizedState=S_(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return Qe(i),e===null&&Ee&&(l=i.stateNode=g_(i.type,i.pendingProps,yt.current),Vn=i,zi=!0,h=tn,Rs(i.type)?(Sd=h,tn=Hi(l.firstChild)):tn=h),Xn(e,i,i.pendingProps.children,r),qu(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Ee&&((h=l=tn)&&(l=Wx(l,i.type,i.pendingProps,zi),l!==null?(i.stateNode=l,Vn=i,tn=Hi(l.firstChild),zi=!1,h=!0):h=!1),h||ps(i)),Qe(i),h=i.type,m=i.pendingProps,y=e!==null?e.memoizedProps:null,l=m.children,pd(h,m)?l=null:y!==null&&pd(h,y)&&(i.flags|=32),i.memoizedState!==null&&(h=dh(e,i,rx,null,null,r),wl._currentValue=h),qu(e,i),Xn(e,i,l,r),i.child;case 6:return e===null&&Ee&&((e=r=tn)&&(r=qx(r,i.pendingProps,zi),r!==null?(i.stateNode=r,Vn=i,tn=null,e=!0):e=!1),e||ps(i)),null;case 13:return sv(e,i,r);case 4:return Rt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=or(i,null,l,r):Xn(e,i,l,r),i.child;case 11:return Qg(e,i,i.type,i.pendingProps,r);case 7:return Xn(e,i,i.pendingProps,r),i.child;case 8:return Xn(e,i,i.pendingProps.children,r),i.child;case 12:return Xn(e,i,i.pendingProps.children,r),i.child;case 10:return l=i.pendingProps,ms(i,i.type,l.value),Xn(e,i,l.children,r),i.child;case 9:return h=i.type._context,l=i.pendingProps.children,ir(i),h=kn(h),l=l(h),i.flags|=1,Xn(e,i,l,r),i.child;case 14:return Jg(e,i,i.type,i.pendingProps,r);case 15:return jg(e,i,i.type,i.pendingProps,r);case 19:return ov(e,i,r);case 31:return px(e,i,r);case 22:return $g(e,i,r,i.pendingProps);case 24:return ir(i),l=kn(bn),e===null?(h=ih(),h===null&&(h=Ke,m=eh(),h.pooledCache=m,m.refCount++,m!==null&&(h.pooledCacheLanes|=r),h=m),i.memoizedState={parent:l,cache:h},sh(i),ms(i,bn,h)):((e.lanes&r)!==0&&(rh(e,i),ol(i,null,null,r),rl()),h=e.memoizedState,m=i.memoizedState,h.parent!==l?(h={parent:l,cache:l},i.memoizedState=h,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=h),ms(i,bn,l)):(l=m.cache,ms(i,bn,l),l!==h.cache&&th(i,[bn],r,!0))),Xn(e,i,i.pendingProps.children,r),i.child;case 29:throw i.pendingProps}throw Error(s(156,i.tag))}function Fa(e){e.flags|=4}function Gh(e,i,r,l,h){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(h&335544128)===h)if(e.stateNode.complete)e.flags|=8192;else if(Ov())e.flags|=8192;else throw rr=Lu,ah}else e.flags&=-16777217}function uv(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!b_(i))if(Ov())e.flags|=8192;else throw rr=Lu,ah}function Zu(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Lt():536870912,e.lanes|=i,Jr|=i)}function dl(e,i){if(!Ee)switch(e.tailMode){case"hidden":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function en(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(i)for(var h=e.child;h!==null;)r|=h.lanes|h.childLanes,l|=h.subtreeFlags&65011712,l|=h.flags&65011712,h.return=e,h=h.sibling;else for(h=e.child;h!==null;)r|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=e,h=h.sibling;return e.subtreeFlags|=l,e.childLanes=r,i}function gx(e,i,r){var l=i.pendingProps;switch(Kf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(i),null;case 1:return en(i),null;case 3:return r=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Oa(bn),Wt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(zr(i)?Fa(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Jf())),en(i),null;case 26:var h=i.type,m=i.memoizedState;return e===null?(Fa(i),m!==null?(en(i),uv(i,m)):(en(i),Gh(i,h,null,l,r))):m?m!==e.memoizedState?(Fa(i),en(i),uv(i,m)):(en(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&Fa(i),en(i),Gh(i,h,e,l,r)),null;case 27:if(jt(i),r=yt.current,h=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&Fa(i);else{if(!l){if(i.stateNode===null)throw Error(s(166));return en(i),null}e=Q.current,zr(i)?V0(i):(e=g_(h,l,r),i.stateNode=e,Fa(i))}return en(i),null;case 5:if(jt(i),h=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&Fa(i);else{if(!l){if(i.stateNode===null)throw Error(s(166));return en(i),null}if(m=Q.current,zr(i))V0(i);else{var y=uc(yt.current);switch(m){case 1:m=y.createElementNS("http://www.w3.org/2000/svg",h);break;case 2:m=y.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;default:switch(h){case"svg":m=y.createElementNS("http://www.w3.org/2000/svg",h);break;case"math":m=y.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;case"script":m=y.createElement("div"),m.innerHTML="<script><\/script>",m=m.removeChild(m.firstChild);break;case"select":m=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?m.multiple=!0:l.size&&(m.size=l.size);break;default:m=typeof l.is=="string"?y.createElement(h,{is:l.is}):y.createElement(h)}}m[Dn]=i,m[Gn]=l;t:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)m.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break t;for(;y.sibling===null;){if(y.return===null||y.return===i)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=m;t:switch(Wn(m,h,l),h){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Fa(i)}}return en(i),Gh(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,r),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&Fa(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(s(166));if(e=yt.current,zr(i)){if(e=i.stateNode,r=i.memoizedProps,l=null,h=Vn,h!==null)switch(h.tag){case 27:case 5:l=h.memoizedProps}e[Dn]=i,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||s_(e.nodeValue,r)),e||ps(i,!0)}else e=uc(e).createTextNode(l),e[Dn]=i,i.stateNode=e}return en(i),null;case 31:if(r=i.memoizedState,e===null||e.memoizedState!==null){if(l=zr(i),r!==null){if(e===null){if(!l)throw Error(s(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Dn]=i}else er(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),e=!1}else r=Jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return i.flags&256?(Ei(i),i):(Ei(i),null);if((i.flags&128)!==0)throw Error(s(558))}return en(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(h=zr(i),l!==null&&l.dehydrated!==null){if(e===null){if(!h)throw Error(s(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(s(317));h[Dn]=i}else er(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),h=!1}else h=Jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=h),h=!0;if(!h)return i.flags&256?(Ei(i),i):(Ei(i),null)}return Ei(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,e=e!==null&&e.memoizedState!==null,r&&(l=i.child,h=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(h=l.alternate.memoizedState.cachePool.pool),m=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==h&&(l.flags|=2048)),r!==e&&r&&(i.child.flags|=8192),Zu(i,i.updateQueue),en(i),null);case 4:return Wt(),e===null&&ud(i.stateNode.containerInfo),en(i),null;case 10:return Oa(i.type),en(i),null;case 19:if(j(_n),l=i.memoizedState,l===null)return en(i),null;if(h=(i.flags&128)!==0,m=l.rendering,m===null)if(h)dl(l,!1);else{if(dn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(m=Ou(e),m!==null){for(i.flags|=128,dl(l,!1),e=m.updateQueue,i.updateQueue=e,Zu(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)B0(r,e),r=r.sibling;return St(_n,_n.current&1|2),Ee&&Ua(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&K()>$u&&(i.flags|=128,h=!0,dl(l,!1),i.lanes=4194304)}else{if(!h)if(e=Ou(m),e!==null){if(i.flags|=128,h=!0,e=e.updateQueue,i.updateQueue=e,Zu(i,e),dl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!m.alternate&&!Ee)return en(i),null}else 2*K()-l.renderingStartTime>$u&&r!==536870912&&(i.flags|=128,h=!0,dl(l,!1),i.lanes=4194304);l.isBackwards?(m.sibling=i.child,i.child=m):(e=l.last,e!==null?e.sibling=m:i.child=m,l.last=m)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=K(),e.sibling=null,r=_n.current,St(_n,h?r&1|2:r&1),Ee&&Ua(i,l.treeForkCount),e):(en(i),null);case 22:case 23:return Ei(i),ch(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(en(i),i.subtreeFlags&6&&(i.flags|=8192)):en(i),r=i.updateQueue,r!==null&&Zu(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),e!==null&&j(ar),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),Oa(bn),en(i),null;case 25:return null;case 30:return null}throw Error(s(156,i.tag))}function vx(e,i){switch(Kf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return Oa(bn),Wt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return jt(i),null;case 31:if(i.memoizedState!==null){if(Ei(i),i.alternate===null)throw Error(s(340));er()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Ei(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(s(340));er()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return j(_n),null;case 4:return Wt(),null;case 10:return Oa(i.type),null;case 22:case 23:return Ei(i),ch(),e!==null&&j(ar),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return Oa(bn),null;case 25:return null;default:return null}}function cv(e,i){switch(Kf(i),i.tag){case 3:Oa(bn),Wt();break;case 26:case 27:case 5:jt(i);break;case 4:Wt();break;case 31:i.memoizedState!==null&&Ei(i);break;case 13:Ei(i);break;case 19:j(_n);break;case 10:Oa(i.type);break;case 22:case 23:Ei(i),ch(),e!==null&&j(ar);break;case 24:Oa(bn)}}function pl(e,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var h=l.next;r=h;do{if((r.tag&e)===e){l=void 0;var m=r.create,y=r.inst;l=m(),y.destroy=l}r=r.next}while(r!==h)}}catch(C){ke(i,i.return,C)}}function xs(e,i,r){try{var l=i.updateQueue,h=l!==null?l.lastEffect:null;if(h!==null){var m=h.next;l=m;do{if((l.tag&e)===e){var y=l.inst,C=y.destroy;if(C!==void 0){y.destroy=void 0,h=i;var V=r,st=C;try{st()}catch(_t){ke(h,V,_t)}}}l=l.next}while(l!==m)}}catch(_t){ke(i,i.return,_t)}}function fv(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{eg(i,r)}catch(l){ke(e,e.return,l)}}}function hv(e,i,r){r.props=ur(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){ke(e,i,l)}}function ml(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(h){ke(e,i,h)}}function da(e,i){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(h){ke(e,i,h)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(h){ke(e,i,h)}else r.current=null}function dv(e){var i=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(h){ke(e,e.return,h)}}function Vh(e,i,r){try{var l=e.stateNode;Fx(l,e.type,r,i),l[Gn]=i}catch(h){ke(e,e.return,h)}}function pv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Rs(e.type)||e.tag===4}function kh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||pv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Rs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xh(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(e),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=De));else if(l!==4&&(l===27&&Rs(e.type)&&(r=e.stateNode,i=null),e=e.child,e!==null))for(Xh(e,i,r),e=e.sibling;e!==null;)Xh(e,i,r),e=e.sibling}function Ku(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?r.insertBefore(e,i):r.appendChild(e);else if(l!==4&&(l===27&&Rs(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(Ku(e,i,r),e=e.sibling;e!==null;)Ku(e,i,r),e=e.sibling}function mv(e){var i=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,h=i.attributes;h.length;)i.removeAttributeNode(h[0]);Wn(i,l,r),i[Dn]=e,i[Gn]=r}catch(m){ke(e,e.return,m)}}var Ha=!1,wn=!1,Wh=!1,gv=typeof WeakSet=="function"?WeakSet:Set,Bn=null;function _x(e,i){if(e=e.containerInfo,hd=gc,e=R0(e),zf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var h=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var y=0,C=-1,V=-1,st=0,_t=0,xt=e,ot=null;e:for(;;){for(var ft;xt!==r||h!==0&&xt.nodeType!==3||(C=y+h),xt!==m||l!==0&&xt.nodeType!==3||(V=y+l),xt.nodeType===3&&(y+=xt.nodeValue.length),(ft=xt.firstChild)!==null;)ot=xt,xt=ft;for(;;){if(xt===e)break e;if(ot===r&&++st===h&&(C=y),ot===m&&++_t===l&&(V=y),(ft=xt.nextSibling)!==null)break;xt=ot,ot=xt.parentNode}xt=ft}r=C===-1||V===-1?null:{start:C,end:V}}else r=null}r=r||{start:0,end:0}}else r=null;for(dd={focusedElem:e,selectionRange:r},gc=!1,Bn=i;Bn!==null;)if(i=Bn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,Bn=e;else for(;Bn!==null;){switch(i=Bn,m=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)h=e[r],h.ref.impl=h.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,r=i,h=m.memoizedProps,m=m.memoizedState,l=r.stateNode;try{var qt=ur(r.type,h);e=l.getSnapshotBeforeUpdate(qt,m),l.__reactInternalSnapshotBeforeUpdate=e}catch(ne){ke(r,r.return,ne)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,r=e.nodeType,r===9)gd(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":gd(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=i.sibling,e!==null){e.return=i.return,Bn=e;break}Bn=i.return}}function vv(e,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Va(e,r),l&4&&pl(5,r);break;case 1:if(Va(e,r),l&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(y){ke(r,r.return,y)}else{var h=ur(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(h,i,e.__reactInternalSnapshotBeforeUpdate)}catch(y){ke(r,r.return,y)}}l&64&&fv(r),l&512&&ml(r,r.return);break;case 3:if(Va(e,r),l&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{eg(e,i)}catch(y){ke(r,r.return,y)}}break;case 27:i===null&&l&4&&mv(r);case 26:case 5:Va(e,r),i===null&&l&4&&dv(r),l&512&&ml(r,r.return);break;case 12:Va(e,r);break;case 31:Va(e,r),l&4&&Mv(e,r);break;case 13:Va(e,r),l&4&&xv(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=wx.bind(null,r),Yx(e,r))));break;case 22:if(l=r.memoizedState!==null||Ha,!l){i=i!==null&&i.memoizedState!==null||wn,h=Ha;var m=wn;Ha=l,(wn=i)&&!m?ka(e,r,(r.subtreeFlags&8772)!==0):Va(e,r),Ha=h,wn=m}break;case 30:break;default:Va(e,r)}}function _v(e){var i=e.alternate;i!==null&&(e.alternate=null,_v(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Cr(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var an=null,mi=!1;function Ga(e,i,r){for(r=r.child;r!==null;)Sv(e,i,r),r=r.sibling}function Sv(e,i,r){if($&&typeof $.onCommitFiberUnmount=="function")try{$.onCommitFiberUnmount(A,r)}catch{}switch(r.tag){case 26:wn||da(r,i),Ga(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:wn||da(r,i);var l=an,h=mi;Rs(r.type)&&(an=r.stateNode,mi=!1),Ga(e,i,r),bl(r.stateNode),an=l,mi=h;break;case 5:wn||da(r,i);case 6:if(l=an,h=mi,an=null,Ga(e,i,r),an=l,mi=h,an!==null)if(mi)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(r.stateNode)}catch(m){ke(r,i,m)}else try{an.removeChild(r.stateNode)}catch(m){ke(r,i,m)}break;case 18:an!==null&&(mi?(e=an,f_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),so(e)):f_(an,r.stateNode));break;case 4:l=an,h=mi,an=r.stateNode.containerInfo,mi=!0,Ga(e,i,r),an=l,mi=h;break;case 0:case 11:case 14:case 15:xs(2,r,i),wn||xs(4,r,i),Ga(e,i,r);break;case 1:wn||(da(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&hv(r,i,l)),Ga(e,i,r);break;case 21:Ga(e,i,r);break;case 22:wn=(l=wn)||r.memoizedState!==null,Ga(e,i,r),wn=l;break;default:Ga(e,i,r)}}function Mv(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{so(e)}catch(r){ke(i,i.return,r)}}}function xv(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{so(e)}catch(r){ke(i,i.return,r)}}function Sx(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new gv),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new gv),i;default:throw Error(s(435,e.tag))}}function Qu(e,i){var r=Sx(e);i.forEach(function(l){if(!r.has(l)){r.add(l);var h=Rx.bind(null,e,l);l.then(h,h)}})}function gi(e,i){var r=i.deletions;if(r!==null)for(var l=0;l<r.length;l++){var h=r[l],m=e,y=i,C=y;t:for(;C!==null;){switch(C.tag){case 27:if(Rs(C.type)){an=C.stateNode,mi=!1;break t}break;case 5:an=C.stateNode,mi=!1;break t;case 3:case 4:an=C.stateNode.containerInfo,mi=!0;break t}C=C.return}if(an===null)throw Error(s(160));Sv(m,y,h),an=null,mi=!1,m=h.alternate,m!==null&&(m.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)yv(i,e),i=i.sibling}var ji=null;function yv(e,i){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gi(i,e),vi(e),l&4&&(xs(3,e,e.return),pl(3,e),xs(5,e,e.return));break;case 1:gi(i,e),vi(e),l&512&&(wn||r===null||da(r,r.return)),l&64&&Ha&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var h=ji;if(gi(i,e),vi(e),l&512&&(wn||r===null||da(r,r.return)),l&4){var m=r!==null?r.memoizedState:null;if(l=e.memoizedState,r===null)if(l===null)if(e.stateNode===null){t:{l=e.type,r=e.memoizedProps,h=h.ownerDocument||h;e:switch(l){case"title":m=h.getElementsByTagName("title")[0],(!m||m[ca]||m[Dn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=h.createElement(l),h.head.insertBefore(m,h.querySelector("head > title"))),Wn(m,l,r),m[Dn]=e,vn(m),l=m;break t;case"link":var y=y_("link","href",h).get(l+(r.href||""));if(y){for(var C=0;C<y.length;C++)if(m=y[C],m.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&m.getAttribute("rel")===(r.rel==null?null:r.rel)&&m.getAttribute("title")===(r.title==null?null:r.title)&&m.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){y.splice(C,1);break e}}m=h.createElement(l),Wn(m,l,r),h.head.appendChild(m);break;case"meta":if(y=y_("meta","content",h).get(l+(r.content||""))){for(C=0;C<y.length;C++)if(m=y[C],m.getAttribute("content")===(r.content==null?null:""+r.content)&&m.getAttribute("name")===(r.name==null?null:r.name)&&m.getAttribute("property")===(r.property==null?null:r.property)&&m.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&m.getAttribute("charset")===(r.charSet==null?null:r.charSet)){y.splice(C,1);break e}}m=h.createElement(l),Wn(m,l,r),h.head.appendChild(m);break;default:throw Error(s(468,l))}m[Dn]=e,vn(m),l=m}e.stateNode=l}else T_(h,e.type,e.stateNode);else e.stateNode=x_(h,l,e.memoizedProps);else m!==l?(m===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):m.count--,l===null?T_(h,e.type,e.stateNode):x_(h,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Vh(e,e.memoizedProps,r.memoizedProps)}break;case 27:gi(i,e),vi(e),l&512&&(wn||r===null||da(r,r.return)),r!==null&&l&4&&Vh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(gi(i,e),vi(e),l&512&&(wn||r===null||da(r,r.return)),e.flags&32){h=e.stateNode;try{di(h,"")}catch(qt){ke(e,e.return,qt)}}l&4&&e.stateNode!=null&&(h=e.memoizedProps,Vh(e,h,r!==null?r.memoizedProps:h)),l&1024&&(Wh=!0);break;case 6:if(gi(i,e),vi(e),l&4){if(e.stateNode===null)throw Error(s(162));l=e.memoizedProps,r=e.stateNode;try{r.nodeValue=l}catch(qt){ke(e,e.return,qt)}}break;case 3:if(hc=null,h=ji,ji=cc(i.containerInfo),gi(i,e),ji=h,vi(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{so(i.containerInfo)}catch(qt){ke(e,e.return,qt)}Wh&&(Wh=!1,Tv(e));break;case 4:l=ji,ji=cc(e.stateNode.containerInfo),gi(i,e),vi(e),ji=l;break;case 12:gi(i,e),vi(e);break;case 31:gi(i,e),vi(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qu(e,l)));break;case 13:gi(i,e),vi(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(ju=K()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qu(e,l)));break;case 22:h=e.memoizedState!==null;var V=r!==null&&r.memoizedState!==null,st=Ha,_t=wn;if(Ha=st||h,wn=_t||V,gi(i,e),wn=_t,Ha=st,vi(e),l&8192)t:for(i=e.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,h&&(r===null||V||Ha||wn||cr(e)),r=null,i=e;;){if(i.tag===5||i.tag===26){if(r===null){V=r=i;try{if(m=V.stateNode,h)y=m.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{C=V.stateNode;var xt=V.memoizedProps.style,ot=xt!=null&&xt.hasOwnProperty("display")?xt.display:null;C.style.display=ot==null||typeof ot=="boolean"?"":(""+ot).trim()}}catch(qt){ke(V,V.return,qt)}}}else if(i.tag===6){if(r===null){V=i;try{V.stateNode.nodeValue=h?"":V.memoizedProps}catch(qt){ke(V,V.return,qt)}}}else if(i.tag===18){if(r===null){V=i;try{var ft=V.stateNode;h?h_(ft,!0):h_(V.stateNode,!1)}catch(qt){ke(V,V.return,qt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;r===i&&(r=null),i=i.return}r===i&&(r=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,Qu(e,r))));break;case 19:gi(i,e),vi(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Qu(e,l)));break;case 30:break;case 21:break;default:gi(i,e),vi(e)}}function vi(e){var i=e.flags;if(i&2){try{for(var r,l=e.return;l!==null;){if(pv(l)){r=l;break}l=l.return}if(r==null)throw Error(s(160));switch(r.tag){case 27:var h=r.stateNode,m=kh(e);Ku(e,m,h);break;case 5:var y=r.stateNode;r.flags&32&&(di(y,""),r.flags&=-33);var C=kh(e);Ku(e,C,y);break;case 3:case 4:var V=r.stateNode.containerInfo,st=kh(e);Xh(e,st,V);break;default:throw Error(s(161))}}catch(_t){ke(e,e.return,_t)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function Tv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;Tv(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Va(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)vv(e,i.alternate,i),i=i.sibling}function cr(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:xs(4,i,i.return),cr(i);break;case 1:da(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&hv(i,i.return,r),cr(i);break;case 27:bl(i.stateNode);case 26:case 5:da(i,i.return),cr(i);break;case 22:i.memoizedState===null&&cr(i);break;case 30:cr(i);break;default:cr(i)}e=e.sibling}}function ka(e,i,r){for(r=r&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,h=e,m=i,y=m.flags;switch(m.tag){case 0:case 11:case 15:ka(h,m,r),pl(4,m);break;case 1:if(ka(h,m,r),l=m,h=l.stateNode,typeof h.componentDidMount=="function")try{h.componentDidMount()}catch(st){ke(l,l.return,st)}if(l=m,h=l.updateQueue,h!==null){var C=l.stateNode;try{var V=h.shared.hiddenCallbacks;if(V!==null)for(h.shared.hiddenCallbacks=null,h=0;h<V.length;h++)tg(V[h],C)}catch(st){ke(l,l.return,st)}}r&&y&64&&fv(m),ml(m,m.return);break;case 27:mv(m);case 26:case 5:ka(h,m,r),r&&l===null&&y&4&&dv(m),ml(m,m.return);break;case 12:ka(h,m,r);break;case 31:ka(h,m,r),r&&y&4&&Mv(h,m);break;case 13:ka(h,m,r),r&&y&4&&xv(h,m);break;case 22:m.memoizedState===null&&ka(h,m,r),ml(m,m.return);break;case 30:break;default:ka(h,m,r)}i=i.sibling}}function qh(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&el(r))}function Yh(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&el(e))}function $i(e,i,r,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)bv(e,i,r,l),i=i.sibling}function bv(e,i,r,l){var h=i.flags;switch(i.tag){case 0:case 11:case 15:$i(e,i,r,l),h&2048&&pl(9,i);break;case 1:$i(e,i,r,l);break;case 3:$i(e,i,r,l),h&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&el(e)));break;case 12:if(h&2048){$i(e,i,r,l),e=i.stateNode;try{var m=i.memoizedProps,y=m.id,C=m.onPostCommit;typeof C=="function"&&C(y,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(V){ke(i,i.return,V)}}else $i(e,i,r,l);break;case 31:$i(e,i,r,l);break;case 13:$i(e,i,r,l);break;case 23:break;case 22:m=i.stateNode,y=i.alternate,i.memoizedState!==null?m._visibility&2?$i(e,i,r,l):gl(e,i):m._visibility&2?$i(e,i,r,l):(m._visibility|=2,Zr(e,i,r,l,(i.subtreeFlags&10256)!==0||!1)),h&2048&&qh(y,i);break;case 24:$i(e,i,r,l),h&2048&&Yh(i.alternate,i);break;default:$i(e,i,r,l)}}function Zr(e,i,r,l,h){for(h=h&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var m=e,y=i,C=r,V=l,st=y.flags;switch(y.tag){case 0:case 11:case 15:Zr(m,y,C,V,h),pl(8,y);break;case 23:break;case 22:var _t=y.stateNode;y.memoizedState!==null?_t._visibility&2?Zr(m,y,C,V,h):gl(m,y):(_t._visibility|=2,Zr(m,y,C,V,h)),h&&st&2048&&qh(y.alternate,y);break;case 24:Zr(m,y,C,V,h),h&&st&2048&&Yh(y.alternate,y);break;default:Zr(m,y,C,V,h)}i=i.sibling}}function gl(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,l=i,h=l.flags;switch(l.tag){case 22:gl(r,l),h&2048&&qh(l.alternate,l);break;case 24:gl(r,l),h&2048&&Yh(l.alternate,l);break;default:gl(r,l)}i=i.sibling}}var vl=8192;function Kr(e,i,r){if(e.subtreeFlags&vl)for(e=e.child;e!==null;)Ev(e,i,r),e=e.sibling}function Ev(e,i,r){switch(e.tag){case 26:Kr(e,i,r),e.flags&vl&&e.memoizedState!==null&&sy(r,ji,e.memoizedState,e.memoizedProps);break;case 5:Kr(e,i,r);break;case 3:case 4:var l=ji;ji=cc(e.stateNode.containerInfo),Kr(e,i,r),ji=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=vl,vl=16777216,Kr(e,i,r),vl=l):Kr(e,i,r));break;default:Kr(e,i,r)}}function Av(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function _l(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Bn=l,Rv(l,e)}Av(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)wv(e),e=e.sibling}function wv(e){switch(e.tag){case 0:case 11:case 15:_l(e),e.flags&2048&&xs(9,e,e.return);break;case 3:_l(e);break;case 12:_l(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,Ju(e)):_l(e);break;default:_l(e)}}function Ju(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Bn=l,Rv(l,e)}Av(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:xs(8,i,i.return),Ju(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Ju(i));break;default:Ju(i)}e=e.sibling}}function Rv(e,i){for(;Bn!==null;){var r=Bn;switch(r.tag){case 0:case 11:case 15:xs(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:el(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Bn=l;else t:for(r=e;Bn!==null;){l=Bn;var h=l.sibling,m=l.return;if(_v(l),l===r){Bn=null;break t}if(h!==null){h.return=m,Bn=h;break t}Bn=m}}}var Mx={getCacheForType:function(e){var i=kn(bn),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r},cacheSignal:function(){return kn(bn).controller.signal}},xx=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ke=null,ve=null,xe=0,Ve=0,Ai=null,ys=!1,Qr=!1,Zh=!1,Xa=0,dn=0,Ts=0,fr=0,Kh=0,wi=0,Jr=0,Sl=null,_i=null,Qh=!1,ju=0,Cv=0,$u=1/0,tc=null,bs=null,Nn=0,Es=null,jr=null,Wa=0,Jh=0,jh=null,Dv=null,Ml=0,$h=null;function Ri(){return(Pe&2)!==0&&xe!==0?xe&-xe:B.T!==null?sd():Yi()}function Lv(){if(wi===0)if((xe&536870912)===0||Ee){var e=Dt;Dt<<=1,(Dt&3932160)===0&&(Dt=262144),wi=e}else wi=536870912;return e=bi.current,e!==null&&(e.flags|=32),wi}function Si(e,i,r){(e===Ke&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)&&($r(e,0),As(e,xe,wi,!1)),oe(e,r),((Pe&2)===0||e!==Ke)&&(e===Ke&&((Pe&2)===0&&(fr|=r),dn===4&&As(e,xe,wi,!1)),pa(e))}function Nv(e,i,r){if((Pe&6)!==0)throw Error(s(327));var l=!r&&(i&127)===0&&(i&e.expiredLanes)===0||Ct(e,i),h=l?bx(e,i):ed(e,i,!0),m=l;do{if(h===0){Qr&&!l&&As(e,i,0,!1);break}else{if(r=e.current.alternate,m&&!yx(r)){h=ed(e,i,!1),m=!1;continue}if(h===2){if(m=i,e.errorRecoveryDisabledLanes&m)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;t:{var C=e;h=Sl;var V=C.current.memoizedState.isDehydrated;if(V&&($r(C,y).flags|=256),y=ed(C,y,!1),y!==2){if(Zh&&!V){C.errorRecoveryDisabledLanes|=m,fr|=m,h=4;break t}m=_i,_i=h,m!==null&&(_i===null?_i=m:_i.push.apply(_i,m))}h=y}if(m=!1,h!==2)continue}}if(h===1){$r(e,0),As(e,i,0,!0);break}t:{switch(l=e,m=h,m){case 0:case 1:throw Error(s(345));case 4:if((i&4194048)!==i)break;case 6:As(l,i,wi,!ys);break t;case 2:_i=null;break;case 3:case 5:break;default:throw Error(s(329))}if((i&62914560)===i&&(h=ju+300-K(),10<h)){if(As(l,i,wi,!ys),ht(l,0,!0)!==0)break t;Wa=i,l.timeoutHandle=u_(Uv.bind(null,l,r,_i,tc,Qh,i,wi,fr,Jr,ys,m,"Throttled",-0,0),h);break t}Uv(l,r,_i,tc,Qh,i,wi,fr,Jr,ys,m,null,-0,0)}}break}while(!0);pa(e)}function Uv(e,i,r,l,h,m,y,C,V,st,_t,xt,ot,ft){if(e.timeoutHandle=-1,xt=i.subtreeFlags,xt&8192||(xt&16785408)===16785408){xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:De},Ev(i,m,xt);var qt=(m&62914560)===m?ju-K():(m&4194048)===m?Cv-K():0;if(qt=ry(xt,qt),qt!==null){Wa=m,e.cancelPendingCommit=qt(Gv.bind(null,e,i,m,r,l,h,y,C,V,_t,xt,null,ot,ft)),As(e,m,y,!st);return}}Gv(e,i,m,r,l,h,y,C,V)}function yx(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var h=r[l],m=h.getSnapshot;h=h.value;try{if(!yi(m(),h))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function As(e,i,r,l){i&=~Kh,i&=~fr,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var h=i;0<h;){var m=31-pt(h),y=1<<m;l[m]=-1,h&=~y}r!==0&&Qt(e,r,i)}function ec(){return(Pe&6)===0?(xl(0),!1):!0}function td(){if(ve!==null){if(Ve===0)var e=ve.return;else e=ve,Pa=nr=null,gh(e),kr=null,il=0,e=ve;for(;e!==null;)cv(e.alternate,e),e=e.return;ve=null}}function $r(e,i){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,Vx(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Wa=0,td(),Ke=e,ve=r=Na(e.current,null),xe=i,Ve=0,Ai=null,ys=!1,Qr=Ct(e,i),Zh=!1,Jr=wi=Kh=fr=Ts=dn=0,_i=Sl=null,Qh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var h=31-pt(l),m=1<<h;i|=e[h],l&=~m}return Xa=i,yu(),r}function Pv(e,i){he=null,B.H=fl,i===Vr||i===Du?(i=Q0(),Ve=3):i===ah?(i=Q0(),Ve=4):Ve=i===Nh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Ai=i,ve===null&&(dn=1,Xu(e,Oi(i,e.current)))}function Ov(){var e=bi.current;return e===null?!0:(xe&4194048)===xe?Fi===null:(xe&62914560)===xe||(xe&536870912)!==0?e===Fi:!1}function Iv(){var e=B.H;return B.H=fl,e===null?fl:e}function Bv(){var e=B.A;return B.A=Mx,e}function nc(){dn=4,ys||(xe&4194048)!==xe&&bi.current!==null||(Qr=!0),(Ts&134217727)===0&&(fr&134217727)===0||Ke===null||As(Ke,xe,wi,!1)}function ed(e,i,r){var l=Pe;Pe|=2;var h=Iv(),m=Bv();(Ke!==e||xe!==i)&&(tc=null,$r(e,i)),i=!1;var y=dn;t:do try{if(Ve!==0&&ve!==null){var C=ve,V=Ai;switch(Ve){case 8:td(),y=6;break t;case 3:case 2:case 9:case 6:bi.current===null&&(i=!0);var st=Ve;if(Ve=0,Ai=null,to(e,C,V,st),r&&Qr){y=0;break t}break;default:st=Ve,Ve=0,Ai=null,to(e,C,V,st)}}Tx(),y=dn;break}catch(_t){Pv(e,_t)}while(!0);return i&&e.shellSuspendCounter++,Pa=nr=null,Pe=l,B.H=h,B.A=m,ve===null&&(Ke=null,xe=0,yu()),y}function Tx(){for(;ve!==null;)zv(ve)}function bx(e,i){var r=Pe;Pe|=2;var l=Iv(),h=Bv();Ke!==e||xe!==i?(tc=null,$u=K()+500,$r(e,i)):Qr=Ct(e,i);t:do try{if(Ve!==0&&ve!==null){i=ve;var m=Ai;e:switch(Ve){case 1:Ve=0,Ai=null,to(e,i,m,1);break;case 2:case 9:if(Z0(m)){Ve=0,Ai=null,Fv(i);break}i=function(){Ve!==2&&Ve!==9||Ke!==e||(Ve=7),pa(e)},m.then(i,i);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Z0(m)?(Ve=0,Ai=null,Fv(i)):(Ve=0,Ai=null,to(e,i,m,7));break;case 5:var y=null;switch(ve.tag){case 26:y=ve.memoizedState;case 5:case 27:var C=ve;if(y?b_(y):C.stateNode.complete){Ve=0,Ai=null;var V=C.sibling;if(V!==null)ve=V;else{var st=C.return;st!==null?(ve=st,ic(st)):ve=null}break e}}Ve=0,Ai=null,to(e,i,m,5);break;case 6:Ve=0,Ai=null,to(e,i,m,6);break;case 8:td(),dn=6;break t;default:throw Error(s(462))}}Ex();break}catch(_t){Pv(e,_t)}while(!0);return Pa=nr=null,B.H=l,B.A=h,Pe=r,ve!==null?0:(Ke=null,xe=0,yu(),dn)}function Ex(){for(;ve!==null&&!ci();)zv(ve)}function zv(e){var i=lv(e.alternate,e,Xa);e.memoizedProps=e.pendingProps,i===null?ic(e):ve=i}function Fv(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=nv(r,i,i.pendingProps,i.type,void 0,xe);break;case 11:i=nv(r,i,i.pendingProps,i.type.render,i.ref,xe);break;case 5:gh(i);default:cv(r,i),i=ve=B0(i,Xa),i=lv(r,i,Xa)}e.memoizedProps=e.pendingProps,i===null?ic(e):ve=i}function to(e,i,r,l){Pa=nr=null,gh(i),kr=null,il=0;var h=i.return;try{if(dx(e,h,i,r,xe)){dn=1,Xu(e,Oi(r,e.current)),ve=null;return}}catch(m){if(h!==null)throw ve=h,m;dn=1,Xu(e,Oi(r,e.current)),ve=null;return}i.flags&32768?(Ee||l===1?e=!0:Qr||(xe&536870912)!==0?e=!1:(ys=e=!0,(l===2||l===9||l===3||l===6)&&(l=bi.current,l!==null&&l.tag===13&&(l.flags|=16384))),Hv(i,e)):ic(i)}function ic(e){var i=e;do{if((i.flags&32768)!==0){Hv(i,ys);return}e=i.return;var r=gx(i.alternate,i,Xa);if(r!==null){ve=r;return}if(i=i.sibling,i!==null){ve=i;return}ve=i=e}while(i!==null);dn===0&&(dn=5)}function Hv(e,i){do{var r=vx(e.alternate,e);if(r!==null){r.flags&=32767,ve=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){ve=e;return}ve=e=r}while(e!==null);dn=6,ve=null}function Gv(e,i,r,l,h,m,y,C,V){e.cancelPendingCommit=null;do ac();while(Nn!==0);if((Pe&6)!==0)throw Error(s(327));if(i!==null){if(i===e.current)throw Error(s(177));if(m=i.lanes|i.childLanes,m|=kf,Et(e,r,m,y,C,V),e===Ke&&(ve=Ke=null,xe=0),jr=i,Es=e,Wa=r,Jh=m,jh=h,Dv=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Cx(Pt,function(){return qv(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,h=z.p,z.p=2,y=Pe,Pe|=4;try{_x(e,i,r)}finally{Pe=y,z.p=h,B.T=l}}Nn=1,Vv(),kv(),Xv()}}function Vv(){if(Nn===1){Nn=0;var e=Es,i=jr,r=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||r){r=B.T,B.T=null;var l=z.p;z.p=2;var h=Pe;Pe|=4;try{yv(i,e);var m=dd,y=R0(e.containerInfo),C=m.focusedElem,V=m.selectionRange;if(y!==C&&C&&C.ownerDocument&&w0(C.ownerDocument.documentElement,C)){if(V!==null&&zf(C)){var st=V.start,_t=V.end;if(_t===void 0&&(_t=st),"selectionStart"in C)C.selectionStart=st,C.selectionEnd=Math.min(_t,C.value.length);else{var xt=C.ownerDocument||document,ot=xt&&xt.defaultView||window;if(ot.getSelection){var ft=ot.getSelection(),qt=C.textContent.length,ne=Math.min(V.start,qt),qe=V.end===void 0?ne:Math.min(V.end,qt);!ft.extend&&ne>qe&&(y=qe,qe=ne,ne=y);var J=A0(C,ne),Z=A0(C,qe);if(J&&Z&&(ft.rangeCount!==1||ft.anchorNode!==J.node||ft.anchorOffset!==J.offset||ft.focusNode!==Z.node||ft.focusOffset!==Z.offset)){var it=xt.createRange();it.setStart(J.node,J.offset),ft.removeAllRanges(),ne>qe?(ft.addRange(it),ft.extend(Z.node,Z.offset)):(it.setEnd(Z.node,Z.offset),ft.addRange(it))}}}}for(xt=[],ft=C;ft=ft.parentNode;)ft.nodeType===1&&xt.push({element:ft,left:ft.scrollLeft,top:ft.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<xt.length;C++){var Mt=xt[C];Mt.element.scrollLeft=Mt.left,Mt.element.scrollTop=Mt.top}}gc=!!hd,dd=hd=null}finally{Pe=h,z.p=l,B.T=r}}e.current=i,Nn=2}}function kv(){if(Nn===2){Nn=0;var e=Es,i=jr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=B.T,B.T=null;var l=z.p;z.p=2;var h=Pe;Pe|=4;try{vv(e,i.alternate,i)}finally{Pe=h,z.p=l,B.T=r}}Nn=3}}function Xv(){if(Nn===4||Nn===3){Nn=0,fi();var e=Es,i=jr,r=Wa,l=Dv;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Nn=5:(Nn=0,jr=Es=null,Wv(e,e.pendingLanes));var h=e.pendingLanes;if(h===0&&(bs=null),cn(r),i=i.stateNode,$&&typeof $.onCommitFiberRoot=="function")try{$.onCommitFiberRoot(A,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,h=z.p,z.p=2,B.T=null;try{for(var m=e.onRecoverableError,y=0;y<l.length;y++){var C=l[y];m(C.value,{componentStack:C.stack})}}finally{B.T=i,z.p=h}}(Wa&3)!==0&&ac(),pa(e),h=e.pendingLanes,(r&261930)!==0&&(h&42)!==0?e===$h?Ml++:(Ml=0,$h=e):Ml=0,xl(0)}}function Wv(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,el(i)))}function ac(){return Vv(),kv(),Xv(),qv()}function qv(){if(Nn!==5)return!1;var e=Es,i=Jh;Jh=0;var r=cn(Wa),l=B.T,h=z.p;try{z.p=32>r?32:r,B.T=null,r=jh,jh=null;var m=Es,y=Wa;if(Nn=0,jr=Es=null,Wa=0,(Pe&6)!==0)throw Error(s(331));var C=Pe;if(Pe|=4,wv(m.current),bv(m,m.current,y,r),Pe=C,xl(0,!1),$&&typeof $.onPostCommitFiberRoot=="function")try{$.onPostCommitFiberRoot(A,m)}catch{}return!0}finally{z.p=h,B.T=l,Wv(e,i)}}function Yv(e,i,r){i=Oi(r,i),i=Lh(e.stateNode,i,2),e=_s(e,i,2),e!==null&&(oe(e,2),pa(e))}function ke(e,i,r){if(e.tag===3)Yv(e,e,r);else for(;i!==null;){if(i.tag===3){Yv(i,e,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(bs===null||!bs.has(l))){e=Oi(r,e),r=Zg(2),l=_s(i,r,2),l!==null&&(Kg(r,l,i,e),oe(l,2),pa(l));break}}i=i.return}}function nd(e,i,r){var l=e.pingCache;if(l===null){l=e.pingCache=new xx;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(r)||(Zh=!0,h.add(r),e=Ax.bind(null,e,i,r),i.then(e,e))}function Ax(e,i,r){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,Ke===e&&(xe&r)===r&&(dn===4||dn===3&&(xe&62914560)===xe&&300>K()-ju?(Pe&2)===0&&$r(e,0):Kh|=r,Jr===xe&&(Jr=0)),pa(e)}function Zv(e,i){i===0&&(i=Lt()),e=$s(e,i),e!==null&&(oe(e,i),pa(e))}function wx(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),Zv(e,r)}function Rx(e,i){var r=0;switch(e.tag){case 31:case 13:var l=e.stateNode,h=e.memoizedState;h!==null&&(r=h.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(i),Zv(e,r)}function Cx(e,i){return un(e,i)}var sc=null,eo=null,id=!1,rc=!1,ad=!1,ws=0;function pa(e){e!==eo&&e.next===null&&(eo===null?sc=eo=e:eo=eo.next=e),rc=!0,id||(id=!0,Lx())}function xl(e,i){if(!ad&&rc){ad=!0;do for(var r=!1,l=sc;l!==null;){if(e!==0){var h=l.pendingLanes;if(h===0)var m=0;else{var y=l.suspendedLanes,C=l.pingedLanes;m=(1<<31-pt(42|e)+1)-1,m&=h&~(y&~C),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(r=!0,jv(l,m))}else m=xe,m=ht(l,l===Ke?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||Ct(l,m)||(r=!0,jv(l,m));l=l.next}while(r);ad=!1}}function Dx(){Kv()}function Kv(){rc=id=!1;var e=0;ws!==0&&Gx()&&(e=ws);for(var i=K(),r=null,l=sc;l!==null;){var h=l.next,m=Qv(l,i);m===0?(l.next=null,r===null?sc=h:r.next=h,h===null&&(eo=r)):(r=l,(e!==0||(m&3)!==0)&&(rc=!0)),l=h}Nn!==0&&Nn!==5||xl(e),ws!==0&&(ws=0)}function Qv(e,i){for(var r=e.suspendedLanes,l=e.pingedLanes,h=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var y=31-pt(m),C=1<<y,V=h[y];V===-1?((C&r)===0||(C&l)!==0)&&(h[y]=wt(C,i)):V<=i&&(e.expiredLanes|=C),m&=~C}if(i=Ke,r=xe,r=ht(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===i&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Kn(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Ct(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(l!==null&&Kn(l),cn(r)){case 2:case 8:r=Ze;break;case 32:r=Pt;break;case 268435456:r=$t;break;default:r=Pt}return l=Jv.bind(null,e),r=un(r,l),e.callbackPriority=i,e.callbackNode=r,i}return l!==null&&l!==null&&Kn(l),e.callbackPriority=2,e.callbackNode=null,2}function Jv(e,i){if(Nn!==0&&Nn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(ac()&&e.callbackNode!==r)return null;var l=xe;return l=ht(e,e===Ke?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Nv(e,l,i),Qv(e,K()),e.callbackNode!=null&&e.callbackNode===r?Jv.bind(null,e):null)}function jv(e,i){if(ac())return null;Nv(e,i,!0)}function Lx(){kx(function(){(Pe&6)!==0?un(Ye,Dx):Kv()})}function sd(){if(ws===0){var e=Hr;e===0&&(e=vt,vt<<=1,(vt&261888)===0&&(vt=256)),ws=e}return ws}function $v(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Qn(""+e)}function t_(e,i){var r=i.ownerDocument.createElement("input");return r.name=i.name,r.value=i.value,e.id&&r.setAttribute("form",e.id),i.parentNode.insertBefore(r,i),e=new FormData(e),r.parentNode.removeChild(r),e}function Nx(e,i,r,l,h){if(i==="submit"&&r&&r.stateNode===h){var m=$v((h[Gn]||null).action),y=l.submitter;y&&(i=(i=y[Gn]||null)?$v(i.formAction):y.getAttribute("formAction"),i!==null&&(m=i,y=null));var C=new _u("action","action",null,l,h);e.push({event:C,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ws!==0){var V=y?t_(h,y):new FormData(h);Eh(r,{pending:!0,data:V,method:h.method,action:m},null,V)}}else typeof m=="function"&&(C.preventDefault(),V=y?t_(h,y):new FormData(h),Eh(r,{pending:!0,data:V,method:h.method,action:m},m,V))},currentTarget:h}]})}}for(var rd=0;rd<Vf.length;rd++){var od=Vf[rd],Ux=od.toLowerCase(),Px=od[0].toUpperCase()+od.slice(1);Ji(Ux,"on"+Px)}Ji(L0,"onAnimationEnd"),Ji(N0,"onAnimationIteration"),Ji(U0,"onAnimationStart"),Ji("dblclick","onDoubleClick"),Ji("focusin","onFocus"),Ji("focusout","onBlur"),Ji(QM,"onTransitionRun"),Ji(JM,"onTransitionStart"),Ji(jM,"onTransitionCancel"),Ji(P0,"onTransitionEnd"),Ca("onMouseEnter",["mouseout","mouseover"]),Ca("onMouseLeave",["mouseout","mouseover"]),Ca("onPointerEnter",["pointerout","pointerover"]),Ca("onPointerLeave",["pointerout","pointerover"]),Ra("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ra("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ra("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ra("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ra("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ox=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function e_(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],h=l.event;l=l.listeners;t:{var m=void 0;if(i)for(var y=l.length-1;0<=y;y--){var C=l[y],V=C.instance,st=C.currentTarget;if(C=C.listener,V!==m&&h.isPropagationStopped())break t;m=C,h.currentTarget=st;try{m(h)}catch(_t){xu(_t)}h.currentTarget=null,m=V}else for(y=0;y<l.length;y++){if(C=l[y],V=C.instance,st=C.currentTarget,C=C.listener,V!==m&&h.isPropagationStopped())break t;m=C,h.currentTarget=st;try{m(h)}catch(_t){xu(_t)}h.currentTarget=null,m=V}}}}function _e(e,i){var r=i[Zi];r===void 0&&(r=i[Zi]=new Set);var l=e+"__bubble";r.has(l)||(n_(i,e,2,!1),r.add(l))}function ld(e,i,r){var l=0;i&&(l|=4),n_(r,e,l,i)}var oc="_reactListening"+Math.random().toString(36).slice(2);function ud(e){if(!e[oc]){e[oc]=!0,du.forEach(function(r){r!=="selectionchange"&&(Ox.has(r)||ld(r,!1,e),ld(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[oc]||(i[oc]=!0,ld("selectionchange",!1,i))}}function n_(e,i,r,l){switch(L_(i)){case 2:var h=uy;break;case 8:h=cy;break;default:h=bd}r=h.bind(null,i,r,e),h=void 0,!Cf||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?e.addEventListener(i,r,{capture:!0,passive:h}):e.addEventListener(i,r,!0):h!==void 0?e.addEventListener(i,r,{passive:h}):e.addEventListener(i,r,!1)}function cd(e,i,r,l,h){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var C=l.stateNode.containerInfo;if(C===h)break;if(y===4)for(y=l.return;y!==null;){var V=y.tag;if((V===3||V===4)&&y.stateNode.containerInfo===h)return;y=y.return}for(;C!==null;){if(y=Aa(C),y===null)return;if(V=y.tag,V===5||V===6||V===26||V===27){l=m=y;continue t}C=C.parentNode}}l=l.return}o0(function(){var st=m,_t=xi(r),xt=[];t:{var ot=O0.get(e);if(ot!==void 0){var ft=_u,qt=e;switch(e){case"keypress":if(gu(r)===0)break t;case"keydown":case"keyup":ft=RM;break;case"focusin":qt="focus",ft=Uf;break;case"focusout":qt="blur",ft=Uf;break;case"beforeblur":case"afterblur":ft=Uf;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ft=c0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ft=gM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ft=LM;break;case L0:case N0:case U0:ft=SM;break;case P0:ft=UM;break;case"scroll":case"scrollend":ft=pM;break;case"wheel":ft=OM;break;case"copy":case"cut":case"paste":ft=xM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ft=h0;break;case"toggle":case"beforetoggle":ft=BM}var ne=(i&4)!==0,qe=!ne&&(e==="scroll"||e==="scrollend"),J=ne?ot!==null?ot+"Capture":null:ot;ne=[];for(var Z=st,it;Z!==null;){var Mt=Z;if(it=Mt.stateNode,Mt=Mt.tag,Mt!==5&&Mt!==26&&Mt!==27||it===null||J===null||(Mt=Xo(Z,J),Mt!=null&&ne.push(Tl(Z,Mt,it))),qe)break;Z=Z.return}0<ne.length&&(ot=new ft(ot,qt,null,r,_t),xt.push({event:ot,listeners:ne}))}}if((i&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",ft=e==="mouseout"||e==="pointerout",ot&&r!==fn&&(qt=r.relatedTarget||r.fromElement)&&(Aa(qt)||qt[Ea]))break t;if((ft||ot)&&(ot=_t.window===_t?_t:(ot=_t.ownerDocument)?ot.defaultView||ot.parentWindow:window,ft?(qt=r.relatedTarget||r.toElement,ft=st,qt=qt?Aa(qt):null,qt!==null&&(qe=u(qt),ne=qt.tag,qt!==qe||ne!==5&&ne!==27&&ne!==6)&&(qt=null)):(ft=null,qt=st),ft!==qt)){if(ne=c0,Mt="onMouseLeave",J="onMouseEnter",Z="mouse",(e==="pointerout"||e==="pointerover")&&(ne=h0,Mt="onPointerLeave",J="onPointerEnter",Z="pointer"),qe=ft==null?ot:Zs(ft),it=qt==null?ot:Zs(qt),ot=new ne(Mt,Z+"leave",ft,r,_t),ot.target=qe,ot.relatedTarget=it,Mt=null,Aa(_t)===st&&(ne=new ne(J,Z+"enter",qt,r,_t),ne.target=it,ne.relatedTarget=qe,Mt=ne),qe=Mt,ft&&qt)e:{for(ne=Ix,J=ft,Z=qt,it=0,Mt=J;Mt;Mt=ne(Mt))it++;Mt=0;for(var Jt=Z;Jt;Jt=ne(Jt))Mt++;for(;0<it-Mt;)J=ne(J),it--;for(;0<Mt-it;)Z=ne(Z),Mt--;for(;it--;){if(J===Z||Z!==null&&J===Z.alternate){ne=J;break e}J=ne(J),Z=ne(Z)}ne=null}else ne=null;ft!==null&&i_(xt,ot,ft,ne,!1),qt!==null&&qe!==null&&i_(xt,qe,qt,ne,!0)}}t:{if(ot=st?Zs(st):window,ft=ot.nodeName&&ot.nodeName.toLowerCase(),ft==="select"||ft==="input"&&ot.type==="file")var Le=M0;else if(_0(ot))if(x0)Le=YM;else{Le=WM;var Kt=XM}else ft=ot.nodeName,!ft||ft.toLowerCase()!=="input"||ot.type!=="checkbox"&&ot.type!=="radio"?st&&Qi(st.elementType)&&(Le=M0):Le=qM;if(Le&&(Le=Le(e,st))){S0(xt,Le,r,_t);break t}Kt&&Kt(e,ot,st),e==="focusout"&&st&&ot.type==="number"&&st.memoizedProps.value!=null&&Tn(ot,"number",ot.value)}switch(Kt=st?Zs(st):window,e){case"focusin":(_0(Kt)||Kt.contentEditable==="true")&&(Nr=Kt,Ff=st,jo=null);break;case"focusout":jo=Ff=Nr=null;break;case"mousedown":Hf=!0;break;case"contextmenu":case"mouseup":case"dragend":Hf=!1,C0(xt,r,_t);break;case"selectionchange":if(KM)break;case"keydown":case"keyup":C0(xt,r,_t)}var de;if(Of)t:{switch(e){case"compositionstart":var ye="onCompositionStart";break t;case"compositionend":ye="onCompositionEnd";break t;case"compositionupdate":ye="onCompositionUpdate";break t}ye=void 0}else Lr?g0(e,r)&&(ye="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ye="onCompositionStart");ye&&(d0&&r.locale!=="ko"&&(Lr||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&Lr&&(de=l0()):(fs=_t,Df="value"in fs?fs.value:fs.textContent,Lr=!0)),Kt=lc(st,ye),0<Kt.length&&(ye=new f0(ye,e,null,r,_t),xt.push({event:ye,listeners:Kt}),de?ye.data=de:(de=v0(r),de!==null&&(ye.data=de)))),(de=FM?HM(e,r):GM(e,r))&&(ye=lc(st,"onBeforeInput"),0<ye.length&&(Kt=new f0("onBeforeInput","beforeinput",null,r,_t),xt.push({event:Kt,listeners:ye}),Kt.data=de)),Nx(xt,e,st,r,_t)}e_(xt,i)})}function Tl(e,i,r){return{instance:e,listener:i,currentTarget:r}}function lc(e,i){for(var r=i+"Capture",l=[];e!==null;){var h=e,m=h.stateNode;if(h=h.tag,h!==5&&h!==26&&h!==27||m===null||(h=Xo(e,r),h!=null&&l.unshift(Tl(e,h,m)),h=Xo(e,i),h!=null&&l.push(Tl(e,h,m))),e.tag===3)return l;e=e.return}return[]}function Ix(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function i_(e,i,r,l,h){for(var m=i._reactName,y=[];r!==null&&r!==l;){var C=r,V=C.alternate,st=C.stateNode;if(C=C.tag,V!==null&&V===l)break;C!==5&&C!==26&&C!==27||st===null||(V=st,h?(st=Xo(r,m),st!=null&&y.unshift(Tl(r,st,V))):h||(st=Xo(r,m),st!=null&&y.push(Tl(r,st,V)))),r=r.return}y.length!==0&&e.push({event:i,listeners:y})}var Bx=/\r\n?/g,zx=/\u0000|\uFFFD/g;function a_(e){return(typeof e=="string"?e:""+e).replace(Bx,`
`).replace(zx,"")}function s_(e,i){return i=a_(i),a_(e)===i}function We(e,i,r,l,h,m){switch(r){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||di(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&di(e,""+l);break;case"className":Ut(e,"class",l);break;case"tabIndex":Ut(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ut(e,r,l);break;case"style":Ki(e,l,m);break;case"data":if(i!=="object"){Ut(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Qn(""+l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(r==="formAction"?(i!=="input"&&We(e,i,"name",h.name,h,null),We(e,i,"formEncType",h.formEncType,h,null),We(e,i,"formMethod",h.formMethod,h,null),We(e,i,"formTarget",h.formTarget,h,null)):(We(e,i,"encType",h.encType,h,null),We(e,i,"method",h.method,h,null),We(e,i,"target",h.target,h,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Qn(""+l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=De);break;case"onScroll":l!=null&&_e("scroll",e);break;case"onScrollEnd":l!=null&&_e("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(r=l.__html,r!=null){if(h.children!=null)throw Error(s(60));e.innerHTML=r}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=Qn(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""+l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":_e("beforetoggle",e),_e("toggle",e),nt(e,"popover",l);break;case"xlinkActuate":Gt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Gt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Gt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Gt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Gt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Gt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Gt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Gt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Gt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":nt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=be.get(r)||r,nt(e,r,l))}}function fd(e,i,r,l,h,m){switch(r){case"style":Ki(e,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(r=l.__html,r!=null){if(h.children!=null)throw Error(s(60));e.innerHTML=r}}break;case"children":typeof l=="string"?di(e,l):(typeof l=="number"||typeof l=="bigint")&&di(e,""+l);break;case"onScroll":l!=null&&_e("scroll",e);break;case"onScrollEnd":l!=null&&_e("scrollend",e);break;case"onClick":l!=null&&(e.onclick=De);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pu.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(h=r.endsWith("Capture"),i=r.slice(2,h?r.length-7:void 0),m=e[Gn]||null,m=m!=null?m[r]:null,typeof m=="function"&&e.removeEventListener(i,m,h),typeof l=="function")){typeof m!="function"&&m!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(i,l,h);break t}r in e?e[r]=l:l===!0?e.setAttribute(r,""):nt(e,r,l)}}}function Wn(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",e),_e("load",e);var l=!1,h=!1,m;for(m in r)if(r.hasOwnProperty(m)){var y=r[m];if(y!=null)switch(m){case"src":l=!0;break;case"srcSet":h=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:We(e,i,m,y,r,null)}}h&&We(e,i,"srcSet",r.srcSet,r,null),l&&We(e,i,"src",r.src,r,null);return;case"input":_e("invalid",e);var C=m=y=h=null,V=null,st=null;for(l in r)if(r.hasOwnProperty(l)){var _t=r[l];if(_t!=null)switch(l){case"name":h=_t;break;case"type":y=_t;break;case"checked":V=_t;break;case"defaultChecked":st=_t;break;case"value":m=_t;break;case"defaultValue":C=_t;break;case"children":case"dangerouslySetInnerHTML":if(_t!=null)throw Error(s(137,i));break;default:We(e,i,l,_t,r,null)}}ze(e,m,C,V,st,y,h,!1);return;case"select":_e("invalid",e),l=y=m=null;for(h in r)if(r.hasOwnProperty(h)&&(C=r[h],C!=null))switch(h){case"value":m=C;break;case"defaultValue":y=C;break;case"multiple":l=C;default:We(e,i,h,C,r,null)}i=m,r=y,e.multiple=!!l,i!=null?Vt(e,!!l,i,!1):r!=null&&Vt(e,!!l,r,!0);return;case"textarea":_e("invalid",e),m=h=l=null;for(y in r)if(r.hasOwnProperty(y)&&(C=r[y],C!=null))switch(y){case"value":l=C;break;case"defaultValue":h=C;break;case"children":m=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:We(e,i,y,C,r,null)}Ae(e,l,h,m);return;case"option":for(V in r)r.hasOwnProperty(V)&&(l=r[V],l!=null)&&(V==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":We(e,i,V,l,r,null));return;case"dialog":_e("beforetoggle",e),_e("toggle",e),_e("cancel",e),_e("close",e);break;case"iframe":case"object":_e("load",e);break;case"video":case"audio":for(l=0;l<yl.length;l++)_e(yl[l],e);break;case"image":_e("error",e),_e("load",e);break;case"details":_e("toggle",e);break;case"embed":case"source":case"link":_e("error",e),_e("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(st in r)if(r.hasOwnProperty(st)&&(l=r[st],l!=null))switch(st){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:We(e,i,st,l,r,null)}return;default:if(Qi(i)){for(_t in r)r.hasOwnProperty(_t)&&(l=r[_t],l!==void 0&&fd(e,i,_t,l,r,void 0));return}}for(C in r)r.hasOwnProperty(C)&&(l=r[C],l!=null&&We(e,i,C,l,r,null))}function Fx(e,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var h=null,m=null,y=null,C=null,V=null,st=null,_t=null;for(ft in r){var xt=r[ft];if(r.hasOwnProperty(ft)&&xt!=null)switch(ft){case"checked":break;case"value":break;case"defaultValue":V=xt;default:l.hasOwnProperty(ft)||We(e,i,ft,null,l,xt)}}for(var ot in l){var ft=l[ot];if(xt=r[ot],l.hasOwnProperty(ot)&&(ft!=null||xt!=null))switch(ot){case"type":m=ft;break;case"name":h=ft;break;case"checked":st=ft;break;case"defaultChecked":_t=ft;break;case"value":y=ft;break;case"defaultValue":C=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,i));break;default:ft!==xt&&We(e,i,ot,ft,l,xt)}}Be(e,y,C,V,st,_t,m,h);return;case"select":ft=y=C=ot=null;for(m in r)if(V=r[m],r.hasOwnProperty(m)&&V!=null)switch(m){case"value":break;case"multiple":ft=V;default:l.hasOwnProperty(m)||We(e,i,m,null,l,V)}for(h in l)if(m=l[h],V=r[h],l.hasOwnProperty(h)&&(m!=null||V!=null))switch(h){case"value":ot=m;break;case"defaultValue":C=m;break;case"multiple":y=m;default:m!==V&&We(e,i,h,m,l,V)}i=C,r=y,l=ft,ot!=null?Vt(e,!!r,ot,!1):!!l!=!!r&&(i!=null?Vt(e,!!r,i,!0):Vt(e,!!r,r?[]:"",!1));return;case"textarea":ft=ot=null;for(C in r)if(h=r[C],r.hasOwnProperty(C)&&h!=null&&!l.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:We(e,i,C,null,l,h)}for(y in l)if(h=l[y],m=r[y],l.hasOwnProperty(y)&&(h!=null||m!=null))switch(y){case"value":ot=h;break;case"defaultValue":ft=h;break;case"children":break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(s(91));break;default:h!==m&&We(e,i,y,h,l,m)}On(e,ot,ft);return;case"option":for(var qt in r)ot=r[qt],r.hasOwnProperty(qt)&&ot!=null&&!l.hasOwnProperty(qt)&&(qt==="selected"?e.selected=!1:We(e,i,qt,null,l,ot));for(V in l)ot=l[V],ft=r[V],l.hasOwnProperty(V)&&ot!==ft&&(ot!=null||ft!=null)&&(V==="selected"?e.selected=ot&&typeof ot!="function"&&typeof ot!="symbol":We(e,i,V,ot,l,ft));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in r)ot=r[ne],r.hasOwnProperty(ne)&&ot!=null&&!l.hasOwnProperty(ne)&&We(e,i,ne,null,l,ot);for(st in l)if(ot=l[st],ft=r[st],l.hasOwnProperty(st)&&ot!==ft&&(ot!=null||ft!=null))switch(st){case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,i));break;default:We(e,i,st,ot,l,ft)}return;default:if(Qi(i)){for(var qe in r)ot=r[qe],r.hasOwnProperty(qe)&&ot!==void 0&&!l.hasOwnProperty(qe)&&fd(e,i,qe,void 0,l,ot);for(_t in l)ot=l[_t],ft=r[_t],!l.hasOwnProperty(_t)||ot===ft||ot===void 0&&ft===void 0||fd(e,i,_t,ot,l,ft);return}}for(var J in r)ot=r[J],r.hasOwnProperty(J)&&ot!=null&&!l.hasOwnProperty(J)&&We(e,i,J,null,l,ot);for(xt in l)ot=l[xt],ft=r[xt],!l.hasOwnProperty(xt)||ot===ft||ot==null&&ft==null||We(e,i,xt,ot,l,ft)}function r_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var h=r[l],m=h.transferSize,y=h.initiatorType,C=h.duration;if(m&&C&&r_(y)){for(y=0,C=h.responseEnd,l+=1;l<r.length;l++){var V=r[l],st=V.startTime;if(st>C)break;var _t=V.transferSize,xt=V.initiatorType;_t&&r_(xt)&&(V=V.responseEnd,y+=_t*(V<C?1:(C-st)/(V-st)))}if(--l,i+=8*(m+y)/(h.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var hd=null,dd=null;function uc(e){return e.nodeType===9?e:e.ownerDocument}function o_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function l_(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function pd(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var md=null;function Gx(){var e=window.event;return e&&e.type==="popstate"?e===md?!1:(md=e,!0):(md=null,!1)}var u_=typeof setTimeout=="function"?setTimeout:void 0,Vx=typeof clearTimeout=="function"?clearTimeout:void 0,c_=typeof Promise=="function"?Promise:void 0,kx=typeof queueMicrotask=="function"?queueMicrotask:typeof c_<"u"?function(e){return c_.resolve(null).then(e).catch(Xx)}:u_;function Xx(e){setTimeout(function(){throw e})}function Rs(e){return e==="head"}function f_(e,i){var r=i,l=0;do{var h=r.nextSibling;if(e.removeChild(r),h&&h.nodeType===8)if(r=h.data,r==="/$"||r==="/&"){if(l===0){e.removeChild(h),so(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")bl(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,bl(r);for(var m=r.firstChild;m;){var y=m.nextSibling,C=m.nodeName;m[ca]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&m.rel.toLowerCase()==="stylesheet"||r.removeChild(m),m=y}}else r==="body"&&bl(e.ownerDocument.body);r=h}while(r);so(i)}function h_(e,i){var r=e;e=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=l}while(r)}function gd(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":gd(r),Cr(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function Wx(e,i,r,l){for(;e.nodeType===1;){var h=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ca])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==h.rel||e.getAttribute("href")!==(h.href==null||h.href===""?null:h.href)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin)||e.getAttribute("title")!==(h.title==null?null:h.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(h.src==null?null:h.src)||e.getAttribute("type")!==(h.type==null?null:h.type)||e.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var m=h.name==null?null:""+h.name;if(h.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=Hi(e.nextSibling),e===null)break}return null}function qx(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Hi(e.nextSibling),e===null))return null;return e}function d_(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Hi(e.nextSibling),e===null))return null;return e}function vd(e){return e.data==="$?"||e.data==="$~"}function _d(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Yx(e,i){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Hi(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Sd=null;function p_(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(i===0)return Hi(e.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}e=e.nextSibling}return null}function m_(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return e;i--}else r!=="/$"&&r!=="/&"||i++}e=e.previousSibling}return null}function g_(e,i,r){switch(i=uc(r),e){case"html":if(e=i.documentElement,!e)throw Error(s(452));return e;case"head":if(e=i.head,!e)throw Error(s(453));return e;case"body":if(e=i.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function bl(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Cr(e)}var Gi=new Map,v_=new Set;function cc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var qa=z.d;z.d={f:Zx,r:Kx,D:Qx,C:Jx,L:jx,m:$x,X:ey,S:ty,M:ny};function Zx(){var e=qa.f(),i=ec();return e||i}function Kx(e){var i=Ui(e);i!==null&&i.tag===5&&i.type==="form"?Pg(i):qa.r(e)}var no=typeof document>"u"?null:document;function __(e,i,r){var l=no;if(l&&typeof i=="string"&&i){var h=Ce(i);h='link[rel="'+e+'"][href="'+h+'"]',typeof r=="string"&&(h+='[crossorigin="'+r+'"]'),v_.has(h)||(v_.add(h),e={rel:e,crossOrigin:r,href:i},l.querySelector(h)===null&&(i=l.createElement("link"),Wn(i,"link",e),vn(i),l.head.appendChild(i)))}}function Qx(e){qa.D(e),__("dns-prefetch",e,null)}function Jx(e,i){qa.C(e,i),__("preconnect",e,i)}function jx(e,i,r){qa.L(e,i,r);var l=no;if(l&&e&&i){var h='link[rel="preload"][as="'+Ce(i)+'"]';i==="image"&&r&&r.imageSrcSet?(h+='[imagesrcset="'+Ce(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(h+='[imagesizes="'+Ce(r.imageSizes)+'"]')):h+='[href="'+Ce(e)+'"]';var m=h;switch(i){case"style":m=io(e);break;case"script":m=ao(e)}Gi.has(m)||(e=_({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),Gi.set(m,e),l.querySelector(h)!==null||i==="style"&&l.querySelector(El(m))||i==="script"&&l.querySelector(Al(m))||(i=l.createElement("link"),Wn(i,"link",e),vn(i),l.head.appendChild(i)))}}function $x(e,i){qa.m(e,i);var r=no;if(r&&e){var l=i&&typeof i.as=="string"?i.as:"script",h='link[rel="modulepreload"][as="'+Ce(l)+'"][href="'+Ce(e)+'"]',m=h;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=ao(e)}if(!Gi.has(m)&&(e=_({rel:"modulepreload",href:e},i),Gi.set(m,e),r.querySelector(h)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Al(m)))return}l=r.createElement("link"),Wn(l,"link",e),vn(l),r.head.appendChild(l)}}}function ty(e,i,r){qa.S(e,i,r);var l=no;if(l&&e){var h=wa(l).hoistableStyles,m=io(e);i=i||"default";var y=h.get(m);if(!y){var C={loading:0,preload:null};if(y=l.querySelector(El(m)))C.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":i},r),(r=Gi.get(m))&&Md(e,r);var V=y=l.createElement("link");vn(V),Wn(V,"link",e),V._p=new Promise(function(st,_t){V.onload=st,V.onerror=_t}),V.addEventListener("load",function(){C.loading|=1}),V.addEventListener("error",function(){C.loading|=2}),C.loading|=4,fc(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:C},h.set(m,y)}}}function ey(e,i){qa.X(e,i);var r=no;if(r&&e){var l=wa(r).hoistableScripts,h=ao(e),m=l.get(h);m||(m=r.querySelector(Al(h)),m||(e=_({src:e,async:!0},i),(i=Gi.get(h))&&xd(e,i),m=r.createElement("script"),vn(m),Wn(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function ny(e,i){qa.M(e,i);var r=no;if(r&&e){var l=wa(r).hoistableScripts,h=ao(e),m=l.get(h);m||(m=r.querySelector(Al(h)),m||(e=_({src:e,async:!0,type:"module"},i),(i=Gi.get(h))&&xd(e,i),m=r.createElement("script"),vn(m),Wn(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function S_(e,i,r,l){var h=(h=yt.current)?cc(h):null;if(!h)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(i=io(r.href),r=wa(h).hoistableStyles,l=r.get(i),l||(l={type:"style",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=io(r.href);var m=wa(h).hoistableStyles,y=m.get(e);if(y||(h=h.ownerDocument||h,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,y),(m=h.querySelector(El(e)))&&!m._p&&(y.instance=m,y.state.loading=5),Gi.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Gi.set(e,r),m||iy(h,e,r,y.state))),i&&l===null)throw Error(s(528,""));return y}if(i&&l!==null)throw Error(s(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=ao(r),r=wa(h).hoistableScripts,l=r.get(i),l||(l={type:"script",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function io(e){return'href="'+Ce(e)+'"'}function El(e){return'link[rel="stylesheet"]['+e+"]"}function M_(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function iy(e,i,r,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Wn(i,"link",r),vn(i),e.head.appendChild(i))}function ao(e){return'[src="'+Ce(e)+'"]'}function Al(e){return"script[async]"+e}function x_(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+Ce(r.href)+'"]');if(l)return i.instance=l,vn(l),l;var h=_({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),vn(l),Wn(l,"style",h),fc(l,r.precedence,e),i.instance=l;case"stylesheet":h=io(r.href);var m=e.querySelector(El(h));if(m)return i.state.loading|=4,i.instance=m,vn(m),m;l=M_(r),(h=Gi.get(h))&&Md(l,h),m=(e.ownerDocument||e).createElement("link"),vn(m);var y=m;return y._p=new Promise(function(C,V){y.onload=C,y.onerror=V}),Wn(m,"link",l),i.state.loading|=4,fc(m,r.precedence,e),i.instance=m;case"script":return m=ao(r.src),(h=e.querySelector(Al(m)))?(i.instance=h,vn(h),h):(l=r,(h=Gi.get(m))&&(l=_({},r),xd(l,h)),e=e.ownerDocument||e,h=e.createElement("script"),vn(h),Wn(h,"link",l),e.head.appendChild(h),i.instance=h);case"void":return null;default:throw Error(s(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,fc(l,r.precedence,e));return i.instance}function fc(e,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),h=l.length?l[l.length-1]:null,m=h,y=0;y<l.length;y++){var C=l[y];if(C.dataset.precedence===i)m=C;else if(m!==h)break}m?m.parentNode.insertBefore(e,m.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function Md(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function xd(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var hc=null;function y_(e,i,r){if(hc===null){var l=new Map,h=hc=new Map;h.set(r,l)}else h=hc,l=h.get(r),l||(l=new Map,h.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),h=0;h<r.length;h++){var m=r[h];if(!(m[ca]||m[Dn]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var y=m.getAttribute(i)||"";y=e+y;var C=l.get(y);C?C.push(m):l.set(y,[m])}}return l}function T_(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function ay(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function b_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function sy(e,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var h=io(l.href),m=i.querySelector(El(h));if(m){i=m._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=dc.bind(e),i.then(e,e)),r.state.loading|=4,r.instance=m,vn(m);return}m=i.ownerDocument||i,l=M_(l),(h=Gi.get(h))&&Md(l,h),m=m.createElement("link"),vn(m);var y=m;y._p=new Promise(function(C,V){y.onload=C,y.onerror=V}),Wn(m,"link",l),r.instance=m}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=dc.bind(e),i.addEventListener("load",r),i.addEventListener("error",r))}}var yd=0;function ry(e,i){return e.stylesheets&&e.count===0&&mc(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var l=setTimeout(function(){if(e.stylesheets&&mc(e,e.stylesheets),e.unsuspend){var m=e.unsuspend;e.unsuspend=null,m()}},6e4+i);0<e.imgBytes&&yd===0&&(yd=62500*Hx());var h=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&mc(e,e.stylesheets),e.unsuspend)){var m=e.unsuspend;e.unsuspend=null,m()}},(e.imgBytes>yd?50:800)+i);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(h)}}:null}function dc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)mc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var pc=null;function mc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,pc=new Map,i.forEach(oy,e),pc=null,dc.call(e))}function oy(e,i){if(!(i.state.loading&4)){var r=pc.get(e);if(r)var l=r.get(null);else{r=new Map,pc.set(e,r);for(var h=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<h.length;m++){var y=h[m];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),l=y)}l&&r.set(null,l)}h=i.instance,y=h.getAttribute("data-precedence"),m=r.get(y)||l,m===l&&r.set(null,h),r.set(y,h),this.count++,l=dc.bind(this),h.addEventListener("load",l),h.addEventListener("error",l),m?m.parentNode.insertBefore(h,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(h,e.firstChild)),i.state.loading|=4}}var wl={$$typeof:P,Provider:null,Consumer:null,_currentValue:lt,_currentValue2:lt,_threadCount:0};function ly(e,i,r,l,h,m,y,C,V){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zt(0),this.hiddenUpdates=Zt(null),this.identifierPrefix=l,this.onUncaughtError=h,this.onCaughtError=m,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.incompleteTransitions=new Map}function E_(e,i,r,l,h,m,y,C,V,st,_t,xt){return e=new ly(e,i,r,y,V,st,_t,xt,C),i=1,m===!0&&(i|=24),m=Ti(3,null,null,i),e.current=m,m.stateNode=e,i=eh(),i.refCount++,e.pooledCache=i,i.refCount++,m.memoizedState={element:l,isDehydrated:r,cache:i},sh(m),e}function A_(e){return e?(e=Or,e):Or}function w_(e,i,r,l,h,m){h=A_(h),l.context===null?l.context=h:l.pendingContext=h,l=vs(i),l.payload={element:r},m=m===void 0?null:m,m!==null&&(l.callback=m),r=_s(e,l,i),r!==null&&(Si(r,e,i),sl(r,e,i))}function R_(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function Td(e,i){R_(e,i),(e=e.alternate)&&R_(e,i)}function C_(e){if(e.tag===13||e.tag===31){var i=$s(e,67108864);i!==null&&Si(i,e,67108864),Td(e,67108864)}}function D_(e){if(e.tag===13||e.tag===31){var i=Ri();i=Re(i);var r=$s(e,i);r!==null&&Si(r,e,i),Td(e,i)}}var gc=!0;function uy(e,i,r,l){var h=B.T;B.T=null;var m=z.p;try{z.p=2,bd(e,i,r,l)}finally{z.p=m,B.T=h}}function cy(e,i,r,l){var h=B.T;B.T=null;var m=z.p;try{z.p=8,bd(e,i,r,l)}finally{z.p=m,B.T=h}}function bd(e,i,r,l){if(gc){var h=Ed(l);if(h===null)cd(e,i,l,vc,r),N_(e,l);else if(hy(h,e,i,r,l))l.stopPropagation();else if(N_(e,l),i&4&&-1<fy.indexOf(e)){for(;h!==null;){var m=Ui(h);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var y=mt(m.pendingLanes);if(y!==0){var C=m;for(C.pendingLanes|=2,C.entangledLanes|=2;y;){var V=1<<31-pt(y);C.entanglements[1]|=V,y&=~V}pa(m),(Pe&6)===0&&($u=K()+500,xl(0))}}break;case 31:case 13:C=$s(m,2),C!==null&&Si(C,m,2),ec(),Td(m,2)}if(m=Ed(l),m===null&&cd(e,i,l,vc,r),m===h)break;h=m}h!==null&&l.stopPropagation()}else cd(e,i,l,null,r)}}function Ed(e){return e=xi(e),Ad(e)}var vc=null;function Ad(e){if(vc=null,e=Aa(e),e!==null){var i=u(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=c(i),e!==null)return e;e=null}else if(r===31){if(e=f(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return vc=e,null}function L_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(hi()){case Ye:return 2;case Ze:return 8;case Pt:case gn:return 32;case $t:return 268435456;default:return 32}default:return 32}}var wd=!1,Cs=null,Ds=null,Ls=null,Rl=new Map,Cl=new Map,Ns=[],fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N_(e,i){switch(e){case"focusin":case"focusout":Cs=null;break;case"dragenter":case"dragleave":Ds=null;break;case"mouseover":case"mouseout":Ls=null;break;case"pointerover":case"pointerout":Rl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cl.delete(i.pointerId)}}function Dl(e,i,r,l,h,m){return e===null||e.nativeEvent!==m?(e={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:m,targetContainers:[h]},i!==null&&(i=Ui(i),i!==null&&C_(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),e)}function hy(e,i,r,l,h){switch(i){case"focusin":return Cs=Dl(Cs,e,i,r,l,h),!0;case"dragenter":return Ds=Dl(Ds,e,i,r,l,h),!0;case"mouseover":return Ls=Dl(Ls,e,i,r,l,h),!0;case"pointerover":var m=h.pointerId;return Rl.set(m,Dl(Rl.get(m)||null,e,i,r,l,h)),!0;case"gotpointercapture":return m=h.pointerId,Cl.set(m,Dl(Cl.get(m)||null,e,i,r,l,h)),!0}return!1}function U_(e){var i=Aa(e.target);if(i!==null){var r=u(i);if(r!==null){if(i=r.tag,i===13){if(i=c(r),i!==null){e.blockedOn=i,Go(e.priority,function(){D_(r)});return}}else if(i===31){if(i=f(r),i!==null){e.blockedOn=i,Go(e.priority,function(){D_(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _c(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=Ed(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);fn=l,r.target.dispatchEvent(l),fn=null}else return i=Ui(r),i!==null&&C_(i),e.blockedOn=r,!1;i.shift()}return!0}function P_(e,i,r){_c(e)&&r.delete(i)}function dy(){wd=!1,Cs!==null&&_c(Cs)&&(Cs=null),Ds!==null&&_c(Ds)&&(Ds=null),Ls!==null&&_c(Ls)&&(Ls=null),Rl.forEach(P_),Cl.forEach(P_)}function Sc(e,i){e.blockedOn===i&&(e.blockedOn=null,wd||(wd=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,dy)))}var Mc=null;function O_(e){Mc!==e&&(Mc=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Mc===e&&(Mc=null);for(var i=0;i<e.length;i+=3){var r=e[i],l=e[i+1],h=e[i+2];if(typeof l!="function"){if(Ad(l||r)===null)continue;break}var m=Ui(r);m!==null&&(e.splice(i,3),i-=3,Eh(m,{pending:!0,data:h,method:r.method,action:l},l,h))}}))}function so(e){function i(V){return Sc(V,e)}Cs!==null&&Sc(Cs,e),Ds!==null&&Sc(Ds,e),Ls!==null&&Sc(Ls,e),Rl.forEach(i),Cl.forEach(i);for(var r=0;r<Ns.length;r++){var l=Ns[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ns.length&&(r=Ns[0],r.blockedOn===null);)U_(r),r.blockedOn===null&&Ns.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var h=r[l],m=r[l+1],y=h[Gn]||null;if(typeof m=="function")y||O_(r);else if(y){var C=null;if(m&&m.hasAttribute("formAction")){if(h=m,y=m[Gn]||null)C=y.formAction;else if(Ad(h)!==null)continue}else C=y.action;typeof C=="function"?r[l+1]=C:(r.splice(l,3),l-=3),O_(r)}}}function I_(){function e(m){m.canIntercept&&m.info==="react-transition"&&m.intercept({handler:function(){return new Promise(function(y){return h=y})},focusReset:"manual",scroll:"manual"})}function i(){h!==null&&(h(),h=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var m=navigation.currentEntry;m&&m.url!=null&&navigation.navigate(m.url,{state:m.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,h=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),h!==null&&(h(),h=null)}}}function Rd(e){this._internalRoot=e}xc.prototype.render=Rd.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(s(409));var r=i.current,l=Ri();w_(r,l,e,i,null,null)},xc.prototype.unmount=Rd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;w_(e.current,2,null,e,null,null),ec(),i[Ea]=null}};function xc(e){this._internalRoot=e}xc.prototype.unstable_scheduleHydration=function(e){if(e){var i=Yi();e={blockedOn:null,target:e,priority:i};for(var r=0;r<Ns.length&&i!==0&&i<Ns[r].priority;r++);Ns.splice(r,0,e),r===0&&U_(e)}};var B_=t.version;if(B_!=="19.2.4")throw Error(s(527,B_,"19.2.4"));z.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=d(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var py={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yc.isDisabled&&yc.supportsFiber)try{A=yc.inject(py),$=yc}catch{}}return Nl.createRoot=function(e,i){if(!o(e))throw Error(s(299));var r=!1,l="",h=Xg,m=Wg,y=qg;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(h=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=E_(e,1,!1,null,null,r,l,null,h,m,y,I_),e[Ea]=i.current,ud(e),new Rd(i)},Nl.hydrateRoot=function(e,i,r){if(!o(e))throw Error(s(299));var l=!1,h="",m=Xg,y=Wg,C=qg,V=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onUncaughtError!==void 0&&(m=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(C=r.onRecoverableError),r.formState!==void 0&&(V=r.formState)),i=E_(e,1,!0,i,r??null,l,h,V,m,y,C,I_),i.context=A_(null),r=i.current,l=Ri(),l=Re(l),h=vs(l),h.callback=null,_s(r,h,l),r=l,i.current.lanes=r,oe(i,r),pa(i),e[Ea]=i.current,ud(e),new xc(i)},Nl.version="19.2.4",Nl}var Y_;function by(){if(Y_)return Ld.exports;Y_=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),Ld.exports=Ty(),Ld.exports}var Ey=by();const xm="187",Ay=0,Z_=1,wy=2,ql=1,Ry=2,Xl=3,Tr=0,ei=1,ti=2,is=0,Yl=1,lf=2,K_=3,Q_=4,Cy=5,yo=100,Dy=101,Ly=102,Ny=103,Uy=104,Py=200,Oy=201,Iy=202,By=203,M1=204,x1=205,zy=206,Fy=207,Hy=208,Gy=209,Vy=210,ky=211,Xy=212,Wy=213,qy=214,wp=0,Rp=1,Cp=2,eu=3,Dp=4,Lp=5,Np=6,Up=7,ym=0,Yy=1,Zy=2,as=0,Tm=1,bm=2,Em=3,xf=4,Am=5,wm=6,Rm=7,y1=300,Co=301,nu=302,Od=303,Id=304,uf=1e3,es=1001,Pp=1002,Yn=1003,Ky=1004,Tc=1005,Mi=1006,Bd=1007,ks=1008,Li=1009,T1=1010,b1=1011,iu=1012,Cm=1013,Ta=1014,aa=1015,Mn=1016,Dm=1017,Lm=1018,Do=1020,E1=35902,A1=35899,w1=1021,R1=1022,ya=1023,Ys=1026,Xs=1027,Nm=1028,Um=1029,br=1030,Pm=1031,Om=1033,tf=33776,ef=33777,nf=33778,af=33779,Op=35840,Ip=35841,Bp=35842,zp=35843,Fp=36196,Hp=37492,Gp=37496,Vp=37488,kp=37489,cf=37490,Xp=37491,Wp=37808,qp=37809,Yp=37810,Zp=37811,Kp=37812,Qp=37813,Jp=37814,jp=37815,$p=37816,tm=37817,em=37818,nm=37819,im=37820,am=37821,sm=36492,rm=36494,om=36495,lm=36283,um=36284,ff=36285,cm=36286,Qy=3200,Jy=3201,hf=0,jy=1,Vs="",Wi="srgb",au="srgb-linear",df="linear",Fe="srgb",zd=7680,$y=519,tT=512,eT=513,nT=514,C1=515,iT=516,aT=517,D1=518,L1=519,sT=35044,J_="300 es",sa=2e3,su=2001;function rT(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function pf(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function oT(){const a=pf("canvas");return a.style.display="block",a}const j_={};function $_(...a){const t="THREE."+a.shift();console.log(t,...a)}function N1(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=a[1];n&&n.isStackTrace?a[0]+=" "+n.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ie(...a){a=N1(a);const t="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...a)}}function Ue(...a){a=N1(a);const t="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...a)}}function sf(...a){const t=a.join(" ");t in j_||(j_[t]=!0,ie(...a))}function lT(a,t,n){return new Promise(function(s,o){function u(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:o();break;case a.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:s()}}setTimeout(u,n)})}const uT={[wp]:wp,[Cp]:Np,[Dp]:Dp,[eu]:Lp,[Rp]:Rp,[Np]:Cp,[Up]:Up,[Lp]:eu};class Er{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(n)===-1&&s[t].push(n)}hasEventListener(t,n){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){const s=this._listeners;if(s===void 0)return;const o=s[t];if(o!==void 0){const u=o.indexOf(n);u!==-1&&o.splice(u,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const s=n[t.type];if(s!==void 0){t.target=this;const o=s.slice(0);for(let u=0,c=o.length;u<c;u++)o[u].call(this,t);t.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=Math.PI/180,mf=180/Math.PI;function uu(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(jn[a&255]+jn[a>>8&255]+jn[a>>16&255]+jn[a>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[n&63|128]+jn[n>>8&255]+"-"+jn[n>>16&255]+jn[n>>24&255]+jn[s&255]+jn[s>>8&255]+jn[s>>16&255]+jn[s>>24&255]).toLowerCase()}function Me(a,t,n){return Math.max(t,Math.min(n,a))}function cT(a,t){return(a%t+t)%t}function Hd(a,t,n){return(1-n)*a+n*t}function fT(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Im(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hT(a,t){if(t.constructor===Float32Array)return a;const n=Im(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/n,-1)}function dT(a,t){if(t.constructor===Float32Array)return a;const n=Im(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*n)}const n0=class n0{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Me(this.x,t.x,n.x),this.y=Me(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Me(this.x,t,n),this.y=Me(this.y,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(t)/n;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const s=Math.cos(n),o=Math.sin(n),u=this.x-t.x,c=this.y-t.y;return this.x=u*s-c*o+t.x,this.y=u*o+c*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};n0.prototype.isVector2=!0;let Ft=n0;class zo{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,u,c,f){let p=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3],v=u[c+0],S=u[c+1],T=u[c+2],E=u[c+3];if(_!==E||p!==v||d!==S||g!==T){let x=p*v+d*S+g*T+_*E;x<0&&(v=-v,S=-S,T=-T,E=-E,x=-x);let M=1-f;if(x<.9995){const R=Math.acos(x),P=Math.sin(R);M=Math.sin(M*R)/P,f=Math.sin(f*R)/P,p=p*M+v*f,d=d*M+S*f,g=g*M+T*f,_=_*M+E*f}else{p=p*M+v*f,d=d*M+S*f,g=g*M+T*f,_=_*M+E*f;const R=1/Math.sqrt(p*p+d*d+g*g+_*_);p*=R,d*=R,g*=R,_*=R}}t[n]=p,t[n+1]=d,t[n+2]=g,t[n+3]=_}static multiplyQuaternionsFlat(t,n,s,o,u,c){const f=s[o],p=s[o+1],d=s[o+2],g=s[o+3],_=u[c],v=u[c+1],S=u[c+2],T=u[c+3];return t[n]=f*T+g*_+p*S-d*v,t[n+1]=p*T+g*v+d*_-f*S,t[n+2]=d*T+g*S+f*v-p*_,t[n+3]=g*T-f*_-p*v-d*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const s=t._x,o=t._y,u=t._z,c=t._order,f=Math.cos,p=Math.sin,d=f(s/2),g=f(o/2),_=f(u/2),v=p(s/2),S=p(o/2),T=p(u/2);switch(c){case"XYZ":this._x=v*g*_+d*S*T,this._y=d*S*_-v*g*T,this._z=d*g*T+v*S*_,this._w=d*g*_-v*S*T;break;case"YXZ":this._x=v*g*_+d*S*T,this._y=d*S*_-v*g*T,this._z=d*g*T-v*S*_,this._w=d*g*_+v*S*T;break;case"ZXY":this._x=v*g*_-d*S*T,this._y=d*S*_+v*g*T,this._z=d*g*T+v*S*_,this._w=d*g*_-v*S*T;break;case"ZYX":this._x=v*g*_-d*S*T,this._y=d*S*_+v*g*T,this._z=d*g*T-v*S*_,this._w=d*g*_+v*S*T;break;case"YZX":this._x=v*g*_+d*S*T,this._y=d*S*_+v*g*T,this._z=d*g*T-v*S*_,this._w=d*g*_-v*S*T;break;case"XZY":this._x=v*g*_-d*S*T,this._y=d*S*_-v*g*T,this._z=d*g*T+v*S*_,this._w=d*g*_+v*S*T;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,s=n[0],o=n[4],u=n[8],c=n[1],f=n[5],p=n[9],d=n[2],g=n[6],_=n[10],v=s+f+_;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-d)*S,this._z=(c-o)*S}else if(s>f&&s>_){const S=2*Math.sqrt(1+s-f-_);this._w=(g-p)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(u+d)/S}else if(f>_){const S=2*Math.sqrt(1+f-s-_);this._w=(u-d)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+_-s-f);this._w=(c-o)/S,this._x=(u+d)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,n){const s=this.angleTo(t);if(s===0)return this;const o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const s=t._x,o=t._y,u=t._z,c=t._w,f=n._x,p=n._y,d=n._z,g=n._w;return this._x=s*g+c*f+o*d-u*p,this._y=o*g+c*p+u*f-s*d,this._z=u*g+c*d+s*p-o*f,this._w=c*g-s*f-o*p-u*d,this._onChangeCallback(),this}slerp(t,n){let s=t._x,o=t._y,u=t._z,c=t._w,f=this.dot(t);f<0&&(s=-s,o=-o,u=-u,c=-c,f=-f);let p=1-n;if(f<.9995){const d=Math.acos(f),g=Math.sin(d);p=Math.sin(p*d)/g,n=Math.sin(n*d)/g,this._x=this._x*p+s*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this._onChangeCallback()}else this._x=this._x*p+s*n,this._y=this._y*p+o*n,this._z=this._z*p+u*n,this._w=this._w*p+c*n,this.normalize();return this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),u*Math.sin(n),u*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const i0=class i0{constructor(t=0,n=0,s=0){this.x=t,this.y=n,this.z=s}set(t,n,s){return s===void 0&&(s=this.z),this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(tS.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(tS.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*n+u[3]*s+u[6]*o,this.y=u[1]*n+u[4]*s+u[7]*o,this.z=u[2]*n+u[5]*s+u[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,s=this.y,o=this.z,u=t.elements,c=1/(u[3]*n+u[7]*s+u[11]*o+u[15]);return this.x=(u[0]*n+u[4]*s+u[8]*o+u[12])*c,this.y=(u[1]*n+u[5]*s+u[9]*o+u[13])*c,this.z=(u[2]*n+u[6]*s+u[10]*o+u[14])*c,this}applyQuaternion(t){const n=this.x,s=this.y,o=this.z,u=t.x,c=t.y,f=t.z,p=t.w,d=2*(c*o-f*s),g=2*(f*n-u*o),_=2*(u*s-c*n);return this.x=n+p*d+c*_-f*g,this.y=s+p*g+f*d-u*_,this.z=o+p*_+u*g-c*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*n+u[4]*s+u[8]*o,this.y=u[1]*n+u[5]*s+u[9]*o,this.z=u[2]*n+u[6]*s+u[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Me(this.x,t.x,n.x),this.y=Me(this.y,t.y,n.y),this.z=Me(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Me(this.x,t,n),this.y=Me(this.y,t,n),this.z=Me(this.z,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const s=t.x,o=t.y,u=t.z,c=n.x,f=n.y,p=n.z;return this.x=o*p-u*f,this.y=u*c-s*p,this.z=s*f-o*c,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Gd.copy(this).projectOnVector(t),this.sub(Gd)}reflect(t){return this.sub(Gd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(t)/n;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){const o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};i0.prototype.isVector3=!0;let k=i0;const Gd=new k,tS=new zo,a0=class a0{constructor(t,n,s,o,u,c,f,p,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,s,o,u,c,f,p,d)}set(t,n,s,o,u,c,f,p,d){const g=this.elements;return g[0]=t,g[1]=o,g[2]=f,g[3]=n,g[4]=u,g[5]=p,g[6]=s,g[7]=c,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const s=t.elements,o=n.elements,u=this.elements,c=s[0],f=s[3],p=s[6],d=s[1],g=s[4],_=s[7],v=s[2],S=s[5],T=s[8],E=o[0],x=o[3],M=o[6],R=o[1],P=o[4],D=o[7],I=o[2],U=o[5],b=o[8];return u[0]=c*E+f*R+p*I,u[3]=c*x+f*P+p*U,u[6]=c*M+f*D+p*b,u[1]=d*E+g*R+_*I,u[4]=d*x+g*P+_*U,u[7]=d*M+g*D+_*b,u[2]=v*E+S*R+T*I,u[5]=v*x+S*P+T*U,u[8]=v*M+S*D+T*b,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],f=t[5],p=t[6],d=t[7],g=t[8];return n*c*g-n*f*d-s*u*g+s*f*p+o*u*d-o*c*p}invert(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],f=t[5],p=t[6],d=t[7],g=t[8],_=g*c-f*d,v=f*p-g*u,S=d*u-c*p,T=n*_+s*v+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=_*E,t[1]=(o*d-g*s)*E,t[2]=(f*s-o*c)*E,t[3]=v*E,t[4]=(g*n-o*p)*E,t[5]=(o*u-f*n)*E,t[6]=S*E,t[7]=(s*p-d*n)*E,t[8]=(c*n-s*u)*E,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,u,c,f){const p=Math.cos(u),d=Math.sin(u);return this.set(s*p,s*d,-s*(p*c+d*f)+c+t,-o*d,o*p,-o*(-d*c+p*f)+f+n,0,0,1),this}scale(t,n){return sf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vd.makeScale(t,n)),this}rotate(t){return sf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vd.makeRotation(-t)),this}translate(t,n){return sf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vd.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){const s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};a0.prototype.isMatrix3=!0;let le=a0;const Vd=new le,eS=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nS=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pT(){const a={enabled:!0,workingColorSpace:au,spaces:{},convert:function(o,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===Fe&&(o.r=ss(o.r),o.g=ss(o.g),o.b=ss(o.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[u].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Fe&&(o.r=Ao(o.r),o.g=Ao(o.g),o.b=Ao(o.b))),o},workingToColorSpace:function(o,u){return this.convert(o,this.workingColorSpace,u)},colorSpaceToWorking:function(o,u){return this.convert(o,u,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Vs?df:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,u=this.workingColorSpace){return o.fromArray(this.spaces[u].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,u,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[au]:{primaries:t,whitePoint:s,transfer:df,toXYZ:eS,fromXYZ:nS,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Wi},outputColorSpaceConfig:{drawingBufferColorSpace:Wi}},[Wi]:{primaries:t,whitePoint:s,transfer:Fe,toXYZ:eS,fromXYZ:nS,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Wi}}}),a}const Se=pT();function ss(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ao(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let ro;class mT{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{ro===void 0&&(ro=pf("canvas")),ro.width=t.width,ro.height=t.height;const o=ro.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=ro}return s.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=pf("canvas");n.width=t.width,n.height=t.height;const s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const o=s.getImageData(0,0,t.width,t.height),u=o.data;for(let c=0;c<u.length;c++)u[c]=ss(u[c]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(ss(n[s]/255)*255):n[s]=ss(n[s]);return{data:n,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gT=0;class Bm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=uu(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?u.push(kd(o[c].image)):u.push(kd(o[c]))}else u=kd(o);s.url=u}return n||(t.images[this.uuid]=s),s}}function kd(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?mT.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let vT=0;const Xd=new k;class ni extends Er{constructor(t=ni.DEFAULT_IMAGE,n=ni.DEFAULT_MAPPING,s=es,o=es,u=Mi,c=ks,f=ya,p=Li,d=ni.DEFAULT_ANISOTROPY,g=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=uu(),this.name="",this.source=new Bm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=u,this.minFilter=c,this.anisotropy=d,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const s=t[n];if(s===void 0){ie(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ie(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[n]=s}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==y1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uf:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Pp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uf:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Pp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=y1;ni.DEFAULT_ANISOTROPY=1;const s0=class s0{constructor(t=0,n=0,s=0,o=1){this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,s=this.y,o=this.z,u=this.w,c=t.elements;return this.x=c[0]*n+c[4]*s+c[8]*o+c[12]*u,this.y=c[1]*n+c[5]*s+c[9]*o+c[13]*u,this.z=c[2]*n+c[6]*s+c[10]*o+c[14]*u,this.w=c[3]*n+c[7]*s+c[11]*o+c[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,s,o,u;const p=t.elements,d=p[0],g=p[4],_=p[8],v=p[1],S=p[5],T=p[9],E=p[2],x=p[6],M=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-E)<.01&&Math.abs(T-x)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+E)<.1&&Math.abs(T+x)<.1&&Math.abs(d+S+M-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(d+1)/2,D=(S+1)/2,I=(M+1)/2,U=(g+v)/4,b=(_+E)/4,L=(T+x)/4;return P>D&&P>I?P<.01?(s=0,o=.707106781,u=.707106781):(s=Math.sqrt(P),o=U/s,u=b/s):D>I?D<.01?(s=.707106781,o=0,u=.707106781):(o=Math.sqrt(D),s=U/o,u=L/o):I<.01?(s=.707106781,o=.707106781,u=0):(u=Math.sqrt(I),s=b/u,o=L/u),this.set(s,o,u,n),this}let R=Math.sqrt((x-T)*(x-T)+(_-E)*(_-E)+(v-g)*(v-g));return Math.abs(R)<.001&&(R=1),this.x=(x-T)/R,this.y=(_-E)/R,this.z=(v-g)/R,this.w=Math.acos((d+S+M-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Me(this.x,t.x,n.x),this.y=Me(this.y,t.y,n.y),this.z=Me(this.z,t.z,n.z),this.w=Me(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Me(this.x,t,n),this.y=Me(this.y,t,n),this.z=Me(this.z,t,n),this.w=Me(this.w,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};s0.prototype.isVector4=!0;let on=s0;class _T extends Er{constructor(t=1,n=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=s.depth,this.scissor=new on(0,0,t,n),this.scissorTest=!1,this.viewport=new on(0,0,t,n),this.textures=[];const o=s.count;for(let u=0;u<o;u++)this.textures[u]=new ni({width:t,height:n,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new Bm(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends _T{constructor(t=1,n=1,s={}){super(t,n,s),this.isWebGLRenderTarget=!0}}class U1 extends ni{constructor(t=null,n=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ST extends ni{constructor(t=null,n=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Mf=class Mf{constructor(t,n,s,o,u,c,f,p,d,g,_,v,S,T,E,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,s,o,u,c,f,p,d,g,_,v,S,T,E,x)}set(t,n,s,o,u,c,f,p,d,g,_,v,S,T,E,x){const M=this.elements;return M[0]=t,M[4]=n,M[8]=s,M[12]=o,M[1]=u,M[5]=c,M[9]=f,M[13]=p,M[2]=d,M[6]=g,M[10]=_,M[14]=v,M[3]=S,M[7]=T,M[11]=E,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mf().fromArray(this.elements)}copy(t){const n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){const n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,s=t.elements,o=1/oo.setFromMatrixColumn(t,0).length(),u=1/oo.setFromMatrixColumn(t,1).length(),c=1/oo.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*u,n[5]=s[5]*u,n[6]=s[6]*u,n[7]=0,n[8]=s[8]*c,n[9]=s[9]*c,n[10]=s[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,s=t.x,o=t.y,u=t.z,c=Math.cos(s),f=Math.sin(s),p=Math.cos(o),d=Math.sin(o),g=Math.cos(u),_=Math.sin(u);if(t.order==="XYZ"){const v=c*g,S=c*_,T=f*g,E=f*_;n[0]=p*g,n[4]=-p*_,n[8]=d,n[1]=S+T*d,n[5]=v-E*d,n[9]=-f*p,n[2]=E-v*d,n[6]=T+S*d,n[10]=c*p}else if(t.order==="YXZ"){const v=p*g,S=p*_,T=d*g,E=d*_;n[0]=v+E*f,n[4]=T*f-S,n[8]=c*d,n[1]=c*_,n[5]=c*g,n[9]=-f,n[2]=S*f-T,n[6]=E+v*f,n[10]=c*p}else if(t.order==="ZXY"){const v=p*g,S=p*_,T=d*g,E=d*_;n[0]=v-E*f,n[4]=-c*_,n[8]=T+S*f,n[1]=S+T*f,n[5]=c*g,n[9]=E-v*f,n[2]=-c*d,n[6]=f,n[10]=c*p}else if(t.order==="ZYX"){const v=c*g,S=c*_,T=f*g,E=f*_;n[0]=p*g,n[4]=T*d-S,n[8]=v*d+E,n[1]=p*_,n[5]=E*d+v,n[9]=S*d-T,n[2]=-d,n[6]=f*p,n[10]=c*p}else if(t.order==="YZX"){const v=c*p,S=c*d,T=f*p,E=f*d;n[0]=p*g,n[4]=E-v*_,n[8]=T*_+S,n[1]=_,n[5]=c*g,n[9]=-f*g,n[2]=-d*g,n[6]=S*_+T,n[10]=v-E*_}else if(t.order==="XZY"){const v=c*p,S=c*d,T=f*p,E=f*d;n[0]=p*g,n[4]=-_,n[8]=d*g,n[1]=v*_+E,n[5]=c*g,n[9]=S*_-T,n[2]=T*_-S,n[6]=f*g,n[10]=E*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(MT,t,xT)}lookAt(t,n,s){const o=this.elements;return Ci.subVectors(t,n),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Ps.crossVectors(s,Ci),Ps.lengthSq()===0&&(Math.abs(s.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Ps.crossVectors(s,Ci)),Ps.normalize(),bc.crossVectors(Ci,Ps),o[0]=Ps.x,o[4]=bc.x,o[8]=Ci.x,o[1]=Ps.y,o[5]=bc.y,o[9]=Ci.y,o[2]=Ps.z,o[6]=bc.z,o[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const s=t.elements,o=n.elements,u=this.elements,c=s[0],f=s[4],p=s[8],d=s[12],g=s[1],_=s[5],v=s[9],S=s[13],T=s[2],E=s[6],x=s[10],M=s[14],R=s[3],P=s[7],D=s[11],I=s[15],U=o[0],b=o[4],L=o[8],H=o[12],F=o[1],X=o[5],Y=o[9],rt=o[13],W=o[2],at=o[6],B=o[10],z=o[14],lt=o[3],tt=o[7],ct=o[11],N=o[15];return u[0]=c*U+f*F+p*W+d*lt,u[4]=c*b+f*X+p*at+d*tt,u[8]=c*L+f*Y+p*B+d*ct,u[12]=c*H+f*rt+p*z+d*N,u[1]=g*U+_*F+v*W+S*lt,u[5]=g*b+_*X+v*at+S*tt,u[9]=g*L+_*Y+v*B+S*ct,u[13]=g*H+_*rt+v*z+S*N,u[2]=T*U+E*F+x*W+M*lt,u[6]=T*b+E*X+x*at+M*tt,u[10]=T*L+E*Y+x*B+M*ct,u[14]=T*H+E*rt+x*z+M*N,u[3]=R*U+P*F+D*W+I*lt,u[7]=R*b+P*X+D*at+I*tt,u[11]=R*L+P*Y+D*B+I*ct,u[15]=R*H+P*rt+D*z+I*N,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],s=t[4],o=t[8],u=t[12],c=t[1],f=t[5],p=t[9],d=t[13],g=t[2],_=t[6],v=t[10],S=t[14],T=t[3],E=t[7],x=t[11],M=t[15],R=p*S-d*v,P=f*S-d*_,D=f*v-p*_,I=c*S-d*g,U=c*v-p*g,b=c*_-f*g;return n*(E*R-x*P+M*D)-s*(T*R-x*I+M*U)+o*(T*P-E*I+M*b)-u*(T*D-E*U+x*b)}determinantAffine(){const t=this.elements,n=t[0],s=t[4],o=t[8],u=t[1],c=t[5],f=t[9],p=t[2],d=t[6],g=t[10];return n*(c*g-f*d)-s*(u*g-f*p)+o*(u*d-c*p)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=s),this}invert(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],f=t[5],p=t[6],d=t[7],g=t[8],_=t[9],v=t[10],S=t[11],T=t[12],E=t[13],x=t[14],M=t[15],R=n*f-s*c,P=n*p-o*c,D=n*d-u*c,I=s*p-o*f,U=s*d-u*f,b=o*d-u*p,L=g*E-_*T,H=g*x-v*T,F=g*M-S*T,X=_*x-v*E,Y=_*M-S*E,rt=v*M-S*x,W=R*rt-P*Y+D*X+I*F-U*H+b*L;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const at=1/W;return t[0]=(f*rt-p*Y+d*X)*at,t[1]=(o*Y-s*rt-u*X)*at,t[2]=(E*b-x*U+M*I)*at,t[3]=(v*U-_*b-S*I)*at,t[4]=(p*F-c*rt-d*H)*at,t[5]=(n*rt-o*F+u*H)*at,t[6]=(x*D-T*b-M*P)*at,t[7]=(g*b-v*D+S*P)*at,t[8]=(c*Y-f*F+d*L)*at,t[9]=(s*F-n*Y-u*L)*at,t[10]=(T*U-E*D+M*R)*at,t[11]=(_*D-g*U-S*R)*at,t[12]=(f*H-c*X-p*L)*at,t[13]=(n*X-s*H+o*L)*at,t[14]=(E*P-T*I-x*R)*at,t[15]=(g*I-_*P+v*R)*at,this}scale(t){const n=this.elements,s=t.x,o=t.y,u=t.z;return n[0]*=s,n[4]*=o,n[8]*=u,n[1]*=s,n[5]*=o,n[9]*=u,n[2]*=s,n[6]*=o,n[10]*=u,n[3]*=s,n[7]*=o,n[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const s=Math.cos(n),o=Math.sin(n),u=1-s,c=t.x,f=t.y,p=t.z,d=u*c,g=u*f;return this.set(d*c+s,d*f-o*p,d*p+o*f,0,d*f+o*p,g*f+s,g*p-o*c,0,d*p-o*f,g*p+o*c,u*p*p+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,u,c){return this.set(1,s,u,0,t,1,c,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){const o=this.elements,u=n._x,c=n._y,f=n._z,p=n._w,d=u+u,g=c+c,_=f+f,v=u*d,S=u*g,T=u*_,E=c*g,x=c*_,M=f*_,R=p*d,P=p*g,D=p*_,I=s.x,U=s.y,b=s.z;return o[0]=(1-(E+M))*I,o[1]=(S+D)*I,o[2]=(T-P)*I,o[3]=0,o[4]=(S-D)*U,o[5]=(1-(v+M))*U,o[6]=(x+R)*U,o[7]=0,o[8]=(T+P)*b,o[9]=(x-R)*b,o[10]=(1-(v+E))*b,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),n.identity(),this;let c=oo.set(o[0],o[1],o[2]).length();const f=oo.set(o[4],o[5],o[6]).length(),p=oo.set(o[8],o[9],o[10]).length();u<0&&(c=-c),ta.copy(this);const d=1/c,g=1/f,_=1/p;return ta.elements[0]*=d,ta.elements[1]*=d,ta.elements[2]*=d,ta.elements[4]*=g,ta.elements[5]*=g,ta.elements[6]*=g,ta.elements[8]*=_,ta.elements[9]*=_,ta.elements[10]*=_,n.setFromRotationMatrix(ta),s.x=c,s.y=f,s.z=p,this}makePerspective(t,n,s,o,u,c,f=sa,p=!1){const d=this.elements,g=2*u/(n-t),_=2*u/(s-o),v=(n+t)/(n-t),S=(s+o)/(s-o);let T,E;if(p)T=u/(c-u),E=c*u/(c-u);else if(f===sa)T=-(c+u)/(c-u),E=-2*c*u/(c-u);else if(f===su)T=-c/(c-u),E=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=g,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=_,d[9]=S,d[13]=0,d[2]=0,d[6]=0,d[10]=T,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,n,s,o,u,c,f=sa,p=!1){const d=this.elements,g=2/(n-t),_=2/(s-o),v=-(n+t)/(n-t),S=-(s+o)/(s-o);let T,E;if(p)T=1/(c-u),E=c/(c-u);else if(f===sa)T=-2/(c-u),E=-(c+u)/(c-u);else if(f===su)T=-1/(c-u),E=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=g,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=_,d[9]=0,d[13]=S,d[2]=0,d[6]=0,d[10]=T,d[14]=E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){const s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}};Mf.prototype.isMatrix4=!0;let Ge=Mf;const oo=new k,ta=new Ge,MT=new k(0,0,0),xT=new k(1,1,1),Ps=new k,bc=new k,Ci=new k,iS=new Ge,aS=new zo;class ls{constructor(t=0,n=0,s=0,o=ls.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){const o=t.elements,u=o[0],c=o[4],f=o[8],p=o[1],d=o[5],g=o[9],_=o[2],v=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(p,d)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(f,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,s){return iS.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iS,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return aS.setFromEuler(this),this.setFromQuaternion(aS,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ls.DEFAULT_ORDER="XYZ";class zm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yT=0;const sS=new k,lo=new zo,Ya=new Ge,Ec=new k,Ul=new k,TT=new k,bT=new zo,rS=new k(1,0,0),oS=new k(0,1,0),lS=new k(0,0,1),uS={type:"added"},ET={type:"removed"},uo={type:"childadded",child:null},Wd={type:"childremoved",child:null};class yn extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=uu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new k,n=new ls,s=new zo,o=new k(1,1,1);function u(){s.setFromEuler(n,!1)}function c(){n.setFromQuaternion(s,void 0,!1)}n._onChange(u),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ge},normalMatrix:{value:new le}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(rS,t)}rotateY(t){return this.rotateOnAxis(oS,t)}rotateZ(t){return this.rotateOnAxis(lS,t)}translateOnAxis(t,n){return sS.copy(t).applyQuaternion(this.quaternion),this.position.add(sS.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(rS,t)}translateY(t){return this.translateOnAxis(oS,t)}translateZ(t){return this.translateOnAxis(lS,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ya.copy(this.matrixWorld).invert())}lookAt(t,n,s){t.isVector3?Ec.copy(t):Ec.set(t,n,s);const o=this.parent;this.updateWorldMatrix(!0,!1),Ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ya.lookAt(Ul,Ec,this.up):Ya.lookAt(Ec,Ul,this.up),this.quaternion.setFromRotationMatrix(Ya),o&&(Ya.extractRotation(o.matrixWorld),lo.setFromRotationMatrix(Ya),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uS),uo.child=t,this.dispatchEvent(uo),uo.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(ET),Wd.child=t,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ya.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ya.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ya),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uS),uo.child=t,this.dispatchEvent(uo),uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){const c=this.children[s].getObjectByProperty(t,n);if(c!==void 0)return c}}getObjectsByProperty(t,n,s=[]){this[t]===n&&s.push(this);const o=this.children;for(let u=0,c=o.length;u<c;u++)o[u].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,t,TT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,bT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,s=t.y,o=t.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*s-u[8]*o,u[13]+=s-u[1]*n-u[5]*s-u[9]*o,u[14]+=o-u[2]*n-u[6]*s-u[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n,s=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),n===!0){const u=this.children;for(let c=0,f=u.length;c<f;c++)u[c].updateWorldMatrix(!1,!0,s)}}toJSON(t){const n=t===void 0||typeof t=="string",s={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function u(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(t.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let d=0,g=p.length;d<g;d++){const _=p[d];u(t.shapes,_)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,d=this.material.length;p<d;p++)f.push(u(t.materials,this.material[p]));o.material=f}else o.material=u(t.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(u(t.animations,p))}}if(n){const f=c(t.geometries),p=c(t.materials),d=c(t.textures),g=c(t.images),_=c(t.shapes),v=c(t.skeletons),S=c(t.animations),T=c(t.nodes);f.length>0&&(s.geometries=f),p.length>0&&(s.materials=p),d.length>0&&(s.textures=d),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),S.length>0&&(s.animations=S),T.length>0&&(s.nodes=T)}return s.object=o,s;function c(f){const p=[];for(const d in f){const g=f[d];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){const o=t.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new k(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class He extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AT={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,s){let o=null,u=null,c=null;const f=this._targetRay,p=this._grip,d=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(d&&t.hand){c=!0;for(const E of t.hand.values()){const x=n.getJointPose(E,s),M=this._getHandJoint(d,E);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const g=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],v=g.position.distanceTo(_.position),S=.02,T=.005;d.inputState.pinching&&v>S+T?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&v<=S-T&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=n.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));f!==null&&(o=n.getPose(t.targetRaySpace,s),o===null&&u!==null&&(o=u),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(AT)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=u!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const s=new He;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}const P1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function Yd(a,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(t-a)*6*n:n<1/2?t:n<2/3?a+(t-a)*6*(2/3-n):a}class te{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,n),this}setRGB(t,n,s,o=Se.workingColorSpace){return this.r=t,this.g=n,this.b=s,Se.colorSpaceToWorking(this,o),this}setHSL(t,n,s,o=Se.workingColorSpace){if(t=cT(t,1),n=Me(n,0,1),s=Me(s,0,1),n===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+n):s+n-s*n,c=2*s-u;this.r=Yd(c,u,t+1/3),this.g=Yd(c,u,t),this.b=Yd(c,u,t-1/3)}return Se.colorSpaceToWorking(this,o),this}setStyle(t,n=Wi){function s(u){u!==void 0&&parseFloat(u)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,n);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:ie("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=o[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Wi){const s=P1[t.toLowerCase()];return s!==void 0?this.setHex(s,n):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wi){return Se.workingToColorSpace($n.copy(this),t),Math.round(Me($n.r*255,0,255))*65536+Math.round(Me($n.g*255,0,255))*256+Math.round(Me($n.b*255,0,255))}getHexString(t=Wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Se.workingColorSpace){Se.workingToColorSpace($n.copy(this),n);const s=$n.r,o=$n.g,u=$n.b,c=Math.max(s,o,u),f=Math.min(s,o,u);let p,d;const g=(f+c)/2;if(f===c)p=0,d=0;else{const _=c-f;switch(d=g<=.5?_/(c+f):_/(2-c-f),c){case s:p=(o-u)/_+(o<u?6:0);break;case o:p=(u-s)/_+2;break;case u:p=(s-o)/_+4;break}p/=6}return t.h=p,t.s=d,t.l=g,t}getRGB(t,n=Se.workingColorSpace){return Se.workingToColorSpace($n.copy(this),n),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=Wi){Se.workingToColorSpace($n.copy(this),t);const n=$n.r,s=$n.g,o=$n.b;return t!==Wi?`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+n,Os.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(Os),t.getHSL(Ac);const s=Hd(Os.h,Ac.h,n),o=Hd(Os.s,Ac.s,n),u=Hd(Os.l,Ac.l,n);return this.setHSL(s,o,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,s=this.g,o=this.b,u=t.elements;return this.r=u[0]*n+u[3]*s+u[6]*o,this.g=u[1]*n+u[4]*s+u[7]*o,this.b=u[2]*n+u[5]*s+u[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new te;te.NAMES=P1;class O1 extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ea=new k,Za=new k,Zd=new k,Ka=new k,co=new k,fo=new k,cS=new k,Kd=new k,Qd=new k,Jd=new k,jd=new on,$d=new on,tp=new on;class ia{constructor(t=new k,n=new k,s=new k){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),ea.subVectors(t,n),o.cross(ea);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(t,n,s,o,u){ea.subVectors(o,n),Za.subVectors(s,n),Zd.subVectors(t,n);const c=ea.dot(ea),f=ea.dot(Za),p=ea.dot(Zd),d=Za.dot(Za),g=Za.dot(Zd),_=c*d-f*f;if(_===0)return u.set(0,0,0),null;const v=1/_,S=(d*p-f*g)*v,T=(c*g-f*p)*v;return u.set(1-S-T,T,S)}static containsPoint(t,n,s,o){return this.getBarycoord(t,n,s,o,Ka)===null?!1:Ka.x>=0&&Ka.y>=0&&Ka.x+Ka.y<=1}static getInterpolation(t,n,s,o,u,c,f,p){return this.getBarycoord(t,n,s,o,Ka)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ka.x),p.addScaledVector(c,Ka.y),p.addScaledVector(f,Ka.z),p)}static getInterpolatedAttribute(t,n,s,o,u,c){return jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),jd.fromBufferAttribute(t,n),$d.fromBufferAttribute(t,s),tp.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(jd,u.x),c.addScaledVector($d,u.y),c.addScaledVector(tp,u.z),c}static isFrontFacing(t,n,s,o){return ea.subVectors(s,n),Za.subVectors(t,n),ea.cross(Za).dot(o)<0}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ea.subVectors(this.c,this.b),Za.subVectors(this.a,this.b),ea.cross(Za).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ia.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return ia.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,u){return ia.getInterpolation(t,this.a,this.b,this.c,n,s,o,u)}containsPoint(t){return ia.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ia.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const s=this.a,o=this.b,u=this.c;let c,f;co.subVectors(o,s),fo.subVectors(u,s),Kd.subVectors(t,s);const p=co.dot(Kd),d=fo.dot(Kd);if(p<=0&&d<=0)return n.copy(s);Qd.subVectors(t,o);const g=co.dot(Qd),_=fo.dot(Qd);if(g>=0&&_<=g)return n.copy(o);const v=p*_-g*d;if(v<=0&&p>=0&&g<=0&&p-g>0)return c=p/(p-g),n.copy(s).addScaledVector(co,c);Jd.subVectors(t,u);const S=co.dot(Jd),T=fo.dot(Jd);if(T>=0&&S<=T)return n.copy(u);const E=S*d-p*T;if(E<=0&&d>=0&&T<=0)return f=d/(d-T),n.copy(s).addScaledVector(fo,f);const x=g*T-S*_;if(x<=0&&_-g>=0&&S-T>=0)return cS.subVectors(u,o),f=(_-g)/(_-g+(S-T)),n.copy(o).addScaledVector(cS,f);const M=1/(x+E+v);return c=E*M,f=v*M,n.copy(s).addScaledVector(co,c).addScaledVector(fo,f)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ar{constructor(t=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(na.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(na.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const s=na.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(n===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let c=0,f=u.count;c<f;c++)t.isMesh===!0?t.getVertexPosition(c,na):na.fromBufferAttribute(u,c),na.applyMatrix4(t.matrixWorld),this.expandByPoint(na);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),wc.copy(s.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}const o=t.children;for(let u=0,c=o.length;u<c;u++)this.expandByObject(o[u],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,na),na.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;return t.normal.x>0?(n=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pl),Rc.subVectors(this.max,Pl),ho.subVectors(t.a,Pl),po.subVectors(t.b,Pl),mo.subVectors(t.c,Pl),Is.subVectors(po,ho),Bs.subVectors(mo,po),hr.subVectors(ho,mo);let n=[0,-Is.z,Is.y,0,-Bs.z,Bs.y,0,-hr.z,hr.y,Is.z,0,-Is.x,Bs.z,0,-Bs.x,hr.z,0,-hr.x,-Is.y,Is.x,0,-Bs.y,Bs.x,0,-hr.y,hr.x,0];return!ep(n,ho,po,mo,Rc)||(n=[1,0,0,0,1,0,0,0,1],!ep(n,ho,po,mo,Rc))?!1:(Cc.crossVectors(Is,Bs),n=[Cc.x,Cc.y,Cc.z],ep(n,ho,po,mo,Rc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,na).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(na).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qa=[new k,new k,new k,new k,new k,new k,new k,new k],na=new k,wc=new Ar,ho=new k,po=new k,mo=new k,Is=new k,Bs=new k,hr=new k,Pl=new k,Rc=new k,Cc=new k,dr=new k;function ep(a,t,n,s,o){for(let u=0,c=a.length-3;u<=c;u+=3){dr.fromArray(a,u);const f=o.x*Math.abs(dr.x)+o.y*Math.abs(dr.y)+o.z*Math.abs(dr.z),p=t.dot(dr),d=n.dot(dr),g=s.dot(dr);if(Math.max(-Math.max(p,d,g),Math.min(p,d,g))>f)return!1}return!0}const Rn=new k,Dc=new Ft;let wT=0;class rs extends Er{constructor(t,n,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wT++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=sT,this.updateRanges=[],this.gpuType=aa,this.version=0,this._normalizationScale=t!==void 0?Im(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Dc.fromBufferAttribute(this,n),Dc.applyMatrix3(t),this.setXY(n,Dc.x,Dc.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Rn.fromBufferAttribute(this,n),Rn.applyMatrix3(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)Rn.fromBufferAttribute(this,n),Rn.applyMatrix4(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)Rn.fromBufferAttribute(this,n),Rn.applyNormalMatrix(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)Rn.fromBufferAttribute(this,n),Rn.transformDirection(t),this.setXYZ(n,Rn.x,Rn.y,Rn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,n,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,u){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s),o=this._normalize(o),u=this._normalize(u)),this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):hT(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):dT(t,this.array)}}class I1 extends rs{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class B1 extends rs{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class Oe extends rs{constructor(t,n,s){super(new Float32Array(t),n,s)}}const RT=new Ar,Ol=new k,np=new k;class Fo{constructor(t=new k,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const s=this.center;n!==void 0?s.copy(n):RT.setFromPoints(t).getCenter(s);let o=0;for(let u=0,c=t.length;u<c;u++)o=Math.max(o,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const s=this.center.distanceToSquared(t);return n.copy(t),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ol.subVectors(t,this.center);const n=Ol.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),o=(s-this.radius)*.5;this.center.addScaledVector(Ol,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(np.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ol.copy(t.center).add(np)),this.expandByPoint(Ol.copy(t.center).sub(np))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let CT=0;const Vi=new Ge,ip=new yn,go=new k,Di=new Ar,Il=new Ar,zn=new k;class ai extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=uu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rT(t)?B1:I1)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new le().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,n,s){return Vi.makeTranslation(t,n,s),this.applyMatrix4(Vi),this}scale(t,n,s){return Vi.makeScale(t,n,s),this.applyMatrix4(Vi),this}lookAt(t){return ip.lookAt(t),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let o=0,u=t.length;o<u;o++){const c=t[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Oe(s,3))}else{const s=Math.min(t.length,n.count);for(let o=0;o<s;o++){const u=t[o];n.setXYZ(o,u.x,u.y,u.z||0)}t.length>n.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const u=n[s];Di.setFromBufferAttribute(u),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const s=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),n)for(let u=0,c=n.length;u<c;u++){const f=n[u];Il.setFromBufferAttribute(f),this.morphTargetsRelative?(zn.addVectors(Di.min,Il.min),Di.expandByPoint(zn),zn.addVectors(Di.max,Il.max),Di.expandByPoint(zn)):(Di.expandByPoint(Il.min),Di.expandByPoint(Il.max))}Di.getCenter(s);let o=0;for(let u=0,c=t.count;u<c;u++)zn.fromBufferAttribute(t,u),o=Math.max(o,s.distanceToSquared(zn));if(n)for(let u=0,c=n.length;u<c;u++){const f=n[u],p=this.morphTargetsRelative;for(let d=0,g=f.count;d<g;d++)zn.fromBufferAttribute(f,d),p&&(go.fromBufferAttribute(t,d),zn.add(go)),o=Math.max(o,s.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,o=n.normal,u=n.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new rs(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));const f=[],p=[],d=new Uint8Array(s.count);for(let H=0;H<s.count;H++)f[H]=new k,p[H]=new k;const g=new k,_=new k,v=new k,S=new Ft,T=new Ft,E=new Ft,x=new k,M=new k;function R(H,F,X){d[H]=d[F]=d[X]=1,g.fromBufferAttribute(s,H),_.fromBufferAttribute(s,F),v.fromBufferAttribute(s,X),S.fromBufferAttribute(u,H),T.fromBufferAttribute(u,F),E.fromBufferAttribute(u,X),_.sub(g),v.sub(g),T.sub(S),E.sub(S);const Y=1/(T.x*E.y-E.x*T.y);isFinite(Y)&&(x.copy(_).multiplyScalar(E.y).addScaledVector(v,-T.y).multiplyScalar(Y),M.copy(v).multiplyScalar(T.x).addScaledVector(_,-E.x).multiplyScalar(Y),f[H].add(x),f[F].add(x),f[X].add(x),p[H].add(M),p[F].add(M),p[X].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let H=0,F=P.length;H<F;++H){const X=P[H],Y=X.start,rt=X.count;for(let W=Y,at=Y+rt;W<at;W+=3)R(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const D=new k,I=new k,U=new k,b=new k;function L(H){U.fromBufferAttribute(o,H),b.copy(U);const F=f[H];D.copy(F),D.sub(U.multiplyScalar(U.dot(F))).normalize(),I.crossVectors(b,F);const Y=I.dot(p[H])<0?-1:1;c.setXYZW(H,D.x,D.y,D.z,Y)}for(let H=0,F=s.count;H<F;++H)d[H]&&L(H);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==n.count)s=new rs(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let v=0,S=s.count;v<S;v++)s.setXYZ(v,0,0,0);const o=new k,u=new k,c=new k,f=new k,p=new k,d=new k,g=new k,_=new k;if(t)for(let v=0,S=t.count;v<S;v+=3){const T=t.getX(v+0),E=t.getX(v+1),x=t.getX(v+2);o.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),c.fromBufferAttribute(n,x),g.subVectors(c,u),_.subVectors(o,u),g.cross(_),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),d.fromBufferAttribute(s,x),f.add(g),p.add(g),d.add(g),s.setXYZ(T,f.x,f.y,f.z),s.setXYZ(E,p.x,p.y,p.z),s.setXYZ(x,d.x,d.y,d.z)}else for(let v=0,S=n.count;v<S;v+=3)o.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),c.fromBufferAttribute(n,v+2),g.subVectors(c,u),_.subVectors(o,u),g.cross(_),s.setXYZ(v+0,g.x,g.y,g.z),s.setXYZ(v+1,g.x,g.y,g.z),s.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)zn.fromBufferAttribute(t,n),zn.normalize(),t.setXYZ(n,zn.x,zn.y,zn.z)}toNonIndexed(){function t(f,p){const d=f.array,g=f.itemSize,_=f.normalized,v=new d.constructor(p.length*g);let S=0,T=0;for(let E=0,x=p.length;E<x;E++){f.isInterleavedBufferAttribute?S=p[E]*f.data.stride+f.offset:S=p[E]*g;for(let M=0;M<g;M++)v[T++]=d[S++]}return new rs(v,g,_)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ai,s=this.index.array,o=this.attributes;for(const f in o){const p=o[f],d=t(p,s);n.setAttribute(f,d)}const u=this.morphAttributes;for(const f in u){const p=[],d=u[f];for(let g=0,_=d.length;g<_;g++){const v=d[g],S=t(v,s);p.push(S)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,p=c.length;f<p;f++){const d=c[f];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const d in p)p[d]!==void 0&&(t[d]=p[d]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const d=s[p];t.data.attributes[p]=d.toJSON(t.data)}const o={};let u=!1;for(const p in this.morphAttributes){const d=this.morphAttributes[p],g=[];for(let _=0,v=d.length;_<v;_++){const S=d[_];g.push(S.toJSON(t.data))}g.length>0&&(o[p]=g,u=!0)}u&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(t.data.boundingSphere=f.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const o=t.attributes;for(const d in o){const g=o[d];this.setAttribute(d,g.clone(n))}const u=t.morphAttributes;for(const d in u){const g=[],_=u[d];for(let v=0,S=_.length;v<S;v++)g.push(_[v].clone(n));this.morphAttributes[d]=g}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let d=0,g=c.length;d<g;d++){const _=c[d];this.addGroup(_.start,_.count,_.materialIndex)}const f=t.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ap=new k,DT=new k,LT=new le;class Hs{constructor(t=new k(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){const o=ap.subVectors(s,n).cross(DT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,s=!0){const o=t.delta(ap),u=this.normal.dot(o);if(u===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(c<0||c>1)?null:n.copy(t.start).addScaledVector(o,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const s=n||LT.getNormalMatrix(t),o=this.coplanarPoint(ap).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let NT=0;class wr extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=uu(),this.name="",this.type="Material",this.blending=Yl,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M1,this.blendDst=x1,this.blendEquation=yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=eu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$y,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zd,this.stencilZFail=zd,this.stencilZPass=zd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const s=t[n];if(s===void 0){ie(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ie(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[n]=s}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(u){const c=[];for(const f in u){const p=u[f];delete p.metadata,c.push(p)}return c}if(n){const u=o(t.textures),c=o(t.images);u.length>0&&(s.textures=u),c.length>0&&(s.images=c)}return s}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Hs().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ft().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let s=null;if(n!==null){const o=n.length;s=new Array(o);for(let u=0;u!==o;++u)s[u]=n[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ja=new k,sp=new k,Lc=new k,Nc=new k;class Fm{constructor(t=new k,n=new k(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ja)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Ja.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ja.copy(this.origin).addScaledVector(this.direction,n),Ja.distanceToSquared(t))}distanceSqToSegment(t,n,s,o){sp.copy(t).add(n).multiplyScalar(.5),Lc.copy(n).sub(t).normalize(),Nc.copy(this.origin).sub(sp);const u=t.distanceTo(n)*.5,c=-this.direction.dot(Lc),f=Nc.dot(this.direction),p=-Nc.dot(Lc),d=Nc.lengthSq(),g=Math.abs(1-c*c);let _,v,S,T;if(g>0)if(_=c*p-f,v=c*f-p,T=u*g,_>=0)if(v>=-T)if(v<=T){const E=1/g;_*=E,v*=E,S=_*(_+c*v+2*f)+v*(c*_+v+2*p)+d}else v=u,_=Math.max(0,-(c*v+f)),S=-_*_+v*(v+2*p)+d;else v=-u,_=Math.max(0,-(c*v+f)),S=-_*_+v*(v+2*p)+d;else v<=-T?(_=Math.max(0,-(-c*u+f)),v=_>0?-u:Math.min(Math.max(-u,-p),u),S=-_*_+v*(v+2*p)+d):v<=T?(_=0,v=Math.min(Math.max(-u,-p),u),S=v*(v+2*p)+d):(_=Math.max(0,-(c*u+f)),v=_>0?u:Math.min(Math.max(-u,-p),u),S=-_*_+v*(v+2*p)+d);else v=c>0?-u:u,_=Math.max(0,-(c*v+f)),S=-_*_+v*(v+2*p)+d;return s&&s.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(sp).addScaledVector(Lc,v),S}intersectSphere(t,n){if(t.radius<0)return null;Ja.subVectors(t.center,this.origin);const s=Ja.dot(this.direction),o=Ja.dot(Ja)-s*s,u=t.radius*t.radius;if(o>u)return null;const c=Math.sqrt(u-o),f=s-c,p=s+c;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){const s=this.distanceToPlane(t);return s===null?null:this.at(s,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let s,o,u,c,f,p;const d=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return d>=0?(s=(t.min.x-v.x)*d,o=(t.max.x-v.x)*d):(s=(t.max.x-v.x)*d,o=(t.min.x-v.x)*d),g>=0?(u=(t.min.y-v.y)*g,c=(t.max.y-v.y)*g):(u=(t.max.y-v.y)*g,c=(t.min.y-v.y)*g),s>c||u>o||((u>s||isNaN(s))&&(s=u),(c<o||isNaN(o))&&(o=c),_>=0?(f=(t.min.z-v.z)*_,p=(t.max.z-v.z)*_):(f=(t.max.z-v.z)*_,p=(t.min.z-v.z)*_),s>p||f>o)||((f>s||s!==s)&&(s=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,Ja)!==null}intersectTriangle(t,n,s,o,u){const c=this.origin,f=this.direction,p=f.x,d=f.y,g=f.z,_=t.x-c.x,v=t.y-c.y,S=t.z-c.z,T=n.x-c.x,E=n.y-c.y,x=n.z-c.z,M=s.x-c.x,R=s.y-c.y,P=s.z-c.z,D=Math.abs(p),I=Math.abs(d),U=Math.abs(g);let b,L,H,F,X,Y,rt,W,at,B,z,lt;if(D>=I&&D>=U?(H=p,Y=_,at=T,lt=M,p>=0?(b=d,L=g,F=v,X=S,rt=E,W=x,B=R,z=P):(b=g,L=d,F=S,X=v,rt=x,W=E,B=P,z=R)):I>=U?(H=d,Y=v,at=E,lt=R,d>=0?(b=g,L=p,F=S,X=_,rt=x,W=T,B=P,z=M):(b=p,L=g,F=_,X=S,rt=T,W=x,B=M,z=P)):(H=g,Y=S,at=x,lt=P,g>=0?(b=p,L=d,F=_,X=v,rt=T,W=E,B=M,z=R):(b=d,L=p,F=v,X=_,rt=E,W=T,B=R,z=M)),H===0)return null;const tt=b/H,ct=L/H,N=1/H,j=F-tt*Y,St=X-ct*Y,Q=rt-tt*at,dt=W-ct*at,yt=B-tt*lt,At=z-ct*lt,Rt=yt*dt-At*Q,Wt=j*At-St*yt,Qe=Q*St-dt*j;if(o){if(Rt<0||Wt<0||Qe<0)return null}else if((Rt<0||Wt<0||Qe<0)&&(Rt>0||Wt>0||Qe>0))return null;const jt=Rt+Wt+Qe;if(jt===0)return null;const we=N*(Rt*Y+Wt*at+Qe*lt);return(jt>0?we<0:we>0)?null:this.at(we/jt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cn extends wr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=ym,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fS=new Ge,pr=new Fm,Uc=new Fo,hS=new k,Pc=new k,Oc=new k,Ic=new k,rp=new k,Bc=new k,dS=new k,zc=new k;class Xt extends yn{constructor(t=new ai,n=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=o.length;u<c;u++){const f=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}getVertexPosition(t,n){const s=this.geometry,o=s.attributes.position,u=s.morphAttributes.position,c=s.morphTargetsRelative;n.fromBufferAttribute(o,t);const f=this.morphTargetInfluences;if(u&&f){Bc.set(0,0,0);for(let p=0,d=u.length;p<d;p++){const g=f[p],_=u[p];g!==0&&(rp.fromBufferAttribute(_,t),c?Bc.addScaledVector(rp,g):Bc.addScaledVector(rp.sub(n),g))}n.add(Bc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const s=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Uc.copy(s.boundingSphere),Uc.applyMatrix4(u),pr.copy(t.ray).recast(t.near),!(Uc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Uc,hS)===null||pr.origin.distanceToSquared(hS)>(t.far-t.near)**2))&&(fS.copy(u).invert(),pr.copy(t.ray).applyMatrix4(fS),!(s.boundingBox!==null&&pr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,n,pr)))}_computeIntersections(t,n,s){let o;const u=this.geometry,c=this.material,f=u.index,p=u.attributes.position,d=u.attributes.uv,g=u.attributes.uv1,_=u.attributes.normal,v=u.groups,S=u.drawRange;if(f!==null)if(Array.isArray(c))for(let T=0,E=v.length;T<E;T++){const x=v[T],M=c[x.materialIndex],R=Math.max(x.start,S.start),P=Math.min(f.count,Math.min(x.start+x.count,S.start+S.count));for(let D=R,I=P;D<I;D+=3){const U=f.getX(D),b=f.getX(D+1),L=f.getX(D+2);o=Fc(this,M,t,s,d,g,_,U,b,L),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=x.materialIndex,n.push(o))}}else{const T=Math.max(0,S.start),E=Math.min(f.count,S.start+S.count);for(let x=T,M=E;x<M;x+=3){const R=f.getX(x),P=f.getX(x+1),D=f.getX(x+2);o=Fc(this,c,t,s,d,g,_,R,P,D),o&&(o.faceIndex=Math.floor(x/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(c))for(let T=0,E=v.length;T<E;T++){const x=v[T],M=c[x.materialIndex],R=Math.max(x.start,S.start),P=Math.min(p.count,Math.min(x.start+x.count,S.start+S.count));for(let D=R,I=P;D<I;D+=3){const U=D,b=D+1,L=D+2;o=Fc(this,M,t,s,d,g,_,U,b,L),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=x.materialIndex,n.push(o))}}else{const T=Math.max(0,S.start),E=Math.min(p.count,S.start+S.count);for(let x=T,M=E;x<M;x+=3){const R=x,P=x+1,D=x+2;o=Fc(this,c,t,s,d,g,_,R,P,D),o&&(o.faceIndex=Math.floor(x/3),n.push(o))}}}}function UT(a,t,n,s,o,u,c,f){let p;if(t.side===ei?p=s.intersectTriangle(c,u,o,!0,f):p=s.intersectTriangle(o,u,c,t.side===Tr,f),p===null)return null;zc.copy(f),zc.applyMatrix4(a.matrixWorld);const d=n.ray.origin.distanceTo(zc);return d<n.near||d>n.far?null:{distance:d,point:zc.clone(),object:a}}function Fc(a,t,n,s,o,u,c,f,p,d){a.getVertexPosition(f,Pc),a.getVertexPosition(p,Oc),a.getVertexPosition(d,Ic);const g=UT(a,t,n,s,Pc,Oc,Ic,dS);if(g){const _=new k;ia.getBarycoord(dS,Pc,Oc,Ic,_),o&&(g.uv=ia.getInterpolatedAttribute(o,f,p,d,_,new Ft)),u&&(g.uv1=ia.getInterpolatedAttribute(u,f,p,d,_,new Ft)),c&&(g.normal=ia.getInterpolatedAttribute(c,f,p,d,_,new k),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:p,c:d,normal:new k,materialIndex:0};ia.getNormal(Pc,Oc,Ic,v.normal),g.face=v,g.barycoord=_}return g}class z1 extends ni{constructor(t=null,n=1,s=1,o,u,c,f,p,d=Yn,g=Yn,_,v){super(null,c,f,p,d,g,o,u,_,v),this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pS extends rs{constructor(t,n,s,o=1){super(t,n,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vo=new Ge,mS=new Ge,Hc=[],gS=new Ar,PT=new Ge,Bl=new Xt,zl=new Fo;class OT extends Xt{constructor(t,n,s){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new pS(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,PT)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,vo),gS.copy(t.boundingBox).applyMatrix4(vo),this.boundingBox.union(gS)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,vo),zl.copy(t.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(zl)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const s=n.morphTargetInfluences,o=this.morphTexture.source.data.data,u=s.length+1,c=t*u+1;for(let f=0;f<s.length;f++)s[f]=o[c+f]}raycast(t,n){const s=this.matrixWorld,o=this.count;if(Bl.geometry=this.geometry,Bl.material=this.material,Bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(s),t.ray.intersectsSphere(zl)!==!1))for(let u=0;u<o;u++){this.getMatrixAt(u,vo),mS.multiplyMatrices(s,vo),Bl.matrixWorld=mS,Bl.raycast(t,Hc);for(let c=0,f=Hc.length;c<f;c++){const p=Hc[c];p.instanceId=u,p.object=this,n.push(p)}Hc.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new pS(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){const s=n.morphTargetInfluences,o=s.length+1;this.morphTexture===null&&(this.morphTexture=new z1(new Float32Array(o*this.count),o,this.count,Nm,aa));const u=this.morphTexture.source.data.data;let c=0;for(let d=0;d<s.length;d++)c+=s[d];const f=this.geometry.morphTargetsRelative?1:1-c,p=o*t;return u[p]=f,u.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const mr=new Fo,IT=new Ft(.5,.5),Gc=new k;class ru{constructor(t=new Hs,n=new Hs,s=new Hs,o=new Hs,u=new Hs,c=new Hs){this.planes=[t,n,s,o,u,c]}set(t,n,s,o,u,c){const f=this.planes;return f[0].copy(t),f[1].copy(n),f[2].copy(s),f[3].copy(o),f[4].copy(u),f[5].copy(c),this}copy(t){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=sa,s=!1){const o=this.planes,u=t.elements,c=u[0],f=u[1],p=u[2],d=u[3],g=u[4],_=u[5],v=u[6],S=u[7],T=u[8],E=u[9],x=u[10],M=u[11],R=u[12],P=u[13],D=u[14],I=u[15];if(o[0].setComponents(d-c,S-g,M-T,I-R).normalize(),o[1].setComponents(d+c,S+g,M+T,I+R).normalize(),o[2].setComponents(d+f,S+_,M+E,I+P).normalize(),o[3].setComponents(d-f,S-_,M-E,I-P).normalize(),s)o[4].setComponents(p,v,x,D).normalize(),o[5].setComponents(d-p,S-v,M-x,I-D).normalize();else if(o[4].setComponents(d-p,S-v,M-x,I-D).normalize(),n===sa)o[5].setComponents(d+p,S+v,M+x,I+D).normalize();else if(n===su)o[5].setComponents(p,v,x,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);const n=IT.distanceTo(t.center);return mr.radius=.7071067811865476+n,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const n=this.planes,s=t.center,o=-t.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let s=0;s<6;s++){const o=n[s];if(Gc.x=o.normal.x>0?t.max.x:t.min.x,Gc.y=o.normal.y>0?t.max.y:t.min.y,Gc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vS=new Ge;class Hm{constructor(){this.coordinateSystem=sa,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,s=this._frustums;for(let o=0;o<n.length;o++){const u=n[o];vS.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[o]===void 0&&(s[o]=new ru),s[o].setFromProjectionMatrix(vS,u.coordinateSystem,u.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,s=t._frustums;for(let o=0;o<t._count;o++)n[o]===void 0&&(n[o]=new ru),n[o].copy(s[o]);return this._count=t._count,this}clone(){return new Hm().copy(this)}}class F1 extends wr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gf=new k,vf=new k,_S=new Ge,Fl=new Fm,Vc=new Fo,op=new k,SS=new k;class BT extends yn{constructor(t=new ai,n=new F1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,s=[0];for(let o=1,u=n.count;o<u;o++)gf.fromBufferAttribute(n,o-1),vf.fromBufferAttribute(n,o),s[o]=s[o-1],s[o]+=gf.distanceTo(vf);t.setAttribute("lineDistance",new Oe(s,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const s=this.geometry,o=this.matrixWorld,u=t.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Vc.copy(s.boundingSphere),Vc.applyMatrix4(o),Vc.radius+=u,t.ray.intersectsSphere(Vc)===!1)return;_S.copy(o).invert(),Fl.copy(t.ray).applyMatrix4(_S);const f=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,d=this.isLineSegments?2:1,g=s.index,v=s.attributes.position;if(g!==null){const S=Math.max(0,c.start),T=Math.min(g.count,c.start+c.count);for(let E=S,x=T-1;E<x;E+=d){const M=g.getX(E),R=g.getX(E+1),P=kc(this,t,Fl,p,M,R,E);P&&n.push(P)}if(this.isLineLoop){const E=g.getX(T-1),x=g.getX(S),M=kc(this,t,Fl,p,E,x,T-1);M&&n.push(M)}}else{const S=Math.max(0,c.start),T=Math.min(v.count,c.start+c.count);for(let E=S,x=T-1;E<x;E+=d){const M=kc(this,t,Fl,p,E,E+1,E);M&&n.push(M)}if(this.isLineLoop){const E=kc(this,t,Fl,p,T-1,S,T-1);E&&n.push(E)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=o.length;u<c;u++){const f=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}}function kc(a,t,n,s,o,u,c){const f=a.geometry.attributes.position;if(gf.fromBufferAttribute(f,o),vf.fromBufferAttribute(f,u),n.distanceSqToSegment(gf,vf,op,SS)>s)return;op.applyMatrix4(a.matrixWorld);const d=t.ray.origin.distanceTo(op);if(!(d<t.near||d>t.far))return{distance:d,point:SS.clone().applyMatrix4(a.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:a}}const MS=new k,xS=new k;class zT extends BT{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,s=[];for(let o=0,u=n.count;o<u;o+=2)MS.fromBufferAttribute(n,o),xS.fromBufferAttribute(n,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+MS.distanceTo(xS);t.setAttribute("lineDistance",new Oe(s,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H1 extends ni{constructor(t=[],n=Co,s,o,u,c,f,p,d,g){super(t,n,s,o,u,c,f,p,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class FT extends ni{constructor(t,n,s,o,u,c,f,p,d){super(t,n,s,o,u,c,f,p,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lo extends ni{constructor(t,n,s=Ta,o,u,c,f=Yn,p=Yn,d,g=Ys,_=1){if(g!==Ys&&g!==Xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:_};super(v,o,u,c,f,p,g,s,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class G1 extends Lo{constructor(t,n=Ta,s=Co,o,u,c=Yn,f=Yn,p,d=Ys){const g={width:t,height:t,depth:1},_=[g,g,g,g,g,g];super(t,t,n,s,o,u,c,f,p,d),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class V1 extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class la extends ai{constructor(t=1,n=1,s=1,o=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:u,depthSegments:c};const f=this;o=Math.floor(o),u=Math.floor(u),c=Math.floor(c);const p=[],d=[],g=[],_=[];let v=0,S=0;T("z","y","x",-1,-1,s,n,t,c,u,0),T("z","y","x",1,-1,s,n,-t,c,u,1),T("x","z","y",1,1,t,s,n,o,c,2),T("x","z","y",1,-1,t,s,-n,o,c,3),T("x","y","z",1,-1,t,n,s,o,u,4),T("x","y","z",-1,-1,t,n,-s,o,u,5),this.setIndex(p),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(_,2));function T(E,x,M,R,P,D,I,U,b,L,H){const F=D/b,X=I/L,Y=D/2,rt=I/2,W=U/2,at=b+1,B=L+1;let z=0,lt=0;const tt=new k;for(let ct=0;ct<B;ct++){const N=ct*X-rt;for(let j=0;j<at;j++){const St=j*F-Y;tt[E]=St*R,tt[x]=N*P,tt[M]=W,d.push(tt.x,tt.y,tt.z),tt[E]=0,tt[x]=0,tt[M]=U>0?1:-1,g.push(tt.x,tt.y,tt.z),_.push(j/b),_.push(1-ct/L),z+=1}}for(let ct=0;ct<L;ct++)for(let N=0;N<b;N++){const j=v+N+at*ct,St=v+N+at*(ct+1),Q=v+(N+1)+at*(ct+1),dt=v+(N+1)+at*ct;p.push(j,St,dt),p.push(St,Q,dt),lt+=6}f.addGroup(S,lt,H),S+=lt,v+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gm extends ai{constructor(t=1,n=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:s,thetaLength:o},n=Math.max(3,n);const u=[],c=[],f=[],p=[],d=new k,g=new Ft;c.push(0,0,0),f.push(0,0,1),p.push(.5,.5);for(let _=0,v=3;_<=n;_++,v+=3){const S=s+_/n*o;d.x=t*Math.cos(S),d.y=t*Math.sin(S),c.push(d.x,d.y,d.z),f.push(0,0,1),g.x=(c[v]/t+1)/2,g.y=(c[v+1]/t+1)/2,p.push(g.x,g.y)}for(let _=1;_<=n;_++)u.push(_,_+1,0);this.setIndex(u),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gm(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class cu extends ai{constructor(t=1,n=1,s=1,o=32,u=1,c=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:o,heightSegments:u,openEnded:c,thetaStart:f,thetaLength:p};const d=this;o=Math.floor(o),u=Math.floor(u);const g=[],_=[],v=[],S=[];let T=0;const E=[],x=s/2;let M=0;R(),c===!1&&(t>0&&P(!0),n>0&&P(!1)),this.setIndex(g),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(S,2));function R(){const D=new k,I=new k;let U=0;const b=(n-t)/s;for(let L=0;L<=u;L++){const H=[],F=L/u,X=F*(n-t)+t;for(let Y=0;Y<=o;Y++){const rt=Y/o,W=rt*p+f,at=Math.sin(W),B=Math.cos(W);I.x=X*at,I.y=-F*s+x,I.z=X*B,_.push(I.x,I.y,I.z),D.set(at,b,B).normalize(),v.push(D.x,D.y,D.z),S.push(rt,1-F),H.push(T++)}E.push(H)}for(let L=0;L<o;L++)for(let H=0;H<u;H++){const F=E[H][L],X=E[H+1][L],Y=E[H+1][L+1],rt=E[H][L+1];(t>0||H!==0)&&(g.push(F,X,rt),U+=3),(n>0||H!==u-1)&&(g.push(X,Y,rt),U+=3)}d.addGroup(M,U,0),M+=U}function P(D){const I=T,U=new Ft,b=new k;let L=0;const H=D===!0?t:n,F=D===!0?1:-1;for(let Y=1;Y<=o;Y++)_.push(0,x*F,0),v.push(0,F,0),S.push(.5,.5),T++;const X=T;for(let Y=0;Y<=o;Y++){const W=Y/o*p+f,at=Math.cos(W),B=Math.sin(W);b.x=H*B,b.y=x*F,b.z=H*at,_.push(b.x,b.y,b.z),v.push(0,F,0),U.x=at*.5+.5,U.y=B*.5*F+.5,S.push(U.x,U.y),T++}for(let Y=0;Y<o;Y++){const rt=I+Y,W=X+Y;D===!0?g.push(W,W+1,rt):g.push(W+1,W,rt),L+=3}d.addGroup(M,L,D===!0?1:2),M+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vm extends cu{constructor(t=1,n=1,s=32,o=1,u=!1,c=0,f=Math.PI*2){super(0,t,n,s,o,u,c,f),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:o,openEnded:u,thetaStart:c,thetaLength:f}}static fromJSON(t){return new Vm(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,n){const s=this.getUtoTmapping(t);return this.getPoint(s,n)}getPoints(t=5){const n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));return n}getSpacedPoints(t=5){const n=[];for(let s=0;s<=t;s++)n.push(this.getPointAt(s/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let s,o=this.getPoint(0),u=0;n.push(0);for(let c=1;c<=t;c++)s=this.getPoint(c/t),u+=s.distanceTo(o),n.push(u),o=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const s=this.getLengths();let o=0;const u=s.length;let c;n?c=n:c=t*s[u-1];let f=0,p=u-1,d;for(;f<=p;)if(o=Math.floor(f+(p-f)/2),d=s[o]-c,d<0)f=o+1;else if(d>0)p=o-1;else{p=o;break}if(o=p,s[o]===c)return o/(u-1);const g=s[o],v=s[o+1]-g,S=(c-g)/v;return(o+S)/(u-1)}getTangent(t,n){let o=t-1e-4,u=t+1e-4;o<0&&(o=0),u>1&&(u=1);const c=this.getPoint(o),f=this.getPoint(u),p=n||(c.isVector2?new Ft:new k);return p.copy(f).sub(c).normalize(),p}getTangentAt(t,n){const s=this.getUtoTmapping(t);return this.getTangent(s,n)}computeFrenetFrames(t,n=!1){const s=new k,o=[],u=[],c=[],f=new k,p=new Ge;for(let S=0;S<=t;S++){const T=S/t;o[S]=this.getTangentAt(T,new k)}u[0]=new k,c[0]=new k;let d=Number.MAX_VALUE;const g=Math.abs(o[0].x),_=Math.abs(o[0].y),v=Math.abs(o[0].z);g<=d&&(d=g,s.set(1,0,0)),_<=d&&(d=_,s.set(0,1,0)),v<=d&&s.set(0,0,1),f.crossVectors(o[0],s).normalize(),u[0].crossVectors(o[0],f),c[0].crossVectors(o[0],u[0]);for(let S=1;S<=t;S++){if(u[S]=u[S-1].clone(),c[S]=c[S-1].clone(),f.crossVectors(o[S-1],o[S]),f.length()>Number.EPSILON){f.normalize();const T=Math.acos(Me(o[S-1].dot(o[S]),-1,1));u[S].applyMatrix4(p.makeRotationAxis(f,T))}c[S].crossVectors(o[S],u[S])}if(n===!0){let S=Math.acos(Me(u[0].dot(u[t]),-1,1));S/=t,o[0].dot(f.crossVectors(u[0],u[t]))>0&&(S=-S);for(let T=1;T<=t;T++)u[T].applyMatrix4(p.makeRotationAxis(o[T],S*T)),c[T].crossVectors(o[T],u[T])}return{tangents:o,normals:u,binormals:c}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class k1 extends cs{constructor(t=0,n=0,s=1,o=1,u=0,c=Math.PI*2,f=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=s,this.yRadius=o,this.aStartAngle=u,this.aEndAngle=c,this.aClockwise=f,this.aRotation=p}getPoint(t,n=new Ft){const s=n,o=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const c=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=o;for(;u>o;)u-=o;u<Number.EPSILON&&(c?u=0:u=o),this.aClockwise===!0&&!c&&(u===o?u=-o:u=u-o);const f=this.aStartAngle+t*u;let p=this.aX+this.xRadius*Math.cos(f),d=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const g=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=p-this.aX,S=d-this.aY;p=v*g-S*_+this.aX,d=v*_+S*g+this.aY}return s.set(p,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class HT extends k1{constructor(t,n,s,o,u,c){super(t,n,s,s,o,u,c),this.isArcCurve=!0,this.type="ArcCurve"}}function km(){let a=0,t=0,n=0,s=0;function o(u,c,f,p){a=u,t=f,n=-3*u+3*c-2*f-p,s=2*u-2*c+f+p}return{initCatmullRom:function(u,c,f,p,d){o(c,f,d*(f-u),d*(p-c))},initNonuniformCatmullRom:function(u,c,f,p,d,g,_){let v=(c-u)/d-(f-u)/(d+g)+(f-c)/g,S=(f-c)/g-(p-c)/(g+_)+(p-f)/_;v*=g,S*=g,o(c,f,v,S)},calc:function(u){const c=u*u,f=c*u;return a+t*u+n*c+s*f}}}const yS=new k,TS=new k,lp=new km,up=new km,cp=new km;class yf extends cs{constructor(t=[],n=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=s,this.tension=o}getPoint(t,n=new k){const s=n,o=this.points,u=o.length,c=(u-(this.closed?0:1))*t;let f=Math.floor(c),p=c-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/u)+1)*u:p===0&&f===u-1&&(f=u-2,p=1);let d,g;this.closed||f>0?d=o[(f-1)%u]:(TS.subVectors(o[0],o[1]).add(o[0]),d=TS);const _=o[f%u],v=o[(f+1)%u];if(this.closed||f+2<u?g=o[(f+2)%u]:(yS.subVectors(o[u-1],o[u-2]).add(o[u-1]),g=yS),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let T=Math.pow(d.distanceToSquared(_),S),E=Math.pow(_.distanceToSquared(v),S),x=Math.pow(v.distanceToSquared(g),S);E<1e-4&&(E=1),T<1e-4&&(T=E),x<1e-4&&(x=E),lp.initNonuniformCatmullRom(d.x,_.x,v.x,g.x,T,E,x),up.initNonuniformCatmullRom(d.y,_.y,v.y,g.y,T,E,x),cp.initNonuniformCatmullRom(d.z,_.z,v.z,g.z,T,E,x)}else this.curveType==="catmullrom"&&(lp.initCatmullRom(d.x,_.x,v.x,g.x,this.tension),up.initCatmullRom(d.y,_.y,v.y,g.y,this.tension),cp.initCatmullRom(d.z,_.z,v.z,g.z,this.tension));return s.set(lp.calc(p),up.calc(p),cp.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){const o=t.points[n];this.points.push(new k().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bS(a,t,n,s,o){const u=(s-t)*.5,c=(o-n)*.5,f=a*a,p=a*f;return(2*n-2*s+u+c)*p+(-3*n+3*s-2*u-c)*f+u*a+n}function GT(a,t){const n=1-a;return n*n*t}function VT(a,t){return 2*(1-a)*a*t}function kT(a,t){return a*a*t}function Zl(a,t,n,s){return GT(a,t)+VT(a,n)+kT(a,s)}function XT(a,t){const n=1-a;return n*n*n*t}function WT(a,t){const n=1-a;return 3*n*n*a*t}function qT(a,t){return 3*(1-a)*a*a*t}function YT(a,t){return a*a*a*t}function Kl(a,t,n,s,o){return XT(a,t)+WT(a,n)+qT(a,s)+YT(a,o)}class ZT extends cs{constructor(t=new Ft,n=new Ft,s=new Ft,o=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new Ft){const s=n,o=this.v0,u=this.v1,c=this.v2,f=this.v3;return s.set(Kl(t,o.x,u.x,c.x,f.x),Kl(t,o.y,u.y,c.y,f.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class KT extends cs{constructor(t=new k,n=new k,s=new k,o=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new k){const s=n,o=this.v0,u=this.v1,c=this.v2,f=this.v3;return s.set(Kl(t,o.x,u.x,c.x,f.x),Kl(t,o.y,u.y,c.y,f.y),Kl(t,o.z,u.z,c.z,f.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class QT extends cs{constructor(t=new Ft,n=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Ft){const s=n;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Ft){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class JT extends cs{constructor(t=new k,n=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new k){const s=n;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new k){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jT extends cs{constructor(t=new Ft,n=new Ft,s=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new Ft){const s=n,o=this.v0,u=this.v1,c=this.v2;return s.set(Zl(t,o.x,u.x,c.x),Zl(t,o.y,u.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X1 extends cs{constructor(t=new k,n=new k,s=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new k){const s=n,o=this.v0,u=this.v1,c=this.v2;return s.set(Zl(t,o.x,u.x,c.x),Zl(t,o.y,u.y,c.y),Zl(t,o.z,u.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $T extends cs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Ft){const s=n,o=this.points,u=(o.length-1)*t,c=Math.floor(u),f=u-c,p=o[c===0?c:c-1],d=o[c],g=o[c>o.length-2?o.length-1:c+1],_=o[c>o.length-3?o.length-1:c+2];return s.set(bS(f,p.x,d.x,g.x,_.x),bS(f,p.y,d.y,g.y,_.y)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){const o=t.points[n];this.points.push(new Ft().fromArray(o))}return this}}var tb=Object.freeze({__proto__:null,ArcCurve:HT,CatmullRomCurve3:yf,CubicBezierCurve:ZT,CubicBezierCurve3:KT,EllipseCurve:k1,LineCurve:QT,LineCurve3:JT,QuadraticBezierCurve:jT,QuadraticBezierCurve3:X1,SplineCurve:$T});class ln extends ai{constructor(t=1,n=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};const u=t/2,c=n/2,f=Math.floor(s),p=Math.floor(o),d=f+1,g=p+1,_=t/f,v=n/p,S=[],T=[],E=[],x=[];for(let M=0;M<g;M++){const R=M*v-c;for(let P=0;P<d;P++){const D=P*_-u;T.push(D,-R,0),E.push(0,0,1),x.push(P/f),x.push(1-M/p)}}for(let M=0;M<p;M++)for(let R=0;R<f;R++){const P=R+d*M,D=R+d*(M+1),I=R+1+d*(M+1),U=R+1+d*M;S.push(P,D,U),S.push(D,I,U)}this.setIndex(S),this.setAttribute("position",new Oe(T,3)),this.setAttribute("normal",new Oe(E,3)),this.setAttribute("uv",new Oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xm extends ai{constructor(t=.5,n=1,s=32,o=1,u=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:s,phiSegments:o,thetaStart:u,thetaLength:c},s=Math.max(3,s),o=Math.max(1,o);const f=[],p=[],d=[],g=[];let _=t;const v=(n-t)/o,S=new k,T=new Ft;for(let E=0;E<=o;E++){for(let x=0;x<=s;x++){const M=u+x/s*c;S.x=_*Math.cos(M),S.y=_*Math.sin(M),p.push(S.x,S.y,S.z),d.push(0,0,1),T.x=(S.x/n+1)/2,T.y=(S.y/n+1)/2,g.push(T.x,T.y)}_+=v}for(let E=0;E<o;E++){const x=E*(s+1);for(let M=0;M<s;M++){const R=M+x,P=R,D=R+s+1,I=R+s+2,U=R+1;f.push(P,D,U),f.push(D,I,U)}}this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qi extends ai{constructor(t=1,n=32,s=16,o=0,u=Math.PI*2,c=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:o,phiLength:u,thetaStart:c,thetaLength:f},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));const p=Math.min(c+f,Math.PI);let d=0;const g=[],_=new k,v=new k,S=[],T=[],E=[],x=[];for(let M=0;M<=s;M++){const R=[],P=M/s,D=c+P*f,I=t*Math.cos(D),U=Math.sqrt(t*t-I*I);let b=0;M===0&&c===0?b=.5/n:M===s&&p===Math.PI&&(b=-.5/n);for(let L=0;L<=n;L++){const H=L/n,F=o+H*u;_.x=-U*Math.cos(F),_.y=I,_.z=U*Math.sin(F),T.push(_.x,_.y,_.z),v.copy(_).normalize(),E.push(v.x,v.y,v.z),x.push(H+b,1-P),R.push(d++)}g.push(R)}for(let M=0;M<s;M++)for(let R=0;R<n;R++){const P=g[M][R+1],D=g[M][R],I=g[M+1][R],U=g[M+1][R+1];(M!==0||c>0)&&S.push(P,D,U),(M!==s-1||p<Math.PI)&&S.push(D,I,U)}this.setIndex(S),this.setAttribute("position",new Oe(T,3)),this.setAttribute("normal",new Oe(E,3)),this.setAttribute("uv",new Oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ra extends ai{constructor(t=1,n=.4,s=12,o=48,u=Math.PI*2,c=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:o,arc:u,thetaStart:c,thetaLength:f},s=Math.floor(s),o=Math.floor(o);const p=[],d=[],g=[],_=[],v=new k,S=new k,T=new k;for(let E=0;E<=s;E++){const x=c+E/s*f;for(let M=0;M<=o;M++){const R=M/o*u;S.x=(t+n*Math.cos(x))*Math.cos(R),S.y=(t+n*Math.cos(x))*Math.sin(R),S.z=n*Math.sin(x),d.push(S.x,S.y,S.z),v.x=t*Math.cos(R),v.y=t*Math.sin(R),T.subVectors(S,v).normalize(),g.push(T.x,T.y,T.z),_.push(M/o),_.push(E/s)}}for(let E=1;E<=s;E++)for(let x=1;x<=o;x++){const M=(o+1)*E+x-1,R=(o+1)*(E-1)+x-1,P=(o+1)*(E-1)+x,D=(o+1)*E+x;p.push(M,R,D),p.push(R,P,D)}this.setIndex(p),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Wm extends ai{constructor(t=new X1(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),n=64,s=1,o=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:s,radialSegments:o,closed:u};const c=t.computeFrenetFrames(n,u);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const f=new k,p=new k,d=new Ft;let g=new k;const _=[],v=[],S=[],T=[];E(),this.setIndex(T),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(S,2));function E(){for(let P=0;P<n;P++)x(P);x(u===!1?n:0),R(),M()}function x(P){g=t.getPointAt(P/n,g);const D=c.normals[P],I=c.binormals[P];for(let U=0;U<=o;U++){const b=U/o*Math.PI*2,L=Math.sin(b),H=-Math.cos(b);p.x=H*D.x+L*I.x,p.y=H*D.y+L*I.y,p.z=H*D.z+L*I.z,p.normalize(),v.push(p.x,p.y,p.z),f.x=g.x+s*p.x,f.y=g.y+s*p.y,f.z=g.z+s*p.z,_.push(f.x,f.y,f.z)}}function M(){for(let P=1;P<=n;P++)for(let D=1;D<=o;D++){const I=(o+1)*(P-1)+(D-1),U=(o+1)*P+(D-1),b=(o+1)*P+D,L=(o+1)*(P-1)+D;T.push(I,U,L),T.push(U,b,L)}}function R(){for(let P=0;P<=n;P++)for(let D=0;D<=o;D++)d.x=P/n,d.y=D/o,S.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wm(new tb[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function No(a){const t={};for(const n in a){t[n]={};for(const s in a[n]){const o=a[n][s];if(ES(o))o.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][s]=null):t[n][s]=o.clone();else if(Array.isArray(o))if(ES(o[0])){const u=[];for(let c=0,f=o.length;c<f;c++)u[c]=o[c].clone();t[n][s]=u}else t[n][s]=o.slice();else t[n][s]=o}}return t}function ri(a){const t={};for(let n=0;n<a.length;n++){const s=No(a[n]);for(const o in s)t[o]=s[o]}return t}function ES(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function eb(a){const t=[];for(let n=0;n<a.length;n++)t.push(a[n].clone());return t}function W1(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const Uo={clone:No,merge:ri};var nb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ib=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends wr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nb,this.fragmentShader=ib,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=No(t.uniforms),this.uniformsGroups=eb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?n.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?n.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[o]={type:"m4",value:c.toArray()}:n.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const s in t.uniforms){const o=t.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=n[o.value]||null;break;case"c":this.uniforms[s].value=new te().setHex(o.value);break;case"v2":this.uniforms[s].value=new Ft().fromArray(o.value);break;case"v3":this.uniforms[s].value=new k().fromArray(o.value);break;case"v4":this.uniforms[s].value=new on().fromArray(o.value);break;case"m3":this.uniforms[s].value=new le().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Ge().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class q1 extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Po extends wr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ab extends wr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=ym,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Y1 extends wr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sb extends wr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Tf extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class rb extends Tf{constructor(t,n,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const fp=new Ge,AS=new k,wS=new k;class qm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ru,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera;AS.setFromMatrixPosition(t.matrixWorld),n.position.copy(AS),wS.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(wS),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,s,o){fp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(fp,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,c=o?o.z/u.x:1,f=o?o.w/u.y:1,p=o?o.x/u.x:0,d=o?o.y/u.y:0;t.coordinateSystem===su||t.reversedDepth?n.set(.5*c,0,0,.5*c+p,0,.5*f,0,.5*f+d,0,0,1,0,0,0,0,1):n.set(.5*c,0,0,.5*c+p,0,.5*f,0,.5*f+d,0,0,.5,.5,0,0,0,1),n.multiply(fp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xc=new k,Wc=new zo,ma=new k;class Z1 extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xc,Wc,ma),ma.x===1&&ma.y===1&&ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Wc,ma.set(1,1,1)).invert()}updateWorldMatrix(t,n,s=!1){super.updateWorldMatrix(t,n,s),this.matrixWorld.decompose(Xc,Wc,ma),ma.x===1&&ma.y===1&&ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Wc,ma.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zs=new k,RS=new Ft,CS=new Ft;class li extends Z1{constructor(t=50,n=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=mf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mf*2*Math.atan(Math.tan(Fd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,n){return this.getViewBounds(t,RS,CS),n.subVectors(CS,RS)}setViewOffset(t,n,s,o,u,c){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Fd*.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,u=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,d=c.fullHeight;u+=c.offsetX*o/p,n-=c.offsetY*s/d,o*=c.width/p,s*=c.height/d}const f=this.filmOffset;f!==0&&(u+=t*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,n,n-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class ob extends qm{constructor(){super(new li(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const n=this.camera,s=mf*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,u=t.distance||n.far;(s!==n.fov||o!==n.aspect||u!==n.far)&&(n.fov=s,n.aspect=o,n.far=u,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class lb extends Tf{constructor(t,n,s=0,o=Math.PI/3,u=0,c=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=s,this.angle=o,this.penumbra=u,this.decay=c,this.map=null,this.shadow=new ob}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}}class ub extends qm{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class K1 extends Tf{constructor(t,n,s=0,o=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new ub}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Ym extends Z1{constructor(t=-1,n=1,s=1,o=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=s-t,c=s+t,f=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=d*this.view.offsetX,c=u+d*this.view.width,f-=g*this.view.offsetY,p=f-g*this.view.height}this.projectionMatrix.makeOrthographic(u,c,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class cb extends qm{constructor(){super(new Ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fb extends Tf{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new cb}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const _o=-90,So=1;class fm extends yn{constructor(t,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(_o,So,t,n);o.layers=this.layers,this.add(o);const u=new li(_o,So,t,n);u.layers=this.layers,this.add(u);const c=new li(_o,So,t,n);c.layers=this.layers,this.add(c);const f=new li(_o,So,t,n);f.layers=this.layers,this.add(f);const p=new li(_o,So,t,n);p.layers=this.layers,this.add(p);const d=new li(_o,So,t,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[s,o,u,c,f,p]=n;for(const d of n)this.remove(d);if(t===sa)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===su)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of n)this.add(d),d.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,c,f,p,d,g]=this.children,_=t.getRenderTarget(),v=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const E=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(s,0,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(s,1,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(s,2,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(s,3,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),t.setRenderTarget(s,4,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),s.texture.mipmapsAutoUpdate=E,t.setRenderTarget(s,5,o),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,g),t.setRenderTarget(_,v,S),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class hb extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class db{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=pb.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function pb(){this._document.hidden===!1&&this.reset()}const DS=new Ge;class mb{constructor(t,n,s=0,o=1/0){this.ray=new Fm(t,n),this.near=s,this.far=o,this.camera=null,this.layers=new zm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Ue("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return DS.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(DS),this}intersectObject(t,n=!0,s=[]){return hm(t,this,s,n),s.sort(LS),s}intersectObjects(t,n=!0,s=[]){for(let o=0,u=t.length;o<u;o++)hm(t[o],this,s,n);return s.sort(LS),s}}function LS(a,t){return a.distance-t.distance}function hm(a,t,n,s){let o=!0;if(a.layers.test(t.layers)&&a.raycast(t,n)===!1&&(o=!1),o===!0&&s===!0){const u=a.children;for(let c=0,f=u.length;c<f;c++)hm(u[c],t,n,!0)}}function NS(a,t,n,s){const o=gb(s);switch(n){case w1:return a*t;case Nm:return a*t/o.components*o.byteLength;case Um:return a*t/o.components*o.byteLength;case br:return a*t*2/o.components*o.byteLength;case Pm:return a*t*2/o.components*o.byteLength;case R1:return a*t*3/o.components*o.byteLength;case ya:return a*t*4/o.components*o.byteLength;case Om:return a*t*4/o.components*o.byteLength;case tf:case ef:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case nf:case af:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ip:case zp:return Math.max(a,16)*Math.max(t,8)/4;case Op:case Bp:return Math.max(a,8)*Math.max(t,8)/2;case Fp:case Hp:case Vp:case kp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Gp:case cf:case Xp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Wp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case qp:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Yp:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Zp:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Kp:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Qp:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Jp:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case jp:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case $p:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case tm:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case em:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case nm:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case im:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case am:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case sm:case rm:case om:return Math.ceil(a/4)*Math.ceil(t/4)*16;case lm:case um:return Math.ceil(a/4)*Math.ceil(t/4)*8;case ff:case cm:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gb(a){switch(a){case Li:case T1:return{byteLength:1,components:1};case iu:case b1:case Mn:return{byteLength:2,components:1};case Dm:case Lm:return{byteLength:2,components:4};case Ta:case Cm:case aa:return{byteLength:4,components:1};case E1:case A1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xm}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xm);function Q1(){let a=null,t=!1,n=null,s=null;function o(u,c){s=a.requestAnimationFrame(o),n(u,c)}return{start:function(){t!==!0&&n!==null&&a!==null&&(s=a.requestAnimationFrame(o),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){n=u},setContext:function(u){a=u}}}function vb(a){const t=new WeakMap;function n(f,p){const d=f.array,g=f.usage,_=d.byteLength,v=a.createBuffer();a.bindBuffer(p,v),a.bufferData(p,d,g),f.onUploadCallback();let S;if(d instanceof Float32Array)S=a.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)S=a.HALF_FLOAT;else if(d instanceof Uint16Array)f.isFloat16BufferAttribute?S=a.HALF_FLOAT:S=a.UNSIGNED_SHORT;else if(d instanceof Int16Array)S=a.SHORT;else if(d instanceof Uint32Array)S=a.UNSIGNED_INT;else if(d instanceof Int32Array)S=a.INT;else if(d instanceof Int8Array)S=a.BYTE;else if(d instanceof Uint8Array)S=a.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)S=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:S,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:_}}function s(f,p,d){const g=p.array,_=p.updateRanges;if(a.bindBuffer(d,f),_.length===0)a.bufferSubData(d,0,g);else{_.sort((S,T)=>S.start-T.start);let v=0;for(let S=1;S<_.length;S++){const T=_[v],E=_[S];E.start<=T.start+T.count+1?T.count=Math.max(T.count,E.start+E.count-T.start):(++v,_[v]=E)}_.length=v+1;for(let S=0,T=_.length;S<T;S++){const E=_[S];a.bufferSubData(d,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),t.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=t.get(f);p&&(a.deleteBuffer(p.buffer),t.delete(f))}function c(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=t.get(f);(!g||g.version<f.version)&&t.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const d=t.get(f);if(d===void 0)t.set(f,n(f,p));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,f,p),d.version=f.version}}return{get:o,remove:u,update:c}}var _b=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sb=`#ifdef USE_ALPHAHASH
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
#endif`,Mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bb=`#ifdef USE_AOMAP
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
#endif`,Eb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ab=`#ifdef USE_BATCHING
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
#endif`,wb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lb=`#ifdef USE_IRIDESCENCE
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
#endif`,Nb=`#ifdef USE_BUMPMAP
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
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Vb=`vec3 transformedNormal = objectNormal;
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
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,Qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aE=`#ifdef USE_GRADIENTMAP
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
}`,sE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,uE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,mE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,gE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_E=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,ME=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wE=`#if defined( USE_POINTS_UV )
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
#endif`,RE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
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
#endif`,PE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,HE=`#ifdef USE_NORMALMAP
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
#endif`,GE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$E=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,e2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,n2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,i2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a2=`#ifdef USE_SKINNING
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
#endif`,s2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,o2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h2=`#ifdef USE_TRANSMISSION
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
#endif`,d2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,g2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_2=`uniform sampler2D t2D;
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
}`,S2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`#include <common>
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
}`,b2=`#if DEPTH_PACKING == 3200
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
}`,E2=`#define DISTANCE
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
}`,A2=`#define DISTANCE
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
void main() {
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`uniform float scale;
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
}`,D2=`uniform vec3 diffuse;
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
}`,L2=`#include <common>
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
}`,N2=`uniform vec3 diffuse;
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
}`,U2=`#define LAMBERT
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
}`,P2=`#define LAMBERT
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
}`,O2=`#define MATCAP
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
}`,I2=`#define MATCAP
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
}`,B2=`#define NORMAL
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
}`,z2=`#define NORMAL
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
}`,F2=`#define PHONG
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
}`,H2=`#define PHONG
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
}`,G2=`#define STANDARD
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
}`,V2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,k2=`#define TOON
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
}`,X2=`#define TOON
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
}`,W2=`uniform float size;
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#include <common>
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
}`,Z2=`uniform vec3 color;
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
}`,K2=`uniform float rotation;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:_b,alphahash_pars_fragment:Sb,alphamap_fragment:Mb,alphamap_pars_fragment:xb,alphatest_fragment:yb,alphatest_pars_fragment:Tb,aomap_fragment:bb,aomap_pars_fragment:Eb,batching_pars_vertex:Ab,batching_vertex:wb,begin_vertex:Rb,beginnormal_vertex:Cb,bsdfs:Db,iridescence_fragment:Lb,bumpmap_pars_fragment:Nb,clipping_planes_fragment:Ub,clipping_planes_pars_fragment:Pb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:Ib,color_fragment:Bb,color_pars_fragment:zb,color_pars_vertex:Fb,color_vertex:Hb,common:Gb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:kb,displacementmap_vertex:Xb,emissivemap_fragment:Wb,emissivemap_pars_fragment:qb,colorspace_fragment:Yb,colorspace_pars_fragment:Zb,envmap_fragment:Kb,envmap_common_pars_fragment:Qb,envmap_pars_fragment:Jb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:uE,envmap_vertex:$b,fog_vertex:tE,fog_pars_vertex:eE,fog_fragment:nE,fog_pars_fragment:iE,gradientmap_pars_fragment:aE,lightmap_pars_fragment:sE,lights_lambert_fragment:rE,lights_lambert_pars_fragment:oE,lights_pars_begin:lE,lights_toon_fragment:cE,lights_toon_pars_fragment:fE,lights_phong_fragment:hE,lights_phong_pars_fragment:dE,lights_physical_fragment:pE,lights_physical_pars_fragment:mE,lights_fragment_begin:gE,lights_fragment_maps:vE,lights_fragment_end:_E,lightprobes_pars_fragment:SE,logdepthbuf_fragment:ME,logdepthbuf_pars_fragment:xE,logdepthbuf_pars_vertex:yE,logdepthbuf_vertex:TE,map_fragment:bE,map_pars_fragment:EE,map_particle_fragment:AE,map_particle_pars_fragment:wE,metalnessmap_fragment:RE,metalnessmap_pars_fragment:CE,morphinstance_vertex:DE,morphcolor_vertex:LE,morphnormal_vertex:NE,morphtarget_pars_vertex:UE,morphtarget_vertex:PE,normal_fragment_begin:OE,normal_fragment_maps:IE,normal_pars_fragment:BE,normal_pars_vertex:zE,normal_vertex:FE,normalmap_pars_fragment:HE,clearcoat_normal_fragment_begin:GE,clearcoat_normal_fragment_maps:VE,clearcoat_pars_fragment:kE,iridescence_pars_fragment:XE,opaque_fragment:WE,packing:qE,premultiplied_alpha_fragment:YE,project_vertex:ZE,dithering_fragment:KE,dithering_pars_fragment:QE,roughnessmap_fragment:JE,roughnessmap_pars_fragment:jE,shadowmap_pars_fragment:$E,shadowmap_pars_vertex:t2,shadowmap_vertex:e2,shadowmask_pars_fragment:n2,skinbase_vertex:i2,skinning_pars_vertex:a2,skinning_vertex:s2,skinnormal_vertex:r2,specularmap_fragment:o2,specularmap_pars_fragment:l2,tonemapping_fragment:u2,tonemapping_pars_fragment:c2,transmission_fragment:f2,transmission_pars_fragment:h2,uv_pars_fragment:d2,uv_pars_vertex:p2,uv_vertex:m2,worldpos_vertex:g2,background_vert:v2,background_frag:_2,backgroundCube_vert:S2,backgroundCube_frag:M2,cube_vert:x2,cube_frag:y2,depth_vert:T2,depth_frag:b2,distance_vert:E2,distance_frag:A2,equirect_vert:w2,equirect_frag:R2,linedashed_vert:C2,linedashed_frag:D2,meshbasic_vert:L2,meshbasic_frag:N2,meshlambert_vert:U2,meshlambert_frag:P2,meshmatcap_vert:O2,meshmatcap_frag:I2,meshnormal_vert:B2,meshnormal_frag:z2,meshphong_vert:F2,meshphong_frag:H2,meshphysical_vert:G2,meshphysical_frag:V2,meshtoon_vert:k2,meshtoon_frag:X2,points_vert:W2,points_frag:q2,shadow_vert:Y2,shadow_frag:Z2,sprite_vert:K2,sprite_frag:Q2},Ht={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ma={basic:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:ri([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:ri([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:ri([Ht.points,Ht.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:ri([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:ri([Ht.common,Ht.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:ri([Ht.sprite,Ht.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:ri([Ht.common,Ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:ri([Ht.lights,Ht.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ma.physical={uniforms:ri([Ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const qc={r:0,b:0,g:0},J2=new Ge,J1=new le;J1.set(-1,0,0,0,1,0,0,0,1);function j2(a,t,n,s,o,u){const c=new te(0);let f=o===!0?0:1,p,d,g=null,_=0,v=null;function S(R){let P=R.isScene===!0?R.background:null;if(P&&P.isTexture){const D=R.backgroundBlurriness>0;P=t.get(P,D)}return P}function T(R){let P=!1;const D=S(R);D===null?x(c,f):D&&D.isColor&&(x(D,1),P=!0);const I=a.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(a.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function E(R,P){const D=S(P);D&&D.isCubeTexture?(d===void 0&&(d=new Xt(new la(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:No(Ma.backgroundCube.uniforms),vertexShader:Ma.backgroundCube.vertexShader,fragmentShader:Ma.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,U,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),d.material.uniforms.envMap.value=D,d.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(J2.makeRotationFromEuler(P.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(J1),d.material.toneMapped=Se.getTransfer(D.colorSpace)!==Fe,(g!==D||_!==D.version||v!==a.toneMapping)&&(d.material.needsUpdate=!0,g=D,_=D.version,v=a.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new Xt(new ln(2,2),new Fn({name:"BackgroundMaterial",uniforms:No(Ma.background.uniforms),vertexShader:Ma.background.vertexShader,fragmentShader:Ma.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Se.getTransfer(D.colorSpace)!==Fe,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(g!==D||_!==D.version||v!==a.toneMapping)&&(p.material.needsUpdate=!0,g=D,_=D.version,v=a.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function x(R,P){R.getRGB(qc,W1(a)),n.buffers.color.setClear(qc.r,qc.g,qc.b,P,u)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(R,P=1){c.set(R),f=P,x(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,x(c,f)},render:T,addToRenderList:E,dispose:M}}function $2(a,t){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},o=v(null);let u=o,c=!1;function f(X,Y,rt,W,at){let B=!1;const z=_(X,W,rt,Y);u!==z&&(u=z,d(u.object)),B=S(X,W,rt,at),B&&T(X,W,rt,at),at!==null&&t.update(at,a.ELEMENT_ARRAY_BUFFER),(B||c)&&(c=!1,D(X,Y,rt,W),at!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function p(){return a.createVertexArray()}function d(X){return a.bindVertexArray(X)}function g(X){return a.deleteVertexArray(X)}function _(X,Y,rt,W){const at=W.wireframe===!0;let B=s[Y.id];B===void 0&&(B={},s[Y.id]=B);const z=X.isInstancedMesh===!0?X.id:0;let lt=B[z];lt===void 0&&(lt={},B[z]=lt);let tt=lt[rt.id];tt===void 0&&(tt={},lt[rt.id]=tt);let ct=tt[at];return ct===void 0&&(ct=v(p()),tt[at]=ct),ct}function v(X){const Y=[],rt=[],W=[];for(let at=0;at<n;at++)Y[at]=0,rt[at]=0,W[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:rt,attributeDivisors:W,object:X,attributes:{},index:null}}function S(X,Y,rt,W){const at=u.attributes,B=Y.attributes;let z=0;const lt=rt.getAttributes();for(const tt in lt)if(lt[tt].location>=0){const N=at[tt];let j=B[tt];if(j===void 0&&(tt==="instanceMatrix"&&X.instanceMatrix&&(j=X.instanceMatrix),tt==="instanceColor"&&X.instanceColor&&(j=X.instanceColor)),N===void 0||N.attribute!==j||j&&N.data!==j.data)return!0;z++}return u.attributesNum!==z||u.index!==W}function T(X,Y,rt,W){const at={},B=Y.attributes;let z=0;const lt=rt.getAttributes();for(const tt in lt)if(lt[tt].location>=0){let N=B[tt];N===void 0&&(tt==="instanceMatrix"&&X.instanceMatrix&&(N=X.instanceMatrix),tt==="instanceColor"&&X.instanceColor&&(N=X.instanceColor));const j={};j.attribute=N,N&&N.data&&(j.data=N.data),at[tt]=j,z++}u.attributes=at,u.attributesNum=z,u.index=W}function E(){const X=u.newAttributes;for(let Y=0,rt=X.length;Y<rt;Y++)X[Y]=0}function x(X){M(X,0)}function M(X,Y){const rt=u.newAttributes,W=u.enabledAttributes,at=u.attributeDivisors;rt[X]=1,W[X]===0&&(a.enableVertexAttribArray(X),W[X]=1),at[X]!==Y&&(a.vertexAttribDivisor(X,Y),at[X]=Y)}function R(){const X=u.newAttributes,Y=u.enabledAttributes;for(let rt=0,W=Y.length;rt<W;rt++)Y[rt]!==X[rt]&&(a.disableVertexAttribArray(rt),Y[rt]=0)}function P(X,Y,rt,W,at,B,z){z===!0?a.vertexAttribIPointer(X,Y,rt,at,B):a.vertexAttribPointer(X,Y,rt,W,at,B)}function D(X,Y,rt,W){E();const at=W.attributes,B=rt.getAttributes(),z=Y.defaultAttributeValues;for(const lt in B){const tt=B[lt];if(tt.location>=0){let ct=at[lt];if(ct===void 0&&(lt==="instanceMatrix"&&X.instanceMatrix&&(ct=X.instanceMatrix),lt==="instanceColor"&&X.instanceColor&&(ct=X.instanceColor)),ct!==void 0){const N=ct.normalized,j=ct.itemSize,St=t.get(ct);if(St===void 0)continue;const Q=St.buffer,dt=St.type,yt=St.bytesPerElement,At=dt===a.INT||dt===a.UNSIGNED_INT||ct.gpuType===Cm;if(ct.isInterleavedBufferAttribute){const Rt=ct.data,Wt=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,Qe=ct.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let jt=0;jt<tt.locationSize;jt++)M(tt.location+jt,Rt.meshPerAttribute);X.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let jt=0;jt<tt.locationSize;jt++)x(tt.location+jt);a.bindBuffer(a.ARRAY_BUFFER,Q);for(let jt=0;jt<tt.locationSize;jt++)P(tt.location+jt,j/tt.locationSize,dt,N,Wt*yt,(Qe+j/tt.locationSize*jt)*yt,At)}else{if(ct.isInstancedBufferAttribute){for(let Rt=0;Rt<tt.locationSize;Rt++)M(tt.location+Rt,ct.meshPerAttribute);X.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Rt=0;Rt<tt.locationSize;Rt++)x(tt.location+Rt);a.bindBuffer(a.ARRAY_BUFFER,Q);for(let Rt=0;Rt<tt.locationSize;Rt++)P(tt.location+Rt,j/tt.locationSize,dt,N,j*yt,j/tt.locationSize*Rt*yt,At)}}else if(z!==void 0){const N=z[lt];if(N!==void 0)switch(N.length){case 2:a.vertexAttrib2fv(tt.location,N);break;case 3:a.vertexAttrib3fv(tt.location,N);break;case 4:a.vertexAttrib4fv(tt.location,N);break;default:a.vertexAttrib1fv(tt.location,N)}}}}R()}function I(){H();for(const X in s){const Y=s[X];for(const rt in Y){const W=Y[rt];for(const at in W){const B=W[at];for(const z in B)g(B[z].object),delete B[z];delete W[at]}}delete s[X]}}function U(X){if(s[X.id]===void 0)return;const Y=s[X.id];for(const rt in Y){const W=Y[rt];for(const at in W){const B=W[at];for(const z in B)g(B[z].object),delete B[z];delete W[at]}}delete s[X.id]}function b(X){for(const Y in s){const rt=s[Y];for(const W in rt){const at=rt[W];if(at[X.id]===void 0)continue;const B=at[X.id];for(const z in B)g(B[z].object),delete B[z];delete at[X.id]}}}function L(X){for(const Y in s){const rt=s[Y],W=X.isInstancedMesh===!0?X.id:0,at=rt[W];if(at!==void 0){for(const B in at){const z=at[B];for(const lt in z)g(z[lt].object),delete z[lt];delete at[B]}delete rt[W],Object.keys(rt).length===0&&delete s[Y]}}}function H(){F(),c=!0,u!==o&&(u=o,d(u.object))}function F(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:H,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:U,releaseStatesOfObject:L,releaseStatesOfProgram:b,initAttributes:E,enableAttribute:x,disableUnusedAttributes:R}}function tA(a,t,n){let s;function o(p){s=p}function u(p,d){a.drawArrays(s,p,d),n.update(d,s,1)}function c(p,d,g){g!==0&&(a.drawArraysInstanced(s,p,d,g),n.update(d,s,g))}function f(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,d,0,g);let v=0;for(let S=0;S<g;S++)v+=d[S];n.update(v,s,1)}this.setMode=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=f}function eA(a,t,n,s){let o;function u(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");o=a.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(b){return!(b!==ya&&s.convert(b)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(b){const L=b===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Li&&b!==aa&&!L&&s.convert(b)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function p(b){if(b==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const g=p(d);g!==d&&(ie("WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const _=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.logarithmicDepthBuffer===!0&&_===!1;n.reversedDepthBuffer===!0&&_===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&_===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_TEXTURE_SIZE),x=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),M=a.getParameter(a.MAX_VERTEX_ATTRIBS),R=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),P=a.getParameter(a.MAX_VARYING_VECTORS),D=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=a.getParameter(a.MAX_SAMPLES),U=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:f,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:S,maxVertexTextures:T,maxTextureSize:E,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:D,maxSamples:I,samples:U}}function nA(a){const t=this;let n=null,s=0,o=!1,u=!1;const c=new Hs,f=new le,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const S=_.length!==0||v||s!==0||o;return o=v,s=_.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,S){const T=_.clippingPlanes,E=_.clipIntersection,x=_.clipShadows,M=a.get(_);if(!o||T===null||T.length===0||u&&!x)u?g(null):d();else{const R=u?0:s,P=R*4;let D=M.clippingState||null;p.value=D,D=g(T,v,P,S);for(let I=0;I!==P;++I)D[I]=n[I];M.clippingState=D,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function d(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(_,v,S,T){const E=_!==null?_.length:0;let x=null;if(E!==0){if(x=p.value,T!==!0||x===null){const M=S+E*4,R=v.matrixWorldInverse;f.getNormalMatrix(R),(x===null||x.length<M)&&(x=new Float32Array(M));for(let P=0,D=S;P!==E;++P,D+=4)c.copy(_[P]).applyMatrix4(R,f),c.normal.toArray(x,D),x[D+3]=c.constant}p.value=x,p.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}class Zm extends pn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new H1(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new la(5,5,5),u=new Fn({name:"CubemapFromEquirect",uniforms:No(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:is});u.uniforms.tEquirect.value=n;const c=new Xt(o,u),f=n.minFilter;return n.minFilter===ks&&(n.minFilter=Mi),new fm(1,10,this).update(t,c),n.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(t,n=!0,s=!0,o=!0){const u=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(n,s,o);t.setRenderTarget(u)}}const US=256,iA=3,aA=20,j1=256,$1=16,sA=3,rA=new k,oA=new te;class ou{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fm(1,10,null),this._boxMesh=new Xt(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,s=.1,o=100,u={}){const{size:c=256,position:f=rA}=u,p=this._renderer;this._setSize(c);const d=this._allocateTarget(),g=this._getSourceTarget(!0);n>0&&(g.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,S=p.autoClearDepth,T=p.autoClearStencil,E=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,E===null&&(t.background=p.getClearColor(oA));const x=new fm(s,o,g);return x.position.copy(f),x.update(p,t),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=S,p.autoClearStencil=T,t.background=E,n>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(d,n)),this._applyPMREM(d),d}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=IS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=OS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(US,fT(t))}_fromTexture(t,n){t.mapping===Co||t.mapping===nu?this._setSize(t.image.length===0?US:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,n=PS(t,!1,!1),s=Math.log2(t)-iA;for(let o=0;o<=s;o++)n.texture.mipmaps.push({width:t>>o,height:t>>o});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==n||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=PS(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,s){const o=this._boxMesh,u=this._cubeCamera;o.material=s,u.renderTarget=t,u.activeMipmapLevel=n;const c=t.width>>n;t.viewport.set(0,0,c,c),u.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Co||t.mapping===nu?(this._cubemapMaterial===null&&(this._cubemapMaterial=IS()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=OS()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lA(),this._integrationMaterial=uA());const n=this._cubeSize,s=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(n/$1);for(let c=0;c<=s;c++){const f=ou.lodToRoughness(c,s);if(c>s-sA)u.roughness.value=f,this._renderCube(t,c,this._integrationMaterial);else{const p=f>0?Math.log2(n)+.5*Math.log2(6/(j1*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=p,this._renderCube(t,c,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=cA());const s=this._blurMaterial,o=s.uniforms,u=this._sourceTarget;o.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,o.envMap.value=u.texture,this._renderCube(t,0,s),o.envMap.value=t.texture,this._renderCube(u,0,s)}}function PS(a,t,n){return new Zm(a,{minFilter:ks,generateMipmaps:t,type:Mn,colorSpace:au,depthBuffer:n})}function fu(a,t,n){return new Fn({name:a,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:n,side:ei,blending:is,depthTest:!1,depthWrite:!1})}function lA(){return fu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uA(){return fu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cA(){return fu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function OS(){return fu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function IS(){return fu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fA(a){let t=new WeakMap,n=new WeakMap,s=null;function o(v,S=!1){return v==null?null:S?c(v):u(v)}function u(v){if(v&&v.isTexture){const S=v.mapping;if(S===Od||S===Id)if(t.has(v)){const T=t.get(v).texture;return f(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const E=new Zm(T.height);return E.fromEquirectangularTexture(a,v),t.set(v,E),v.addEventListener("dispose",d),f(E.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const S=v.mapping,T=S===Od||S===Id,E=S===Co||S===nu;if(T||E){let x=n.get(v);const M=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return s===null&&(s=new ou(a)),x=T?s.fromEquirectangular(v,x):s.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,n.set(v,x),x.texture;if(x!==void 0)return x.texture;{const R=v.image;return T&&R&&R.height>0||E&&R&&p(R)?(s===null&&(s=new ou(a)),x=T?s.fromEquirectangular(v):s.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,n.set(v,x),v.addEventListener("dispose",g),x.texture):null}}}return v}function f(v,S){return S===Od?v.mapping=Co:S===Id&&(v.mapping=nu),v}function p(v){let S=0;const T=6;for(let E=0;E<T;E++)v[E]!==void 0&&S++;return S===T}function d(v){const S=v.target;S.removeEventListener("dispose",d);const T=t.get(S);T!==void 0&&(t.delete(S),T.dispose())}function g(v){const S=v.target;S.removeEventListener("dispose",g);const T=n.get(S);T!==void 0&&(n.delete(S),T.dispose())}function _(){t=new WeakMap,n=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:_}}function hA(a){const t={};function n(s){if(t[s]!==void 0)return t[s];const o=a.getExtension(s);return t[s]=o,o}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const o=n(s);return o===null&&sf("WebGLRenderer: "+s+" extension not supported."),o}}}function dA(a,t,n,s){const o={},u=new WeakMap,c=new FinalizationRegistry(T=>delete o[T]);function f(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const x in T.attributes)t.remove(T.attributes[x]);T.removeEventListener("dispose",f),delete o[T.id],c.unregister(T);const E=u.get(T);E&&(t.remove(E),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,n.memory.geometries--}function d(T,E){return o[E.id]!==void 0||(E.addEventListener("dispose",f),o[E.id]=new WeakRef(E),c.register(E,E.id,E),n.memory.geometries++),E}function g(T){const E=T.attributes;for(const x in E)t.update(E[x],a.ARRAY_BUFFER)}function _(T){const E=T.index,x=T.attributes.position;let M=0;if(x===void 0)return;const R=E!==null?E.array.length:x.array.length/3-1,P=x.count>=65535?B1:I1,D=new P(Math.ceil(R/3)*6,1),I=D.array;if(E!==null){const b=E.array;M=E.version;for(let L=0,H=0;L<R;L+=3){const F=b[L+0],X=b[L+1],Y=b[L+2];I[H++]=F,I[H++]=X,I[H++]=X,I[H++]=Y,I[H++]=Y,I[H++]=F}}else{M=x.version;for(let b=0,L=0;b<R;b+=3){const H=b+0,F=b+1,X=b+2;I[L++]=H,I[L++]=F,I[L++]=F,I[L++]=X,I[L++]=X,I[L++]=H}}D.version=M;const U=u.get(T);U&&t.remove(U),u.set(T,D)}function v(T){const E=u.get(T);if(E){const x=T.index;x!==null&&E.version<x.version&&_(T)}else _(T);return u.get(T)}function S(){for(const T in o){const E=o[T].deref();E!==void 0&&p(E)}}return{get:d,update:g,getWireframeAttribute:v,dispose:S}}function pA(a,t,n){let s;function o(_){s=_}let u,c;function f(_){u=_.type,c=_.bytesPerElement}function p(_,v){a.drawElements(s,v,u,_*c),n.update(v,s,1)}function d(_,v,S){S!==0&&(a.drawElementsInstanced(s,v,u,_*c,S),n.update(v,s,S))}function g(_,v,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,u,_,0,S);let E=0;for(let x=0;x<S;x++)E+=v[x];n.update(E,s,1)}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=d,this.renderMultiDraw=g}function mA(a){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,c,f){switch(n.calls++,c){case a.TRIANGLES:n.triangles+=f*(u/3);break;case a.LINES:n.lines+=f*(u/2);break;case a.LINE_STRIP:n.lines+=f*(u-1);break;case a.LINE_LOOP:n.lines+=f*u;break;case a.POINTS:n.points+=f*u;break;default:Ue("WebGLInfo: Unknown draw mode:",c);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:s}}function gA(a,t,n){const s=new WeakMap,o=new on;function u(c,f,p){const d=c.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let v=s.get(f);if(v===void 0||v.count!==_){let F=function(){L.dispose(),s.delete(f),f.removeEventListener("dispose",F)};var S=F;v!==void 0&&v.texture.dispose();const T=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,M=f.morphAttributes.position||[],R=f.morphAttributes.normal||[],P=f.morphAttributes.color||[];let D=0;T===!0&&(D=1),E===!0&&(D=2),x===!0&&(D=3);let I=f.attributes.position.count*D,U=1;I>t.maxTextureSize&&(U=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const b=new Float32Array(I*U*4*_),L=new U1(b,I,U,_);L.type=aa,L.needsUpdate=!0;const H=D*4;for(let X=0;X<_;X++){const Y=M[X],rt=R[X],W=P[X],at=I*U*4*X;for(let B=0;B<Y.count;B++){const z=B*H;T===!0&&(o.fromBufferAttribute(Y,B),b[at+z+0]=o.x,b[at+z+1]=o.y,b[at+z+2]=o.z,b[at+z+3]=0),E===!0&&(o.fromBufferAttribute(rt,B),b[at+z+4]=o.x,b[at+z+5]=o.y,b[at+z+6]=o.z,b[at+z+7]=0),x===!0&&(o.fromBufferAttribute(W,B),b[at+z+8]=o.x,b[at+z+9]=o.y,b[at+z+10]=o.z,b[at+z+11]=W.itemSize===4?o.w:1)}}v={count:_,texture:L,size:new Ft(I,U)},s.set(f,v),f.addEventListener("dispose",F)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",c.morphTexture,n);else{let T=0;for(let x=0;x<d.length;x++)T+=d[x];const E=f.morphTargetsRelative?1:1-T;p.getUniforms().setValue(a,"morphTargetBaseInfluence",E),p.getUniforms().setValue(a,"morphTargetInfluences",d)}p.getUniforms().setValue(a,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(a,"morphTargetsTextureSize",v.size)}return{update:u}}function vA(a,t,n,s,o){let u=new WeakMap;function c(d){const g=o.render.frame,_=d.geometry,v=t.get(d,_);if(u.get(v)!==g&&(t.update(v),u.set(v,g)),d.isInstancedMesh&&(d.hasEventListener("dispose",p)===!1&&d.addEventListener("dispose",p),u.get(d)!==g&&(n.update(d.instanceMatrix,a.ARRAY_BUFFER),d.instanceColor!==null&&n.update(d.instanceColor,a.ARRAY_BUFFER),u.set(d,g))),d.isSkinnedMesh){const S=d.skeleton;u.get(S)!==g&&(S.update(),u.set(S,g))}return v}function f(){u=new WeakMap}function p(d){const g=d.target;g.removeEventListener("dispose",p),s.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:f}}const _A={[Tm]:"LINEAR_TONE_MAPPING",[bm]:"REINHARD_TONE_MAPPING",[Em]:"CINEON_TONE_MAPPING",[xf]:"ACES_FILMIC_TONE_MAPPING",[wm]:"AGX_TONE_MAPPING",[Rm]:"NEUTRAL_TONE_MAPPING",[Am]:"CUSTOM_TONE_MAPPING"};function SA(a,t,n,s,o,u){const c=new pn(t,n,{type:a,depthBuffer:o,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,p=null,d=null;const g=new ai;g.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const _=new q1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Xt(g,_),S=new Ym(-1,1,1,-1,0,1);let T=null,E=null,x=!1,M,R=null,P=[],D=!1;this.setSize=function(I,U){c.setSize(I,U),f!==null&&f.setSize(I,U),p!==null&&p.setSize(I,U);for(let b=0;b<P.length;b++){const L=P[b];L.setSize&&L.setSize(I,U)}},this.setEffects=function(I){P=I,D=P.length>0&&P[0].isRenderPass===!0;const U=c.width,b=c.height;P.length>0&&f===null&&(f=new pn(U,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),p=new pn(U,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));const L=o===!0&&P.some(H=>H.needsDepthTexture===!0);L!==(c.depthTexture!==null)&&(L===!0&&d===null&&(d=new Lo(U,b),u===!0&&(d.format=Xs,d.type=Do)),c.dispose(),c.depthTexture=L?d:null,c.resolveDepthBuffer=L,c.storeMultisampledDepthBuffer=L);for(let H=0;H<P.length;H++){const F=P[H];F.setSize&&F.setSize(U,b),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(d)}},this.begin=function(I,U){if(x||I.toneMapping===as&&P.length===0)return!1;if(R=U,U!==null){const b=U.width,L=U.height;(c.width!==b||c.height!==L)&&this.setSize(b,L)}return D===!1&&I.setRenderTarget(c),M=I.toneMapping,I.toneMapping=as,!0},this.hasRenderPass=function(){return D},this.end=function(I,U){I.toneMapping=M,x=!0;let b=c,L=f;for(let H=0;H<P.length;H++){const F=P[H];F.enabled!==!1&&(F.render(I,L,b,U),F.needsSwap!==!1&&(b=L,L=L===f?p:f))}if(T!==I.outputColorSpace||E!==I.toneMapping){T=I.outputColorSpace,E=I.toneMapping,_.defines={},Se.getTransfer(T)===Fe&&(_.defines.SRGB_TRANSFER="");const H=_A[E];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,I.setRenderTarget(R),I.render(v,S),R=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const tM=new ni,eM=new Lo(1,1),nM=new G1(1),iM=new U1,aM=new ST,sM=new H1,BS=[],zS=[],FS=new Float32Array(16),HS=new Float32Array(9),GS=new Float32Array(4);function Ho(a,t,n){const s=a[0];if(s<=0||s>0)return a;const o=t*n;let u=BS[o];if(u===void 0&&(u=new Float32Array(o),BS[o]=u),t!==0){s.toArray(u,0);for(let c=1,f=0;c!==t;++c)f+=n,a[c].toArray(u,f)}return u}function Un(a,t){if(a.length!==t.length)return!1;for(let n=0,s=a.length;n<s;n++)if(a[n]!==t[n])return!1;return!0}function Pn(a,t){for(let n=0,s=t.length;n<s;n++)a[n]=t[n]}function bf(a,t){let n=zS[t];n===void 0&&(n=new Int32Array(t),zS[t]=n);for(let s=0;s!==t;++s)n[s]=a.allocateTextureUnit();return n}function MA(a,t){const n=this.cache;n[0]!==t&&(a.uniform1f(this.addr,t),n[0]=t)}function xA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;a.uniform2fv(this.addr,t),Pn(n,t)}}function yA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Un(n,t))return;a.uniform3fv(this.addr,t),Pn(n,t)}}function TA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;a.uniform4fv(this.addr,t),Pn(n,t)}}function bA(a,t){const n=this.cache,s=t.elements;if(s===void 0){if(Un(n,t))return;a.uniformMatrix2fv(this.addr,!1,t),Pn(n,t)}else{if(Un(n,s))return;GS.set(s),a.uniformMatrix2fv(this.addr,!1,GS),Pn(n,s)}}function EA(a,t){const n=this.cache,s=t.elements;if(s===void 0){if(Un(n,t))return;a.uniformMatrix3fv(this.addr,!1,t),Pn(n,t)}else{if(Un(n,s))return;HS.set(s),a.uniformMatrix3fv(this.addr,!1,HS),Pn(n,s)}}function AA(a,t){const n=this.cache,s=t.elements;if(s===void 0){if(Un(n,t))return;a.uniformMatrix4fv(this.addr,!1,t),Pn(n,t)}else{if(Un(n,s))return;FS.set(s),a.uniformMatrix4fv(this.addr,!1,FS),Pn(n,s)}}function wA(a,t){const n=this.cache;n[0]!==t&&(a.uniform1i(this.addr,t),n[0]=t)}function RA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;a.uniform2iv(this.addr,t),Pn(n,t)}}function CA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Un(n,t))return;a.uniform3iv(this.addr,t),Pn(n,t)}}function DA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;a.uniform4iv(this.addr,t),Pn(n,t)}}function LA(a,t){const n=this.cache;n[0]!==t&&(a.uniform1ui(this.addr,t),n[0]=t)}function NA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Un(n,t))return;a.uniform2uiv(this.addr,t),Pn(n,t)}}function UA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Un(n,t))return;a.uniform3uiv(this.addr,t),Pn(n,t)}}function PA(a,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Un(n,t))return;a.uniform4uiv(this.addr,t),Pn(n,t)}}function Ef(a){return a.version===0&&(a.compareFunction=L1,a.needsUpdate=!0),a}function OA(a,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(a.uniform1i(this.addr,o),s[0]=o);let u;this.type===a.SAMPLER_2D_SHADOW?u=Ef(eM):u=tM,n.setTexture2D(t||u,o)}function IA(a,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(a.uniform1i(this.addr,o),s[0]=o),n.setTexture3D(t||aM,o)}function BA(a,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(a.uniform1i(this.addr,o),s[0]=o);let u;this.type===a.SAMPLER_CUBE_SHADOW?u=Ef(nM):u=sM,n.setTextureCube(t||u,o)}function zA(a,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(a.uniform1i(this.addr,o),s[0]=o),n.setTexture2DArray(t||iM,o)}function FA(a){switch(a){case 5126:return MA;case 35664:return xA;case 35665:return yA;case 35666:return TA;case 35674:return bA;case 35675:return EA;case 35676:return AA;case 5124:case 35670:return wA;case 35667:case 35671:return RA;case 35668:case 35672:return CA;case 35669:case 35673:return DA;case 5125:return LA;case 36294:return NA;case 36295:return UA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return OA;case 35679:case 36299:case 36307:return IA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return zA}}function HA(a,t){a.uniform1fv(this.addr,t)}function GA(a,t){const n=Ho(t,this.size,2);a.uniform2fv(this.addr,n)}function VA(a,t){const n=Ho(t,this.size,3);a.uniform3fv(this.addr,n)}function kA(a,t){const n=Ho(t,this.size,4);a.uniform4fv(this.addr,n)}function XA(a,t){const n=Ho(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function WA(a,t){const n=Ho(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function qA(a,t){const n=Ho(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function YA(a,t){a.uniform1iv(this.addr,t)}function ZA(a,t){a.uniform2iv(this.addr,t)}function KA(a,t){a.uniform3iv(this.addr,t)}function QA(a,t){a.uniform4iv(this.addr,t)}function JA(a,t){a.uniform1uiv(this.addr,t)}function jA(a,t){a.uniform2uiv(this.addr,t)}function $A(a,t){a.uniform3uiv(this.addr,t)}function t3(a,t){a.uniform4uiv(this.addr,t)}function e3(a,t,n){const s=this.cache,o=t.length,u=bf(n,o);Un(s,u)||(a.uniform1iv(this.addr,u),Pn(s,u));let c;this.type===a.SAMPLER_2D_SHADOW?c=Ef(eM):c=tM;for(let f=0;f!==o;++f)n.setTexture2D(t[f]||c,u[f])}function n3(a,t,n){const s=this.cache,o=t.length,u=bf(n,o);Un(s,u)||(a.uniform1iv(this.addr,u),Pn(s,u));for(let c=0;c!==o;++c)n.setTexture3D(t[c]||aM,u[c])}function i3(a,t,n){const s=this.cache,o=t.length,u=bf(n,o);Un(s,u)||(a.uniform1iv(this.addr,u),Pn(s,u));let c;this.type===a.SAMPLER_CUBE_SHADOW?c=Ef(nM):c=sM;for(let f=0;f!==o;++f)n.setTextureCube(t[f]||c,u[f])}function a3(a,t,n){const s=this.cache,o=t.length,u=bf(n,o);Un(s,u)||(a.uniform1iv(this.addr,u),Pn(s,u));for(let c=0;c!==o;++c)n.setTexture2DArray(t[c]||iM,u[c])}function s3(a){switch(a){case 5126:return HA;case 35664:return GA;case 35665:return VA;case 35666:return kA;case 35674:return XA;case 35675:return WA;case 35676:return qA;case 5124:case 35670:return YA;case 35667:case 35671:return ZA;case 35668:case 35672:return KA;case 35669:case 35673:return QA;case 5125:return JA;case 36294:return jA;case 36295:return $A;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return i3;case 36289:case 36303:case 36311:case 36292:return a3}}class r3{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=FA(n.type)}}class o3{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=s3(n.type)}}class l3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){const o=this.seq;for(let u=0,c=o.length;u!==c;++u){const f=o[u];f.setValue(t,n[f.id],s)}}}const hp=/(\w+)(\])?(\[|\.)?/g;function VS(a,t){a.seq.push(t),a.map[t.id]=t}function u3(a,t,n){const s=a.name,o=s.length;for(hp.lastIndex=0;;){const u=hp.exec(s),c=hp.lastIndex;let f=u[1];const p=u[2]==="]",d=u[3];if(p&&(f=f|0),d===void 0||d==="["&&c+2===o){VS(n,d===void 0?new r3(f,a,t):new o3(f,a,t));break}else{let _=n.map[f];_===void 0&&(_=new l3(f),VS(n,_)),n=_}}}class rf{constructor(t,n){this.seq=[],this.map={};const s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=t.getActiveUniform(n,c),p=t.getUniformLocation(n,f.name);u3(f,p,this)}const o=[],u=[];for(const c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(c):u.push(c);o.length>0&&(this.seq=o.concat(u))}setValue(t,n,s,o){const u=this.map[n];u!==void 0&&u.setValue(t,s,o)}setOptional(t,n,s){const o=n[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,n,s,o){for(let u=0,c=n.length;u!==c;++u){const f=n[u],p=s[f.id];p.needsUpdate!==!1&&f.setValue(t,p.value,o)}}static seqWithValue(t,n){const s=[];for(let o=0,u=t.length;o!==u;++o){const c=t[o];c.id in n&&s.push(c)}return s}}function kS(a,t,n){const s=a.createShader(t);return a.shaderSource(s,n),a.compileShader(s),s}const c3=37297;let f3=0;function h3(a,t){const n=a.split(`
`),s=[],o=Math.max(t-6,0),u=Math.min(t+6,n.length);for(let c=o;c<u;c++){const f=c+1;s.push(`${f===t?">":" "} ${f}: ${n[c]}`)}return s.join(`
`)}const XS=new le;function d3(a){Se._getMatrix(XS,Se.workingColorSpace,a);const t=`mat3( ${XS.elements.map(n=>n.toFixed(4))} )`;switch(Se.getTransfer(a)){case df:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function WS(a,t,n){const s=a.getShaderParameter(t,a.COMPILE_STATUS),u=(a.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const f=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+h3(a.getShaderSource(t),f)}else return u}function p3(a,t){const n=d3(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const m3={[Tm]:"Linear",[bm]:"Reinhard",[Em]:"Cineon",[xf]:"ACESFilmic",[wm]:"AgX",[Rm]:"Neutral",[Am]:"Custom"};function g3(a,t){const n=m3[t];return n===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Yc=new k;function v3(){Se.getLuminanceCoefficients(Yc);const a=Yc.x.toFixed(4),t=Yc.y.toFixed(4),n=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _3(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wl).join(`
`)}function S3(a){const t=[];for(const n in a){const s=a[n];s!==!1&&t.push("#define "+n+" "+s)}return t.join(`
`)}function M3(a,t){const n={},s=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const u=a.getActiveAttrib(t,o),c=u.name;let f=1;u.type===a.FLOAT_MAT2&&(f=2),u.type===a.FLOAT_MAT3&&(f=3),u.type===a.FLOAT_MAT4&&(f=4),n[c]={type:u.type,location:a.getAttribLocation(t,c),locationSize:f}}return n}function Wl(a){return a!==""}function qS(a,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function YS(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const x3=/^[ \t]*#include +<([\w\d./]+)>/gm;function dm(a){return a.replace(x3,y3)}function y3(a,t){const n=pe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dm(n)}const T3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ZS(a){return a.replace(T3,b3)}function b3(a,t,n,s){let o="";for(let u=parseInt(t);u<parseInt(n);u++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function KS(a){let t=`precision ${a.precision} float;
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
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const E3={[ql]:"SHADOWMAP_TYPE_PCF",[Xl]:"SHADOWMAP_TYPE_VSM"};function A3(a){return E3[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w3={[nu]:"ENVMAP_MODE_REFRACTION"};function R3(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":w3[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const C3={[ym]:"ENVMAP_BLENDING_MULTIPLY",[Yy]:"ENVMAP_BLENDING_MIX",[Zy]:"ENVMAP_BLENDING_ADD"};function D3(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":C3[a.combine]||"ENVMAP_BLENDING_NONE"}function L3(a,t,n,s){const o=a.getContext(),u=n.defines;let c=n.vertexShader,f=n.fragmentShader;const p=A3(n),d=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=R3(n),_=D3(n),v=_3(n),S=S3(u),T=o.createProgram();let E,x,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(E=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(Wl).join(`
`),E.length>0&&(E+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S].filter(Wl).join(`
`),x.length>0&&(x+=`
`)):(E=[KS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wl).join(`
`),x=[KS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,S,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==as?"#define TONE_MAPPING":"",n.toneMapping!==as?pe.tonemapping_pars_fragment:"",n.toneMapping!==as?g3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,p3("linearToOutputTexel",n.outputColorSpace),v3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wl).join(`
`)),c=dm(c),c=qS(c,n),c=YS(c,n),f=dm(f),f=qS(f,n),f=YS(f,n),c=ZS(c),f=ZS(f),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,E=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,x=["#define varying in",n.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const R=M+E+c,P=M+x+f,D=kS(o,o.VERTEX_SHADER,R),I=kS(o,o.FRAGMENT_SHADER,P);o.attachShader(T,D),o.attachShader(T,I),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.hasPositionAttribute===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function U(F){if(a.debug.checkShaderErrors){const X=o.getProgramInfoLog(T)||"",Y=o.getShaderInfoLog(D)||"",rt=o.getShaderInfoLog(I)||"",W=X.trim(),at=Y.trim(),B=rt.trim();let z=!0,lt=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(z=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(o,T,D,I);else{const tt=WS(o,D,"vertex"),ct=WS(o,I,"fragment");Ue("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+tt+`
`+ct)}else W!==""?ie("WebGLProgram: Program Info Log:",W):(at===""||B==="")&&(lt=!1);lt&&(F.diagnostics={runnable:z,programLog:W,vertexShader:{log:at,prefix:E},fragmentShader:{log:B,prefix:x}})}o.deleteShader(D),o.deleteShader(I),b=new rf(o,T),L=M3(o,T)}let b;this.getUniforms=function(){return b===void 0&&U(this),b};let L;this.getAttributes=function(){return L===void 0&&U(this),L};let H=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=o.getProgramParameter(T,c3)),H},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f3++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=I,this}let N3=0;class U3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,s){const o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let s=n.get(t);return s===void 0&&(s=new Set,n.set(t,s)),s}_getShaderStage(t){const n=this.shaderCache;let s=n.get(t);return s===void 0&&(s=new P3(t),n.set(t,s)),s}}class P3{constructor(t){this.id=N3++,this.code=t,this.usedTimes=0}}function O3(a){return a===br||a===cf||a===ff}function I3(a,t,n,s,o,u){const c=new zm,f=new U3,p=new Set,d=[],g=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return p.add(b),b===0?"uv":`uv${b}`}function T(b,L,H,F,X,Y){const rt=F.fog,W=X.geometry,at=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=t.get(b.envMap||at,B),lt=v[b.type];let tt=s.precision;b.precision!==null&&(tt=s.getMaxPrecision(b.precision),tt!==b.precision&&ie("WebGLProgram.getParameters:",b.precision,"not supported, using",tt,"instead."));const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,N=ct!==void 0?ct.length:0;let j=0;W.morphAttributes.position!==void 0&&(j=1),W.morphAttributes.normal!==void 0&&(j=2),W.morphAttributes.color!==void 0&&(j=3);let St,Q,dt,yt;if(lt){const It=Ma[lt];St=It.vertexShader,Q=It.fragmentShader}else{St=b.vertexShader,Q=b.fragmentShader;const It=f.getVertexShaderStage(b),Re=f.getFragmentShaderStage(b);f.update(b,It,Re),dt=It.id,yt=Re.id}const At=a.getRenderTarget(),Rt=a.state.buffers.depth.getReversed(),Wt=X.isInstancedMesh===!0,Qe=X.isBatchedMesh===!0,jt=!!b.map,we=!!b.matcap,Ie=!!z,ue=Ie&&z.isPMREMTexture===!0,mn=!!b.aoMap,rn=!!b.lightMap,Zn=!!b.bumpMap&&b.wireframe===!1,Je=!!b.normalMap,ui=!!b.displacementMap,un=!!b.emissiveMap,Kn=!!b.metalnessMap,ci=!!b.roughnessMap,fi=b.anisotropy>0,K=b.clearcoat>0,hi=b.diffuseRoughness>0,Ye=b.dispersion>0,Ze=b.retroreflectivity>0,Pt=b.iridescence>0,gn=b.sheen>0,$t=b.transmission>0,re=fi&&!!b.anisotropyMap,O=K&&!!b.clearcoatMap,A=K&&!!b.clearcoatNormalMap,$=K&&!!b.clearcoatRoughnessMap,Tt=hi&&!!b.diffuseRoughnessMap,pt=Pt&&!!b.iridescenceMap,Nt=Pt&&!!b.iridescenceThicknessMap,Ot=gn&&!!b.sheenColorMap,gt=gn&&!!b.sheenRoughnessMap,vt=!!b.specularMap,Dt=!!b.specularColorMap,G=!!b.specularIntensityMap,mt=$t&&!!b.transmissionMap,ht=$t&&!!b.thicknessMap,Ct=!!b.gradientMap,wt=!!b.alphaMap,Lt=b.alphaTest>0,Zt=!!b.alphaHash,oe=!!b.extensions;let Et=as;b.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Et=a.toneMapping);const Qt=ue?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ce={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:St,fragmentShader:Q,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:tt,batching:Qe,batchingColor:Qe&&X._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&X.instanceColor!==null,instancingMorph:Wt&&X.morphTexture!==null,outputColorSpace:At===null?a.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:we,envMap:Ie,envMapMode:Ie&&z.mapping,envMapPMREM:ue,envMapMaxLod:ue?Qt.length-1:null,envMapSize:ue?Qt[0].width:null,aoMap:mn,lightMap:rn,bumpMap:Zn,normalMap:Je,displacementMap:ui,emissiveMap:un,normalMapObjectSpace:Je&&b.normalMapType===jy,normalMapTangentSpace:Je&&b.normalMapType===hf,packedNormalMap:Je&&b.normalMapType===hf&&O3(b.normalMap.format),metalnessMap:Kn,roughnessMap:ci,anisotropy:fi,anisotropyMap:re,clearcoat:K,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:hi,diffuseRoughnessMap:Tt,dispersion:Ye,retroreflection:Ze,iridescence:Pt,iridescenceMap:pt,iridescenceThicknessMap:Nt,sheen:gn,sheenColorMap:Ot,sheenRoughnessMap:gt,specularMap:vt,specularColorMap:Dt,specularIntensityMap:G,transmission:$t,transmissionMap:mt,thicknessMap:ht,gradientMap:Ct,opaque:b.transparent===!1&&b.blending===Yl&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Zt,combine:b.combine,mapUv:jt&&S(b.map.channel),aoMapUv:mn&&S(b.aoMap.channel),lightMapUv:rn&&S(b.lightMap.channel),bumpMapUv:Zn&&S(b.bumpMap.channel),normalMapUv:Je&&S(b.normalMap.channel),displacementMapUv:ui&&S(b.displacementMap.channel),emissiveMapUv:un&&S(b.emissiveMap.channel),metalnessMapUv:Kn&&S(b.metalnessMap.channel),roughnessMapUv:ci&&S(b.roughnessMap.channel),anisotropyMapUv:re&&S(b.anisotropyMap.channel),clearcoatMapUv:O&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&S(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&S(b.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&S(b.sheenRoughnessMap.channel),specularMapUv:vt&&S(b.specularMap.channel),specularColorMapUv:Dt&&S(b.specularColorMap.channel),specularIntensityMapUv:G&&S(b.specularIntensityMap.channel),transmissionMapUv:mt&&S(b.transmissionMap.channel),thicknessMapUv:ht&&S(b.thicknessMap.channel),alphaMapUv:wt&&S(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Je||fi),vertexNormals:!!W.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!W.attributes.uv&&(jt||wt),fog:!!rt,useFog:b.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||W.attributes.normal===void 0&&Je===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Rt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:j,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:Y.filter(It=>It.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&H.length>0,shadowMapType:a.shadowMap.type,toneMapping:Et,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Fe,decodeVideoTextureEmissive:un&&b.emissiveMap.isVideoTexture===!0&&Se.getTransfer(b.emissiveMap.colorSpace)===Fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&b.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ce.vertexUv1s=p.has(1),ce.vertexUv2s=p.has(2),ce.vertexUv3s=p.has(3),p.clear(),ce}function E(b){const L=[];if(b.shaderID?L.push(b.shaderID):(L.push(b.customVertexShaderID),L.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)L.push(H),L.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(x(L,b),M(L,b),L.push(a.outputColorSpace)),L.push(b.customProgramCacheKey),L.join()}function x(b,L){b.push(L.precision),b.push(L.outputColorSpace),b.push(L.envMapMode),b.push(L.envMapPMREM),b.push(L.envMapMaxLod),b.push(L.envMapSize),b.push(L.mapUv),b.push(L.alphaMapUv),b.push(L.lightMapUv),b.push(L.aoMapUv),b.push(L.bumpMapUv),b.push(L.normalMapUv),b.push(L.displacementMapUv),b.push(L.emissiveMapUv),b.push(L.metalnessMapUv),b.push(L.roughnessMapUv),b.push(L.anisotropyMapUv),b.push(L.clearcoatMapUv),b.push(L.clearcoatNormalMapUv),b.push(L.clearcoatRoughnessMapUv),b.push(L.diffuseRoughnessMapUv),b.push(L.iridescenceMapUv),b.push(L.iridescenceThicknessMapUv),b.push(L.sheenColorMapUv),b.push(L.sheenRoughnessMapUv),b.push(L.specularMapUv),b.push(L.specularColorMapUv),b.push(L.specularIntensityMapUv),b.push(L.transmissionMapUv),b.push(L.thicknessMapUv),b.push(L.combine),b.push(L.fogExp2),b.push(L.sizeAttenuation),b.push(L.morphTargetsCount),b.push(L.numSunLights),b.push(L.numDirLights),b.push(L.numPointLights),b.push(L.numSpotLights),b.push(L.numSpotLightMaps),b.push(L.numHemiLights),b.push(L.numRectAreaLights),b.push(L.numSunLightShadows),b.push(L.numDirLightShadows),b.push(L.numPointLightShadows),b.push(L.numSpotLightShadows),b.push(L.numSpotLightShadowsWithMaps),b.push(L.numLightProbes),b.push(L.numLightProbeGrids),b.push(L.shadowMapType),b.push(L.toneMapping),b.push(L.numClippingPlanes),b.push(L.numClipIntersection),b.push(L.depthPacking)}function M(b,L){c.disableAll(),L.instancing&&c.enable(0),L.instancingColor&&c.enable(1),L.instancingMorph&&c.enable(2),L.matcap&&c.enable(3),L.envMap&&c.enable(4),L.normalMapObjectSpace&&c.enable(5),L.normalMapTangentSpace&&c.enable(6),L.clearcoat&&c.enable(7),L.iridescence&&c.enable(8),L.alphaTest&&c.enable(9),L.vertexColors&&c.enable(10),L.vertexAlphas&&c.enable(11),L.vertexUv1s&&c.enable(12),L.vertexUv2s&&c.enable(13),L.vertexUv3s&&c.enable(14),L.vertexTangents&&c.enable(15),L.anisotropy&&c.enable(16),L.alphaHash&&c.enable(17),L.batching&&c.enable(18),L.dispersion&&c.enable(19),L.retroreflection&&c.enable(24),L.diffuseRoughness&&c.enable(25),L.batchingColor&&c.enable(20),L.gradientMap&&c.enable(21),L.packedNormalMap&&c.enable(22),L.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),L.fog&&c.enable(0),L.useFog&&c.enable(1),L.flatShading&&c.enable(2),L.logarithmicDepthBuffer&&c.enable(3),L.reversedDepthBuffer&&c.enable(4),L.skinning&&c.enable(5),L.morphTargets&&c.enable(6),L.morphNormals&&c.enable(7),L.morphColors&&c.enable(8),L.premultipliedAlpha&&c.enable(9),L.shadowMapEnabled&&c.enable(10),L.doubleSided&&c.enable(11),L.flipSided&&c.enable(12),L.useDepthPacking&&c.enable(13),L.dithering&&c.enable(14),L.transmission&&c.enable(15),L.sheen&&c.enable(16),L.opaque&&c.enable(17),L.pointsUvs&&c.enable(18),L.decodeVideoTexture&&c.enable(19),L.decodeVideoTextureEmissive&&c.enable(20),L.alphaToCoverage&&c.enable(21),L.numLightProbeGrids>0&&c.enable(22),L.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function R(b){const L=v[b.type];let H;if(L){const F=Ma[L];H=Uo.clone(F.uniforms)}else H=b.uniforms;return H}function P(b,L){let H=g.get(L);return H!==void 0?++H.usedTimes:(H=new L3(a,L,b,o),d.push(H),g.set(L,H)),H}function D(b){if(--b.usedTimes===0){const L=d.indexOf(b);d[L]=d[d.length-1],d.pop(),g.delete(b.cacheKey),b.destroy()}}function I(b){f.remove(b)}function U(){f.dispose()}return{getParameters:T,getProgramCacheKey:E,getUniforms:R,acquireProgram:P,releaseProgram:D,releaseShaderCache:I,programs:d,dispose:U}}function B3(){let a=new WeakMap;function t(c){return a.has(c)}function n(c){let f=a.get(c);return f===void 0&&(f={},a.set(c,f)),f}function s(c){a.delete(c)}function o(c,f,p){a.get(c)[f]=p}function u(){a=new WeakMap}return{has:t,get:n,remove:s,update:o,dispose:u}}function z3(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function QS(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function JS(){const a=[];let t=0;const n=[],s=[],o=[];function u(){t=0,n.length=0,s.length=0,o.length=0}function c(v){let S=0;return v.isInstancedMesh&&(S+=2),v.isSkinnedMesh&&(S+=1),S}function f(v,S,T,E,x,M){let R=a[t];return R===void 0?(R={id:v.id,object:v,geometry:S,material:T,materialVariant:c(v),groupOrder:E,renderOrder:v.renderOrder,z:x,group:M},a[t]=R):(R.id=v.id,R.object=v,R.geometry=S,R.material=T,R.materialVariant=c(v),R.groupOrder=E,R.renderOrder=v.renderOrder,R.z=x,R.group=M),t++,R}function p(v,S,T,E,x,M,R){R.reversedDepth===!0&&(x=-x);const P=f(v,S,T,E,x,M);T.transmission>0?s.push(P):T.transparent===!0?o.push(P):n.push(P)}function d(v,S,T,E,x,M){const R=f(v,S,T,E,x,M);T.transmission>0?s.unshift(R):T.transparent===!0?o.unshift(R):n.unshift(R)}function g(v,S){n.length>1&&n.sort(v||z3),s.length>1&&s.sort(S||QS),o.length>1&&o.sort(S||QS)}function _(){for(let v=t,S=a.length;v<S;v++){const T=a[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:n,transmissive:s,transparent:o,init:u,push:p,unshift:d,finish:_,sort:g}}function F3(){let a=new WeakMap;function t(s,o){const u=a.get(s);let c;return u===void 0?(c=new JS,a.set(s,[c])):o>=u.length?(c=new JS,u.push(c)):c=u[o],c}function n(){a=new WeakMap}return{get:t,dispose:n}}function H3(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new te};break;case"SpotLight":n={position:new k,direction:new k,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new te,groundColor:new te};break;case"RectAreaLight":n={color:new te,position:new k,halfWidth:new k,halfHeight:new k};break}return a[t.id]=n,n}}}function G3(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=n,n}}}let V3=0;function k3(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function X3(a){const t=new H3,n=G3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new k);const o=new k,u=new Ge,c=new Ge;function f(d){let g=0,_=0,v=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let S=0,T=0,E=0,x=0,M=0,R=0,P=0,D=0,I=0,U=0,b=0,L=0,H=0,F=0;d.sort(k3);for(let Y=0,rt=d.length;Y<rt;Y++){const W=d[Y],at=W.color,B=W.intensity,z=W.distance;let lt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===br?lt=W.shadow.map.texture:lt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)g+=at.r*B,_+=at.g*B,v+=at.b*B;else if(W.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(W.sh.coefficients[tt],B);F++}else if(W.isSunLight){const tt=t.get(W);if(tt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const ct=W.shadow,N=n.get(W);N.shadowIntensity=ct.intensity,N.shadowBias=ct.bias,N.shadowNormalBias=ct.normalBias,N.shadowRadius=ct.radius,N.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),s.sunShadow[T]=N,s.sunShadowMap[T]=lt;const j=ct.getViewportCount();for(let St=0;St<j;St++)s.sunShadowMatrix[E+St]=ct.getMatrix(St),s.sunShadowCascade[E+St]=ct._cascadeData[St];E+=j,T++}s.sun[S]=tt,S++}else if(W.isDirectionalLight){const tt=t.get(W);if(tt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const ct=W.shadow,N=n.get(W);N.shadowIntensity=ct.intensity,N.shadowBias=ct.bias,N.shadowNormalBias=ct.normalBias,N.shadowRadius=ct.radius,N.shadowMapSize=ct.mapSize,s.directionalShadow[x]=N,s.directionalShadowMap[x]=lt,s.directionalShadowMatrix[x]=W.shadow.matrix,I++}s.directional[x]=tt,x++}else if(W.isSpotLight){const tt=t.get(W);tt.position.setFromMatrixPosition(W.matrixWorld),tt.color.copy(at).multiplyScalar(B),tt.distance=z,tt.coneCos=Math.cos(W.angle),tt.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),tt.decay=W.decay,s.spot[R]=tt;const ct=W.shadow;if(W.map&&(s.spotLightMap[L]=W.map,L++,ct.updateMatrices(W),W.castShadow&&H++),s.spotLightMatrix[R]=ct.matrix,W.castShadow){const N=n.get(W);N.shadowIntensity=ct.intensity,N.shadowBias=ct.bias,N.shadowNormalBias=ct.normalBias,N.shadowRadius=ct.radius,N.shadowMapSize=ct.mapSize,s.spotShadow[R]=N,s.spotShadowMap[R]=lt,b++}R++}else if(W.isRectAreaLight){const tt=t.get(W);tt.color.copy(at).multiplyScalar(B),tt.halfWidth.set(W.width*.5,0,0),tt.halfHeight.set(0,W.height*.5,0),s.rectArea[P]=tt,P++}else if(W.isPointLight){const tt=t.get(W);if(tt.color.copy(W.color).multiplyScalar(W.intensity),tt.distance=W.distance,tt.decay=W.decay,W.castShadow){const ct=W.shadow,N=n.get(W);N.shadowIntensity=ct.intensity,N.shadowBias=ct.bias,N.shadowNormalBias=ct.normalBias,N.shadowRadius=ct.radius,N.shadowMapSize=ct.mapSize,N.shadowCameraNear=ct.camera.near,N.shadowCameraFar=ct.camera.far,s.pointShadow[M]=N,s.pointShadowMap[M]=lt,s.pointShadowMatrix[M]=W.shadow.matrix,U++}s.point[M]=tt,M++}else if(W.isHemisphereLight){const tt=t.get(W);tt.skyColor.copy(W.color).multiplyScalar(B),tt.groundColor.copy(W.groundColor).multiplyScalar(B),s.hemi[D]=tt,D++}}P>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=v;const X=s.hash;(X.sunLength!==S||X.directionalLength!==x||X.pointLength!==M||X.spotLength!==R||X.rectAreaLength!==P||X.hemiLength!==D||X.numSunShadows!==T||X.numDirectionalShadows!==I||X.numPointShadows!==U||X.numSpotShadows!==b||X.numSpotMaps!==L||X.numLightProbes!==F)&&(s.sun.length=S,s.directional.length=x,s.spot.length=R,s.rectArea.length=P,s.point.length=M,s.hemi.length=D,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=E,s.sunShadowCascade.length=E,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=U,s.pointShadowMap.length=U,s.pointShadowMatrix.length=U,s.spotShadow.length=b,s.spotShadowMap.length=b,s.spotLightMatrix.length=b+L-H,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=F,X.sunLength=S,X.directionalLength=x,X.pointLength=M,X.spotLength=R,X.rectAreaLength=P,X.hemiLength=D,X.numSunShadows=T,X.numDirectionalShadows=I,X.numPointShadows=U,X.numSpotShadows=b,X.numSpotMaps=L,X.numLightProbes=F,s.version=V3++)}function p(d,g){let _=0,v=0,S=0,T=0,E=0,x=0;const M=g.matrixWorldInverse;for(let R=0,P=d.length;R<P;R++){const D=d[R];if(D.isSunLight){const I=s.sun[_];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),_++}else if(D.isDirectionalLight){const I=s.directional[v];I.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(M),v++}else if(D.isSpotLight){const I=s.spot[T];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),I.direction.sub(o),I.direction.transformDirection(M),T++}else if(D.isRectAreaLight){const I=s.rectArea[E];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),c.identity(),u.copy(D.matrixWorld),u.premultiply(M),c.extractRotation(u),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),I.halfWidth.applyMatrix4(c),I.halfHeight.applyMatrix4(c),E++}else if(D.isPointLight){const I=s.point[S];I.position.setFromMatrixPosition(D.matrixWorld),I.position.applyMatrix4(M),S++}else if(D.isHemisphereLight){const I=s.hemi[x];I.direction.setFromMatrixPosition(D.matrixWorld),I.direction.transformDirection(M),x++}}}return{setup:f,setupView:p,state:s}}function jS(a){const t=new X3(a),n=[],s=[],o=[];function u(_){g.camera=_,n.length=0,s.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):n.push(_)}function f(_){s.push(_)}function p(){t.setup(n),o.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function d(_){t.setupView(n,_)}const g={lightsArray:n,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:p,setupLightsView:d,pushLight:c,pushShadow:f}}function W3(a){let t=new WeakMap;function n(o,u=0){const c=t.get(o);let f;return c===void 0?(f=new jS(a),t.set(o,[f])):u>=c.length?(f=new jS(a),c.push(f)):f=c[u],f}function s(){t=new WeakMap}return{get:n,dispose:s}}const q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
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
}`,Z3=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],K3=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],$S=new Ge,Hl=new k,dp=new k;function Q3(a,t,n){let s=new ru;const o=new Ft,u=new Ft,c=new on,f=new Y1,p=new sb,d={},g=n.maxTextureSize,_={[Tr]:ei,[ei]:Tr,[ti]:ti},v=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:q3,fragmentShader:Y3}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const T=new ai;T.setAttribute("position",new rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Xt(T,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let M=this.type;this.render=function(U,b,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;this.type===Ry&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ql);const H=a.getRenderTarget(),F=a.getActiveCubeFace(),X=a.getActiveMipmapLevel(),Y=a.state;Y.setBlending(is),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const rt=M!==this.type;rt&&b.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(at=>at.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,at=U.length;W<at;W++){const B=U[W],z=B.shadow;if(z===void 0){ie("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const lt=z.getFrameExtents();o.multiply(lt),u.copy(z.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(u.x=Math.floor(g/lt.x),o.x=u.x*lt.x,z.mapSize.x=u.x),o.y>g&&(u.y=Math.floor(g/lt.y),o.y=u.y*lt.y,z.mapSize.y=u.y));const tt=a.state.buffers.depth.getReversed();if(z.camera._reversedDepth=tt,z.map===null||rt===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Xl){if(B.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pn(o.x,o.y,{format:br,type:Mn,minFilter:Mi,magFilter:Mi,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Lo(o.x,o.y,aa),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ys,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Yn,z.map.depthTexture.magFilter=Yn}else B.isPointLight?(z.map=new Zm(o.x),z.map.depthTexture=new G1(o.x,Ta)):(z.map=new pn(o.x,o.y),z.map.depthTexture=new Lo(o.x,o.y,Ta)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ys,this.type===ql?(z.map.depthTexture.compareFunction=tt?D1:C1,z.map.depthTexture.minFilter=Mi,z.map.depthTexture.magFilter=Mi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Yn,z.map.depthTexture.magFilter=Yn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==o.x||z.map.height!==o.y)&&z.map.setSize(o.x,o.y);const ct=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,L);const N=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:L.layers;for(let j=0;j<ct;j++){const St=z.getCamera(j);if(B.isPointLight){const Q=z.camera,dt=z.matrix,yt=B.distance||Q.far;yt!==Q.far&&(Q.far=yt,Q.updateProjectionMatrix()),Hl.setFromMatrixPosition(B.matrixWorld),Q.position.copy(Hl),dp.copy(Q.position),dp.add(Z3[j]),Q.up.copy(K3[j]),Q.lookAt(dp),Q.updateMatrixWorld(),dt.makeTranslation(-Hl.x,-Hl.y,-Hl.z),$S.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix($S,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)a.setRenderTarget(z.map,j),a.clear();else{j===0&&(a.setRenderTarget(z.map),a.clear());const Q=z.getViewport(j);c.set(u.x*Q.x,u.y*Q.y,u.x*Q.z,u.y*Q.w),Y.viewport(c)}s=z.getFrustum(j),D(b,L,St,B,N,this.type)}z.isPointLightShadow!==!0&&this.type===Xl&&R(z,L),z.needsUpdate=!1}M=this.type,x.needsUpdate=!1,a.setRenderTarget(H,F,X)};function R(U,b){const L=t.update(E);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null?U.mapPass=new pn(o.x,o.y,{format:br,type:Mn}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),v.uniforms.shadow_pass.value=U.map.depthTexture,v.uniforms.resolution.value.set(U.map.width,U.map.height),v.uniforms.radius.value=U.radius,a.setRenderTarget(U.mapPass),a.clear(),a.renderBufferDirect(b,null,L,v,E,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value.set(U.map.width,U.map.height),S.uniforms.radius.value=U.radius,a.setRenderTarget(U.map),a.clear(),a.renderBufferDirect(b,null,L,S,E,null)}function P(U,b,L,H){let F=null;const X=L.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(X!==void 0)F=X;else if(F=L.isPointLight===!0?p:f,a.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const Y=F.uuid,rt=b.uuid;let W=d[Y];W===void 0&&(W={},d[Y]=W);let at=W[rt];at===void 0&&(at=F.clone(),W[rt]=at,b.addEventListener("dispose",I)),F=at}if(F.visible=b.visible,F.wireframe=b.wireframe,H===Xl?F.side=b.shadowSide!==null?b.shadowSide:b.side:F.side=b.shadowSide!==null?b.shadowSide:_[b.side],F.alphaMap=b.alphaMap,F.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,F.map=b.map,F.clipShadows=b.clipShadows,F.clippingPlanes=b.clippingPlanes,F.clipIntersection=b.clipIntersection,F.displacementMap=b.displacementMap,F.displacementScale=b.displacementScale,F.displacementBias=b.displacementBias,F.wireframeLinewidth=b.wireframeLinewidth,F.linewidth=b.linewidth,L.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const Y=a.properties.get(F);Y.light=L}return F}function D(U,b,L,H,F,X){if(U.visible===!1)return;if(U.layers.test(F)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&X===Xl)&&(!U.frustumCulled||U.intersectsFrustum(s))){U.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,U.matrixWorld);const W=t.update(U),at=U.material;if(Array.isArray(at)){const B=W.groups;for(let z=0,lt=B.length;z<lt;z++){const tt=B[z],ct=at[tt.materialIndex];if(ct&&ct.visible){const N=P(U,ct,H,X);U.onBeforeShadow(a,U,b,L,W,N,tt),a.renderBufferDirect(L,null,W,N,U,tt),U.onAfterShadow(a,U,b,L,W,N,tt)}}}else if(at.visible){const B=P(U,at,H,X);U.onBeforeShadow(a,U,b,L,W,B,null),a.renderBufferDirect(L,null,W,B,U,null),U.onAfterShadow(a,U,b,L,W,B,null)}}const rt=U.children;for(let W=0,at=rt.length;W<at;W++)D(rt[W],b,L,H,F,X)}function I(U){U.target.removeEventListener("dispose",I);for(const L in d){const H=d[L],F=U.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function J3(a,t){function n(){let G=!1;const mt=new on;let ht=null;const Ct=new on(0,0,0,0);return{setMask:function(wt){ht!==wt&&!G&&(a.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Lt,Zt,oe,Et){Et===!0&&(wt*=oe,Lt*=oe,Zt*=oe),mt.set(wt,Lt,Zt,oe),Ct.equals(mt)===!1&&(a.clearColor(wt,Lt,Zt,oe),Ct.copy(mt))},reset:function(){G=!1,ht=null,Ct.set(-1,0,0,0)}}}function s(){let G=!1,mt=!1,ht=null,Ct=null,wt=null;return{setReversed:function(Lt){if(mt!==Lt){const Zt=t.get("EXT_clip_control");Lt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),mt=Lt;const oe=wt;wt=null,this.setClear(oe)}},getReversed:function(){return mt},setTest:function(Lt){Lt?Rt(a.DEPTH_TEST):Wt(a.DEPTH_TEST)},setMask:function(Lt){ht!==Lt&&!G&&(a.depthMask(Lt),ht=Lt)},setFunc:function(Lt){if(mt&&(Lt=uT[Lt]),Ct!==Lt){switch(Lt){case wp:a.depthFunc(a.NEVER);break;case Rp:a.depthFunc(a.ALWAYS);break;case Cp:a.depthFunc(a.LESS);break;case eu:a.depthFunc(a.LEQUAL);break;case Dp:a.depthFunc(a.EQUAL);break;case Lp:a.depthFunc(a.GEQUAL);break;case Np:a.depthFunc(a.GREATER);break;case Up:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Ct=Lt}},setLocked:function(Lt){G=Lt},setClear:function(Lt){wt!==Lt&&(wt=Lt,mt&&(Lt=1-Lt),a.clearDepth(Lt))},reset:function(){G=!1,ht=null,Ct=null,wt=null,mt=!1}}}function o(){let G=!1,mt=null,ht=null,Ct=null,wt=null,Lt=null,Zt=null,oe=null,Et=null;return{setTest:function(Qt){G||(Qt?Rt(a.STENCIL_TEST):Wt(a.STENCIL_TEST))},setMask:function(Qt){mt!==Qt&&!G&&(a.stencilMask(Qt),mt=Qt)},setFunc:function(Qt,ce,It){(ht!==Qt||Ct!==ce||wt!==It)&&(a.stencilFunc(Qt,ce,It),ht=Qt,Ct=ce,wt=It)},setOp:function(Qt,ce,It){(Lt!==Qt||Zt!==ce||oe!==It)&&(a.stencilOp(Qt,ce,It),Lt=Qt,Zt=ce,oe=It)},setLocked:function(Qt){G=Qt},setClear:function(Qt){Et!==Qt&&(a.clearStencil(Qt),Et=Qt)},reset:function(){G=!1,mt=null,ht=null,Ct=null,wt=null,Lt=null,Zt=null,oe=null,Et=null}}}const u=new n,c=new s,f=new o;let p={};const d=new WeakMap;let g={},_={},v={},S=new WeakMap,T=[],E=null,x=!1,M=null,R=null,P=null,D=null,I=null,U=null,b=null,L=new te(0,0,0),H=0,F=!1,X=null,Y=null,rt=null,W=null,at=null;const B=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,lt=0;const tt=a.getParameter(a.VERSION);tt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),z=lt>=1):tt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),z=lt>=2);let ct=null,N={};const j=a.getParameter(a.SCISSOR_BOX),St=a.getParameter(a.VIEWPORT),Q=new on().fromArray(j),dt=new on().fromArray(St);function yt(G,mt,ht,Ct){const wt=new Uint8Array(4),Lt=a.createTexture();a.bindTexture(G,Lt),a.texParameteri(G,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(G,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Zt=0;Zt<ht;Zt++)G===a.TEXTURE_3D||G===a.TEXTURE_2D_ARRAY?a.texImage3D(mt,0,a.RGBA,1,1,Ct,0,a.RGBA,a.UNSIGNED_BYTE,wt):a.texImage2D(mt+Zt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,wt);return Lt}const At={};At[a.TEXTURE_2D]=yt(a.TEXTURE_2D,a.TEXTURE_2D,1),At[a.TEXTURE_CUBE_MAP]=yt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[a.TEXTURE_2D_ARRAY]=yt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),At[a.TEXTURE_3D]=yt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),f.setClear(0),Rt(a.DEPTH_TEST),c.setFunc(eu),Zn(!1),Je(Z_),Rt(a.CULL_FACE),mn(is);function Rt(G){g[G]!==!0&&(a.enable(G),g[G]=!0)}function Wt(G){g[G]!==!1&&(a.disable(G),g[G]=!1)}function Qe(G,mt){return v[G]!==mt?(a.bindFramebuffer(G,mt),v[G]=mt,G===a.DRAW_FRAMEBUFFER&&(v[a.FRAMEBUFFER]=mt),G===a.FRAMEBUFFER&&(v[a.DRAW_FRAMEBUFFER]=mt),!0):!1}function jt(G,mt){let ht=T,Ct=!1;if(G){ht=S.get(mt),ht===void 0&&(ht=[],S.set(mt,ht));const wt=G.textures;if(ht.length!==wt.length||ht[0]!==a.COLOR_ATTACHMENT0){for(let Lt=0,Zt=wt.length;Lt<Zt;Lt++)ht[Lt]=a.COLOR_ATTACHMENT0+Lt;ht.length=wt.length,Ct=!0}}else ht[0]!==a.BACK&&(ht[0]=a.BACK,Ct=!0);Ct&&a.drawBuffers(ht)}function we(G){return E!==G?(a.useProgram(G),E=G,!0):!1}const Ie={[yo]:a.FUNC_ADD,[Dy]:a.FUNC_SUBTRACT,[Ly]:a.FUNC_REVERSE_SUBTRACT};Ie[Ny]=a.MIN,Ie[Uy]=a.MAX;const ue={[Py]:a.ZERO,[Oy]:a.ONE,[Iy]:a.SRC_COLOR,[M1]:a.SRC_ALPHA,[Vy]:a.SRC_ALPHA_SATURATE,[Hy]:a.DST_COLOR,[zy]:a.DST_ALPHA,[By]:a.ONE_MINUS_SRC_COLOR,[x1]:a.ONE_MINUS_SRC_ALPHA,[Gy]:a.ONE_MINUS_DST_COLOR,[Fy]:a.ONE_MINUS_DST_ALPHA,[ky]:a.CONSTANT_COLOR,[Xy]:a.ONE_MINUS_CONSTANT_COLOR,[Wy]:a.CONSTANT_ALPHA,[qy]:a.ONE_MINUS_CONSTANT_ALPHA};function mn(G,mt,ht,Ct,wt,Lt,Zt,oe,Et,Qt){if(G===is){x===!0&&(Wt(a.BLEND),x=!1);return}if(x===!1&&(Rt(a.BLEND),x=!0),G!==Cy){if(G!==M||Qt!==F){if((R!==yo||I!==yo)&&(a.blendEquation(a.FUNC_ADD),R=yo,I=yo),Qt)switch(G){case Yl:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case lf:a.blendFunc(a.ONE,a.ONE);break;case K_:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Q_:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Ue("WebGLState: Invalid blending: ",G);break}else switch(G){case Yl:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case lf:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case K_:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Q_:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",G);break}P=null,D=null,U=null,b=null,L.set(0,0,0),H=0,M=G,F=Qt}return}wt=wt||mt,Lt=Lt||ht,Zt=Zt||Ct,(mt!==R||wt!==I)&&(a.blendEquationSeparate(Ie[mt],Ie[wt]),R=mt,I=wt),(ht!==P||Ct!==D||Lt!==U||Zt!==b)&&(a.blendFuncSeparate(ue[ht],ue[Ct],ue[Lt],ue[Zt]),P=ht,D=Ct,U=Lt,b=Zt),(oe.equals(L)===!1||Et!==H)&&(a.blendColor(oe.r,oe.g,oe.b,Et),L.copy(oe),H=Et),M=G,F=!1}function rn(G,mt){G.side===ti?Wt(a.CULL_FACE):Rt(a.CULL_FACE);let ht=G.side===ei;mt&&(ht=!ht),Zn(ht),G.blending===Yl&&G.transparent===!1?mn(is):mn(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),u.setMask(G.colorWrite);const Ct=G.stencilWrite;f.setTest(Ct),Ct&&(f.setMask(G.stencilWriteMask),f.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),f.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),un(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Rt(a.SAMPLE_ALPHA_TO_COVERAGE):Wt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Zn(G){X!==G&&(G?a.frontFace(a.CW):a.frontFace(a.CCW),X=G)}function Je(G){G!==Ay?(Rt(a.CULL_FACE),G!==Y&&(G===Z_?a.cullFace(a.BACK):G===wy?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Wt(a.CULL_FACE),Y=G}function ui(G){G!==rt&&(z&&a.lineWidth(G),rt=G)}function un(G,mt,ht){G?(Rt(a.POLYGON_OFFSET_FILL),(W!==mt||at!==ht)&&(W=mt,at=ht,c.getReversed()&&(mt=-mt,ht=-ht),a.polygonOffset(mt,ht))):Wt(a.POLYGON_OFFSET_FILL)}function Kn(G){G?Rt(a.SCISSOR_TEST):Wt(a.SCISSOR_TEST)}function ci(G){G===void 0&&(G=a.TEXTURE0+B-1),ct!==G&&(a.activeTexture(G),ct=G)}function fi(G,mt,ht){ht===void 0&&(ct===null?ht=a.TEXTURE0+B-1:ht=ct);let Ct=N[ht];Ct===void 0&&(Ct={type:void 0,texture:void 0},N[ht]=Ct),(Ct.type!==G||Ct.texture!==mt)&&(ct!==ht&&(a.activeTexture(ht),ct=ht),a.bindTexture(G,mt||At[G]),Ct.type=G,Ct.texture=mt)}function K(){const G=N[ct];G!==void 0&&G.type!==void 0&&(a.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function hi(){try{a.compressedTexImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Ye(){try{a.compressedTexImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Ze(){try{a.texSubImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Pt(){try{a.texSubImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function gn(){try{a.compressedTexSubImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function $t(){try{a.compressedTexSubImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function re(){try{a.texStorage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function O(){try{a.texStorage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function A(){try{a.texImage2D(...arguments)}catch(G){Ue("WebGLState:",G)}}function $(){try{a.texImage3D(...arguments)}catch(G){Ue("WebGLState:",G)}}function Tt(G){return _[G]!==void 0?_[G]:a.getParameter(G)}function pt(G,mt){_[G]!==mt&&(a.pixelStorei(G,mt),_[G]=mt)}function Nt(G){Q.equals(G)===!1&&(a.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function Ot(G){dt.equals(G)===!1&&(a.viewport(G.x,G.y,G.z,G.w),dt.copy(G))}function gt(G,mt){let ht=d.get(mt);ht===void 0&&(ht=new WeakMap,d.set(mt,ht));let Ct=ht.get(G);Ct===void 0&&(Ct=a.getUniformBlockIndex(mt,G.name),a.uniformBlockBinding(mt,Ct,Ct),ht.set(G,Ct))}function vt(G,mt,ht){const wt=d.get(mt).get(G);p[wt]!==ht&&(a.bindBufferBase(a.UNIFORM_BUFFER,wt,ht),p[wt]=ht)}function Dt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),c.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),g={},_={},ct=null,N={},v={},p={},S=new WeakMap,T=[],E=null,x=!1,M=null,R=null,P=null,D=null,I=null,U=null,b=null,L=new te(0,0,0),H=0,F=!1,X=null,Y=null,rt=null,W=null,at=null,Q.set(0,0,a.canvas.width,a.canvas.height),dt.set(0,0,a.canvas.width,a.canvas.height),u.reset(),c.reset(),f.reset()}return{buffers:{color:u,depth:c,stencil:f},enable:Rt,disable:Wt,bindFramebuffer:Qe,drawBuffers:jt,useProgram:we,setBlending:mn,setMaterial:rn,setFlipSided:Zn,setCullFace:Je,setLineWidth:ui,setPolygonOffset:un,setScissorTest:Kn,activeTexture:ci,bindTexture:fi,unbindTexture:K,compressedTexImage2D:hi,compressedTexImage3D:Ye,texImage2D:A,texImage3D:$,pixelStorei:pt,getParameter:Tt,updateUBOMapping:gt,uniformBlockBinding:vt,texStorage2D:re,texStorage3D:O,texSubImage2D:Ze,texSubImage3D:Pt,compressedTexSubImage2D:gn,compressedTexSubImage3D:$t,scissor:Nt,viewport:Ot,reset:Dt}}function j3(a,t,n,s,o,u,c){const f=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ft,g=new WeakMap,_=new Set;let v;const S=new WeakMap,T=new Set,E=new FinalizationRegistry(O=>T.delete(O));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(O,A){return x?new OffscreenCanvas(O,A):pf("canvas")}function R(O,A,$){let Tt=1;const pt=re(O);if((pt.width>$||pt.height>$)&&(Tt=$/Math.max(pt.width,pt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Nt=Math.floor(Tt*pt.width),Ot=Math.floor(Tt*pt.height);v===void 0&&(v=M(Nt,Ot));const gt=A?M(Nt,Ot):v;return gt.width=Nt,gt.height=Ot,gt.getContext("2d").drawImage(O,0,0,Nt,Ot),ie("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Nt+"x"+Ot+")."),gt}else return"data"in O&&ie("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),O;return O}function P(O){return O.generateMipmaps}function D(O){a.generateMipmap(O)}function I(O){return O.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?a.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function U(O,A,$,Tt,pt,Nt=!1){if(O!==null){if(a[O]!==void 0)return a[O];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ot;Tt&&(Ot=t.get("EXT_texture_norm16"),Ot||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=A;if(A===a.RED&&($===a.FLOAT&&(gt=a.R32F),$===a.HALF_FLOAT&&(gt=a.R16F),$===a.UNSIGNED_BYTE&&(gt=a.R8),$===a.UNSIGNED_SHORT&&Ot&&(gt=Ot.R16_EXT),$===a.SHORT&&Ot&&(gt=Ot.R16_SNORM_EXT)),A===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(gt=a.R8UI),$===a.UNSIGNED_SHORT&&(gt=a.R16UI),$===a.UNSIGNED_INT&&(gt=a.R32UI),$===a.BYTE&&(gt=a.R8I),$===a.SHORT&&(gt=a.R16I),$===a.INT&&(gt=a.R32I)),A===a.RG&&($===a.FLOAT&&(gt=a.RG32F),$===a.HALF_FLOAT&&(gt=a.RG16F),$===a.UNSIGNED_BYTE&&(gt=a.RG8),$===a.UNSIGNED_SHORT&&Ot&&(gt=Ot.RG16_EXT),$===a.SHORT&&Ot&&(gt=Ot.RG16_SNORM_EXT)),A===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(gt=a.RG8UI),$===a.UNSIGNED_SHORT&&(gt=a.RG16UI),$===a.UNSIGNED_INT&&(gt=a.RG32UI),$===a.BYTE&&(gt=a.RG8I),$===a.SHORT&&(gt=a.RG16I),$===a.INT&&(gt=a.RG32I)),A===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(gt=a.RGB8UI),$===a.UNSIGNED_SHORT&&(gt=a.RGB16UI),$===a.UNSIGNED_INT&&(gt=a.RGB32UI),$===a.BYTE&&(gt=a.RGB8I),$===a.SHORT&&(gt=a.RGB16I),$===a.INT&&(gt=a.RGB32I)),A===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(gt=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(gt=a.RGBA16UI),$===a.UNSIGNED_INT&&(gt=a.RGBA32UI),$===a.BYTE&&(gt=a.RGBA8I),$===a.SHORT&&(gt=a.RGBA16I),$===a.INT&&(gt=a.RGBA32I)),A===a.RGB&&($===a.UNSIGNED_SHORT&&Ot&&(gt=Ot.RGB16_EXT),$===a.SHORT&&Ot&&(gt=Ot.RGB16_SNORM_EXT),$===a.UNSIGNED_INT_5_9_9_9_REV&&(gt=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(gt=a.R11F_G11F_B10F)),A===a.RGBA){const vt=Nt?df:Se.getTransfer(pt);$===a.FLOAT&&(gt=a.RGBA32F),$===a.HALF_FLOAT&&(gt=a.RGBA16F),$===a.UNSIGNED_BYTE&&(gt=vt===Fe?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT&&Ot&&(gt=Ot.RGBA16_EXT),$===a.SHORT&&Ot&&(gt=Ot.RGBA16_SNORM_EXT),$===a.UNSIGNED_SHORT_4_4_4_4&&(gt=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(gt=a.RGB5_A1)}return(gt===a.R16F||gt===a.R32F||gt===a.RG16F||gt===a.RG32F||gt===a.RGBA16F||gt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function b(O,A){let $;return O?A===null||A===Ta||A===Do?$=a.DEPTH24_STENCIL8:A===aa?$=a.DEPTH32F_STENCIL8:A===iu&&($=a.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ta||A===Do?$=a.DEPTH_COMPONENT24:A===aa?$=a.DEPTH_COMPONENT32F:A===iu&&($=a.DEPTH_COMPONENT16),$}function L(O,A){return P(O)===!0||O.isFramebufferTexture&&O.minFilter!==Yn&&O.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function H(O){const A=new WeakRef(O);s.get(O).__ref=A,T.add(A),E.register(O,A,A)}function F(O){const A=s.get(O).__ref;A!==void 0&&(T.delete(A),E.unregister(A))}function X(O){rt(O.target)}function Y(O){W(O.target)}function rt(O){O.removeEventListener("dispose",X),F(O),B(O),O.isVideoTexture&&g.delete(O),O.isHTMLTexture&&_.delete(O)}function W(O){O.removeEventListener("dispose",Y),F(O),lt(O)}function at(){for(const O of T){const A=O.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):rt(A))}T.clear(),_.clear()}function B(O){const A=s.get(O);if(A.__webglInit===void 0)return;const $=O.source,Tt=S.get($);if(Tt){const pt=Tt[A.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&z(O),Object.keys(Tt).length===0&&S.delete($)}s.remove(O)}function z(O){const A=s.get(O);a.deleteTexture(A.__webglTexture);const $=O.source,Tt=S.get($);delete Tt[A.__cacheKey],c.memory.textures--}function lt(O){const A=s.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=O.depthTexture;if($&&$.renderTarget===O&&rt($),O.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(A.__webglFramebuffer[pt]))for(let Nt=0;Nt<A.__webglFramebuffer[pt].length;Nt++)a.deleteFramebuffer(A.__webglFramebuffer[pt][Nt]);else a.deleteFramebuffer(A.__webglFramebuffer[pt]);A.__webglDepthbuffer&&a.deleteRenderbuffer(A.__webglDepthbuffer[pt])}else{if(Array.isArray(A.__webglFramebuffer))for(let pt=0;pt<A.__webglFramebuffer.length;pt++)a.deleteFramebuffer(A.__webglFramebuffer[pt]);else a.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&a.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&a.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pt=0;pt<A.__webglColorRenderbuffer.length;pt++)A.__webglColorRenderbuffer[pt]&&a.deleteRenderbuffer(A.__webglColorRenderbuffer[pt]);A.__webglDepthRenderbuffer&&a.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Tt=O.textures;for(let pt=0,Nt=Tt.length;pt<Nt;pt++){const Ot=s.get(Tt[pt]);Ot.__webglTexture&&(a.deleteTexture(Ot.__webglTexture),c.memory.textures--),s.remove(Tt[pt])}s.remove(O)}let tt=0;function ct(){tt=0}function N(){return tt}function j(O){tt=O}function St(){const O=tt;return O>=o.maxTextures&&ie("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+o.maxTextures),tt+=1,O}function Q(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function dt(O,A){const $=s.get(O);if(O.isVideoTexture&&gn(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){const Tt=O.image;if(Tt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{rn($,O,A);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+A)}function yt(O,A){const $=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){rn($,O,A);return}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+A)}function At(O,A){const $=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){rn($,O,A);return}n.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+A)}function Rt(O,A){const $=s.get(O);if(O.version>0&&$.__version!==O.version){Zn($,O,A);return}n.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+A)}const Wt={[uf]:a.REPEAT,[es]:a.CLAMP_TO_EDGE,[Pp]:a.MIRRORED_REPEAT},Qe={[Yn]:a.NEAREST,[Ky]:a.NEAREST_MIPMAP_NEAREST,[Tc]:a.NEAREST_MIPMAP_LINEAR,[Mi]:a.LINEAR,[Bd]:a.LINEAR_MIPMAP_NEAREST,[ks]:a.LINEAR_MIPMAP_LINEAR},jt={[tT]:a.NEVER,[L1]:a.ALWAYS,[eT]:a.LESS,[C1]:a.LEQUAL,[nT]:a.EQUAL,[D1]:a.GEQUAL,[iT]:a.GREATER,[aT]:a.NOTEQUAL};function we(O,A){if(A.type===aa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mi||A.magFilter===Bd||A.magFilter===Tc||A.magFilter===ks||A.minFilter===Mi||A.minFilter===Bd||A.minFilter===Tc||A.minFilter===ks)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(O,a.TEXTURE_WRAP_S,Wt[A.wrapS]),a.texParameteri(O,a.TEXTURE_WRAP_T,Wt[A.wrapT]),(O===a.TEXTURE_3D||O===a.TEXTURE_2D_ARRAY)&&a.texParameteri(O,a.TEXTURE_WRAP_R,Wt[A.wrapR]),a.texParameteri(O,a.TEXTURE_MAG_FILTER,Qe[A.magFilter]),a.texParameteri(O,a.TEXTURE_MIN_FILTER,Qe[A.minFilter]),A.compareFunction&&(a.texParameteri(O,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(O,a.TEXTURE_COMPARE_FUNC,jt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Yn||A.minFilter!==Tc&&A.minFilter!==ks||A.type===aa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");a.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(O,A){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",X),H(A));const Tt=A.source;let pt=S.get(Tt);pt===void 0&&(pt={},S.set(Tt,pt));const Nt=Q(A);if(Nt!==O.__cacheKey){pt[Nt]===void 0&&(pt[Nt]={texture:a.createTexture(),usedTimes:0},c.memory.textures++,$=!0),pt[Nt].usedTimes++;const Ot=pt[O.__cacheKey];Ot!==void 0&&(pt[O.__cacheKey].usedTimes--,Ot.usedTimes===0&&z(A)),O.__cacheKey=Nt,O.__webglTexture=pt[Nt].texture}return $}function ue(O,A,$){return Math.floor(Math.floor(O/$)/A)}function mn(O,A,$,Tt){const Nt=O.updateRanges;if(Nt.length===0)n.texSubImage2D(a.TEXTURE_2D,0,0,0,A.width,A.height,$,Tt,A.data);else{Nt.sort((G,mt)=>G.start-mt.start);let Ot=0;for(let G=1;G<Nt.length;G++){const mt=Nt[Ot],ht=Nt[G],Ct=mt.start+mt.count,wt=ue(ht.start,A.width,4),Lt=ue(mt.start,A.width,4);ht.start<=Ct+1&&wt===Lt&&ue(ht.start+ht.count-1,A.width,4)===wt?mt.count=Math.max(mt.count,ht.start+ht.count-mt.start):(++Ot,Nt[Ot]=ht)}Nt.length=Ot+1;const gt=n.getParameter(a.UNPACK_ROW_LENGTH),vt=n.getParameter(a.UNPACK_SKIP_PIXELS),Dt=n.getParameter(a.UNPACK_SKIP_ROWS);n.pixelStorei(a.UNPACK_ROW_LENGTH,A.width);for(let G=0,mt=Nt.length;G<mt;G++){const ht=Nt[G],Ct=Math.floor(ht.start/4),wt=Math.ceil(ht.count/4),Lt=Ct%A.width,Zt=Math.floor(Ct/A.width),oe=wt,Et=1;n.pixelStorei(a.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(a.UNPACK_SKIP_ROWS,Zt),n.texSubImage2D(a.TEXTURE_2D,0,Lt,Zt,oe,Et,$,Tt,A.data)}O.clearUpdateRanges(),n.pixelStorei(a.UNPACK_ROW_LENGTH,gt),n.pixelStorei(a.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(a.UNPACK_SKIP_ROWS,Dt)}}function rn(O,A,$){let Tt=a.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Tt=a.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Tt=a.TEXTURE_3D);const pt=Ie(O,A),Nt=A.source;n.bindTexture(Tt,O.__webglTexture,a.TEXTURE0+$);const Ot=s.get(Nt);if(Nt.version!==Ot.__version||pt===!0){if(n.activeTexture(a.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Et=Se.getPrimaries(Se.workingColorSpace),Qt=A.colorSpace===Vs?null:Se.getPrimaries(A.colorSpace),ce=A.colorSpace===Vs||Et===Qt?a.NONE:a.BROWSER_DEFAULT_WEBGL;n.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}n.pixelStorei(a.UNPACK_ALIGNMENT,A.unpackAlignment);let vt=R(A.image,!1,o.maxTextureSize);vt=$t(A,vt);const Dt=u.convert(A.format,A.colorSpace),G=u.convert(A.type);let mt=U(A.internalFormat,Dt,G,A.normalized,A.colorSpace,A.isVideoTexture);we(Tt,A);let ht;const Ct=A.mipmaps,wt=A.isVideoTexture!==!0,Lt=Ot.__version===void 0||pt===!0,Zt=Nt.dataReady,oe=L(A,vt);if(A.isDepthTexture)mt=b(A.format===Xs,A.type),Lt&&(wt?n.texStorage2D(a.TEXTURE_2D,1,mt,vt.width,vt.height):n.texImage2D(a.TEXTURE_2D,0,mt,vt.width,vt.height,0,Dt,G,null));else if(A.isDataTexture)if(Ct.length>0){wt&&Lt&&n.texStorage2D(a.TEXTURE_2D,oe,mt,Ct[0].width,Ct[0].height);for(let Et=0,Qt=Ct.length;Et<Qt;Et++)ht=Ct[Et],wt?Zt&&n.texSubImage2D(a.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,G,ht.data):n.texImage2D(a.TEXTURE_2D,Et,mt,ht.width,ht.height,0,Dt,G,ht.data);A.generateMipmaps=!1}else wt?(Lt&&n.texStorage2D(a.TEXTURE_2D,oe,mt,vt.width,vt.height),Zt&&mn(A,vt,Dt,G)):n.texImage2D(a.TEXTURE_2D,0,mt,vt.width,vt.height,0,Dt,G,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){wt&&Lt&&n.texStorage3D(a.TEXTURE_2D_ARRAY,oe,mt,Ct[0].width,Ct[0].height,vt.depth);for(let Et=0,Qt=Ct.length;Et<Qt;Et++)if(ht=Ct[Et],A.format!==ya)if(Dt!==null)if(wt){if(Zt)if(A.layerUpdates.size>0){const ce=NS(ht.width,ht.height,A.format,A.type);for(const It of A.layerUpdates){const Re=ht.data.subarray(It*ce/ht.data.BYTES_PER_ELEMENT,(It+1)*ce/ht.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Et,0,0,It,ht.width,ht.height,1,Dt,Re)}}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,vt.depth,Dt,ht.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Et,mt,ht.width,ht.height,vt.depth,0,ht.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Zt&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,vt.depth,Dt,G,ht.data):n.texImage3D(a.TEXTURE_2D_ARRAY,Et,mt,ht.width,ht.height,vt.depth,0,Dt,G,ht.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{wt&&Lt&&n.texStorage2D(a.TEXTURE_2D,oe,mt,Ct[0].width,Ct[0].height);for(let Et=0,Qt=Ct.length;Et<Qt;Et++)ht=Ct[Et],A.format!==ya?Dt!==null?wt?Zt&&n.compressedTexSubImage2D(a.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,ht.data):n.compressedTexImage2D(a.TEXTURE_2D,Et,mt,ht.width,ht.height,0,ht.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Zt&&n.texSubImage2D(a.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,G,ht.data):n.texImage2D(a.TEXTURE_2D,Et,mt,ht.width,ht.height,0,Dt,G,ht.data)}else if(A.isDataArrayTexture)if(wt){if(Lt&&n.texStorage3D(a.TEXTURE_2D_ARRAY,oe,mt,vt.width,vt.height,vt.depth),Zt)if(A.layerUpdates.size>0){const Et=NS(vt.width,vt.height,A.format,A.type);for(const Qt of A.layerUpdates){const ce=vt.data.subarray(Qt*Et/vt.data.BYTES_PER_ELEMENT,(Qt+1)*Et/vt.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Qt,vt.width,vt.height,1,Dt,G,ce)}A.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Dt,G,vt.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,mt,vt.width,vt.height,vt.depth,0,Dt,G,vt.data);else if(A.isData3DTexture)wt?(Lt&&n.texStorage3D(a.TEXTURE_3D,oe,mt,vt.width,vt.height,vt.depth),Zt&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Dt,G,vt.data)):n.texImage3D(a.TEXTURE_3D,0,mt,vt.width,vt.height,vt.depth,0,Dt,G,vt.data);else if(A.isFramebufferTexture){if(Lt)if(wt)n.texStorage2D(a.TEXTURE_2D,oe,mt,vt.width,vt.height);else{let Et=vt.width,Qt=vt.height;for(let ce=0;ce<oe;ce++)n.texImage2D(a.TEXTURE_2D,ce,mt,Et,Qt,0,Dt,G,null),Et>>=1,Qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in a){const Et=a.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),vt.parentNode!==Et){Et.appendChild(vt),_.add(A),Et.onpaint=Qt=>{const ce=Qt.changedElements;for(const It of _)ce.includes(It.image)&&(It.needsUpdate=!0)},Et.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,vt);else{const ce=a.RGBA,It=a.RGBA,Re=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,ce,It,Re,vt)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(wt&&Lt){const Et=re(Ct[0]);n.texStorage2D(a.TEXTURE_2D,oe,mt,Et.width,Et.height)}for(let Et=0,Qt=Ct.length;Et<Qt;Et++)ht=Ct[Et],wt?Zt&&n.texSubImage2D(a.TEXTURE_2D,Et,0,0,Dt,G,ht):n.texImage2D(a.TEXTURE_2D,Et,mt,Dt,G,ht);A.generateMipmaps=!1}else if(wt){if(Lt){const Et=re(vt);n.texStorage2D(a.TEXTURE_2D,oe,mt,Et.width,Et.height)}Zt&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Dt,G,vt)}else n.texImage2D(a.TEXTURE_2D,0,mt,Dt,G,vt);P(A)&&A.mipmapsAutoUpdate===!0&&D(Tt),Ot.__version=Nt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Zn(O,A,$){if(A.image.length!==6)return;const Tt=Ie(O,A),pt=A.source;n.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+$);const Nt=s.get(pt);if(pt.version!==Nt.__version||Tt===!0){n.activeTexture(a.TEXTURE0+$);const Ot=Se.getPrimaries(Se.workingColorSpace),gt=A.colorSpace===Vs?null:Se.getPrimaries(A.colorSpace),vt=A.colorSpace===Vs||Ot===gt?a.NONE:a.BROWSER_DEFAULT_WEBGL;n.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(a.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Dt=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let It=0;It<6;It++)!Dt&&!G?mt[It]=R(A.image[It],!0,o.maxCubemapSize):mt[It]=G?A.image[It].image:A.image[It],mt[It]=$t(A,mt[It]);const ht=mt[0],Ct=u.convert(A.format,A.colorSpace),wt=u.convert(A.type);let Lt=U(A.internalFormat,Ct,wt,A.normalized,A.colorSpace);const Zt=A.isVideoTexture!==!0,oe=Nt.__version===void 0||Tt===!0,Et=pt.dataReady;let Qt=L(A,ht);we(a.TEXTURE_CUBE_MAP,A);let ce;if(A.isDepthTexture){if(Lt=b(A.format===Xs,A.type),oe)if(Zt)n.texStorage2D(a.TEXTURE_CUBE_MAP,1,Lt,ht.width,ht.height);else for(let It=0;It<6;It++)n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,ht.width,ht.height,0,Ct,wt,null)}else if(Dt){Zt&&oe&&n.texStorage2D(a.TEXTURE_CUBE_MAP,Qt,Lt,ht.width,ht.height);for(let It=0;It<6;It++){ce=mt[It].mipmaps;for(let Re=0;Re<ce.length;Re++){const cn=ce[Re];A.format!==ya?Ct!==null?Zt?Et&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re,0,0,cn.width,cn.height,Ct,cn.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re,Lt,cn.width,cn.height,0,cn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Et&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re,0,0,cn.width,cn.height,Ct,wt,cn.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re,Lt,cn.width,cn.height,0,Ct,wt,cn.data)}}}else{if(ce=A.mipmaps,Zt&&oe){ce.length>0&&Qt++;const It=re(mt[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,Qt,Lt,It.width,It.height)}for(let It=0;It<6;It++)if(G){Zt?Et&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,mt[It].width,mt[It].height,Ct,wt,mt[It].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,mt[It].width,mt[It].height,0,Ct,wt,mt[It].data);for(let Re=0;Re<ce.length;Re++){const Yi=ce[Re].image[It].image;Zt?Et&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re+1,0,0,Yi.width,Yi.height,Ct,wt,Yi.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re+1,Lt,Yi.width,Yi.height,0,Ct,wt,Yi.data)}}else{Zt?Et&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Ct,wt,mt[It]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,Ct,wt,mt[It]);for(let Re=0;Re<ce.length;Re++){const cn=ce[Re];Zt?Et&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re+1,0,0,Ct,wt,cn.image[It]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+It,Re+1,Lt,Ct,wt,cn.image[It])}}}P(A)&&A.mipmapsAutoUpdate===!0&&D(a.TEXTURE_CUBE_MAP),Nt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Je(O,A,$,Tt,pt,Nt){const Ot=u.convert($.format,$.colorSpace),gt=u.convert($.type),vt=U($.internalFormat,Ot,gt,$.normalized,$.colorSpace),Dt=s.get(A),G=s.get($);if(G.__renderTarget=A,!Dt.__hasExternalTextures){const mt=Math.max(1,A.width>>Nt),ht=Math.max(1,A.height>>Nt);pt===a.TEXTURE_3D||pt===a.TEXTURE_2D_ARRAY?n.texImage3D(pt,Nt,vt,mt,ht,A.depth,0,Ot,gt,null):n.texImage2D(pt,Nt,vt,mt,ht,0,Ot,gt,null)}n.bindFramebuffer(a.FRAMEBUFFER,O),Pt(A)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Tt,pt,G.__webglTexture,0,Ze(A)):(pt===a.TEXTURE_2D||pt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Tt,pt,G.__webglTexture,Nt),n.bindFramebuffer(a.FRAMEBUFFER,null)}function ui(O,A,$){if(a.bindRenderbuffer(a.RENDERBUFFER,O),A.depthBuffer){const Tt=A.depthTexture,pt=Tt&&Tt.isDepthTexture?Tt.type:null,Nt=b(A.stencilBuffer,pt),Ot=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Pt(A)?f.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ze(A),Nt,A.width,A.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ze(A),Nt,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,Nt,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ot,a.RENDERBUFFER,O)}else{const Tt=A.textures;for(let pt=0;pt<Tt.length;pt++){const Nt=Tt[pt],Ot=u.convert(Nt.format,Nt.colorSpace),gt=u.convert(Nt.type),vt=U(Nt.internalFormat,Ot,gt,Nt.normalized,Nt.colorSpace);Pt(A)?f.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ze(A),vt,A.width,A.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ze(A),vt,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,vt,A.width,A.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function un(O,A,$){const Tt=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(a.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=s.get(A.depthTexture);pt.__renderTarget=A;const Nt=Tt?A.depthTexture.image[0]:A.depthTexture.image;(!pt.__webglTexture||Nt.width!==A.width||Nt.height!==A.height)&&(Nt.width=A.width,Nt.height=A.height,A.depthTexture.needsUpdate=!0),Tt?Rt(A.depthTexture,0):dt(A.depthTexture,0);const Ot=pt.__webglTexture,gt=Ze(A),vt=Tt?a.TEXTURE_CUBE_MAP_POSITIVE_X+$:a.TEXTURE_2D,Dt=A.depthTexture.format===Xs?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ys)Pt(A)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Dt,vt,Ot,0,gt):a.framebufferTexture2D(a.FRAMEBUFFER,Dt,vt,Ot,0);else if(A.depthTexture.format===Xs)Pt(A)?f.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Dt,vt,Ot,0,gt):a.framebufferTexture2D(a.FRAMEBUFFER,Dt,vt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(O){const A=s.get(O),$=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const Tt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Tt){const pt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Tt.removeEventListener("dispose",pt)};Tt.addEventListener("dispose",pt),A.__depthDisposeCallback=pt}A.__boundDepthTexture=Tt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let Tt=0;Tt<6;Tt++)un(A.__webglFramebuffer[Tt],O,Tt);else O.texture.mipmaps.length>0?un(A.__webglFramebuffer[0],O,0):un(A.__webglFramebuffer,O,0);else if($){A.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(n.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[Tt]),A.__webglDepthbuffer[Tt]===void 0)A.__webglDepthbuffer[Tt]=a.createRenderbuffer(),ui(A.__webglDepthbuffer[Tt],O,!1);else{const pt=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer[Tt];a.bindRenderbuffer(a.RENDERBUFFER,Nt),a.framebufferRenderbuffer(a.FRAMEBUFFER,pt,a.RENDERBUFFER,Nt)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=a.createRenderbuffer(),ui(A.__webglDepthbuffer,O,!1);else{const pt=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Nt),a.framebufferRenderbuffer(a.FRAMEBUFFER,pt,a.RENDERBUFFER,Nt)}n.bindFramebuffer(a.FRAMEBUFFER,null)}function ci(O,A,$){const Tt=s.get(O);A!==void 0&&Je(Tt.__webglFramebuffer,O,O.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&Kn(O)}function fi(O){const A=O.texture,$=s.get(O),Tt=s.get(A);O.addEventListener("dispose",Y),H(O);const pt=O.textures,Nt=O.isWebGLCubeRenderTarget===!0,Ot=pt.length>1;if(Ot||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=a.createTexture()),Tt.__version=A.version,c.memory.textures++),Nt){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let vt=0;vt<A.mipmaps.length;vt++)$.__webglFramebuffer[gt][vt]=a.createFramebuffer()}else $.__webglFramebuffer[gt]=a.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)$.__webglFramebuffer[gt]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(Ot)for(let gt=0,vt=pt.length;gt<vt;gt++){const Dt=s.get(pt[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=a.createTexture(),c.memory.textures++)}if(O.samples>0&&Pt(O)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<pt.length;gt++){const vt=pt[gt];$.__webglColorRenderbuffer[gt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);const Dt=u.convert(vt.format,vt.colorSpace),G=u.convert(vt.type),mt=U(vt.internalFormat,Dt,G,vt.normalized,vt.colorSpace,O.isXRRenderTarget===!0),ht=Ze(O);a.renderbufferStorageMultisample(a.RENDERBUFFER,ht,mt,O.width,O.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}a.bindRenderbuffer(a.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),ui($.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Nt){n.bindTexture(a.TEXTURE_CUBE_MAP,Tt.__webglTexture),we(a.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)Je($.__webglFramebuffer[gt][vt],O,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,vt);else Je($.__webglFramebuffer[gt],O,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);P(A)?D(a.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(Ot){for(let gt=0,vt=pt.length;gt<vt;gt++){const Dt=pt[gt],G=s.get(Dt);let mt=a.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(mt=O.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(mt,G.__webglTexture),we(mt,Dt),Je($.__webglFramebuffer,O,Dt,a.COLOR_ATTACHMENT0+gt,mt,0),P(Dt)&&D(mt)}n.unbindTexture()}else{let gt=a.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(gt=O.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(gt,Tt.__webglTexture),we(gt,A),A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)Je($.__webglFramebuffer[vt],O,A,a.COLOR_ATTACHMENT0,gt,vt);else Je($.__webglFramebuffer,O,A,a.COLOR_ATTACHMENT0,gt,0);P(A)?D(gt):A.mipmaps.length>0&&a.texParameteri(gt,a.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&Kn(O)}function K(O){const A=O.textures;for(let $=0,Tt=A.length;$<Tt;$++){const pt=A[$];if(P(pt)&&pt.mipmapsAutoUpdate===!0){const Nt=I(O),Ot=s.get(pt).__webglTexture;n.bindTexture(Nt,Ot),D(Nt),n.unbindTexture()}}}const hi=[];function Ye(O){if(O.samples>0){if(Pt(O)===!1){const A=O.textures,$=O.width,Tt=O.height;let pt=a.COLOR_BUFFER_BIT;const Nt=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ot=s.get(O),gt=A.length>1;if(gt)for(let Dt=0;Dt<A.length;Dt++)n.bindFramebuffer(a.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Dt,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,Ot.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Dt,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(pt|=a.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(pt|=a.STENCIL_BUFFER_BIT)),gt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const G=s.get(A[Dt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,G,0)}a.blitFramebuffer(0,0,$,Tt,0,0,$,Tt,pt,a.NEAREST),p===!0&&(hi.length=0,hi.push(a.COLOR_ATTACHMENT0+Dt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&hi.push(Nt),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,hi))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<A.length;Dt++){n.bindFramebuffer(a.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Dt,a.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const G=s.get(A[Dt]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,Ot.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Dt,a.TEXTURE_2D,G,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&p){const A=O.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[A])}}}function Ze(O){return Math.min(o.maxSamples,O.samples)}function Pt(O){const A=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gn(O){const A=c.render.frame;g.get(O)!==A&&(g.set(O,A),O.update())}function $t(O,A){const $=O.colorSpace,Tt=O.format,pt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==au&&$!==Vs&&(Se.getTransfer($)===Fe?(Tt!==ya||pt!==Li)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",$)),A}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(d.width=O.naturalWidth||O.width,d.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(d.width=O.displayWidth,d.height=O.displayHeight):(d.width=O.width,d.height=O.height),d}this.allocateTextureUnit=St,this.resetTextureUnits=ct,this.getTextureUnits=N,this.setTextureUnits=j,this.setTexture2D=dt,this.setTexture2DArray=yt,this.setTexture3D=At,this.setTextureCube=Rt,this.rebindTextures=ci,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Pt,this.dispose=at}function $3(a,t){function n(s,o=Vs){let u;const c=Se.getTransfer(o);if(s===Li)return a.UNSIGNED_BYTE;if(s===Dm)return a.UNSIGNED_SHORT_4_4_4_4;if(s===Lm)return a.UNSIGNED_SHORT_5_5_5_1;if(s===E1)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===A1)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===T1)return a.BYTE;if(s===b1)return a.SHORT;if(s===iu)return a.UNSIGNED_SHORT;if(s===Cm)return a.INT;if(s===Ta)return a.UNSIGNED_INT;if(s===aa)return a.FLOAT;if(s===Mn)return a.HALF_FLOAT;if(s===w1)return a.ALPHA;if(s===R1)return a.RGB;if(s===ya)return a.RGBA;if(s===Ys)return a.DEPTH_COMPONENT;if(s===Xs)return a.DEPTH_STENCIL;if(s===Nm)return a.RED;if(s===Um)return a.RED_INTEGER;if(s===br)return a.RG;if(s===Pm)return a.RG_INTEGER;if(s===Om)return a.RGBA_INTEGER;if(s===tf||s===ef||s===nf||s===af)if(c===Fe)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===tf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ef)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===nf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===af)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===tf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ef)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===nf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===af)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Op||s===Ip||s===Bp||s===zp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Op)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ip)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Bp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===zp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Fp||s===Hp||s===Gp||s===Vp||s===kp||s===cf||s===Xp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Fp||s===Hp)return c===Fe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Gp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Vp)return u.COMPRESSED_R11_EAC;if(s===kp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===cf)return u.COMPRESSED_RG11_EAC;if(s===Xp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Wp||s===qp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===jp||s===$p||s===tm||s===em||s===nm||s===im||s===am)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Wp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===qp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Yp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Zp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Jp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===jp)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===$p)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===tm)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===em)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===nm)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===im)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===am)return c===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===sm||s===rm||s===om)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===sm)return c===Fe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===rm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===om)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===lm||s===um||s===ff||s===cm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===lm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===um)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===ff)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Do?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:n}}const tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ew=`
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

}`;class nw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const s=new V1(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,s=new Fn({vertexShader:tw,fragmentShader:ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xt(new ln(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iw extends Er{constructor(t,n){super();const s=this;let o=null,u=1,c=null,f="local-floor",p=1,d=null,g=null,_=null,v=null,S=null,T=null;const E=typeof XRWebGLBinding<"u",x=new nw,M={},R=n.getContextAttributes();let P=null,D=null;const I=[],U=[],b=new Ft;let L=null,H=null;const F=new li;F.viewport=new on;const X=new li;X.viewport=new on;const Y=[F,X],rt=new hb;let W=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=I[Q];return dt===void 0&&(dt=new qd,I[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=I[Q];return dt===void 0&&(dt=new qd,I[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=I[Q];return dt===void 0&&(dt=new qd,I[Q]=dt),dt.getHandSpace()};function B(Q){const dt=U.indexOf(Q.inputSource);if(dt===-1)return;const yt=I[dt];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,d||c),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",lt);for(let Q=0;Q<I.length;Q++){const dt=U[Q];dt!==null&&(U[Q]=null,I[Q].disconnect(dt))}W=null,at=null,x.reset();for(const Q in M)delete M[Q];if(t.setRenderTarget(P),S=null,v=null,_=null,o=null,D=null,St.stop(),s.isPresenting=!1,t.setPixelRatio(L),t.setSize(b.width,b.height,!1),H!==null){const Q=H.camera;Q.fov=H.fov,Q.zoom=H.zoom,Q.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){u=Q,s.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){f=Q,s.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(Q){if(o=Q,o!==null){if(P=t.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",z),o.addEventListener("inputsourceschange",lt),R.xrCompatible!==!0&&await n.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(b),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,At=null,Rt=null;R.depth&&(Rt=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,yt=R.stencil?Xs:Ys,At=R.stencil?Do:Ta);const Wt={colorFormat:n.RGBA8,depthFormat:Rt,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(Wt),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),D=new pn(v.textureWidth,v.textureHeight,{format:ya,type:Li,depthTexture:new Lo(v.textureWidth,v.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const yt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(o,n,yt),o.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new pn(S.framebufferWidth,S.framebufferHeight,{format:ya,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),d=null,c=await o.requestReferenceSpace(f),St.setContext(o),St.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(Q){for(let dt=0;dt<Q.removed.length;dt++){const yt=Q.removed[dt],At=U.indexOf(yt);At>=0&&(U[At]=null,I[At].disconnect(yt))}for(let dt=0;dt<Q.added.length;dt++){const yt=Q.added[dt];let At=U.indexOf(yt);if(At===-1){for(let Wt=0;Wt<I.length;Wt++)if(Wt>=U.length){U.push(yt),At=Wt;break}else if(U[Wt]===null){U[Wt]=yt,At=Wt;break}if(At===-1)break}const Rt=I[At];Rt&&Rt.connect(yt)}}function tt(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(o===null)return;let dt=Q.near,yt=Q.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),rt.near=X.near=F.near=dt,rt.far=X.far=F.far=yt,(W!==rt.near||at!==rt.far)&&(o.updateRenderState({depthNear:rt.near,depthFar:rt.far}),W=rt.near,at=rt.far),rt.layers.mask=Q.layers.mask|6,F.layers.mask=rt.layers.mask&-5,X.layers.mask=rt.layers.mask&-3;const At=Q.parent,Rt=rt.cameras;tt(rt,At);for(let Wt=0;Wt<Rt.length;Wt++)tt(Rt[Wt],At);rt.projectionMatrix.copy(F.projectionMatrix),rt.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&Q.isPerspectiveCamera&&(H={camera:Q,fov:Q.fov,zoom:Q.zoom}),ct(Q,rt,At)};function ct(Q,dt,yt){yt===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(Q){p=Q,v!==null&&(v.fixedFoveation=Q),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(rt)},this.getCameraTexture=function(Q){return M[Q]};let N=null;function j(Q,dt){if(g=dt.getViewerPose(d||c),T=dt,g!==null){const yt=g.views;S!==null&&(t.setRenderTargetFramebuffer(D,S.framebuffer),t.setRenderTarget(D));let At=!1;yt.length!==rt.cameras.length&&(rt.cameras.length=0,At=!0);for(let jt=0;jt<yt.length;jt++){const we=yt[jt];let Ie=null;if(S!==null)Ie=S.getViewport(we);else{const mn=_.getViewSubImage(v,we);Ie=mn.viewport,jt===0&&(t.setRenderTargetTextures(D,mn.colorTexture,mn.depthStencilTexture),t.setRenderTarget(D))}let ue=Y[jt];ue===void 0&&(ue=new li,ue.layers.enable(jt),ue.viewport=new on,Y[jt]=ue),ue.matrix.fromArray(we.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(we.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),jt===0&&(rt.matrix.copy(ue.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),At===!0&&rt.cameras.push(ue)}const Rt=o.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){_=s.getBinding();const jt=_.getDepthInformation(yt[0]);jt&&jt.isValid&&jt.texture&&x.init(jt,o.renderState)}if(Rt&&Rt.includes("camera-access")&&E){t.state.unbindTexture(),_=s.getBinding();for(let jt=0;jt<yt.length;jt++){const we=yt[jt].camera;if(we){let Ie=M[we];Ie||(Ie=new V1,M[we]=Ie);const ue=_.getCameraImage(we);Ie.sourceTexture=ue}}}}for(let yt=0;yt<I.length;yt++){const At=U[yt],Rt=I[yt];At!==null&&Rt!==void 0&&Rt.update(At,dt,d||c)}N&&N(Q,dt),dt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:dt}),T=null}const St=new Q1;St.setAnimationLoop(j),this.setAnimationLoop=function(Q){N=Q},this.dispose=function(){}}}const aw=new Ge,rM=new le;rM.set(-1,0,0,0,1,0,0,0,1);function sw(a,t){function n(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,W1(a)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function o(x,M,R,P,D){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(x,M):M.isMeshLambertMaterial?(u(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(x,M),_(x,M)):M.isMeshPhongMaterial?(u(x,M),g(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(x,M),v(x,M),M.isMeshPhysicalMaterial&&S(x,M,D)):M.isMeshMatcapMaterial?(u(x,M),T(x,M)):M.isMeshDepthMaterial?u(x,M):M.isMeshDistanceMaterial?(u(x,M),E(x,M)):M.isMeshNormalMaterial?u(x,M):M.isLineBasicMaterial?(c(x,M),M.isLineDashedMaterial&&f(x,M)):M.isPointsMaterial?p(x,M,R,P):M.isSpriteMaterial?d(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,n(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,n(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,n(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===ei&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,n(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===ei&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,n(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,n(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,n(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const R=t.get(M),P=R.envMap,D=R.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(aw.makeRotationFromEuler(D)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(rM),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,n(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,n(M.aoMap,x.aoMapTransform))}function c(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,n(M.map,x.mapTransform))}function f(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function p(x,M,R,P){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*R,x.scale.value=P*.5,M.map&&(x.map.value=M.map,n(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,n(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function d(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,n(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,n(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function g(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function v(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,n(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,n(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function S(x,M,R){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,n(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,n(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,n(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,n(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,n(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,n(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ei&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,n(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,n(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=R.texture,x.transmissionSamplerSize.value.set(R.width,R.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,n(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,n(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,n(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,n(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,n(M.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,M){M.matcap&&(x.matcap.value=M.matcap)}function E(x,M){const R=t.get(M).light;x.referencePosition.value.setFromMatrixPosition(R.matrixWorld),x.nearDistance.value=R.shadow.camera.near,x.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function rw(a,t,n,s){let o={},u={};function c(R,P){const D=P.program;s.uniformBlockBinding(R,D,o[R.id])}function f(R,P){let D=o[R.id];D===void 0&&(T(R),D=p(R),o[R.id]=D,R.addEventListener("dispose",x));const I=P.program;s.updateUBOMapping(R,I);const U=t.render.frame;u[R.id]!==U&&(d(R),u[R.id]=U)}function p(R){const P=a.createBuffer(),D=R.__size,I=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,P),a.bufferData(a.UNIFORM_BUFFER,D,I),a.bindBuffer(a.UNIFORM_BUFFER,null),P}function d(R){const P=o[R.id],D=R.uniforms,I=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,P);for(let U=0,b=D.length;U<b;U++){const L=D[U];if(Array.isArray(L))for(let H=0,F=L.length;H<F;H++)g(L[H],U,H,I);else g(L,U,0,I)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function g(R,P,D,I){if(v(R,P,D,I)===!0){const U=R.__offset,b=R.value;if(Array.isArray(b)){let L=0;for(let H=0;H<b.length;H++){const F=b[H],X=E(F,!0);_(F,R.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,R.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,U,R.__data)}}function _(R,P,D){typeof R=="number"||typeof R=="boolean"?P[D]=R:R.isMatrix3?(P[D]=R.elements[0],P[D+1]=R.elements[1],P[D+2]=R.elements[2],P[D+3]=0,P[D+4]=R.elements[3],P[D+5]=R.elements[4],P[D+6]=R.elements[5],P[D+7]=0,P[D+8]=R.elements[6],P[D+9]=R.elements[7],P[D+10]=R.elements[8],P[D+11]=0):ArrayBuffer.isView(R)?P.set(R.subarray(0,P.length-D),D):R.toArray(P,D)}function v(R,P,D,I){const U=R.value,b=P+"_"+D;if(Array.isArray(U)){I[b]===void 0&&(I[b]=[]);const L=I[b];let H=!1;for(let F=0;F<U.length;F++)S(U[F],L,F)===!0&&(H=!0);return H}return S(U,I,b)}function S(R,P,D){if(P[D]===void 0)return typeof R=="number"||typeof R=="boolean"?P[D]=R:ArrayBuffer.isView(R)?P[D]=R.slice():P[D]=R.clone(),!0;{const I=P[D];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[D]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(I.equals(R)===!1)return I.copy(R),!0}}return!1}function T(R){const P=R.uniforms;let D=0;const I=16;for(let b=0,L=P.length;b<L;b++){const H=Array.isArray(P[b])?P[b]:[P[b]];for(let F=0,X=H.length;F<X;F++){const Y=H[F],rt=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(P[b])||Array.isArray(Y.value);let at=D;for(let z=0,lt=rt.length;z<lt;z++){const tt=rt[z],ct=E(tt,W),N=D%I,j=N%ct.boundary,St=N+j;D+=j,St!==0&&I-St<ct.storage&&(D+=I-St),z===0&&(at=D),D+=ct.storage}const B=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new B((D-at)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=at}}const U=D%I;return U>0&&(D+=I-U),R.__size=D,R.__cache={},this}function E(R,P){const D={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(D.boundary=4,D.storage=4):R.isVector2?(D.boundary=8,D.storage=8):R.isVector3||R.isColor?(D.boundary=16,D.storage=12):R.isVector4?(D.boundary=16,D.storage=16):R.isMatrix3?(D.boundary=16,D.storage=48):R.isMatrix4?(D.boundary=16,D.storage=64):R.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(D.boundary=16,D.storage=R.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",R),P===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function x(R){const P=R.target;P.removeEventListener("dispose",x),a.deleteBuffer(o[P.id]),delete o[P.id],delete u[P.id]}function M(){for(const R in o)a.deleteBuffer(o[R]);o={},u={}}return{bind:c,update:f,dispose:M}}const ow=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ga=null;function lw(){return ga===null&&(ga=new z1(ow,16,16,br,Mn),ga.name="DFG_LUT",ga.minFilter=Mi,ga.magFilter=Mi,ga.wrapS=es,ga.wrapT=es,ga.generateMipmaps=!1,ga.needsUpdate=!0),ga}class uw{constructor(t={}){const{canvas:n=oT(),context:s=null,depth:o=!0,stencil:u=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:S=Li}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=c;const E=S,x=new Set([Om,Pm,Um]),M=new Set([Li,Ta,iu,Do,Dm,Lm]),R=new Uint32Array(4),P=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let I=null,U=null;const b=[],L=[];let H=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let X=!1,Y=null,rt=null,W=null,at=null;this._outputColorSpace=Wi;let B=0,z=0,lt=null,tt=-1,ct=null;const N=new on,j=new on;let St=null;const Q=new te(0);let dt=0,yt=n.width,At=n.height,Rt=1,Wt=null,Qe=null;const jt=new on(0,0,yt,At),we=new on(0,0,yt,At);let Ie=!1;const ue=new ru,mn=new Hm;let rn=!1,Zn=!1;const Je=new Ge,ui=new k,un=new on,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ci=!1;function fi(){return lt===null?Rt:1}let K=s;function hi(w,q){return n.getContext(w,q)}let Ye,Ze,Pt,gn,$t,re,O,A,$,Tt,pt,Nt,Ot,gt,vt,Dt,G,mt,ht,Ct,wt,Lt,Zt;try{const w={alpha:!0,depth:o,stencil:u,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${xm}`),n.addEventListener("webglcontextlost",Qt,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",It,!1),K===null){const q="webgl2";if(K=hi(q,w),K===null)throw hi(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(w){throw n.removeEventListener("webglcontextlost",Qt,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",It,!1),Ue("WebGLRenderer: "+w.message),w}function oe(){Ye=new hA(K),Ye.init(),wt=new $3(K,Ye),Ze=new eA(K,Ye,t,wt),Pt=new J3(K,Ye),Ze.reversedDepthBuffer&&v&&Pt.buffers.depth.setReversed(!0),rt=K.createFramebuffer(),W=K.createFramebuffer(),at=K.createFramebuffer(),gn=new mA(K),$t=new B3,re=new j3(K,Ye,Pt,$t,Ze,wt,gn),O=new fA(F),A=new vb(K),Lt=new $2(K,A),$=new dA(K,A,gn,Lt),Tt=new vA(K,$,A,Lt,gn),mt=new gA(K,Ze,re),vt=new nA($t),pt=new I3(F,O,Ye,Ze,Lt,vt),Nt=new sw(F,$t),Ot=new F3,gt=new W3(Ye),G=new j2(F,O,Pt,Tt,T,p),Dt=new Q3(F,Tt,Ze),Zt=new rw(K,gn,Ze,Pt),ht=new tA(K,Ye,gn),Ct=new pA(K,Ye,gn),gn.programs=pt.programs,F.capabilities=Ze,F.extensions=Ye,F.properties=$t,F.renderLists=Ot,F.shadowMap=Dt,F.state=Pt,F.info=gn}E!==Li&&(H=new SA(E,n.width,n.height,f,o,u));const Et=new iw(F,K);this.xr=Et,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(w){w!==void 0&&(Rt=w,this.setSize(yt,At,!1))},this.getSize=function(w){return w.set(yt,At)},this.setSize=function(w,q,ut=!0){if(Et.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=w,At=q,n.width=Math.floor(w*Rt),n.height=Math.floor(q*Rt),ut===!0&&(n.style.width=w+"px",n.style.height=q+"px"),H!==null&&H.setSize(n.width,n.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(yt*Rt,At*Rt).floor()},this.setDrawingBufferSize=function(w,q,ut){yt=w,At=q,Rt=ut,n.width=Math.floor(w*ut),n.height=Math.floor(q*ut),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(E===Li){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(jt)},this.setViewport=function(w,q,ut,et){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,q,ut,et),Pt.viewport(N.copy(jt).multiplyScalar(fi()).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,q,ut,et){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,q,ut,et),Pt.scissor(j.copy(we).multiplyScalar(fi()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(w){Pt.setScissorTest(Ie=w)},this.setOpaqueSort=function(w){Wt=w},this.setTransparentSort=function(w){Qe=w},this.getClearColor=function(w){return w.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,ut=!0){let et=0;if(w){let nt=!1;if(lt!==null){const Ut=lt.texture.format;nt=x.has(Ut)}if(nt){const Ut=lt.texture.type,Gt=M.has(Ut),bt=G.getClearColor(),zt=G.getClearAlpha(),Yt=bt.r,ae=bt.g,me=bt.b;Gt?(R[0]=Yt,R[1]=ae,R[2]=me,R[3]=zt,K.clearBufferuiv(K.COLOR,0,R)):(P[0]=Yt,P[1]=ae,P[2]=me,P[3]=zt,K.clearBufferiv(K.COLOR,0,P))}else et|=K.COLOR_BUFFER_BIT}q&&(et|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(et|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&K.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Y=w},this.dispose=function(){n.removeEventListener("webglcontextlost",Qt,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",It,!1),G.dispose(),Ot.dispose(),gt.dispose(),re.dispose(),$t.dispose(),O.dispose(),Tt.dispose(),$.dispose(),Lt.dispose(),Zt.dispose(),pt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Gn),Et.removeEventListener("sessionend",Ea),Zi.stop()};function Qt(w){w.preventDefault(),$_("WebGLRenderer: Context Lost."),X=!0}function ce(){$_("WebGLRenderer: Context Restored."),X=!1;const w=gn.autoReset,q=Dt.enabled,ut=Dt.autoUpdate,et=Dt.needsUpdate,nt=Dt.type;oe(),gn.autoReset=w,Dt.enabled=q,Dt.autoUpdate=ut,Dt.needsUpdate=et,Dt.type=nt}function It(w){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Re(w){const q=w.target;q.removeEventListener("dispose",Re),cn(q)}function cn(w){Yi(w),$t.remove(w)}function Yi(w){const q=$t.get(w).programs;q!==void 0&&(q.forEach(function(ut){pt.releaseProgram(ut)}),w.isShaderMaterial&&pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ut,et,nt,Ut){q===null&&(q=Kn);const Gt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,bt=du(w,q,ut,et,nt);Pt.setMaterial(et,Gt);let zt=ut.index,Yt=1;if(et.wireframe===!0){if(zt=$.getWireframeAttribute(ut),zt===void 0)return;Yt=2}const ae=ut.drawRange,me=ut.attributes.position;let kt=ae.start*Yt,ge=(ae.start+ae.count)*Yt;Ut!==null&&(kt=Math.max(kt,Ut.start*Yt),ge=Math.min(ge,(Ut.start+Ut.count)*Yt)),zt!==null?(kt=Math.max(kt,0),ge=Math.min(ge,zt.count)):me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,me.count));const Ce=ge-kt;if(Ce<0||Ce===1/0)return;Lt.setup(nt,et,bt,ut,zt);let Be,ze=ht;if(zt!==null&&(Be=A.get(zt),ze=Ct,ze.setIndex(Be)),nt.isMesh)et.wireframe===!0?(Pt.setLineWidth(et.wireframeLinewidth*fi()),ze.setMode(K.LINES)):ze.setMode(K.TRIANGLES);else if(nt.isLine){let Tn=et.linewidth;Tn===void 0&&(Tn=1),Pt.setLineWidth(Tn*fi()),nt.isLineSegments?ze.setMode(K.LINES):nt.isLineLoop?ze.setMode(K.LINE_LOOP):ze.setMode(K.LINE_STRIP)}else nt.isPoints?ze.setMode(K.POINTS):nt.isSprite&&ze.setMode(K.TRIANGLES);if(nt.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))ze.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Tn=nt._multiDrawStarts,Vt=nt._multiDrawCounts,On=nt._multiDrawCount,Ae=zt?A.get(zt).bytesPerElement:1,di=$t.get(et).currentProgram.getUniforms();for(let In=0;In<On;In++)di.setValue(K,"_gl_DrawID",In),ze.render(Tn[In]/Ae,Vt[In])}else if(nt.isInstancedMesh)ze.renderInstances(kt,Ce,nt.count);else if(ut.isInstancedBufferGeometry){const Tn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Vt=Math.min(ut.instanceCount,Tn);ze.renderInstances(kt,Ce,Vt)}else ze.render(kt,Ce)};function Go(w,q,ut,et){Y!==null&&w.isNodeMaterial&&Y.setObject(et,w),rn===!0&&vt.setState(w,ut,!1),w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=ei,w.needsUpdate=!0,Ui(w,q,et),w.side=Tr,w.needsUpdate=!0,Ui(w,q,et),w.side=ti):Ui(w,q,et)}this.compile=function(w,q,ut=null){ut===null&&(ut=w),Y!==null&&Y.renderStart(w,q,ut),U=gt.get(ut),U.init(q),L.push(U),ut.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(U.pushLight(nt),nt.castShadow&&U.pushShadow(nt))}),w!==ut&&w.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(U.pushLight(nt),nt.castShadow&&U.pushShadow(nt))}),U.setupLights(),Y!==null&&Y.updateLights(U.state.lightsArray),Zn=this.localClippingEnabled,rn=vt.init(this.clippingPlanes,Zn),rn===!0&&vt.setGlobalState(this.clippingPlanes,q),Y!==null&&Dt.render(U.state.shadowsArray,ut,q);const et=new Set;return w.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Ut=nt.material;if(Ut)if(Array.isArray(Ut))for(let Gt=0;Gt<Ut.length;Gt++){const bt=Ut[Gt];Go(bt,ut,q,nt),et.add(bt)}else Go(Ut,ut,q,nt),et.add(Ut)}),U=L.pop(),Y!==null&&Y.renderEnd(),et},this.compileAsync=function(w,q,ut=null){const et=this.compile(w,q,ut);return new Promise(nt=>{function Ut(){if(et.forEach(function(Gt){const zt=$t.get(Gt).currentProgram;(zt===void 0||zt.isReady())&&et.delete(Gt)}),et.size===0){nt(w);return}setTimeout(Ut,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ni=null;function Dn(w){Ni&&Ni(w)}function Gn(){Zi.stop()}function Ea(){Zi.start()}const Zi=new Q1;Zi.setAnimationLoop(Dn),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Ni=w,Et.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},Et.addEventListener("sessionstart",Gn),Et.addEventListener("sessionend",Ea),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(w,q);const ut=Et.enabled===!0&&Et.isPresenting===!0,et=H!==null&&(lt===null||ut)&&H.begin(F,lt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(q),q=Et.getCamera()),w.isScene===!0&&w.onBeforeRender(F,w,q,lt),U=gt.get(w,L.length),U.init(q),U.state.textureUnits=re.getTextureUnits(),L.push(U),Je.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?mn.setFromArrayCamera(q):ue.setFromProjectionMatrix(Je,sa,q.reversedDepth),Zn=this.localClippingEnabled,rn=vt.init(this.clippingPlanes,Zn),I=Ot.get(w,b.length),I.init(),b.push(I),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){const Gt=F.xr.getDepthSensingMesh();Gt!==null&&Vo(Gt,q,-1/0,F.sortObjects)}Vo(w,q,0,F.sortObjects),I.finish(),Y!==null&&Y.updateLights(U.state.lightsArray),F.sortObjects===!0&&I.sort(Wt,Qe),ci=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ci&&G.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),rn===!0&&vt.beginShadows();const nt=U.state.shadowsArray;if(Dt.render(nt,w,q),rn===!0&&vt.endShadows(),(et&&H.hasRenderPass())===!1){const Gt=I.opaque,bt=I.transmissive;if(U.setupLights(),q.isArrayCamera){const zt=q.cameras;if(bt.length>0)for(let Yt=0,ae=zt.length;Yt<ae;Yt++){const me=zt[Yt];ko(Gt,bt,w,me)}ci&&G.render(w);for(let Yt=0,ae=zt.length;Yt<ae;Yt++){const me=zt[Yt];hu(I,w,me,me.viewport)}}else bt.length>0&&ko(Gt,bt,w,q),ci&&G.render(w),hu(I,w,q)}lt!==null&&z===0&&(re.updateMultisampleRenderTarget(lt),re.updateRenderTargetMipmap(lt)),et&&H.end(F),w.isScene===!0&&w.onAfterRender(F,w,q),Lt.resetDefaultState(),tt=-1,ct=null,L.pop(),L.length>0?(U=L[L.length-1],re.setTextureUnits(U.state.textureUnits),rn===!0&&vt.setGlobalState(F.clippingPlanes,U.state.camera)):U=null,b.pop(),b.length>0?I=b[b.length-1]:I=null,Y!==null&&Y.renderEnd()};function Vo(w,q,ut,et){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ut=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)U.pushLight(w),w.castShadow&&U.pushShadow(w);else if(w.isSprite){const Gt=q.isArrayCamera?mn:ue;if(!w.frustumCulled||w.intersectsFrustum(Gt)){et&&un.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Je);const bt=Tt.update(w),zt=w.material;zt.visible&&I.push(w,bt,zt,ut,un.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){const Gt=q.isArrayCamera?mn:ue;if(!w.frustumCulled||w.intersectsFrustum(Gt)){const bt=Tt.update(w),zt=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),un.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),un.copy(bt.boundingSphere.center)),un.applyMatrix4(w.matrixWorld).applyMatrix4(Je)),Array.isArray(zt)){const Yt=bt.groups;for(let ae=0,me=Yt.length;ae<me;ae++){const kt=Yt[ae],ge=zt[kt.materialIndex];ge&&ge.visible&&I.push(w,bt,ge,ut,un.z,kt,q)}}else zt.visible&&I.push(w,bt,zt,ut,un.z,null,q)}}}const Ut=w.children;for(let Gt=0,bt=Ut.length;Gt<bt;Gt++)Vo(Ut[Gt],q,ut,et)}function hu(w,q,ut,et){const{opaque:nt,transmissive:Ut,transparent:Gt}=w;U.setupLightsView(ut),rn===!0&&vt.setGlobalState(F.clippingPlanes,ut),et&&Pt.viewport(N.copy(et)),nt.length>0&&ca(nt,q,ut),Ut.length>0&&ca(Ut,q,ut),Gt.length>0&&ca(Gt,q,ut),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function ko(w,q,ut,et){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[et.id]===void 0){const kt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[et.id]=new pn(1,1,{generateMipmaps:!0,type:kt?Mn:Li,minFilter:ks,samples:Math.max(4,Ze.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}const Ut=U.state.transmissionRenderTarget[et.id],Gt=et.viewport||N;Ut.setSize(Gt.z*F.transmissionResolutionScale,Gt.w*F.transmissionResolutionScale);const bt=F.getRenderTarget(),zt=F.getActiveCubeFace(),Yt=F.getActiveMipmapLevel();F.setRenderTarget(Ut),F.getClearColor(Q),dt=F.getClearAlpha(),dt<1&&F.setClearColor(16777215,.5),F.clear(),ci&&G.render(ut);const ae=F.toneMapping;F.toneMapping=as;const me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),U.setupLightsView(et),rn===!0&&vt.setGlobalState(F.clippingPlanes,et),ca(w,ut,et),re.updateMultisampleRenderTarget(Ut),re.updateRenderTargetMipmap(Ut),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Ce=q.length;ge<Ce;ge++){const Be=q[ge],{object:ze,geometry:Tn,material:Vt,group:On}=Be;if(Vt.side===ti&&ze.layers.test(et.layers)){const Ae=Vt.side;Vt.side=ei,Vt.needsUpdate=!0,Cr(ze,ut,et,Tn,Vt,On),Vt.side=Ae,Vt.needsUpdate=!0,kt=!0}}kt===!0&&(re.updateMultisampleRenderTarget(Ut),re.updateRenderTargetMipmap(Ut))}F.setRenderTarget(bt,zt,Yt),F.setClearColor(Q,dt),me!==void 0&&(et.viewport=me),F.toneMapping=ae}function ca(w,q,ut){const et=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Ut=w.length;nt<Ut;nt++){const Gt=w[nt],{object:bt,geometry:zt,group:Yt}=Gt;let ae=Gt.material;ae.allowOverride===!0&&et!==null&&(ae=et),bt.layers.test(ut.layers)&&Cr(bt,q,ut,zt,ae,Yt)}}function Cr(w,q,ut,et,nt,Ut){Y!==null&&nt.isNodeMaterial&&Y.setObject(w,nt),w.onBeforeRender(F,q,ut,et,nt,Ut),w.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),nt.onBeforeRender(F,q,ut,et,w,Ut),nt.transparent===!0&&nt.side===ti&&nt.forceSinglePass===!1?(nt.side=ei,nt.needsUpdate=!0,F.renderBufferDirect(ut,q,et,nt,w,Ut),nt.side=Tr,nt.needsUpdate=!0,F.renderBufferDirect(ut,q,et,nt,w,Ut),nt.side=ti):F.renderBufferDirect(ut,q,et,nt,w,Ut),w.onAfterRender(F,q,ut,et,nt,Ut)}function Aa(w){let q=0;for(const ut of w)ut.texture!==null&&q++;return q}function Ui(w,q,ut){q.isScene!==!0&&(q=Kn);const et=$t.get(w),nt=U.state.lights,Ut=U.state.shadowsArray,Gt=nt.state.version,bt=pt.getParameters(w,nt.state,Ut,q,ut,U.state.lightProbeGridArray),zt=pt.getProgramCacheKey(bt);let Yt=et.programs;et.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;const ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;et.envMap=O.get(w.envMap||et.environment,ae),et.envMapRotation=et.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Re),Yt=new Map,et.programs=Yt,et.programVariants=new Map);let me=Yt.get(zt);if(me!==void 0){if(et.currentProgram===me&&et.lightsStateVersion===Gt)return vn(w,bt),me}else bt.uniforms=pt.getUniforms(w),Y!==null&&w.isNodeMaterial&&Y.build(w,ut,bt),w.onBeforeCompile(bt,F),me=pt.acquireProgram(bt,zt),Yt.set(zt,me),et.uniforms=bt.uniforms;const kt=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=vt.uniform),vn(w,bt),et.needsLights=Ra(w),et.lightsStateVersion=Gt,et.needsLights&&(kt.ambientLightColor.value=nt.state.ambient,kt.lightProbe.value=nt.state.probe,kt.sunLights.value=nt.state.sun,kt.sunLightShadows.value=nt.state.sunShadow,kt.directionalLights.value=nt.state.directional,kt.directionalLightShadows.value=nt.state.directionalShadow,kt.spotLights.value=nt.state.spot,kt.spotLightShadows.value=nt.state.spotShadow,kt.rectAreaLights.value=nt.state.rectArea,kt.ltc_1.value=nt.state.rectAreaLTC1,kt.ltc_2.value=nt.state.rectAreaLTC2,kt.pointLights.value=nt.state.point,kt.pointLightShadows.value=nt.state.pointShadow,kt.hemisphereLights.value=nt.state.hemi,kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,kt.sunShadowCascade.value=nt.state.sunShadowCascade,kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,kt.spotLightMatrix.value=nt.state.spotLightMatrix,kt.spotLightMap.value=nt.state.spotLightMap,kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Aa(U.state.lightProbeGridArray),et.currentProgram=me,et.uniformsList=null,me}function Zs(w,q,ut,et,nt){const Ut=$t.get(w),Gt=Ut.currentProgram.id+","+et+","+nt;let bt=Ut.programVariants.get(Gt);return bt===void 0?(bt=Ui(w,q,ut),Ut.programVariants.set(Gt,bt)):(Ut.currentProgram=bt,Ut.uniformsList=null,Ut.outputColorSpace=et,Ut.toneMapping=nt),bt}function wa(w){if(w.uniformsList===null){const q=w.currentProgram.getUniforms();w.uniformsList=rf.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function vn(w,q){const ut=$t.get(w);ut.outputColorSpace=q.outputColorSpace,ut.batching=q.batching,ut.batchingColor=q.batchingColor,ut.instancing=q.instancing,ut.instancingColor=q.instancingColor,ut.instancingMorph=q.instancingMorph,ut.skinning=q.skinning,ut.morphTargets=q.morphTargets,ut.morphNormals=q.morphNormals,ut.morphColors=q.morphColors,ut.morphTargetsCount=q.morphTargetsCount,ut.numClippingPlanes=q.numClippingPlanes,ut.numIntersection=q.numClipIntersection,ut.vertexAlphas=q.vertexAlphas,ut.vertexTangents=q.vertexTangents,ut.toneMapping=q.toneMapping}function du(w,q,ut,et,nt){q.isScene!==!0&&(q=Kn),re.resetTextureUnits();const Ut=q.fog,Gt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,bt=lt===null?F.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Se.workingColorSpace,zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Yt=O.get(et.envMap||Gt,zt),ae=et.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,me=!!ut.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),kt=!!ut.morphAttributes.position,ge=!!ut.morphAttributes.normal,Ce=!!ut.morphAttributes.color;let Be=as;et.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Be=F.toneMapping);const ze=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Tn=ze!==void 0?ze.length:0,Vt=$t.get(et),On=U.state.lights;if(rn===!0&&(Zn===!0||w!==ct)){const De=w===ct&&et.id===tt;vt.setState(et,w,De)}let Ae=!1,di=!1;et.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==On.state.version||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==Yt||et.fog===!0&&Vt.fog!==Ut||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==me||Vt.morphTargets!==kt||Vt.morphNormals!==ge||Vt.morphColors!==Ce||Vt.morphTargetsCount!==Tn||Vt.numLightProbeGrids!==Aa(U.state.lightProbeGridArray)?Ae=!0:(Vt.outputColorSpace!==bt||Vt.toneMapping!==Be)&&(di=!0):(Ae=!0,Vt.__version=et.version);let In=Vt.currentProgram;(Ae===!0||di===!0)&&(In=di===!0?Zs(et,q,nt,bt,Be):Ui(et,q,nt),Y&&et.isNodeMaterial&&Y.onUpdateProgram(et,In,Vt));let Ks=!1,Ki=!1,Qi=!1;const be=In.getUniforms(),Ln=Vt.uniforms;if(Pt.useProgram(In.program)&&(Ks=!0,Ki=!0,Qi=!0),et.id!==tt&&(tt=et.id,Ki=!0),Ks||ct!==w){Pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),be.setValue(K,"projectionMatrix",w.projectionMatrix),be.setValue(K,"viewMatrix",w.matrixWorldInverse);const fn=be.map.cameraPosition;fn!==void 0&&fn.setValue(K,ui.setFromMatrixPosition(w.matrixWorld)),Ze.logarithmicDepthBuffer&&be.setValue(K,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&be.setValue(K,"isOrthographic",w.isOrthographicCamera===!0),ct!==w&&(ct=w,Ki=!0,Qi=!0)}if(Vt.needsLights&&(On.state.sunShadowMap.length>0&&be.setValue(K,"sunShadowMap",On.state.sunShadowMap,re),On.state.directionalShadowMap.length>0&&be.setValue(K,"directionalShadowMap",On.state.directionalShadowMap,re),On.state.spotShadowMap.length>0&&be.setValue(K,"spotShadowMap",On.state.spotShadowMap,re),On.state.pointShadowMap.length>0&&be.setValue(K,"pointShadowMap",On.state.pointShadowMap,re)),nt.isSkinnedMesh){be.setOptional(K,nt,"bindMatrix"),be.setOptional(K,nt,"bindMatrixInverse");const De=nt.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),be.setValue(K,"boneTexture",De.boneTexture,re))}nt.isBatchedMesh&&(be.setOptional(K,nt,"batchingTexture"),be.setValue(K,"batchingTexture",nt._matricesTexture,re),be.setOptional(K,nt,"batchingIdTexture"),be.setValue(K,"batchingIdTexture",nt._indirectTexture,re),be.setOptional(K,nt,"batchingColorTexture"),nt._colorsTexture!==null&&be.setValue(K,"batchingColorTexture",nt._colorsTexture,re));const Qn=ut.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&mt.update(nt,ut,In),(Ki||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,be.setValue(K,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(Ln.envMapIntensity.value=q.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=lw()),Ki){if(be.setValue(K,"toneMappingExposure",F.toneMappingExposure),Vt.needsLights&&pu(Ln,Qi),Ut&&et.fog===!0&&Nt.refreshFogUniforms(Ln,Ut),Nt.refreshMaterialUniforms(Ln,et,Rt,At,U.state.transmissionRenderTarget[w.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){const De=D;let fn=0;for(const xi of U.state.lightProbeGridArray)xi.texture!==null&&(De.textures[fn]=xi.texture,De.min[fn]=xi.boundingBox.min,De.max[fn]=xi.boundingBox.max,De.resolution[fn]=xi.resolution,fn++);for(const xi in De)De[xi].length=fn;Ln.probesSH.value=De.textures,Ln.probesMin.value=De.min,Ln.probesMax.value=De.max,Ln.probesResolution.value=De.resolution}rf.upload(K,wa(Vt),Ln,re)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(rf.upload(K,wa(Vt),Ln,re),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&be.setValue(K,"center",nt.center),be.setValue(K,"modelViewMatrix",nt.modelViewMatrix),be.setValue(K,"normalMatrix",nt.normalMatrix),be.setValue(K,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){const De=et.uniformsGroups;for(let fn=0,xi=De.length;fn<xi;fn++){const Da=De[fn];Zt.update(Da,In),Zt.bind(Da,In)}}return In}function pu(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Ra(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(w,q,ut){const et=$t.get(w);et.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=q,$t.get(w.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ut,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){const ut=$t.get(w);ut.__webglFramebuffer=q,ut.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,ut=0){lt=w,B=q,z=ut;let et=null,nt=!1,Ut=!1;if(w){const bt=$t.get(w);if(bt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(K.FRAMEBUFFER,bt.__webglFramebuffer),N.copy(w.viewport),j.copy(w.scissor),St=w.scissorTest,Pt.viewport(N),Pt.scissor(j),Pt.setScissorTest(St),tt=-1;return}else if(bt.__webglFramebuffer===void 0)re.setupRenderTarget(w);else if(bt.__hasExternalTextures)re.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ae=w.depthTexture;if(bt.__boundDepthTexture!==ae){if(ae!==null&&$t.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(w)}}const zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);const Yt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[q])?et=Yt[q][ut]:et=Yt[q],nt=!0):w.samples>0&&re.useMultisampledRTT(w)===!1?et=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?et=Yt[ut]:et=Yt,N.copy(w.viewport),j.copy(w.scissor),St=w.scissorTest}else N.copy(jt).multiplyScalar(Rt).floor(),j.copy(we).multiplyScalar(Rt).floor(),St=Ie;if(ut!==0&&(et=rt),Pt.bindFramebuffer(K.FRAMEBUFFER,et)&&Pt.drawBuffers(w,et),Pt.viewport(N),Pt.scissor(j),Pt.setScissorTest(St),nt){const bt=$t.get(w.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt.__webglTexture,ut)}else if(Ut){const bt=q;for(let zt=0;zt<w.textures.length;zt++){const Yt=$t.get(w.textures[zt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,ut,bt)}}else if(w!==null&&ut!==0){const bt=$t.get(w.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,bt.__webglTexture,ut)}tt=-1};function Ca(w){const q=$t.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=Ze.textureFormatReadable(w.format),q.__typeReadable=Ze.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,ut,et,nt,Ut,Gt,bt=0){if(!(w&&w.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(zt=zt[Gt],Array.isArray(zt)&&(zt=zt[0])),zt){Pt.bindFramebuffer(K.FRAMEBUFFER,zt);try{const Yt=w.textures[bt],ae=Yt.format,me=Yt.type;w.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+bt);const kt=Ca(Yt);if(kt.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-et&&ut>=0&&ut<=w.height-nt&&K.readPixels(q,ut,et,nt,wt.convert(ae),wt.convert(me),Ut)}finally{const Yt=lt!==null?$t.get(lt).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(w,q,ut,et,nt,Ut,Gt,bt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(zt=zt[Gt],Array.isArray(zt)&&(zt=zt[0])),zt)if(q>=0&&q<=w.width-et&&ut>=0&&ut<=w.height-nt){Pt.bindFramebuffer(K.FRAMEBUFFER,zt);const Yt=w.textures[bt],ae=Yt.format,me=Yt.type;w.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+bt);const kt=Ca(Yt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ge),K.bufferData(K.PIXEL_PACK_BUFFER,Ut.byteLength,K.STREAM_READ),K.readPixels(q,ut,et,nt,wt.convert(ae),wt.convert(me),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const Ce=lt!==null?$t.get(lt).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,Ce);const Be=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await lT(K,Be,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ge),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ut),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ge),K.deleteSync(Be),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,ut=0){const et=Math.pow(2,-ut),nt=Math.floor(w.image.width*et),Ut=Math.floor(w.image.height*et),Gt=q!==null?q.x:0,bt=q!==null?q.y:0;re.setTexture2D(w,0),K.copyTexSubImage2D(K.TEXTURE_2D,ut,0,0,Gt,bt,nt,Ut),Pt.unbindTexture()},this.copyTextureToTexture=function(w,q,ut=null,et=null,nt=0,Ut=0){let Gt,bt,zt,Yt,ae,me,kt,ge,Ce;const Be=w.isCompressedTexture?w.mipmaps[Ut]:w.image;if(ut!==null)Gt=ut.max.x-ut.min.x,bt=ut.max.y-ut.min.y,zt=ut.isBox3?ut.max.z-ut.min.z:1,Yt=ut.min.x,ae=ut.min.y,me=ut.isBox3?ut.min.z:0;else{const be=Math.pow(2,-nt);Gt=Math.floor(Be.width*be),bt=Math.floor(Be.height*be),w.isDataArrayTexture?zt=Be.depth:w.isData3DTexture?zt=Math.floor(Be.depth*be):zt=1,Yt=0,ae=0,me=0}et!==null?(kt=et.x,ge=et.y,Ce=et.z):(kt=0,ge=0,Ce=0);const ze=wt.convert(q.format),Tn=wt.convert(q.type);let Vt;q.isData3DTexture?(re.setTexture3D(q,0),Vt=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(re.setTexture2DArray(q,0),Vt=K.TEXTURE_2D_ARRAY):(re.setTexture2D(q,0),Vt=K.TEXTURE_2D),Pt.activeTexture(K.TEXTURE0),Pt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),Pt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Pt.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);const On=Pt.getParameter(K.UNPACK_ROW_LENGTH),Ae=Pt.getParameter(K.UNPACK_IMAGE_HEIGHT),di=Pt.getParameter(K.UNPACK_SKIP_PIXELS),In=Pt.getParameter(K.UNPACK_SKIP_ROWS),Ks=Pt.getParameter(K.UNPACK_SKIP_IMAGES);Pt.pixelStorei(K.UNPACK_ROW_LENGTH,Be.width),Pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Be.height),Pt.pixelStorei(K.UNPACK_SKIP_PIXELS,Yt),Pt.pixelStorei(K.UNPACK_SKIP_ROWS,ae),Pt.pixelStorei(K.UNPACK_SKIP_IMAGES,me);const Ki=w.isDataArrayTexture||w.isData3DTexture,Qi=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){const be=$t.get(w),Ln=$t.get(q),Qn=$t.get(be.__renderTarget),De=$t.get(Ln.__renderTarget);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let fn=0;fn<zt;fn++)Ki&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,nt,me+fn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get(q).__webglTexture,Ut,Ce+fn)),K.blitFramebuffer(Yt,ae,Yt+Gt,ae+bt,kt,ge,kt+Gt,ge+bt,K.DEPTH_BUFFER_BIT,K.NEAREST);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(nt!==0||w.isRenderTargetTexture||$t.has(w)){const be=$t.get(w),Ln=$t.get(q);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,W),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,at);for(let Qn=0;Qn<zt;Qn++)Ki?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,be.__webglTexture,nt,me+Qn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,be.__webglTexture,nt),Qi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ln.__webglTexture,Ut,Ce+Qn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ln.__webglTexture,Ut),nt!==0?K.blitFramebuffer(Yt,ae,Yt+Gt,ae+bt,kt,ge,kt+Gt,ge+bt,K.COLOR_BUFFER_BIT,K.NEAREST):Qi?K.copyTexSubImage3D(Vt,Ut,kt,ge,Ce+Qn,Yt,ae,Gt,bt):K.copyTexSubImage2D(Vt,Ut,kt,ge,Yt,ae,Gt,bt);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Qi?w.isDataTexture||w.isData3DTexture?K.texSubImage3D(Vt,Ut,kt,ge,Ce,Gt,bt,zt,ze,Tn,Be.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(Vt,Ut,kt,ge,Ce,Gt,bt,zt,ze,Be.data):K.texSubImage3D(Vt,Ut,kt,ge,Ce,Gt,bt,zt,ze,Tn,Be):w.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ut,kt,ge,Gt,bt,ze,Tn,Be.data):w.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ut,kt,ge,Be.width,Be.height,ze,Be.data):K.texSubImage2D(K.TEXTURE_2D,Ut,kt,ge,Gt,bt,ze,Tn,Be);Pt.pixelStorei(K.UNPACK_ROW_LENGTH,On),Pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ae),Pt.pixelStorei(K.UNPACK_SKIP_PIXELS,di),Pt.pixelStorei(K.UNPACK_SKIP_ROWS,In),Pt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ks),Ut===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(Vt),Pt.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?re.setTextureCube(w,0):w.isData3DTexture?re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?re.setTexture2DArray(w,0):re.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){B=0,z=0,lt=null,Pt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),n.unpackColorSpace=Se._getUnpackColorSpace()}}const cw={intro:"pending",started:!1,seated:!1,day:!0,windowOpen:!0,curtainsDrawn:!1,deskLamp:!0,floorLamp:!0,rain:!1,music:!1,trophiesOpen:!1,geo:{visible:!1,subtitle:""}};let Zc=cw;const pp=new Set,Hn={getState:()=>Zc,setState(a){Zc={...Zc,...a},pp.forEach(t=>t(Zc))},subscribe(a){return pp.add(a),()=>pp.delete(a)}};function Oo(a){return xa.useSyncExternalStore(Hn.subscribe,()=>a(Hn.getState()))}const os=[{n:"LO-FI CODING BEATS",bpm:72,cut:2400,k:[0,6,10],s:[4,12],l:.4,ch:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65]]},{n:"RAINY PULL REQUEST",bpm:64,cut:1600,k:[0,10],s:[4,12],l:.3,ch:[[57,60,64,67],[53,57,60,64],[55,59,62,65],[52,56,59,62]]},{n:"MERGE CONFLICT",bpm:84,cut:3e3,k:[0,6,8,14],s:[4,12],l:.45,ch:[[50,53,57,60],[55,58,62,65],[48,52,55,59],[53,57,60,64]]},{n:"DEPLOY AT DAWN",bpm:92,cut:3800,k:[0,4,8,12],s:[4,12],l:.55,ch:[[48,52,55,59],[55,59,62,66],[57,60,64,67],[53,57,60,64]]},{n:"PRETORIA MIDNIGHT",bpm:68,cut:1900,k:[0,10],s:[4,12],l:.35,ch:[[52,55,59,62],[48,52,55,59],[53,57,60,64],[55,59,62,66]]}];let nn,To,wo,pm,Mr,Ql=0,oM=()=>{};const sn={track:0,step:0,playing:!1,freq:new Uint8Array(32)},mp=a=>440*Math.pow(2,(a-69)/12);function fw(){nn=new(window.AudioContext||window.webkitAudioContext),wo=nn.createGain(),wo.gain.value=.55,Mr=nn.createBiquadFilter(),Mr.type="lowpass",Mr.frequency.value=os[sn.track].cut,To=nn.createAnalyser(),To.fftSize=64,wo.connect(Mr),Mr.connect(To),To.connect(nn.destination),pm=nn.createBuffer(1,nn.sampleRate,nn.sampleRate);const a=pm.getChannelData(0);for(let t=0;t<a.length;t++)a[t]=Math.random()*2-1;setInterval(dw,25)}function gp(a,t,n,s,o){const u=nn.createOscillator(),c=nn.createGain();u.type=s,u.frequency.value=a,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(o,t+.03),c.gain.exponentialRampToValueAtTime(1e-4,t+n),u.connect(c),c.connect(wo),u.start(t),u.stop(t+n+.05)}function t1(a,t,n,s,o){const u=nn.createBufferSource();u.buffer=pm;const c=nn.createBiquadFilter();c.type=s,c.frequency.value=o;const f=nn.createGain();f.gain.setValueAtTime(n,a),f.gain.exponentialRampToValueAtTime(.001,a+t),u.connect(c),c.connect(f),f.connect(wo),u.start(a),u.stop(a+t)}function hw(a){const t=nn.createOscillator(),n=nn.createGain();t.frequency.setValueAtTime(140,a),t.frequency.exponentialRampToValueAtTime(42,a+.15),n.gain.setValueAtTime(.7,a),n.gain.exponentialRampToValueAtTime(.001,a+.3),t.connect(n),n.connect(wo),t.start(a),t.stop(a+.32)}function dw(){if(!nn||nn.state!=="running")return;const a=os[sn.track],t=60/a.bpm/4;for(;Ql<nn.currentTime+.15;){const n=Ql,s=a.ch[Math.floor(sn.step/16)%4],o=sn.step%16;o===0&&s.forEach(u=>gp(mp(u),n,t*16,"triangle",.06)),(o===0||o===10)&&gp(mp(s[0]-24),n,t*3,"sine",.4),a.k.includes(o)&&hw(n),a.s.includes(o)&&t1(n,.18,.35,"bandpass",1800),o%2===0&&t1(n+(o%4?.02:0),.05,.12,"highpass",7e3),o%2===0&&Math.random()<a.l&&gp(mp(s[Math.floor(Math.random()*4)]+12+(Math.random()<.3?12:0)),n,.6,"sine",.1),Ql+=t,sn.step++,sn.step>=256&&(sn.step=0,oM(sn.track+1))}}function pw(a){oM=a}function mw(a){sn.playing=a,a?(nn||fw(),nn.resume(),Ql=nn.currentTime+.1):nn&&nn.suspend()}function gw(a){sn.track=(a+os.length)%os.length,sn.step=0,Mr&&(Mr.frequency.value=os[sn.track].cut),nn&&(Ql=nn.currentTime+.1)}function vw(){return!To||!sn.playing?!1:(To.getByteFrequencyData(sn.freq),!0)}const Gl=new k;function ki(a,t,n,s,o,u){const c=2*Math.PI*o/4,f=Math.max(u-2*o,0),p=Math.PI/4;Gl.copy(t),Gl[s]=0,Gl.normalize();const d=.5*c/(c+f),g=1-Gl.angleTo(a)/p;return Math.sign(Gl[n])===1?g*d:f/(c+f)+d+d*(1-g)}class Km extends la{constructor(t=1,n=1,s=1,o=2,u=.1){const c=o*2+1;if(u=Math.min(t/2,n/2,s/2,u),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:s,segments:o,radius:u},c===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const p=new k,d=new k,g=new k(t,n,s).divideScalar(2).subScalar(u),_=this.attributes.position.array,v=this.attributes.normal.array,S=this.attributes.uv.array,T=_.length/6,E=new k,x=.5/c;for(let M=0,R=0;M<_.length;M+=3,R+=2)switch(p.fromArray(_,M),d.copy(p),d.x-=Math.sign(d.x)*x,d.y-=Math.sign(d.y)*x,d.z-=Math.sign(d.z)*x,d.normalize(),_[M+0]=g.x*Math.sign(p.x)+d.x*u,_[M+1]=g.y*Math.sign(p.y)+d.y*u,_[M+2]=g.z*Math.sign(p.z)+d.z*u,v[M+0]=d.x,v[M+1]=d.y,v[M+2]=d.z,Math.floor(M/T)){case 0:E.set(1,0,0),S[R+0]=ki(E,d,"z","y",u,s),S[R+1]=1-ki(E,d,"y","z",u,n);break;case 1:E.set(-1,0,0),S[R+0]=1-ki(E,d,"z","y",u,s),S[R+1]=1-ki(E,d,"y","z",u,n);break;case 2:E.set(0,1,0),S[R+0]=1-ki(E,d,"x","z",u,t),S[R+1]=ki(E,d,"z","x",u,s);break;case 3:E.set(0,-1,0),S[R+0]=1-ki(E,d,"x","z",u,t),S[R+1]=1-ki(E,d,"z","x",u,s);break;case 4:E.set(0,0,1),S[R+0]=1-ki(E,d,"x","y",u,t),S[R+1]=1-ki(E,d,"y","x",u,n);break;case 5:E.set(0,0,-1),S[R+0]=ki(E,d,"x","y",u,t),S[R+1]=1-ki(E,d,"y","x",u,n);break}}static fromJSON(t){return new Km(t.width,t.height,t.depth,t.segments,t.radius)}}const oi=(a,t,n)=>Math.min(n,Math.max(t,a)),xn=(a,t,n)=>a+(t-a)*n,ee=(a,t={})=>new Po({color:a,roughness:.7,metalness:.1,...t});function se(a,t,n,s,o,u,c,f){const p=new Xt(new la(a,t,n),s);return p.position.set(o,u,c),p.castShadow=p.receiveShadow=!0,f.add(p),p}function je(a,t,n,s,o,u,c,f,p=.015){const d=Math.min(p,a/2,t/2,n/2),g=new Xt(new Km(a,t,n,3,d),s);return g.position.set(o,u,c),g.castShadow=g.receiveShadow=!0,f.add(g),g}function Af(a,t,n=1.7){a.copy(t);const s=.299*a.r+.587*a.g+.114*a.b;return a.multiplyScalar(Math.min(5,n/Math.max(s,.05)))}function us(a,t=1.7){const n=new Cn;return Af(n.color,new te(a),t),n}function Te(a,t,n,s,o,u,c,f=0){const p=new Xt(new cu(a,a,t,32),n);return p.position.set(s,o,u),p.rotation.x=f,p.castShadow=!0,c.add(p),p}function ii(a,t,n){const s=document.createElement("canvas");s.width=a,s.height=t;const o=s.getContext("2d");n&&n(o,a,t);const u=new FT(s);return u.anisotropy=4,{canvas:s,ctx:o,texture:u}}function bo(a,t,n,s,o,u){a.beginPath(),a.moveTo(t+u,n),a.arcTo(t+s,n,t+s,n+o,u),a.arcTo(t+s,n+o,t,n+o,u),a.arcTo(t,n+o,t,n,u),a.arcTo(t,n,t+s,n,u),a.closePath()}function ua(a,t,n){return a.userData={...a.userData,act:t,label:n},a}let va,yr,Eo;function _w(){if(!va){va=new(window.AudioContext||window.webkitAudioContext);const a=va.createBuffer(1,va.sampleRate*2,va.sampleRate),t=a.getChannelData(0);let n=0;for(let o=0;o<t.length;o++)n=n*.6+(Math.random()*2-1)*.4,t[o]=n;const s=va.createBufferSource();s.buffer=a,s.loop=!0,Eo=va.createBiquadFilter(),Eo.type="lowpass",yr=va.createGain(),yr.gain.value=0,s.connect(Eo),Eo.connect(yr),yr.connect(va.destination),s.start()}va.resume()}function Sw(a,t){yr&&(yr.gain.value=xn(yr.gain.value,a?.1+.2*t:0,.05),Eo.frequency.value=xn(Eo.frequency.value,700+2600*t,.05))}function Mw(){return{dark:ee(1382434,{roughness:.45,metalness:.25}),matteBlack:ee(1777450,{roughness:.55,metalness:.15}),aluminium:ee(12897238,{metalness:.82,roughness:.28}),wood:ee(8016435,{roughness:.55}),black:ee(1776932)}}class xw extends O1{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new la;t.deleteAttribute("uv");const n=new Po({side:ei}),s=new Po,o=new K1(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const u=new Xt(t,n);u.position.set(-.757,13.219,.717),u.scale.set(31.713,28.305,28.591),this.add(u);const c=new OT(t,s,6),f=new yn;f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),f.updateMatrix(),c.setMatrixAt(0,f.matrix),f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),f.updateMatrix(),c.setMatrixAt(1,f.matrix),f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),f.updateMatrix(),c.setMatrixAt(2,f.matrix),f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),f.updateMatrix(),c.setMatrixAt(3,f.matrix),f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),f.updateMatrix(),c.setMatrixAt(4,f.matrix),f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),f.updateMatrix(),c.setMatrixAt(5,f.matrix),this.add(c);const p=new Xt(t,Mo(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const d=new Xt(t,Mo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Xt(t,Mo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Xt(t,Mo(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const v=new Xt(t,Mo(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const S=new Xt(t,Mo(100));S.position.set(0,20,0),S.scale.set(1,.1,1),this.add(S)}dispose(){const t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(const n of t)n.dispose()}}function Mo(a){return new ab({color:0,emissive:16777215,emissiveIntensity:a})}const xr=Math.PI;function of(a,t,n,s,o,u){const c=new K1(a,t*xr,n,1);return c.position.set(s,o,u),c}function yw({scene:a,renderer:t}){const n=new ou(t),s=n.fromScene(new xw,.04).texture;n.dispose(),a.environment=s;const o=new rb(12572927,3811874,.6*xr);a.add(o);const u=new fb(16769712,xr);u.position.set(-6.8,10.4,-14.5),u.target.position.set(-2,0,-.5),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,u.shadow.radius=4,u.shadow.blurSamples=12,a.add(u,u.target);const c=of(16758886,.6,7.5,3.1,2.35,-3.3),f=new lb(16761466,0,6,.85,.65,1);f.position.set(3.2,2.41,-3.54),f.target.position.set(2.77,1.58,-3.39),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),f.shadow.bias=-4e-4,f.shadow.normalBias=.015,f.shadow.radius=3,f.shadow.camera.near=.1,a.add(f,f.target);const p=of(8369663,.55,5,1.2,2.4,-2.6),d=of(16711935,.85,6,1.2,3,-3.5);a.add(c,p,d);const g=new te(16769712),_=new te(9086207),v=new te;return{ledColor:v,update(S,T,E){u.color.copy(_).lerp(g,T.day),u.intensity=xr*(.3+1.1*T.day)*(1-.96*T.curtains)*(1-.6*T.rain),o.intensity=xr*(.2+.5*T.day)*(1-.6*T.curtains)*(1-.25*T.rain);const x=E.deskLamp?xr*(.75+1.1*(1-T.day*(1-T.curtains))):0;c.intensity=xn(c.intensity,x*.45,.1),f.intensity=xn(f.intensity,x*.7,.1),a.environmentIntensity=(.04+.1*T.day*(1-T.curtains))*(1-.3*T.rain),v.setHSL(S*.08%1,1,.55),d.color.copy(v)}}}const Jl=new k(1.2,2.32,-1.55),mm=-.14,e1=50,n1=58,i1=9.5,Tw=Jl.clone().add(new k(0,Math.sin(mm),-Math.cos(mm)).multiplyScalar(2)),bw=new yf([new k(4.4,3.55,3.4),new k(2.4,3.45,1.8),new k(.6,3.4,.6),new k(1.3,3.25,-.5),Jl],!1,"centripetal"),Ew=new yf([new k(.6,2.2,-3.4),new k(-3.2,2.6,-4),new k(4.2,3.2,-3.8),new k(1.2,1.9,-3.4),Tw],!1,"centripetal"),Aw=a=>.5-.5*Math.cos(Math.PI*a),a1=(a,t,n)=>{const s=oi((n-a)/(t-a),0,1);return s*s*(3-2*s)};function ww(a){let t=0,n=1.35,s=8.5,o=0,u=0,c=0,f=0,p=-1;const d=new k(.6,1.9,-2.6),g=new li,_=new li;_.rotation.order="YXZ";const v=new k;function S(E){p+=E;const x=oi(p/i1,0,1),M=Aw(x);return bw.getPoint(M,a.position),Ew.getPoint(M,v),a.position.y-=.07*Math.sin(Math.PI*a1(.9,1,x)),a.lookAt(v),a.fov=xn(e1,n1,a1(.7,1,x)),a.updateProjectionMatrix(),x>=1&&T(),x}function T(){p=-1,f=1,o=u=c=0}return{get introPlaying(){return p>=0},get introProgress(){return p>=0?oi(p/i1,0,1):1},startIntro(){p=0},endIntro:T,drag(E,x,M){p>=0||(M?(o=oi(o+E*.004,-1.5,1.25),u=oi(u+x*.003,-.25,.45)):(t=oi(t-E*.003,-.35,.35),n=oi(n-x*.002,1.25,1.5)))},zoom(E,x){p>=0||(x?c=oi(c-E*.0015,0,1):s=oi(s+E*.004,7,10))},update(E,x){if(p>=0){S(x);return}f=xn(f,E?1:0,.045);const M=f*f*(3-2*f);g.position.set(d.x+s*Math.sin(n)*Math.sin(t),d.y+s*Math.cos(n),d.z+s*Math.sin(n)*Math.cos(t)),g.lookAt(d),_.position.set(Jl.x,Jl.y,Jl.z-c*.65),_.rotation.set(mm+u,o,0),a.position.lerpVectors(g.position,_.position,M),a.quaternion.copy(g.quaternion).slerp(_.quaternion,M),a.fov=xn(e1,n1,M),a.updateProjectionMatrix()}}}const Ro=[{id:"sit",n:"Take a Seat",d:"Sit down at your desk",x:10,c:["#27e1ff","#0a6ea8"]},{id:"play",n:"Press Play",d:"Start the music on the laptop",x:10,c:["#ff3ea5","#7a1d66"]},{id:"merge",n:"Conflict Resolved",d:"Play Merge Conflict",x:15,c:["#b388ff","#4527a0"]},{id:"dawn",n:"Early Deployer",d:"Play Deploy at Dawn",x:15,c:["#ffb347","#c2410c"]},{id:"dj",n:"DJ Mode",d:"Hear all five tracks",x:25,c:["#7ee787","#14803c"]},{id:"type1",n:"Hello, World",d:"Type 20 keys",x:10,c:["#79c0ff","#1d4ed8"]},{id:"type2",n:"Keyboard Warrior",d:"Type 150 keys",x:20,c:["#ffe066","#b45309"]},{id:"dark",n:"Dark Mode",d:"Draw the curtains at night",x:15,c:["#8aa4ff","#1e2a78"]},{id:"fresh",n:"Fresh Air",d:"Close the window, then open it again",x:10,c:["#9be7ff","#0e7490"]},{id:"lamp",n:"Flip the Switch",d:"Toggle the architect lamp",x:5,c:["#ffd166","#b7791f"]},{id:"clock",n:"On Time",d:"Click the wall clock",x:5,c:["#ff7b72","#9b1c1c"]},{id:"globe",n:"Pretoria Calling",d:"Click the globe on the shelf",x:10,c:["#4ade80","#0f766e"]},{id:"rain",n:"Rainy Day",d:"Turn the rain on",x:10,c:["#7fc8ff","#1d4ed8"]},{id:"rainmusic",n:"Lo-fi Rain",d:"Play music while it rains",x:20,c:["#b388ff","#1e3a8a"]},{id:"cozy",n:"Cozy Up",d:"Draw the curtains while it rains",x:15,c:["#ff9bd2","#9d174d"]},{id:"wetwin",n:"Let It In",d:"Close the window, then open it in the rain",x:10,c:["#9be7ff","#075985"]},{id:"sticky",n:"Sticky Situation",d:"Click a sticky note",x:5,c:["#ffe066","#ca8a04"]},{id:"poster",n:"Gallery Night",d:"Switch the floor lamp off and on again",x:10,c:["#ffb347","#9a3412"]},{id:"tour",n:"World Tour",d:"Let the globe spin three full turns",x:15,c:["#6cf2a8","#0f766e"]},{id:"cart",n:"Cartographer",d:"Click the globe 5 times",x:15,c:["#ff6b8a","#9f1239"]},{id:"nightnav",n:"Night Navigator",d:"Check the globe after dark",x:10,c:["#8aa4ff","#312e81"]},{id:"figma",n:"Design Review",d:"Open the Hobbies app on the left monitor",x:10,c:["#ff7262","#a24cff"]},{id:"flipall",n:"Full Deck",d:"Flip all six hobby cards",x:25,c:["#ffb347","#be185d"]},{id:"stretch",n:"Stretch Break",d:"Stand up after sitting down",x:5,c:["#7ee787","#166534"]},{id:"plat",n:"Platinum Setup",d:"Unlock every other achievement",x:50,c:["#e5e4e2","#7c8798"]}],gm="devroom-ach";function Rw(){try{return new Set(JSON.parse(localStorage.getItem(gm)||"[]"))}catch{return new Set}}function lM(a){try{a.size?localStorage.setItem(gm,JSON.stringify([...a])):localStorage.removeItem(gm)}catch{}}let qs={unlocked:Rw(),toasts:[]},Cw=0;const vm=new Set;function Qm(a){qs=a,vm.forEach(t=>t())}function $e(a){if(qs.unlocked.has(a))return;const t=Ro.find(s=>s.id===a);if(!t)return;const n=new Set(qs.unlocked).add(a);lM(n),Qm({unlocked:n,toasts:[...qs.toasts,{key:++Cw,achievement:t}]}),a!=="plat"&&Ro.every(s=>s.id==="plat"||n.has(s.id))&&$e("plat")}function Dw(){const a=new Set;lM(a),Qm({...qs,unlocked:a})}function Lw(){Qm({...qs,toasts:qs.toasts.slice(1)})}function Nw(a){return vm.add(a),()=>vm.delete(a)}function Jm(){return xa.useSyncExternalStore(Nw,()=>qs)}const s1=new Set;function ba(a){Hn.setState(a);const t=Hn.getState();!t.day&&t.curtainsDrawn&&$e("dark"),t.rain&&t.curtainsDrawn&&$e("cozy")}function uM(){const a=Hn.getState();a.music&&(s1.add(sn.track),a.rain&&$e("rainmusic"),sn.track===2&&$e("merge"),sn.track===3&&$e("dawn"),s1.size>=os.length&&$e("dj"))}function cM(a){const t=Hn.getState(),n=!t[a];ba({[a]:n}),a==="windowOpen"&&n&&($e("fresh"),t.rain&&$e("wetwin")),a==="floorLamp"&&n&&$e("poster"),a==="deskLamp"&&$e("lamp")}function Uw(a){ba({rain:a}),a&&(_w(),$e("rain"),Hn.getState().music&&$e("rainmusic"))}function _m(a){mw(a),ba({music:a}),a&&($e("play"),uM())}function Sm(a){gw(a),Hn.getState().music||_m(!0),uM()}pw(Sm);function jm(a){a&&$e("sit"),!a&&Hn.getState().seated&&$e("stretch"),ba({seated:a,started:!0})}function _f(){Hn.getState().intro==="playing"&&ba({intro:"skip"})}function Pw(){ba({intro:"done"}),jm(!0)}function Ow(){ba({trophiesOpen:!Hn.getState().trophiesOpen})}function Iw(){ba({trophiesOpen:!1})}function Bw(a){ba({geo:{visible:!0,subtitle:a}})}function zw(){ba({geo:{...Hn.getState().geo,visible:!1}})}const oa=680,Io=384,lu=356,Fw=[["Docs",8,102,"docs","#79c0ff"],["Hobbies.fig",118,150,"fig","#ff7262"]];function Hw(a){return a<118?"docs":a<275?"fig":null}function fM(a,t){a.fillStyle="#10131a",a.fillRect(0,lu,oa,28),a.fillStyle="#21262d",a.fillRect(0,lu,oa,1),Fw.forEach(([n,s,o,u,c])=>{const f=t===u;f&&(a.fillStyle="rgba(39,225,255,0.16)",bo(a,s,360,o,22,6),a.fill(),a.fillStyle="#27e1ff",a.fillRect(s+8,380,o-16,2)),a.fillStyle=c,bo(a,s+8,366,12,12,3),a.fill(),a.fillStyle=f?"#fff":"#8b949e",a.font=(f?"bold ":"")+'12px "Segoe UI",sans-serif',a.textAlign="left",a.fillText(n,s+26,376)}),a.fillStyle="#6e7681",a.font='11px "Segoe UI",sans-serif',a.textAlign="right",a.fillText(t==="fig"?"drag cards  |  drag canvas to pan  |  click a card to flip":"click a file to open it",672,376),a.textAlign="left"}const $m=512,t0=320;function Gw(a,t){if(t>=115&&t<=185){if(a>=195&&a<263)return"prev";if(a>=263&&a<=330)return"toggle";if(a>330&&a<=400)return"next"}return"toggle"}function Vw(a,t){const n=os[t.track];a.fillStyle="#0b0a17",a.fillRect(0,0,$m,t0);const s=a.createLinearGradient(28,34,178,184);s.addColorStop(0,"#e879b9"),s.addColorStop(1,"#68c3d4"),a.fillStyle=s,a.fillRect(28,34,150,150),a.fillStyle="#ffffff",a.font="bold 21px sans-serif",a.fillText(n.n,198,72),a.fillStyle="#94a3b8",a.font="bold 13px monospace",a.fillText(t.playing?`▶ NOW PLAYING • TRACK ${t.track+1}/${os.length}`:"❚❚ PAUSED (USE CONTROLS BELOW)",198,100);const o=148;a.fillStyle="rgba(255,255,255,0.12)",a.beginPath(),a.arc(230,o,22,0,7),a.fill(),a.fillStyle="#e2e8f0",a.fillRect(221,o-8,3,16),a.beginPath(),a.moveTo(238,o-8),a.lineTo(238,o+8),a.lineTo(225,o),a.fill(),a.fillStyle=t.playing?"#27e1ff":"rgba(255,255,255,0.2)",a.beginPath(),a.arc(296,o,26,0,7),a.fill(),a.fillStyle=t.playing?"#080b14":"#ffffff",t.playing?(a.fillRect(288,o-10,6,20),a.fillRect(299,o-10,6,20)):(a.beginPath(),a.moveTo(290,o-11),a.lineTo(290,o+11),a.lineTo(308,o),a.fill()),a.fillStyle="rgba(255,255,255,0.12)",a.beginPath(),a.arc(362,o,22,0,7),a.fill(),a.fillStyle="#e2e8f0",a.fillRect(368,o-8,3,16),a.beginPath(),a.moveTo(354,o-8),a.lineTo(354,o+8),a.lineTo(367,o),a.fill(),a.fillStyle="rgba(255,255,255,0.16)",a.fillRect(28,204,456,5),a.fillStyle="#27e1ff",a.fillRect(28,204,456*(t.step/256),5);for(let u=0;u<24;u++){const f=10+(t.playing?t.freq[u%16]/255:.06)*68;a.fillStyle=u%2===0?"#27e1ff":"#ec4899",a.fillRect(28+u*19.2,296-f,13,f)}}const kw=6,r1={window:"windowOpen",curtains:"curtainsDrawn",deskLamp:"deskLamp",floorLamp:"floorLamp",clock:"day"},Xw=new Set(["monitorLeft","monitorRight","laptop"]);function Ww({canvas:a,camera:t,room:n,screens:s,keyboard:o,cameraRig:u,globe:c,overlay:f,highlight:p}){const d=new mb,g=new Ft,_={x:0,y:0};let v=null,S=!1,T=0;function E(H){const F=a.getBoundingClientRect();g.set((H.clientX-F.left)/F.width*2-1,-((H.clientY-F.top)/F.height)*2+1),d.setFromCamera(g,t);const X=d.intersectObjects(n.children,!0);if(!X.length)return null;let Y=X[0].object;for(;Y&&!Y.userData.act;)Y=Y.parent;return Y?{object:Y,act:Y.userData.act,label:Y.userData.label||Y.userData.act,uv:X[0].uv}:null}const x=H=>[H.uv.x*oa,(1-H.uv.y)*Io];function M(H){if(!H)return;const{act:F,uv:X}=H,Y=Hn.getState();if(F==="monitorLeft"&&X){s.clickLeftMonitor(...x(H));return}if(F==="laptop"&&X){const rt=Gw(X.x*$m,(1-X.y)*t0);rt==="prev"?Sm(sn.track-1):rt==="next"?Sm(sn.track+1):_m(!Y.music);return}F==="music"?_m(!Y.music):F==="seat"?jm(!Y.seated):F==="globe"?c.focus():F==="note"&&$e("sticky"),F==="clock"&&$e("clock"),r1[F]&&cM(r1[F])}function R(H){if(u.introPlaying){_f();return}if(s.hobbiesOpen){const F=E(H);if(F&&F.act==="monitorLeft"&&F.uv&&s.hobbies.pointerDown(...x(F))){S=!0,a.setPointerCapture(H.pointerId);return}}v={x:H.clientX,y:H.clientY,moved:0},a.setPointerCapture(H.pointerId)}function P(H){const F=a.getBoundingClientRect();if(_.x=(H.clientX-F.left)/F.width-.5,_.y=(H.clientY-F.top)/F.height-.5,S){const Y=E(H);Y&&Y.act==="monitorLeft"&&Y.uv&&s.hobbies.pointerMove(...x(Y));return}if(v){const Y=H.clientX-v.x,rt=H.clientY-v.y;v.moved+=Math.abs(Y)+Math.abs(rt),v.x=H.clientX,v.y=H.clientY,f.hidePrompt(),p(null),u.drag(Y,rt,Hn.getState().seated);return}const X=u.introPlaying?null:E(H);X?(a.style.cursor="pointer",f.showPrompt(X.label,H.clientX,H.clientY)):(a.style.cursor="grab",f.hidePrompt()),p(X&&!Xw.has(X.act)?X.object:null)}function D(H){if(S){S=!1,s.hobbies.pointerUp();return}v&&v.moved<kw&&M(E(H)),v=null}function I(H){u.zoom(H.deltaY,Hn.getState().seated)}function U(H){if(u.introPlaying){H.repeat||_f(),H.preventDefault();return}H.key===" "&&H.preventDefault(),o.press(H.code,H.key),T++,T===20&&$e("type1"),T===150&&$e("type2"),s.handleKey(H)&&H.preventDefault()}const b=H=>o.release(H.code),L=()=>o.releaseAll();return a.addEventListener("pointerdown",R),a.addEventListener("pointermove",P),a.addEventListener("pointerup",D),a.addEventListener("wheel",I,{passive:!0}),window.addEventListener("keydown",U),window.addEventListener("keyup",b),window.addEventListener("blur",L),{pointer:_,dispose(){a.removeEventListener("pointerdown",R),a.removeEventListener("pointermove",P),a.removeEventListener("pointerup",D),a.removeEventListener("wheel",I),window.removeEventListener("keydown",U),window.removeEventListener("keyup",b),window.removeEventListener("blur",L)}}}const jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qw=new Ym(-1,1,1,-1,0,1);class Yw extends ai{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const Zw=new Yw;class wf{constructor(t){this._mesh=new Xt(Zw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Kw extends Rr{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof Fn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Uo.clone(t.uniforms),this.material=new Fn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wf(this.material)}render(t,n,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class o1 extends Rr{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,s){const o=t.getContext(),u=t.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let c,f;this.inverse?(c=0,f=1):(c=1,f=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),u.buffers.stencil.setFunc(o.ALWAYS,c,4294967295),u.buffers.stencil.setClear(f),u.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(o.EQUAL,1,4294967295),u.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),u.buffers.stencil.setLocked(!0)}}class Qw extends Rr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jw{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const s=t.getSize(new Ft);this._width=s.width,this._height=s.height,n=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kw(jl),this.copyPass.material.blending=is,this.timer=new db}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const n=this.renderer.getRenderTarget();let s=!1;for(let o=0,u=this.passes.length;o<u;o++){const c=this.passes[o];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),c.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),c.needsSwap){if(s){const f=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}o1!==void 0&&(c instanceof o1?s=!0:c instanceof Qw&&(s=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new Ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jw extends Rr{constructor(t,n,s=null,o=null,u=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(t,n,s){const o=t.autoClear;t.autoClear=!1;let u,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(u=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),t.autoClear=o}}class Ws extends Rr{constructor(t,n,s,o){super(),this.renderScene=n,this.renderCamera=s,this.selectedObjects=o!==void 0?o:[],this.visibleEdgeColor=new te(1,1,1),this.hiddenEdgeColor=new te(.1,.04,.02),this.edgeGlow=0,this.usePatternTexture=!1,this.patternTexture=null,this.edgeThickness=1,this.edgeStrength=3,this.downSampleRatio=2,this.pulsePeriod=0,this._visibilityCache=new Map,this._selectionCache=new Set,this.resolution=t!==void 0?new Ft(t.x,t.y):new Ft(256,256);const u=Math.round(this.resolution.x/this.downSampleRatio),c=Math.round(this.resolution.y/this.downSampleRatio);this.renderTargetMaskBuffer=new pn(this.resolution.x,this.resolution.y),this.renderTargetMaskBuffer.texture.name="OutlinePass.mask",this.renderTargetMaskBuffer.texture.generateMipmaps=!1,this.depthMaterial=new Y1,this.depthMaterial.side=ti,this.depthMaterial.depthPacking=Jy,this.depthMaterial.blending=is,this.prepareMaskMaterial=this._getPrepareMaskMaterial(),this.prepareMaskMaterial.side=ti,this.prepareMaskMaterial.fragmentShader=g(this.prepareMaskMaterial.fragmentShader,this.renderCamera),this.renderTargetDepthBuffer=new pn(this.resolution.x,this.resolution.y,{type:Mn}),this.renderTargetDepthBuffer.texture.name="OutlinePass.depth",this.renderTargetDepthBuffer.texture.generateMipmaps=!1,this.renderTargetMaskDownSampleBuffer=new pn(u,c,{type:Mn,depthBuffer:!1}),this.renderTargetMaskDownSampleBuffer.texture.name="OutlinePass.depthDownSample",this.renderTargetMaskDownSampleBuffer.texture.generateMipmaps=!1,this.renderTargetBlurBuffer1=new pn(u,c,{type:Mn,depthBuffer:!1}),this.renderTargetBlurBuffer1.texture.name="OutlinePass.blur1",this.renderTargetBlurBuffer1.texture.generateMipmaps=!1,this.renderTargetBlurBuffer2=new pn(Math.round(u/2),Math.round(c/2),{type:Mn,depthBuffer:!1}),this.renderTargetBlurBuffer2.texture.name="OutlinePass.blur2",this.renderTargetBlurBuffer2.texture.generateMipmaps=!1,this.edgeDetectionMaterial=this._getEdgeDetectionMaterial(),this.renderTargetEdgeBuffer1=new pn(u,c,{type:Mn,depthBuffer:!1}),this.renderTargetEdgeBuffer1.texture.name="OutlinePass.edge1",this.renderTargetEdgeBuffer1.texture.generateMipmaps=!1,this.renderTargetEdgeBuffer2=new pn(Math.round(u/2),Math.round(c/2),{type:Mn,depthBuffer:!1}),this.renderTargetEdgeBuffer2.texture.name="OutlinePass.edge2",this.renderTargetEdgeBuffer2.texture.generateMipmaps=!1;const f=4,p=4;this.separableBlurMaterial1=this._getSeparableBlurMaterial(f),this.separableBlurMaterial1.uniforms.texSize.value.set(u,c),this.separableBlurMaterial1.uniforms.kernelRadius.value=1,this.separableBlurMaterial2=this._getSeparableBlurMaterial(p),this.separableBlurMaterial2.uniforms.texSize.value.set(Math.round(u/2),Math.round(c/2)),this.separableBlurMaterial2.uniforms.kernelRadius.value=p,this.overlayMaterial=this._getOverlayMaterial();const d=jl;this.copyUniforms=Uo.clone(d.uniforms),this.materialCopy=new Fn({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:is,depthTest:!1,depthWrite:!1}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this._fsQuad=new wf(null),this.tempPulseColor1=new te,this.tempPulseColor2=new te,this.textureMatrix=new Ge;function g(_,v){const S=v.isPerspectiveCamera?"perspective":"orthographic";return _.replace(/DEPTH_TO_VIEW_Z/g,S+"DepthToViewZ")}}dispose(){this.renderTargetMaskBuffer.dispose(),this.renderTargetDepthBuffer.dispose(),this.renderTargetMaskDownSampleBuffer.dispose(),this.renderTargetBlurBuffer1.dispose(),this.renderTargetBlurBuffer2.dispose(),this.renderTargetEdgeBuffer1.dispose(),this.renderTargetEdgeBuffer2.dispose(),this.depthMaterial.dispose(),this.prepareMaskMaterial.dispose(),this.edgeDetectionMaterial.dispose(),this.separableBlurMaterial1.dispose(),this.separableBlurMaterial2.dispose(),this.overlayMaterial.dispose(),this.materialCopy.dispose(),this._fsQuad.dispose()}setSize(t,n){this.renderTargetMaskBuffer.setSize(t,n),this.renderTargetDepthBuffer.setSize(t,n);let s=Math.round(t/this.downSampleRatio),o=Math.round(n/this.downSampleRatio);this.renderTargetMaskDownSampleBuffer.setSize(s,o),this.renderTargetBlurBuffer1.setSize(s,o),this.renderTargetEdgeBuffer1.setSize(s,o),this.separableBlurMaterial1.uniforms.texSize.value.set(s,o),s=Math.round(s/2),o=Math.round(o/2),this.renderTargetBlurBuffer2.setSize(s,o),this.renderTargetEdgeBuffer2.setSize(s,o),this.separableBlurMaterial2.uniforms.texSize.value.set(s,o)}render(t,n,s,o,u){if(this.selectedObjects.length>0){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const c=t.autoClear;t.autoClear=!1,u&&t.state.buffers.stencil.setTest(!1),t.setClearColor(16777215,1),this._updateSelectionCache(),this._changeVisibilityOfSelectedObjects(!1);const f=this.renderScene.background,p=this.renderScene.overrideMaterial;if(this.renderScene.background=null,this.renderScene.overrideMaterial=this.depthMaterial,t.setRenderTarget(this.renderTargetDepthBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this._changeVisibilityOfSelectedObjects(!0),this._visibilityCache.clear(),this._updateTextureMatrix(),this._changeVisibilityOfNonSelectedObjects(!1),this.renderScene.overrideMaterial=this.prepareMaskMaterial,this.prepareMaskMaterial.uniforms.cameraNearFar.value.set(this.renderCamera.near,this.renderCamera.far),this.prepareMaskMaterial.uniforms.depthTexture.value=this.renderTargetDepthBuffer.texture,this.prepareMaskMaterial.uniforms.textureMatrix.value=this.textureMatrix,t.setRenderTarget(this.renderTargetMaskBuffer),t.clear(),t.render(this.renderScene,this.renderCamera),this._changeVisibilityOfNonSelectedObjects(!0),this._visibilityCache.clear(),this._selectionCache.clear(),this.renderScene.background=f,this.renderScene.overrideMaterial=p,this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetMaskBuffer.texture,t.setRenderTarget(this.renderTargetMaskDownSampleBuffer),t.clear(),this._fsQuad.render(t),this.tempPulseColor1.copy(this.visibleEdgeColor),this.tempPulseColor2.copy(this.hiddenEdgeColor),this.pulsePeriod>0){const d=.625+Math.cos(performance.now()*.01/this.pulsePeriod)*.75/2;this.tempPulseColor1.multiplyScalar(d),this.tempPulseColor2.multiplyScalar(d)}this._fsQuad.material=this.edgeDetectionMaterial,this.edgeDetectionMaterial.uniforms.maskTexture.value=this.renderTargetMaskDownSampleBuffer.texture,this.edgeDetectionMaterial.uniforms.texSize.value.set(this.renderTargetMaskDownSampleBuffer.width,this.renderTargetMaskDownSampleBuffer.height),this.edgeDetectionMaterial.uniforms.visibleEdgeColor.value=this.tempPulseColor1,this.edgeDetectionMaterial.uniforms.hiddenEdgeColor.value=this.tempPulseColor2,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.separableBlurMaterial1,this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=Ws.BlurDirectionX,this.separableBlurMaterial1.uniforms.kernelRadius.value=this.edgeThickness,t.setRenderTarget(this.renderTargetBlurBuffer1),t.clear(),this._fsQuad.render(t),this.separableBlurMaterial1.uniforms.colorTexture.value=this.renderTargetBlurBuffer1.texture,this.separableBlurMaterial1.uniforms.direction.value=Ws.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer1),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.separableBlurMaterial2,this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetEdgeBuffer1.texture,this.separableBlurMaterial2.uniforms.direction.value=Ws.BlurDirectionX,t.setRenderTarget(this.renderTargetBlurBuffer2),t.clear(),this._fsQuad.render(t),this.separableBlurMaterial2.uniforms.colorTexture.value=this.renderTargetBlurBuffer2.texture,this.separableBlurMaterial2.uniforms.direction.value=Ws.BlurDirectionY,t.setRenderTarget(this.renderTargetEdgeBuffer2),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.overlayMaterial,this.overlayMaterial.uniforms.maskTexture.value=this.renderTargetMaskBuffer.texture,this.overlayMaterial.uniforms.edgeTexture1.value=this.renderTargetEdgeBuffer1.texture,this.overlayMaterial.uniforms.edgeTexture2.value=this.renderTargetEdgeBuffer2.texture,this.overlayMaterial.uniforms.patternTexture.value=this.patternTexture,this.overlayMaterial.uniforms.edgeStrength.value=this.edgeStrength,this.overlayMaterial.uniforms.edgeGlow.value=this.edgeGlow,this.overlayMaterial.uniforms.usePatternTexture.value=this.usePatternTexture,u&&t.state.buffers.stencil.setTest(!0),t.setRenderTarget(s),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=c}this.renderToScreen&&(this._fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=s.texture,t.setRenderTarget(null),this._fsQuad.render(t))}_updateSelectionCache(){const t=this._selectionCache;function n(s){s.isMesh&&t.add(s)}t.clear();for(let s=0;s<this.selectedObjects.length;s++)this.selectedObjects[s].traverse(n)}_changeVisibilityOfSelectedObjects(t){const n=this._visibilityCache;for(const s of this._selectionCache)t===!0?s.visible=n.get(s):(n.set(s,s.visible),s.visible=t)}_changeVisibilityOfNonSelectedObjects(t){const n=this._visibilityCache,s=this._selectionCache;function o(u){if(u.isPoints||u.isLine||u.isLine2)t===!0?u.visible=n.get(u):(n.set(u,u.visible),u.visible=t);else if((u.isMesh||u.isSprite)&&!s.has(u)){const c=u.visible;(t===!1||n.get(u)===!0)&&(u.visible=t),n.set(u,c)}}this.renderScene.traverse(o)}_updateTextureMatrix(){this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.renderCamera.projectionMatrix),this.textureMatrix.multiply(this.renderCamera.matrixWorldInverse)}_getPrepareMaskMaterial(){return new Fn({uniforms:{depthTexture:{value:null},cameraNearFar:{value:new Ft(.5,.5)},textureMatrix:{value:null}},vertexShader:`#include <batching_pars_vertex>
				#include <morphtarget_pars_vertex>
				#include <skinning_pars_vertex>

				varying vec4 projTexCoord;
				varying vec4 vPosition;
				uniform mat4 textureMatrix;

				void main() {

					#include <batching_vertex>
					#include <skinbase_vertex>
					#include <begin_vertex>
					#include <morphtarget_vertex>
					#include <skinning_vertex>
					#include <project_vertex>

					vPosition = mvPosition;

					vec4 worldPosition = vec4( transformed, 1.0 );

					#ifdef USE_INSTANCING

						worldPosition = instanceMatrix * worldPosition;

					#endif

					worldPosition = modelMatrix * worldPosition;

					projTexCoord = textureMatrix * worldPosition;

				}`,fragmentShader:`#include <packing>
				varying vec4 vPosition;
				varying vec4 projTexCoord;
				uniform sampler2D depthTexture;
				uniform vec2 cameraNearFar;

				void main() {

					float depth = unpackRGBAToDepth(texture2DProj( depthTexture, projTexCoord ));
					float viewZ = - DEPTH_TO_VIEW_Z( depth, cameraNearFar.x, cameraNearFar.y );
					float depthTest = (-vPosition.z > viewZ) ? 1.0 : 0.0;
					gl_FragColor = vec4(0.0, depthTest, 1.0, 1.0);

				}`})}_getEdgeDetectionMaterial(){return new Fn({uniforms:{maskTexture:{value:null},texSize:{value:new Ft(.5,.5)},visibleEdgeColor:{value:new k(1,1,1)},hiddenEdgeColor:{value:new k(1,1,1)}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform vec2 texSize;
				uniform vec3 visibleEdgeColor;
				uniform vec3 hiddenEdgeColor;

				void main() {
					vec2 invSize = 1.0 / texSize;
					vec4 uvOffset = vec4(1.0, 0.0, 0.0, 1.0) * vec4(invSize, invSize);
					vec4 c1 = texture2D( maskTexture, vUv + uvOffset.xy);
					vec4 c2 = texture2D( maskTexture, vUv - uvOffset.xy);
					vec4 c3 = texture2D( maskTexture, vUv + uvOffset.yw);
					vec4 c4 = texture2D( maskTexture, vUv - uvOffset.yw);
					float diff1 = (c1.r - c2.r)*0.5;
					float diff2 = (c3.r - c4.r)*0.5;
					float d = length( vec2(diff1, diff2) );
					float a1 = min(c1.g, c2.g);
					float a2 = min(c3.g, c4.g);
					float visibilityFactor = min(a1, a2);
					vec3 edgeColor = 1.0 - visibilityFactor > 0.001 ? visibleEdgeColor : hiddenEdgeColor;
					gl_FragColor = vec4(edgeColor, 1.0) * vec4(d);
				}`})}_getSeparableBlurMaterial(t){return new Fn({defines:{MAX_RADIUS:t},uniforms:{colorTexture:{value:null},texSize:{value:new Ft(.5,.5)},direction:{value:new Ft(.5,.5)},kernelRadius:{value:1}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;
				uniform float kernelRadius;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}

				void main() {
					vec2 invSize = 1.0 / texSize;
					float sigma = kernelRadius/2.0;
					float weightSum = gaussianPdf(0.0, sigma);
					vec4 diffuseSum = texture2D( colorTexture, vUv) * weightSum;
					vec2 delta = direction * invSize * kernelRadius/float(MAX_RADIUS);
					vec2 uvOffset = delta;
					for( int i = 1; i <= MAX_RADIUS; i ++ ) {
						float x = kernelRadius * float(i) / float(MAX_RADIUS);
						float w = gaussianPdf(x, sigma);
						vec4 sample1 = texture2D( colorTexture, vUv + uvOffset);
						vec4 sample2 = texture2D( colorTexture, vUv - uvOffset);
						diffuseSum += ((sample1 + sample2) * w);
						weightSum += (2.0 * w);
						uvOffset += delta;
					}
					gl_FragColor = diffuseSum/weightSum;
				}`})}_getOverlayMaterial(){return new Fn({uniforms:{maskTexture:{value:null},edgeTexture1:{value:null},edgeTexture2:{value:null},patternTexture:{value:null},edgeStrength:{value:1},edgeGlow:{value:1},usePatternTexture:{value:0}},vertexShader:`varying vec2 vUv;

				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;

				uniform sampler2D maskTexture;
				uniform sampler2D edgeTexture1;
				uniform sampler2D edgeTexture2;
				uniform sampler2D patternTexture;
				uniform float edgeStrength;
				uniform float edgeGlow;
				uniform bool usePatternTexture;

				void main() {
					vec4 edgeValue1 = texture2D(edgeTexture1, vUv);
					vec4 edgeValue2 = texture2D(edgeTexture2, vUv);
					vec4 maskColor = texture2D(maskTexture, vUv);
					vec4 patternColor = texture2D(patternTexture, 6.0 * vUv);
					float visibilityFactor = 1.0 - maskColor.g > 0.0 ? 1.0 : 0.5;
					vec4 edgeValue = edgeValue1 + edgeValue2 * edgeGlow;
					vec4 finalColor = edgeStrength * maskColor.r * edgeValue;
					if(usePatternTexture)
						finalColor += + visibilityFactor * (1.0 - maskColor.r) * (1.0 - patternColor.r);
					gl_FragColor = finalColor;
				}`,blending:lf,depthTest:!1,depthWrite:!1,transparent:!0})}}Ws.BlurDirectionX=new Ft(1,0);Ws.BlurDirectionY=new Ft(0,1);const $w={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bo extends Rr{constructor(t,n=1,s,o){super(),this.strength=n,this.radius=s,this.threshold=o,this.resolution=t!==void 0?new Ft(t.x,t.y):new Ft(256,256),this.clearColor=new te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(u,c,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const _=new pn(u,c,{type:Mn,depthBuffer:!1});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const v=new pn(u,c,{type:Mn,depthBuffer:!1});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),u=Math.round(u/2),c=Math.round(c/2)}const f=$w;this.highPassUniforms=Uo.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fn({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new Ft(1/u,1/c),u=Math.round(u/2),c=Math.round(c/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Uo.clone(jl.uniforms),this.blendMaterial=new Fn({uniforms:this.copyUniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader,premultipliedAlpha:!0,blending:lf,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new te,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new wf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let s=Math.round(t/2),o=Math.round(n/2);this.renderTargetBright.setSize(s,o);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,o),this.renderTargetsVertical[u].setSize(s,o),this.separableBlurMaterials[u].uniforms.invSize.value=new Ft(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(t,n,s,o,u){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const c=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),u&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let f=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[p].uniforms.direction.value=Bo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=Bo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),f=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=c}_getSeparableBlurMaterial(t){const n=[],s=t/3;for(let c=0;c<t;c++)n.push(.39894*Math.exp(-.5*c*c/(s*s))/s);const o=[],u=[];for(let c=1;c<t;c+=2){const f=n[c],p=c+1<t?n[c+1]:0,d=f+p;o.push((c*f+(c+1)*p)/d),u.push(d)}return new Fn({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ft(.5,.5)},direction:{value:new Ft(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:o},gaussianWeights:{value:u}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Fn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Bo.BlurDirectionX=new Ft(1,0);Bo.BlurDirectionY=new Ft(0,1);const Kc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tR extends Rr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Uo.clone(Kc.uniforms),this.material=new q1({name:Kc.name,uniforms:this.uniforms,vertexShader:Kc.vertexShader,fragmentShader:Kc.fragmentShader}),this._fsQuad=new wf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Am&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const eR=new te(2613759);function nR(a,t,n){const s=a.getSize(new Ft),o=new pn(s.x,s.y,{type:Mn,samples:4}),u=new Jw(a,o);u.addPass(new jw(t,n));const c=new Ws(s.clone(),t,n);Object.assign(c,{edgeStrength:4,edgeGlow:.6,edgeThickness:1.5,pulsePeriod:0}),c.visibleEdgeColor.copy(eR),c.hiddenEdgeColor.set(670280),u.addPass(c);const f=new Bo(s.clone().multiplyScalar(.5),.3,.35,1.5);u.addPass(f),u.addPass(new tR),u.setSize(s.x,s.y);let p=null,d=[],g=0;function _(v){p?(c.selectedObjects=[p],c.pulsePeriod=0):v<g?(c.selectedObjects=d,c.pulsePeriod=1.6):c.selectedObjects=[]}return{render(v){_(v),u.render()},setSize(v,S){u.setSize(v,S)},hover(v){p=v},showcase(v,S,T=4){d=v,g=S+T},dispose(){u.dispose(),o.dispose()}}}function iR(a){const t=new Set;a.traverse(n=>{n.geometry?.dispose(),(Array.isArray(n.material)?n.material:n.material?[n.material]:[]).forEach(o=>{Object.values(o).forEach(u=>u?.isTexture&&t.add(u)),o.dispose()})}),t.forEach(n=>n.dispose())}const $l=[{name:"about.md",title:"# About Me",lines:["Full-Stack Software Engineer based in Pretoria, South Africa.","Focused on C# / ASP.NET Core, Blazor, React, TypeScript & 3D WebGL.","","## Engineering Philosophy","- Build resilient, self-hosted distributed systems with clean APIs.","- Craft responsive, interactive UIs with tactile feedback.","- Continuous learner: AWS Cloud & Azure certified."]},{name:"projects.md",title:"# Featured Projects",lines:["1. Drivephile (Cloud File Platform)","   .NET 10 Web API, PostgreSQL, MinIO S3, React & Blazor Admin.","2. Interactive 3D Dev Room","   Procedural Three.js scene with Web Audio synth & physics curtains.","3. E-Commerce Storefront","   Angular SPA backed by ASP.NET Core & SQL Server."]},{name:"stack.json",title:'{ "core_stack": {',lines:['  "backend": ["C#", ".NET 10", "ASP.NET Core", "Go", "Node.js"],','  "frontend": ["React", "TypeScript", "Blazor", "Three.js", "Tailwind"],','  "data_infra": ["PostgreSQL", "SQL Server", "MinIO", "Docker"],','  "location": "Pretoria, Gauteng, ZA"',"} }"]},{name:"contact.md",title:"# Connect & Collaborate",lines:["Status: Open to Software Engineering roles & creative collaborations.","","- GitHub:   github.com/PLM-18","- Location: Pretoria, South Africa (SAST / UTC+2)","- Tip:      Click any file on the left sidebar to switch tabs!"]}],gr=175;function aR(a,t){if(a>185||t<60)return null;const n=Math.floor((t-66)/44);return n>=0&&n<$l.length?n:-1}function sR(a,t){const n=oa,s=Io;a.fillStyle="#0d1117",a.fillRect(0,0,n,s),a.fillStyle="#161b22",a.fillRect(0,0,n,30),["#ff5f56","#ffbd2e","#27c93f"].forEach((u,c)=>{a.fillStyle=u,a.beginPath(),a.arc(18+c*18,15,5,0,7),a.fill()}),a.fillStyle="#8b949e",a.font="bold 13px monospace",a.fillText(`PORTFOLIO EXPLORER — ${$l[t].name}`,85,19),a.fillStyle="#090d14",a.fillRect(0,30,gr,s-30),a.strokeStyle="#21262d",a.beginPath(),a.moveTo(gr,30),a.lineTo(gr,s),a.stroke(),a.fillStyle="#6e7681",a.font="bold 11px sans-serif",a.fillText("FILES (CLICK TO OPEN)",14,52),$l.forEach((u,c)=>{const f=66+c*44,p=c===t;p&&(a.fillStyle="rgba(39, 225, 255, 0.14)",a.fillRect(6,f,gr-12,36),a.fillStyle="#27e1ff",a.fillRect(6,f,3,36)),a.fillStyle=p?"#ffffff":"#8b949e",a.font=(p?"bold ":"")+"14px monospace",a.fillText((p?"▾ ":"▸ ")+u.name,16,f+22)});const o=$l[t];a.fillStyle="#27e1ff",a.font='bold 20px "Segoe UI", sans-serif',a.fillText(o.title,gr+24,68),a.strokeStyle="#21262d",a.beginPath(),a.moveTo(gr+24,80),a.lineTo(n-24,80),a.stroke(),o.lines.forEach((u,c)=>{u.startsWith("##")?(a.fillStyle="#ff7b72",a.font='bold 16px "Segoe UI", sans-serif'):u.startsWith("-")||/^\d\./.test(u)?(a.fillStyle="#79c0ff",a.font='14px "Segoe UI", sans-serif'):(a.fillStyle="#c9d1d9",a.font='14px "Segoe UI", sans-serif'),a.fillText(u,gr+24,110+c*28)})}const rR="/assets/carlos-prates-DqCXNMo4.jpg",oR="/assets/max-verstappen-DJunQoW0.jpg",lR="/assets/real-madrid-CfUIdkdR.png",uR=[{name:"MMA",icon:"🥊",c:["#c2410c","#7c2d12"],kind:"img",img:rR,cap:"Carlos Prates",sub:"MMA",tint:355},{name:"Formula 1",icon:"🏎️",c:["#1d4ed8","#1e3a8a"],kind:"img",img:oR,cap:"Max Verstappen",sub:"Red Bull Racing",tint:215},{name:"Gaming",icon:"🎮",c:["#7e22ce","#4c1d95"],kind:"games",cap:"Gaming",sub:"Currently in rotation"},{name:"Running",icon:"🏃",c:["#16a34a","#14532d"],kind:"runner",cap:"Running",sub:"Pavement, early mornings"},{name:"Football",icon:"⚽",c:["#ca8a04","#78350f"],kind:"logo",img:lR,cap:"Real Madrid",sub:"Hala Madrid"},{name:"Photography",icon:"📷",c:["#0e7490","#164e63"],kind:"photog",cap:"Photography",sub:"Chasing light"}],l1=["Forza Horizon 4","EA FC","Battlefield","Need for Speed","Euro Truck Simulator"];function e0(a,t,n,s,o,u){const c=u*.35%1.8-.4,f=a.createLinearGradient(t+s*(c-.25),n,t+s*(c+.25),n+o*.6);f.addColorStop(0,"rgba(255,255,255,0)"),f.addColorStop(.5,"rgba(255,255,255,0.45)"),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.fillRect(t,n,s,o)}function cR(a,t,n,s,o,u,c,f,p){const d=Math.max(o/t.width,u/t.height)*c;a.drawImage(t,n+o/2-t.width*d/2+f,s+u/2-t.height*d/2+p,t.width*d,t.height*d)}const hM=a=>a&&a.complete&&a.naturalWidth;function fR(a,t,n,s,o,u,c){a.save(),a.beginPath(),a.rect(n,s,o,u),a.clip();const f=(t.tint+Math.sin(c*.8)*25+360)%360,p=a.createLinearGradient(n,s,n+o,s+u);p.addColorStop(0,`hsl(${f},85%,74%)`),p.addColorStop(1,`hsl(${(f+50)%360},85%,62%)`),a.fillStyle=p,a.fillRect(n,s,o,u),a.fillStyle="rgba(255,255,255,0.4)";for(let d=0;d<6;d++)a.fillRect(n+(c*70*(1+d*.2)+d*37)%(o+40)-20,s+8+d*(u/6),26,2);hM(t.image)&&(a.globalCompositeOperation="multiply",cR(a,t.image,n,s,o,u,1.1+.06*Math.sin(c*.7),Math.sin(c*.5)*5,Math.cos(c*.4)*3),a.globalCompositeOperation="source-over"),e0(a,n,s,o,u,c),a.fillStyle="rgba(0,0,0,0.07)";for(let d=s;d<s+u;d+=3)a.fillRect(n,d,o,1);a.restore()}function hR(a,t,n,s,o,u,c){a.save(),a.beginPath(),a.rect(n,s,o,u),a.clip();const f=n+o/2,p=s+u/2;a.fillStyle="#0b1b4a",a.fillRect(n,s,o,u);const d=a.getTransform();a.translate(f,p),a.rotate(c*.25);for(let _=0;_<12;_++)a.rotate(Math.PI/6),a.fillStyle=_%2?"rgba(250,204,21,0.24)":"rgba(255,255,255,0.08)",a.beginPath(),a.moveTo(0,0),a.lineTo(-18,-110),a.lineTo(18,-110),a.fill();a.setTransform(d),a.restore(),a.save(),a.beginPath(),a.rect(n,s,o,u),a.clip();const g=t.image;if(hM(g)){const _=1+.05*Math.sin(c*2.4),v=.82+Math.cos(c*1.1)*.18,S=u*.8,T=S*g.width/g.height;a.translate(f,p+Math.sin(c*1.6)*3),a.scale(_*v,_),a.drawImage(g,-T/2,-S/2,T,S)}a.restore(),e0(a,n,s,o,u,c)}function dR(a,t,n,s,o,u){a.save(),a.beginPath(),a.rect(t,n,s,o),a.clip();const c=a.createLinearGradient(0,n,0,n+o);c.addColorStop(0,"#fcd34d"),c.addColorStop(.6,"#fb923c"),c.addColorStop(1,"#be185d"),a.fillStyle=c,a.fillRect(t,n,s,o),a.fillStyle="#fef08a",a.beginPath(),a.arc(t+s*.76,n+28,17,0,7),a.fill();const f=n+o-24;a.fillStyle="#7f1d1d",a.fillRect(t,f,s,24),a.strokeStyle="rgba(255,255,255,0.75)",a.lineWidth=2;for(let _=0;_<6;_++){const v=t+((_*28-u*90)%(s+28)+s+28)%(s+28)-14;a.beginPath(),a.moveTo(v,f+13),a.lineTo(v+14,f+13),a.stroke()}const p=Math.sin(u*8),d=t+s*.42,g=f-50-Math.abs(p)*4;a.lineCap="round",a.strokeStyle="#1e293b",a.lineWidth=7,a.beginPath(),a.moveTo(d,g+30),a.lineTo(d+p*17,f-6-Math.max(0,-p)*9),a.moveTo(d,g+30),a.lineTo(d-p*17,f-6-Math.max(0,p)*9),a.stroke(),a.strokeStyle="#38bdf8",a.lineWidth=13,a.beginPath(),a.moveTo(d,g+6),a.lineTo(d+3,g+30),a.stroke(),a.strokeStyle="#f1c27d",a.lineWidth=5,a.beginPath(),a.moveTo(d,g+12),a.lineTo(d-p*15+6,g+25),a.moveTo(d,g+12),a.lineTo(d+p*15+6,g+22),a.stroke(),a.fillStyle="#f1c27d",a.beginPath(),a.arc(d+4,g-8,10,0,7),a.fill(),a.fillStyle="#111827",a.beginPath(),a.arc(d+4,g-10,10,Math.PI,0),a.fill(),a.fillStyle="#ef4444",a.fillRect(d-6,g-11,20,4),a.restore()}function pR(a,t,n,s,o,u){a.save(),a.beginPath(),a.rect(t,n,s,o),a.clip();const c=a.createLinearGradient(t,n,t+s,n+o);c.addColorStop(0,"#0e7490"),c.addColorStop(1,"#312e81"),a.fillStyle=c,a.fillRect(t,n,s,o);for(let v=0;v<7;v++)a.fillStyle=`hsla(${180+v*25},90%,70%,0.25)`,a.beginPath(),a.arc(t+(v*53+u*6)%s,n+14+v*31%(o-20),8+v%3*4,0,7),a.fill();const f=t+s/2,p=n+o*.4;a.fillStyle="#334155",a.beginPath(),a.ellipse(f,n+o,48,34,0,Math.PI,0),a.fill(),a.fillStyle="#e0ac69",a.beginPath(),a.arc(f,p,23,0,7),a.fill(),a.fillStyle="#3b2a20",a.beginPath(),a.arc(f,p-4,23,Math.PI*1.02,Math.PI*1.98),a.fill(),a.fillStyle="#0f172a",a.fillRect(f-30,p+6,60,28),a.fillStyle="#475569",a.beginPath(),a.arc(f,p+20,12,0,7),a.fill(),a.fillStyle="#7dd3fc",a.beginPath(),a.arc(f,p+20,6.5,0,7),a.fill(),a.strokeStyle="rgba(255,255,255,0.85)",a.lineWidth=2;const d=7,g=14;[[t+d,n+d,1,1],[t+s-d,n+d,-1,1],[t+d,n+o-d,1,-1],[t+s-d,n+o-d,-1,-1]].forEach(([v,S,T,E])=>{a.beginPath(),a.moveTo(v+T*g,S),a.lineTo(v,S),a.lineTo(v,S+E*g),a.stroke()});const _=Math.max(0,1-u%2.6/.35);_>0&&(a.fillStyle=`rgba(255,255,255,${_*.85})`,a.fillRect(t,n,s,o)),a.restore()}function mR(a,t,n,s,o,u){a.textAlign="left",a.save(),a.beginPath(),a.rect(t,n,s,o),a.clip(),a.fillStyle="#1b1035",a.fillRect(t,n,s,o);const c=Math.floor(u/1.2)%l1.length;a.fillStyle="#c4b5fd",a.font="bold 11px sans-serif",a.fillText("NOW PLAYING",t+10,n+18),l1.forEach((f,p)=>{const d=n+32+p*18;p===c&&(a.fillStyle="rgba(168,85,247,0.55)",a.fillRect(t+4,d-1,s-8,16)),a.fillStyle=p===c?"#ffffff":"#a5b4fc",a.font=(p===c?"bold ":"")+"10px sans-serif",a.fillText((p===c?"▶ ":"• ")+f,t+10,d+11)}),e0(a,t,n,s,o,u),a.restore()}function gR(a,t,n,s,o,u,c){switch(t.kind){case"img":return fR(a,t,n,s,o,u,c);case"logo":return hR(a,t,n,s,o,u,c);case"runner":return dR(a,n,s,o,u,c);case"photog":return pR(a,n,s,o,u,c);default:return mR(a,n,s,o,u,c)}}const ja=140,Xi=170,qn={x0:112,y0:56,x1:oa,y1:lu},vp={minus:[540,34,18,18],plus:[612,34,18,18],fit:[636,34,36,18]},u1={zoom:.75,panX:97,panY:6},vR=[-.06,.05,-.04,.05,-.05,.04],_p=(a,t,n)=>a>=n[0]&&a<=n[0]+n[2]&&t>=n[1]&&t<=n[1]+n[3];function _R(){const a=uR.map((c,f)=>{let p=null;return c.img&&(p=new Image,p.src=c.img),{...c,image:p,wx:14+f%3*172,wy:14+Math.floor(f/3)*200,rot:vR[f],flip:0,target:0}});let t=a.map((c,f)=>f);const n={...u1,selected:-1,drag:null},s=c=>{t=t.filter(f=>f!==c),t.push(c)};function o(c,f,p){const d=a[f],g=n.zoom,_=d.flip*Math.PI,v=Math.cos(_),S=v<0,T=1+.1*Math.sin(_);c.save(),c.translate(qn.x0+n.panX+(d.wx+ja/2)*g,qn.y0+n.panY+(d.wy+Xi/2)*g),c.rotate(d.rot*(1-d.flip)),c.scale(Math.max(.02,Math.abs(v))*g*T,g*T),c.shadowColor="rgba(0,0,0,0.55)",c.shadowBlur=14,c.shadowOffsetY=6,c.fillStyle="#f3efe2",c.fillRect(-ja/2,-Xi/2,ja,Xi),c.shadowColor="transparent";const E=-ja/2+8,x=-Xi/2+8,M=ja-16,R=Xi-48;if(c.textAlign="center",S)gR(c,d,E,x,M,R,p),c.textAlign="center",c.fillStyle="#1f2937",c.font='bold 15px "Segoe UI",sans-serif',c.fillText(d.cap,0,Xi/2-22),c.fillStyle="#6b7280",c.font='10px "Segoe UI",sans-serif',c.fillText(d.sub,0,Xi/2-8);else{const P=c.createLinearGradient(E,x,E+M,x+R);P.addColorStop(0,d.c[0]),P.addColorStop(1,d.c[1]),c.fillStyle=P,c.fillRect(E,x,M,R),c.font='46px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',c.fillStyle="#fff",c.fillText(d.icon,0,x+R/2+16),c.fillStyle="#1f2937",c.font='bold 16px "Segoe UI",sans-serif',c.fillText(d.name,0,Xi/2-16)}c.restore()}function u(c){const f=n.zoom;c.fillStyle="#2c2c2c",c.fillRect(0,0,oa,56),["#ff5f56","#ffbd2e","#27c93f"].forEach((p,d)=>{c.fillStyle=p,c.beginPath(),c.arc(18+d*18,15,5,0,7),c.fill()}),c.fillStyle="#e5e5e5",c.font='bold 12px "Segoe UI",sans-serif',c.textAlign="center",c.fillText("Hobbies  -  Figma",340,19),c.fillStyle="#0d99ff",bo(c,618,6,48,18,4),c.fill(),c.fillStyle="#fff",c.font='bold 11px "Segoe UI",sans-serif',c.fillText("Share",642,19),c.fillStyle="#383838",c.fillRect(0,30,oa,1),c.fillStyle="#0d99ff",bo(c,8,34,24,18,4),c.fill(),c.fillStyle="#fff",c.font='14px "Segoe UI",sans-serif',c.fillText("↖",20,48),c.fillStyle="#b3b3b3",["#","✎","T","○"].forEach((p,d)=>c.fillText(p,48+d*28,48)),c.fillStyle="#b3b3b3",c.font='16px "Segoe UI",sans-serif',c.fillText("−",549,48),c.fillText("+",621,48),c.font='11px "Segoe UI",sans-serif',c.fillText(`${Math.round(f*100)}%`,585,47),c.fillText("Fit",654,47),c.fillStyle="#2c2c2c",c.fillRect(0,56,112,300),c.fillStyle="#3d3d3d",c.fillRect(111,56,1,300),c.textAlign="left",c.fillStyle="#9a9a9a",c.font='bold 11px "Segoe UI",sans-serif',c.fillText("Layers",12,74),t.slice().reverse().forEach((p,d)=>{const g=86+d*24,_=n.selected===p;_&&(c.fillStyle="rgba(13,153,255,0.4)",bo(c,6,g,100,22,4),c.fill()),c.strokeStyle="#9a9a9a",c.lineWidth=1,c.strokeRect(14,g+6,9,9),c.fillStyle=_?"#fff":"#cfcfcf",c.font='11px "Segoe UI",sans-serif',c.fillText(a[p].name,30,g+15)})}return{draw(c,f){const p=n.zoom;c.fillStyle="#1e1e1e",c.fillRect(0,0,oa,Io),c.save(),c.beginPath(),c.rect(qn.x0,qn.y0,qn.x1-qn.x0,qn.y1-qn.y0),c.clip();const d=24*p,g=(n.panX%d+d)%d,_=(n.panY%d+d)%d;c.fillStyle="#3d3d3d";for(let v=qn.x0+g;v<qn.x1;v+=d)for(let S=qn.y0+_;S<qn.y1;S+=d)c.fillRect(v,S,1.5,1.5);if(t.forEach(v=>{const S=a[v];S.flip=xn(S.flip,S.target,.16),Math.abs(S.flip-S.target)<.003&&(S.flip=S.target),o(c,v,f)}),n.selected>=0){const v=a[n.selected],S=qn.x0+n.panX+v.wx*p,T=qn.y0+n.panY+v.wy*p,E=ja*p,x=Xi*p;c.strokeStyle="#0d99ff",c.lineWidth=1.5,c.strokeRect(S,T,E,x),[[S,T],[S+E,T],[S,T+x],[S+E,T+x]].forEach(([M,R])=>{c.fillStyle="#fff",c.fillRect(M-3,R-3,6,6),c.strokeRect(M-3,R-3,6,6)}),c.fillStyle="#0d99ff",bo(c,S+E/2-30,T+x+6,60,15,4),c.fill(),c.fillStyle="#fff",c.font='10px "Segoe UI",sans-serif',c.textAlign="center",c.fillText(`${ja} x ${Xi}`,S+E/2,T+x+17),c.textAlign="left"}c.restore(),u(c),fM(c,"fig")},pointerDown(c,f){if(f>=lu)return!1;if(f<56)return _p(c,f,vp.minus)?n.zoom=oi(n.zoom-.1,.4,1.4):_p(c,f,vp.plus)?n.zoom=oi(n.zoom+.1,.4,1.4):_p(c,f,vp.fit)&&Object.assign(n,u1),!0;if(c<qn.x0){const d=Math.floor((f-86)/24),g=t[t.length-1-d];return f>=86&&g!==void 0&&(n.selected=g,s(g)),!0}const p=n.zoom;for(let d=t.length-1;d>=0;d--){const g=t[d],_=a[g],v=qn.x0+n.panX+(_.wx+ja/2)*p,S=qn.y0+n.panY+(_.wy+Xi/2)*p,T=c-v,E=f-S,x=Math.cos(-_.rot),M=Math.sin(-_.rot),R=(T*x-E*M)/p,P=(T*M+E*x)/p;if(Math.abs(R)<=ja/2&&Math.abs(P)<=Xi/2)return n.selected=g,s(g),n.drag={type:"card",i:g,sx:c,sy:f,ox:_.wx,oy:_.wy,moved:0},!0}return n.selected=-1,n.drag={type:"pan",sx:c,sy:f,ox:n.panX,oy:n.panY,moved:0},!0},pointerMove(c,f){const p=n.drag;if(!p)return;const d=c-p.sx,g=f-p.sy;p.moved=Math.max(p.moved,Math.hypot(d,g)),p.type==="card"?(a[p.i].wx=p.ox+d/n.zoom,a[p.i].wy=p.oy+g/n.zoom):(n.panX=p.ox+d,n.panY=p.oy+g)},pointerUp(){const c=n.drag;n.drag=null,c&&c.type==="card"&&c.moved<5&&(a[c.i].target=a[c.i].target?0:1,a.every(f=>f.target===1)&&$e("flipall"))}}}const c1=44;function SR(){const a=["// Live Scratchpad — start typing on your keyboard!",'const workspace = { theme: "cyber-lofi", active: true };',""];return{handleKey(t){const n=a.length-1;if(t.key==="Backspace")a[n].length>0?a[n]=a[n].slice(0,-1):a.length>2&&a.pop();else if(t.key==="Enter")a.push(""),a.length>16&&a.shift();else{if(t.key==="Tab")return a[n]=(a[n]+"  ").slice(0,c1),!0;t.key.length===1&&(a[n].length>=c1?a.push(t.key):a[n]+=t.key)}return!1},draw(t,n,s){const o=oa,u=Io;t.fillStyle="#0b0f19",t.fillRect(0,0,o,u),t.fillStyle="#151b2b",t.fillRect(0,0,o,30),t.fillStyle="#7ee787",t.font="bold 13px monospace",t.fillText("scratchpad.ts  •  Live Keyboard Buffer",16,19);const c=a.slice(-8);c.forEach((p,d)=>{const g=62+d*26;t.fillStyle="#475569",t.font="13px monospace",t.fillText(String(d+1).padStart(2,"0"),16,g),t.fillStyle=d===0?"#64748b":"#e2e8f0",t.font="15px monospace",t.fillText(p,48,g),d===c.length-1&&Math.floor(n*2.5)%2===0&&(t.fillStyle="#27e1ff",t.fillRect(50+t.measureText(p).width,g-14,9,18))}),t.fillStyle="#0f1524",t.fillRect(16,275,o-32,92),t.fillStyle="#94a3b8",t.font="bold 12px sans-serif";const f=os[s.track];t.fillText(s.playing?`AUDIO OUTPUT: ${f.n} (${f.bpm} BPM)`:"AUDIO OUTPUT: IDLE",28,296);for(let p=0;p<28;p++){const g=6+(s.playing?s.freq[p%16]/255:.05)*52;t.fillStyle=`hsl(${190+p*4}, 90%, 60%)`,t.fillRect(28+p*22,358-g,15,g)}}}}const MR=.033;function xR(){const a=ii(oa,Io),t=ii(oa,Io),n=ii($m,t0),s=_R(),o=SR();let u="docs",c=0,f=0,p=0;function d(){u!=="fig"&&(sR(a.ctx,c),fM(a.ctx,u)),o.draw(t.ctx,p,sn),Vw(n.ctx,sn),a.texture.needsUpdate=t.texture.needsUpdate=n.texture.needsUpdate=!0}function g(_){u=_,_==="fig"&&(f=0,$e("figma")),d()}return{textures:{left:a.texture,right:t.texture,laptop:n.texture},get hobbiesOpen(){return u==="fig"},hobbies:s,redraw:d,tick(_){p=_,u==="fig"&&_-f>MR&&(f=_,s.draw(a.ctx,performance.now()/1e3),a.texture.needsUpdate=!0)},clickLeftMonitor(_,v){if(v>=lu){const T=Hw(_);T&&g(T);return}if(u==="fig")return;const S=aR(_,v);S===null?c=(c+1)%$l.length:S>=0&&(c=S),d()},handleKey(_){const v=o.handleKey(_);return d(),v}}}function yR({room:a,mats:t}){const n=ii(512,512,(p,d)=>{for(let g=0;g<8;g++){p.fillStyle=`hsl(26,${35+Math.random()*10}%,${28+Math.random()*10}%)`,p.fillRect(0,g*64,d,62),p.fillStyle="rgba(0,0,0,.35)",p.fillRect(0,g*64+62,d,2);for(let _=0;_<40;_++)p.fillStyle="rgba(0,0,0,.06)",p.fillRect(Math.random()*d,g*64+Math.random()*60,60+Math.random()*120,1)}});n.texture.wrapS=n.texture.wrapT=uf,n.texture.repeat.set(3,2);const s=new Xt(new ln(12,8),ee(16777215,{map:n.texture,roughness:.45}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,a.add(s);const o=ee(7173010,{roughness:.9});se(1.6,5,.3,o,-5.2,2.5,-4.15,a),se(8,5,.3,o,2,2.5,-4.15,a),se(2.4,1.5,.3,o,-3.2,.75,-4.15,a),se(2.4,1.3,.3,o,-3.2,4.35,-4.15,a),se(.3,5,8,o,-6.15,2.5,0,a),se(.3,5,8,o,6.15,2.5,0,a);const u=ee(4014424,{roughness:.95});u.shadowSide=ti;const c=new Xt(new ln(12.6,8.3),u);c.rotation.x=Math.PI/2,c.position.set(0,5,.15),c.castShadow=c.receiveShadow=!0,a.add(c);const f=ee(8028318,{roughness:.8});se(12,.12,.12,f,0,4.94,-3.94,a),[-1,1].forEach(p=>se(.12,.12,8,f,p*5.94,4.94,0,a)),se(12.6,.3,.3,o,0,4.85,4.15,a),Te(.42,.04,t.matteBlack,.6,4.98,-1.6,a),Te(.36,.02,ee(16773596,{emissive:16773596,emissiveIntensity:.6}),.6,4.955,-1.6,a),se(3.2,.2,.2,o,0,.1,-3.9,a)}function f1(a){return ii(512,400,(t,n,s)=>{const o=t.createLinearGradient(0,0,0,s);if(o.addColorStop(0,a?"#04061a":"#5db4ff"),o.addColorStop(1,a?"#242a5e":"#d9f1ff"),t.fillStyle=o,t.fillRect(0,0,n,s),a){t.fillStyle="#fff";for(let u=0;u<90;u++)t.fillRect(Math.random()*n,Math.random()*s*.7,1.5,1.5);t.fillStyle="#f4f1d8",t.beginPath(),t.arc(380,90,28,0,7),t.fill(),t.fillStyle="#10143a",t.beginPath(),t.arc(392,84,26,0,7),t.fill()}else t.fillStyle="#fff6c8",t.beginPath(),t.arc(120,90,34,0,7),t.fill(),t.fillStyle="rgba(255,255,255,.85)",[[300,90],[400,140],[200,170]].forEach(([u,c])=>{for(let f=0;f<4;f++)t.beginPath(),t.arc(u+f*24,c-f%2*10,24,0,7),t.fill()});for(let u=0;u<14;u++){const c=30+Math.random()*30,f=80+Math.random()*130,p=u*38-10;if(t.fillStyle=a?"#0a0d24":"#6f8aa8",t.fillRect(p,s-f,c,f),a){t.fillStyle="#ffd877";for(let d=0;d<f/16;d++)for(let g=0;g<c/12;g++)Math.random()<.35&&t.fillRect(p+4+g*12,s-f+6+d*16,5,7)}}})}const _a=1.1,xo=2,h1=1.2;function TR({room:a}){const t=new Xt(new ln(9,7),new Cn({map:f1(!0).texture}));t.position.set(-3.2,2.6,-6);const n=new Xt(new ln(9,7),new Cn({map:f1(!1).texture,transparent:!0,depthWrite:!1}));n.position.set(-3.2,2.6,-5.9),a.add(t,n);const s=ua(new He,"window","Window (Open / Close)");a.add(s);const o=ee(15263982,{roughness:.5});se(2.5,.1,.2,o,-3.2,1.55,-4.05,s),se(2.5,.1,.2,o,-3.2,3.65,-4.05,s),se(.1,2.2,.2,o,-4.35,2.6,-4.05,s),se(.1,2.2,.2,o,-2.05,2.6,-4.05,s),se(2.8,.06,.4,o,-3.2,1.5,-3.85,s);const u=new Xt(new ln(_a*2,xo),new Cn({transparent:!0,opacity:0,depthWrite:!1}));u.position.set(-3.2,2.6,-3.99),s.add(u);const c=new Po({color:12573951,transparent:!0,opacity:.22,depthWrite:!1,roughness:.05,metalness:.1});function f(g){const _=new He;_.position.set(-3.2+g*_a,2.6,-4.11),s.add(_);const v=new He;return v.position.x=-g*_a/2,_.add(v),se(_a,.06,.07,o,0,xo/2-.03,0,v),se(_a,.06,.07,o,0,-xo/2+.03,0,v),se(.06,xo,.07,o,-_a/2+.03,0,0,v),se(.06,xo,.07,o,_a/2-.03,0,0,v),se(_a,.04,.04,o,0,.1,0,v),se(.03,.14,.04,ee(10134453,{metalness:.8,roughness:.3}),g*(_a/2-.08),0,.05,v),v.add(new Xt(new ln(_a-.06,xo-.06),c)),_}const p=f(-1),d=f(1);return{update(g){n.material.opacity=g.day,p.rotation.y=h1*g.window,d.rotation.y=-h1*g.window}}}function bR({room:a}){Te(.025,3.8,ee(2236962),-3.2,3.95,-3.8,a,0).rotation.z=Math.PI/2;const t=ee(9068464,{roughness:.95,side:ti}),n=[-1,1].map(s=>{const o=new Xt(new ln(1.4,2.6,16,10),t);return o.position.set(-3.2+s*1.55,2.6,-3.82),o.castShadow=o.receiveShadow=!0,ua(o,"curtains","Curtains (Draw / Open)"),o.userData.side=s,o.userData.base=o.geometry.attributes.position.array.slice(),a.add(o),o});return{update(s,o){n.forEach(u=>{u.scale.x=xn(.28,1,o.curtains),u.position.x=-3.2+u.userData.side*xn(1.55,.68,o.curtains);const c=u.geometry.attributes.position,f=u.userData.base;for(let p=0;p<c.count;p++){const d=f[p*3],g=f[p*3+1],_=Math.pow((1.3-g)/2.6,1.2);c.setZ(p,Math.sin(d*13)*.06+o.window*_*(.28+.15*Math.sin(s*1.4+d*3)+.12*Math.sin(s*3.1+g*5+d*5)))}c.needsUpdate=!0,u.geometry.computeVertexNormals()})}}}function ER({room:a,mats:t}){je(5.2,.12,1.5,t.wood,1.2,1.5,-3.2,a,.03),[-1.25,3.65].forEach(c=>{je(.12,1.44,1.3,t.black,c,.72,-3.2,a,.02),je(.12,.08,1.5,t.black,c,.04,-3.2,a,.02)}),se(5,.1,.05,t.black,1.2,1.3,-3.8,a);const n=ii(1024,256,(c,f,p)=>{c.fillStyle="#161924",c.fillRect(0,0,f,p),c.strokeStyle="rgba(255,255,255,.06)";for(let d=0;d<f;d+=32)c.beginPath(),c.moveTo(d,0),c.lineTo(d,p),c.stroke();for(let d=0;d<p;d+=32)c.beginPath(),c.moveTo(0,d),c.lineTo(f,d),c.stroke();c.strokeStyle="#27e1ff",c.setLineDash([10,6]),c.lineWidth=3,c.strokeRect(10,10,f-20,p-20)}),s=ee(1448228,{roughness:.95}),o=new Xt(new la(5,.02,1.3),[s,s,ee(16777215,{map:n.texture,roughness:.95}),s,s,s]);o.position.set(1.2,1.57,-3.25),o.receiveShadow=!0,a.add(o),se(5.5,.02,3.6,ee(3813212,{roughness:1}),1.2,.011,-1.6,a);const u=new Cn({color:16711935});return se(4.4,.04,.04,u,1.2,3.12,-3.97,a),se(4.8,.03,.03,u,1.2,1.4,-3.88,a),{update(c){Af(u.color,c,1.6)}}}const Vl=1.62,Fs=.94,$a=.8,AR=1.58;function d1({room:a,mats:t},n,s,o,u,c){const f=ua(new He,u,c);f.position.set(n,AR,-3.56),f.rotation.y=s,a.add(f),je(.5,.022,.3,t.aluminium,0,.011,-.06,f,.01),je(.075,.72,.05,t.aluminium,0,.38,-.135,f,.012),se(.035,.08,.006,t.matteBlack,0,.2,-.108,f),je(.16,.16,.06,t.matteBlack,0,$a-.06,-.09,f,.01),je(Vl,Fs,.032,t.dark,0,$a,0,f,.008),je(Vl*.62,Fs*.6,.05,t.dark,0,$a-.04,-.035,f,.02),se(Vl,.036,.036,t.matteBlack,0,$a-Fs/2+.018,.002,f),se(.11,.008,.006,t.aluminium,0,$a-Fs/2+.018,.021,f);const p=new Xt(new ln(Vl-.03,Fs-.055),new Cn({map:o}));p.position.set(0,$a+.01,.0165),f.add(p);const d=new Xt(new ln(Vl-.03,Fs-.055),new Cn({color:16777215,transparent:!0,opacity:.03,depthWrite:!1}));return d.position.set(0,$a+.01,.018),f.add(d),je(.12,.028,.035,t.matteBlack,0,$a+Fs/2+.014,-.005,f,.008),Te(.009,.01,us(1096065,1.7),0,$a+Fs/2+.014,.013,f,Math.PI/2),f.updateMatrixWorld(!0),[[0,.7,-.176],[0,.2,-.176],[0,.06,-.235]].map(([g,_,v])=>f.localToWorld(new k(g,_,v)))}function wR(a,{left:t,right:n}){return{leftCable:d1(a,.36,.12,t,"monitorLeft","Left Monitor: Docs and Hobbies apps (use the dock)"),rightCable:d1(a,2.04,-.12,n,"monitorRight","Live Scratchpad & Audio Spectrum")}}function RR({room:a,mats:t}){const n=[],s=us(2613759,1.6),o=[-.58,2.98].map((u,c)=>{const f=ua(new He,"music","Studio Speakers (Play / Pause)");f.position.set(u,1.58,-3.72),f.rotation.y=c?-.22:.22,a.add(f),je(.42,.8,.42,t.dark,0,.4,0,f,.03);const p=Te(.14,.04,ee(2764090,{roughness:.9}),0,.28,.215,f,Math.PI/2);Te(.05,.03,t.aluminium,0,.62,.215,f,Math.PI/2);const d=new Xt(new ra(.15,.01,6,24),s);return d.position.set(0,.28,.222),f.add(d),f.updateMatrixWorld(!0),n.push(f.localToWorld(new k(0,.16,-.212))),p});return{ports:n,update(u){o.forEach(c=>c.scale.setScalar(1+u*.18))}}}function CR({room:a,mats:t},n){const s=ua(new He,"laptop","Music Laptop (Click Prev / Play / Next)");s.position.set(-.9,1.58,-2.8),s.rotation.y=.1,a.add(s),je(.85,.03,.58,t.aluminium,0,.015,0,s,.012);const o=ii(256,100,(p,d,g)=>{p.fillStyle="#14161d",p.fillRect(0,0,d,g),p.fillStyle="#2e3342";for(let _=0;_<5;_++)for(let v=0;v<15;v++)p.fillRect(4+v*16.6,4+_*18.5,14,15)}),u=new Xt(new ln(.7,.27),ee(16777215,{map:o.texture,roughness:.6}));u.rotation.x=-Math.PI/2,u.position.set(0,.034,-.1),s.add(u),se(.3,.005,.16,ee(9344419),0,.032,.18,s);const c=new He;c.position.set(0,.03,-.29),c.rotation.x=-.3,s.add(c),je(.85,.55,.025,t.aluminium,0,.275,0,c,.01);const f=new Xt(new ln(.8,.5),new Cn({map:n}));return f.position.set(0,.275,.014),c.add(f),s.updateMatrixWorld(!0),s.localToWorld(new k(-.3,.014,-.295))}const DR=[[{l:"ESC",w:1},{l:"1",w:1},{l:"2",w:1},{l:"3",w:1},{l:"4",w:1},{l:"5",w:1},{l:"6",w:1},{l:"7",w:1},{l:"8",w:1},{l:"9",w:1},{l:"0",w:1},{l:"-",w:1},{l:"=",w:1},{l:"BKSP",w:2}],[{l:"TAB",w:1.5},{l:"Q",w:1},{l:"W",w:1},{l:"E",w:1},{l:"R",w:1},{l:"T",w:1},{l:"Y",w:1},{l:"U",w:1},{l:"I",w:1},{l:"O",w:1},{l:"P",w:1},{l:"[",w:1},{l:"]",w:1},{l:"\\",w:1.5}],[{l:"CAPS",w:1.75},{l:"A",w:1},{l:"S",w:1},{l:"D",w:1},{l:"F",w:1},{l:"G",w:1},{l:"H",w:1},{l:"J",w:1},{l:"K",w:1},{l:"L",w:1},{l:";",w:1},{l:"'",w:1},{l:"ENTER",w:2.25}],[{l:"SHIFT",w:2.25},{l:"Z",w:1},{l:"X",w:1},{l:"C",w:1},{l:"V",w:1},{l:"B",w:1},{l:"N",w:1},{l:"M",w:1},{l:",",w:1},{l:".",w:1},{l:"/",w:1},{l:"SHIFT",w:1.75},{l:"↑",w:1}],[{l:"CTRL",w:1.25},{l:"WIN",w:1.25},{l:"ALT",w:1.25},{l:"SPACE",w:6.25},{l:"ALT",w:1},{l:"FN",w:1},{l:"←",w:1},{l:"↓",w:1},{l:"→",w:1}]],Sp=.072,Mp=1024,xp=340,LR=new te;function NR({room:a,mats:t}){const n=new He;n.position.set(.95,1.58,-2.84),a.add(n),je(1.12,.032,.39,t.dark,0,.016,0,n,.01),je(1.12,.028,.12,ee(2303798,{roughness:.85}),0,.014,.255,n,.012);const s=[],o=[],u={};let c=0;const f=ii(Mp,xp),p=new Xt(new ln(15*Sp,5*.064),new Cn({map:f.texture,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(0,.061,0),n.add(p);const d=ee(1777454,{roughness:.45}),g=ee(2435901,{roughness:.45}),_=ee(872291,{roughness:.4});DR.forEach((x,M)=>{let R=0;const P=-.128+M*.064;x.forEach(D=>{const I=(-7.5+R+D.w/2)*Sp,U=D.w*Sp-.008,b=D.w>1&&D.l!=="SPACE",L=D.l==="ESC"||D.l==="ENTER"||D.l==="SPACE",H=new Xt(new la(U,.024,.052),L?_:b?g:d);H.position.set(I,.046,P),H.castShadow=!0,n.add(H);const F=new Cn({color:2613759}),X=new Xt(new la(U+.004,.006,.058),F);X.position.set(I,.034,P),n.add(X);const Y=s.length;s.push({mesh:H,baseY:.046,press:0,w:D.w,label:D.l,r:M,u:R}),o.push(F),D.l==="SPACE"&&(c=Y),D.l.length===1&&(u[D.l]=Y),D.l==="BKSP"&&(u.BACKSPACE=Y),(D.l==="ENTER"||D.l==="TAB"||D.l==="SHIFT")&&(u[D.l]=Y),R+=D.w})});function v(){const x=f.ctx;x.clearRect(0,0,Mp,xp),x.textAlign="center",x.textBaseline="middle",s.forEach(M=>{const R=(M.u+M.w/2)/15*Mp,P=(M.r+.5)/5*xp+M.press*8;x.font=M.label.length>1?"bold 16px sans-serif":"bold 26px sans-serif",x.fillStyle=M.press>.1?"#ffffff":M.label==="SPACE"?"#7ee787":"#27e1ff",x.fillText(M.label==="SPACE"?"━━━━━":M.label,R,P)}),f.texture.needsUpdate=!0}v();const S={};let T=!1;function E(x){if(x===" ")return c;const M=x.toUpperCase();return M in u?u[M]:Math.floor(Math.random()*s.length)}return{press(x,M){S[x]=E(M)},release(x){delete S[x]},releaseAll(){for(const x in S)delete S[x]},update(x){for(const R in S)s[S[R]].press=1;let M=!1;s.forEach((R,P)=>{M=M||R.press>.02,Af(o[P].color,LR.setHSL(((R.u+R.w*.5)*.04+x*.25)%1,1,.52),.7+R.press*1.2),R.press*=.84,R.mesh.position.y=R.baseY-R.press*.013}),(M||T)&&v(),T=M}}}function UR({room:a,mats:t}){const n=new He;n.position.set(2.15,1.6,-2.84),a.add(n);const s=new Xt(new qi(1,16,10),t.matteBlack);return s.scale.set(.07,.035,.11),s.castShadow=!0,n.add(s),se(.012,.012,.04,us(2613759,1.7),0,.033,-.03,n),{update(o,u){n.position.x=xn(n.position.x,2.15+o*.25,.2),n.position.z=xn(n.position.z,-2.84+u*.12,.2)}}}function PR(a){const t=new He;t.position.set(2.85,1.58,-2.84),a.add(t),Te(.085,.15,ee(15921128,{roughness:.4}),0,.075,0,t),Te(.07,.005,ee(2824720),0,.148,0,t);const n=new Xt(new ra(.05,.012,8,14,Math.PI),ee(15921128));return n.rotation.z=-Math.PI/2,n.position.set(.085,.075,0),t.add(n),[0,1,2].map(()=>{const s=new Xt(new qi(.03,6,6),new Cn({color:16777215,transparent:!0,opacity:.2,depthWrite:!1}));return t.add(s),s})}function OR(a,t){const n=new He;n.position.set(3.25,1.58,-2.84),a.add(n),Te(.125,.022,t.matteBlack,0,.011,0,n),Te(.115,.008,t.aluminium,0,.024,0,n),Te(.018,.48,t.aluminium,0,.26,0,n);const s=new Xt(new ra(.065,.022,12,24,Math.PI),t.matteBlack);s.rotation.z=Math.PI,s.rotation.y=Math.PI/2,s.position.set(0,.51,0),n.add(s),se(.048,.022,.13,t.matteBlack,0,.495,0,n);const o=new Xt(new ra(.145,.022,12,24,Math.PI),ee(2303798,{roughness:.5}));o.position.set(0,.36,0),n.add(o);const u=new Xt(new ra(.128,.014,10,20,Math.PI*.55),ee(1119002));u.rotation.z=Math.PI*.225,u.position.set(0,.365,0),n.add(u),[-.145,.145].forEach(c=>{se(.015,.08,.02,t.aluminium,c,.32,0,n),Te(.065,.048,t.matteBlack,c,.24,0,n,0).rotation.z=Math.PI/2,Te(.068,.022,ee(1711400,{roughness:.9}),c*.85,.24,0,n,0).rotation.z=Math.PI/2;const f=new Xt(new ra(.052,.006,8,24),us(16727717));f.rotation.y=Math.PI/2,f.position.set(c+(c>0?.025:-.025),.24,0),n.add(f)})}function IR(a,t){const n=new He;n.position.set(.06,1.59,-2.74),n.rotation.y=.4,a.add(n),se(.15,.012,.3,t.dark,0,0,0,n);const s=new Xt(new ln(.13,.28),new Cn({color:1915763}));s.rotation.x=-Math.PI/2,s.position.y=.0065,n.add(s),Te(.1,.14,ee(13218714),4.3,1.17,-3.5,a);for(let o=0;o<6;o++){const u=new Xt(new qi(.07,8,6),ee(4171883));u.scale.set(.6,1.4,.6),u.position.set(4.3+Math.cos(o)*.06,1.3+o%3*.04,-3.5+Math.sin(o)*.06),u.rotation.z=Math.cos(o)*.5,a.add(u)}}function BR({room:a,mats:t}){const n=PR(a);return OR(a,t),IR(a,t),{update(s){n.forEach((o,u)=>{const c=(s*.3+u/3)%1;o.position.set(Math.sin(s*2+u)*.02,.17+c*.25,0),o.material.opacity=.25*(1-c),o.scale.setScalar(1+c*2)})}}}function zR({room:a,mats:t}){const n=ua(new He,"deskLamp","Architect Lamp (On / Off)");n.position.set(3.48,1.58,-3.58),a.add(n),Te(.18,.045,t.matteBlack,0,.0225,0,n),Te(.15,.015,t.aluminium,0,.05,0,n),Te(.042,.09,t.matteBlack,0,.09,0,n);const s=new He;s.position.set(0,.12,0),s.rotation.z=-.34,n.add(s),se(.018,.56,.018,t.aluminium,-.018,.28,0,s),se(.018,.56,.018,t.aluminium,.018,.28,0,s),Te(.008,.42,new Po({color:14870768,metalness:.9}),0,.26,.022,s);const o=new He;o.position.set(.19,.64,0),n.add(o),Te(.036,.065,t.matteBlack,0,0,0,o,Math.PI/2),Te(.018,.075,t.aluminium,0,0,0,o,Math.PI/2);const u=new He;u.rotation.z=.72,o.add(u),se(.016,.54,.016,t.aluminium,-.015,.27,0,u),se(.016,.54,.016,t.aluminium,.015,.27,0,u);const c=new He;c.position.set(-.244,.894,.03),c.rotation.set(-.18,0,-.48),n.add(c),Te(.045,.1,t.matteBlack,0,.12,0,c),c.add(new Xt(new Vm(.22,.26,28,1,!0),ee(1777193,{side:ti,roughness:.35,metalness:.4})));const f=new Xt(new ra(.218,.008,8,28),t.aluminium);f.rotation.x=Math.PI/2,f.position.y=-.13,c.add(f);const p=new Xt(new qi(.085,16,12),us(16767392,2.6));return p.position.y=-.06,c.add(p),{cablePort:new k(3.48,1.595,-3.76),update(d){p.material.color.setHex(d.deskLamp?16767392:3882828).multiplyScalar(d.deskLamp?2.6:1)}}}const Qc={z:-1.5,rot:-.2},p1={z:-.95,rot:-.95};function FR({room:a,mats:t}){const n=ua(new He,"seat","Ergonomic Chair (Sit / Stand)");n.position.set(1.2,0,Qc.z),n.rotation.y=Qc.rot,a.add(n);const s=ee(1711400,{roughness:.6});Te(.075,.12,t.dark,0,.2,0,n),Te(.045,.62,t.aluminium,0,.5,0,n),se(.4,.05,.36,t.dark,0,.8,0,n),je(.95,.16,.95,s,0,.9,0,n,.06),je(.9,1.2,.14,s,0,1.55,.45,n,.05).rotation.x=-.08,je(.5,.3,.12,s,0,2.35,.5,n,.05),se(.1,1.1,.02,ee(2613759,{emissive:680048}),0,1.55,.38,n),[-.52,.52].forEach(o=>{se(.08,.05,.5,s,o,1.25,0,n),se(.06,.3,.06,s,o,1.07,.1,n)});for(let o=0;o<5;o++){const u=o*Math.PI*2/5,c=se(.7,.05,.07,t.dark,Math.sin(u)*.35,.14,Math.cos(u)*.35,n);c.rotation.y=u-Math.PI/2;const f=new Xt(new qi(.07,8,6),t.dark);f.position.set(Math.sin(u)*.7,.07,Math.cos(u)*.7),n.add(f)}return{setTucked(o){n.position.z=xn(p1.z,Qc.z,o),n.rotation.y=xn(p1.rot,Qc.rot,o)}}}function HR({room:a,mats:t}){je(.9,1.1,.9,ee(14672874,{roughness:.5}),4.5,.55,-3.5,a,.03),[.25,.55,.85].forEach(n=>se(.4,.03,.02,t.dark,4.5,n,-3.04,a)),je(1.3,.06,.4,t.wood,4.7,2.8,-3.8,a,.015)}const GR={na:[[-166,64],[-168,66],[-162,70],[-156,71],[-141,70],[-128,70],[-115,68],[-95,72],[-85,69],[-82,66],[-90,62],[-93,58],[-85,55],[-80,52],[-78,58],[-77,62],[-70,60],[-64,60],[-62,57],[-57,52],[-56,50],[-60,46],[-66,45],[-70,43],[-70,41],[-74,40],[-76,37],[-76,35],[-81,31],[-81,25],[-83,29],[-85,30],[-89,30],[-94,29],[-97,26],[-97,22],[-95,19],[-91,19],[-90,21],[-87,21],[-88,16],[-84,15],[-83,10],[-79,9],[-77,8],[-80,7],[-86,11],[-92,14],[-97,16],[-105,20],[-109,25],[-113,31],[-117,32],[-121,35],[-124,40],[-124,46],[-123,49],[-128,51],[-133,56],[-138,59],[-146,61],[-152,59],[-158,57],[-164,55],[-158,59],[-162,62]],gl:[[-73,78],[-60,82],[-30,83],[-20,80],[-20,72],[-30,68],[-42,60],[-50,62],[-54,68],[-60,76]],sa:[[-77,8],[-72,12],[-63,10],[-60,8],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-35],[-57,-38],[-62,-39],[-65,-45],[-68,-50],[-69,-54],[-72,-52],[-74,-46],[-73,-38],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-1],[-78,3]],eu:[[-9,43],[-9,37],[-5,36],[0,38],[3,43],[8,44],[12,42],[16,38],[18,40],[14,45],[19,42],[24,38],[27,37],[27,41],[36,36],[35,32],[39,22],[43,13],[52,16],[58,21],[56,26],[51,24],[50,27],[48,30],[52,28],[57,26],[62,25],[67,24],[72,21],[73,16],[77,8],[80,13],[80,16],[87,21],[91,22],[93,17],[98,15],[98,8],[101,3],[104,1.5],[103,6],[105,9],[108,11],[106,20],[110,21],[117,23],[122,30],[121,37],[119,39],[122,40],[126,38],[129,35],[130,42],[135,44],[141,52],[135,55],[142,59],[155,59],[163,60],[170,60],[180,65],[170,70],[150,71],[130,73],[110,77],[100,78],[80,73],[70,73],[60,69],[45,68],[40,66],[33,69],[28,71],[20,70],[14,66],[8,63],[5,60],[8,58],[12,56],[10,54],[8,54],[4,52],[2,51],[-2,48],[-5,48],[-1,46],[-2,44]],af:[[-17,21],[-16,28],[-10,30],[-6,36],[10,37],[11,33],[20,31],[25,32],[32,31],[33,30],[35,24],[38,18],[43,12],[51,12],[48,6],[41,-2],[40,-10],[39,-17],[35,-24],[33,-26],[32,-29],[28,-33],[20,-35],[18,-34],[18,-32],[15,-27],[12,-18],[13,-10],[9,-1],[9,4],[5,6],[-2,5],[-8,4],[-13,8],[-17,14]],mg:[[44,-25],[47,-25],[50,-15],[49,-12],[44,-16]],au:[[114,-22],[122,-18],[130,-12],[136,-12],[137,-16],[142,-11],[146,-19],[153,-26],[151,-34],[146,-39],[140,-38],[135,-34],[130,-32],[124,-34],[115,-34],[113,-26]],an:[[-180,-70],[-180,-90],[180,-90],[180,-70],[150,-68],[110,-66],[70,-68],[30,-70],[0,-70],[-40,-72],[-70,-72],[-100,-72],[-140,-76],[-180,-78]],uk:[[-5,50],[1,51],[1,53],[-2,56],[-3,58],[-6,58],[-5,55],[-3,54],[-5,52]],ie:[[-10,52],[-6,52],[-6,55],[-9,54]],jp:[[130,32],[135,34],[140,36],[142,40],[141,45],[144,44],[140,41],[137,37],[132,34]],su:[[95,5],[106,-6],[104,-6],[98,0]],bo:[[109,2],[117,7],[119,1],[116,-4],[110,-3]],jv:[[105,-6],[114,-8],[106,-7]],ng:[[131,-1],[141,-3],[150,-10],[141,-9],[137,-5]],nz:[[172,-34],[178,-38],[175,-41],[172,-41]],nz2:[[167,-46],[174,-41],[171,-45]],ic:[[-24,65],[-14,66],[-14,64],[-22,63]]},Sf={lon:28.19,lat:-25.75},yp=.26,Jc=.3,m1=.42,g1=.41,v1=.55;function VR(a,t,n){const s=a.createLinearGradient(0,0,0,n);s.addColorStop(0,"#0a2018"),s.addColorStop(.5,"#0c2a1f"),s.addColorStop(1,"#08170f"),a.fillStyle=s,a.fillRect(0,0,t,n),a.strokeStyle="rgba(94,234,160,0.10)",a.lineWidth=1;for(let f=-180;f<=180;f+=30){const p=(f+180)/360*t;a.beginPath(),a.moveTo(p,0),a.lineTo(p,n),a.stroke()}for(let f=-60;f<=60;f+=30){const p=(90-f)/180*n;a.beginPath(),a.moveTo(0,p),a.lineTo(t,p),a.stroke()}Object.entries(GR).forEach(([f,p])=>{const d=f==="af"||f==="mg";a.beginPath(),p.forEach(([g,_],v)=>{const S=(g+180)/360*t,T=(90-_)/180*n;v?a.lineTo(S,T):a.moveTo(S,T)}),a.closePath(),a.fillStyle=d?"#2f9d57":"#1f6b3b",a.fill(),a.lineWidth=2,a.strokeStyle=d?"rgba(170,255,195,0.75)":"rgba(120,230,160,0.35)",a.stroke()});const o=(Sf.lon+180)/360*t,u=(90-Sf.lat)/180*n,c=a.createRadialGradient(o,u,0,o,u,26);c.addColorStop(0,"rgba(255,255,255,0.45)"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(o-26,u-26,52,52)}function kR(a,t,n){const s=(a+180)/360*Math.PI*2,o=(90-t)*Math.PI/180;return new k(-n*Math.cos(s)*Math.sin(o),n*Math.cos(o),n*Math.sin(s)*Math.sin(o))}function XR({room:a,camera:t},n){const s=ua(new He,"globe","Globe (click for Pretoria coordinates)");s.position.set(4.3,2.83,-3.8),a.add(s);const o=ee(12088115,{metalness:.85,roughness:.28});Te(.16,.03,o,0,.015,0,s),Te(.035,.09,o,0,.075,0,s);const u=new Xt(new ra(Jc,.012,10,72),o);u.position.y=m1,u.castShadow=!0,s.add(u);const c=new He;c.position.y=m1,c.rotation.z=g1,s.add(c),Te(.008,Jc*2,o,0,0,0,c),Te(.022,.03,o,0,Jc,0,c),Te(.022,.03,o,0,-Jc,0,c);const f=ii(1024,512,VR),p=new Xt(new qi(yp,48,32),ee(16777215,{map:f.texture,emissive:16777215,emissiveMap:f.texture,emissiveIntensity:.32,roughness:.5,metalness:.15}));p.castShadow=!0,c.add(p),c.add(new Xt(new qi(yp*1.05,32,24),new Cn({color:4054148,transparent:!0,opacity:.08,side:ei,depthWrite:!1})));const d=kR(Sf.lon,Sf.lat,yp),g=new He;g.position.copy(d),g.quaternion.setFromUnitVectors(new k(0,1,0),d.clone().normalize()),p.add(g),Te(.004,.05,ee(16726876),0,.025,0,g);const _=new Xt(new qi(.014,12,10),new Cn({color:16723285}));_.position.y=.055,g.add(_);const v=[0,1].map(()=>{const U=new Xt(new Xm(.012,.016,24),new Cn({color:7140008,side:ti,transparent:!0,depthWrite:!1}));return U.rotation.x=-Math.PI/2,U.position.y=.003,g.add(U),U}),S=(()=>{const U=Math.hypot(d.x,d.z);return Math.atan2(d.z,d.x)-Math.acos(oi(d.y*Math.tan(g1)/U,-1,1))})();let T=0,E=0,x=0,M=!1,R=0,P=0;const D=new k;function I(){s.getWorldPosition(D),D.y+=.95,D.project(t),!(D.z>1)&&n.placeGeo((D.x*.5+.5)*innerWidth,(-D.y*.5+.5)*innerHeight)}return{focus(){const U=new Date().toLocaleTimeString("en-ZA",{timeZone:"Africa/Johannesburg",hour:"2-digit",minute:"2-digit"});Bw(`SAST ${U}  |  1,339 m above sea level`),M=!0,x=5,R=performance.now()+7e3,P++,$e("globe"),P>=5&&$e("cart"),Hn.getState().day||$e("nightnav")},update(U,b){if(x>0){x-=b;let L=S-T;L=Math.atan2(Math.sin(L),Math.cos(L)),T+=L*Math.min(1,b*3.2)}else T+=b*v1,E+=b*v1,E>Math.PI*6&&$e("tour");p.rotation.y=T,v.forEach((L,H)=>{const F=(U*.8+H*.5)%1;L.scale.setScalar(1+F*4),L.material.opacity=.85*(1-F)}),_.scale.setScalar(1+.2*Math.sin(U*6)),M&&(I(),x<=0&&performance.now()>R&&(M=!1,zw()))}}}function WR({room:a}){const t=new He;t.position.set(5.3,0,-3.3),a.add(t),Te(.25,.5,ee(13218714),0,.25,0,t);for(let n=0;n<10;n++){const s=n*.9,o=new Xt(new qi(.2,10,8),ee(3116878));o.scale.set(.5,1.6,.25),o.position.set(Math.sin(s)*.22,.8+n*.1,Math.cos(s)*.22),o.rotation.set(Math.cos(s)*.6,0,-Math.sin(s)*.6),o.castShadow=!0,t.add(o)}return{update(n,s){t.rotation.z=Math.sin(n*1.7)*.025*s.window}}}function qR({room:a,scene:t,mats:n}){const s=ua(new He,"floorLamp","Floor Lamp (On / Off)");s.position.set(-4.9,0,-2.35),a.add(s),Te(.25,.05,n.dark,0,.025,0,s),Te(.03,2.6,n.aluminium,0,1.3,0,s);const o=new Xt(new cu(.18,.34,.5,24,1,!0),ee(15325364,{side:ti}));o.position.y=2.75,s.add(o);const u=new Xt(new qi(.07,10,8),us(16769192,2.4));u.position.y=2.7,s.add(u);const c=of(16762496,1.1,9,-4.9,2.8,-2.35);return t.add(c),{update(f){c.intensity=xn(c.intensity,f.floorLamp?1.1*xr:0,.1),o.material.emissive.setHex(f.floorLamp?7034160:0),u.material.color.setHex(f.floorLamp?16769192:4473924).multiplyScalar(f.floorLamp?2.4:1)}}}const YR=[["buy coffee","#ffe066",-1.75,3.4,.08],["TODO: fix bug 42","#ff9bd2",-1.35,3.35,-.06],["wifi: ask Sam","#9be7ff",-1.65,2.95,.05],["ship it!","#b9f6ca",-1.2,2.9,-.04],["call mom","#ffd29b",-1.5,2.5,.1]];function ZR(a){return YR.map(([t,n,s,o,u])=>{const c=ii(128,128,(p,d,g)=>{p.fillStyle=n,p.fillRect(0,0,d,g),p.fillStyle="rgba(0,0,0,.08)",p.fillRect(0,g-14,d,14),p.fillStyle="#2a2a2a",p.font='bold 20px "Segoe Print","Comic Sans MS",cursive',p.textAlign="center",t.split(" ").forEach((_,v,S)=>p.fillText(_,64,64+(v-(S.length-1)/2)*24))}),f=new Xt(new ln(.3,.3),ee(16777215,{map:c.texture,roughness:.9}));return f.position.set(s,o,-3.985),f.rotation.z=u,f.castShadow=!0,ua(f,"note","Sticky Note"),f.userData.r=u,a.add(f),f})}function jc(a,t,n,s,o){se(.05,1.4+.1,1+.1,t,s*5.97,2.9,n,a);const f=new Xt(new ln(1,1.4),ee(16777215,{map:ii(300,420,o).texture,roughness:.8}));f.position.set(s*5.94,2.9,n),f.rotation.y=-s*Math.PI/2,a.add(f)}function Tp(a,t,n,s,o,u,c){se(o+.1,u+.1,.05,t,n,s,-3.975,a);const f=new Xt(new ln(o,u),ee(16777215,{map:c.texture,roughness:.8}));f.position.set(n,s,-3.945),a.add(f)}function KR(a,t){jc(a,t,-3.1,-1,(n,s,o)=>{const u=n.createLinearGradient(0,0,0,o);u.addColorStop(0,"#1a0b3d"),u.addColorStop(.6,"#ff4fa3"),u.addColorStop(1,"#ffb347"),n.fillStyle=u,n.fillRect(0,0,s,o),n.fillStyle="#ffe066",n.beginPath(),n.arc(150,190,70,0,7),n.fill(),n.fillStyle="#1a0b3d",n.fillRect(0,270,s,150),n.strokeStyle="#27e1ff",n.lineWidth=2;for(let c=0;c<10;c++)n.beginPath(),n.moveTo(150,270),n.lineTo(c*34-10,420),n.stroke(),n.beginPath(),n.moveTo(0,285+c*c*1.6),n.lineTo(s,285+c*c*1.6),n.stroke();n.fillStyle="#fff",n.font="bold 26px sans-serif",n.textAlign="center",n.fillText("NIGHT DRIVE",150,50)}),jc(a,t,-1.6,-1,(n,s,o)=>{n.fillStyle="#0a0a14",n.fillRect(0,0,s,o);const u=["00100000100","00010001000","00111111100","01101110110","11111111111","10111111101","10100000101","00011011000"];n.fillStyle="#7ee787",u.forEach((c,f)=>[...c].forEach((p,d)=>{p==="1"&&n.fillRect(51+d*18,110+f*18,17,17)})),n.fillStyle="#fff",n.font="bold 24px monospace",n.textAlign="center",n.fillText("INSERT COIN",150,350)}),jc(a,t,-3.1,1,(n,s,o)=>{const u=n.createLinearGradient(0,0,0,o);u.addColorStop(0,"#bfe0ff"),u.addColorStop(1,"#fdf3ff"),n.fillStyle=u,n.fillRect(0,0,s,o),n.fillStyle="#5b3a29",n.fillRect(142,220,16,140),n.fillStyle="#9b6bd6";for(let c=0;c<34;c++)n.beginPath(),n.arc(150+Math.cos(c*1.9)*(30+c*2.3),170+Math.sin(c*2.7)*(18+c*1.6),22,0,7),n.fill();n.fillStyle="#7aa86b",n.fillRect(0,360,s,60),n.fillStyle="#2c2250",n.font="bold 28px sans-serif",n.textAlign="center",n.fillText("PRETORIA",150,50)}),jc(a,t,-1.6,1,(n,s,o)=>{n.fillStyle="#f3e3c3",n.fillRect(0,0,s,o),n.fillStyle="#14141c",n.beginPath(),n.arc(150,190,115,0,7),n.fill(),n.strokeStyle="#3a3a48";for(let u=40;u<112;u+=8)n.beginPath(),n.arc(150,190,u,0,7),n.stroke();n.fillStyle="#e0603a",n.beginPath(),n.arc(150,190,34,0,7),n.fill(),n.fillStyle="#14141c",n.font="bold 30px sans-serif",n.textAlign="center",n.fillText("LO-FI NIGHTS",150,380)})}function QR(a,t){Tp(a,t,.15,3.75,.7,.9,ii(300,380,(n,s,o)=>{n.fillStyle="#0c0a1c",n.fillRect(0,0,s,o);for(let u=0;u<7;u++)n.strokeStyle=u%2?"#ff3ea5":"#27e1ff",n.lineWidth=5,n.beginPath(),n.arc(150,190,24+u*20,0,7),n.stroke()})),Tp(a,t,1.25,3.75,1,.7,ii(400,280,(n,s,o)=>{const u=n.createLinearGradient(0,0,0,o);u.addColorStop(0,"#ff9a5a"),u.addColorStop(.6,"#ffd9a0"),n.fillStyle=u,n.fillRect(0,0,s,o),n.fillStyle="#35405e",n.beginPath(),n.moveTo(0,170),n.lineTo(90,70),n.lineTo(170,150),n.lineTo(260,50),n.lineTo(400,170),n.fill(),n.fillStyle="#2a6f97",n.fillRect(0,170,s,110),n.fillStyle="rgba(255,255,255,.25)";for(let c=0;c<10;c++)n.fillRect(Math.random()*350,180+c*10,50,2)})),Tp(a,t,2.35,3.75,.7,.9,ii(300,380,(n,s,o)=>{n.fillStyle="#e9dcc3",n.fillRect(0,0,s,o),n.fillStyle="#e0603a",n.beginPath(),n.arc(150,150,70,0,7),n.fill(),n.strokeStyle="#2c3e50",n.lineWidth=4;for(let u=0;u<5;u++){n.beginPath(),n.moveTo(30,250+u*20);for(let c=0;c<=240;c+=10)n.lineTo(30+c,250+u*20+Math.sin(c/20+u)*6);n.stroke()}}))}function JR({room:a,mats:t}){const n=ZR(a);return KR(a,t.dark),QR(a,t.dark),{update(s,o){n.forEach((u,c)=>{u.rotation.z=u.userData.r+Math.sin(s*3+c*2)*.05*o.window})}}}function jR({room:a,mats:t}){const n=ii(256,256),s=ua(new He,"clock","Wall Clock (Day / Night)");s.position.set(4.7,3.9,-3.95),a.add(s),Te(.43,.06,t.dark,0,0,0,s,Math.PI/2);const o=new Xt(new Gm(.39,48),new Cn({map:n.texture}));o.position.z=.032,s.add(o);let u=-1;function c(){const f=new Date,p=f.getSeconds();if(p===u)return;u=p;const d=n.ctx;d.fillStyle="#f4efe4",d.beginPath(),d.arc(128,128,128,0,7),d.fill(),d.strokeStyle=d.fillStyle="#222";for(let _=0;_<12;_++){const v=_*Math.PI/6,S=_%3?100:90;d.lineWidth=_%3?3:7,d.beginPath(),d.moveTo(128+Math.sin(v)*S,128-Math.cos(v)*S),d.lineTo(128+Math.sin(v)*114,128-Math.cos(v)*114),d.stroke()}const g=(_,v,S,T)=>{d.strokeStyle=T,d.lineWidth=S,d.lineCap="round",d.beginPath(),d.moveTo(128,128),d.lineTo(128+Math.sin(_)*v,128-Math.cos(_)*v),d.stroke()};g((f.getHours()%12+f.getMinutes()/60)*Math.PI/6,62,9,"#222"),g((f.getMinutes()+p/60)*Math.PI/30,92,6,"#222"),g(p*Math.PI/30,100,2.5,"#e0306a"),d.fillStyle="#e0306a",d.beginPath(),d.arc(128,128,7,0,7),d.fill(),n.texture.needsUpdate=!0}return c(),{draw:c}}const bp=450;function $R({room:a}){const t=[],n=[],s=[],o=[];for(let T=0;T<bp;T++)t.push(-4.7+Math.random()*3),n.push(Math.random()*5.5),s.push(-4.3-Math.random()*1.4),o.push(7+Math.random()*4);const u=new Float32Array(bp*6),c=new ai;c.setAttribute("position",new rs(u,3));const f=new zT(c,new F1({color:11458303,transparent:!0,opacity:0,depthWrite:!1}));f.frustumCulled=!1,f.visible=!1,a.add(f);const p=new Xt(new ln(9,7),new Cn({color:5660782,transparent:!0,opacity:0,depthWrite:!1}));p.position.set(-3.2,2.6,-5.8),a.add(p);const d=ii(256,256),g=Array.from({length:36},()=>({x:Math.random()*256,y:Math.random()*256,v:.2+Math.random()*1.2,r:2+Math.random()*3})),_=new Xt(new ln(2.3,2.1),new Cn({map:d.texture,transparent:!0,opacity:0,depthWrite:!1}));_.position.set(-3.2,2.6,-3.95),a.add(_);function v(){const T=d.ctx;T.clearRect(0,0,256,256),T.fillStyle="rgba(200,225,255,.6)",T.strokeStyle="rgba(200,225,255,.25)",g.forEach(E=>{E.y+=E.v*(Math.random()<.3?4:.3),E.y>266&&(E.y=-10,E.x=Math.random()*256),T.beginPath(),T.moveTo(E.x,E.y-12),T.lineTo(E.x,E.y),T.stroke(),T.beginPath(),T.ellipse(E.x,E.y,E.r*.6,E.r,0,0,7),T.fill()}),d.texture.needsUpdate=!0}function S(T){for(let E=0;E<bp;E++){n[E]-=o[E]*T,n[E]<-.3&&(n[E]=5.5);const x=E*6;u[x]=t[E],u[x+1]=n[E],u[x+2]=s[E],u[x+3]=t[E]-.04,u[x+4]=n[E]-.35,u[x+5]=s[E]}c.attributes.position.needsUpdate=!0}return{update(T,E){f.visible=E.rain>.01,f.visible&&S(T),f.material.opacity=.6*E.rain,p.material.opacity=.5*E.rain*E.day,_.material.opacity=.9*E.rain*(1-E.window)},redraw(T){T.rain>.02&&v()}}}const kl=.42,Sa=.95,ts=.86;function tC({room:a,mats:t}){const n=new He;n.position.set(3.05,0,-3.22),a.add(n);const s=.03;[-1,1].forEach(p=>[-1,1].forEach(d=>Te(.03,s,t.dark,p*(kl/2-.05),s/2,d*(ts/2-.06),n))),je(kl,Sa,ts,t.matteBlack,0,s+Sa/2,0,n,.025),je(kl-.03,Sa-.05,.02,ee(855830,{roughness:.9}),0,s+Sa/2,ts/2+.002,n,.008);const o=us(2613759),u=[.24,.5,.76].map(p=>{const d=new Xt(new ra(.13,.008,8,40),o);d.position.set(0,s+p*Sa,ts/2+.015),n.add(d);const g=Te(.035,.01,t.dark,0,s+p*Sa,ts/2+.012,n,Math.PI/2);for(let _=0;_<5;_++){const v=se(.1,.004,.035,ee(1909040,{roughness:.6}),0,0,0,g);v.rotation.y=_*Math.PI*2/5,v.translateX(.06)}return g}),c=new Xt(new ln(ts-.12,Sa-.16),new Po({color:725024,transparent:!0,opacity:.55,roughness:.05,metalness:.3}));c.rotation.y=-Math.PI/2,c.position.set(-kl/2-.002,s+Sa/2,0),n.add(c),se(.01,.01,ts-.2,o,-kl/2+.04,s+Sa-.1,0,n),se(.12,.3,.2,t.dark,-.05,s+.55,-.1,n),Te(.012,.006,us(16777215,1.4),.12,s+Sa+.003,ts/2-.06,n),n.updateMatrixWorld(!0);const f=(p,d)=>n.localToWorld(new k(p,d,-ts/2));return{ports:{data:[f(-.1,.82),f(-.02,.82),f(.08,.76)],power:f(.1,.22)},update(p,d){Af(o.color,d,1.7),u.forEach((g,_)=>g.rotation.y=p*(9+_))}}}const tu=.012,Sr=1.58+tu,ns=-3.977,Gs=-3.72,eC=a=>a.isVector3?a.clone():new k(...a);function vr(a,t,n){const s=new yf(t.map(eC),!1,"centripetal"),o=Math.max(24,Math.ceil(s.getLength()*60)),u=new Xt(new Wm(s,o,tu,8,!1),n);u.castShadow=!0,a.add(u)}const $c=a=>[[a,Sr,-3.88],[a,1.574,-3.962],[a,1.5,ns],[a,1.3,ns]],Ep=(a,t)=>[[(a+t)/2,.8,ns],[t,.42,ns],[t,.3,-3.9],[t,.24,-3.79],[t,.17,Gs],[t,.13,Gs]],_1=(a,t)=>[[(a+t.x)/2,1.1,ns],[t.x,.95,-3.93],[t.x,t.y+.03,t.z-.06],[t.x,t.y,t.z-.005]];function nC({room:a},t){const n=ee(1381915,{roughness:.5}),s=ee(15263982,{roughness:.45}),o=ee(2763829,{roughness:.6});je(.7,.06,.13,ee(2303278),1.2,.04,Gs,a,.015),je(.04,.012,.012,us(4521864),.88,.072,Gs+.05,a,.004),je(.12,.12,.02,ee(15658734),2.2,.35,-3.99,a,.01),vr(a,[[1.555,.04,Gs],[1.75,tu,-3.79],[2.05,.05,-3.93],[2.2,.2,ns],[2.2,.3,ns]],s);const u=S=>je(.06,.06,.08,o,S,.1,Gs,a,.01);[.95,1.08,1.21,1.34,1.47].forEach(u);const{leftMonitor:c,rightMonitor:f,keyboard:p,pc:d}=t;[[c,d[0]],[f,d[1]]].forEach(([S,T])=>{const E=S[S.length-1];vr(a,[...S,[E.x,Sr,-3.84],...$c(E.x),..._1(E.x,T)],n)}),je(.05,.02,.03,o,p.x,p.y,p.z-.01,a,.006),vr(a,[[p.x,p.y,p.z-.02],[p.x+.03,Sr,-3.2],[1.2,Sr,-3.55],...$c(1.2),..._1(1.2,d[2])],n);const g=t.laptop;vr(a,[g,[g.x-.02,Sr,g.z-.12],[-1.15,Sr,-3.6],...$c(-1.1),...Ep(-1.1,.95)],s),t.speakers.forEach((S,T)=>{const E=T?1.21:1.08;vr(a,[S,[S.x,S.y-.06,ns+.004],[S.x,1.4,ns],...Ep(S.x,E).slice(1)],n)});const _=t.deskLamp;vr(a,[_,[_.x,Sr,-3.84],...$c(_.x),...Ep(_.x,1.34)],n);const v=t.pcPower;vr(a,[v,[v.x-.05,.05,v.z-.06],[2.4,tu,-3.62],[1.75,tu,-3.6],[1.5,.2,Gs+.02],[1.47,.13,Gs]],n)}const iC=.1;function aC(a,t){Se.enabled=!1;const n=new uw({antialias:!0});n.outputColorSpace=au,n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(a.clientWidth,a.clientHeight),n.shadowMap.enabled=!0,n.shadowMap.type=ql,n.toneMapping=xf,n.toneMappingExposure=1,a.appendChild(n.domElement);const s=new O1;s.background=new te(724244);const o=new li(50,a.clientWidth/a.clientHeight,.1,100),u=new He;s.add(u);const c={scene:s,room:u,camera:o,renderer:n,mats:Mw()},f=yw(c),p=xR();yR(c);const d=TR(c),g=bR(c),_=ER(c),v=wR(c,p.textures),S=RR(c),T=CR(c,p.textures.laptop),E=NR(c),x=UR(c),M=BR(c),R=zR(c),P=FR(c);HR(c);const D=XR(c,t),I=WR(c),U=qR(c),b=JR(c),L=jR(c),H=$R(c),F=tC(c);nC(c,{leftMonitor:v.leftCable,rightMonitor:v.rightCable,keyboard:new k(1.2,1.6,-3.035),laptop:T,speakers:S.ports,deskLamp:R.cablePort,pc:F.ports.data,pcPower:F.ports.power});const X=nR(n,s,o),Y=[];u.traverse(Q=>{const dt=Q.userData.act;dt&&!["monitorLeft","monitorRight","laptop"].includes(dt)&&!(Q.parent&&Q.parent.userData.act===dt)&&Y.push(Q)});const rt=ww(o),W=Ww({canvas:n.domElement,camera:o,room:u,screens:p,keyboard:E,cameraRig:rt,globe:D,overlay:t,highlight:X.hover}),at=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let B="waiting";const z={day:1,curtains:0,window:1,rain:0};let lt=0,tt=-1,ct=0,N=0;function j(Q){N=requestAnimationFrame(j);const dt=Q/1e3,yt=tt<0?0:Math.min(dt-tt,.1);tt=dt;const At=Hn.getState();B==="waiting"&&(B="playing",at?rt.endIntro():(rt.startIntro(),Hn.setState({intro:"playing"}))),B==="playing"&&(At.intro==="skip"&&rt.endIntro(),P.setTucked(oi((rt.introProgress-.55)/.35,0,1))),z.day=xn(z.day,At.day?1:0,.05),z.curtains=xn(z.curtains,At.curtainsDrawn?1:0,.06),z.window=xn(z.window,At.windowOpen?1:0,.05),z.rain=xn(z.rain,At.rain?1:0,.04),p.tick(dt),f.update(dt,z,At),R.update(At),U.update(At),d.update(z),g.update(dt,z),I.update(dt,z),D.update(dt,yt),b.update(dt,z),H.update(yt,z),Sw(At.rain,z.window),M.update(dt),vw()?lt=xn(lt,(sn.freq[0]+sn.freq[1]+sn.freq[2])/765,.5):lt=xn(lt,0,.1),S.update(lt),_.update(f.ledColor),F.update(dt,f.ledColor),E.update(dt),x.update(W.pointer.x,W.pointer.y),ct+=yt,ct>iC&&(ct=0,p.redraw(),L.draw(),H.redraw(z)),rt.update(At.seated||B==="playing",yt),B==="playing"&&!rt.introPlaying&&(B="done",Pw(),X.showcase(Y,dt)),X.render(dt)}function St(){o.aspect=a.clientWidth/a.clientHeight,o.updateProjectionMatrix(),n.setSize(a.clientWidth,a.clientHeight),X.setSize(a.clientWidth,a.clientHeight)}return window.addEventListener("resize",St),p.redraw(),P.setTucked(at?1:0),n.compile(s,o),N=requestAnimationFrame(j),{dispose(){cancelAnimationFrame(N),window.removeEventListener("resize",St),W.dispose(),X.dispose(),s.environment?.dispose(),iR(s),n.dispose(),n.domElement.remove()}}}function sC({ref:a,textRef:t}){return Bt.jsxs("div",{ref:a,className:"interact-prompt",children:[Bt.jsx("kbd",{children:"CLICK"}),Bt.jsx("span",{ref:t,children:"Interact"})]})}function rC({ref:a}){const t=Oo(n=>n.geo);return Bt.jsxs("div",{ref:a,className:`geo-badge${t.visible?" show":""}`,children:[Bt.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#8df08a",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[Bt.jsx("path",{d:"M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"}),Bt.jsx("circle",{cx:"12",cy:"9.5",r:"2.5"})]}),Bt.jsxs("div",{children:[Bt.jsx("div",{children:"Pretoria, South Africa · 25.75°S 28.19°E"}),Bt.jsx("div",{className:"geo-badge-sub",children:t.subtitle})]})]})}function oC(){const a=xa.useRef(null),t=xa.useRef(null),n=xa.useRef(null),s=xa.useRef(null);return xa.useEffect(()=>{const o={showPrompt(c,f,p){const d=t.current;n.current.textContent=c,d.style.left=`${Math.min(window.innerWidth-220,f+16)}px`,d.style.top=`${Math.min(window.innerHeight-60,p+16)}px`,d.classList.add("visible")},hidePrompt(){t.current.classList.remove("visible")},placeGeo(c,f){const p=s.current,d=p.offsetWidth,g=p.offsetHeight,_=oi(c-d/2,8,window.innerWidth-d-8),v=oi(f-g-8,64,window.innerHeight-g-80);p.style.transform=`translate(${_}px, ${v}px)`}},u=aC(a.current,o);return()=>u.dispose()},[]),Bt.jsxs(Bt.Fragment,{children:[Bt.jsx("div",{ref:a,className:"room-canvas"}),Bt.jsx("div",{className:"room-vignette"}),Bt.jsx(sC,{ref:t,textRef:n}),Bt.jsx(rC,{ref:s})]})}function lC(){const a=Oo(s=>s.started),t=Oo(s=>s.seated);if(!a)return null;const n=t?"Drag to look around, scroll to lean in. Click anything that lights up when you hover it, or start typing.":"Drag to look around. Click the chair to sit, or click anything that lights up when you hover it.";return Bt.jsx("div",{className:"hint",children:n})}const uC=()=>new Intl.DateTimeFormat("en-ZA",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Johannesburg"}).format(new Date);function cC(){const a=Oo(n=>n.intro),t=a==="playing";return Bt.jsxs("div",{className:`intro intro-${a}`,onPointerDown:t?_f:void 0,"aria-hidden":!t,children:[Bt.jsx("div",{className:"intro-black"}),Bt.jsx("div",{className:"intro-bar intro-bar-top"}),Bt.jsx("div",{className:"intro-bar intro-bar-bottom"}),t&&Bt.jsxs(Bt.Fragment,{children:[Bt.jsxs("div",{className:"intro-title",children:[Bt.jsxs("small",{children:["Pretoria, South Africa · ",uC()]}),Bt.jsx("h1",{children:"Philemon Muleya"}),Bt.jsx("p",{children:"Full-Stack Software Engineer"})]}),Bt.jsxs("button",{className:"intro-skip",onClick:_f,children:["Skip intro ",Bt.jsx("kbd",{children:"any key"})]})]})]})}const fC={sun:Bt.jsxs(Bt.Fragment,{children:[Bt.jsx("circle",{cx:"12",cy:"12",r:"4"}),Bt.jsx("path",{d:"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"})]}),moon:Bt.jsx("path",{d:"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"}),rain:Bt.jsxs(Bt.Fragment,{children:[Bt.jsx("path",{d:"M7 15a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19 9a3.5 3.5 0 0 1-1 6.9"}),Bt.jsx("path",{d:"M9 17l-1 3M13 17l-1 3M17 17l-1 3"})]}),cloud:Bt.jsx("path",{d:"M7 18a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19 12a3.5 3.5 0 0 1-1 6H7z"}),stand:Bt.jsxs(Bt.Fragment,{children:[Bt.jsx("circle",{cx:"12",cy:"4.5",r:"2"}),Bt.jsx("path",{d:"M12 7v7M8 10h8M12 14l-3 7M12 14l3 7"})]}),chair:Bt.jsx("path",{d:"M7 3h10v8H7zM5 11h14v3H5zM12 14v4M7 21l5-3 5 3"}),trophy:Bt.jsx("path",{d:"M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6v4H9z"})};function hC({name:a}){return Bt.jsx("svg",{className:"dock-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:fC[a]})}function dC(){const a=Oo(s=>s),{unlocked:t}=Jm();if(!a.started)return null;const n=[{id:"time",icon:a.day?"moon":"sun",label:a.day?"Night mode":"Day mode",onClick:()=>cM("day")},{id:"rain",icon:a.rain?"cloud":"rain",label:a.rain?"Stop rain":"Start rain",onClick:()=>Uw(!a.rain)},{id:"seat",icon:a.seated?"stand":"chair",label:a.seated?"Stand up":"Sit down",onClick:()=>jm(!a.seated)},{id:"trophies",icon:"trophy",label:`Trophies ${t.size}/${Ro.length}`,onClick:Ow}];return Bt.jsx("nav",{className:"control-dock","aria-label":"Room controls",children:n.map(s=>Bt.jsxs("button",{className:"dock-button",onClick:s.onClick,children:[Bt.jsx(hC,{name:s.icon}),Bt.jsx("span",{children:s.label})]},s.id))})}function pC(a,t){switch(a.beginPath(),t){case"sit":a.moveTo(37,28),a.lineTo(40,52),a.lineTo(62,52),a.moveTo(40,52),a.lineTo(40,66),a.moveTo(62,52),a.lineTo(62,66),a.stroke();break;case"play":a.moveTo(40,30),a.lineTo(40,66),a.lineTo(68,48),a.closePath(),a.fill();break;case"merge":a.moveTo(34,30),a.lineTo(48,48),a.lineTo(62,30),a.moveTo(48,48),a.lineTo(48,66),a.stroke(),a.beginPath(),a.arc(34,30,4,0,7),a.moveTo(66,30),a.arc(62,30,4,0,7),a.moveTo(52,68),a.arc(48,68,4,0,7),a.fill();break;case"dawn":a.arc(48,60,16,Math.PI,0),a.moveTo(24,60),a.lineTo(72,60);for(let n=1;n<4;n++){const s=Math.PI+n*Math.PI/4;a.moveTo(48+Math.cos(s)*22,60+Math.sin(s)*22),a.lineTo(48+Math.cos(s)*32,60+Math.sin(s)*32)}a.stroke();break;case"dj":a.arc(48,48,22,0,7),a.moveTo(54,48),a.arc(48,48,6,0,7),a.stroke();break;case"type1":a.rect(26,36,44,28),a.stroke();for(let n=0;n<3;n++)for(let s=0;s<2;s++)a.fillRect(32+n*13,42+s*10,8,5);break;case"type2":a.moveTo(54,24),a.lineTo(36,52),a.lineTo(48,52),a.lineTo(42,72),a.lineTo(62,42),a.lineTo(50,42),a.closePath(),a.fill();break;case"dark":a.arc(46,48,22,-2.4,2.4),a.arc(40,48,18.06,2.18,-2.18,!0),a.fill();break;case"fresh":for(let n=0;n<3;n++)a.moveTo(28,36+n*12),a.bezierCurveTo(42,28+n*12,54,44+n*12,68,36+n*12);a.stroke();break;case"lamp":a.arc(48,42,14,0,7),a.moveTo(42,62),a.lineTo(54,62),a.moveTo(43,68),a.lineTo(53,68),a.stroke();break;case"clock":a.arc(48,48,22,0,7),a.moveTo(48,48),a.lineTo(48,34),a.moveTo(48,48),a.lineTo(58,54),a.stroke();break;case"globe":a.arc(48,48,22,0,7),a.moveTo(26,48),a.lineTo(70,48),a.moveTo(60,48),a.ellipse(48,48,12,22,0,0,7),a.stroke();break;case"rain":a.arc(38,46,9,0,7),a.moveTo(62,46),a.arc(52,40,12,0,7),a.moveTo(71,48),a.arc(62,48,9,0,7);for(let n=0;n<3;n++)a.moveTo(38+n*10,62),a.lineTo(34+n*10,70);a.stroke();break;case"rainmusic":a.arc(40,62,7,0,7),a.moveTo(47,62),a.lineTo(47,30),a.lineTo(64,36),a.lineTo(64,56),a.moveTo(71,56),a.arc(64,56,7,0,7),a.stroke();break;case"cozy":a.arc(48,46,24,Math.PI,0),a.moveTo(48,46),a.lineTo(48,66),a.arc(43,66,5,0,Math.PI),a.stroke();break;case"wetwin":a.rect(32,28,32,40),a.moveTo(48,28),a.lineTo(48,68),a.moveTo(32,48),a.lineTo(64,48),a.stroke();break;case"sticky":a.rect(30,30,36,36),a.moveTo(36,40),a.lineTo(60,40),a.moveTo(36,48),a.lineTo(60,48),a.moveTo(36,56),a.lineTo(50,56),a.stroke();break;case"poster":a.rect(30,26,36,44),a.moveTo(34,62),a.lineTo(44,46),a.lineTo(52,56),a.lineTo(58,48),a.lineTo(62,62),a.stroke();break;case"tour":a.arc(48,48,20,.5,5.5),a.stroke(),a.beginPath(),a.moveTo(62,28),a.lineTo(70,40),a.lineTo(56,40),a.closePath(),a.fill();break;case"cart":a.arc(48,42,14,Math.PI,0),a.lineTo(48,70),a.closePath(),a.stroke(),a.beginPath(),a.arc(48,42,5,0,7),a.fill();break;case"nightnav":a.arc(48,48,22,0,7),a.moveTo(48,32),a.lineTo(54,48),a.lineTo(48,64),a.lineTo(42,48),a.closePath(),a.stroke();break;case"figma":a.rect(30,34,26,32),a.rect(42,30,26,32),a.stroke();break;case"flipall":a.rect(28,30,40,36),a.moveTo(38,48),a.lineTo(46,56),a.lineTo(60,40),a.stroke();break;case"stretch":a.arc(48,30,6,0,7),a.moveTo(48,36),a.lineTo(48,56),a.moveTo(34,44),a.lineTo(48,38),a.lineTo(62,44),a.moveTo(48,56),a.lineTo(40,70),a.moveTo(48,56),a.lineTo(56,70),a.stroke();break;case"plat":for(let n=0;n<10;n++){const s=n%2?10:24,o=n*Math.PI/5-Math.PI/2;a[n?"lineTo":"moveTo"](48+Math.cos(o)*s,50+Math.sin(o)*s)}a.closePath(),a.fill();break}}const Ap=new Map;function dM(a,t){const n=`${a.id}:${t}`;if(Ap.has(n))return Ap.get(n);const s=document.createElement("canvas");s.width=s.height=96;const o=s.getContext("2d"),u=p=>{o.beginPath();for(let d=0;d<6;d++){const g=Math.PI/3*d-Math.PI/2;o[d?"lineTo":"moveTo"](48+Math.cos(g)*p,48+Math.sin(g)*p)}o.closePath()},c=o.createLinearGradient(0,0,96,96);c.addColorStop(0,t?"#666":a.c[0]),c.addColorStop(1,t?"#2a2a2a":a.c[1]),u(46),o.fillStyle="#0b0f1a",o.fill(),o.lineWidth=5,o.strokeStyle=c,o.stroke(),u(36),o.fillStyle=c,o.globalAlpha=.3,o.fill(),o.globalAlpha=1,o.strokeStyle=o.fillStyle=t?"#888":"#fff",o.lineWidth=5,o.lineCap=o.lineJoin="round",pC(o,a.id);const f=s.toDataURL();return Ap.set(n,f),f}let _r;function mC(){try{_r=_r||new(window.AudioContext||window.webkitAudioContext),_r.resume(),[[880,0],[1318,.12],[1760,.24]].forEach(([a,t])=>{const n=_r.createOscillator(),s=_r.createGain(),o=_r.currentTime+t;n.type="triangle",n.frequency.value=a,s.gain.setValueAtTime(1e-4,o),s.gain.exponentialRampToValueAtTime(.12,o+.02),s.gain.exponentialRampToValueAtTime(1e-4,o+.5),n.connect(s),s.connect(_r.destination),n.start(o),n.stop(o+.55)})}catch{}}const S1=4200,gC=600;function vC(){const{toasts:a}=Jm(),t=a[0],[n,s]=xa.useState(null);xa.useEffect(()=>{if(!t)return;const c=requestAnimationFrame(()=>{s(t.key),mC()}),f=setTimeout(()=>s(null),S1),p=setTimeout(Lw,S1+gC);return()=>{cancelAnimationFrame(c),clearTimeout(f),clearTimeout(p)}},[t]);const o=t?.achievement,u=t&&n===t.key;return Bt.jsxs("div",{className:`achievement-toast${u?" show":""}`,children:[o&&Bt.jsx("img",{alt:"",src:dM(o,!1)}),Bt.jsxs("div",{children:[Bt.jsx("small",{children:"Achievement unlocked"}),Bt.jsx("b",{children:o?.n}),Bt.jsx("span",{children:o?.d})]}),Bt.jsx("em",{children:o&&`+${o.x} XP`})]})}function _C(){const a=Oo(s=>s.trophiesOpen),{unlocked:t}=Jm();if(!a)return null;const n=Ro.reduce((s,o)=>s+(t.has(o.id)?o.x:0),0);return Bt.jsxs("div",{className:"trophies-panel",children:[Bt.jsxs("div",{className:"trophies-summary",children:[t.size," of ",Ro.length," Unlocked • ",n," XP"]}),Ro.map(s=>{const o=t.has(s.id);return Bt.jsxs("div",{className:`trophy-row${o?"":" locked"}`,children:[Bt.jsx("img",{alt:"",src:dM(s,!o)}),Bt.jsxs("div",{children:[Bt.jsx("b",{children:s.n}),Bt.jsx("small",{children:s.d})]}),Bt.jsxs("em",{children:[s.x," XP"]})]},s.id)}),Bt.jsxs("div",{className:"trophies-actions",children:[Bt.jsx("button",{onClick:Dw,children:"Reset"}),Bt.jsx("button",{onClick:Iw,children:"Close"})]})]})}function SC(){return Bt.jsxs(Bt.Fragment,{children:[Bt.jsx(oC,{}),Bt.jsx(lC,{}),Bt.jsx(cC,{}),Bt.jsx(dC,{}),Bt.jsx(vC,{}),Bt.jsx(_C,{})]})}Ey.createRoot(document.getElementById("root")).render(Bt.jsx(xa.StrictMode,{children:Bt.jsx(SC,{})}));
