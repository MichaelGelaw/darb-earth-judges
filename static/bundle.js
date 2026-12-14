(()=>{var og=Object.create;var Wf=Object.defineProperty;var ag=Object.getOwnPropertyDescriptor;var lg=Object.getOwnPropertyNames;var cg=Object.getPrototypeOf,ug=Object.prototype.hasOwnProperty;var hg=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var fg=(n,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of lg(t))!ug.call(n,o)&&o!==e&&Wf(n,o,{get:()=>t[o],enumerable:!(r=ag(t,o))||r.enumerable});return n};var dg=(n,t,e)=>(e=n!=null?og(cg(n)):{},fg(t||!n||!n.__esModule?Wf(e,"default",{value:n,enumerable:!0}):e,n));var $p=hg((Rl,Kp)=>{(function(n,t){typeof Rl=="object"&&typeof Kp<"u"?t(Rl):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(Rl,(function(n){"use strict";var t="1.9.4";function e(i){var s,l,h,g;for(l=1,h=arguments.length;l<h;l++){g=arguments[l];for(s in g)i[s]=g[s]}return i}var r=Object.create||(function(){function i(){}return function(s){return i.prototype=s,new i}})();function o(i,s){var l=Array.prototype.slice;if(i.bind)return i.bind.apply(i,l.call(arguments,1));var h=l.call(arguments,2);return function(){return i.apply(s,h.length?h.concat(l.call(arguments)):arguments)}}var a=0;function c(i){return"_leaflet_id"in i||(i._leaflet_id=++a),i._leaflet_id}function u(i,s,l){var h,g,M,B;return B=function(){h=!1,g&&(M.apply(l,g),g=!1)},M=function(){h?g=arguments:(i.apply(l,arguments),setTimeout(B,s),h=!0)},M}function d(i,s,l){var h=s[1],g=s[0],M=h-g;return i===h&&l?i:((i-g)%M+M)%M+g}function f(){return!1}function p(i,s){if(s===!1)return i;var l=Math.pow(10,s===void 0?6:s);return Math.round(i*l)/l}function m(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function _(i){return m(i).split(/\s+/)}function v(i,s){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?r(i.options):{});for(var l in s)i.options[l]=s[l];return i.options}function b(i,s,l){var h=[];for(var g in i)h.push(encodeURIComponent(l?g.toUpperCase():g)+"="+encodeURIComponent(i[g]));return(!s||s.indexOf("?")===-1?"?":"&")+h.join("&")}var C=/\{ *([\w_ -]+) *\}/g;function y(i,s){return i.replace(C,function(l,h){var g=s[h];if(g===void 0)throw new Error("No value provided for variable "+l);return typeof g=="function"&&(g=g(s)),g})}var x=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function D(i,s){for(var l=0;l<i.length;l++)if(i[l]===s)return l;return-1}var R="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function A(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var N=0;function U(i){var s=+new Date,l=Math.max(0,16-(s-N));return N=s+l,window.setTimeout(i,l)}var P=window.requestAnimationFrame||A("RequestAnimationFrame")||U,z=window.cancelAnimationFrame||A("CancelAnimationFrame")||A("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function w(i,s,l){if(l&&P===U)i.call(s);else return P.call(window,o(i,s))}function T(i){i&&z.call(window,i)}var F={__proto__:null,extend:e,create:r,bind:o,get lastId(){return a},stamp:c,throttle:u,wrapNum:d,falseFn:f,formatNum:p,trim:m,splitWords:_,setOptions:v,getParamString:b,template:y,isArray:x,indexOf:D,emptyImageUrl:R,requestFn:P,cancelFn:z,requestAnimFrame:w,cancelAnimFrame:T};function W(){}W.extend=function(i){var s=function(){v(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=s.__super__=this.prototype,h=r(l);h.constructor=s,s.prototype=h;for(var g in this)Object.prototype.hasOwnProperty.call(this,g)&&g!=="prototype"&&g!=="__super__"&&(s[g]=this[g]);return i.statics&&e(s,i.statics),i.includes&&($(i.includes),e.apply(null,[h].concat(i.includes))),e(h,i),delete h.statics,delete h.includes,h.options&&(h.options=l.options?r(l.options):{},e(h.options,i.options)),h._initHooks=[],h.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var M=0,B=h._initHooks.length;M<B;M++)h._initHooks[M].call(this)}},s},W.include=function(i){var s=this.prototype.options;return e(this.prototype,i),i.options&&(this.prototype.options=s,this.mergeOptions(i.options)),this},W.mergeOptions=function(i){return e(this.prototype.options,i),this},W.addInitHook=function(i){var s=Array.prototype.slice.call(arguments,1),l=typeof i=="function"?i:function(){this[i].apply(this,s)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function $(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=x(i)?i:[i];for(var s=0;s<i.length;s++)i[s]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var J={on:function(i,s,l){if(typeof i=="object")for(var h in i)this._on(h,i[h],s);else{i=_(i);for(var g=0,M=i.length;g<M;g++)this._on(i[g],s,l)}return this},off:function(i,s,l){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var h in i)this._off(h,i[h],s);else{i=_(i);for(var g=arguments.length===1,M=0,B=i.length;M<B;M++)g?this._off(i[M]):this._off(i[M],s,l)}return this},_on:function(i,s,l,h){if(typeof s!="function"){console.warn("wrong listener type: "+typeof s);return}if(this._listens(i,s,l)===!1){l===this&&(l=void 0);var g={fn:s,ctx:l};h&&(g.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(g)}},_off:function(i,s,l){var h,g,M;if(this._events&&(h=this._events[i],!!h)){if(arguments.length===1){if(this._firingCount)for(g=0,M=h.length;g<M;g++)h[g].fn=f;delete this._events[i];return}if(typeof s!="function"){console.warn("wrong listener type: "+typeof s);return}var B=this._listens(i,s,l);if(B!==!1){var q=h[B];this._firingCount&&(q.fn=f,this._events[i]=h=h.slice()),h.splice(B,1)}}},fire:function(i,s,l){if(!this.listens(i,l))return this;var h=e({},s,{type:i,target:this,sourceTarget:s&&s.sourceTarget||this});if(this._events){var g=this._events[i];if(g){this._firingCount=this._firingCount+1||1;for(var M=0,B=g.length;M<B;M++){var q=g[M],tt=q.fn;q.once&&this.off(i,tt,q.ctx),tt.call(q.ctx||this,h)}this._firingCount--}}return l&&this._propagateEvent(h),this},listens:function(i,s,l,h){typeof i!="string"&&console.warn('"string" type argument expected');var g=s;typeof s!="function"&&(h=!!s,g=void 0,l=void 0);var M=this._events&&this._events[i];if(M&&M.length&&this._listens(i,g,l)!==!1)return!0;if(h){for(var B in this._eventParents)if(this._eventParents[B].listens(i,s,l,h))return!0}return!1},_listens:function(i,s,l){if(!this._events)return!1;var h=this._events[i]||[];if(!s)return!!h.length;l===this&&(l=void 0);for(var g=0,M=h.length;g<M;g++)if(h[g].fn===s&&h[g].ctx===l)return g;return!1},once:function(i,s,l){if(typeof i=="object")for(var h in i)this._on(h,i[h],s,!0);else{i=_(i);for(var g=0,M=i.length;g<M;g++)this._on(i[g],s,l,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[c(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[c(i)],this},_propagateEvent:function(i){for(var s in this._eventParents)this._eventParents[s].fire(i.type,e({layer:i.target,propagatedFrom:i.target},i),!0)}};J.addEventListener=J.on,J.removeEventListener=J.clearAllEventListeners=J.off,J.addOneTimeEventListener=J.once,J.fireEvent=J.fire,J.hasEventListeners=J.listens;var st=W.extend(J);function X(i,s,l){this.x=l?Math.round(i):i,this.y=l?Math.round(s):s}var xt=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};X.prototype={clone:function(){return new X(this.x,this.y)},add:function(i){return this.clone()._add(H(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(H(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new X(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new X(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=xt(this.x),this.y=xt(this.y),this},distanceTo:function(i){i=H(i);var s=i.x-this.x,l=i.y-this.y;return Math.sqrt(s*s+l*l)},equals:function(i){return i=H(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=H(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function H(i,s,l){return i instanceof X?i:x(i)?new X(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new X(i.x,i.y):new X(i,s,l)}function ht(i,s){if(i)for(var l=s?[i,s]:i,h=0,g=l.length;h<g;h++)this.extend(l[h])}ht.prototype={extend:function(i){var s,l;if(!i)return this;if(i instanceof X||typeof i[0]=="number"||"x"in i)s=l=H(i);else if(i=bt(i),s=i.min,l=i.max,!s||!l)return this;return!this.min&&!this.max?(this.min=s.clone(),this.max=l.clone()):(this.min.x=Math.min(s.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(s.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(i){return H((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return H(this.min.x,this.max.y)},getTopRight:function(){return H(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var s,l;return typeof i[0]=="number"||i instanceof X?i=H(i):i=bt(i),i instanceof ht?(s=i.min,l=i.max):s=l=i,s.x>=this.min.x&&l.x<=this.max.x&&s.y>=this.min.y&&l.y<=this.max.y},intersects:function(i){i=bt(i);var s=this.min,l=this.max,h=i.min,g=i.max,M=g.x>=s.x&&h.x<=l.x,B=g.y>=s.y&&h.y<=l.y;return M&&B},overlaps:function(i){i=bt(i);var s=this.min,l=this.max,h=i.min,g=i.max,M=g.x>s.x&&h.x<l.x,B=g.y>s.y&&h.y<l.y;return M&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var s=this.min,l=this.max,h=Math.abs(s.x-l.x)*i,g=Math.abs(s.y-l.y)*i;return bt(H(s.x-h,s.y-g),H(l.x+h,l.y+g))},equals:function(i){return i?(i=bt(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function bt(i,s){return!i||i instanceof ht?i:new ht(i,s)}function Tt(i,s){if(i)for(var l=s?[i,s]:i,h=0,g=l.length;h<g;h++)this.extend(l[h])}Tt.prototype={extend:function(i){var s=this._southWest,l=this._northEast,h,g;if(i instanceof Nt)h=i,g=i;else if(i instanceof Tt){if(h=i._southWest,g=i._northEast,!h||!g)return this}else return i?this.extend(Ct(i)||Ht(i)):this;return!s&&!l?(this._southWest=new Nt(h.lat,h.lng),this._northEast=new Nt(g.lat,g.lng)):(s.lat=Math.min(h.lat,s.lat),s.lng=Math.min(h.lng,s.lng),l.lat=Math.max(g.lat,l.lat),l.lng=Math.max(g.lng,l.lng)),this},pad:function(i){var s=this._southWest,l=this._northEast,h=Math.abs(s.lat-l.lat)*i,g=Math.abs(s.lng-l.lng)*i;return new Tt(new Nt(s.lat-h,s.lng-g),new Nt(l.lat+h,l.lng+g))},getCenter:function(){return new Nt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Nt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Nt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof Nt||"lat"in i?i=Ct(i):i=Ht(i);var s=this._southWest,l=this._northEast,h,g;return i instanceof Tt?(h=i.getSouthWest(),g=i.getNorthEast()):h=g=i,h.lat>=s.lat&&g.lat<=l.lat&&h.lng>=s.lng&&g.lng<=l.lng},intersects:function(i){i=Ht(i);var s=this._southWest,l=this._northEast,h=i.getSouthWest(),g=i.getNorthEast(),M=g.lat>=s.lat&&h.lat<=l.lat,B=g.lng>=s.lng&&h.lng<=l.lng;return M&&B},overlaps:function(i){i=Ht(i);var s=this._southWest,l=this._northEast,h=i.getSouthWest(),g=i.getNorthEast(),M=g.lat>s.lat&&h.lat<l.lat,B=g.lng>s.lng&&h.lng<l.lng;return M&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,s){return i?(i=Ht(i),this._southWest.equals(i.getSouthWest(),s)&&this._northEast.equals(i.getNorthEast(),s)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Ht(i,s){return i instanceof Tt?i:new Tt(i,s)}function Nt(i,s,l){if(isNaN(i)||isNaN(s))throw new Error("Invalid LatLng object: ("+i+", "+s+")");this.lat=+i,this.lng=+s,l!==void 0&&(this.alt=+l)}Nt.prototype={equals:function(i,s){if(!i)return!1;i=Ct(i);var l=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return l<=(s===void 0?1e-9:s)},toString:function(i){return"LatLng("+p(this.lat,i)+", "+p(this.lng,i)+")"},distanceTo:function(i){return nt.distance(this,Ct(i))},wrap:function(){return nt.wrapLatLng(this)},toBounds:function(i){var s=180*i/40075017,l=s/Math.cos(Math.PI/180*this.lat);return Ht([this.lat-s,this.lng-l],[this.lat+s,this.lng+l])},clone:function(){return new Nt(this.lat,this.lng,this.alt)}};function Ct(i,s,l){return i instanceof Nt?i:x(i)&&typeof i[0]!="object"?i.length===3?new Nt(i[0],i[1],i[2]):i.length===2?new Nt(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new Nt(i.lat,"lng"in i?i.lng:i.lon,i.alt):s===void 0?null:new Nt(i,s,l)}var $t={latLngToPoint:function(i,s){var l=this.projection.project(i),h=this.scale(s);return this.transformation._transform(l,h)},pointToLatLng:function(i,s){var l=this.scale(s),h=this.transformation.untransform(i,l);return this.projection.unproject(h)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var s=this.projection.bounds,l=this.scale(i),h=this.transformation.transform(s.min,l),g=this.transformation.transform(s.max,l);return new ht(h,g)},infinite:!1,wrapLatLng:function(i){var s=this.wrapLng?d(i.lng,this.wrapLng,!0):i.lng,l=this.wrapLat?d(i.lat,this.wrapLat,!0):i.lat,h=i.alt;return new Nt(l,s,h)},wrapLatLngBounds:function(i){var s=i.getCenter(),l=this.wrapLatLng(s),h=s.lat-l.lat,g=s.lng-l.lng;if(h===0&&g===0)return i;var M=i.getSouthWest(),B=i.getNorthEast(),q=new Nt(M.lat-h,M.lng-g),tt=new Nt(B.lat-h,B.lng-g);return new Tt(q,tt)}},nt=e({},$t,{wrapLng:[-180,180],R:6371e3,distance:function(i,s){var l=Math.PI/180,h=i.lat*l,g=s.lat*l,M=Math.sin((s.lat-i.lat)*l/2),B=Math.sin((s.lng-i.lng)*l/2),q=M*M+Math.cos(h)*Math.cos(g)*B*B,tt=2*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));return this.R*tt}}),ct=6378137,Lt={R:ct,MAX_LATITUDE:85.0511287798,project:function(i){var s=Math.PI/180,l=this.MAX_LATITUDE,h=Math.max(Math.min(l,i.lat),-l),g=Math.sin(h*s);return new X(this.R*i.lng*s,this.R*Math.log((1+g)/(1-g))/2)},unproject:function(i){var s=180/Math.PI;return new Nt((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*s,i.x*s/this.R)},bounds:(function(){var i=ct*Math.PI;return new ht([-i,-i],[i,i])})()};function qt(i,s,l,h){if(x(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=s,this._c=l,this._d=h}qt.prototype={transform:function(i,s){return this._transform(i.clone(),s)},_transform:function(i,s){return s=s||1,i.x=s*(this._a*i.x+this._b),i.y=s*(this._c*i.y+this._d),i},untransform:function(i,s){return s=s||1,new X((i.x/s-this._b)/this._a,(i.y/s-this._d)/this._c)}};function At(i,s,l,h){return new qt(i,s,l,h)}var ne=e({},nt,{code:"EPSG:3857",projection:Lt,transformation:(function(){var i=.5/(Math.PI*Lt.R);return At(i,.5,-i,.5)})()}),Te=e({},ne,{code:"EPSG:900913"});function O(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function ge(i,s){var l="",h,g,M,B,q,tt;for(h=0,M=i.length;h<M;h++){for(q=i[h],g=0,B=q.length;g<B;g++)tt=q[g],l+=(g?"L":"M")+tt.x+" "+tt.y;l+=s?Xt.svg?"z":"x":""}return l||"M0 0"}var ee=document.documentElement.style,Jt="ActiveXObject"in window,Vt=Jt&&!document.addEventListener,ve="msLaunchUri"in navigator&&!("documentMode"in document),Ft=$e("webkit"),se=$e("android"),Fe=$e("android 2")||$e("android 3"),Le=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),I=se&&$e("Google")&&Le<537&&!("AudioNode"in window),S=!!window.opera,Y=!ve&&$e("chrome"),at=$e("gecko")&&!Ft&&!S&&!Jt,mt=!Y&&$e("safari"),rt=$e("phantom"),Gt="OTransition"in ee,Mt=navigator.platform.indexOf("Win")===0,V=Jt&&"transition"in ee,K="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Fe,Q="MozPerspective"in ee,ft=!window.L_DISABLE_3D&&(V||K||Q)&&!Gt&&!rt,wt=typeof orientation<"u"||$e("mobile"),St=wt&&Ft,dt=wt&&K,It=!window.PointerEvent&&window.MSPointerEvent,k=!!(window.PointerEvent||It),ut="ontouchstart"in window||!!window.TouchEvent,vt=!window.L_NO_TOUCH&&(ut||k),Et=wt&&S,_t=wt&&at,lt=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Bt=(function(){var i=!1;try{var s=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",f,s),window.removeEventListener("testPassiveEventSupport",f,s)}catch{}return i})(),oe=(function(){return!!document.createElement("canvas").getContext})(),Se=!!(document.createElementNS&&O("svg").createSVGRect),ye=!!Se&&(function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Bi=!Se&&(function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var s=i.firstChild;return s.style.behavior="url(#default#VML)",s&&typeof s.adj=="object"}catch{return!1}})(),Ai=navigator.platform.indexOf("Mac")===0,So=navigator.platform.indexOf("Linux")===0;function $e(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var Xt={ie:Jt,ielt9:Vt,edge:ve,webkit:Ft,android:se,android23:Fe,androidStock:I,opera:S,chrome:Y,gecko:at,safari:mt,phantom:rt,opera12:Gt,win:Mt,ie3d:V,webkit3d:K,gecko3d:Q,any3d:ft,mobile:wt,mobileWebkit:St,mobileWebkit3d:dt,msPointer:It,pointer:k,touch:vt,touchNative:ut,mobileOpera:Et,mobileGecko:_t,retina:lt,passiveEvents:Bt,canvas:oe,svg:Se,vml:Bi,inlineSvg:ye,mac:Ai,linux:So},Ms=Xt.msPointer?"MSPointerDown":"pointerdown",Ss=Xt.msPointer?"MSPointerMove":"pointermove",ir=Xt.msPointer?"MSPointerUp":"pointerup",ws=Xt.msPointer?"MSPointerCancel":"pointercancel",Pn={touchstart:Ms,touchmove:Ss,touchend:ir,touchcancel:ws},Ts={touchstart:et,touchmove:G,touchend:G,touchcancel:G},cn={},wo=!1;function Wl(i,s,l){return s==="touchstart"&&E(),Ts[s]?(l=Ts[s].bind(this,l),i.addEventListener(Pn[s],l,!1),l):(console.warn("wrong event specified:",s),f)}function Xl(i,s,l){if(!Pn[s]){console.warn("wrong event specified:",s);return}i.removeEventListener(Pn[s],l,!1)}function Zl(i){cn[i.pointerId]=i}function ql(i){cn[i.pointerId]&&(cn[i.pointerId]=i)}function To(i){delete cn[i.pointerId]}function E(){wo||(document.addEventListener(Ms,Zl,!0),document.addEventListener(Ss,ql,!0),document.addEventListener(ir,To,!0),document.addEventListener(ws,To,!0),wo=!0)}function G(i,s){if(s.pointerType!==(s.MSPOINTER_TYPE_MOUSE||"mouse")){s.touches=[];for(var l in cn)s.touches.push(cn[l]);s.changedTouches=[s],i(s)}}function et(i,s){s.MSPOINTER_TYPE_TOUCH&&s.pointerType===s.MSPOINTER_TYPE_TOUCH&&ni(s),G(i,s)}function it(i){var s={},l,h;for(h in i)l=i[h],s[h]=l&&l.bind?l.bind(i):l;return i=s,s.type="dblclick",s.detail=2,s.isTrusted=!1,s._simulated=!0,s}var Z=200;function yt(i,s){i.addEventListener("dblclick",s);var l=0,h;function g(M){if(M.detail!==1){h=M.detail;return}if(!(M.pointerType==="mouse"||M.sourceCapabilities&&!M.sourceCapabilities.firesTouchEvents)){var B=of(M);if(!(B.some(function(tt){return tt instanceof HTMLLabelElement&&tt.attributes.for})&&!B.some(function(tt){return tt instanceof HTMLInputElement||tt instanceof HTMLSelectElement}))){var q=Date.now();q-l<=Z?(h++,h===2&&s(it(M))):h=1,l=q}}}return i.addEventListener("click",g),{dblclick:s,simDblclick:g}}function Rt(i,s){i.removeEventListener("dblclick",s.dblclick),i.removeEventListener("click",s.simDblclick)}var kt=Ee(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Dt=Ee(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),jt=Dt==="webkitTransition"||Dt==="OTransition"?Dt+"End":"transitionend";function te(i){return typeof i=="string"?document.getElementById(i):i}function Zt(i,s){var l=i.style[s]||i.currentStyle&&i.currentStyle[s];if((!l||l==="auto")&&document.defaultView){var h=document.defaultView.getComputedStyle(i,null);l=h?h[s]:null}return l==="auto"?null:l}function Ot(i,s,l){var h=document.createElement(i);return h.className=s||"",l&&l.appendChild(h),h}function Qt(i){var s=i.parentNode;s&&s.removeChild(i)}function Pe(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function be(i){var s=i.parentNode;s&&s.lastChild!==i&&s.appendChild(i)}function pe(i){var s=i.parentNode;s&&s.firstChild!==i&&s.insertBefore(i,s.firstChild)}function Yt(i,s){if(i.classList!==void 0)return i.classList.contains(s);var l=ki(i);return l.length>0&&new RegExp("(^|\\s)"+s+"(\\s|$)").test(l)}function zt(i,s){if(i.classList!==void 0)for(var l=_(s),h=0,g=l.length;h<g;h++)i.classList.add(l[h]);else if(!Yt(i,s)){var M=ki(i);ii(i,(M?M+" ":"")+s)}}function Kt(i,s){i.classList!==void 0?i.classList.remove(s):ii(i,m((" "+ki(i)+" ").replace(" "+s+" "," ")))}function ii(i,s){i.className.baseVal===void 0?i.className=s:i.className.baseVal=s}function ki(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function Ie(i,s){"opacity"in i.style?i.style.opacity=s:"filter"in i.style&&nr(i,s)}function nr(i,s){var l=!1,h="DXImageTransform.Microsoft.Alpha";try{l=i.filters.item(h)}catch{if(s===1)return}s=Math.round(s*100),l?(l.Enabled=s!==100,l.Opacity=s):i.style.filter+=" progid:"+h+"(opacity="+s+")"}function Ee(i){for(var s=document.documentElement.style,l=0;l<i.length;l++)if(i[l]in s)return i[l];return!1}function We(i,s,l){var h=s||new X(0,0);i.style[kt]=(Xt.ie3d?"translate("+h.x+"px,"+h.y+"px)":"translate3d("+h.x+"px,"+h.y+"px,0)")+(l?" scale("+l+")":"")}function xe(i,s){i._leaflet_pos=s,Xt.any3d?We(i,s):(i.style.left=s.x+"px",i.style.top=s.y+"px")}function ze(i){return i._leaflet_pos||new X(0,0)}var Xe,un,zi;if("onselectstart"in document)Xe=function(){ae(window,"selectstart",ni)},un=function(){De(window,"selectstart",ni)};else{var As=Ee(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Xe=function(){if(As){var i=document.documentElement.style;zi=i[As],i[As]="none"}},un=function(){As&&(document.documentElement.style[As]=zi,zi=void 0)}}function Yl(){ae(window,"dragstart",ni)}function Jl(){De(window,"dragstart",ni)}var Ao,Kl;function $l(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&(Eo(),Ao=i,Kl=i.style.outlineStyle,i.style.outlineStyle="none",ae(window,"keydown",Eo))}function Eo(){Ao&&(Ao.style.outlineStyle=Kl,Ao=void 0,Kl=void 0,De(window,"keydown",Eo))}function rf(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function jl(i){var s=i.getBoundingClientRect();return{x:s.width/i.offsetWidth||1,y:s.height/i.offsetHeight||1,boundingClientRect:s}}var fm={__proto__:null,TRANSFORM:kt,TRANSITION:Dt,TRANSITION_END:jt,get:te,getStyle:Zt,create:Ot,remove:Qt,empty:Pe,toFront:be,toBack:pe,hasClass:Yt,addClass:zt,removeClass:Kt,setClass:ii,getClass:ki,setOpacity:Ie,testProp:Ee,setTransform:We,setPosition:xe,getPosition:ze,get disableTextSelection(){return Xe},get enableTextSelection(){return un},disableImageDrag:Yl,enableImageDrag:Jl,preventOutline:$l,restoreOutline:Eo,getSizedParentNode:rf,getScale:jl};function ae(i,s,l,h){if(s&&typeof s=="object")for(var g in s)tc(i,g,s[g],l);else{s=_(s);for(var M=0,B=s.length;M<B;M++)tc(i,s[M],l,h)}return this}var $i="_leaflet_events";function De(i,s,l,h){if(arguments.length===1)sf(i),delete i[$i];else if(s&&typeof s=="object")for(var g in s)ec(i,g,s[g],l);else if(s=_(s),arguments.length===2)sf(i,function(q){return D(s,q)!==-1});else for(var M=0,B=s.length;M<B;M++)ec(i,s[M],l,h);return this}function sf(i,s){for(var l in i[$i]){var h=l.split(/\d/)[0];(!s||s(h))&&ec(i,h,null,null,l)}}var Ql={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function tc(i,s,l,h){var g=s+c(l)+(h?"_"+c(h):"");if(i[$i]&&i[$i][g])return this;var M=function(q){return l.call(h||i,q||window.event)},B=M;!Xt.touchNative&&Xt.pointer&&s.indexOf("touch")===0?M=Wl(i,s,M):Xt.touch&&s==="dblclick"?M=yt(i,M):"addEventListener"in i?s==="touchstart"||s==="touchmove"||s==="wheel"||s==="mousewheel"?i.addEventListener(Ql[s]||s,M,Xt.passiveEvents?{passive:!1}:!1):s==="mouseenter"||s==="mouseleave"?(M=function(q){q=q||window.event,nc(i,q)&&B(q)},i.addEventListener(Ql[s],M,!1)):i.addEventListener(s,B,!1):i.attachEvent("on"+s,M),i[$i]=i[$i]||{},i[$i][g]=M}function ec(i,s,l,h,g){g=g||s+c(l)+(h?"_"+c(h):"");var M=i[$i]&&i[$i][g];if(!M)return this;!Xt.touchNative&&Xt.pointer&&s.indexOf("touch")===0?Xl(i,s,M):Xt.touch&&s==="dblclick"?Rt(i,M):"removeEventListener"in i?i.removeEventListener(Ql[s]||s,M,!1):i.detachEvent("on"+s,M),i[$i][g]=null}function rr(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function ic(i){return tc(i,"wheel",rr),this}function Es(i){return ae(i,"mousedown touchstart dblclick contextmenu",rr),i._leaflet_disable_click=!0,this}function ni(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function sr(i){return ni(i),rr(i),this}function of(i){if(i.composedPath)return i.composedPath();for(var s=[],l=i.target;l;)s.push(l),l=l.parentNode;return s}function af(i,s){if(!s)return new X(i.clientX,i.clientY);var l=jl(s),h=l.boundingClientRect;return new X((i.clientX-h.left)/l.x-s.clientLeft,(i.clientY-h.top)/l.y-s.clientTop)}var dm=Xt.linux&&Xt.chrome?window.devicePixelRatio:Xt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function lf(i){return Xt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/dm:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function nc(i,s){var l=s.relatedTarget;if(!l)return!0;try{for(;l&&l!==i;)l=l.parentNode}catch{return!1}return l!==i}var pm={__proto__:null,on:ae,off:De,stopPropagation:rr,disableScrollPropagation:ic,disableClickPropagation:Es,preventDefault:ni,stop:sr,getPropagationPath:of,getMousePosition:af,getWheelDelta:lf,isExternalTarget:nc,addListener:ae,removeListener:De},cf=st.extend({run:function(i,s,l,h){this.stop(),this._el=i,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(h||.5,.2),this._startPos=ze(i),this._offset=s.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=w(this._animate,this),this._step()},_step:function(i){var s=+new Date-this._startTime,l=this._duration*1e3;s<l?this._runFrame(this._easeOut(s/l),i):(this._runFrame(1),this._complete())},_runFrame:function(i,s){var l=this._startPos.add(this._offset.multiplyBy(i));s&&l._round(),xe(this._el,l),this.fire("step")},_complete:function(){T(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),me=st.extend({options:{crs:ne,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,s){s=v(this,s),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),s.maxBounds&&this.setMaxBounds(s.maxBounds),s.zoom!==void 0&&(this._zoom=this._limitZoom(s.zoom)),s.center&&s.zoom!==void 0&&this.setView(Ct(s.center),s.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Dt&&Xt.any3d&&!Xt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ae(this._proxy,jt,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,s,l){if(s=s===void 0?this._zoom:this._limitZoom(s),i=this._limitCenter(Ct(i),s,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var h=this._zoom!==s?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,s,l.zoom):this._tryAnimatedPan(i,l.pan);if(h)return clearTimeout(this._sizeTimer),this}return this._resetView(i,s,l.pan&&l.pan.noMoveStart),this},setZoom:function(i,s){return this._loaded?this.setView(this.getCenter(),i,{zoom:s}):(this._zoom=i,this)},zoomIn:function(i,s){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,s)},zoomOut:function(i,s){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,s)},setZoomAround:function(i,s,l){var h=this.getZoomScale(s),g=this.getSize().divideBy(2),M=i instanceof X?i:this.latLngToContainerPoint(i),B=M.subtract(g).multiplyBy(1-1/h),q=this.containerPointToLatLng(g.add(B));return this.setView(q,s,{zoom:l})},_getBoundsCenterZoom:function(i,s){s=s||{},i=i.getBounds?i.getBounds():Ht(i);var l=H(s.paddingTopLeft||s.padding||[0,0]),h=H(s.paddingBottomRight||s.padding||[0,0]),g=this.getBoundsZoom(i,!1,l.add(h));if(g=typeof s.maxZoom=="number"?Math.min(s.maxZoom,g):g,g===1/0)return{center:i.getCenter(),zoom:g};var M=h.subtract(l).divideBy(2),B=this.project(i.getSouthWest(),g),q=this.project(i.getNorthEast(),g),tt=this.unproject(B.add(q).divideBy(2).add(M),g);return{center:tt,zoom:g}},fitBounds:function(i,s){if(i=Ht(i),!i.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(i,s);return this.setView(l.center,l.zoom,s)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,s){return this.setView(i,this._zoom,{pan:s})},panBy:function(i,s){if(i=H(i).round(),s=s||{},!i.x&&!i.y)return this.fire("moveend");if(s.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new cf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),s.noMoveStart||this.fire("movestart"),s.animate!==!1){zt(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,l,s.duration||.25,s.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,s,l){if(l=l||{},l.animate===!1||!Xt.any3d)return this.setView(i,s,l);this._stop();var h=this.project(this.getCenter()),g=this.project(i),M=this.getSize(),B=this._zoom;i=Ct(i),s=s===void 0?B:s;var q=Math.max(M.x,M.y),tt=q*this.getZoomScale(B,s),pt=g.distanceTo(h)||1,Ut=1.42,ie=Ut*Ut;function ue(Ze){var ko=Ze?-1:1,ig=Ze?tt:q,ng=tt*tt-q*q+ko*ie*ie*pt*pt,rg=2*ig*ie*pt,pc=ng/rg,Gf=Math.sqrt(pc*pc+1)-pc,sg=Gf<1e-9?-18:Math.log(Gf);return sg}function hi(Ze){return(Math.exp(Ze)-Math.exp(-Ze))/2}function je(Ze){return(Math.exp(Ze)+Math.exp(-Ze))/2}function Ci(Ze){return hi(Ze)/je(Ze)}var gi=ue(0);function Or(Ze){return q*(je(gi)/je(gi+Ut*Ze))}function jm(Ze){return q*(je(gi)*Ci(gi+Ut*Ze)-hi(gi))/ie}function Qm(Ze){return 1-Math.pow(1-Ze,1.5)}var tg=Date.now(),Hf=(ue(1)-gi)/Ut,eg=l.duration?1e3*l.duration:1e3*Hf*.8;function Vf(){var Ze=(Date.now()-tg)/eg,ko=Qm(Ze)*Hf;Ze<=1?(this._flyToFrame=w(Vf,this),this._move(this.unproject(h.add(g.subtract(h).multiplyBy(jm(ko)/pt)),B),this.getScaleZoom(q/Or(ko),B),{flyTo:!0})):this._move(i,s)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),Vf.call(this),this},flyToBounds:function(i,s){var l=this._getBoundsCenterZoom(i,s);return this.flyTo(l.center,l.zoom,s)},setMaxBounds:function(i){return i=Ht(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var s=this.options.minZoom;return this.options.minZoom=i,this._loaded&&s!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var s=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&s!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,s){this._enforcingBounds=!0;var l=this.getCenter(),h=this._limitCenter(l,this._zoom,Ht(i));return l.equals(h)||this.panTo(h,s),this._enforcingBounds=!1,this},panInside:function(i,s){s=s||{};var l=H(s.paddingTopLeft||s.padding||[0,0]),h=H(s.paddingBottomRight||s.padding||[0,0]),g=this.project(this.getCenter()),M=this.project(i),B=this.getPixelBounds(),q=bt([B.min.add(l),B.max.subtract(h)]),tt=q.getSize();if(!q.contains(M)){this._enforcingBounds=!0;var pt=M.subtract(q.getCenter()),Ut=q.extend(M).getSize().subtract(tt);g.x+=pt.x<0?-Ut.x:Ut.x,g.y+=pt.y<0?-Ut.y:Ut.y,this.panTo(this.unproject(g),s),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=e({animate:!1,pan:!0},i===!0?{animate:!0}:i);var s=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),h=s.divideBy(2).round(),g=l.divideBy(2).round(),M=h.subtract(g);return!M.x&&!M.y?this:(i.animate&&i.pan?this.panBy(M):(i.pan&&this._rawPanBy(M),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:s,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=e({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var s=o(this._handleGeolocationResponse,this),l=o(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(s,l,i):navigator.geolocation.getCurrentPosition(s,l,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var s=i.code,l=i.message||(s===1?"permission denied":s===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:s,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var s=i.coords.latitude,l=i.coords.longitude,h=new Nt(s,l),g=h.toBounds(i.coords.accuracy*2),M=this._locateOptions;if(M.setView){var B=this.getBoundsZoom(g);this.setView(h,M.maxZoom?Math.min(B,M.maxZoom):B)}var q={latlng:h,bounds:g,timestamp:i.timestamp};for(var tt in i.coords)typeof i.coords[tt]=="number"&&(q[tt]=i.coords[tt]);this.fire("locationfound",q)}},addHandler:function(i,s){if(!s)return this;var l=this[i]=new s(this);return this._handlers.push(l),this.options[i]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),Qt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(T(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)Qt(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,s){var l="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),h=Ot("div",l,s||this._mapPane);return i&&(this._panes[i]=h),h},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),s=this.unproject(i.getBottomLeft()),l=this.unproject(i.getTopRight());return new Tt(s,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,s,l){i=Ht(i),l=H(l||[0,0]);var h=this.getZoom()||0,g=this.getMinZoom(),M=this.getMaxZoom(),B=i.getNorthWest(),q=i.getSouthEast(),tt=this.getSize().subtract(l),pt=bt(this.project(q,h),this.project(B,h)).getSize(),Ut=Xt.any3d?this.options.zoomSnap:1,ie=tt.x/pt.x,ue=tt.y/pt.y,hi=s?Math.max(ie,ue):Math.min(ie,ue);return h=this.getScaleZoom(hi,h),Ut&&(h=Math.round(h/(Ut/100))*(Ut/100),h=s?Math.ceil(h/Ut)*Ut:Math.floor(h/Ut)*Ut),Math.max(g,Math.min(M,h))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new X(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,s){var l=this._getTopLeftPoint(i,s);return new ht(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,s){var l=this.options.crs;return s=s===void 0?this._zoom:s,l.scale(i)/l.scale(s)},getScaleZoom:function(i,s){var l=this.options.crs;s=s===void 0?this._zoom:s;var h=l.zoom(i*l.scale(s));return isNaN(h)?1/0:h},project:function(i,s){return s=s===void 0?this._zoom:s,this.options.crs.latLngToPoint(Ct(i),s)},unproject:function(i,s){return s=s===void 0?this._zoom:s,this.options.crs.pointToLatLng(H(i),s)},layerPointToLatLng:function(i){var s=H(i).add(this.getPixelOrigin());return this.unproject(s)},latLngToLayerPoint:function(i){var s=this.project(Ct(i))._round();return s._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(Ct(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(Ht(i))},distance:function(i,s){return this.options.crs.distance(Ct(i),Ct(s))},containerPointToLayerPoint:function(i){return H(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return H(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var s=this.containerPointToLayerPoint(H(i));return this.layerPointToLatLng(s)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(Ct(i)))},mouseEventToContainerPoint:function(i){return af(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var s=this._container=te(i);if(s){if(s._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ae(s,"scroll",this._onScroll,this),this._containerId=c(s)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&Xt.any3d,zt(i,"leaflet-container"+(Xt.touch?" leaflet-touch":"")+(Xt.retina?" leaflet-retina":"")+(Xt.ielt9?" leaflet-oldie":"")+(Xt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var s=Zt(i,"position");s!=="absolute"&&s!=="relative"&&s!=="fixed"&&s!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),xe(this._mapPane,new X(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(zt(i.markerPane,"leaflet-zoom-hide"),zt(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,s,l){xe(this._mapPane,new X(0,0));var h=!this._loaded;this._loaded=!0,s=this._limitZoom(s),this.fire("viewprereset");var g=this._zoom!==s;this._moveStart(g,l)._move(i,s)._moveEnd(g),this.fire("viewreset"),h&&this.fire("load")},_moveStart:function(i,s){return i&&this.fire("zoomstart"),s||this.fire("movestart"),this},_move:function(i,s,l,h){s===void 0&&(s=this._zoom);var g=this._zoom!==s;return this._zoom=s,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),h?l&&l.pinch&&this.fire("zoom",l):((g||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return T(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){xe(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[c(this._container)]=this;var s=i?De:ae;s(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&s(window,"resize",this._onResize,this),Xt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){T(this._resizeRequest),this._resizeRequest=w(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,s){for(var l=[],h,g=s==="mouseout"||s==="mouseover",M=i.target||i.srcElement,B=!1;M;){if(h=this._targets[c(M)],h&&(s==="click"||s==="preclick")&&this._draggableMoved(h)){B=!0;break}if(h&&h.listens(s,!0)&&(g&&!nc(M,i)||(l.push(h),g))||M===this._container)break;M=M.parentNode}return!l.length&&!B&&!g&&this.listens(s,!0)&&(l=[this]),l},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var s=i.target||i.srcElement;if(!(!this._loaded||s._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(s))){var l=i.type;l==="mousedown"&&$l(s),this._fireDOMEvent(i,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,s,l){if(i.type==="click"){var h=e({},i);h.type="preclick",this._fireDOMEvent(h,h.type,l)}var g=this._findEventTargets(i,s);if(l){for(var M=[],B=0;B<l.length;B++)l[B].listens(s,!0)&&M.push(l[B]);g=M.concat(g)}if(g.length){s==="contextmenu"&&ni(i);var q=g[0],tt={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var pt=q.getLatLng&&(!q._radius||q._radius<=10);tt.containerPoint=pt?this.latLngToContainerPoint(q.getLatLng()):this.mouseEventToContainerPoint(i),tt.layerPoint=this.containerPointToLayerPoint(tt.containerPoint),tt.latlng=pt?q.getLatLng():this.layerPointToLatLng(tt.layerPoint)}for(B=0;B<g.length;B++)if(g[B].fire(s,tt,!0),tt.originalEvent._stopped||g[B].options.bubblingMouseEvents===!1&&D(this._mouseEvents,s)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,s=this._handlers.length;i<s;i++)this._handlers[i].disable()},whenReady:function(i,s){return this._loaded?i.call(s||this,{target:this}):this.on("load",i,s),this},_getMapPanePos:function(){return ze(this._mapPane)||new X(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,s){var l=i&&s!==void 0?this._getNewPixelOrigin(i,s):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,s){var l=this.getSize()._divideBy(2);return this.project(i,s)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,s,l){var h=this._getNewPixelOrigin(l,s);return this.project(i,s)._subtract(h)},_latLngBoundsToNewLayerBounds:function(i,s,l){var h=this._getNewPixelOrigin(l,s);return bt([this.project(i.getSouthWest(),s)._subtract(h),this.project(i.getNorthWest(),s)._subtract(h),this.project(i.getSouthEast(),s)._subtract(h),this.project(i.getNorthEast(),s)._subtract(h)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,s,l){if(!l)return i;var h=this.project(i,s),g=this.getSize().divideBy(2),M=new ht(h.subtract(g),h.add(g)),B=this._getBoundsOffset(M,l,s);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?i:this.unproject(h.add(B),s)},_limitOffset:function(i,s){if(!s)return i;var l=this.getPixelBounds(),h=new ht(l.min.add(i),l.max.add(i));return i.add(this._getBoundsOffset(h,s))},_getBoundsOffset:function(i,s,l){var h=bt(this.project(s.getNorthEast(),l),this.project(s.getSouthWest(),l)),g=h.min.subtract(i.min),M=h.max.subtract(i.max),B=this._rebound(g.x,-M.x),q=this._rebound(g.y,-M.y);return new X(B,q)},_rebound:function(i,s){return i+s>0?Math.round(i-s)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(s))},_limitZoom:function(i){var s=this.getMinZoom(),l=this.getMaxZoom(),h=Xt.any3d?this.options.zoomSnap:1;return h&&(i=Math.round(i/h)*h),Math.max(s,Math.min(l,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Kt(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,s){var l=this._getCenterOffset(i)._trunc();return(s&&s.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,s),!0)},_createAnimProxy:function(){var i=this._proxy=Ot("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(s){var l=kt,h=this._proxy.style[l];We(this._proxy,this.project(s.center,s.zoom),this.getZoomScale(s.zoom,1)),h===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){Qt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),s=this.getZoom();We(this._proxy,this.project(i,s),this.getZoomScale(s,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,s,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(s-this._zoom)>this.options.zoomAnimationThreshold)return!1;var h=this.getZoomScale(s),g=this._getCenterOffset(i)._divideBy(1-1/h);return l.animate!==!0&&!this.getSize().contains(g)?!1:(w(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(i,s,!0)},this),!0)},_animateZoom:function(i,s,l,h){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=s,zt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:s,noUpdate:h}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Kt(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function mm(i,s){return new me(i,s)}var Hi=W.extend({options:{position:"topright"},initialize:function(i){v(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var s=this._map;return s&&s.removeControl(this),this.options.position=i,s&&s.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var s=this._container=this.onAdd(i),l=this.getPosition(),h=i._controlCorners[l];return zt(s,"leaflet-control"),l.indexOf("bottom")!==-1?h.insertBefore(s,h.firstChild):h.appendChild(s),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(Qt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),Cs=function(i){return new Hi(i)};me.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},s="leaflet-",l=this._controlContainer=Ot("div",s+"control-container",this._container);function h(g,M){var B=s+g+" "+s+M;i[g+M]=Ot("div",B,l)}h("top","left"),h("top","right"),h("bottom","left"),h("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)Qt(this._controlCorners[i]);Qt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var uf=Hi.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,s,l,h){return l<h?-1:h<l?1:0}},initialize:function(i,s,l){v(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var h in i)this._addLayer(i[h],h);for(h in s)this._addLayer(s[h],h,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return Hi.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,s){return this._addLayer(i,s),this._map?this._update():this},addOverlay:function(i,s){return this._addLayer(i,s,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var s=this._getLayer(c(i));return s&&this._layers.splice(this._layers.indexOf(s),1),this._map?this._update():this},expand:function(){zt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(zt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):Kt(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Kt(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",s=this._container=Ot("div",i),l=this.options.collapsed;s.setAttribute("aria-haspopup",!0),Es(s),ic(s);var h=this._section=Ot("section",i+"-list");l&&(this._map.on("click",this.collapse,this),ae(s,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var g=this._layersLink=Ot("a",i+"-toggle",s);g.href="#",g.title="Layers",g.setAttribute("role","button"),ae(g,{keydown:function(M){M.keyCode===13&&this._expandSafely()},click:function(M){ni(M),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Ot("div",i+"-base",h),this._separator=Ot("div",i+"-separator",h),this._overlaysList=Ot("div",i+"-overlays",h),s.appendChild(h)},_getLayer:function(i){for(var s=0;s<this._layers.length;s++)if(this._layers[s]&&c(this._layers[s].layer)===i)return this._layers[s]},_addLayer:function(i,s,l){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:s,overlay:l}),this.options.sortLayers&&this._layers.sort(o(function(h,g){return this.options.sortFunction(h.layer,g.layer,h.name,g.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Pe(this._baseLayersList),Pe(this._overlaysList),this._layerControlInputs=[];var i,s,l,h,g=0;for(l=0;l<this._layers.length;l++)h=this._layers[l],this._addItem(h),s=s||h.overlay,i=i||!h.overlay,g+=h.overlay?0:1;return this.options.hideSingleBase&&(i=i&&g>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=s&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var s=this._getLayer(c(i.target)),l=s.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;l&&this._map.fire(l,s)},_createRadioElement:function(i,s){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(s?' checked="checked"':"")+"/>",h=document.createElement("div");return h.innerHTML=l,h.firstChild},_addItem:function(i){var s=document.createElement("label"),l=this._map.hasLayer(i.layer),h;i.overlay?(h=document.createElement("input"),h.type="checkbox",h.className="leaflet-control-layers-selector",h.defaultChecked=l):h=this._createRadioElement("leaflet-base-layers_"+c(this),l),this._layerControlInputs.push(h),h.layerId=c(i.layer),ae(h,"click",this._onInputClick,this);var g=document.createElement("span");g.innerHTML=" "+i.name;var M=document.createElement("span");s.appendChild(M),M.appendChild(h),M.appendChild(g);var B=i.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(s),this._checkDisabledLayers(),s},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,s,l,h=[],g=[];this._handlingClick=!0;for(var M=i.length-1;M>=0;M--)s=i[M],l=this._getLayer(s.layerId).layer,s.checked?h.push(l):s.checked||g.push(l);for(M=0;M<g.length;M++)this._map.hasLayer(g[M])&&this._map.removeLayer(g[M]);for(M=0;M<h.length;M++)this._map.hasLayer(h[M])||this._map.addLayer(h[M]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,s,l,h=this._map.getZoom(),g=i.length-1;g>=0;g--)s=i[g],l=this._getLayer(s.layerId).layer,s.disabled=l.options.minZoom!==void 0&&h<l.options.minZoom||l.options.maxZoom!==void 0&&h>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,ae(i,"click",ni),this.expand();var s=this;setTimeout(function(){De(i,"click",ni),s._preventClick=!1})}}),gm=function(i,s,l){return new uf(i,s,l)},rc=Hi.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var s="leaflet-control-zoom",l=Ot("div",s+" leaflet-bar"),h=this.options;return this._zoomInButton=this._createButton(h.zoomInText,h.zoomInTitle,s+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(h.zoomOutText,h.zoomOutTitle,s+"-out",l,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,s,l,h,g){var M=Ot("a",l,h);return M.innerHTML=i,M.href="#",M.title=s,M.setAttribute("role","button"),M.setAttribute("aria-label",s),Es(M),ae(M,"click",sr),ae(M,"click",g,this),ae(M,"click",this._refocusOnMap,this),M},_updateDisabled:function(){var i=this._map,s="leaflet-disabled";Kt(this._zoomInButton,s),Kt(this._zoomOutButton,s),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(zt(this._zoomOutButton,s),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(zt(this._zoomInButton,s),this._zoomInButton.setAttribute("aria-disabled","true"))}});me.mergeOptions({zoomControl:!0}),me.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new rc,this.addControl(this.zoomControl))});var xm=function(i){return new rc(i)},hf=Hi.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var s="leaflet-control-scale",l=Ot("div",s),h=this.options;return this._addScales(h,s+"-line",l),i.on(h.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),l},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,s,l){i.metric&&(this._mScale=Ot("div",s,l)),i.imperial&&(this._iScale=Ot("div",s,l))},_update:function(){var i=this._map,s=i.getSize().y/2,l=i.distance(i.containerPointToLatLng([0,s]),i.containerPointToLatLng([this.options.maxWidth,s]));this._updateScales(l)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var s=this._getRoundNum(i),l=s<1e3?s+" m":s/1e3+" km";this._updateScale(this._mScale,l,s/i)},_updateImperial:function(i){var s=i*3.2808399,l,h,g;s>5280?(l=s/5280,h=this._getRoundNum(l),this._updateScale(this._iScale,h+" mi",h/l)):(g=this._getRoundNum(s),this._updateScale(this._iScale,g+" ft",g/s))},_updateScale:function(i,s,l){i.style.width=Math.round(this.options.maxWidth*l)+"px",i.innerHTML=s},_getRoundNum:function(i){var s=Math.pow(10,(Math.floor(i)+"").length-1),l=i/s;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,s*l}}),_m=function(i){return new hf(i)},vm='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',sc=Hi.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Xt.inlineSvg?vm+" ":"")+"Leaflet</a>"},initialize:function(i){v(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=Ot("div","leaflet-control-attribution"),Es(this._container);for(var s in i._layers)i._layers[s].getAttribution&&this.addAttribution(i._layers[s].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var s in this._attributions)this._attributions[s]&&i.push(s);var l=[];this.options.prefix&&l.push(this.options.prefix),i.length&&l.push(i.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});me.mergeOptions({attributionControl:!0}),me.addInitHook(function(){this.options.attributionControl&&new sc().addTo(this)});var ym=function(i){return new sc(i)};Hi.Layers=uf,Hi.Zoom=rc,Hi.Scale=hf,Hi.Attribution=sc,Cs.layers=gm,Cs.zoom=xm,Cs.scale=_m,Cs.attribution=ym;var ji=W.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});ji.addTo=function(i,s){return i.addHandler(s,this),this};var bm={Events:J},ff=Xt.touch?"touchstart mousedown":"mousedown",Rn=st.extend({options:{clickTolerance:3},initialize:function(i,s,l,h){v(this,h),this._element=i,this._dragStartTarget=s||i,this._preventOutline=l},enable:function(){this._enabled||(ae(this._dragStartTarget,ff,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Rn._dragging===this&&this.finishDrag(!0),De(this._dragStartTarget,ff,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!Yt(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){Rn._dragging===this&&this.finishDrag();return}if(!(Rn._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&(Rn._dragging=this,this._preventOutline&&$l(this._element),Yl(),Xe(),!this._moving)){this.fire("down");var s=i.touches?i.touches[0]:i,l=rf(this._element);this._startPoint=new X(s.clientX,s.clientY),this._startPos=ze(this._element),this._parentScale=jl(l);var h=i.type==="mousedown";ae(document,h?"mousemove":"touchmove",this._onMove,this),ae(document,h?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var s=i.touches&&i.touches.length===1?i.touches[0]:i,l=new X(s.clientX,s.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,ni(i),this._moved||(this.fire("dragstart"),this._moved=!0,zt(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),zt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),xe(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){Kt(document.body,"leaflet-dragging"),this._lastTarget&&(Kt(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),De(document,"mousemove touchmove",this._onMove,this),De(document,"mouseup touchend touchcancel",this._onUp,this),Jl(),un();var s=this._moved&&this._moving;this._moving=!1,Rn._dragging=!1,s&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function df(i,s,l){var h,g=[1,4,2,8],M,B,q,tt,pt,Ut,ie,ue;for(M=0,Ut=i.length;M<Ut;M++)i[M]._code=or(i[M],s);for(q=0;q<4;q++){for(ie=g[q],h=[],M=0,Ut=i.length,B=Ut-1;M<Ut;B=M++)tt=i[M],pt=i[B],tt._code&ie?pt._code&ie||(ue=Co(pt,tt,ie,s,l),ue._code=or(ue,s),h.push(ue)):(pt._code&ie&&(ue=Co(pt,tt,ie,s,l),ue._code=or(ue,s),h.push(ue)),h.push(tt));i=h}return i}function pf(i,s){var l,h,g,M,B,q,tt,pt,Ut;if(!i||i.length===0)throw new Error("latlngs not passed");Ei(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var ie=Ct([0,0]),ue=Ht(i),hi=ue.getNorthWest().distanceTo(ue.getSouthWest())*ue.getNorthEast().distanceTo(ue.getNorthWest());hi<1700&&(ie=oc(i));var je=i.length,Ci=[];for(l=0;l<je;l++){var gi=Ct(i[l]);Ci.push(s.project(Ct([gi.lat-ie.lat,gi.lng-ie.lng])))}for(q=tt=pt=0,l=0,h=je-1;l<je;h=l++)g=Ci[l],M=Ci[h],B=g.y*M.x-M.y*g.x,tt+=(g.x+M.x)*B,pt+=(g.y+M.y)*B,q+=B*3;q===0?Ut=Ci[0]:Ut=[tt/q,pt/q];var Or=s.unproject(H(Ut));return Ct([Or.lat+ie.lat,Or.lng+ie.lng])}function oc(i){for(var s=0,l=0,h=0,g=0;g<i.length;g++){var M=Ct(i[g]);s+=M.lat,l+=M.lng,h++}return Ct([s/h,l/h])}var Mm={__proto__:null,clipPolygon:df,polygonCenter:pf,centroid:oc};function mf(i,s){if(!s||!i.length)return i.slice();var l=s*s;return i=Tm(i,l),i=wm(i,l),i}function gf(i,s,l){return Math.sqrt(Ps(i,s,l,!0))}function Sm(i,s,l){return Ps(i,s,l)}function wm(i,s){var l=i.length,h=typeof Uint8Array<"u"?Uint8Array:Array,g=new h(l);g[0]=g[l-1]=1,ac(i,g,s,0,l-1);var M,B=[];for(M=0;M<l;M++)g[M]&&B.push(i[M]);return B}function ac(i,s,l,h,g){var M=0,B,q,tt;for(q=h+1;q<=g-1;q++)tt=Ps(i[q],i[h],i[g],!0),tt>M&&(B=q,M=tt);M>l&&(s[B]=1,ac(i,s,l,h,B),ac(i,s,l,B,g))}function Tm(i,s){for(var l=[i[0]],h=1,g=0,M=i.length;h<M;h++)Am(i[h],i[g])>s&&(l.push(i[h]),g=h);return g<M-1&&l.push(i[M-1]),l}var xf;function _f(i,s,l,h,g){var M=h?xf:or(i,l),B=or(s,l),q,tt,pt;for(xf=B;;){if(!(M|B))return[i,s];if(M&B)return!1;q=M||B,tt=Co(i,s,q,l,g),pt=or(tt,l),q===M?(i=tt,M=pt):(s=tt,B=pt)}}function Co(i,s,l,h,g){var M=s.x-i.x,B=s.y-i.y,q=h.min,tt=h.max,pt,Ut;return l&8?(pt=i.x+M*(tt.y-i.y)/B,Ut=tt.y):l&4?(pt=i.x+M*(q.y-i.y)/B,Ut=q.y):l&2?(pt=tt.x,Ut=i.y+B*(tt.x-i.x)/M):l&1&&(pt=q.x,Ut=i.y+B*(q.x-i.x)/M),new X(pt,Ut,g)}function or(i,s){var l=0;return i.x<s.min.x?l|=1:i.x>s.max.x&&(l|=2),i.y<s.min.y?l|=4:i.y>s.max.y&&(l|=8),l}function Am(i,s){var l=s.x-i.x,h=s.y-i.y;return l*l+h*h}function Ps(i,s,l,h){var g=s.x,M=s.y,B=l.x-g,q=l.y-M,tt=B*B+q*q,pt;return tt>0&&(pt=((i.x-g)*B+(i.y-M)*q)/tt,pt>1?(g=l.x,M=l.y):pt>0&&(g+=B*pt,M+=q*pt)),B=i.x-g,q=i.y-M,h?B*B+q*q:new X(g,M)}function Ei(i){return!x(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function vf(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Ei(i)}function yf(i,s){var l,h,g,M,B,q,tt,pt;if(!i||i.length===0)throw new Error("latlngs not passed");Ei(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Ut=Ct([0,0]),ie=Ht(i),ue=ie.getNorthWest().distanceTo(ie.getSouthWest())*ie.getNorthEast().distanceTo(ie.getNorthWest());ue<1700&&(Ut=oc(i));var hi=i.length,je=[];for(l=0;l<hi;l++){var Ci=Ct(i[l]);je.push(s.project(Ct([Ci.lat-Ut.lat,Ci.lng-Ut.lng])))}for(l=0,h=0;l<hi-1;l++)h+=je[l].distanceTo(je[l+1])/2;if(h===0)pt=je[0];else for(l=0,M=0;l<hi-1;l++)if(B=je[l],q=je[l+1],g=B.distanceTo(q),M+=g,M>h){tt=(M-h)/g,pt=[q.x-tt*(q.x-B.x),q.y-tt*(q.y-B.y)];break}var gi=s.unproject(H(pt));return Ct([gi.lat+Ut.lat,gi.lng+Ut.lng])}var Em={__proto__:null,simplify:mf,pointToSegmentDistance:gf,closestPointOnSegment:Sm,clipSegment:_f,_getEdgeIntersection:Co,_getBitCode:or,_sqClosestPointOnSegment:Ps,isFlat:Ei,_flat:vf,polylineCenter:yf},lc={project:function(i){return new X(i.lng,i.lat)},unproject:function(i){return new Nt(i.y,i.x)},bounds:new ht([-180,-90],[180,90])},cc={R:6378137,R_MINOR:6356752314245179e-9,bounds:new ht([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var s=Math.PI/180,l=this.R,h=i.lat*s,g=this.R_MINOR/l,M=Math.sqrt(1-g*g),B=M*Math.sin(h),q=Math.tan(Math.PI/4-h/2)/Math.pow((1-B)/(1+B),M/2);return h=-l*Math.log(Math.max(q,1e-10)),new X(i.lng*s*l,h)},unproject:function(i){for(var s=180/Math.PI,l=this.R,h=this.R_MINOR/l,g=Math.sqrt(1-h*h),M=Math.exp(-i.y/l),B=Math.PI/2-2*Math.atan(M),q=0,tt=.1,pt;q<15&&Math.abs(tt)>1e-7;q++)pt=g*Math.sin(B),pt=Math.pow((1-pt)/(1+pt),g/2),tt=Math.PI/2-2*Math.atan(M*pt)-B,B+=tt;return new Nt(B*s,i.x*s/l)}},Cm={__proto__:null,LonLat:lc,Mercator:cc,SphericalMercator:Lt},Pm=e({},nt,{code:"EPSG:3395",projection:cc,transformation:(function(){var i=.5/(Math.PI*cc.R);return At(i,.5,-i,.5)})()}),bf=e({},nt,{code:"EPSG:4326",projection:lc,transformation:At(1/180,1,-1/180,.5)}),Rm=e({},$t,{projection:lc,transformation:At(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,s){var l=s.lng-i.lng,h=s.lat-i.lat;return Math.sqrt(l*l+h*h)},infinite:!0});$t.Earth=nt,$t.EPSG3395=Pm,$t.EPSG3857=ne,$t.EPSG900913=Te,$t.EPSG4326=bf,$t.Simple=Rm;var Vi=st.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[c(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[c(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var s=i.target;if(s.hasLayer(this)){if(this._map=s,this._zoomAnimated=s._zoomAnimated,this.getEvents){var l=this.getEvents();s.on(l,this),this.once("remove",function(){s.off(l,this)},this)}this.onAdd(s),this.fire("add"),s.fire("layeradd",{layer:this})}}});me.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var s=c(i);return this._layers[s]?this:(this._layers[s]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var s=c(i);return this._layers[s]?(this._loaded&&i.onRemove(this),delete this._layers[s],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return c(i)in this._layers},eachLayer:function(i,s){for(var l in this._layers)i.call(s,this._layers[l]);return this},_addLayers:function(i){i=i?x(i)?i:[i]:[];for(var s=0,l=i.length;s<l;s++)this.addLayer(i[s])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[c(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var s=c(i);this._zoomBoundLayers[s]&&(delete this._zoomBoundLayers[s],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,s=-1/0,l=this._getZoomSpan();for(var h in this._zoomBoundLayers){var g=this._zoomBoundLayers[h].options;i=g.minZoom===void 0?i:Math.min(i,g.minZoom),s=g.maxZoom===void 0?s:Math.max(s,g.maxZoom)}this._layersMaxZoom=s===-1/0?void 0:s,this._layersMinZoom=i===1/0?void 0:i,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Rr=Vi.extend({initialize:function(i,s){v(this,s),this._layers={};var l,h;if(i)for(l=0,h=i.length;l<h;l++)this.addLayer(i[l])},addLayer:function(i){var s=this.getLayerId(i);return this._layers[s]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var s=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[s]&&this._map.removeLayer(this._layers[s]),delete this._layers[s],this},hasLayer:function(i){var s=typeof i=="number"?i:this.getLayerId(i);return s in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var s=Array.prototype.slice.call(arguments,1),l,h;for(l in this._layers)h=this._layers[l],h[i]&&h[i].apply(h,s);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,s){for(var l in this._layers)i.call(s,this._layers[l]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return c(i)}}),Lm=function(i,s){return new Rr(i,s)},hn=Rr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),Rr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),Rr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new Tt;for(var s in this._layers){var l=this._layers[s];i.extend(l.getBounds?l.getBounds():l.getLatLng())}return i}}),Im=function(i,s){return new hn(i,s)},Lr=W.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){v(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,s){var l=this._getIconUrl(i);if(!l){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var h=this._createImg(l,s&&s.tagName==="IMG"?s:null);return this._setIconStyles(h,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),h},_setIconStyles:function(i,s){var l=this.options,h=l[s+"Size"];typeof h=="number"&&(h=[h,h]);var g=H(h),M=H(s==="shadow"&&l.shadowAnchor||l.iconAnchor||g&&g.divideBy(2,!0));i.className="leaflet-marker-"+s+" "+(l.className||""),M&&(i.style.marginLeft=-M.x+"px",i.style.marginTop=-M.y+"px"),g&&(i.style.width=g.x+"px",i.style.height=g.y+"px")},_createImg:function(i,s){return s=s||document.createElement("img"),s.src=i,s},_getIconUrl:function(i){return Xt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function Dm(i){return new Lr(i)}var Rs=Lr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof Rs.imagePath!="string"&&(Rs.imagePath=this._detectIconPath()),(this.options.imagePath||Rs.imagePath)+Lr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var s=function(l,h,g){var M=h.exec(l);return M&&M[g]};return i=s(i,/^url\((['"])?(.+)\1\)$/,2),i&&s(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=Ot("div","leaflet-default-icon-path",document.body),s=Zt(i,"background-image")||Zt(i,"backgroundImage");if(document.body.removeChild(i),s=this._stripUrl(s),s)return s;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),Mf=ji.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new Rn(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),zt(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Kt(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var s=this._marker,l=s._map,h=this._marker.options.autoPanSpeed,g=this._marker.options.autoPanPadding,M=ze(s._icon),B=l.getPixelBounds(),q=l.getPixelOrigin(),tt=bt(B.min._subtract(q).add(g),B.max._subtract(q).subtract(g));if(!tt.contains(M)){var pt=H((Math.max(tt.max.x,M.x)-tt.max.x)/(B.max.x-tt.max.x)-(Math.min(tt.min.x,M.x)-tt.min.x)/(B.min.x-tt.min.x),(Math.max(tt.max.y,M.y)-tt.max.y)/(B.max.y-tt.max.y)-(Math.min(tt.min.y,M.y)-tt.min.y)/(B.min.y-tt.min.y)).multiplyBy(h);l.panBy(pt,{animate:!1}),this._draggable._newPos._add(pt),this._draggable._startPos._add(pt),xe(s._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=w(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(T(this._panRequest),this._panRequest=w(this._adjustPan.bind(this,i)))},_onDrag:function(i){var s=this._marker,l=s._shadow,h=ze(s._icon),g=s._map.layerPointToLatLng(h);l&&xe(l,h),s._latlng=g,i.latlng=g,i.oldLatLng=this._oldLatLng,s.fire("move",i).fire("drag",i)},_onDragEnd:function(i){T(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),Po=Vi.extend({options:{icon:new Rs,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,s){v(this,s),this._latlng=Ct(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var s=this._latlng;return this._latlng=Ct(i),this.update(),this.fire("move",{oldLatLng:s,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,s="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=i.icon.createIcon(this._icon),h=!1;l!==this._icon&&(this._icon&&this._removeIcon(),h=!0,i.title&&(l.title=i.title),l.tagName==="IMG"&&(l.alt=i.alt||"")),zt(l,s),i.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ae(l,"focus",this._panOnFocus,this);var g=i.icon.createShadow(this._shadow),M=!1;g!==this._shadow&&(this._removeShadow(),M=!0),g&&(zt(g,s),g.alt=""),this._shadow=g,i.opacity<1&&this._updateOpacity(),h&&this.getPane().appendChild(this._icon),this._initInteraction(),g&&M&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&De(this._icon,"focus",this._panOnFocus,this),Qt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&Qt(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&xe(this._icon,i),this._shadow&&xe(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(s)},_initInteraction:function(){if(this.options.interactive&&(zt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Mf)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Mf(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&Ie(this._icon,i),this._shadow&&Ie(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var s=this.options.icon.options,l=s.iconSize?H(s.iconSize):H(0,0),h=s.iconAnchor?H(s.iconAnchor):H(0,0);i.panInside(this._latlng,{paddingTopLeft:h,paddingBottomRight:l.subtract(h)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Um(i,s){return new Po(i,s)}var Ln=Vi.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return v(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Ro=Ln.extend({options:{fill:!0,radius:10},initialize:function(i,s){v(this,s),this._latlng=Ct(i),this._radius=this.options.radius},setLatLng:function(i){var s=this._latlng;return this._latlng=Ct(i),this.redraw(),this.fire("move",{oldLatLng:s,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var s=i&&i.radius||this._radius;return Ln.prototype.setStyle.call(this,i),this.setRadius(s),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,s=this._radiusY||i,l=this._clickTolerance(),h=[i+l,s+l];this._pxBounds=new ht(this._point.subtract(h),this._point.add(h))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Om(i,s){return new Ro(i,s)}var uc=Ro.extend({initialize:function(i,s,l){if(typeof s=="number"&&(s=e({},l,{radius:s})),v(this,s),this._latlng=Ct(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new Tt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:Ln.prototype.setStyle,_project:function(){var i=this._latlng.lng,s=this._latlng.lat,l=this._map,h=l.options.crs;if(h.distance===nt.distance){var g=Math.PI/180,M=this._mRadius/nt.R/g,B=l.project([s+M,i]),q=l.project([s-M,i]),tt=B.add(q).divideBy(2),pt=l.unproject(tt).lat,Ut=Math.acos((Math.cos(M*g)-Math.sin(s*g)*Math.sin(pt*g))/(Math.cos(s*g)*Math.cos(pt*g)))/g;(isNaN(Ut)||Ut===0)&&(Ut=M/Math.cos(Math.PI/180*s)),this._point=tt.subtract(l.getPixelOrigin()),this._radius=isNaN(Ut)?0:tt.x-l.project([pt,i-Ut]).x,this._radiusY=tt.y-B.y}else{var ie=h.unproject(h.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(ie).x}this._updateBounds()}});function Nm(i,s,l){return new uc(i,s,l)}var fn=Ln.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,s){v(this,s),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var s=1/0,l=null,h=Ps,g,M,B=0,q=this._parts.length;B<q;B++)for(var tt=this._parts[B],pt=1,Ut=tt.length;pt<Ut;pt++){g=tt[pt-1],M=tt[pt];var ie=h(i,g,M,!0);ie<s&&(s=ie,l=h(i,g,M))}return l&&(l.distance=Math.sqrt(s)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return yf(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,s){return s=s||this._defaultShape(),i=Ct(i),s.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new Tt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return Ei(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var s=[],l=Ei(i),h=0,g=i.length;h<g;h++)l?(s[h]=Ct(i[h]),this._bounds.extend(s[h])):s[h]=this._convertLatLngs(i[h]);return s},_project:function(){var i=new ht;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),s=new X(i,i);this._rawPxBounds&&(this._pxBounds=new ht([this._rawPxBounds.min.subtract(s),this._rawPxBounds.max.add(s)]))},_projectLatlngs:function(i,s,l){var h=i[0]instanceof Nt,g=i.length,M,B;if(h){for(B=[],M=0;M<g;M++)B[M]=this._map.latLngToLayerPoint(i[M]),l.extend(B[M]);s.push(B)}else for(M=0;M<g;M++)this._projectLatlngs(i[M],s,l)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var s=this._parts,l,h,g,M,B,q,tt;for(l=0,g=0,M=this._rings.length;l<M;l++)for(tt=this._rings[l],h=0,B=tt.length;h<B-1;h++)q=_f(tt[h],tt[h+1],i,h,!0),q&&(s[g]=s[g]||[],s[g].push(q[0]),(q[1]!==tt[h+1]||h===B-2)&&(s[g].push(q[1]),g++))}},_simplifyPoints:function(){for(var i=this._parts,s=this.options.smoothFactor,l=0,h=i.length;l<h;l++)i[l]=mf(i[l],s)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,s){var l,h,g,M,B,q,tt=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(l=0,M=this._parts.length;l<M;l++)for(q=this._parts[l],h=0,B=q.length,g=B-1;h<B;g=h++)if(!(!s&&h===0)&&gf(i,q[g],q[h])<=tt)return!0;return!1}});function Fm(i,s){return new fn(i,s)}fn._flat=vf;var Ir=fn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return pf(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var s=fn.prototype._convertLatLngs.call(this,i),l=s.length;return l>=2&&s[0]instanceof Nt&&s[0].equals(s[l-1])&&s.pop(),s},_setLatLngs:function(i){fn.prototype._setLatLngs.call(this,i),Ei(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Ei(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,s=this.options.weight,l=new X(s,s);if(i=new ht(i.min.subtract(l),i.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var h=0,g=this._rings.length,M;h<g;h++)M=df(this._rings[h],i,!0),M.length&&this._parts.push(M)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var s=!1,l,h,g,M,B,q,tt,pt;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(M=0,tt=this._parts.length;M<tt;M++)for(l=this._parts[M],B=0,pt=l.length,q=pt-1;B<pt;q=B++)h=l[B],g=l[q],h.y>i.y!=g.y>i.y&&i.x<(g.x-h.x)*(i.y-h.y)/(g.y-h.y)+h.x&&(s=!s);return s||fn.prototype._containsPoint.call(this,i,!0)}});function Bm(i,s){return new Ir(i,s)}var dn=hn.extend({initialize:function(i,s){v(this,s),this._layers={},i&&this.addData(i)},addData:function(i){var s=x(i)?i:i.features,l,h,g;if(s){for(l=0,h=s.length;l<h;l++)g=s[l],(g.geometries||g.geometry||g.features||g.coordinates)&&this.addData(g);return this}var M=this.options;if(M.filter&&!M.filter(i))return this;var B=Lo(i,M);return B?(B.feature=Uo(i),B.defaultOptions=B.options,this.resetStyle(B),M.onEachFeature&&M.onEachFeature(i,B),this.addLayer(B)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=e({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(s){this._setLayerStyle(s,i)},this)},_setLayerStyle:function(i,s){i.setStyle&&(typeof s=="function"&&(s=s(i.feature)),i.setStyle(s))}});function Lo(i,s){var l=i.type==="Feature"?i.geometry:i,h=l?l.coordinates:null,g=[],M=s&&s.pointToLayer,B=s&&s.coordsToLatLng||hc,q,tt,pt,Ut;if(!h&&!l)return null;switch(l.type){case"Point":return q=B(h),Sf(M,i,q,s);case"MultiPoint":for(pt=0,Ut=h.length;pt<Ut;pt++)q=B(h[pt]),g.push(Sf(M,i,q,s));return new hn(g);case"LineString":case"MultiLineString":return tt=Io(h,l.type==="LineString"?0:1,B),new fn(tt,s);case"Polygon":case"MultiPolygon":return tt=Io(h,l.type==="Polygon"?1:2,B),new Ir(tt,s);case"GeometryCollection":for(pt=0,Ut=l.geometries.length;pt<Ut;pt++){var ie=Lo({geometry:l.geometries[pt],type:"Feature",properties:i.properties},s);ie&&g.push(ie)}return new hn(g);case"FeatureCollection":for(pt=0,Ut=l.features.length;pt<Ut;pt++){var ue=Lo(l.features[pt],s);ue&&g.push(ue)}return new hn(g);default:throw new Error("Invalid GeoJSON object.")}}function Sf(i,s,l,h){return i?i(s,l):new Po(l,h&&h.markersInheritOptions&&h)}function hc(i){return new Nt(i[1],i[0],i[2])}function Io(i,s,l){for(var h=[],g=0,M=i.length,B;g<M;g++)B=s?Io(i[g],s-1,l):(l||hc)(i[g]),h.push(B);return h}function fc(i,s){return i=Ct(i),i.alt!==void 0?[p(i.lng,s),p(i.lat,s),p(i.alt,s)]:[p(i.lng,s),p(i.lat,s)]}function Do(i,s,l,h){for(var g=[],M=0,B=i.length;M<B;M++)g.push(s?Do(i[M],Ei(i[M])?0:s-1,l,h):fc(i[M],h));return!s&&l&&g.length>0&&g.push(g[0].slice()),g}function Dr(i,s){return i.feature?e({},i.feature,{geometry:s}):Uo(s)}function Uo(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var dc={toGeoJSON:function(i){return Dr(this,{type:"Point",coordinates:fc(this.getLatLng(),i)})}};Po.include(dc),uc.include(dc),Ro.include(dc),fn.include({toGeoJSON:function(i){var s=!Ei(this._latlngs),l=Do(this._latlngs,s?1:0,!1,i);return Dr(this,{type:(s?"Multi":"")+"LineString",coordinates:l})}}),Ir.include({toGeoJSON:function(i){var s=!Ei(this._latlngs),l=s&&!Ei(this._latlngs[0]),h=Do(this._latlngs,l?2:s?1:0,!0,i);return s||(h=[h]),Dr(this,{type:(l?"Multi":"")+"Polygon",coordinates:h})}}),Rr.include({toMultiPoint:function(i){var s=[];return this.eachLayer(function(l){s.push(l.toGeoJSON(i).geometry.coordinates)}),Dr(this,{type:"MultiPoint",coordinates:s})},toGeoJSON:function(i){var s=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(s==="MultiPoint")return this.toMultiPoint(i);var l=s==="GeometryCollection",h=[];return this.eachLayer(function(g){if(g.toGeoJSON){var M=g.toGeoJSON(i);if(l)h.push(M.geometry);else{var B=Uo(M);B.type==="FeatureCollection"?h.push.apply(h,B.features):h.push(B)}}}),l?Dr(this,{geometries:h,type:"GeometryCollection"}):{type:"FeatureCollection",features:h}}});function wf(i,s){return new dn(i,s)}var km=wf,Oo=Vi.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,s,l){this._url=i,this._bounds=Ht(s),v(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(zt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){Qt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&be(this._image),this},bringToBack:function(){return this._map&&pe(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=Ht(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",s=this._image=i?this._url:Ot("img");if(zt(s,"leaflet-image-layer"),this._zoomAnimated&&zt(s,"leaflet-zoom-animated"),this.options.className&&zt(s,this.options.className),s.onselectstart=f,s.onmousemove=f,s.onload=o(this.fire,this,"load"),s.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(s.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=s.src;return}s.src=this._url,s.alt=this.options.alt},_animateZoom:function(i){var s=this._map.getZoomScale(i.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;We(this._image,l,s)},_reset:function(){var i=this._image,s=new ht(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=s.getSize();xe(i,s.min),i.style.width=l.x+"px",i.style.height=l.y+"px"},_updateOpacity:function(){Ie(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),zm=function(i,s,l){return new Oo(i,s,l)},Tf=Oo.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",s=this._image=i?this._url:Ot("video");if(zt(s,"leaflet-image-layer"),this._zoomAnimated&&zt(s,"leaflet-zoom-animated"),this.options.className&&zt(s,this.options.className),s.onselectstart=f,s.onmousemove=f,s.onloadeddata=o(this.fire,this,"load"),i){for(var l=s.getElementsByTagName("source"),h=[],g=0;g<l.length;g++)h.push(l[g].src);this._url=l.length>0?h:[s.src];return}x(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(s.style,"objectFit")&&(s.style.objectFit="fill"),s.autoplay=!!this.options.autoplay,s.loop=!!this.options.loop,s.muted=!!this.options.muted,s.playsInline=!!this.options.playsInline;for(var M=0;M<this._url.length;M++){var B=Ot("source");B.src=this._url[M],s.appendChild(B)}}});function Hm(i,s,l){return new Tf(i,s,l)}var Af=Oo.extend({_initImage:function(){var i=this._image=this._url;zt(i,"leaflet-image-layer"),this._zoomAnimated&&zt(i,"leaflet-zoom-animated"),this.options.className&&zt(i,this.options.className),i.onselectstart=f,i.onmousemove=f}});function Vm(i,s,l){return new Af(i,s,l)}var Qi=Vi.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,s){i&&(i instanceof Nt||x(i))?(this._latlng=Ct(i),v(this,s)):(v(this,i),this._source=s),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&Ie(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&Ie(this._container,1),this.bringToFront(),this.options.interactive&&(zt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(Ie(this._container,0),this._removeTimeout=setTimeout(o(Qt,void 0,this._container),200)):Qt(this._container),this.options.interactive&&(Kt(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=Ct(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&be(this._container),this},bringToBack:function(){return this._map&&pe(this._container),this},_prepareOpen:function(i){var s=this._source;if(!s._map)return!1;if(s instanceof hn){s=null;var l=this._source._layers;for(var h in l)if(l[h]._map){s=l[h];break}if(!s)return!1;this._source=s}if(!i)if(s.getCenter)i=s.getCenter();else if(s.getLatLng)i=s.getLatLng();else if(s.getBounds)i=s.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,s=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof s=="string")i.innerHTML=s;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(s)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),s=H(this.options.offset),l=this._getAnchor();this._zoomAnimated?xe(this._container,i.add(l)):s=s.add(i).add(l);var h=this._containerBottom=-s.y,g=this._containerLeft=-Math.round(this._containerWidth/2)+s.x;this._container.style.bottom=h+"px",this._container.style.left=g+"px"}},_getAnchor:function(){return[0,0]}});me.include({_initOverlay:function(i,s,l,h){var g=s;return g instanceof i||(g=new i(h).setContent(s)),l&&g.setLatLng(l),g}}),Vi.include({_initOverlay:function(i,s,l,h){var g=l;return g instanceof i?(v(g,h),g._source=this):(g=s&&!h?s:new i(h,this),g.setContent(l)),g}});var No=Qi.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,Qi.prototype.openOn.call(this,i)},onAdd:function(i){Qi.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ln||this._source.on("preclick",rr))},onRemove:function(i){Qi.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ln||this._source.off("preclick",rr))},getEvents:function(){var i=Qi.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",s=this._container=Ot("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Ot("div",i+"-content-wrapper",s);if(this._contentNode=Ot("div",i+"-content",l),Es(s),ic(this._contentNode),ae(s,"contextmenu",rr),this._tipContainer=Ot("div",i+"-tip-container",s),this._tip=Ot("div",i+"-tip",this._tipContainer),this.options.closeButton){var h=this._closeButton=Ot("a",i+"-close-button",s);h.setAttribute("role","button"),h.setAttribute("aria-label","Close popup"),h.href="#close",h.innerHTML='<span aria-hidden="true">&#215;</span>',ae(h,"click",function(g){ni(g),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,s=i.style;s.width="",s.whiteSpace="nowrap";var l=i.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),s.width=l+1+"px",s.whiteSpace="",s.height="";var h=i.offsetHeight,g=this.options.maxHeight,M="leaflet-popup-scrolled";g&&h>g?(s.height=g+"px",zt(i,M)):Kt(i,M),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),l=this._getAnchor();xe(this._container,s.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,s=parseInt(Zt(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+s,h=this._containerWidth,g=new X(this._containerLeft,-l-this._containerBottom);g._add(ze(this._container));var M=i.layerPointToContainerPoint(g),B=H(this.options.autoPanPadding),q=H(this.options.autoPanPaddingTopLeft||B),tt=H(this.options.autoPanPaddingBottomRight||B),pt=i.getSize(),Ut=0,ie=0;M.x+h+tt.x>pt.x&&(Ut=M.x+h-pt.x+tt.x),M.x-Ut-q.x<0&&(Ut=M.x-q.x),M.y+l+tt.y>pt.y&&(ie=M.y+l-pt.y+tt.y),M.y-ie-q.y<0&&(ie=M.y-q.y),(Ut||ie)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Ut,ie]))}},_getAnchor:function(){return H(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Gm=function(i,s){return new No(i,s)};me.mergeOptions({closePopupOnClick:!0}),me.include({openPopup:function(i,s,l){return this._initOverlay(No,i,s,l).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Vi.include({bindPopup:function(i,s){return this._popup=this._initOverlay(No,this._popup,i,s),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof hn||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){sr(i);var s=i.layer||i.target;if(this._popup._source===s&&!(s instanceof Ln)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=s,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var Fo=Qi.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){Qi.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){Qi.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=Qi.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",s=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Ot("div",s),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var s,l,h=this._map,g=this._container,M=h.latLngToContainerPoint(h.getCenter()),B=h.layerPointToContainerPoint(i),q=this.options.direction,tt=g.offsetWidth,pt=g.offsetHeight,Ut=H(this.options.offset),ie=this._getAnchor();q==="top"?(s=tt/2,l=pt):q==="bottom"?(s=tt/2,l=0):q==="center"?(s=tt/2,l=pt/2):q==="right"?(s=0,l=pt/2):q==="left"?(s=tt,l=pt/2):B.x<M.x?(q="right",s=0,l=pt/2):(q="left",s=tt+(Ut.x+ie.x)*2,l=pt/2),i=i.subtract(H(s,l,!0)).add(Ut).add(ie),Kt(g,"leaflet-tooltip-right"),Kt(g,"leaflet-tooltip-left"),Kt(g,"leaflet-tooltip-top"),Kt(g,"leaflet-tooltip-bottom"),zt(g,"leaflet-tooltip-"+q),xe(g,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&Ie(this._container,i)},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(s)},_getAnchor:function(){return H(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Wm=function(i,s){return new Fo(i,s)};me.include({openTooltip:function(i,s,l){return this._initOverlay(Fo,i,s,l).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Vi.include({bindTooltip:function(i,s){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Fo,this._tooltip,i,s),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var s=i?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[s](l),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof hn||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var s=typeof i.getElement=="function"&&i.getElement();s&&(ae(s,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),ae(s,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var s=typeof i.getElement=="function"&&i.getElement();s&&s.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var s=this;this._map.once("moveend",function(){s._openOnceFlag=!1,s._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var s=i.latlng,l,h;this._tooltip.options.sticky&&i.originalEvent&&(l=this._map.mouseEventToContainerPoint(i.originalEvent),h=this._map.containerPointToLayerPoint(l),s=this._map.layerPointToLatLng(h)),this._tooltip.setLatLng(s)}});var Ef=Lr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var s=i&&i.tagName==="DIV"?i:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Pe(s),s.appendChild(l.html)):s.innerHTML=l.html!==!1?l.html:"",l.bgPos){var h=H(l.bgPos);s.style.backgroundPosition=-h.x+"px "+-h.y+"px"}return this._setIconStyles(s,"icon"),s},createShadow:function(){return null}});function Xm(i){return new Ef(i)}Lr.Default=Rs;var Ls=Vi.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Xt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){v(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),Qt(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(be(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(pe(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=u(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof X?i:new X(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var s=this.getPane().children,l=-i(-1/0,1/0),h=0,g=s.length,M;h<g;h++)M=s[h].style.zIndex,s[h]!==this._container&&M&&(l=i(l,+M));isFinite(l)&&(this.options.zIndex=l+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Xt.ielt9){Ie(this._container,this.options.opacity);var i=+new Date,s=!1,l=!1;for(var h in this._tiles){var g=this._tiles[h];if(!(!g.current||!g.loaded)){var M=Math.min(1,(i-g.loaded)/200);Ie(g.el,M),M<1?s=!0:(g.active?l=!0:this._onOpaqueTile(g),g.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),s&&(T(this._fadeFrame),this._fadeFrame=w(this._updateOpacity,this))}},_onOpaqueTile:f,_initContainer:function(){this._container||(this._container=Ot("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,s=this.options.maxZoom;if(i!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===i?(this._levels[l].el.style.zIndex=s-Math.abs(i-l),this._onUpdateLevel(l)):(Qt(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var h=this._levels[i],g=this._map;return h||(h=this._levels[i]={},h.el=Ot("div","leaflet-tile-container leaflet-zoom-animated",this._container),h.el.style.zIndex=s,h.origin=g.project(g.unproject(g.getPixelOrigin()),i).round(),h.zoom=i,this._setZoomTransform(h,g.getCenter(),g.getZoom()),f(h.el.offsetWidth),this._onCreateLevel(h)),this._level=h,h}},_onUpdateLevel:f,_onRemoveLevel:f,_onCreateLevel:f,_pruneTiles:function(){if(this._map){var i,s,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)s=this._tiles[i],s.retain=s.current;for(i in this._tiles)if(s=this._tiles[i],s.current&&!s.active){var h=s.coords;this._retainParent(h.x,h.y,h.z,h.z-5)||this._retainChildren(h.x,h.y,h.z,h.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var s in this._tiles)this._tiles[s].coords.z===i&&this._removeTile(s)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)Qt(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,s,l,h){var g=Math.floor(i/2),M=Math.floor(s/2),B=l-1,q=new X(+g,+M);q.z=+B;var tt=this._tileCoordsToKey(q),pt=this._tiles[tt];return pt&&pt.active?(pt.retain=!0,!0):(pt&&pt.loaded&&(pt.retain=!0),B>h?this._retainParent(g,M,B,h):!1)},_retainChildren:function(i,s,l,h){for(var g=2*i;g<2*i+2;g++)for(var M=2*s;M<2*s+2;M++){var B=new X(g,M);B.z=l+1;var q=this._tileCoordsToKey(B),tt=this._tiles[q];if(tt&&tt.active){tt.retain=!0;continue}else tt&&tt.loaded&&(tt.retain=!0);l+1<h&&this._retainChildren(g,M,l+1,h)}},_resetView:function(i){var s=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),s,s)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var s=this.options;return s.minNativeZoom!==void 0&&i<s.minNativeZoom?s.minNativeZoom:s.maxNativeZoom!==void 0&&s.maxNativeZoom<i?s.maxNativeZoom:i},_setView:function(i,s,l,h){var g=Math.round(s);this.options.maxZoom!==void 0&&g>this.options.maxZoom||this.options.minZoom!==void 0&&g<this.options.minZoom?g=void 0:g=this._clampZoom(g);var M=this.options.updateWhenZooming&&g!==this._tileZoom;(!h||M)&&(this._tileZoom=g,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),g!==void 0&&this._update(i),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(i,s)},_setZoomTransforms:function(i,s){for(var l in this._levels)this._setZoomTransform(this._levels[l],i,s)},_setZoomTransform:function(i,s,l){var h=this._map.getZoomScale(l,i.zoom),g=i.origin.multiplyBy(h).subtract(this._map._getNewPixelOrigin(s,l)).round();Xt.any3d?We(i.el,g,h):xe(i.el,g)},_resetGrid:function(){var i=this._map,s=i.options.crs,l=this._tileSize=this.getTileSize(),h=this._tileZoom,g=this._map.getPixelWorldBounds(this._tileZoom);g&&(this._globalTileRange=this._pxBoundsToTileRange(g)),this._wrapX=s.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,s.wrapLng[0]],h).x/l.x),Math.ceil(i.project([0,s.wrapLng[1]],h).x/l.y)],this._wrapY=s.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([s.wrapLat[0],0],h).y/l.x),Math.ceil(i.project([s.wrapLat[1],0],h).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var s=this._map,l=s._animatingZoom?Math.max(s._animateToZoom,s.getZoom()):s.getZoom(),h=s.getZoomScale(l,this._tileZoom),g=s.project(i,this._tileZoom).floor(),M=s.getSize().divideBy(h*2);return new ht(g.subtract(M),g.add(M))},_update:function(i){var s=this._map;if(s){var l=this._clampZoom(s.getZoom());if(i===void 0&&(i=s.getCenter()),this._tileZoom!==void 0){var h=this._getTiledPixelBounds(i),g=this._pxBoundsToTileRange(h),M=g.getCenter(),B=[],q=this.options.keepBuffer,tt=new ht(g.getBottomLeft().subtract([q,-q]),g.getTopRight().add([q,-q]));if(!(isFinite(g.min.x)&&isFinite(g.min.y)&&isFinite(g.max.x)&&isFinite(g.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var pt in this._tiles){var Ut=this._tiles[pt].coords;(Ut.z!==this._tileZoom||!tt.contains(new X(Ut.x,Ut.y)))&&(this._tiles[pt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(i,l);return}for(var ie=g.min.y;ie<=g.max.y;ie++)for(var ue=g.min.x;ue<=g.max.x;ue++){var hi=new X(ue,ie);if(hi.z=this._tileZoom,!!this._isValidTile(hi)){var je=this._tiles[this._tileCoordsToKey(hi)];je?je.current=!0:B.push(hi)}}if(B.sort(function(gi,Or){return gi.distanceTo(M)-Or.distanceTo(M)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Ci=document.createDocumentFragment();for(ue=0;ue<B.length;ue++)this._addTile(B[ue],Ci);this._level.el.appendChild(Ci)}}}},_isValidTile:function(i){var s=this._map.options.crs;if(!s.infinite){var l=this._globalTileRange;if(!s.wrapLng&&(i.x<l.min.x||i.x>l.max.x)||!s.wrapLat&&(i.y<l.min.y||i.y>l.max.y))return!1}if(!this.options.bounds)return!0;var h=this._tileCoordsToBounds(i);return Ht(this.options.bounds).overlaps(h)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var s=this._map,l=this.getTileSize(),h=i.scaleBy(l),g=h.add(l),M=s.unproject(h,i.z),B=s.unproject(g,i.z);return[M,B]},_tileCoordsToBounds:function(i){var s=this._tileCoordsToNwSe(i),l=new Tt(s[0],s[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var s=i.split(":"),l=new X(+s[0],+s[1]);return l.z=+s[2],l},_removeTile:function(i){var s=this._tiles[i];s&&(Qt(s.el),delete this._tiles[i],this.fire("tileunload",{tile:s.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){zt(i,"leaflet-tile");var s=this.getTileSize();i.style.width=s.x+"px",i.style.height=s.y+"px",i.onselectstart=f,i.onmousemove=f,Xt.ielt9&&this.options.opacity<1&&Ie(i,this.options.opacity)},_addTile:function(i,s){var l=this._getTilePos(i),h=this._tileCoordsToKey(i),g=this.createTile(this._wrapCoords(i),o(this._tileReady,this,i));this._initTile(g),this.createTile.length<2&&w(o(this._tileReady,this,i,null,g)),xe(g,l),this._tiles[h]={el:g,coords:i,current:!0},s.appendChild(g),this.fire("tileloadstart",{tile:g,coords:i})},_tileReady:function(i,s,l){s&&this.fire("tileerror",{error:s,tile:l,coords:i});var h=this._tileCoordsToKey(i);l=this._tiles[h],l&&(l.loaded=+new Date,this._map._fadeAnimated?(Ie(l.el,0),T(this._fadeFrame),this._fadeFrame=w(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),s||(zt(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Xt.ielt9||!this._map._fadeAnimated?w(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var s=new X(this._wrapX?d(i.x,this._wrapX):i.x,this._wrapY?d(i.y,this._wrapY):i.y);return s.z=i.z,s},_pxBoundsToTileRange:function(i){var s=this.getTileSize();return new ht(i.min.unscaleBy(s).floor(),i.max.unscaleBy(s).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function Zm(i){return new Ls(i)}var Ur=Ls.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,s){this._url=i,s=v(this,s),s.detectRetina&&Xt.retina&&s.maxZoom>0?(s.tileSize=Math.floor(s.tileSize/2),s.zoomReverse?(s.zoomOffset--,s.minZoom=Math.min(s.maxZoom,s.minZoom+1)):(s.zoomOffset++,s.maxZoom=Math.max(s.minZoom,s.maxZoom-1)),s.minZoom=Math.max(0,s.minZoom)):s.zoomReverse?s.minZoom=Math.min(s.maxZoom,s.minZoom):s.maxZoom=Math.max(s.minZoom,s.maxZoom),typeof s.subdomains=="string"&&(s.subdomains=s.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,s){return this._url===i&&s===void 0&&(s=!0),this._url=i,s||this.redraw(),this},createTile:function(i,s){var l=document.createElement("img");return ae(l,"load",o(this._tileOnLoad,this,s,l)),ae(l,"error",o(this._tileOnError,this,s,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(i),l},getTileUrl:function(i){var s={r:Xt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-i.y;this.options.tms&&(s.y=l),s["-y"]=l}return y(this._url,e(s,this.options))},_tileOnLoad:function(i,s){Xt.ielt9?setTimeout(o(i,this,null,s),0):i(null,s)},_tileOnError:function(i,s,l){var h=this.options.errorTileUrl;h&&s.getAttribute("src")!==h&&(s.src=h),i(l,s)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,s=this.options.maxZoom,l=this.options.zoomReverse,h=this.options.zoomOffset;return l&&(i=s-i),i+h},_getSubdomain:function(i){var s=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[s]},_abortLoading:function(){var i,s;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(s=this._tiles[i].el,s.onload=f,s.onerror=f,!s.complete)){s.src=R;var l=this._tiles[i].coords;Qt(s),delete this._tiles[i],this.fire("tileabort",{tile:s,coords:l})}},_removeTile:function(i){var s=this._tiles[i];if(s)return s.el.setAttribute("src",R),Ls.prototype._removeTile.call(this,i)},_tileReady:function(i,s,l){if(!(!this._map||l&&l.getAttribute("src")===R))return Ls.prototype._tileReady.call(this,i,s,l)}});function Cf(i,s){return new Ur(i,s)}var Pf=Ur.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,s){this._url=i;var l=e({},this.defaultWmsParams);for(var h in s)h in this.options||(l[h]=s[h]);s=v(this,s);var g=s.detectRetina&&Xt.retina?2:1,M=this.getTileSize();l.width=M.x*g,l.height=M.y*g,this.wmsParams=l},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var s=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[s]=this._crs.code,Ur.prototype.onAdd.call(this,i)},getTileUrl:function(i){var s=this._tileCoordsToNwSe(i),l=this._crs,h=bt(l.project(s[0]),l.project(s[1])),g=h.min,M=h.max,B=(this._wmsVersion>=1.3&&this._crs===bf?[g.y,g.x,M.y,M.x]:[g.x,g.y,M.x,M.y]).join(","),q=Ur.prototype.getTileUrl.call(this,i);return q+b(this.wmsParams,q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(i,s){return e(this.wmsParams,i),s||this.redraw(),this}});function qm(i,s){return new Pf(i,s)}Ur.WMS=Pf,Cf.wms=qm;var pn=Vi.extend({options:{padding:.1},initialize:function(i){v(this,i),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),zt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,s){var l=this._map.getZoomScale(s,this._zoom),h=this._map.getSize().multiplyBy(.5+this.options.padding),g=this._map.project(this._center,s),M=h.multiplyBy(-l).add(g).subtract(this._map._getNewPixelOrigin(i,s));Xt.any3d?We(this._container,M,l):xe(this._container,M)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,s=this._map.getSize(),l=this._map.containerPointToLayerPoint(s.multiplyBy(-i)).round();this._bounds=new ht(l,l.add(s.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Rf=pn.extend({options:{tolerance:0},getEvents:function(){var i=pn.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){pn.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");ae(i,"mousemove",this._onMouseMove,this),ae(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ae(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){T(this._redrawRequest),delete this._ctx,Qt(this._container),De(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var s in this._layers)i=this._layers[s],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){pn.prototype._update.call(this);var i=this._bounds,s=this._container,l=i.getSize(),h=Xt.retina?2:1;xe(s,i.min),s.width=h*l.x,s.height=h*l.y,s.style.width=l.x+"px",s.style.height=l.y+"px",Xt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){pn.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[c(i)]=i;var s=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=s),this._drawLast=s,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var s=i._order,l=s.next,h=s.prev;l?l.prev=h:this._drawLast=h,h?h.next=l:this._drawFirst=l,delete i._order,delete this._layers[c(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var s=i.options.dashArray.split(/[, ]+/),l=[],h,g;for(g=0;g<s.length;g++){if(h=Number(s[g]),isNaN(h))return;l.push(h)}i.options._dashArray=l}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||w(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var s=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new ht,this._redrawBounds.extend(i._pxBounds.min.subtract([s,s])),this._redrawBounds.extend(i._pxBounds.max.add([s,s]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var s=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,s.x,s.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,s=this._redrawBounds;if(this._ctx.save(),s){var l=s.getSize();this._ctx.beginPath(),this._ctx.rect(s.min.x,s.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var h=this._drawFirst;h;h=h.next)i=h.layer,(!s||i._pxBounds&&i._pxBounds.intersects(s))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,s){if(this._drawing){var l,h,g,M,B=i._parts,q=B.length,tt=this._ctx;if(q){for(tt.beginPath(),l=0;l<q;l++){for(h=0,g=B[l].length;h<g;h++)M=B[l][h],tt[h?"lineTo":"moveTo"](M.x,M.y);s&&tt.closePath()}this._fillStroke(tt,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var s=i._point,l=this._ctx,h=Math.max(Math.round(i._radius),1),g=(Math.max(Math.round(i._radiusY),1)||h)/h;g!==1&&(l.save(),l.scale(1,g)),l.beginPath(),l.arc(s.x,s.y/g,h,0,Math.PI*2,!1),g!==1&&l.restore(),this._fillStroke(l,i)}},_fillStroke:function(i,s){var l=s.options;l.fill&&(i.globalAlpha=l.fillOpacity,i.fillStyle=l.fillColor||l.color,i.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(i.setLineDash&&i.setLineDash(s.options&&s.options._dashArray||[]),i.globalAlpha=l.opacity,i.lineWidth=l.weight,i.strokeStyle=l.color,i.lineCap=l.lineCap,i.lineJoin=l.lineJoin,i.stroke())},_onClick:function(i){for(var s=this._map.mouseEventToLayerPoint(i),l,h,g=this._drawFirst;g;g=g.next)l=g.layer,l.options.interactive&&l._containsPoint(s)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(l))&&(h=l);this._fireEvent(h?[h]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var s=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,s)}},_handleMouseOut:function(i){var s=this._hoveredLayer;s&&(Kt(this._container,"leaflet-interactive"),this._fireEvent([s],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,s){if(!this._mouseHoverThrottled){for(var l,h,g=this._drawFirst;g;g=g.next)l=g.layer,l.options.interactive&&l._containsPoint(s)&&(h=l);h!==this._hoveredLayer&&(this._handleMouseOut(i),h&&(zt(this._container,"leaflet-interactive"),this._fireEvent([h],i,"mouseover"),this._hoveredLayer=h)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,s,l){this._map._fireDOMEvent(s,l||s.type,i)},_bringToFront:function(i){var s=i._order;if(s){var l=s.next,h=s.prev;if(l)l.prev=h;else return;h?h.next=l:l&&(this._drawFirst=l),s.prev=this._drawLast,this._drawLast.next=s,s.next=null,this._drawLast=s,this._requestRedraw(i)}},_bringToBack:function(i){var s=i._order;if(s){var l=s.next,h=s.prev;if(h)h.next=l;else return;l?l.prev=h:h&&(this._drawLast=h),s.prev=null,s.next=this._drawFirst,this._drawFirst.prev=s,this._drawFirst=s,this._requestRedraw(i)}}});function Lf(i){return Xt.canvas?new Rf(i):null}var Is=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Ym={_initContainer:function(){this._container=Ot("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(pn.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var s=i._container=Is("shape");zt(s,"leaflet-vml-shape "+(this.options.className||"")),s.coordsize="1 1",i._path=Is("path"),s.appendChild(i._path),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){var s=i._container;this._container.appendChild(s),i.options.interactive&&i.addInteractiveTarget(s)},_removePath:function(i){var s=i._container;Qt(s),i.removeInteractiveTarget(s),delete this._layers[c(i)]},_updateStyle:function(i){var s=i._stroke,l=i._fill,h=i.options,g=i._container;g.stroked=!!h.stroke,g.filled=!!h.fill,h.stroke?(s||(s=i._stroke=Is("stroke")),g.appendChild(s),s.weight=h.weight+"px",s.color=h.color,s.opacity=h.opacity,h.dashArray?s.dashStyle=x(h.dashArray)?h.dashArray.join(" "):h.dashArray.replace(/( *, *)/g," "):s.dashStyle="",s.endcap=h.lineCap.replace("butt","flat"),s.joinstyle=h.lineJoin):s&&(g.removeChild(s),i._stroke=null),h.fill?(l||(l=i._fill=Is("fill")),g.appendChild(l),l.color=h.fillColor||h.color,l.opacity=h.fillOpacity):l&&(g.removeChild(l),i._fill=null)},_updateCircle:function(i){var s=i._point.round(),l=Math.round(i._radius),h=Math.round(i._radiusY||l);this._setPath(i,i._empty()?"M0 0":"AL "+s.x+","+s.y+" "+l+","+h+" 0,"+65535*360)},_setPath:function(i,s){i._path.v=s},_bringToFront:function(i){be(i._container)},_bringToBack:function(i){pe(i._container)}},Bo=Xt.vml?Is:O,Ds=pn.extend({_initContainer:function(){this._container=Bo("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Bo("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){Qt(this._container),De(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){pn.prototype._update.call(this);var i=this._bounds,s=i.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(s))&&(this._svgSize=s,l.setAttribute("width",s.x),l.setAttribute("height",s.y)),xe(l,i.min),l.setAttribute("viewBox",[i.min.x,i.min.y,s.x,s.y].join(" ")),this.fire("update")}},_initPath:function(i){var s=i._path=Bo("path");i.options.className&&zt(s,i.options.className),i.options.interactive&&zt(s,"leaflet-interactive"),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){Qt(i._path),i.removeInteractiveTarget(i._path),delete this._layers[c(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var s=i._path,l=i.options;s&&(l.stroke?(s.setAttribute("stroke",l.color),s.setAttribute("stroke-opacity",l.opacity),s.setAttribute("stroke-width",l.weight),s.setAttribute("stroke-linecap",l.lineCap),s.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?s.setAttribute("stroke-dasharray",l.dashArray):s.removeAttribute("stroke-dasharray"),l.dashOffset?s.setAttribute("stroke-dashoffset",l.dashOffset):s.removeAttribute("stroke-dashoffset")):s.setAttribute("stroke","none"),l.fill?(s.setAttribute("fill",l.fillColor||l.color),s.setAttribute("fill-opacity",l.fillOpacity),s.setAttribute("fill-rule",l.fillRule||"evenodd")):s.setAttribute("fill","none"))},_updatePoly:function(i,s){this._setPath(i,ge(i._parts,s))},_updateCircle:function(i){var s=i._point,l=Math.max(Math.round(i._radius),1),h=Math.max(Math.round(i._radiusY),1)||l,g="a"+l+","+h+" 0 1,0 ",M=i._empty()?"M0 0":"M"+(s.x-l)+","+s.y+g+l*2+",0 "+g+-l*2+",0 ";this._setPath(i,M)},_setPath:function(i,s){i._path.setAttribute("d",s)},_bringToFront:function(i){be(i._path)},_bringToBack:function(i){pe(i._path)}});Xt.vml&&Ds.include(Ym);function If(i){return Xt.svg||Xt.vml?new Ds(i):null}me.include({getRenderer:function(i){var s=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return s||(s=this._renderer=this._createRenderer()),this.hasLayer(s)||this.addLayer(s),s},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var s=this._paneRenderers[i];return s===void 0&&(s=this._createRenderer({pane:i}),this._paneRenderers[i]=s),s},_createRenderer:function(i){return this.options.preferCanvas&&Lf(i)||If(i)}});var Df=Ir.extend({initialize:function(i,s){Ir.prototype.initialize.call(this,this._boundsToLatLngs(i),s)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=Ht(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function Jm(i,s){return new Df(i,s)}Ds.create=Bo,Ds.pointsToPath=ge,dn.geometryToLayer=Lo,dn.coordsToLatLng=hc,dn.coordsToLatLngs=Io,dn.latLngToCoords=fc,dn.latLngsToCoords=Do,dn.getFeature=Dr,dn.asFeature=Uo,me.mergeOptions({boxZoom:!0});var Uf=ji.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){ae(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){De(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){Qt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Xe(),Yl(),this._startPoint=this._map.mouseEventToContainerPoint(i),ae(document,{contextmenu:sr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=Ot("div","leaflet-zoom-box",this._container),zt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var s=new ht(this._point,this._startPoint),l=s.getSize();xe(this._box,s.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(Qt(this._box),Kt(this._container,"leaflet-crosshair")),un(),Jl(),De(document,{contextmenu:sr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var s=new Tt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(s).fire("boxzoomend",{boxZoomBounds:s})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});me.addInitHook("addHandler","boxZoom",Uf),me.mergeOptions({doubleClickZoom:!0});var Of=ji.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var s=this._map,l=s.getZoom(),h=s.options.zoomDelta,g=i.originalEvent.shiftKey?l-h:l+h;s.options.doubleClickZoom==="center"?s.setZoom(g):s.setZoomAround(i.containerPoint,g)}});me.addInitHook("addHandler","doubleClickZoom",Of),me.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Nf=ji.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new Rn(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}zt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Kt(this._map._container,"leaflet-grab"),Kt(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var s=Ht(this._map.options.maxBounds);this._offsetLimit=bt(this._map.latLngToContainerPoint(s.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(s.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var s=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(s),this._prunePositions(s)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),s=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=s.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,s){return i-(i-s)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),s=this._offsetLimit;i.x<s.min.x&&(i.x=this._viscousLimit(i.x,s.min.x)),i.y<s.min.y&&(i.y=this._viscousLimit(i.y,s.min.y)),i.x>s.max.x&&(i.x=this._viscousLimit(i.x,s.max.x)),i.y>s.max.y&&(i.y=this._viscousLimit(i.y,s.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,s=Math.round(i/2),l=this._initialWorldOffset,h=this._draggable._newPos.x,g=(h-s+l)%i+s-l,M=(h+s+l)%i-s-l,B=Math.abs(g+l)<Math.abs(M+l)?g:M;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(i){var s=this._map,l=s.options,h=!l.inertia||i.noInertia||this._times.length<2;if(s.fire("dragend",i),h)s.fire("moveend");else{this._prunePositions(+new Date);var g=this._lastPos.subtract(this._positions[0]),M=(this._lastTime-this._times[0])/1e3,B=l.easeLinearity,q=g.multiplyBy(B/M),tt=q.distanceTo([0,0]),pt=Math.min(l.inertiaMaxSpeed,tt),Ut=q.multiplyBy(pt/tt),ie=pt/(l.inertiaDeceleration*B),ue=Ut.multiplyBy(-ie/2).round();!ue.x&&!ue.y?s.fire("moveend"):(ue=s._limitOffset(ue,s.options.maxBounds),w(function(){s.panBy(ue,{duration:ie,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});me.addInitHook("addHandler","dragging",Nf),me.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Ff=ji.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),ae(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),De(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,s=document.documentElement,l=i.scrollTop||s.scrollTop,h=i.scrollLeft||s.scrollLeft;this._map._container.focus(),window.scrollTo(h,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var s=this._panKeys={},l=this.keyCodes,h,g;for(h=0,g=l.left.length;h<g;h++)s[l.left[h]]=[-1*i,0];for(h=0,g=l.right.length;h<g;h++)s[l.right[h]]=[i,0];for(h=0,g=l.down.length;h<g;h++)s[l.down[h]]=[0,i];for(h=0,g=l.up.length;h<g;h++)s[l.up[h]]=[0,-1*i]},_setZoomDelta:function(i){var s=this._zoomKeys={},l=this.keyCodes,h,g;for(h=0,g=l.zoomIn.length;h<g;h++)s[l.zoomIn[h]]=i;for(h=0,g=l.zoomOut.length;h<g;h++)s[l.zoomOut[h]]=-i},_addHooks:function(){ae(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){De(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var s=i.keyCode,l=this._map,h;if(s in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(h=this._panKeys[s],i.shiftKey&&(h=H(h).multiplyBy(3)),l.options.maxBounds&&(h=l._limitOffset(H(h),l.options.maxBounds)),l.options.worldCopyJump){var g=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(h)));l.panTo(g)}else l.panBy(h)}else if(s in this._zoomKeys)l.setZoom(l.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[s]);else if(s===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;sr(i)}}});me.addInitHook("addHandler","keyboard",Ff),me.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Bf=ji.extend({addHooks:function(){ae(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){De(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var s=lf(i),l=this._map.options.wheelDebounceTime;this._delta+=s,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var h=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),h),sr(i)},_performZoom:function(){var i=this._map,s=i.getZoom(),l=this._map.options.zoomSnap||0;i._stop();var h=this._delta/(this._map.options.wheelPxPerZoomLevel*4),g=4*Math.log(2/(1+Math.exp(-Math.abs(h))))/Math.LN2,M=l?Math.ceil(g/l)*l:g,B=i._limitZoom(s+(this._delta>0?M:-M))-s;this._delta=0,this._startTime=null,B&&(i.options.scrollWheelZoom==="center"?i.setZoom(s+B):i.setZoomAround(this._lastMousePos,s+B))}});me.addInitHook("addHandler","scrollWheelZoom",Bf);var Km=600;me.mergeOptions({tapHold:Xt.touchNative&&Xt.safari&&Xt.mobile,tapTolerance:15});var kf=ji.extend({addHooks:function(){ae(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){De(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var s=i.touches[0];this._startPos=this._newPos=new X(s.clientX,s.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(ae(document,"touchend",ni),ae(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",s))},this),Km),ae(document,"touchend touchcancel contextmenu",this._cancel,this),ae(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){De(document,"touchend",ni),De(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),De(document,"touchend touchcancel contextmenu",this._cancel,this),De(document,"touchmove",this._onMove,this)},_onMove:function(i){var s=i.touches[0];this._newPos=new X(s.clientX,s.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,s){var l=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:s.screenX,screenY:s.screenY,clientX:s.clientX,clientY:s.clientY});l._simulated=!0,s.target.dispatchEvent(l)}});me.addInitHook("addHandler","tapHold",kf),me.mergeOptions({touchZoom:Xt.touch,bounceAtZoomLimits:!0});var zf=ji.extend({addHooks:function(){zt(this._map._container,"leaflet-touch-zoom"),ae(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Kt(this._map._container,"leaflet-touch-zoom"),De(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var s=this._map;if(!(!i.touches||i.touches.length!==2||s._animatingZoom||this._zooming)){var l=s.mouseEventToContainerPoint(i.touches[0]),h=s.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=s.getSize()._divideBy(2),this._startLatLng=s.containerPointToLatLng(this._centerPoint),s.options.touchZoom!=="center"&&(this._pinchStartLatLng=s.containerPointToLatLng(l.add(h)._divideBy(2))),this._startDist=l.distanceTo(h),this._startZoom=s.getZoom(),this._moved=!1,this._zooming=!0,s._stop(),ae(document,"touchmove",this._onTouchMove,this),ae(document,"touchend touchcancel",this._onTouchEnd,this),ni(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var s=this._map,l=s.mouseEventToContainerPoint(i.touches[0]),h=s.mouseEventToContainerPoint(i.touches[1]),g=l.distanceTo(h)/this._startDist;if(this._zoom=s.getScaleZoom(g,this._startZoom),!s.options.bounceAtZoomLimits&&(this._zoom<s.getMinZoom()&&g<1||this._zoom>s.getMaxZoom()&&g>1)&&(this._zoom=s._limitZoom(this._zoom)),s.options.touchZoom==="center"){if(this._center=this._startLatLng,g===1)return}else{var M=l._add(h)._divideBy(2)._subtract(this._centerPoint);if(g===1&&M.x===0&&M.y===0)return;this._center=s.unproject(s.project(this._pinchStartLatLng,this._zoom).subtract(M),this._zoom)}this._moved||(s._moveStart(!0,!1),this._moved=!0),T(this._animRequest);var B=o(s._move,s,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=w(B,this,!0),ni(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,T(this._animRequest),De(document,"touchmove",this._onTouchMove,this),De(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});me.addInitHook("addHandler","touchZoom",zf),me.BoxZoom=Uf,me.DoubleClickZoom=Of,me.Drag=Nf,me.Keyboard=Ff,me.ScrollWheelZoom=Bf,me.TapHold=kf,me.TouchZoom=zf,n.Bounds=ht,n.Browser=Xt,n.CRS=$t,n.Canvas=Rf,n.Circle=uc,n.CircleMarker=Ro,n.Class=W,n.Control=Hi,n.DivIcon=Ef,n.DivOverlay=Qi,n.DomEvent=pm,n.DomUtil=fm,n.Draggable=Rn,n.Evented=st,n.FeatureGroup=hn,n.GeoJSON=dn,n.GridLayer=Ls,n.Handler=ji,n.Icon=Lr,n.ImageOverlay=Oo,n.LatLng=Nt,n.LatLngBounds=Tt,n.Layer=Vi,n.LayerGroup=Rr,n.LineUtil=Em,n.Map=me,n.Marker=Po,n.Mixin=bm,n.Path=Ln,n.Point=X,n.PolyUtil=Mm,n.Polygon=Ir,n.Polyline=fn,n.Popup=No,n.PosAnimation=cf,n.Projection=Cm,n.Rectangle=Df,n.Renderer=pn,n.SVG=Ds,n.SVGOverlay=Af,n.TileLayer=Ur,n.Tooltip=Fo,n.Transformation=qt,n.Util=F,n.VideoOverlay=Tf,n.bind=o,n.bounds=bt,n.canvas=Lf,n.circle=Nm,n.circleMarker=Om,n.control=Cs,n.divIcon=Xm,n.extend=e,n.featureGroup=Im,n.geoJSON=wf,n.geoJson=km,n.gridLayer=Zm,n.icon=Dm,n.imageOverlay=zm,n.latLng=Ct,n.latLngBounds=Ht,n.layerGroup=Lm,n.map=mm,n.marker=Um,n.point=H,n.polygon=Bm,n.polyline=Fm,n.popup=Gm,n.rectangle=Jm,n.setOptions=v,n.stamp=c,n.svg=If,n.svgOverlay=Vm,n.tileLayer=Cf,n.tooltip=Wm,n.transformation=At,n.version=t,n.videoOverlay=Hm;var $m=window.L;n.noConflict=function(){return window.L=$m,this},window.L=n}))});var Xn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gd=0,Jc=1,xd=2;var Kc=1,_d=2,nn=3,bn=0,pi=1,mi=2,Sn=0,dr=1,$c=2,jc=3,Qc=4,vd=5,zn=100,yd=101,bd=102,Md=103,Sd=104,wd=200,Td=201,Ad=202,Ed=203,aa=204,la=205,Cd=206,Pd=207,Rd=208,Ld=209,Id=210,Dd=211,Ud=212,Od=213,Nd=214,Pa=0,Ra=1,La=2,pr=3,Ia=4,Da=5,Ua=6,Oa=7,Na=0,Fd=1,Bd=2,wn=0,kd=1,zd=2,Hd=3,Vd=4,Gd=5,Wd=6,Xd=7;var tu=300,Mr=301,Sr=302,Fa=303,Ba=304,ho=306,ca=1e3,kn=1001,ua=1002,Li=1003,Zd=1004;var fo=1005;var qi=1006,ka=1007;var qn=1008;var Ji=1009,eu=1010,iu=1011,as=1012,za=1013,Yn=1014,rn=1015,ls=1016,Ha=1017,Va=1018,cs=1020,nu=35902,ru=35899,su=1021,ou=1022,Oi=1023,Kr=1026,us=1027,au=1028,Ga=1029,lu=1030,Wa=1031;var Xa=1033,po=33776,mo=33777,go=33778,xo=33779,Za=35840,qa=35841,Ya=35842,Ja=35843,Ka=36196,$a=37492,ja=37496,Qa=37808,tl=37809,el=37810,il=37811,nl=37812,rl=37813,sl=37814,ol=37815,al=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,_l=36285,vl=36286;var Hs=2300,ha=2301,oa=2302,Fc=2400,Bc=2401,kc=2402;var qd=3200,Yd=3201;var yl=0,Jd=1,Tn="",di="srgb",mr="srgb-linear",Vs="linear",Ae="srgb";var hr=7680;var zc=519,Kd=512,$d=513,jd=514,cu=515,Qd=516,tp=517,ep=518,ip=519,Hc=35044;var uu="300 es",Zi=2e3,Gs=2001;var tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let o=r[t];if(o!==void 0){let a=o.indexOf(e);a!==-1&&o.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,ks=Math.PI/180,$r=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[r&255]+si[r>>8&255]+si[r>>16&255]+si[r>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function hu(n,t){return(n%t+t)%t}function pg(n,t,e,r,o){return r+(n-t)*(o-r)/(e-t)}function mg(n,t,e){return n!==t?(e-n)/(t-n):0}function zs(n,t,e){return(1-e)*n+e*t}function gg(n,t,e,r){return zs(n,t,1-Math.exp(-e*r))}function xg(n,t=1){return t-Math.abs(hu(n,t*2)-t)}function _g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function yg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bg(n,t){return n+Math.random()*(t-n)}function Mg(n){return n*(.5-Math.random())}function Sg(n){n!==void 0&&(Xf=n);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wg(n){return n*ks}function Tg(n){return n*$r}function Ag(n){return(n&n-1)===0&&n!==0}function Eg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,t,e,r,o){let a=Math.cos,c=Math.sin,u=a(e/2),d=c(e/2),f=a((t+r)/2),p=c((t+r)/2),m=a((t-r)/2),_=c((t-r)/2),v=a((r-t)/2),b=c((r-t)/2);switch(o){case"XYX":n.set(u*p,d*m,d*_,u*f);break;case"YZY":n.set(d*_,u*p,d*m,u*f);break;case"ZXZ":n.set(d*m,d*_,u*p,u*f);break;case"XZX":n.set(u*p,d*b,d*v,u*f);break;case"YXY":n.set(d*v,u*p,d*b,u*f);break;case"ZYZ":n.set(d*b,d*v,u*p,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Yr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fu={DEG2RAD:ks,RAD2DEG:$r,generateUUID:hs,clamp:he,euclideanModulo:hu,mapLinear:pg,inverseLerp:mg,lerp:zs,damp:gg,pingpong:xg,smoothstep:_g,smootherstep:vg,randInt:yg,randFloat:bg,randFloatSpread:Mg,seededRandom:Sg,degToRad:wg,radToDeg:Tg,isPowerOfTwo:Ag,ceilPowerOfTwo:Eg,floorPowerOfTwo:Cg,setQuaternionFromProperEuler:Pg,normalize:fi,denormalize:Yr},re=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,o=t.elements;return this.x=o[0]*e+o[3]*r+o[6],this.y=o[1]*e+o[4]*r+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(he(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(he(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),o=Math.sin(e),a=this.x-t.x,c=this.y-t.y;return this.x=a*r-c*o+t.x,this.y=a*o+c*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,r=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=o}static slerpFlat(t,e,r,o,a,c,u){let d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3],_=a[c+0],v=a[c+1],b=a[c+2],C=a[c+3];if(u===0){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u===1){t[e+0]=_,t[e+1]=v,t[e+2]=b,t[e+3]=C;return}if(m!==C||d!==_||f!==v||p!==b){let y=1-u,x=d*_+f*v+p*b+m*C,D=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){let N=Math.sqrt(R),U=Math.atan2(N,x*D);y=Math.sin(y*U)/N,u=Math.sin(u*U)/N}let A=u*D;if(d=d*y+_*A,f=f*y+v*A,p=p*y+b*A,m=m*y+C*A,y===1-u){let N=1/Math.sqrt(d*d+f*f+p*p+m*m);d*=N,f*=N,p*=N,m*=N}}t[e]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,o,a,c){let u=r[o],d=r[o+1],f=r[o+2],p=r[o+3],m=a[c],_=a[c+1],v=a[c+2],b=a[c+3];return t[e]=u*b+p*m+d*v-f*_,t[e+1]=d*b+p*_+f*m-u*v,t[e+2]=f*b+p*v+u*_-d*m,t[e+3]=p*b-u*m-d*_-f*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,o){return this._x=t,this._y=e,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,o=t._y,a=t._z,c=t._order,u=Math.cos,d=Math.sin,f=u(r/2),p=u(o/2),m=u(a/2),_=d(r/2),v=d(o/2),b=d(a/2);switch(c){case"XYZ":this._x=_*p*m+f*v*b,this._y=f*v*m-_*p*b,this._z=f*p*b+_*v*m,this._w=f*p*m-_*v*b;break;case"YXZ":this._x=_*p*m+f*v*b,this._y=f*v*m-_*p*b,this._z=f*p*b-_*v*m,this._w=f*p*m+_*v*b;break;case"ZXY":this._x=_*p*m-f*v*b,this._y=f*v*m+_*p*b,this._z=f*p*b+_*v*m,this._w=f*p*m-_*v*b;break;case"ZYX":this._x=_*p*m-f*v*b,this._y=f*v*m+_*p*b,this._z=f*p*b-_*v*m,this._w=f*p*m+_*v*b;break;case"YZX":this._x=_*p*m+f*v*b,this._y=f*v*m+_*p*b,this._z=f*p*b-_*v*m,this._w=f*p*m-_*v*b;break;case"XZY":this._x=_*p*m-f*v*b,this._y=f*v*m-_*p*b,this._z=f*p*b+_*v*m,this._w=f*p*m+_*v*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,o=Math.sin(r);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],o=e[4],a=e[8],c=e[1],u=e[5],d=e[9],f=e[2],p=e[6],m=e[10],_=r+u+m;if(_>0){let v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-d)*v,this._y=(a-f)*v,this._z=(c-o)*v}else if(r>u&&r>m){let v=2*Math.sqrt(1+r-u-m);this._w=(p-d)/v,this._x=.25*v,this._y=(o+c)/v,this._z=(a+f)/v}else if(u>m){let v=2*Math.sqrt(1+u-r-m);this._w=(a-f)/v,this._x=(o+c)/v,this._y=.25*v,this._z=(d+p)/v}else{let v=2*Math.sqrt(1+m-r-u);this._w=(c-o)/v,this._x=(a+f)/v,this._y=(d+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let o=Math.min(1,e/r);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,o=t._y,a=t._z,c=t._w,u=e._x,d=e._y,f=e._z,p=e._w;return this._x=r*p+c*u+o*f-a*d,this._y=o*p+c*d+a*u-r*f,this._z=a*p+c*f+r*d-o*u,this._w=c*p-r*u-o*d-a*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,o=this._y,a=this._z,c=this._w,u=c*t._w+r*t._x+o*t._y+a*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=c,this._x=r,this._y=o,this._z=a,this;let d=1-u*u;if(d<=Number.EPSILON){let v=1-e;return this._w=v*c+e*this._w,this._x=v*r+e*this._x,this._y=v*o+e*this._y,this._z=v*a+e*this._z,this.normalize(),this}let f=Math.sqrt(d),p=Math.atan2(f,u),m=Math.sin((1-e)*p)/f,_=Math.sin(e*p)/f;return this._w=c*m+this._w*_,this._x=r*m+this._x*_,this._y=o*m+this._y*_,this._z=a*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,r=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*o,this.y=a[1]*e+a[4]*r+a[7]*o,this.z=a[2]*e+a[5]*r+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,a=t.elements,c=1/(a[3]*e+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*e+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*e+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(t){let e=this.x,r=this.y,o=this.z,a=t.x,c=t.y,u=t.z,d=t.w,f=2*(c*o-u*r),p=2*(u*e-a*o),m=2*(a*r-c*e);return this.x=e+d*f+c*m-u*p,this.y=r+d*p+u*f-a*m,this.z=o+d*m+a*p-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*o,this.y=a[1]*e+a[5]*r+a[9]*o,this.z=a[2]*e+a[6]*r+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(he(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,o=t.y,a=t.z,c=e.x,u=e.y,d=e.z;return this.x=o*d-a*u,this.y=a*c-r*d,this.z=r*u-o*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(he(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,o=this.z-t.z;return e*e+r*r+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let o=Math.sin(e)*t;return this.x=o*Math.sin(r),this.y=Math.cos(e)*t,this.z=o*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new j,Zf=new Ii,le=class n{constructor(t,e,r,o,a,c,u,d,f){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,o,a,c,u,d,f)}set(t,e,r,o,a,c,u,d,f){let p=this.elements;return p[0]=t,p[1]=o,p[2]=u,p[3]=e,p[4]=a,p[5]=d,p[6]=r,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,a=this.elements,c=r[0],u=r[3],d=r[6],f=r[1],p=r[4],m=r[7],_=r[2],v=r[5],b=r[8],C=o[0],y=o[3],x=o[6],D=o[1],R=o[4],A=o[7],N=o[2],U=o[5],P=o[8];return a[0]=c*C+u*D+d*N,a[3]=c*y+u*R+d*U,a[6]=c*x+u*A+d*P,a[1]=f*C+p*D+m*N,a[4]=f*y+p*R+m*U,a[7]=f*x+p*A+m*P,a[2]=_*C+v*D+b*N,a[5]=_*y+v*R+b*U,a[8]=_*x+v*A+b*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],f=t[7],p=t[8];return e*c*p-e*u*f-r*a*p+r*u*d+o*a*f-o*c*d}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=p*c-u*f,_=u*d-p*a,v=f*a-c*d,b=e*m+r*_+o*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/b;return t[0]=m*C,t[1]=(o*f-p*r)*C,t[2]=(u*r-o*c)*C,t[3]=_*C,t[4]=(p*e-o*d)*C,t[5]=(o*a-u*e)*C,t[6]=v*C,t[7]=(r*d-f*e)*C,t[8]=(c*e-r*a)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,o,a,c,u){let d=Math.cos(a),f=Math.sin(a);return this.set(r*d,r*f,-r*(d*c+f*u)+c+t,-o*f,o*d,-o*(-f*c+d*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(gc.makeScale(t,e)),this}rotate(t){return this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<9;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new le;function du(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){let n=Ws("canvas");return n.style.display="block",n}var qf={};function jr(n){n in qf||(qf[n]=!0,console.warn(n))}function rp(n,t,e){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var Yf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Ae&&(o.r=yn(o.r),o.g=yn(o.g),o.b=yn(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ae&&(o.r=Jr(o.r),o.g=Jr(o.g),o.b=Jr(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Tn?Vs:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:r,transfer:Vs,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:r,transfer:Ae,toXYZ:Yf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),n}var _e=Rg();function yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Nr===void 0&&(Nr=Ws("canvas")),Nr.width=t.width,Nr.height=t.height;let o=Nr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),r=Nr}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let o=r.getImageData(0,0,t.width,t.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=yn(a[c]/255)*255;return r.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(yn(e[r]/255)*255):e[r]=yn(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(xc(o[c].image)):a.push(xc(o[c]))}else a=xc(o);r.url=a}return e||(t.images[this.uuid]=r),r}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,_c=new j,_i=class n extends tn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=kn,o=kn,a=qi,c=qn,u=Oi,d=Ji,f=n.DEFAULT_ANISOTROPY,p=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=hs(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=tu;_i.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,r=0,o=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,o){return this.x=t,this.y=e,this.z=r,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,a=this.w,c=t.elements;return this.x=c[0]*e+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*e+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*e+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*e+c[7]*r+c[11]*o+c[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,o,a,d=t.elements,f=d[0],p=d[4],m=d[8],_=d[1],v=d[5],b=d[9],C=d[2],y=d[6],x=d[10];if(Math.abs(p-_)<.01&&Math.abs(m-C)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+C)<.1&&Math.abs(b+y)<.1&&Math.abs(f+v+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(f+1)/2,A=(v+1)/2,N=(x+1)/2,U=(p+_)/4,P=(m+C)/4,z=(b+y)/4;return R>A&&R>N?R<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(R),o=U/r,a=P/r):A>N?A<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(A),r=U/o,a=z/o):N<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(N),r=P/a,o=z/a),this.set(r,o,a,e),this}let D=Math.sqrt((y-b)*(y-b)+(m-C)*(m-C)+(_-p)*(_-p));return Math.abs(D)<.001&&(D=1),this.x=(y-b)/D,this.y=(m-C)/D,this.z=(_-p)/D,this.w=Math.acos((f+v+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(he(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends tn{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let o={width:t,height:e,depth:r.depth},a=new _i(o);this.textures=[];let c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends da{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},Xs=class extends _i{constructor(t=null,e=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends _i{constructor(t=null,e=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Li,this.minFilter=Li,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)t.isMesh===!0?t.getVertexPosition(c,Gi):Gi.fromBufferAttribute(a,c),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),zo.copy(r.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let o=t.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Ho.subVectors(this.max,Us),Fr.subVectors(t.a,Us),Br.subVectors(t.b,Us),kr.subVectors(t.c,Us),In.subVectors(Br,Fr),Dn.subVectors(kr,Br),ar.subVectors(Fr,kr);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-ar.z,ar.y,In.z,0,-In.x,Dn.z,0,-Dn.x,ar.z,0,-ar.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-ar.y,ar.x,0];return!vc(e,Fr,Br,kr,Ho)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Fr,Br,kr,Ho))?!1:(Vo.crossVectors(In,Dn),e=[Vo.x,Vo.y,Vo.z],vc(e,Fr,Br,kr,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new j,new j,new j,new j,new j,new j,new j,new j],Gi=new j,zo=new Hn,Fr=new j,Br=new j,kr=new j,In=new j,Dn=new j,ar=new j,Us=new j,Ho=new j,Vo=new j,lr=new j;function vc(n,t,e,r,o){for(let a=0,c=n.length-3;a<=c;a+=3){lr.fromArray(n,a);let u=o.x*Math.abs(lr.x)+o.y*Math.abs(lr.y)+o.z*Math.abs(lr.z),d=t.dot(lr),f=e.dot(lr),p=r.dot(lr);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>u)return!1}return!0}var Dg=new Hn,Os=new j,yc=new j,ts=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Dg.setFromPoints(t).getCenter(r);let o=0;for(let a=0,c=t.length;a<c;a++)o=Math.max(o,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),o=(r-this.radius)*.5;this.center.addScaledVector(Os,o/r),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(yc)),this.expandByPoint(Os.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gn=new j,bc=new j,Go=new j,Un=new j,Mc=new j,Wo=new j,Sc=new j,gr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,r,o){bc.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(bc);let a=t.distanceTo(e)*.5,c=-this.direction.dot(Go),u=Un.dot(this.direction),d=-Un.dot(Go),f=Un.lengthSq(),p=Math.abs(1-c*c),m,_,v,b;if(p>0)if(m=c*d-u,_=c*u-d,b=a*p,m>=0)if(_>=-b)if(_<=b){let C=1/p;m*=C,_*=C,v=m*(m+c*_+2*u)+_*(c*m+_+2*d)+f}else _=a,m=Math.max(0,-(c*_+u)),v=-m*m+_*(_+2*d)+f;else _=-a,m=Math.max(0,-(c*_+u)),v=-m*m+_*(_+2*d)+f;else _<=-b?(m=Math.max(0,-(-c*a+u)),_=m>0?-a:Math.min(Math.max(-a,-d),a),v=-m*m+_*(_+2*d)+f):_<=b?(m=0,_=Math.min(Math.max(-a,-d),a),v=_*(_+2*d)+f):(m=Math.max(0,-(c*a+u)),_=m>0?a:Math.min(Math.max(-a,-d),a),v=-m*m+_*(_+2*d)+f);else _=c>0?-a:a,m=Math.max(0,-(c*_+u)),v=-m*m+_*(_+2*d)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(bc).addScaledVector(Go,_),v}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let r=gn.dot(this.direction),o=gn.dot(gn)-r*r,a=t.radius*t.radius;if(o>a)return null;let c=Math.sqrt(a-o),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,o,a,c,u,d,f=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return f>=0?(r=(t.min.x-_.x)*f,o=(t.max.x-_.x)*f):(r=(t.max.x-_.x)*f,o=(t.min.x-_.x)*f),p>=0?(a=(t.min.y-_.y)*p,c=(t.max.y-_.y)*p):(a=(t.max.y-_.y)*p,c=(t.min.y-_.y)*p),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),m>=0?(u=(t.min.z-_.z)*m,d=(t.max.z-_.z)*m):(u=(t.max.z-_.z)*m,d=(t.min.z-_.z)*m),r>d||u>o)||((u>r||r!==r)&&(r=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,r,o,a){Mc.subVectors(e,t),Wo.subVectors(r,t),Sc.crossVectors(Mc,Wo);let c=this.direction.dot(Sc),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Un.subVectors(this.origin,t);let d=u*this.direction.dot(Wo.crossVectors(Un,Wo));if(d<0)return null;let f=u*this.direction.dot(Mc.cross(Un));if(f<0||d+f>c)return null;let p=-u*Un.dot(Sc);return p<0?null:this.at(p/c,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(t,e,r,o,a,c,u,d,f,p,m,_,v,b,C,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,o,a,c,u,d,f,p,m,_,v,b,C,y)}set(t,e,r,o,a,c,u,d,f,p,m,_,v,b,C,y){let x=this.elements;return x[0]=t,x[4]=e,x[8]=r,x[12]=o,x[1]=a,x[5]=c,x[9]=u,x[13]=d,x[2]=f,x[6]=p,x[10]=m,x[14]=_,x[3]=v,x[7]=b,x[11]=C,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,o=1/zr.setFromMatrixColumn(t,0).length(),a=1/zr.setFromMatrixColumn(t,1).length(),c=1/zr.setFromMatrixColumn(t,2).length();return e[0]=r[0]*o,e[1]=r[1]*o,e[2]=r[2]*o,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*c,e[9]=r[9]*c,e[10]=r[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,o=t.y,a=t.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(o),f=Math.sin(o),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){let _=c*p,v=c*m,b=u*p,C=u*m;e[0]=d*p,e[4]=-d*m,e[8]=f,e[1]=v+b*f,e[5]=_-C*f,e[9]=-u*d,e[2]=C-_*f,e[6]=b+v*f,e[10]=c*d}else if(t.order==="YXZ"){let _=d*p,v=d*m,b=f*p,C=f*m;e[0]=_+C*u,e[4]=b*u-v,e[8]=c*f,e[1]=c*m,e[5]=c*p,e[9]=-u,e[2]=v*u-b,e[6]=C+_*u,e[10]=c*d}else if(t.order==="ZXY"){let _=d*p,v=d*m,b=f*p,C=f*m;e[0]=_-C*u,e[4]=-c*m,e[8]=b+v*u,e[1]=v+b*u,e[5]=c*p,e[9]=C-_*u,e[2]=-c*f,e[6]=u,e[10]=c*d}else if(t.order==="ZYX"){let _=c*p,v=c*m,b=u*p,C=u*m;e[0]=d*p,e[4]=b*f-v,e[8]=_*f+C,e[1]=d*m,e[5]=C*f+_,e[9]=v*f-b,e[2]=-f,e[6]=u*d,e[10]=c*d}else if(t.order==="YZX"){let _=c*d,v=c*f,b=u*d,C=u*f;e[0]=d*p,e[4]=C-_*m,e[8]=b*m+v,e[1]=m,e[5]=c*p,e[9]=-u*p,e[2]=-f*p,e[6]=v*m+b,e[10]=_-C*m}else if(t.order==="XZY"){let _=c*d,v=c*f,b=u*d,C=u*f;e[0]=d*p,e[4]=-m,e[8]=f*p,e[1]=_*m+C,e[5]=c*p,e[9]=v*m-b,e[2]=b*m-v,e[6]=u*p,e[10]=C*m+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ug,t,Og)}lookAt(t,e,r){let o=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),On.crossVectors(r,bi),On.lengthSq()===0&&(Math.abs(r.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),On.crossVectors(r,bi)),On.normalize(),Xo.crossVectors(bi,On),o[0]=On.x,o[4]=Xo.x,o[8]=bi.x,o[1]=On.y,o[5]=Xo.y,o[9]=bi.y,o[2]=On.z,o[6]=Xo.z,o[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,a=this.elements,c=r[0],u=r[4],d=r[8],f=r[12],p=r[1],m=r[5],_=r[9],v=r[13],b=r[2],C=r[6],y=r[10],x=r[14],D=r[3],R=r[7],A=r[11],N=r[15],U=o[0],P=o[4],z=o[8],w=o[12],T=o[1],F=o[5],W=o[9],$=o[13],J=o[2],st=o[6],X=o[10],xt=o[14],H=o[3],ht=o[7],bt=o[11],Tt=o[15];return a[0]=c*U+u*T+d*J+f*H,a[4]=c*P+u*F+d*st+f*ht,a[8]=c*z+u*W+d*X+f*bt,a[12]=c*w+u*$+d*xt+f*Tt,a[1]=p*U+m*T+_*J+v*H,a[5]=p*P+m*F+_*st+v*ht,a[9]=p*z+m*W+_*X+v*bt,a[13]=p*w+m*$+_*xt+v*Tt,a[2]=b*U+C*T+y*J+x*H,a[6]=b*P+C*F+y*st+x*ht,a[10]=b*z+C*W+y*X+x*bt,a[14]=b*w+C*$+y*xt+x*Tt,a[3]=D*U+R*T+A*J+N*H,a[7]=D*P+R*F+A*st+N*ht,a[11]=D*z+R*W+A*X+N*bt,a[15]=D*w+R*$+A*xt+N*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],o=t[8],a=t[12],c=t[1],u=t[5],d=t[9],f=t[13],p=t[2],m=t[6],_=t[10],v=t[14],b=t[3],C=t[7],y=t[11],x=t[15];return b*(+a*d*m-o*f*m-a*u*_+r*f*_+o*u*v-r*d*v)+C*(+e*d*v-e*f*_+a*c*_-o*c*v+o*f*p-a*d*p)+y*(+e*f*m-e*u*v-a*c*m+r*c*v+a*u*p-r*f*p)+x*(-o*u*p-e*d*m+e*u*_+o*c*m-r*c*_+r*d*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],f=t[7],p=t[8],m=t[9],_=t[10],v=t[11],b=t[12],C=t[13],y=t[14],x=t[15],D=m*y*f-C*_*f+C*d*v-u*y*v-m*d*x+u*_*x,R=b*_*f-p*y*f-b*d*v+c*y*v+p*d*x-c*_*x,A=p*C*f-b*m*f+b*u*v-c*C*v-p*u*x+c*m*x,N=b*m*d-p*C*d-b*u*_+c*C*_+p*u*y-c*m*y,U=e*D+r*R+o*A+a*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/U;return t[0]=D*P,t[1]=(C*_*a-m*y*a-C*o*v+r*y*v+m*o*x-r*_*x)*P,t[2]=(u*y*a-C*d*a+C*o*f-r*y*f-u*o*x+r*d*x)*P,t[3]=(m*d*a-u*_*a-m*o*f+r*_*f+u*o*v-r*d*v)*P,t[4]=R*P,t[5]=(p*y*a-b*_*a+b*o*v-e*y*v-p*o*x+e*_*x)*P,t[6]=(b*d*a-c*y*a-b*o*f+e*y*f+c*o*x-e*d*x)*P,t[7]=(c*_*a-p*d*a+p*o*f-e*_*f-c*o*v+e*d*v)*P,t[8]=A*P,t[9]=(b*m*a-p*C*a-b*r*v+e*C*v+p*r*x-e*m*x)*P,t[10]=(c*C*a-b*u*a+b*r*f-e*C*f-c*r*x+e*u*x)*P,t[11]=(p*u*a-c*m*a-p*r*f+e*m*f+c*r*v-e*u*v)*P,t[12]=N*P,t[13]=(p*C*o-b*m*o+b*r*_-e*C*_-p*r*y+e*m*y)*P,t[14]=(b*u*o-c*C*o-b*r*d+e*C*d+c*r*y-e*u*y)*P,t[15]=(c*m*o-p*u*o+p*r*d-e*m*d-c*r*_+e*u*_)*P,this}scale(t){let e=this.elements,r=t.x,o=t.y,a=t.z;return e[0]*=r,e[4]*=o,e[8]*=a,e[1]*=r,e[5]*=o,e[9]*=a,e[2]*=r,e[6]*=o,e[10]*=a,e[3]*=r,e[7]*=o,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,o))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),o=Math.sin(e),a=1-r,c=t.x,u=t.y,d=t.z,f=a*c,p=a*u;return this.set(f*c+r,f*u-o*d,f*d+o*u,0,f*u+o*d,p*u+r,p*d-o*c,0,f*d-o*u,p*d+o*c,a*d*d+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,o,a,c){return this.set(1,r,a,0,t,1,c,0,e,o,1,0,0,0,0,1),this}compose(t,e,r){let o=this.elements,a=e._x,c=e._y,u=e._z,d=e._w,f=a+a,p=c+c,m=u+u,_=a*f,v=a*p,b=a*m,C=c*p,y=c*m,x=u*m,D=d*f,R=d*p,A=d*m,N=r.x,U=r.y,P=r.z;return o[0]=(1-(C+x))*N,o[1]=(v+A)*N,o[2]=(b-R)*N,o[3]=0,o[4]=(v-A)*U,o[5]=(1-(_+x))*U,o[6]=(y+D)*U,o[7]=0,o[8]=(b+R)*P,o[9]=(y-D)*P,o[10]=(1-(_+C))*P,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,r){let o=this.elements,a=zr.set(o[0],o[1],o[2]).length(),c=zr.set(o[4],o[5],o[6]).length(),u=zr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),t.x=o[12],t.y=o[13],t.z=o[14],Wi.copy(this);let f=1/a,p=1/c,m=1/u;return Wi.elements[0]*=f,Wi.elements[1]*=f,Wi.elements[2]*=f,Wi.elements[4]*=p,Wi.elements[5]*=p,Wi.elements[6]*=p,Wi.elements[8]*=m,Wi.elements[9]*=m,Wi.elements[10]*=m,e.setFromRotationMatrix(Wi),r.x=a,r.y=c,r.z=u,this}makePerspective(t,e,r,o,a,c,u=Zi,d=!1){let f=this.elements,p=2*a/(e-t),m=2*a/(r-o),_=(e+t)/(e-t),v=(r+o)/(r-o),b,C;if(d)b=a/(c-a),C=c*a/(c-a);else if(u===Zi)b=-(c+a)/(c-a),C=-2*c*a/(c-a);else if(u===Gs)b=-c/(c-a),C=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=m,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=b,f[14]=C,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,r,o,a,c,u=Zi,d=!1){let f=this.elements,p=2/(e-t),m=2/(r-o),_=-(e+t)/(e-t),v=-(r+o)/(r-o),b,C;if(d)b=1/(c-a),C=c/(c-a);else if(u===Zi)b=-2/(c-a),C=-(c+a)/(c-a);else if(u===Gs)b=-1/(c-a),C=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=0,f[12]=_,f[1]=0,f[5]=m,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=b,f[14]=C,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<16;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},zr=new j,Wi=new Be,Ug=new j(0,0,0),Og=new j(1,1,1),On=new j,Xo=new j,bi=new j,Kf=new Be,$f=new Ii,Di=class n{constructor(t=0,e=0,r=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,o=this._order){return this._x=t,this._y=e,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let o=t.elements,a=o[0],c=o[4],u=o[8],d=o[1],f=o[5],p=o[9],m=o[2],_=o[6],v=o[10];switch(e){case"XYZ":this._y=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,v),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(he(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-he(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,v));break;case"XZY":this._z=Math.asin(-he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ng=0,jf=new j,Hr=new Ii,xn=new Be,Zo=new j,Ns=new j,Fg=new j,Bg=new Ii,Qf=new j(1,0,0),td=new j(0,1,0),ed=new j(0,0,1),id={type:"added"},kg={type:"removed"},Vr={type:"childadded",child:null},wc={type:"childremoved",child:null},li=class n extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Di,r=new Ii,o=new j(1,1,1);function a(){r.setFromEuler(e,!1)}function c(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Be},normalMatrix:{value:new le}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Qf,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return jf.copy(t).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qf,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?Zo.copy(t):Zo.set(t,e,r);let o=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Ns,Zo,this.up):xn.lookAt(Zo,Ns,this.up),this.quaternion.setFromRotationMatrix(xn),o&&(xn.extractRotation(o.matrixWorld),Hr.setFromRotationMatrix(xn),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,o=this.children.length;r<o;r++){let c=this.children[r].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(u=>({...u})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let d=u.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){let m=d[f];a(t.shapes,m)}else a(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let d=0,f=this.material.length;d<f;d++)u.push(a(t.materials,this.material[d]));o.material=u}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){let d=this.animations[u];o.animations.push(a(t.animations,d))}}if(e){let u=c(t.geometries),d=c(t.materials),f=c(t.textures),p=c(t.images),m=c(t.shapes),_=c(t.skeletons),v=c(t.animations),b=c(t.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),f.length>0&&(r.textures=f),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),_.length>0&&(r.skeletons=_),v.length>0&&(r.animations=v),b.length>0&&(r.nodes=b)}return r.object=o,r;function c(u){let d=[];for(let f in u){let p=u[f];delete p.metadata,d.push(p)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let o=t.children[r];this.add(o.clone())}return this}};li.DEFAULT_UP=new j(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new j,_n=new j,Tc=new j,vn=new j,Gr=new j,Wr=new j,nd=new j,Ac=new j,Ec=new j,Cc=new j,Pc=new Ve,Rc=new Ve,Lc=new Ve,Bn=class n{constructor(t=new j,e=new j,r=new j){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,o){o.subVectors(r,e),Xi.subVectors(t,e),o.cross(Xi);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(t,e,r,o,a){Xi.subVectors(o,e),_n.subVectors(r,e),Tc.subVectors(t,e);let c=Xi.dot(Xi),u=Xi.dot(_n),d=Xi.dot(Tc),f=_n.dot(_n),p=_n.dot(Tc),m=c*f-u*u;if(m===0)return a.set(0,0,0),null;let _=1/m,v=(f*d-u*p)*_,b=(c*p-u*d)*_;return a.set(1-v-b,b,v)}static containsPoint(t,e,r,o){return this.getBarycoord(t,e,r,o,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,r,o,a,c,u,d){return this.getBarycoord(t,e,r,o,vn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,vn.x),d.addScaledVector(c,vn.y),d.addScaledVector(u,vn.z),d)}static getInterpolatedAttribute(t,e,r,o,a,c){return Pc.setScalar(0),Rc.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,r),Lc.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(Pc,a.x),c.addScaledVector(Rc,a.y),c.addScaledVector(Lc,a.z),c}static isFrontFacing(t,e,r,o){return Xi.subVectors(r,e),_n.subVectors(t,e),Xi.cross(_n).dot(o)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,o){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,r,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Xi.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,o,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,o,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,o=this.b,a=this.c,c,u;Gr.subVectors(o,r),Wr.subVectors(a,r),Ac.subVectors(t,r);let d=Gr.dot(Ac),f=Wr.dot(Ac);if(d<=0&&f<=0)return e.copy(r);Ec.subVectors(t,o);let p=Gr.dot(Ec),m=Wr.dot(Ec);if(p>=0&&m<=p)return e.copy(o);let _=d*m-p*f;if(_<=0&&d>=0&&p<=0)return c=d/(d-p),e.copy(r).addScaledVector(Gr,c);Cc.subVectors(t,a);let v=Gr.dot(Cc),b=Wr.dot(Cc);if(b>=0&&v<=b)return e.copy(a);let C=v*f-d*b;if(C<=0&&f>=0&&b<=0)return u=f/(f-b),e.copy(r).addScaledVector(Wr,u);let y=p*b-v*m;if(y<=0&&m-p>=0&&v-b>=0)return nd.subVectors(a,o),u=(m-p)/(m-p+(v-b)),e.copy(o).addScaledVector(nd,u);let x=1/(y+C+_);return c=C*x,u=_*x,e.copy(r).addScaledVector(Gr,c).addScaledVector(Wr,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Ic(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,r,o=_e.workingColorSpace){return this.r=t,this.g=e,this.b=r,_e.colorSpaceToWorking(this,o),this}setHSL(t,e,r,o=_e.workingColorSpace){if(t=hu(t,1),e=he(e,0,1),r=he(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,c=2*r-a;this.r=Ic(c,a,t+1/3),this.g=Ic(c,a,t),this.b=Ic(c,a,t-1/3)}return _e.colorSpaceToWorking(this,o),this}setStyle(t,e=di){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let r=sp[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return _e.workingToColorSpace(oi.copy(this),t),Math.round(he(oi.r*255,0,255))*65536+Math.round(he(oi.g*255,0,255))*256+Math.round(he(oi.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(oi.copy(this),e);let r=oi.r,o=oi.g,a=oi.b,c=Math.max(r,o,a),u=Math.min(r,o,a),d,f,p=(u+c)/2;if(u===c)d=0,f=0;else{let m=c-u;switch(f=p<=.5?m/(c+u):m/(2-c-u),c){case r:d=(o-a)/m+(o<a?6:0);break;case o:d=(a-r)/m+2;break;case a:d=(r-o)/m+4;break}d/=6}return t.h=d,t.s=f,t.l=p,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=di){_e.workingToColorSpace(oi.copy(this),t);let e=oi.r,r=oi.g,o=oi.b;return t!==di?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(t,e,r){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(qo);let r=zs(Nn.h,qo.h,e),o=zs(Nn.s,qo.s,e),a=zs(Nn.l,qo.l,e);return this.setHSL(r,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,o=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*o,this.g=a[1]*e+a[4]*r+a[7]*o,this.b=a[2]*e+a[5]*r+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new fe;fe.NAMES=sp;var zg=0,Mn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=dr,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=la,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(r.blending=this.blending),this.side!==bn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==aa&&(r.blendSrc=this.blendSrc),this.blendDst!==la&&(r.blendDst=this.blendDst),this.blendEquation!==zn&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){let c=[];for(let u in a){let d=a[u];delete d.metadata,c.push(d)}return c}if(e){let a=o(t.textures),c=o(t.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let o=e.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zs=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new j,Yo=new re,Hg=0,Si=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=Hc,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=e.array[r+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=Yr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=fi(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),r=fi(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,o){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),r=fi(r,this.array),o=fi(o,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this}setXYZW(t,e,r,o,a){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),r=fi(r,this.array),o=fi(o,this.array),a=fi(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hc&&(t.usage=this.usage),t}};var qs=class extends Si{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var Ys=class extends Si{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var ai=class extends Si{constructor(t,e,r){super(new Float32Array(t),e,r)}},Vg=0,Pi=new Be,Dc=new li,Xr=new j,Mi=new Hn,Fs=new Hn,Qe=new j,Ui=class n extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?Ys:qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new le().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,r){return Pi.makeTranslation(t,e,r),this.applyMatrix4(Pi),this}scale(t,e,r){return Pi.makeScale(t,e,r),this.applyMatrix4(Pi),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let o=0,a=t.length;o<a;o++){let c=t[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ai(r,3))}else{let r=Math.min(t.length,e.count);for(let o=0;o<r;o++){let a=t[o];e.setXYZ(o,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let r=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let u=e[a];Fs.setFromBufferAttribute(u),this.morphTargetsRelative?(Qe.addVectors(Mi.min,Fs.min),Mi.expandByPoint(Qe),Qe.addVectors(Mi.max,Fs.max),Mi.expandByPoint(Qe)):(Mi.expandByPoint(Fs.min),Mi.expandByPoint(Fs.max))}Mi.getCenter(r);let o=0;for(let a=0,c=t.count;a<c;a++)Qe.fromBufferAttribute(t,a),o=Math.max(o,r.distanceToSquared(Qe));if(e)for(let a=0,c=e.length;a<c;a++){let u=e[a],d=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)Qe.fromBufferAttribute(u,f),d&&(Xr.fromBufferAttribute(t,f),Qe.add(Xr)),o=Math.max(o,r.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,o=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Si(new Float32Array(4*r.count),4));let c=this.getAttribute("tangent"),u=[],d=[];for(let z=0;z<r.count;z++)u[z]=new j,d[z]=new j;let f=new j,p=new j,m=new j,_=new re,v=new re,b=new re,C=new j,y=new j;function x(z,w,T){f.fromBufferAttribute(r,z),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),_.fromBufferAttribute(a,z),v.fromBufferAttribute(a,w),b.fromBufferAttribute(a,T),p.sub(f),m.sub(f),v.sub(_),b.sub(_);let F=1/(v.x*b.y-b.x*v.y);isFinite(F)&&(C.copy(p).multiplyScalar(b.y).addScaledVector(m,-v.y).multiplyScalar(F),y.copy(m).multiplyScalar(v.x).addScaledVector(p,-b.x).multiplyScalar(F),u[z].add(C),u[w].add(C),u[T].add(C),d[z].add(y),d[w].add(y),d[T].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let z=0,w=D.length;z<w;++z){let T=D[z],F=T.start,W=T.count;for(let $=F,J=F+W;$<J;$+=3)x(t.getX($+0),t.getX($+1),t.getX($+2))}let R=new j,A=new j,N=new j,U=new j;function P(z){N.fromBufferAttribute(o,z),U.copy(N);let w=u[z];R.copy(w),R.sub(N.multiplyScalar(N.dot(w))).normalize(),A.crossVectors(U,w);let F=A.dot(d[z])<0?-1:1;c.setXYZW(z,R.x,R.y,R.z,F)}for(let z=0,w=D.length;z<w;++z){let T=D[z],F=T.start,W=T.count;for(let $=F,J=F+W;$<J;$+=3)P(t.getX($+0)),P(t.getX($+1)),P(t.getX($+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Si(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let _=0,v=r.count;_<v;_++)r.setXYZ(_,0,0,0);let o=new j,a=new j,c=new j,u=new j,d=new j,f=new j,p=new j,m=new j;if(t)for(let _=0,v=t.count;_<v;_+=3){let b=t.getX(_+0),C=t.getX(_+1),y=t.getX(_+2);o.fromBufferAttribute(e,b),a.fromBufferAttribute(e,C),c.fromBufferAttribute(e,y),p.subVectors(c,a),m.subVectors(o,a),p.cross(m),u.fromBufferAttribute(r,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),u.add(p),d.add(p),f.add(p),r.setXYZ(b,u.x,u.y,u.z),r.setXYZ(C,d.x,d.y,d.z),r.setXYZ(y,f.x,f.y,f.z)}else for(let _=0,v=e.count;_<v;_+=3)o.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),c.fromBufferAttribute(e,_+2),p.subVectors(c,a),m.subVectors(o,a),p.cross(m),r.setXYZ(_+0,p.x,p.y,p.z),r.setXYZ(_+1,p.x,p.y,p.z),r.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(u,d){let f=u.array,p=u.itemSize,m=u.normalized,_=new f.constructor(d.length*p),v=0,b=0;for(let C=0,y=d.length;C<y;C++){u.isInterleavedBufferAttribute?v=d[C]*u.data.stride+u.offset:v=d[C]*p;for(let x=0;x<p;x++)_[b++]=f[v++]}return new Si(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,o=this.attributes;for(let u in o){let d=o[u],f=t(d,r);e.setAttribute(u,f)}let a=this.morphAttributes;for(let u in a){let d=[],f=a[u];for(let p=0,m=f.length;p<m;p++){let _=f[p],v=t(_,r);d.push(v)}e.morphAttributes[u]=d}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let u=0,d=c.length;u<d;u++){let f=c[u];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(t[f]=d[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let d in r){let f=r[d];t.data.attributes[d]=f.toJSON(t.data)}let o={},a=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],p=[];for(let m=0,_=f.length;m<_;m++){let v=f[m];p.push(v.toJSON(t.data))}p.length>0&&(o[d]=p,a=!0)}a&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let o=t.attributes;for(let f in o){let p=o[f];this.setAttribute(f,p.clone(e))}let a=t.morphAttributes;for(let f in a){let p=[],m=a[f];for(let _=0,v=m.length;_<v;_++)p.push(m[_].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,p=c.length;f<p;f++){let m=c[f];this.addGroup(m.start,m.count,m.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Be,cr=new gr,Jo=new ts,sd=new j,Ko=new j,$o=new j,jo=new j,Uc=new j,Qo=new j,od=new j,ta=new j,ri=class extends li{constructor(t=new Ui,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let o=e[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){let u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(t,e){let r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;e.fromBufferAttribute(o,t);let u=this.morphTargetInfluences;if(a&&u){Qo.set(0,0,0);for(let d=0,f=a.length;d<f;d++){let p=u[d],m=a[d];p!==0&&(Uc.fromBufferAttribute(m,t),c?Qo.addScaledVector(Uc,p):Qo.addScaledVector(Uc.sub(e),p))}e.add(Qo)}return e}raycast(t,e){let r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Jo.copy(r.boundingSphere),Jo.applyMatrix4(a),cr.copy(t.ray).recast(t.near),!(Jo.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Jo,sd)===null||cr.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(rd.copy(a).invert(),cr.copy(t.ray).applyMatrix4(rd),!(r.boundingBox!==null&&cr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,r){let o,a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,_=a.groups,v=a.drawRange;if(u!==null)if(Array.isArray(c))for(let b=0,C=_.length;b<C;b++){let y=_[b],x=c[y.materialIndex],D=Math.max(y.start,v.start),R=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let A=D,N=R;A<N;A+=3){let U=u.getX(A),P=u.getX(A+1),z=u.getX(A+2);o=ea(this,x,t,r,f,p,m,U,P,z),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,v.start),C=Math.min(u.count,v.start+v.count);for(let y=b,x=C;y<x;y+=3){let D=u.getX(y),R=u.getX(y+1),A=u.getX(y+2);o=ea(this,c,t,r,f,p,m,D,R,A),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let b=0,C=_.length;b<C;b++){let y=_[b],x=c[y.materialIndex],D=Math.max(y.start,v.start),R=Math.min(d.count,Math.min(y.start+y.count,v.start+v.count));for(let A=D,N=R;A<N;A+=3){let U=A,P=A+1,z=A+2;o=ea(this,x,t,r,f,p,m,U,P,z),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,v.start),C=Math.min(d.count,v.start+v.count);for(let y=b,x=C;y<x;y+=3){let D=y,R=y+1,A=y+2;o=ea(this,c,t,r,f,p,m,D,R,A),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}}};function Gg(n,t,e,r,o,a,c,u){let d;if(t.side===pi?d=r.intersectTriangle(c,a,o,!0,u):d=r.intersectTriangle(o,a,c,t.side===bn,u),d===null)return null;ta.copy(u),ta.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(ta);return f<e.near||f>e.far?null:{distance:f,point:ta.clone(),object:n}}function ea(n,t,e,r,o,a,c,u,d,f){n.getVertexPosition(u,Ko),n.getVertexPosition(d,$o),n.getVertexPosition(f,jo);let p=Gg(n,t,e,r,Ko,$o,jo,od);if(p){let m=new j;Bn.getBarycoord(od,Ko,$o,jo,m),o&&(p.uv=Bn.getInterpolatedAttribute(o,u,d,f,m,new re)),a&&(p.uv1=Bn.getInterpolatedAttribute(a,u,d,f,m,new re)),c&&(p.normal=Bn.getInterpolatedAttribute(c,u,d,f,m,new j),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let _={a:u,b:d,c:f,normal:new j,materialIndex:0};Bn.getNormal(Ko,$o,jo,_.normal),p.face=_,p.barycoord=m}return p}var is=class n extends Ui{constructor(t=1,e=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};let u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);let d=[],f=[],p=[],m=[],_=0,v=0;b("z","y","x",-1,-1,r,e,t,c,a,0),b("z","y","x",1,-1,r,e,-t,c,a,1),b("x","z","y",1,1,t,r,e,o,c,2),b("x","z","y",1,-1,t,r,-e,o,c,3),b("x","y","z",1,-1,t,e,r,o,a,4),b("x","y","z",-1,-1,t,e,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new ai(f,3)),this.setAttribute("normal",new ai(p,3)),this.setAttribute("uv",new ai(m,2));function b(C,y,x,D,R,A,N,U,P,z,w){let T=A/P,F=N/z,W=A/2,$=N/2,J=U/2,st=P+1,X=z+1,xt=0,H=0,ht=new j;for(let bt=0;bt<X;bt++){let Tt=bt*F-$;for(let Ht=0;Ht<st;Ht++){let Nt=Ht*T-W;ht[C]=Nt*D,ht[y]=Tt*R,ht[x]=J,f.push(ht.x,ht.y,ht.z),ht[C]=0,ht[y]=0,ht[x]=U>0?1:-1,p.push(ht.x,ht.y,ht.z),m.push(Ht/P),m.push(1-bt/z),xt+=1}}for(let bt=0;bt<z;bt++)for(let Tt=0;Tt<P;Tt++){let Ht=_+Tt+st*bt,Nt=_+Tt+st*(bt+1),Ct=_+(Tt+1)+st*(bt+1),$t=_+(Tt+1)+st*bt;d.push(Ht,Nt,$t),d.push(Nt,Ct,$t),H+=6}u.addGroup(v,H,w),v+=H,_+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wr(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let o=n[e][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=o.clone():Array.isArray(o)?t[e][r]=o.slice():t[e][r]=o}}return t}function ci(n){let t={};for(let e=0;e<n.length;e++){let r=wr(n[e]);for(let o in r)t[o]=r[o]}return t}function Wg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var op={clone:wr,merge:ci},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=Wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?e.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[o]={type:"m4",value:c.toArray()}:e.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},Js=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new j,ad=new re,ld=new re,xi=class extends Js{constructor(t=50,e=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,r,o,a,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*.5*this.fov)/this.zoom,r=2*e,o=this.aspect*r,a=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let d=c.fullWidth,f=c.fullHeight;a+=c.offsetX*o/d,e-=c.offsetY*r/f,o*=c.width/d,r*=c.height/f}let u=this.filmOffset;u!==0&&(a+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zr=-90,qr=1,ma=class extends li{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new xi(Zr,qr,t,e);o.layers=this.layers,this.add(o);let a=new xi(Zr,qr,t,e);a.layers=this.layers,this.add(a);let c=new xi(Zr,qr,t,e);c.layers=this.layers,this.add(c);let u=new xi(Zr,qr,t,e);u.layers=this.layers,this.add(u);let d=new xi(Zr,qr,t,e);d.layers=this.layers,this.add(d);let f=new xi(Zr,qr,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,o,a,c,u,d]=e;for(let f of e)this.remove(f);if(t===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Gs)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,c,u,d,f,p]=this.children,m=t.getRenderTarget(),_=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,o),t.render(e,a),t.setRenderTarget(r,1,o),t.render(e,c),t.setRenderTarget(r,2,o),t.render(e,u),t.setRenderTarget(r,3,o),t.render(e,d),t.setRenderTarget(r,4,o),t.render(e,f),r.texture.generateMipmaps=C,t.setRenderTarget(r,5,o),t.render(e,p),t.setRenderTarget(m,_,v),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}},Ks=class extends _i{constructor(t=[],e=Mr,r,o,a,c,u,d,f,p){super(t,e,r,o,a,c,u,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ga=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},o=[r,r,r,r,r,r];this.texture=new Ks(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new is(5,5,5),a=new Yi({name:"CubemapFromEquirect",uniforms:wr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:pi,blending:Sn});a.uniforms.tEquirect.value=e;let c=new ri(o,a),u=e.minFilter;return e.minFilter===qn&&(e.minFilter=qi),new ma(1,10,this).update(t,c),e.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,r=!0,o=!0){let a=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,r,o);t.setRenderTarget(a)}},fr=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let o=null,a=null,c=null,u=this._targetRay,d=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let C of t.hand.values()){let y=e.getJointPose(C,r),x=this._getHandJoint(f,C);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}let p=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],_=p.position.distanceTo(m.position),v=.02,b=.005;f.inputState.pinching&&_>v+b?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=v-b&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(o=e.getPose(t.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new fr;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}};var $s=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oc=new j,Yg=new j,Jg=new le,Ri=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,o){return this.normal.set(t,e,r),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let o=Oc.subVectors(r,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(Oc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||Jg.getNormalMatrix(t),o=this.coplanarPoint(Oc).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new ts,Kg=new re(.5,.5),ia=new j,rs=class{constructor(t=new Ri,e=new Ri,r=new Ri,o=new Ri,a=new Ri,c=new Ri){this.planes=[t,e,r,o,a,c]}set(t,e,r,o,a,c){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(r),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Zi,r=!1){let o=this.planes,a=t.elements,c=a[0],u=a[1],d=a[2],f=a[3],p=a[4],m=a[5],_=a[6],v=a[7],b=a[8],C=a[9],y=a[10],x=a[11],D=a[12],R=a[13],A=a[14],N=a[15];if(o[0].setComponents(f-c,v-p,x-b,N-D).normalize(),o[1].setComponents(f+c,v+p,x+b,N+D).normalize(),o[2].setComponents(f+u,v+m,x+C,N+R).normalize(),o[3].setComponents(f-u,v-m,x-C,N-R).normalize(),r)o[4].setComponents(d,_,y,A).normalize(),o[5].setComponents(f-d,v-_,x-y,N-A).normalize();else if(o[4].setComponents(f-d,v-_,x-y,N-A).normalize(),e===Zi)o[5].setComponents(f+d,v+_,x+y,N+A).normalize();else if(e===Gs)o[5].setComponents(d,_,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){ur.center.set(0,0,0);let e=Kg.distanceTo(t.center);return ur.radius=.7071067811865476+e,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,r=t.center,o=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let o=e[r];if(ia.x=o.normal.x>0?t.max.x:t.min.x,ia.y=o.normal.y>0?t.max.y:t.min.y,ia.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends _i{constructor(t,e,r,o,a,c,u,d,f){super(t,e,r,o,a,c,u,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qs=class extends _i{constructor(t,e,r=Yn,o,a,c,u=Li,d=Li,f,p=Kr,m=1){if(p!==Kr&&p!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:t,height:e,depth:m};super(_,o,a,c,u,d,p,r,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},to=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function $g(n,t,e=2){let r=t&&t.length,o=r?t[0]*e:n.length,a=ap(n,0,o,e,!0),c=[];if(!a||a.next===a.prev)return c;let u,d,f;if(r&&(a=ix(n,t,a,e)),n.length>80*e){u=1/0,d=1/0;let p=-1/0,m=-1/0;for(let _=e;_<o;_+=e){let v=n[_],b=n[_+1];v<u&&(u=v),b<d&&(d=b),v>p&&(p=v),b>m&&(m=b)}f=Math.max(p-u,m-d),f=f!==0?32767/f:0}return eo(a,c,e,u,d,f,0),c}function ap(n,t,e,r,o){let a;if(o===dx(n,t,e,r)>0)for(let c=t;c<e;c+=r)a=cd(c/r|0,n[c],n[c+1],a);else for(let c=e-r;c>=t;c-=r)a=cd(c/r|0,n[c],n[c+1],a);return a&&ss(a,a.next)&&(no(a),a=a.next),a}function xr(n,t){if(!n)return n;t||(t=n);let e=n,r;do if(r=!1,!e.steiner&&(ss(e,e.next)||He(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function eo(n,t,e,r,o,a,c){if(!n)return;!c&&a&&ax(n,r,o,a);let u=n;for(;n.prev!==n.next;){let d=n.prev,f=n.next;if(a?Qg(n,r,o,a):jg(n)){t.push(d.i,n.i,f.i),no(n),n=f.next,u=f.next;continue}if(n=f,n===u){c?c===1?(n=tx(xr(n),t),eo(n,t,e,r,o,a,2)):c===2&&ex(n,t,e,r,o,a):eo(xr(n),t,e,r,o,a,1);break}}}function jg(n){let t=n.prev,e=n,r=n.next;if(He(t,e,r)>=0)return!1;let o=t.x,a=e.x,c=r.x,u=t.y,d=e.y,f=r.y,p=Math.min(o,a,c),m=Math.min(u,d,f),_=Math.max(o,a,c),v=Math.max(u,d,f),b=r.next;for(;b!==t;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=v&&Bs(o,u,a,d,c,f,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Qg(n,t,e,r){let o=n.prev,a=n,c=n.next;if(He(o,a,c)>=0)return!1;let u=o.x,d=a.x,f=c.x,p=o.y,m=a.y,_=c.y,v=Math.min(u,d,f),b=Math.min(p,m,_),C=Math.max(u,d,f),y=Math.max(p,m,_),x=Vc(v,b,t,e,r),D=Vc(C,y,t,e,r),R=n.prevZ,A=n.nextZ;for(;R&&R.z>=x&&A&&A.z<=D;){if(R.x>=v&&R.x<=C&&R.y>=b&&R.y<=y&&R!==o&&R!==c&&Bs(u,p,d,m,f,_,R.x,R.y)&&He(R.prev,R,R.next)>=0||(R=R.prevZ,A.x>=v&&A.x<=C&&A.y>=b&&A.y<=y&&A!==o&&A!==c&&Bs(u,p,d,m,f,_,A.x,A.y)&&He(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;R&&R.z>=x;){if(R.x>=v&&R.x<=C&&R.y>=b&&R.y<=y&&R!==o&&R!==c&&Bs(u,p,d,m,f,_,R.x,R.y)&&He(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;A&&A.z<=D;){if(A.x>=v&&A.x<=C&&A.y>=b&&A.y<=y&&A!==o&&A!==c&&Bs(u,p,d,m,f,_,A.x,A.y)&&He(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function tx(n,t){let e=n;do{let r=e.prev,o=e.next.next;!ss(r,o)&&cp(r,e,e.next,o)&&io(r,o)&&io(o,r)&&(t.push(r.i,e.i,o.i),no(e),no(e.next),e=n=o),e=e.next}while(e!==n);return xr(e)}function ex(n,t,e,r,o,a){let c=n;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&ux(c,u)){let d=up(c,u);c=xr(c,c.next),d=xr(d,d.next),eo(c,t,e,r,o,a,0),eo(d,t,e,r,o,a,0);return}u=u.next}c=c.next}while(c!==n)}function ix(n,t,e,r){let o=[];for(let a=0,c=t.length;a<c;a++){let u=t[a]*r,d=a<c-1?t[a+1]*r:n.length,f=ap(n,u,d,r,!1);f===f.next&&(f.steiner=!0),o.push(cx(f))}o.sort(nx);for(let a=0;a<o.length;a++)e=rx(o[a],e);return e}function nx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=r-o}return e}function rx(n,t){let e=sx(n,t);if(!e)return t;let r=up(e,n);return xr(r,r.next),xr(e,e.next)}function sx(n,t){let e=t,r=n.x,o=n.y,a=-1/0,c;if(ss(n,e))return e;do{if(ss(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let m=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>a&&(a=m,c=e.x<e.next.x?e:e.next,m===r))return c}e=e.next}while(e!==t);if(!c)return null;let u=c,d=c.x,f=c.y,p=1/0;e=c;do{if(r>=e.x&&e.x>=d&&r!==e.x&&lp(o<f?r:a,o,d,f,o<f?a:r,o,e.x,e.y)){let m=Math.abs(o-e.y)/(r-e.x);io(e,n)&&(m<p||m===p&&(e.x>c.x||e.x===c.x&&ox(c,e)))&&(c=e,p=m)}e=e.next}while(e!==u);return c}function ox(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function ax(n,t,e,r){let o=n;do o.z===0&&(o.z=Vc(o.x,o.y,t,e,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,lx(o)}function lx(n){let t,e=1;do{let r=n,o;n=null;let a=null;for(t=0;r;){t++;let c=r,u=0;for(let f=0;f<e&&(u++,c=c.nextZ,!!c);f++);let d=e;for(;u>0||d>0&&c;)u!==0&&(d===0||!c||r.z<=c.z)?(o=r,r=r.nextZ,u--):(o=c,c=c.nextZ,d--),a?a.nextZ=o:n=o,o.prevZ=a,a=o;r=c}a.nextZ=null,e*=2}while(t>1);return n}function Vc(n,t,e,r,o){return n=(n-e)*o|0,t=(t-r)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lp(n,t,e,r,o,a,c,u){return(o-c)*(t-u)>=(n-c)*(a-u)&&(n-c)*(r-u)>=(e-c)*(t-u)&&(e-c)*(a-u)>=(o-c)*(r-u)}function Bs(n,t,e,r,o,a,c,u){return!(n===c&&t===u)&&lp(n,t,e,r,o,a,c,u)}function ux(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hx(n,t)&&(io(n,t)&&io(t,n)&&fx(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||ss(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ss(n,t){return n.x===t.x&&n.y===t.y}function cp(n,t,e,r){let o=ra(He(n,t,e)),a=ra(He(n,t,r)),c=ra(He(e,r,n)),u=ra(He(e,r,t));return!!(o!==a&&c!==u||o===0&&na(n,e,t)||a===0&&na(n,r,t)||c===0&&na(e,n,r)||u===0&&na(e,t,r))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ra(n){return n>0?1:n<0?-1:0}function hx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function fx(n,t){let e=n,r=!1,o=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&o<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==n);return r}function up(n,t){let e=Gc(n.i,n.x,n.y),r=Gc(t.i,t.x,t.y),o=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,r.next=e,e.prev=r,a.next=r,r.prev=a,r}function cd(n,t,e,r){let o=Gc(n,t,e);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dx(n,t,e,r){let o=0;for(let a=t,c=e-r;a<e;a+=r)o+=(n[c]-n[a])*(n[a+1]+n[c+1]),c=a;return o}var Wc=class{static triangulate(t,e,r=2){return $g(t,e,r)}},os=class n{static area(t){let e=t.length,r=0;for(let o=e-1,a=0;a<e;o=a++)r+=t[o].x*t[a].y-t[a].x*t[o].y;return r*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let r=[],o=[],a=[];ud(t),hd(r,t);let c=t.length;e.forEach(ud);for(let d=0;d<e.length;d++)o.push(c),c+=e[d].length,hd(r,e[d]);let u=Wc.triangulate(r,o);for(let d=0;d<u.length;d+=3)a.push(u.slice(d,d+3));return a}};function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _r=class n extends Ui{constructor(t=1,e=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:o};let a=t/2,c=e/2,u=Math.floor(r),d=Math.floor(o),f=u+1,p=d+1,m=t/u,_=e/d,v=[],b=[],C=[],y=[];for(let x=0;x<p;x++){let D=x*_-c;for(let R=0;R<f;R++){let A=R*m-a;b.push(A,-D,0),C.push(0,0,1),y.push(R/u),y.push(1-x/d)}}for(let x=0;x<d;x++)for(let D=0;D<u;D++){let R=D+f*x,A=D+f*(x+1),N=D+1+f*(x+1),U=D+1+f*x;v.push(R,A,U),v.push(A,N,U)}this.setIndex(v),this.setAttribute("position",new ai(b,3)),this.setAttribute("normal",new ai(C,3)),this.setAttribute("uv",new ai(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ro=class extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vr=class extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xa=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(t,e,r,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,o=e[r],a=e[r-1];i:{t:{let c;e:{n:if(!(t<o)){for(let u=r+2;;){if(o===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===u)break;if(a=o,o=e[++r],t<o)break t}c=e.length;break e}if(!(t>=a)){let u=e[1];t<u&&(r=2,a=u);for(let d=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(o=a,a=e[--r-1],t>=a)break t}c=r,r=0;break e}break i}for(;r<c;){let u=r+c>>>1;t<e[u]?c=u:r=u+1}if(o=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,o)}return this.interpolate_(r,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o;for(let c=0;c!==o;++c)e[c]=r[a+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends yr{constructor(t,e,r,o){super(t,e,r,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,r){let o=this.parameterPositions,a=t-2,c=t+1,u=o[a],d=o[c];if(u===void 0)switch(this.getSettings_().endingStart){case Bc:a=t,u=2*e-r;break;case kc:a=o.length-2,u=e+o[a]-o[a+1];break;default:a=t,u=r}if(d===void 0)switch(this.getSettings_().endingEnd){case Bc:c=t,d=2*r-e;break;case kc:c=1,d=r+o[1]-o[0];break;default:c=t-1,d=e}let f=(r-e)*.5,p=this.valueSize;this._weightPrev=f/(e-u),this._weightNext=f/(d-r),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=t*u,f=d-u,p=this._offsetPrev,m=this._offsetNext,_=this._weightPrev,v=this._weightNext,b=(r-e)/(o-e),C=b*b,y=C*b,x=-_*y+2*_*C-_*b,D=(1+_)*y+(-1.5-2*_)*C+(-.5+_)*b+1,R=(-1-v)*y+(1.5+v)*C+.5*b,A=v*y-v*C;for(let N=0;N!==u;++N)a[N]=x*c[p+N]+D*c[f+N]+R*c[d+N]+A*c[m+N];return a}},ya=class extends yr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=t*u,f=d-u,p=(r-e)/(o-e),m=1-p;for(let _=0;_!==u;++_)a[_]=c[f+_]*m+c[d+_]*p;return a}},ba=class extends yr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t){return this.copySampleValue_(t-1)}},wi=class{constructor(t,e,r,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(r.interpolation=o)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]*=t}return this}trim(t,e){let r=this.times,o=r.length,a=0,c=o-1;for(;a!==o&&r[a]<t;)++a;for(;c!==-1&&r[c]>e;)--c;if(++c,a!==0||c!==o){a>=c&&(c=Math.max(c,1),a=c-1);let u=this.getValueSize();this.times=r.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,o=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let u=0;u!==a;u++){let d=r[u];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,d),t=!1;break}if(c!==null&&c>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,d,c),t=!1;break}c=d}if(o!==void 0&&px(o))for(let u=0,d=o.length;u!==d;++u){let f=o[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===oa,a=t.length-1,c=1;for(let u=1;u<a;++u){let d=!1,f=t[u],p=t[u+1];if(f!==p&&(u!==1||f!==t[0]))if(o)d=!0;else{let m=u*r,_=m-r,v=m+r;for(let b=0;b!==r;++b){let C=e[m+b];if(C!==e[_+b]||C!==e[v+b]){d=!0;break}}}if(d){if(u!==c){t[c]=t[u];let m=u*r,_=c*r;for(let v=0;v!==r;++v)e[_+v]=e[m+v]}++c}}if(a>0){t[c]=t[a];for(let u=a*r,d=c*r,f=0;f!==r;++f)e[d+f]=e[u+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,o=new r(this.name,t,e);return o.createInterpolant=this.createInterpolant,o}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=ha;var Vn=class extends wi{constructor(t,e,r){super(t,e,r)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Hs;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends wi{constructor(t,e,r,o){super(t,e,r,o)}};Ma.prototype.ValueTypeName="color";var Sa=class extends wi{constructor(t,e,r,o){super(t,e,r,o)}};Sa.prototype.ValueTypeName="number";var wa=class extends yr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(r-e)/(o-e),f=t*u;for(let p=f+u;f!==p;f+=4)Ii.slerpFlat(a,0,c,f-u,c,f,d);return a}},so=class extends wi{constructor(t,e,r,o){super(t,e,r,o)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends wi{constructor(t,e,r){super(t,e,r)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Hs;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends wi{constructor(t,e,r,o){super(t,e,r,o)}};Ta.prototype.ValueTypeName="vector";var Aa=class{constructor(t,e,r){let o=this,a=!1,c=0,u=0,d,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){u++,a===!1&&o.onStart!==void 0&&o.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,o.onProgress!==void 0&&o.onProgress(p,c,u),c===u&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(p){o.onError!==void 0&&o.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,m){return f.push(p,m),this},this.removeHandler=function(p){let m=f.indexOf(p);return m!==-1&&f.splice(m,2),this},this.getHandler=function(p){for(let m=0,_=f.length;m<_;m+=2){let v=f[m],b=f[m+1];if(v.global&&(v.lastIndex=0),v.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hp=new Aa,Ea=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(o,a){r.load(t,o,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends li{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ao=class extends oo{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nc=new Be,fd=new j,dd=new j,Xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var br=class extends Js{constructor(t=-1,e=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=r-t,c=r+t,u=o+e,d=o-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends Xc{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ca=class extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mu="\\[\\]\\.:\\/",mx=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",gx="[^"+mu.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",gu),_x=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),bx=new RegExp("^"+xx+_x+vx+yx+"$"),Mx=["material","materials","bones","map"],qc=class{constructor(t,e,r){let o=r||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=r.length;o!==a;++o)r[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Ue=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=r.nodeName.substring(o+1);Mx.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let c=0;c<a.length;c++){let u=a[c];if(u.name===e||u.uuid===e)return u;let d=r(u.children);if(d)return d}return null},o=r(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)t[e++]=r[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,o=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let f=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[o];if(c===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+o+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=qc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wb=new Float32Array(1);var pd=new Be,co=class{constructor(t,e,r=0,o=1/0){this.ray=new gr(t,e),this.near=r,this.far=o,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(t,e=!0,r=[]){return Yc(t,this,r,e),r.sort(md),r}intersectObjects(t,e=!0,r=[]){for(let o=0,a=t.length;o<a;o++)Yc(t[o],this,r,e);return r.sort(md),r}};function md(n,t){return n.distance-t.distance}function Yc(n,t,e,r){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&r===!0){let a=n.children;for(let c=0,u=a.length;c<u;c++)Yc(a[c],t,e,!0)}}var Wn=class{constructor(t=1,e=0,r=0){this.radius=t,this.phi=e,this.theta=r}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uo=class extends tn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function xu(n,t,e,r){let o=Sx(r);switch(e){case su:return n*t;case au:return n*t/o.components*o.byteLength;case Ga:return n*t/o.components*o.byteLength;case lu:return n*t*2/o.components*o.byteLength;case Wa:return n*t*2/o.components*o.byteLength;case ou:return n*t*3/o.components*o.byteLength;case Oi:return n*t*4/o.components*o.byteLength;case Xa:return n*t*4/o.components*o.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ja:return Math.max(n,16)*Math.max(t,8)/4;case Za:case Ya:return Math.max(n,8)*Math.max(t,8)/2;case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gl:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(n){switch(n){case Ji:case eu:return{byteLength:1,components:1};case as:case iu:case ls:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Yn:case za:case rn:return{byteLength:4,components:1};case nu:case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Op(){let n=null,t=!1,e=null,r=null;function o(a,c){e(a,c),r=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Tx(n){let t=new WeakMap;function e(u,d){let f=u.array,p=u.usage,m=f.byteLength,_=n.createBuffer();n.bindBuffer(d,_),n.bufferData(d,f,p),u.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=n.HALF_FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?v=n.HALF_FLOAT:v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,d,f){let p=d.array,m=d.updateRanges;if(n.bindBuffer(f,u),m.length===0)n.bufferSubData(f,0,p);else{m.sort((v,b)=>v.start-b.start);let _=0;for(let v=1;v<m.length;v++){let b=m[_],C=m[v];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++_,m[_]=C)}m.length=_+1;for(let v=0,b=m.length;v<b;v++){let C=m[v];n.bufferSubData(f,C.start*p.BYTES_PER_ELEMENT,p,C.start,C.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(n.deleteBuffer(d.buffer),t.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let p=t.get(u);(!p||p.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=t.get(u);if(f===void 0)t.set(u,e(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,u,d),f.version=u.version}}return{get:o,remove:a,update:c}}var Ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,Kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,w_=`struct PhysicalMaterial {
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
}`,T_=`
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Ax,alphahash_pars_fragment:Ex,alphamap_fragment:Cx,alphamap_pars_fragment:Px,alphatest_fragment:Rx,alphatest_pars_fragment:Lx,aomap_fragment:Ix,aomap_pars_fragment:Dx,batching_pars_vertex:Ux,batching_vertex:Ox,begin_vertex:Nx,beginnormal_vertex:Fx,bsdfs:Bx,iridescence_fragment:kx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:Zx,color_pars_vertex:qx,color_vertex:Yx,common:Jx,cube_uv_reflection_fragment:Kx,defaultnormal_vertex:$x,displacementmap_pars_vertex:jx,displacementmap_vertex:Qx,emissivemap_fragment:t_,emissivemap_pars_fragment:e_,colorspace_fragment:i_,colorspace_pars_fragment:n_,envmap_fragment:r_,envmap_common_pars_fragment:s_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:__,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:u_,fog_fragment:h_,fog_pars_fragment:f_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:x_,lights_toon_fragment:v_,lights_toon_pars_fragment:y_,lights_phong_fragment:b_,lights_phong_pars_fragment:M_,lights_physical_fragment:S_,lights_physical_pars_fragment:w_,lights_fragment_begin:T_,lights_fragment_maps:A_,lights_fragment_end:E_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:L_,map_fragment:I_,map_pars_fragment:D_,map_particle_fragment:U_,map_particle_pars_fragment:O_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:F_,morphinstance_vertex:B_,morphcolor_vertex:k_,morphnormal_vertex:z_,morphtarget_pars_vertex:H_,morphtarget_vertex:V_,normal_fragment_begin:G_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:Z_,normal_vertex:q_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:j_,opaque_fragment:Q_,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:i0,dithering_fragment:n0,dithering_pars_fragment:r0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:u0,skinbase_vertex:h0,skinning_pars_vertex:f0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:_0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:b0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:w0,background_vert:T0,background_frag:A0,backgroundCube_vert:E0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:R0,depth_vert:L0,depth_frag:I0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:O0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:B0,meshbasic_vert:k0,meshbasic_frag:z0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:Z0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:$0,meshtoon_frag:j0,points_vert:Q0,points_frag:tv,shadow_vert:ev,shadow_frag:iv,sprite_vert:nv,sprite_frag:rv},Pt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},sn={basic:{uniforms:ci([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:ci([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:ci([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:ci([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:ci([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:ci([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:ci([Pt.points,Pt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:ci([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:ci([Pt.common,Pt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:ci([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:ci([Pt.sprite,Pt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:ci([Pt.common,Pt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:ci([Pt.lights,Pt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};sn.physical={uniforms:ci([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var bl={r:0,b:0,g:0},Tr=new Di,sv=new Be;function ov(n,t,e,r,o,a,c){let u=new fe(0),d=a===!0?0:1,f,p,m=null,_=0,v=null;function b(R){let A=R.isScene===!0?R.background:null;return A&&A.isTexture&&(A=(R.backgroundBlurriness>0?e:t).get(A)),A}function C(R){let A=!1,N=b(R);N===null?x(u,d):N&&N.isColor&&(x(N,1),A=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?r.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(n.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,A){let N=b(A);N&&(N.isCubeTexture||N.mapping===ho)?(p===void 0&&(p=new ri(new is(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:wr(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Tr.copy(A.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),p.material.uniforms.envMap.value=N,p.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Tr)),p.material.toneMapped=_e.getTransfer(N.colorSpace)!==Ae,(m!==N||_!==N.version||v!==n.toneMapping)&&(p.material.needsUpdate=!0,m=N,_=N.version,v=n.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):N&&N.isTexture&&(f===void 0&&(f=new ri(new _r(2,2),new Yi({name:"BackgroundMaterial",uniforms:wr(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=N,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.toneMapped=_e.getTransfer(N.colorSpace)!==Ae,N.matrixAutoUpdate===!0&&N.updateMatrix(),f.material.uniforms.uvTransform.value.copy(N.matrix),(m!==N||_!==N.version||v!==n.toneMapping)&&(f.material.needsUpdate=!0,m=N,_=N.version,v=n.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null))}function x(R,A){R.getRGB(bl,pu(n)),r.buffers.color.setClear(bl.r,bl.g,bl.b,A,c)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return u},setClearColor:function(R,A=1){u.set(R),d=A,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,x(u,d)},render:C,addToRenderList:y,dispose:D}}function av(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=_(null),a=o,c=!1;function u(T,F,W,$,J){let st=!1,X=m($,W,F);a!==X&&(a=X,f(a.object)),st=v(T,$,W,J),st&&b(T,$,W,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(st||c)&&(c=!1,A(T,F,W,$),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function d(){return n.createVertexArray()}function f(T){return n.bindVertexArray(T)}function p(T){return n.deleteVertexArray(T)}function m(T,F,W){let $=W.wireframe===!0,J=r[T.id];J===void 0&&(J={},r[T.id]=J);let st=J[F.id];st===void 0&&(st={},J[F.id]=st);let X=st[$];return X===void 0&&(X=_(d()),st[$]=X),X}function _(T){let F=[],W=[],$=[];for(let J=0;J<e;J++)F[J]=0,W[J]=0,$[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:$,object:T,attributes:{},index:null}}function v(T,F,W,$){let J=a.attributes,st=F.attributes,X=0,xt=W.getAttributes();for(let H in xt)if(xt[H].location>=0){let bt=J[H],Tt=st[H];if(Tt===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(Tt=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(Tt=T.instanceColor)),bt===void 0||bt.attribute!==Tt||Tt&&bt.data!==Tt.data)return!0;X++}return a.attributesNum!==X||a.index!==$}function b(T,F,W,$){let J={},st=F.attributes,X=0,xt=W.getAttributes();for(let H in xt)if(xt[H].location>=0){let bt=st[H];bt===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(bt=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(bt=T.instanceColor));let Tt={};Tt.attribute=bt,bt&&bt.data&&(Tt.data=bt.data),J[H]=Tt,X++}a.attributes=J,a.attributesNum=X,a.index=$}function C(){let T=a.newAttributes;for(let F=0,W=T.length;F<W;F++)T[F]=0}function y(T){x(T,0)}function x(T,F){let W=a.newAttributes,$=a.enabledAttributes,J=a.attributeDivisors;W[T]=1,$[T]===0&&(n.enableVertexAttribArray(T),$[T]=1),J[T]!==F&&(n.vertexAttribDivisor(T,F),J[T]=F)}function D(){let T=a.newAttributes,F=a.enabledAttributes;for(let W=0,$=F.length;W<$;W++)F[W]!==T[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function R(T,F,W,$,J,st,X){X===!0?n.vertexAttribIPointer(T,F,W,J,st):n.vertexAttribPointer(T,F,W,$,J,st)}function A(T,F,W,$){C();let J=$.attributes,st=W.getAttributes(),X=F.defaultAttributeValues;for(let xt in st){let H=st[xt];if(H.location>=0){let ht=J[xt];if(ht===void 0&&(xt==="instanceMatrix"&&T.instanceMatrix&&(ht=T.instanceMatrix),xt==="instanceColor"&&T.instanceColor&&(ht=T.instanceColor)),ht!==void 0){let bt=ht.normalized,Tt=ht.itemSize,Ht=t.get(ht);if(Ht===void 0)continue;let Nt=Ht.buffer,Ct=Ht.type,$t=Ht.bytesPerElement,nt=Ct===n.INT||Ct===n.UNSIGNED_INT||ht.gpuType===za;if(ht.isInterleavedBufferAttribute){let ct=ht.data,Lt=ct.stride,qt=ht.offset;if(ct.isInstancedInterleavedBuffer){for(let At=0;At<H.locationSize;At++)x(H.location+At,ct.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let At=0;At<H.locationSize;At++)y(H.location+At);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let At=0;At<H.locationSize;At++)R(H.location+At,Tt/H.locationSize,Ct,bt,Lt*$t,(qt+Tt/H.locationSize*At)*$t,nt)}else{if(ht.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)x(H.location+ct,ht.meshPerAttribute);T.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ct=0;ct<H.locationSize;ct++)y(H.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let ct=0;ct<H.locationSize;ct++)R(H.location+ct,Tt/H.locationSize,Ct,bt,Tt*$t,Tt/H.locationSize*ct*$t,nt)}}else if(X!==void 0){let bt=X[xt];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(H.location,bt);break;case 3:n.vertexAttrib3fv(H.location,bt);break;case 4:n.vertexAttrib4fv(H.location,bt);break;default:n.vertexAttrib1fv(H.location,bt)}}}}D()}function N(){z();for(let T in r){let F=r[T];for(let W in F){let $=F[W];for(let J in $)p($[J].object),delete $[J];delete F[W]}delete r[T]}}function U(T){if(r[T.id]===void 0)return;let F=r[T.id];for(let W in F){let $=F[W];for(let J in $)p($[J].object),delete $[J];delete F[W]}delete r[T.id]}function P(T){for(let F in r){let W=r[F];if(W[T.id]===void 0)continue;let $=W[T.id];for(let J in $)p($[J].object),delete $[J];delete W[T.id]}}function z(){w(),c=!0,a!==o&&(a=o,f(a.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:z,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:y,disableUnusedAttributes:D}}function lv(n,t,e){let r;function o(f){r=f}function a(f,p){n.drawArrays(r,f,p),e.update(p,r,1)}function c(f,p,m){m!==0&&(n.drawArraysInstanced(r,f,p,m),e.update(p,r,m))}function u(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,m);let v=0;for(let b=0;b<m;b++)v+=p[b];e.update(v,r,1)}function d(f,p,m,_){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let b=0;b<f.length;b++)c(f[b],p[b],_[b]);else{v.multiDrawArraysInstancedWEBGL(r,f,0,p,0,_,0,m);let b=0;for(let C=0;C<m;C++)b+=p[C]*_[C];e.update(b,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function cv(n,t,e,r){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(P){return!(P!==Oi&&r.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(P){let z=P===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ji&&r.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==rn&&!z)}function d(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=d(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let m=e.logarithmicDepthBuffer===!0,_=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=b>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:D,maxVaryings:R,maxFragmentUniforms:A,vertexTextures:N,maxSamples:U}}function uv(n){let t=this,e=null,r=0,o=!1,a=!1,c=new Ri,u=new le,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){let v=m.length!==0||_||r!==0||o;return o=_,r=m.length,v},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,_){e=p(m,_,0)},this.setState=function(m,_,v){let b=m.clippingPlanes,C=m.clipIntersection,y=m.clipShadows,x=n.get(m);if(!o||b===null||b.length===0||a&&!y)a?p(null):f();else{let D=a?0:r,R=D*4,A=x.clippingState||null;d.value=A,A=p(b,_,R,v);for(let N=0;N!==R;++N)A[N]=e[N];x.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=D}};function f(){d.value!==e&&(d.value=e,d.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,_,v,b){let C=m!==null?m.length:0,y=null;if(C!==0){if(y=d.value,b!==!0||y===null){let x=v+C*4,D=_.matrixWorldInverse;u.getNormalMatrix(D),(y===null||y.length<x)&&(y=new Float32Array(x));for(let R=0,A=v;R!==C;++R,A+=4)c.copy(m[R]).applyMatrix4(D,u),c.normal.toArray(y,A),y[A+3]=c.constant}d.value=y,d.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,y}}function hv(n){let t=new WeakMap;function e(c,u){return u===Fa?c.mapping=Mr:u===Ba&&(c.mapping=Sr),c}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===Fa||u===Ba)if(t.has(c)){let d=t.get(c).texture;return e(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let f=new ga(d.height);return f.fromEquirectangularTexture(n,c),t.set(c,f),c.addEventListener("dispose",o),e(f.texture,c.mapping)}else return null}}return c}function o(c){let u=c.target;u.removeEventListener("dispose",o);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ds=4,fp=[.125,.215,.35,.446,.526,.582],Cr=20,_u=new br,dp=new fe,vu=null,yu=0,bu=0,Mu=!1,Er=(1+Math.sqrt(5))/2,fs=1/Er,pp=[new j(-Er,fs,0),new j(Er,fs,0),new j(-fs,0,Er),new j(fs,0,Er),new j(0,Er,-fs),new j(0,Er,fs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],fv=new j,wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,o=100,a={}){let{size:c=256,position:u=fv}=a;vu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,r,o,d,u),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vu,yu,bu),this._renderer.xr.enabled=Mu,t.scissorTest=!1,Ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vu=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:ls,format:Oi,colorSpace:mr,depthBuffer:!1},o=mp(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dv(a)),this._blurMaterial=pv(a,t,e)}return o}_compileMaterial(t){let e=new ri(this._lodPlanes[0],t);this._renderer.compile(e,_u)}_sceneToCubeUV(t,e,r,o,a){let d=new xi(90,1,e,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,v=m.toneMapping;m.getClearColor(dp),m.toneMapping=wn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(o),m.clearDepth(),m.setRenderTarget(null));let C=new Zs({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),y=new ri(new is,C),x=!1,D=t.background;D?D.isColor&&(C.color.copy(D),t.background=null,x=!0):(C.color.copy(dp),x=!0);for(let R=0;R<6;R++){let A=R%3;A===0?(d.up.set(0,f[R],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[R],a.y,a.z)):A===1?(d.up.set(0,0,f[R]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[R],a.z)):(d.up.set(0,f[R],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[R]));let N=this._cubeSize;Ml(o,A*N,R>2?N:0,N,N),m.setRenderTarget(o),x&&m.render(y,d),m.render(t,d)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=v,m.autoClear=_,t.background=D}_textureToCubeUV(t,e){let r=this._renderer,o=t.mapping===Mr||t.mapping===Sr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let a=o?this._cubemapMaterial:this._equirectMaterial,c=new ri(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=t;let d=this._cubeSize;Ml(e,0,0,3*d,2*d),r.setRenderTarget(e),r.render(c,_u)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=pp[(o-a-1)%pp.length];this._blur(t,a-1,a,c,u)}e.autoClear=r}_blur(t,e,r,o,a){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,r,o,"latitudinal",a),this._halfBlur(c,t,r,r,o,"longitudinal",a)}_halfBlur(t,e,r,o,a,c,u){let d=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new ri(this._lodPlanes[o],f),_=f.uniforms,v=this._sizeLods[r]-1,b=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Cr-1),C=a/b,y=isFinite(a)?1+Math.floor(p*C):Cr;y>Cr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Cr}`);let x=[],D=0;for(let P=0;P<Cr;++P){let z=P/C,w=Math.exp(-z*z/2);x.push(w),P===0?D+=w:P<y&&(D+=2*w)}for(let P=0;P<x.length;P++)x[P]=x[P]/D;_.envMap.value=t.texture,_.samples.value=y,_.weights.value=x,_.latitudinal.value=c==="latitudinal",u&&(_.poleAxis.value=u);let{_lodMax:R}=this;_.dTheta.value=b,_.mipInt.value=R-r;let A=this._sizeLods[o],N=3*A*(o>R-ds?o-R+ds:0),U=4*(this._cubeSize-A);Ml(e,N,U,3*A,2*A),d.setRenderTarget(e),d.render(m,_u)}};function dv(n){let t=[],e=[],r=[],o=n,a=n-ds+1+fp.length;for(let c=0;c<a;c++){let u=Math.pow(2,o);e.push(u);let d=1/u;c>n-ds?d=fp[c-n+ds-1]:c===0&&(d=0),r.push(d);let f=1/(u-2),p=-f,m=1+f,_=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,b=6,C=3,y=2,x=1,D=new Float32Array(C*b*v),R=new Float32Array(y*b*v),A=new Float32Array(x*b*v);for(let U=0;U<v;U++){let P=U%3*2/3-1,z=U>2?0:-1,w=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];D.set(w,C*b*U),R.set(_,y*b*U);let T=[U,U,U,U,U,U];A.set(T,x*b*U)}let N=new Ui;N.setAttribute("position",new Si(D,C)),N.setAttribute("uv",new Si(R,y)),N.setAttribute("faceIndex",new Si(A,x)),t.push(N),o>ds&&o--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function mp(n,t,e){let r=new en(n,t,e);return r.texture.mapping=ho,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ml(n,t,e,r,o){n.viewport.set(t,e,r,o),n.scissor.set(t,e,r,o)}function pv(n,t,e){let r=new Float32Array(Cr),o=new j(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function gp(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function xp(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function mv(n){let t=new WeakMap,e=null;function r(u){if(u&&u.isTexture){let d=u.mapping,f=d===Fa||d===Ba,p=d===Mr||d===Sr;if(f||p){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return e===null&&(e=new wl(n)),m=f?e.fromEquirectangular(u,m):e.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return f&&v&&v.height>0||p&&v&&o(v)?(e===null&&(e=new wl(n)),m=f?e.fromEquirectangular(u):e.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",a),m.texture):null}}}return u}function o(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f}function a(u){let d=u.target;d.removeEventListener("dispose",a);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:c}}function gv(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return t[r]=o,o}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let o=e(r);return o===null&&jr("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function xv(n,t,e,r){let o={},a=new WeakMap;function c(m){let _=m.target;_.index!==null&&t.remove(_.index);for(let b in _.attributes)t.remove(_.attributes[b]);_.removeEventListener("dispose",c),delete o[_.id];let v=a.get(_);v&&(t.remove(v),a.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(m,_){return o[_.id]===!0||(_.addEventListener("dispose",c),o[_.id]=!0,e.memory.geometries++),_}function d(m){let _=m.attributes;for(let v in _)t.update(_[v],n.ARRAY_BUFFER)}function f(m){let _=[],v=m.index,b=m.attributes.position,C=0;if(v!==null){let D=v.array;C=v.version;for(let R=0,A=D.length;R<A;R+=3){let N=D[R+0],U=D[R+1],P=D[R+2];_.push(N,U,U,P,P,N)}}else if(b!==void 0){let D=b.array;C=b.version;for(let R=0,A=D.length/3-1;R<A;R+=3){let N=R+0,U=R+1,P=R+2;_.push(N,U,U,P,P,N)}}else return;let y=new(du(_)?Ys:qs)(_,1);y.version=C;let x=a.get(m);x&&t.remove(x),a.set(m,y)}function p(m){let _=a.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return a.get(m)}return{get:u,update:d,getWireframeAttribute:p}}function _v(n,t,e){let r;function o(_){r=_}let a,c;function u(_){a=_.type,c=_.bytesPerElement}function d(_,v){n.drawElements(r,v,a,_*c),e.update(v,r,1)}function f(_,v,b){b!==0&&(n.drawElementsInstanced(r,v,a,_*c,b),e.update(v,r,b))}function p(_,v,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,a,_,0,b);let y=0;for(let x=0;x<b;x++)y+=v[x];e.update(y,r,1)}function m(_,v,b,C){if(b===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<_.length;x++)f(_[x]/c,v[x],C[x]);else{y.multiDrawElementsInstancedWEBGL(r,v,0,a,_,0,C,0,b);let x=0;for(let D=0;D<b;D++)x+=v[D]*C[D];e.update(x,r,1)}}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function vv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=u*(a/3);break;case n.LINES:e.lines+=u*(a/2);break;case n.LINE_STRIP:e.lines+=u*(a-1);break;case n.LINE_LOOP:e.lines+=u*a;break;case n.POINTS:e.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:r}}function yv(n,t,e){let r=new WeakMap,o=new Ve;function a(c,u,d){let f=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0,_=r.get(u);if(_===void 0||_.count!==m){let w=function(){P.dispose(),r.delete(u),u.removeEventListener("dispose",w)};_!==void 0&&_.texture.dispose();let v=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],x=u.morphAttributes.normal||[],D=u.morphAttributes.color||[],R=0;v===!0&&(R=1),b===!0&&(R=2),C===!0&&(R=3);let A=u.attributes.position.count*R,N=1;A>t.maxTextureSize&&(N=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let U=new Float32Array(A*N*4*m),P=new Xs(U,A,N,m);P.type=rn,P.needsUpdate=!0;let z=R*4;for(let T=0;T<m;T++){let F=y[T],W=x[T],$=D[T],J=A*N*4*T;for(let st=0;st<F.count;st++){let X=st*z;v===!0&&(o.fromBufferAttribute(F,st),U[J+X+0]=o.x,U[J+X+1]=o.y,U[J+X+2]=o.z,U[J+X+3]=0),b===!0&&(o.fromBufferAttribute(W,st),U[J+X+4]=o.x,U[J+X+5]=o.y,U[J+X+6]=o.z,U[J+X+7]=0),C===!0&&(o.fromBufferAttribute($,st),U[J+X+8]=o.x,U[J+X+9]=o.y,U[J+X+10]=o.z,U[J+X+11]=$.itemSize===4?o.w:1)}}_={count:m,texture:P,size:new re(A,N)},r.set(u,_),u.addEventListener("dispose",w)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let v=0;for(let C=0;C<f.length;C++)v+=f[C];let b=u.morphTargetsRelative?1:1-v;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:a}}function bv(n,t,e,r){let o=new WeakMap;function a(d){let f=r.render.frame,p=d.geometry,m=t.get(d,p);if(o.get(m)!==f&&(t.update(m),o.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==f&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,f))),d.isSkinnedMesh){let _=d.skeleton;o.get(_)!==f&&(_.update(),o.set(_,f))}return m}function c(){o=new WeakMap}function u(d){let f=d.target;f.removeEventListener("dispose",u),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:c}}var Np=new _i,_p=new Qs(1,1),Fp=new Xs,Bp=new pa,kp=new Ks,vp=[],yp=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function ms(n,t,e){let r=n[0];if(r<=0||r>0)return n;let o=t*e,a=vp[o];if(a===void 0&&(a=new Float32Array(o),vp[o]=a),t!==0){r.toArray(a,0);for(let c=1,u=0;c!==t;++c)u+=e,n[c].toArray(a,u)}return a}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function Al(n,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function Mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function Av(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,r))return;Sp.set(r),n.uniformMatrix2fv(this.addr,!1,Sp),Je(e,r)}}function Ev(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,r))return;Mp.set(r),n.uniformMatrix3fv(this.addr,!1,Mp),Je(e,r)}}function Cv(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ye(e,r))return;bp.set(r),n.uniformMatrix4fv(this.addr,!1,bp),Je(e,r)}}function Pv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Fv(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?(_p.compareFunction=cu,a=_p):a=Np,e.setTexture2D(t||a,o)}function Bv(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture3D(t||Bp,o)}function kv(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTextureCube(t||kp,o)}function zv(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture2DArray(t||Fp,o)}function Hv(n){switch(n){case 5126:return Mv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Ev;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Rv;case 35668:case 35672:return Lv;case 35669:case 35673:return Iv;case 5125:return Dv;case 36294:return Uv;case 36295:return Ov;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}function Vv(n,t){n.uniform1fv(this.addr,t)}function Gv(n,t){let e=ms(t,this.size,2);n.uniform2fv(this.addr,e)}function Wv(n,t){let e=ms(t,this.size,3);n.uniform3fv(this.addr,e)}function Xv(n,t){let e=ms(t,this.size,4);n.uniform4fv(this.addr,e)}function Zv(n,t){let e=ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qv(n,t){let e=ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yv(n,t){let e=ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Jv(n,t){n.uniform1iv(this.addr,t)}function Kv(n,t){n.uniform2iv(this.addr,t)}function $v(n,t){n.uniform3iv(this.addr,t)}function jv(n,t){n.uniform4iv(this.addr,t)}function Qv(n,t){n.uniform1uiv(this.addr,t)}function ty(n,t){n.uniform2uiv(this.addr,t)}function ey(n,t){n.uniform3uiv(this.addr,t)}function iy(n,t){n.uniform4uiv(this.addr,t)}function ny(n,t,e){let r=this.cache,o=t.length,a=Al(e,o);Ye(r,a)||(n.uniform1iv(this.addr,a),Je(r,a));for(let c=0;c!==o;++c)e.setTexture2D(t[c]||Np,a[c])}function ry(n,t,e){let r=this.cache,o=t.length,a=Al(e,o);Ye(r,a)||(n.uniform1iv(this.addr,a),Je(r,a));for(let c=0;c!==o;++c)e.setTexture3D(t[c]||Bp,a[c])}function sy(n,t,e){let r=this.cache,o=t.length,a=Al(e,o);Ye(r,a)||(n.uniform1iv(this.addr,a),Je(r,a));for(let c=0;c!==o;++c)e.setTextureCube(t[c]||kp,a[c])}function oy(n,t,e){let r=this.cache,o=t.length,a=Al(e,o);Ye(r,a)||(n.uniform1iv(this.addr,a),Je(r,a));for(let c=0;c!==o;++c)e.setTexture2DArray(t[c]||Fp,a[c])}function ay(n){switch(n){case 5126:return Vv;case 35664:return Gv;case 35665:return Wv;case 35666:return Xv;case 35674:return Zv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return ty;case 36295:return ey;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return oy}}var wu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}},Tu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let o=this.seq;for(let a=0,c=o.length;a!==c;++a){let u=o[a];u.setValue(t,e[u.id],r)}}},Su=/(\w+)(\])?(\[|\.)?/g;function wp(n,t){n.seq.push(t),n.map[t.id]=t}function ly(n,t,e){let r=n.name,o=r.length;for(Su.lastIndex=0;;){let a=Su.exec(r),c=Su.lastIndex,u=a[1],d=a[2]==="]",f=a[3];if(d&&(u=u|0),f===void 0||f==="["&&c+2===o){wp(e,f===void 0?new wu(u,n,t):new Tu(u,n,t));break}else{let m=e.map[u];m===void 0&&(m=new Au(u),wp(e,m)),e=m}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ly(a,c,this)}}setValue(t,e,r,o){let a=this.map[e];a!==void 0&&a.setValue(t,r,o)}setOptional(t,e,r){let o=e[r];o!==void 0&&this.setValue(t,r,o)}static upload(t,e,r,o){for(let a=0,c=e.length;a!==c;++a){let u=e[a],d=r[u.id];d.needsUpdate!==!1&&u.setValue(t,d.value,o)}}static seqWithValue(t,e){let r=[];for(let o=0,a=t.length;o!==a;++o){let c=t[o];c.id in e&&r.push(c)}return r}};function Tp(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var cy=37297,uy=0;function hy(n,t){let e=n.split(`
`),r=[],o=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let c=o;c<a;c++){let u=c+1;r.push(`${u===t?">":" "} ${u}: ${e[c]}`)}return r.join(`
`)}var Ap=new le;function fy(n){_e._getMatrix(Ap,_e.workingColorSpace,n);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Vs:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ep(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let c=/ERROR: 0:(\d+)/.exec(a);if(c){let u=parseInt(c[1]);return e.toUpperCase()+`

`+a+`

`+hy(n.getShaderSource(t),u)}else return a}function dy(n,t){let e=fy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function py(n,t){let e;switch(t){case kd:e="Linear";break;case zd:e="Reinhard";break;case Hd:e="Cineon";break;case Vd:e="ACESFilmic";break;case Wd:e="AgX";break;case Xd:e="Neutral";break;case Gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new j;function my(){_e.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function xy(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function _y(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=n.getActiveAttrib(t,o),c=a.name,u=1;a.type===n.FLOAT_MAT2&&(u=2),a.type===n.FLOAT_MAT3&&(u=3),a.type===n.FLOAT_MAT4&&(u=4),e[c]={type:a.type,location:n.getAttribLocation(t,c),locationSize:u}}return e}function _o(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(vy,by)}var yy=new Map;function by(n,t){let e=ce[t];if(e===void 0){let r=yy.get(t);if(r!==void 0)e=ce[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Eu(e)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(n){return n.replace(My,Sy)}function Sy(n,t,e,r){let o="";for(let a=parseInt(t);a<parseInt(e);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ty(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case Sr:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ay(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ey(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Na:t="ENVMAP_BLENDING_MULTIPLY";break;case Fd:t="ENVMAP_BLENDING_MIX";break;case Bd:t="ENVMAP_BLENDING_ADD";break}return t}function Cy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Py(n,t,e,r){let o=n.getContext(),a=e.defines,c=e.vertexShader,u=e.fragmentShader,d=wy(e),f=Ty(e),p=Ay(e),m=Ey(e),_=Cy(e),v=gy(e),b=xy(a),C=o.createProgram(),y,x,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(_o).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(_o).join(`
`),x.length>0&&(x+=`
`)):(y=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),x=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?ce.tonemapping_pars_fragment:"",e.toneMapping!==wn?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,dy("linearToOutputTexel",e.outputColorSpace),my(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),c=Eu(c),c=Cp(c,e),c=Pp(c,e),u=Eu(u),u=Cp(u,e),u=Pp(u,e),c=Rp(c),u=Rp(u),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let R=D+y+c,A=D+x+u,N=Tp(o,o.VERTEX_SHADER,R),U=Tp(o,o.FRAGMENT_SHADER,A);o.attachShader(C,N),o.attachShader(C,U),e.index0AttributeName!==void 0?o.bindAttribLocation(C,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(C,0,"position"),o.linkProgram(C);function P(F){if(n.debug.checkShaderErrors){let W=o.getProgramInfoLog(C)||"",$=o.getShaderInfoLog(N)||"",J=o.getShaderInfoLog(U)||"",st=W.trim(),X=$.trim(),xt=J.trim(),H=!0,ht=!0;if(o.getProgramParameter(C,o.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,C,N,U);else{let bt=Ep(o,N,"vertex"),Tt=Ep(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(C,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+bt+`
`+Tt)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(X===""||xt==="")&&(ht=!1);ht&&(F.diagnostics={runnable:H,programLog:st,vertexShader:{log:X,prefix:y},fragmentShader:{log:xt,prefix:x}})}o.deleteShader(N),o.deleteShader(U),z=new ps(o,C),w=_y(o,C)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(C,cy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(C),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=N,this.fragmentShader=U,this}var Ry=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,o=this._getShaderStage(e),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(t);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new Pu(t),e.set(t,r)),r}},Pu=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Ly(n,t,e,r,o,a,c){let u=new es,d=new Cu,f=new Set,p=[],m=o.logarithmicDepthBuffer,_=o.vertexTextures,v=o.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return f.add(w),w===0?"uv":`uv${w}`}function y(w,T,F,W,$){let J=W.fog,st=$.geometry,X=w.isMeshStandardMaterial?W.environment:null,xt=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),H=xt&&xt.mapping===ho?xt.image.height:null,ht=b[w.type];w.precision!==null&&(v=o.getMaxPrecision(w.precision),v!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",v,"instead."));let bt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Tt=bt!==void 0?bt.length:0,Ht=0;st.morphAttributes.position!==void 0&&(Ht=1),st.morphAttributes.normal!==void 0&&(Ht=2),st.morphAttributes.color!==void 0&&(Ht=3);let Nt,Ct,$t,nt;if(ht){let ye=sn[ht];Nt=ye.vertexShader,Ct=ye.fragmentShader}else Nt=w.vertexShader,Ct=w.fragmentShader,d.update(w),$t=d.getVertexShaderID(w),nt=d.getFragmentShaderID(w);let ct=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),qt=$.isInstancedMesh===!0,At=$.isBatchedMesh===!0,ne=!!w.map,Te=!!w.matcap,O=!!xt,ge=!!w.aoMap,ee=!!w.lightMap,Jt=!!w.bumpMap,Vt=!!w.normalMap,ve=!!w.displacementMap,Ft=!!w.emissiveMap,se=!!w.metalnessMap,Fe=!!w.roughnessMap,Le=w.anisotropy>0,I=w.clearcoat>0,S=w.dispersion>0,Y=w.iridescence>0,at=w.sheen>0,mt=w.transmission>0,rt=Le&&!!w.anisotropyMap,Gt=I&&!!w.clearcoatMap,Mt=I&&!!w.clearcoatNormalMap,V=I&&!!w.clearcoatRoughnessMap,K=Y&&!!w.iridescenceMap,Q=Y&&!!w.iridescenceThicknessMap,ft=at&&!!w.sheenColorMap,wt=at&&!!w.sheenRoughnessMap,St=!!w.specularMap,dt=!!w.specularColorMap,It=!!w.specularIntensityMap,k=mt&&!!w.transmissionMap,ut=mt&&!!w.thicknessMap,vt=!!w.gradientMap,Et=!!w.alphaMap,_t=w.alphaTest>0,lt=!!w.alphaHash,Bt=!!w.extensions,oe=wn;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Se={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:Ct,defines:w.defines,customVertexShaderID:$t,customFragmentShaderID:nt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:v,batching:At,batchingColor:At&&$._colorsTexture!==null,instancing:qt,instancingColor:qt&&$.instanceColor!==null,instancingMorph:qt&&$.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:mr,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:Te,envMap:O,envMapMode:O&&xt.mapping,envMapCubeUVHeight:H,aoMap:ge,lightMap:ee,bumpMap:Jt,normalMap:Vt,displacementMap:_&&ve,emissiveMap:Ft,normalMapObjectSpace:Vt&&w.normalMapType===Jd,normalMapTangentSpace:Vt&&w.normalMapType===yl,metalnessMap:se,roughnessMap:Fe,anisotropy:Le,anisotropyMap:rt,clearcoat:I,clearcoatMap:Gt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:V,dispersion:S,iridescence:Y,iridescenceMap:K,iridescenceThicknessMap:Q,sheen:at,sheenColorMap:ft,sheenRoughnessMap:wt,specularMap:St,specularColorMap:dt,specularIntensityMap:It,transmission:mt,transmissionMap:k,thicknessMap:ut,gradientMap:vt,opaque:w.transparent===!1&&w.blending===dr&&w.alphaToCoverage===!1,alphaMap:Et,alphaTest:_t,alphaHash:lt,combine:w.combine,mapUv:ne&&C(w.map.channel),aoMapUv:ge&&C(w.aoMap.channel),lightMapUv:ee&&C(w.lightMap.channel),bumpMapUv:Jt&&C(w.bumpMap.channel),normalMapUv:Vt&&C(w.normalMap.channel),displacementMapUv:ve&&C(w.displacementMap.channel),emissiveMapUv:Ft&&C(w.emissiveMap.channel),metalnessMapUv:se&&C(w.metalnessMap.channel),roughnessMapUv:Fe&&C(w.roughnessMap.channel),anisotropyMapUv:rt&&C(w.anisotropyMap.channel),clearcoatMapUv:Gt&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&C(w.sheenRoughnessMap.channel),specularMapUv:St&&C(w.specularMap.channel),specularColorMapUv:dt&&C(w.specularColorMap.channel),specularIntensityMapUv:It&&C(w.specularIntensityMap.channel),transmissionMapUv:k&&C(w.transmissionMap.channel),thicknessMapUv:ut&&C(w.thicknessMap.channel),alphaMapUv:Et&&C(w.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Vt||Le),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!st.attributes.uv&&(ne||Et),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Lt,skinning:$.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ht,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&_e.getTransfer(w.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&_e.getTransfer(w.emissiveMap.colorSpace)===Ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mi,flipSided:w.side===pi,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=f.has(1),Se.vertexUv2s=f.has(2),Se.vertexUv3s=f.has(3),f.clear(),Se}function x(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)T.push(F),T.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(D(T,w),R(T,w),T.push(n.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function D(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function R(w,T){u.disableAll(),T.supportsVertexTextures&&u.enable(0),T.instancing&&u.enable(1),T.instancingColor&&u.enable(2),T.instancingMorph&&u.enable(3),T.matcap&&u.enable(4),T.envMap&&u.enable(5),T.normalMapObjectSpace&&u.enable(6),T.normalMapTangentSpace&&u.enable(7),T.clearcoat&&u.enable(8),T.iridescence&&u.enable(9),T.alphaTest&&u.enable(10),T.vertexColors&&u.enable(11),T.vertexAlphas&&u.enable(12),T.vertexUv1s&&u.enable(13),T.vertexUv2s&&u.enable(14),T.vertexUv3s&&u.enable(15),T.vertexTangents&&u.enable(16),T.anisotropy&&u.enable(17),T.alphaHash&&u.enable(18),T.batching&&u.enable(19),T.dispersion&&u.enable(20),T.batchingColor&&u.enable(21),T.gradientMap&&u.enable(22),w.push(u.mask),u.disableAll(),T.fog&&u.enable(0),T.useFog&&u.enable(1),T.flatShading&&u.enable(2),T.logarithmicDepthBuffer&&u.enable(3),T.reversedDepthBuffer&&u.enable(4),T.skinning&&u.enable(5),T.morphTargets&&u.enable(6),T.morphNormals&&u.enable(7),T.morphColors&&u.enable(8),T.premultipliedAlpha&&u.enable(9),T.shadowMapEnabled&&u.enable(10),T.doubleSided&&u.enable(11),T.flipSided&&u.enable(12),T.useDepthPacking&&u.enable(13),T.dithering&&u.enable(14),T.transmission&&u.enable(15),T.sheen&&u.enable(16),T.opaque&&u.enable(17),T.pointsUvs&&u.enable(18),T.decodeVideoTexture&&u.enable(19),T.decodeVideoTextureEmissive&&u.enable(20),T.alphaToCoverage&&u.enable(21),w.push(u.mask)}function A(w){let T=b[w.type],F;if(T){let W=sn[T];F=op.clone(W.uniforms)}else F=w.uniforms;return F}function N(w,T){let F;for(let W=0,$=p.length;W<$;W++){let J=p[W];if(J.cacheKey===T){F=J,++F.usedTimes;break}}return F===void 0&&(F=new Py(n,T,w,a),p.push(F)),F}function U(w){if(--w.usedTimes===0){let T=p.indexOf(w);p[T]=p[p.length-1],p.pop(),w.destroy()}}function P(w){d.remove(w)}function z(){d.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:A,acquireProgram:N,releaseProgram:U,releaseShaderCache:P,programs:p,dispose:z}}function Iy(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let u=n.get(c);return u===void 0&&(u={},n.set(c,u)),u}function r(c){n.delete(c)}function o(c,u,d){n.get(c)[u]=d}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:o,dispose:a}}function Dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ip(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dp(){let n=[],t=0,e=[],r=[],o=[];function a(){t=0,e.length=0,r.length=0,o.length=0}function c(m,_,v,b,C,y){let x=n[t];return x===void 0?(x={id:m.id,object:m,geometry:_,material:v,groupOrder:b,renderOrder:m.renderOrder,z:C,group:y},n[t]=x):(x.id=m.id,x.object=m,x.geometry=_,x.material=v,x.groupOrder=b,x.renderOrder=m.renderOrder,x.z=C,x.group=y),t++,x}function u(m,_,v,b,C,y){let x=c(m,_,v,b,C,y);v.transmission>0?r.push(x):v.transparent===!0?o.push(x):e.push(x)}function d(m,_,v,b,C,y){let x=c(m,_,v,b,C,y);v.transmission>0?r.unshift(x):v.transparent===!0?o.unshift(x):e.unshift(x)}function f(m,_){e.length>1&&e.sort(m||Dy),r.length>1&&r.sort(_||Ip),o.length>1&&o.sort(_||Ip)}function p(){for(let m=t,_=n.length;m<_;m++){let v=n[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:r,transparent:o,init:a,push:u,unshift:d,finish:p,sort:f}}function Uy(){let n=new WeakMap;function t(r,o){let a=n.get(r),c;return a===void 0?(c=new Dp,n.set(r,[c])):o>=a.length?(c=new Dp,a.push(c)):c=a[o],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function Oy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new fe};break;case"SpotLight":e={position:new j,direction:new j,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function Ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fy=0;function By(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ky(n){let t=new Oy,e=Ny(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new j);let o=new j,a=new Be,c=new Be;function u(f){let p=0,m=0,_=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let v=0,b=0,C=0,y=0,x=0,D=0,R=0,A=0,N=0,U=0,P=0;f.sort(By);for(let w=0,T=f.length;w<T;w++){let F=f[w],W=F.color,$=F.intensity,J=F.distance,st=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=W.r*$,m+=W.g*$,_+=W.b*$;else if(F.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(F.sh.coefficients[X],$);P++}else if(F.isDirectionalLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let xt=F.shadow,H=e.get(F);H.shadowIntensity=xt.intensity,H.shadowBias=xt.bias,H.shadowNormalBias=xt.normalBias,H.shadowRadius=xt.radius,H.shadowMapSize=xt.mapSize,r.directionalShadow[v]=H,r.directionalShadowMap[v]=st,r.directionalShadowMatrix[v]=F.shadow.matrix,D++}r.directional[v]=X,v++}else if(F.isSpotLight){let X=t.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(W).multiplyScalar($),X.distance=J,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,r.spot[C]=X;let xt=F.shadow;if(F.map&&(r.spotLightMap[N]=F.map,N++,xt.updateMatrices(F),F.castShadow&&U++),r.spotLightMatrix[C]=xt.matrix,F.castShadow){let H=e.get(F);H.shadowIntensity=xt.intensity,H.shadowBias=xt.bias,H.shadowNormalBias=xt.normalBias,H.shadowRadius=xt.radius,H.shadowMapSize=xt.mapSize,r.spotShadow[C]=H,r.spotShadowMap[C]=st,A++}C++}else if(F.isRectAreaLight){let X=t.get(F);X.color.copy(W).multiplyScalar($),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),r.rectArea[y]=X,y++}else if(F.isPointLight){let X=t.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){let xt=F.shadow,H=e.get(F);H.shadowIntensity=xt.intensity,H.shadowBias=xt.bias,H.shadowNormalBias=xt.normalBias,H.shadowRadius=xt.radius,H.shadowMapSize=xt.mapSize,H.shadowCameraNear=xt.camera.near,H.shadowCameraFar=xt.camera.far,r.pointShadow[b]=H,r.pointShadowMap[b]=st,r.pointShadowMatrix[b]=F.shadow.matrix,R++}r.point[b]=X,b++}else if(F.isHemisphereLight){let X=t.get(F);X.skyColor.copy(F.color).multiplyScalar($),X.groundColor.copy(F.groundColor).multiplyScalar($),r.hemi[x]=X,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pt.LTC_FLOAT_1,r.rectAreaLTC2=Pt.LTC_FLOAT_2):(r.rectAreaLTC1=Pt.LTC_HALF_1,r.rectAreaLTC2=Pt.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=_;let z=r.hash;(z.directionalLength!==v||z.pointLength!==b||z.spotLength!==C||z.rectAreaLength!==y||z.hemiLength!==x||z.numDirectionalShadows!==D||z.numPointShadows!==R||z.numSpotShadows!==A||z.numSpotMaps!==N||z.numLightProbes!==P)&&(r.directional.length=v,r.spot.length=C,r.rectArea.length=y,r.point.length=b,r.hemi.length=x,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=A+N-U,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=P,z.directionalLength=v,z.pointLength=b,z.spotLength=C,z.rectAreaLength=y,z.hemiLength=x,z.numDirectionalShadows=D,z.numPointShadows=R,z.numSpotShadows=A,z.numSpotMaps=N,z.numLightProbes=P,r.version=Fy++)}function d(f,p){let m=0,_=0,v=0,b=0,C=0,y=p.matrixWorldInverse;for(let x=0,D=f.length;x<D;x++){let R=f[x];if(R.isDirectionalLight){let A=r.directional[m];A.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),m++}else if(R.isSpotLight){let A=r.spot[v];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),A.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),v++}else if(R.isRectAreaLight){let A=r.rectArea[b];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),c.identity(),a.copy(R.matrixWorld),a.premultiply(y),c.extractRotation(a),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(c),A.halfHeight.applyMatrix4(c),b++}else if(R.isPointLight){let A=r.point[_];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),_++}else if(R.isHemisphereLight){let A=r.hemi[C];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(y),C++}}}return{setup:u,setupView:d,state:r}}function Up(n){let t=new ky(n),e=[],r=[];function o(p){f.camera=p,e.length=0,r.length=0}function a(p){e.push(p)}function c(p){r.push(p)}function u(){t.setup(e)}function d(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function zy(n){let t=new WeakMap;function e(o,a=0){let c=t.get(o),u;return c===void 0?(u=new Up(n),t.set(o,[u])):a>=c.length?(u=new Up(n),c.push(u)):u=c[a],u}function r(){t=new WeakMap}return{get:e,dispose:r}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Gy(n,t,e){let r=new rs,o=new re,a=new re,c=new Ve,u=new xa({depthPacking:Yd}),d=new _a,f={},p=e.maxTextureSize,m={[bn]:pi,[pi]:bn,[mi]:mi},_=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Hy,fragmentShader:Vy}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let b=new Ui;b.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ri(b,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let x=this.type;this.render=function(U,P,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;let w=n.getRenderTarget(),T=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Sn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let $=x!==nn&&this.type===nn,J=x===nn&&this.type!==nn;for(let st=0,X=U.length;st<X;st++){let xt=U[st],H=xt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);let ht=H.getFrameExtents();if(o.multiply(ht),a.copy(H.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/ht.x),o.x=a.x*ht.x,H.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/ht.y),o.y=a.y*ht.y,H.mapSize.y=a.y)),H.map===null||$===!0||J===!0){let Tt=this.type!==nn?{minFilter:Li,magFilter:Li}:{};H.map!==null&&H.map.dispose(),H.map=new en(o.x,o.y,Tt),H.map.texture.name=xt.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let bt=H.getViewportCount();for(let Tt=0;Tt<bt;Tt++){let Ht=H.getViewport(Tt);c.set(a.x*Ht.x,a.y*Ht.y,a.x*Ht.z,a.y*Ht.w),W.viewport(c),H.updateMatrices(xt,Tt),r=H.getFrustum(),A(P,z,H.camera,xt,this.type)}H.isPointLightShadow!==!0&&this.type===nn&&D(H,z),H.needsUpdate=!1}x=this.type,y.needsUpdate=!1,n.setRenderTarget(w,T,F)};function D(U,P){let z=t.update(C);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,v.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new en(o.x,o.y)),_.uniforms.shadow_pass.value=U.map.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(P,null,z,_,C,null),v.uniforms.shadow_pass.value=U.mapPass.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(P,null,z,v,C,null)}function R(U,P,z,w){let T=null,F=z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(F!==void 0)T=F;else if(T=z.isPointLight===!0?d:u,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let W=T.uuid,$=P.uuid,J=f[W];J===void 0&&(J={},f[W]=J);let st=J[$];st===void 0&&(st=T.clone(),J[$]=st,P.addEventListener("dispose",N)),T=st}if(T.visible=P.visible,T.wireframe=P.wireframe,w===nn?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:m[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,z.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let W=n.properties.get(T);W.light=z}return T}function A(U,P,z,w,T){if(U.visible===!1)return;if(U.layers.test(P.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===nn)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld);let $=t.update(U),J=U.material;if(Array.isArray(J)){let st=$.groups;for(let X=0,xt=st.length;X<xt;X++){let H=st[X],ht=J[H.materialIndex];if(ht&&ht.visible){let bt=R(U,ht,w,T);U.onBeforeShadow(n,U,P,z,$,bt,H),n.renderBufferDirect(z,null,$,bt,U,H),U.onAfterShadow(n,U,P,z,$,bt,H)}}}else if(J.visible){let st=R(U,J,w,T);U.onBeforeShadow(n,U,P,z,$,st,null),n.renderBufferDirect(z,null,$,st,U,null),U.onAfterShadow(n,U,P,z,$,st,null)}}let W=U.children;for(let $=0,J=W.length;$<J;$++)A(W[$],P,z,w,T)}function N(U){U.target.removeEventListener("dispose",N);for(let z in f){let w=f[z],T=U.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var Wy={[Pa]:Ra,[La]:Ua,[Ia]:Oa,[pr]:Da,[Ra]:Pa,[Ua]:La,[Oa]:Ia,[Da]:pr};function Xy(n,t){function e(){let k=!1,ut=new Ve,vt=null,Et=new Ve(0,0,0,0);return{setMask:function(_t){vt!==_t&&!k&&(n.colorMask(_t,_t,_t,_t),vt=_t)},setLocked:function(_t){k=_t},setClear:function(_t,lt,Bt,oe,Se){Se===!0&&(_t*=oe,lt*=oe,Bt*=oe),ut.set(_t,lt,Bt,oe),Et.equals(ut)===!1&&(n.clearColor(_t,lt,Bt,oe),Et.copy(ut))},reset:function(){k=!1,vt=null,Et.set(-1,0,0,0)}}}function r(){let k=!1,ut=!1,vt=null,Et=null,_t=null;return{setReversed:function(lt){if(ut!==lt){let Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ut=lt;let oe=_t;_t=null,this.setClear(oe)}},getReversed:function(){return ut},setTest:function(lt){lt?ct(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(lt){vt!==lt&&!k&&(n.depthMask(lt),vt=lt)},setFunc:function(lt){if(ut&&(lt=Wy[lt]),Et!==lt){switch(lt){case Pa:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=lt}},setLocked:function(lt){k=lt},setClear:function(lt){_t!==lt&&(ut&&(lt=1-lt),n.clearDepth(lt),_t=lt)},reset:function(){k=!1,vt=null,Et=null,_t=null,ut=!1}}}function o(){let k=!1,ut=null,vt=null,Et=null,_t=null,lt=null,Bt=null,oe=null,Se=null;return{setTest:function(ye){k||(ye?ct(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(ye){ut!==ye&&!k&&(n.stencilMask(ye),ut=ye)},setFunc:function(ye,Bi,Ai){(vt!==ye||Et!==Bi||_t!==Ai)&&(n.stencilFunc(ye,Bi,Ai),vt=ye,Et=Bi,_t=Ai)},setOp:function(ye,Bi,Ai){(lt!==ye||Bt!==Bi||oe!==Ai)&&(n.stencilOp(ye,Bi,Ai),lt=ye,Bt=Bi,oe=Ai)},setLocked:function(ye){k=ye},setClear:function(ye){Se!==ye&&(n.clearStencil(ye),Se=ye)},reset:function(){k=!1,ut=null,vt=null,Et=null,_t=null,lt=null,Bt=null,oe=null,Se=null}}}let a=new e,c=new r,u=new o,d=new WeakMap,f=new WeakMap,p={},m={},_=new WeakMap,v=[],b=null,C=!1,y=null,x=null,D=null,R=null,A=null,N=null,U=null,P=new fe(0,0,0),z=0,w=!1,T=null,F=null,W=null,$=null,J=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,xt=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=xt>=1):H.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=xt>=2);let ht=null,bt={},Tt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Nt=new Ve().fromArray(Tt),Ct=new Ve().fromArray(Ht);function $t(k,ut,vt,Et){let _t=new Uint8Array(4),lt=n.createTexture();n.bindTexture(k,lt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<vt;Bt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ut+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return lt}let nt={};nt[n.TEXTURE_2D]=$t(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=$t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=$t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=$t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ct(n.DEPTH_TEST),c.setFunc(pr),Jt(!1),Vt(Jc),ct(n.CULL_FACE),ge(Sn);function ct(k){p[k]!==!0&&(n.enable(k),p[k]=!0)}function Lt(k){p[k]!==!1&&(n.disable(k),p[k]=!1)}function qt(k,ut){return m[k]!==ut?(n.bindFramebuffer(k,ut),m[k]=ut,k===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ut),k===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function At(k,ut){let vt=v,Et=!1;if(k){vt=_.get(ut),vt===void 0&&(vt=[],_.set(ut,vt));let _t=k.textures;if(vt.length!==_t.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Bt=_t.length;lt<Bt;lt++)vt[lt]=n.COLOR_ATTACHMENT0+lt;vt.length=_t.length,Et=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(vt)}function ne(k){return b!==k?(n.useProgram(k),b=k,!0):!1}let Te={[zn]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};Te[Md]=n.MIN,Te[Sd]=n.MAX;let O={[wd]:n.ZERO,[Td]:n.ONE,[Ad]:n.SRC_COLOR,[aa]:n.SRC_ALPHA,[Id]:n.SRC_ALPHA_SATURATE,[Rd]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[la]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Nd]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(k,ut,vt,Et,_t,lt,Bt,oe,Se,ye){if(k===Sn){C===!0&&(Lt(n.BLEND),C=!1);return}if(C===!1&&(ct(n.BLEND),C=!0),k!==vd){if(k!==y||ye!==w){if((x!==zn||A!==zn)&&(n.blendEquation(n.FUNC_ADD),x=zn,A=zn),ye)switch(k){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}D=null,R=null,N=null,U=null,P.set(0,0,0),z=0,y=k,w=ye}return}_t=_t||ut,lt=lt||vt,Bt=Bt||Et,(ut!==x||_t!==A)&&(n.blendEquationSeparate(Te[ut],Te[_t]),x=ut,A=_t),(vt!==D||Et!==R||lt!==N||Bt!==U)&&(n.blendFuncSeparate(O[vt],O[Et],O[lt],O[Bt]),D=vt,R=Et,N=lt,U=Bt),(oe.equals(P)===!1||Se!==z)&&(n.blendColor(oe.r,oe.g,oe.b,Se),P.copy(oe),z=Se),y=k,w=!1}function ee(k,ut){k.side===mi?Lt(n.CULL_FACE):ct(n.CULL_FACE);let vt=k.side===pi;ut&&(vt=!vt),Jt(vt),k.blending===dr&&k.transparent===!1?ge(Sn):ge(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),a.setMask(k.colorWrite);let Et=k.stencilWrite;u.setTest(Et),Et&&(u.setMask(k.stencilWriteMask),u.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),u.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(k){T!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),T=k)}function Vt(k){k!==gd?(ct(n.CULL_FACE),k!==F&&(k===Jc?n.cullFace(n.BACK):k===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),F=k}function ve(k){k!==W&&(X&&n.lineWidth(k),W=k)}function Ft(k,ut,vt){k?(ct(n.POLYGON_OFFSET_FILL),($!==ut||J!==vt)&&(n.polygonOffset(ut,vt),$=ut,J=vt)):Lt(n.POLYGON_OFFSET_FILL)}function se(k){k?ct(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function Fe(k){k===void 0&&(k=n.TEXTURE0+st-1),ht!==k&&(n.activeTexture(k),ht=k)}function Le(k,ut,vt){vt===void 0&&(ht===null?vt=n.TEXTURE0+st-1:vt=ht);let Et=bt[vt];Et===void 0&&(Et={type:void 0,texture:void 0},bt[vt]=Et),(Et.type!==k||Et.texture!==ut)&&(ht!==vt&&(n.activeTexture(vt),ht=vt),n.bindTexture(k,ut||nt[k]),Et.type=k,Et.texture=ut)}function I(){let k=bt[ht];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(k){Nt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Nt.copy(k))}function wt(k){Ct.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Ct.copy(k))}function St(k,ut){let vt=f.get(ut);vt===void 0&&(vt=new WeakMap,f.set(ut,vt));let Et=vt.get(k);Et===void 0&&(Et=n.getUniformBlockIndex(ut,k.name),vt.set(k,Et))}function dt(k,ut){let Et=f.get(ut).get(k);d.get(ut)!==Et&&(n.uniformBlockBinding(ut,Et,k.__bindingPointIndex),d.set(ut,Et))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},ht=null,bt={},m={},_=new WeakMap,v=[],b=null,C=!1,y=null,x=null,D=null,R=null,A=null,N=null,U=null,P=new fe(0,0,0),z=0,w=!1,T=null,F=null,W=null,$=null,J=null,Nt.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:ct,disable:Lt,bindFramebuffer:qt,drawBuffers:At,useProgram:ne,setBlending:ge,setMaterial:ee,setFlipSided:Jt,setCullFace:Vt,setLineWidth:ve,setPolygonOffset:Ft,setScissorTest:se,activeTexture:Fe,bindTexture:Le,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:K,texImage3D:Q,updateUBOMapping:St,uniformBlockBinding:dt,texStorage2D:Mt,texStorage3D:V,texSubImage2D:at,texSubImage3D:mt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Gt,scissor:ft,viewport:wt,reset:It}}function Zy(n,t,e,r,o,a,c){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new re,p=new WeakMap,m,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,S){return v?new OffscreenCanvas(I,S):Ws("canvas")}function C(I,S,Y){let at=1,mt=Le(I);if((mt.width>Y||mt.height>Y)&&(at=Y/Math.max(mt.width,mt.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let rt=Math.floor(at*mt.width),Gt=Math.floor(at*mt.height);m===void 0&&(m=b(rt,Gt));let Mt=S?b(rt,Gt):m;return Mt.width=rt,Mt.height=Gt,Mt.getContext("2d").drawImage(I,0,0,rt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+rt+"x"+Gt+")."),Mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(I,S,Y,at,mt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=S;if(S===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),S===n.RGBA){let Gt=mt?Vs:_e.getTransfer(at);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=Gt===Ae?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function A(I,S){let Y;return I?S===null||S===Yn||S===cs?Y=n.DEPTH24_STENCIL8:S===rn?Y=n.DEPTH32F_STENCIL8:S===as&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yn||S===cs?Y=n.DEPTH_COMPONENT24:S===rn?Y=n.DEPTH_COMPONENT32F:S===as&&(Y=n.DEPTH_COMPONENT16),Y}function N(I,S){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Li&&I.minFilter!==qi?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function U(I){let S=I.target;S.removeEventListener("dispose",U),z(S),S.isVideoTexture&&p.delete(S)}function P(I){let S=I.target;S.removeEventListener("dispose",P),T(S)}function z(I){let S=r.get(I);if(S.__webglInit===void 0)return;let Y=I.source,at=_.get(Y);if(at){let mt=at[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&w(I),Object.keys(at).length===0&&_.delete(Y)}r.remove(I)}function w(I){let S=r.get(I);n.deleteTexture(S.__webglTexture);let Y=I.source,at=_.get(Y);delete at[S.__cacheKey],c.memory.textures--}function T(I){let S=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let mt=0;mt<S.__webglFramebuffer[at].length;mt++)n.deleteFramebuffer(S.__webglFramebuffer[at][mt]);else n.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)n.deleteFramebuffer(S.__webglFramebuffer[at]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=I.textures;for(let at=0,mt=Y.length;at<mt;at++){let rt=r.get(Y[at]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),c.memory.textures--),r.remove(Y[at])}r.remove(I)}let F=0;function W(){F=0}function $(){let I=F;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),F+=1,I}function J(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function st(I,S){let Y=r.get(I);if(I.isVideoTexture&&se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Y,I,S);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function X(I,S){let Y=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){nt(Y,I,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function xt(I,S){let Y=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){nt(Y,I,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function H(I,S){let Y=r.get(I);if(I.version>0&&Y.__version!==I.version){ct(Y,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let ht={[ca]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},bt={[Li]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[qi]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[qn]:n.LINEAR_MIPMAP_LINEAR},Tt={[Kd]:n.NEVER,[ip]:n.ALWAYS,[$d]:n.LESS,[cu]:n.LEQUAL,[jd]:n.EQUAL,[ep]:n.GEQUAL,[Qd]:n.GREATER,[tp]:n.NOTEQUAL};function Ht(I,S){if(S.type===rn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qi||S.magFilter===ka||S.magFilter===fo||S.magFilter===qn||S.minFilter===qi||S.minFilter===ka||S.minFilter===fo||S.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ht[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ht[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ht[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,bt[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,bt[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Li||S.minFilter!==fo&&S.minFilter!==qn||S.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function Nt(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",U));let at=S.source,mt=_.get(at);mt===void 0&&(mt={},_.set(at,mt));let rt=J(S);if(rt!==I.__cacheKey){mt[rt]===void 0&&(mt[rt]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,Y=!0),mt[rt].usedTimes++;let Gt=mt[I.__cacheKey];Gt!==void 0&&(mt[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&w(S)),I.__cacheKey=rt,I.__webglTexture=mt[rt].texture}return Y}function Ct(I,S,Y){return Math.floor(Math.floor(I/Y)/S)}function $t(I,S,Y,at){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,at,S.data);else{rt.sort((Q,ft)=>Q.start-ft.start);let Gt=0;for(let Q=1;Q<rt.length;Q++){let ft=rt[Gt],wt=rt[Q],St=ft.start+ft.count,dt=Ct(wt.start,S.width,4),It=Ct(ft.start,S.width,4);wt.start<=St+1&&dt===It&&Ct(wt.start+wt.count-1,S.width,4)===dt?ft.count=Math.max(ft.count,wt.start+wt.count-ft.start):(++Gt,rt[Gt]=wt)}rt.length=Gt+1;let Mt=n.getParameter(n.UNPACK_ROW_LENGTH),V=n.getParameter(n.UNPACK_SKIP_PIXELS),K=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Q=0,ft=rt.length;Q<ft;Q++){let wt=rt[Q],St=Math.floor(wt.start/4),dt=Math.ceil(wt.count/4),It=St%S.width,k=Math.floor(St/S.width),ut=dt,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,It,k,ut,vt,Y,at,S.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,V),n.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function nt(I,S,Y){let at=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=n.TEXTURE_3D);let mt=Nt(I,S),rt=S.source;e.bindTexture(at,I.__webglTexture,n.TEXTURE0+Y);let Gt=r.get(rt);if(rt.version!==Gt.__version||mt===!0){e.activeTexture(n.TEXTURE0+Y);let Mt=_e.getPrimaries(_e.workingColorSpace),V=S.colorSpace===Tn?null:_e.getPrimaries(S.colorSpace),K=S.colorSpace===Tn||Mt===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Q=C(S.image,!1,o.maxTextureSize);Q=Fe(S,Q);let ft=a.convert(S.format,S.colorSpace),wt=a.convert(S.type),St=R(S.internalFormat,ft,wt,S.colorSpace,S.isVideoTexture);Ht(at,S);let dt,It=S.mipmaps,k=S.isVideoTexture!==!0,ut=Gt.__version===void 0||mt===!0,vt=rt.dataReady,Et=N(S,Q);if(S.isDepthTexture)St=A(S.format===us,S.type),ut&&(k?e.texStorage2D(n.TEXTURE_2D,1,St,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,St,Q.width,Q.height,0,ft,wt,null));else if(S.isDataTexture)if(It.length>0){k&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,St,It[0].width,It[0].height);for(let _t=0,lt=It.length;_t<lt;_t++)dt=It[_t],k?vt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,dt.width,dt.height,ft,wt,dt.data):e.texImage2D(n.TEXTURE_2D,_t,St,dt.width,dt.height,0,ft,wt,dt.data);S.generateMipmaps=!1}else k?(ut&&e.texStorage2D(n.TEXTURE_2D,Et,St,Q.width,Q.height),vt&&$t(S,Q,ft,wt)):e.texImage2D(n.TEXTURE_2D,0,St,Q.width,Q.height,0,ft,wt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,St,It[0].width,It[0].height,Q.depth);for(let _t=0,lt=It.length;_t<lt;_t++)if(dt=It[_t],S.format!==Oi)if(ft!==null)if(k){if(vt)if(S.layerUpdates.size>0){let Bt=xu(dt.width,dt.height,S.format,S.type);for(let oe of S.layerUpdates){let Se=dt.data.subarray(oe*Bt/dt.data.BYTES_PER_ELEMENT,(oe+1)*Bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,oe,dt.width,dt.height,1,ft,Se)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,dt.width,dt.height,Q.depth,ft,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,St,dt.width,dt.height,Q.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,dt.width,dt.height,Q.depth,ft,wt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,St,dt.width,dt.height,Q.depth,0,ft,wt,dt.data)}else{k&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,St,It[0].width,It[0].height);for(let _t=0,lt=It.length;_t<lt;_t++)dt=It[_t],S.format!==Oi?ft!==null?k?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,dt.width,dt.height,ft,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,St,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?vt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,dt.width,dt.height,ft,wt,dt.data):e.texImage2D(n.TEXTURE_2D,_t,St,dt.width,dt.height,0,ft,wt,dt.data)}else if(S.isDataArrayTexture)if(k){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,St,Q.width,Q.height,Q.depth),vt)if(S.layerUpdates.size>0){let _t=xu(Q.width,Q.height,S.format,S.type);for(let lt of S.layerUpdates){let Bt=Q.data.subarray(lt*_t/Q.data.BYTES_PER_ELEMENT,(lt+1)*_t/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,Q.width,Q.height,1,ft,wt,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,wt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,Q.width,Q.height,Q.depth,0,ft,wt,Q.data);else if(S.isData3DTexture)k?(ut&&e.texStorage3D(n.TEXTURE_3D,Et,St,Q.width,Q.height,Q.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,wt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,St,Q.width,Q.height,Q.depth,0,ft,wt,Q.data);else if(S.isFramebufferTexture){if(ut)if(k)e.texStorage2D(n.TEXTURE_2D,Et,St,Q.width,Q.height);else{let _t=Q.width,lt=Q.height;for(let Bt=0;Bt<Et;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,St,_t,lt,0,ft,wt,null),_t>>=1,lt>>=1}}else if(It.length>0){if(k&&ut){let _t=Le(It[0]);e.texStorage2D(n.TEXTURE_2D,Et,St,_t.width,_t.height)}for(let _t=0,lt=It.length;_t<lt;_t++)dt=It[_t],k?vt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,ft,wt,dt):e.texImage2D(n.TEXTURE_2D,_t,St,ft,wt,dt);S.generateMipmaps=!1}else if(k){if(ut){let _t=Le(Q);e.texStorage2D(n.TEXTURE_2D,Et,St,_t.width,_t.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,wt,Q)}else e.texImage2D(n.TEXTURE_2D,0,St,ft,wt,Q);y(S)&&x(at),Gt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ct(I,S,Y){if(S.image.length!==6)return;let at=Nt(I,S),mt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let rt=r.get(mt);if(mt.version!==rt.__version||at===!0){e.activeTexture(n.TEXTURE0+Y);let Gt=_e.getPrimaries(_e.workingColorSpace),Mt=S.colorSpace===Tn?null:_e.getPrimaries(S.colorSpace),V=S.colorSpace===Tn||Gt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let K=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let lt=0;lt<6;lt++)!K&&!Q?ft[lt]=C(S.image[lt],!0,o.maxCubemapSize):ft[lt]=Q?S.image[lt].image:S.image[lt],ft[lt]=Fe(S,ft[lt]);let wt=ft[0],St=a.convert(S.format,S.colorSpace),dt=a.convert(S.type),It=R(S.internalFormat,St,dt,S.colorSpace),k=S.isVideoTexture!==!0,ut=rt.__version===void 0||at===!0,vt=mt.dataReady,Et=N(S,wt);Ht(n.TEXTURE_CUBE_MAP,S);let _t;if(K){k&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,It,wt.width,wt.height);for(let lt=0;lt<6;lt++){_t=ft[lt].mipmaps;for(let Bt=0;Bt<_t.length;Bt++){let oe=_t[Bt];S.format!==Oi?St!==null?k?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,0,0,oe.width,oe.height,St,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,It,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,0,0,oe.width,oe.height,St,dt,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt,It,oe.width,oe.height,0,St,dt,oe.data)}}}else{if(_t=S.mipmaps,k&&ut){_t.length>0&&Et++;let lt=Le(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,It,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Q){k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ft[lt].width,ft[lt].height,St,dt,ft[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,It,ft[lt].width,ft[lt].height,0,St,dt,ft[lt].data);for(let Bt=0;Bt<_t.length;Bt++){let Se=_t[Bt].image[lt].image;k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,0,0,Se.width,Se.height,St,dt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,It,Se.width,Se.height,0,St,dt,Se.data)}}else{k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St,dt,ft[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,It,St,dt,ft[lt]);for(let Bt=0;Bt<_t.length;Bt++){let oe=_t[Bt];k?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,0,0,St,dt,oe.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Bt+1,It,St,dt,oe.image[lt])}}}y(S)&&x(n.TEXTURE_CUBE_MAP),rt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Lt(I,S,Y,at,mt,rt){let Gt=a.convert(Y.format,Y.colorSpace),Mt=a.convert(Y.type),V=R(Y.internalFormat,Gt,Mt,Y.colorSpace),K=r.get(S),Q=r.get(Y);if(Q.__renderTarget=S,!K.__hasExternalTextures){let ft=Math.max(1,S.width>>rt),wt=Math.max(1,S.height>>rt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,rt,V,ft,wt,S.depth,0,Gt,Mt,null):e.texImage2D(mt,rt,V,ft,wt,0,Gt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Ft(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,mt,Q.__webglTexture,0,ve(S)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,mt,Q.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(I,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let at=S.depthTexture,mt=at&&at.isDepthTexture?at.type:null,rt=A(S.stencilBuffer,mt),Gt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=ve(S);Ft(S)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,rt,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,rt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Gt,n.RENDERBUFFER,I)}else{let at=S.textures;for(let mt=0;mt<at.length;mt++){let rt=at[mt],Gt=a.convert(rt.format,rt.colorSpace),Mt=a.convert(rt.type),V=R(rt.internalFormat,Gt,Mt,rt.colorSpace),K=ve(S);Y&&Ft(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,V,S.width,S.height):Ft(S)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,V,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,V,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=r.get(S.depthTexture);at.__renderTarget=S,(!at.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),st(S.depthTexture,0);let mt=at.__webglTexture,rt=ve(S);if(S.depthTexture.format===Kr)Ft(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(S.depthTexture.format===us)Ft(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function ne(I){let S=r.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",mt)};at.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=at}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let at=I.texture.mipmaps;at&&at.length>0?At(S.__webglFramebuffer[0],I):At(S.__webglFramebuffer,I)}else if(Y){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=n.createRenderbuffer(),qt(S.__webglDepthbuffer[at],I,!1);else{let mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,rt)}}else{let at=I.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),qt(S.__webglDepthbuffer,I,!1);else{let mt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(I,S,Y){let at=r.get(I);S!==void 0&&Lt(at.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ne(I)}function O(I){let S=I.texture,Y=r.get(I),at=r.get(S);I.addEventListener("dispose",P);let mt=I.textures,rt=I.isWebGLCubeRenderTarget===!0,Gt=mt.length>1;if(Gt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=S.version,c.memory.textures++),rt){Y.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Mt]=[];for(let V=0;V<S.mipmaps.length;V++)Y.__webglFramebuffer[Mt][V]=n.createFramebuffer()}else Y.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)Y.__webglFramebuffer[Mt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Gt)for(let Mt=0,V=mt.length;Mt<V;Mt++){let K=r.get(mt[Mt]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),c.memory.textures++)}if(I.samples>0&&Ft(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Mt=0;Mt<mt.length;Mt++){let V=mt[Mt];Y.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt]);let K=a.convert(V.format,V.colorSpace),Q=a.convert(V.type),ft=R(V.internalFormat,K,Q,V.colorSpace,I.isXRRenderTarget===!0),wt=ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,ft,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,S);for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)Lt(Y.__webglFramebuffer[Mt][V],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,V);else Lt(Y.__webglFramebuffer[Mt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);y(S)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Mt=0,V=mt.length;Mt<V;Mt++){let K=mt[Mt],Q=r.get(K),ft=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Q.__webglTexture),Ht(ft,K),Lt(Y.__webglFramebuffer,I,K,n.COLOR_ATTACHMENT0+Mt,ft,0),y(K)&&x(ft)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),Ht(Mt,S),S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)Lt(Y.__webglFramebuffer[V],I,S,n.COLOR_ATTACHMENT0,Mt,V);else Lt(Y.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,Mt,0);y(S)&&x(Mt),e.unbindTexture()}I.depthBuffer&&ne(I)}function ge(I){let S=I.textures;for(let Y=0,at=S.length;Y<at;Y++){let mt=S[Y];if(y(mt)){let rt=D(I),Gt=r.get(mt).__webglTexture;e.bindTexture(rt,Gt),x(rt),e.unbindTexture()}}}let ee=[],Jt=[];function Vt(I){if(I.samples>0){if(Ft(I)===!1){let S=I.textures,Y=I.width,at=I.height,mt=n.COLOR_BUFFER_BIT,rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=r.get(I),Mt=S.length>1;if(Mt)for(let K=0;K<S.length;K++)e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let V=I.texture.mipmaps;V&&V.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let K=0;K<S.length;K++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[K]);let Q=r.get(S[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,Y,at,0,0,Y,at,mt,n.NEAREST),d===!0&&(ee.length=0,Jt.length=0,ee.push(n.COLOR_ATTACHMENT0+K),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(rt),Jt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let K=0;K<S.length;K++){e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[K]);let Q=r.get(S[K]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,Q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&d){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ve(I){return Math.min(o.maxSamples,I.samples)}function Ft(I){let S=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(I){let S=c.render.frame;p.get(I)!==S&&(p.set(I,S),I.update())}function Fe(I,S){let Y=I.colorSpace,at=I.format,mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==mr&&Y!==Tn&&(_e.getTransfer(Y)===Ae?(at!==Oi||mt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=$,this.resetTextureUnits=W,this.setTexture2D=st,this.setTexture2DArray=X,this.setTexture3D=xt,this.setTextureCube=H,this.rebindTextures=Te,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Ft}function qy(n,t){function e(r,o=Tn){let a,c=_e.getTransfer(o);if(r===Ji)return n.UNSIGNED_BYTE;if(r===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Va)return n.UNSIGNED_SHORT_5_5_5_1;if(r===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===eu)return n.BYTE;if(r===iu)return n.SHORT;if(r===as)return n.UNSIGNED_SHORT;if(r===za)return n.INT;if(r===Yn)return n.UNSIGNED_INT;if(r===rn)return n.FLOAT;if(r===ls)return n.HALF_FLOAT;if(r===su)return n.ALPHA;if(r===ou)return n.RGB;if(r===Oi)return n.RGBA;if(r===Kr)return n.DEPTH_COMPONENT;if(r===us)return n.DEPTH_STENCIL;if(r===au)return n.RED;if(r===Ga)return n.RED_INTEGER;if(r===lu)return n.RG;if(r===Wa)return n.RG_INTEGER;if(r===Xa)return n.RGBA_INTEGER;if(r===po||r===mo||r===go||r===xo)if(c===Ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===po)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===po)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Za||r===qa||r===Ya||r===Ja)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Za)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ya)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ja)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ka||r===$a||r===ja)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ka||r===$a)return c===Ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ja)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qa||r===tl||r===el||r===il||r===nl||r===rl||r===sl||r===ol||r===al||r===ll||r===cl||r===ul||r===hl||r===fl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Qa)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===tl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===el)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===il)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===rl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ol)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===al)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ll)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ul)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===hl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fl)return c===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===dl||r===pl||r===ml)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===dl)return c===Ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gl||r===xl||r===_l||r===vl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===gl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===xl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_l)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cs?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new Yi({vertexShader:Yy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ri(new _r(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends tn{constructor(t,e){super();let r=this,o=null,a=1,c=null,u="local-floor",d=1,f=null,p=null,m=null,_=null,v=null,b=null,C=typeof XRWebGLBinding<"u",y=new Ru,x={},D=e.getContextAttributes(),R=null,A=null,N=[],U=[],P=new re,z=null,w=new xi;w.viewport=new Ve;let T=new xi;T.viewport=new Ve;let F=[w,T],W=new Ca,$=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=N[nt];return ct===void 0&&(ct=new ns,N[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=N[nt];return ct===void 0&&(ct=new ns,N[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=N[nt];return ct===void 0&&(ct=new ns,N[nt]=ct),ct.getHandSpace()};function st(nt){let ct=U.indexOf(nt.inputSource);if(ct===-1)return;let Lt=N[ct];Lt!==void 0&&(Lt.update(nt.inputSource,nt.frame,f||c),Lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){o.removeEventListener("select",st),o.removeEventListener("selectstart",st),o.removeEventListener("selectend",st),o.removeEventListener("squeeze",st),o.removeEventListener("squeezestart",st),o.removeEventListener("squeezeend",st),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",xt);for(let nt=0;nt<N.length;nt++){let ct=U[nt];ct!==null&&(U[nt]=null,N[nt].disconnect(ct))}$=null,J=null,y.reset();for(let nt in x)delete x[nt];t.setRenderTarget(R),v=null,_=null,m=null,o=null,A=null,$t.stop(),r.isPresenting=!1,t.setPixelRatio(z),t.setSize(P.width,P.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){a=nt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){u=nt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(nt){f=nt},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(o,e)),m},this.getFrame=function(){return b},this.getSession=function(){return o},this.setSession=async function(nt){if(o=nt,o!==null){if(R=t.getRenderTarget(),o.addEventListener("select",st),o.addEventListener("selectstart",st),o.addEventListener("selectend",st),o.addEventListener("squeeze",st),o.addEventListener("squeezestart",st),o.addEventListener("squeezeend",st),o.addEventListener("end",X),o.addEventListener("inputsourceschange",xt),D.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(P),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,qt=null,At=null;D.depth&&(At=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=D.stencil?us:Kr,qt=D.stencil?cs:Yn);let ne={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:a};m=this.getBinding(),_=m.createProjectionLayer(ne),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),A=new en(_.textureWidth,_.textureHeight,{format:Oi,type:Ji,depthTexture:new Qs(_.textureWidth,_.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{let Lt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(o,e,Lt),o.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new en(v.framebufferWidth,v.framebufferHeight,{format:Oi,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await o.requestReferenceSpace(u),$t.setContext(o),$t.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function xt(nt){for(let ct=0;ct<nt.removed.length;ct++){let Lt=nt.removed[ct],qt=U.indexOf(Lt);qt>=0&&(U[qt]=null,N[qt].disconnect(Lt))}for(let ct=0;ct<nt.added.length;ct++){let Lt=nt.added[ct],qt=U.indexOf(Lt);if(qt===-1){for(let ne=0;ne<N.length;ne++)if(ne>=U.length){U.push(Lt),qt=ne;break}else if(U[ne]===null){U[ne]=Lt,qt=ne;break}if(qt===-1)break}let At=N[qt];At&&At.connect(Lt)}}let H=new j,ht=new j;function bt(nt,ct,Lt){H.setFromMatrixPosition(ct.matrixWorld),ht.setFromMatrixPosition(Lt.matrixWorld);let qt=H.distanceTo(ht),At=ct.projectionMatrix.elements,ne=Lt.projectionMatrix.elements,Te=At[14]/(At[10]-1),O=At[14]/(At[10]+1),ge=(At[9]+1)/At[5],ee=(At[9]-1)/At[5],Jt=(At[8]-1)/At[0],Vt=(ne[8]+1)/ne[0],ve=Te*Jt,Ft=Te*Vt,se=qt/(-Jt+Vt),Fe=se*-Jt;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Fe),nt.translateZ(se),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),At[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Le=Te+se,I=O+se,S=ve-Fe,Y=Ft+(qt-Fe),at=ge*O/I*Le,mt=ee*O/I*Le;nt.projectionMatrix.makePerspective(S,Y,at,mt,Le,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Tt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(o===null)return;let ct=nt.near,Lt=nt.far;y.texture!==null&&(y.depthNear>0&&(ct=y.depthNear),y.depthFar>0&&(Lt=y.depthFar)),W.near=T.near=w.near=ct,W.far=T.far=w.far=Lt,($!==W.near||J!==W.far)&&(o.updateRenderState({depthNear:W.near,depthFar:W.far}),$=W.near,J=W.far),W.layers.mask=nt.layers.mask|6,w.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;let qt=nt.parent,At=W.cameras;Tt(W,qt);for(let ne=0;ne<At.length;ne++)Tt(At[ne],qt);At.length===2?bt(W,w,T):W.projectionMatrix.copy(w.projectionMatrix),Ht(nt,W,qt)};function Ht(nt,ct,Lt){Lt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(Lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=$r*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(_===null&&v===null))return d},this.setFoveation=function(nt){d=nt,_!==null&&(_.fixedFoveation=nt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=nt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(nt){return x[nt]};let Nt=null;function Ct(nt,ct){if(p=ct.getViewerPose(f||c),b=ct,p!==null){let Lt=p.views;v!==null&&(t.setRenderTargetFramebuffer(A,v.framebuffer),t.setRenderTarget(A));let qt=!1;Lt.length!==W.cameras.length&&(W.cameras.length=0,qt=!0);for(let O=0;O<Lt.length;O++){let ge=Lt[O],ee=null;if(v!==null)ee=v.getViewport(ge);else{let Vt=m.getViewSubImage(_,ge);ee=Vt.viewport,O===0&&(t.setRenderTargetTextures(A,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(A))}let Jt=F[O];Jt===void 0&&(Jt=new xi,Jt.layers.enable(O),Jt.viewport=new Ve,F[O]=Jt),Jt.matrix.fromArray(ge.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ge.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ee.x,ee.y,ee.width,ee.height),O===0&&(W.matrix.copy(Jt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),qt===!0&&W.cameras.push(Jt)}let At=o.enabledFeatures;if(At&&At.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){m=r.getBinding();let O=m.getDepthInformation(Lt[0]);O&&O.isValid&&O.texture&&y.init(O,o.renderState)}if(At&&At.includes("camera-access")&&C){t.state.unbindTexture(),m=r.getBinding();for(let O=0;O<Lt.length;O++){let ge=Lt[O].camera;if(ge){let ee=x[ge];ee||(ee=new to,x[ge]=ee);let Jt=m.getCameraImage(ge);ee.sourceTexture=Jt}}}}for(let Lt=0;Lt<N.length;Lt++){let qt=U[Lt],At=N[Lt];qt!==null&&At!==void 0&&At.update(qt,ct,f||c)}Nt&&Nt(nt,ct),ct.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ct}),b=null}let $t=new Op;$t.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){Nt=nt},this.dispose=function(){}}},Ar=new Di,Ky=new Be;function $y(n,t){function e(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,pu(n)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function o(y,x,D,R,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(y,x):x.isMeshToonMaterial?(a(y,x),m(y,x)):x.isMeshPhongMaterial?(a(y,x),p(y,x)):x.isMeshStandardMaterial?(a(y,x),_(y,x),x.isMeshPhysicalMaterial&&v(y,x,A)):x.isMeshMatcapMaterial?(a(y,x),b(y,x)):x.isMeshDepthMaterial?a(y,x):x.isMeshDistanceMaterial?(a(y,x),C(y,x)):x.isMeshNormalMaterial?a(y,x):x.isLineBasicMaterial?(c(y,x),x.isLineDashedMaterial&&u(y,x)):x.isPointsMaterial?d(y,x,D,R):x.isSpriteMaterial?f(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,e(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,e(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===pi&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,e(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===pi&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,e(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,e(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);let D=t.get(x),R=D.envMap,A=D.envMapRotation;R&&(y.envMap.value=R,Ar.copy(A),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),y.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(Ar)),y.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,y.aoMapTransform))}function c(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,e(x.map,y.mapTransform))}function u(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function d(y,x,D,R){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*D,y.scale.value=R*.5,x.map&&(y.map.value=x.map,e(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function f(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,e(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,e(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function m(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function _(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function v(y,x,D){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===pi&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,x){x.matcap&&(y.matcap.value=x.matcap)}function C(y,x){let D=t.get(x).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function jy(n,t,e,r){let o={},a={},c=[],u=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(D,R){let A=R.program;r.uniformBlockBinding(D,A)}function f(D,R){let A=o[D.id];A===void 0&&(b(D),A=p(D),o[D.id]=A,D.addEventListener("dispose",y));let N=R.program;r.updateUBOMapping(D,N);let U=t.render.frame;a[D.id]!==U&&(_(D),a[D.id]=U)}function p(D){let R=m();D.__bindingPointIndex=R;let A=n.createBuffer(),N=D.__size,U=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,N,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,A),A}function m(){for(let D=0;D<u;D++)if(c.indexOf(D)===-1)return c.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){let R=o[D.id],A=D.uniforms,N=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let U=0,P=A.length;U<P;U++){let z=Array.isArray(A[U])?A[U]:[A[U]];for(let w=0,T=z.length;w<T;w++){let F=z[w];if(v(F,U,w,N)===!0){let W=F.__offset,$=Array.isArray(F.value)?F.value:[F.value],J=0;for(let st=0;st<$.length;st++){let X=$[st],xt=C(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,W+J,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,J),J+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function v(D,R,A,N){let U=D.value,P=R+"_"+A;if(N[P]===void 0)return typeof U=="number"||typeof U=="boolean"?N[P]=U:N[P]=U.clone(),!0;{let z=N[P];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return N[P]=U,!0}else if(z.equals(U)===!1)return z.copy(U),!0}return!1}function b(D){let R=D.uniforms,A=0,N=16;for(let P=0,z=R.length;P<z;P++){let w=Array.isArray(R[P])?R[P]:[R[P]];for(let T=0,F=w.length;T<F;T++){let W=w[T],$=Array.isArray(W.value)?W.value:[W.value];for(let J=0,st=$.length;J<st;J++){let X=$[J],xt=C(X),H=A%N,ht=H%xt.boundary,bt=H+ht;A+=ht,bt!==0&&N-bt<xt.storage&&(A+=N-bt),W.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=A,A+=xt.storage}}}let U=A%N;return U>0&&(A+=N-U),D.__size=A,D.__cache={},this}function C(D){let R={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(R.boundary=4,R.storage=4):D.isVector2?(R.boundary=8,R.storage=8):D.isVector3||D.isColor?(R.boundary=16,R.storage=12):D.isVector4?(R.boundary=16,R.storage=16):D.isMatrix3?(R.boundary=48,R.storage=48):D.isMatrix4?(R.boundary=64,R.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),R}function y(D){let R=D.target;R.removeEventListener("dispose",y);let A=c.indexOf(R.__bindingPointIndex);c.splice(A,1),n.deleteBuffer(o[R.id]),delete o[R.id],delete a[R.id]}function x(){for(let D in o)n.deleteBuffer(o[D]);c=[],o={},a={}}return{bind:d,update:f,dispose:x}}var Tl=class{constructor(t={}){let{canvas:e=np(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let v;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=r.getContextAttributes().alpha}else v=c;let b=new Uint32Array(4),C=new Int32Array(4),y=null,x=null,D=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1;this._outputColorSpace=di;let U=0,P=0,z=null,w=-1,T=null,F=new Ve,W=new Ve,$=null,J=new fe(0),st=0,X=e.width,xt=e.height,H=1,ht=null,bt=null,Tt=new Ve(0,0,X,xt),Ht=new Ve(0,0,X,xt),Nt=!1,Ct=new rs,$t=!1,nt=!1,ct=new Be,Lt=new j,qt=new Ve,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Te(){return z===null?H:1}let O=r;function ge(E,G){return e.getContext(E,G)}try{let E={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let G="webgl2";if(O=ge(G,E),O===null)throw ge(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ee,Jt,Vt,ve,Ft,se,Fe,Le,I,S,Y,at,mt,rt,Gt,Mt,V,K,Q,ft,wt,St,dt,It;function k(){ee=new gv(O),ee.init(),St=new qy(O,ee),Jt=new cv(O,ee,t,St),Vt=new Xy(O,ee),Jt.reversedDepthBuffer&&_&&Vt.buffers.depth.setReversed(!0),ve=new vv(O),Ft=new Iy,se=new Zy(O,ee,Vt,Ft,Jt,St,ve),Fe=new hv(A),Le=new mv(A),I=new Tx(O),dt=new av(O,I),S=new xv(O,I,ve,dt),Y=new bv(O,S,I,ve),Q=new yv(O,Jt,se),Mt=new uv(Ft),at=new Ly(A,Fe,Le,ee,Jt,dt,Mt),mt=new $y(A,Ft),rt=new Uy,Gt=new zy(ee),K=new ov(A,Fe,Le,Vt,Y,v,d),V=new Gy(A,Y,Jt),It=new jy(O,ve,Jt,Vt),ft=new lv(O,ee,ve),wt=new _v(O,ee,ve),ve.programs=at.programs,A.capabilities=Jt,A.extensions=ee,A.properties=Ft,A.renderLists=rt,A.shadowMap=V,A.state=Vt,A.info=ve}k();let ut=new Lu(A,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(X,xt,!1))},this.getSize=function(E){return E.set(X,xt)},this.setSize=function(E,G,et=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,xt=G,e.width=Math.floor(E*H),e.height=Math.floor(G*H),et===!0&&(e.style.width=E+"px",e.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(X*H,xt*H).floor()},this.setDrawingBufferSize=function(E,G,et){X=E,xt=G,H=et,e.width=Math.floor(E*et),e.height=Math.floor(G*et),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Tt)},this.setViewport=function(E,G,et,it){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,G,et,it),Vt.viewport(F.copy(Tt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,G,et,it){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,G,et,it),Vt.scissor(W.copy(Ht).multiplyScalar(H).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(E){Vt.setScissorTest(Nt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,et=!0){let it=0;if(E){let Z=!1;if(z!==null){let yt=z.texture.format;Z=yt===Xa||yt===Wa||yt===Ga}if(Z){let yt=z.texture.type,Rt=yt===Ji||yt===Yn||yt===as||yt===cs||yt===Ha||yt===Va,kt=K.getClearColor(),Dt=K.getClearAlpha(),jt=kt.r,te=kt.g,Zt=kt.b;Rt?(b[0]=jt,b[1]=te,b[2]=Zt,b[3]=Dt,O.clearBufferuiv(O.COLOR,0,b)):(C[0]=jt,C[1]=te,C[2]=Zt,C[3]=Dt,O.clearBufferiv(O.COLOR,0,C))}else it|=O.COLOR_BUFFER_BIT}G&&(it|=O.DEPTH_BUFFER_BIT),et&&(it|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),K.dispose(),rt.dispose(),Gt.dispose(),Ft.dispose(),Fe.dispose(),Le.dispose(),Y.dispose(),dt.dispose(),It.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ai),ut.removeEventListener("sessionend",So),$e.stop()};function vt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let E=ve.autoReset,G=V.enabled,et=V.autoUpdate,it=V.needsUpdate,Z=V.type;k(),ve.autoReset=E,V.enabled=G,V.autoUpdate=et,V.needsUpdate=it,V.type=Z}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let G=E.target;G.removeEventListener("dispose",lt),Bt(G)}function Bt(E){oe(E),Ft.remove(E)}function oe(E){let G=Ft.get(E).programs;G!==void 0&&(G.forEach(function(et){at.releaseProgram(et)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,et,it,Z,yt){G===null&&(G=At);let Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,kt=wo(E,G,et,it,Z);Vt.setMaterial(it,Rt);let Dt=et.index,jt=1;if(it.wireframe===!0){if(Dt=S.getWireframeAttribute(et),Dt===void 0)return;jt=2}let te=et.drawRange,Zt=et.attributes.position,Ot=te.start*jt,Qt=(te.start+te.count)*jt;yt!==null&&(Ot=Math.max(Ot,yt.start*jt),Qt=Math.min(Qt,(yt.start+yt.count)*jt)),Dt!==null?(Ot=Math.max(Ot,0),Qt=Math.min(Qt,Dt.count)):Zt!=null&&(Ot=Math.max(Ot,0),Qt=Math.min(Qt,Zt.count));let Pe=Qt-Ot;if(Pe<0||Pe===1/0)return;dt.setup(Z,it,kt,et,Dt);let be,pe=ft;if(Dt!==null&&(be=I.get(Dt),pe=wt,pe.setIndex(be)),Z.isMesh)it.wireframe===!0?(Vt.setLineWidth(it.wireframeLinewidth*Te()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(Z.isLine){let Yt=it.linewidth;Yt===void 0&&(Yt=1),Vt.setLineWidth(Yt*Te()),Z.isLineSegments?pe.setMode(O.LINES):Z.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else Z.isPoints?pe.setMode(O.POINTS):Z.isSprite&&pe.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Yt=Z._multiDrawStarts,zt=Z._multiDrawCounts,Kt=Z._multiDrawCount,ii=Dt?I.get(Dt).bytesPerElement:1,ki=Ft.get(it).currentProgram.getUniforms();for(let Ie=0;Ie<Kt;Ie++)ki.setValue(O,"_gl_DrawID",Ie),pe.render(Yt[Ie]/ii,zt[Ie])}else if(Z.isInstancedMesh)pe.renderInstances(Ot,Pe,Z.count);else if(et.isInstancedBufferGeometry){let Yt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,zt=Math.min(et.instanceCount,Yt);pe.renderInstances(Ot,Pe,zt)}else pe.render(Ot,Pe)};function Se(E,G,et){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=pi,E.needsUpdate=!0,Pn(E,G,et),E.side=bn,E.needsUpdate=!0,Pn(E,G,et),E.side=mi):Pn(E,G,et)}this.compile=function(E,G,et=null){et===null&&(et=E),x=Gt.get(et),x.init(G),R.push(x),et.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),E!==et&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights();let it=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let yt=Z.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let kt=yt[Rt];Se(kt,et,Z),it.add(kt)}else Se(yt,et,Z),it.add(yt)}),x=R.pop(),it},this.compileAsync=function(E,G,et=null){let it=this.compile(E,G,et);return new Promise(Z=>{function yt(){if(it.forEach(function(Rt){Ft.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){Z(E);return}setTimeout(yt,10)}ee.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ye=null;function Bi(E){ye&&ye(E)}function Ai(){$e.stop()}function So(){$e.start()}let $e=new Op;$e.setAnimationLoop(Bi),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(E){ye=E,ut.setAnimationLoop(E),E===null?$e.stop():$e.start()},ut.addEventListener("sessionstart",Ai),ut.addEventListener("sessionend",So),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,G,z),x=Gt.get(E,R.length),x.init(G),R.push(x),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ct.setFromProjectionMatrix(ct,Zi,G.reversedDepth),nt=this.localClippingEnabled,$t=Mt.init(this.clippingPlanes,nt),y=rt.get(E,D.length),y.init(),D.push(y),ut.enabled===!0&&ut.isPresenting===!0){let yt=A.xr.getDepthSensingMesh();yt!==null&&Xt(yt,G,-1/0,A.sortObjects)}Xt(E,G,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(ht,bt),ne=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ne&&K.addToRenderList(y,E),this.info.render.frame++,$t===!0&&Mt.beginShadows();let et=x.state.shadowsArray;V.render(et,E,G),$t===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=y.opaque,Z=y.transmissive;if(x.setupLights(),G.isArrayCamera){let yt=G.cameras;if(Z.length>0)for(let Rt=0,kt=yt.length;Rt<kt;Rt++){let Dt=yt[Rt];Ss(it,Z,E,Dt)}ne&&K.render(E);for(let Rt=0,kt=yt.length;Rt<kt;Rt++){let Dt=yt[Rt];Ms(y,E,Dt,Dt.viewport)}}else Z.length>0&&Ss(it,Z,E,G),ne&&K.render(E),Ms(y,E,G);z!==null&&P===0&&(se.updateMultisampleRenderTarget(z),se.updateRenderTargetMipmap(z)),E.isScene===!0&&E.onAfterRender(A,E,G),dt.resetDefaultState(),w=-1,T=null,R.pop(),R.length>0?(x=R[R.length-1],$t===!0&&Mt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,D.pop(),D.length>0?y=D[D.length-1]:y=null};function Xt(E,G,et,it){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)x.pushLight(E),E.castShadow&&x.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ct.intersectsSprite(E)){it&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ct);let Rt=Y.update(E),kt=E.material;kt.visible&&y.push(E,Rt,kt,et,qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ct.intersectsObject(E))){let Rt=Y.update(E),kt=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),qt.copy(Rt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(ct)),Array.isArray(kt)){let Dt=Rt.groups;for(let jt=0,te=Dt.length;jt<te;jt++){let Zt=Dt[jt],Ot=kt[Zt.materialIndex];Ot&&Ot.visible&&y.push(E,Rt,Ot,et,qt.z,Zt)}}else kt.visible&&y.push(E,Rt,kt,et,qt.z,null)}}let yt=E.children;for(let Rt=0,kt=yt.length;Rt<kt;Rt++)Xt(yt[Rt],G,et,it)}function Ms(E,G,et,it){let Z=E.opaque,yt=E.transmissive,Rt=E.transparent;x.setupLightsView(et),$t===!0&&Mt.setGlobalState(A.clippingPlanes,et),it&&Vt.viewport(F.copy(it)),Z.length>0&&ir(Z,G,et),yt.length>0&&ir(yt,G,et),Rt.length>0&&ir(Rt,G,et),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ss(E,G,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[it.id]===void 0&&(x.state.transmissionRenderTarget[it.id]=new en(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?ls:Ji,minFilter:qn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let yt=x.state.transmissionRenderTarget[it.id],Rt=it.viewport||F;yt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let kt=A.getRenderTarget(),Dt=A.getActiveCubeFace(),jt=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor(J),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),ne&&K.render(et);let te=A.toneMapping;A.toneMapping=wn;let Zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),x.setupLightsView(it),$t===!0&&Mt.setGlobalState(A.clippingPlanes,it),ir(E,et,it),se.updateMultisampleRenderTarget(yt),se.updateRenderTargetMipmap(yt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Qt=0,Pe=G.length;Qt<Pe;Qt++){let be=G[Qt],pe=be.object,Yt=be.geometry,zt=be.material,Kt=be.group;if(zt.side===mi&&pe.layers.test(it.layers)){let ii=zt.side;zt.side=pi,zt.needsUpdate=!0,ws(pe,et,it,Yt,zt,Kt),zt.side=ii,zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(se.updateMultisampleRenderTarget(yt),se.updateRenderTargetMipmap(yt))}A.setRenderTarget(kt,Dt,jt),A.setClearColor(J,st),Zt!==void 0&&(it.viewport=Zt),A.toneMapping=te}function ir(E,G,et){let it=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,yt=E.length;Z<yt;Z++){let Rt=E[Z],kt=Rt.object,Dt=Rt.geometry,jt=Rt.group,te=Rt.material;te.allowOverride===!0&&it!==null&&(te=it),kt.layers.test(et.layers)&&ws(kt,G,et,Dt,te,jt)}}function ws(E,G,et,it,Z,yt){E.onBeforeRender(A,G,et,it,Z,yt),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(A,G,et,it,E,yt),Z.transparent===!0&&Z.side===mi&&Z.forceSinglePass===!1?(Z.side=pi,Z.needsUpdate=!0,A.renderBufferDirect(et,G,it,Z,E,yt),Z.side=bn,Z.needsUpdate=!0,A.renderBufferDirect(et,G,it,Z,E,yt),Z.side=mi):A.renderBufferDirect(et,G,it,Z,E,yt),E.onAfterRender(A,G,et,it,Z,yt)}function Pn(E,G,et){G.isScene!==!0&&(G=At);let it=Ft.get(E),Z=x.state.lights,yt=x.state.shadowsArray,Rt=Z.state.version,kt=at.getParameters(E,Z.state,yt,G,et),Dt=at.getProgramCacheKey(kt),jt=it.programs;it.environment=E.isMeshStandardMaterial?G.environment:null,it.fog=G.fog,it.envMap=(E.isMeshStandardMaterial?Le:Fe).get(E.envMap||it.environment),it.envMapRotation=it.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",lt),jt=new Map,it.programs=jt);let te=jt.get(Dt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===Rt)return cn(E,kt),te}else kt.uniforms=at.getUniforms(E),E.onBeforeCompile(kt,A),te=at.acquireProgram(kt,Dt),jt.set(Dt,te),it.uniforms=kt.uniforms;let Zt=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),cn(E,kt),it.needsLights=Xl(E),it.lightsStateVersion=Rt,it.needsLights&&(Zt.ambientLightColor.value=Z.state.ambient,Zt.lightProbe.value=Z.state.probe,Zt.directionalLights.value=Z.state.directional,Zt.directionalLightShadows.value=Z.state.directionalShadow,Zt.spotLights.value=Z.state.spot,Zt.spotLightShadows.value=Z.state.spotShadow,Zt.rectAreaLights.value=Z.state.rectArea,Zt.ltc_1.value=Z.state.rectAreaLTC1,Zt.ltc_2.value=Z.state.rectAreaLTC2,Zt.pointLights.value=Z.state.point,Zt.pointLightShadows.value=Z.state.pointShadow,Zt.hemisphereLights.value=Z.state.hemi,Zt.directionalShadowMap.value=Z.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Zt.spotShadowMap.value=Z.state.spotShadowMap,Zt.spotLightMatrix.value=Z.state.spotLightMatrix,Zt.spotLightMap.value=Z.state.spotLightMap,Zt.pointShadowMap.value=Z.state.pointShadowMap,Zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function Ts(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=ps.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function cn(E,G){let et=Ft.get(E);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function wo(E,G,et,it,Z){G.isScene!==!0&&(G=At),se.resetTextureUnits();let yt=G.fog,Rt=it.isMeshStandardMaterial?G.environment:null,kt=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mr,Dt=(it.isMeshStandardMaterial?Le:Fe).get(it.envMap||Rt),jt=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,te=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Zt=!!et.morphAttributes.position,Ot=!!et.morphAttributes.normal,Qt=!!et.morphAttributes.color,Pe=wn;it.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,pe=be!==void 0?be.length:0,Yt=Ft.get(it),zt=x.state.lights;if($t===!0&&(nt===!0||E!==T)){let ze=E===T&&it.id===w;Mt.setState(it,E,ze)}let Kt=!1;it.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==zt.state.version||Yt.outputColorSpace!==kt||Z.isBatchedMesh&&Yt.batching===!1||!Z.isBatchedMesh&&Yt.batching===!0||Z.isBatchedMesh&&Yt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Yt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Yt.instancing===!1||!Z.isInstancedMesh&&Yt.instancing===!0||Z.isSkinnedMesh&&Yt.skinning===!1||!Z.isSkinnedMesh&&Yt.skinning===!0||Z.isInstancedMesh&&Yt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Yt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Yt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Yt.instancingMorph===!1&&Z.morphTexture!==null||Yt.envMap!==Dt||it.fog===!0&&Yt.fog!==yt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==te||Yt.morphTargets!==Zt||Yt.morphNormals!==Ot||Yt.morphColors!==Qt||Yt.toneMapping!==Pe||Yt.morphTargetsCount!==pe)&&(Kt=!0):(Kt=!0,Yt.__version=it.version);let ii=Yt.currentProgram;Kt===!0&&(ii=Pn(it,G,Z));let ki=!1,Ie=!1,nr=!1,Ee=ii.getUniforms(),We=Yt.uniforms;if(Vt.useProgram(ii.program)&&(ki=!0,Ie=!0,nr=!0),it.id!==w&&(w=it.id,Ie=!0),ki||T!==E){Vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(O,"projectionMatrix",E.projectionMatrix),Ee.setValue(O,"viewMatrix",E.matrixWorldInverse);let Xe=Ee.map.cameraPosition;Xe!==void 0&&Xe.setValue(O,Lt.setFromMatrixPosition(E.matrixWorld)),Jt.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,Ie=!0,nr=!0)}if(Z.isSkinnedMesh){Ee.setOptional(O,Z,"bindMatrix"),Ee.setOptional(O,Z,"bindMatrixInverse");let ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ee.setValue(O,"boneTexture",ze.boneTexture,se))}Z.isBatchedMesh&&(Ee.setOptional(O,Z,"batchingTexture"),Ee.setValue(O,"batchingTexture",Z._matricesTexture,se),Ee.setOptional(O,Z,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",Z._indirectTexture,se),Ee.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",Z._colorsTexture,se));let xe=et.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&Q.update(Z,et,ii),(Ie||Yt.receiveShadow!==Z.receiveShadow)&&(Yt.receiveShadow=Z.receiveShadow,Ee.setValue(O,"receiveShadow",Z.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(We.envMap.value=Dt,We.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&G.environment!==null&&(We.envMapIntensity.value=G.environmentIntensity),Ie&&(Ee.setValue(O,"toneMappingExposure",A.toneMappingExposure),Yt.needsLights&&Wl(We,nr),yt&&it.fog===!0&&mt.refreshFogUniforms(We,yt),mt.refreshMaterialUniforms(We,it,H,xt,x.state.transmissionRenderTarget[E.id]),ps.upload(O,Ts(Yt),We,se)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ps.upload(O,Ts(Yt),We,se),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ee.setValue(O,"center",Z.center),Ee.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(O,"normalMatrix",Z.normalMatrix),Ee.setValue(O,"modelMatrix",Z.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let ze=it.uniformsGroups;for(let Xe=0,un=ze.length;Xe<un;Xe++){let zi=ze[Xe];It.update(zi,ii),It.bind(zi,ii)}}return ii}function Wl(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Xl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,G,et){let it=Ft.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=G,Ft.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let et=Ft.get(E);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0};let Zl=O.createFramebuffer();this.setRenderTarget=function(E,G=0,et=0){z=E,U=G,P=et;let it=!0,Z=null,yt=!1,Rt=!1;if(E){let Dt=Ft.get(E);if(Dt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(O.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)se.setupRenderTarget(E);else if(Dt.__hasExternalTextures)se.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(Dt.__boundDepthTexture!==Zt){if(Zt!==null&&Ft.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(E)}}let jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Rt=!0);let te=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(te[G])?Z=te[G][et]:Z=te[G],yt=!0):E.samples>0&&se.useMultisampledRTT(E)===!1?Z=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(te)?Z=te[et]:Z=te,F.copy(E.viewport),W.copy(E.scissor),$=E.scissorTest}else F.copy(Tt).multiplyScalar(H).floor(),W.copy(Ht).multiplyScalar(H).floor(),$=Nt;if(et!==0&&(Z=Zl),Vt.bindFramebuffer(O.FRAMEBUFFER,Z)&&it&&Vt.drawBuffers(E,Z),Vt.viewport(F),Vt.scissor(W),Vt.setScissorTest($),yt){let Dt=Ft.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,et)}else if(Rt){let Dt=G;for(let jt=0;jt<E.textures.length;jt++){let te=Ft.get(E.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,te.__webglTexture,et,Dt)}}else if(E!==null&&et!==0){let Dt=Ft.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,et)}w=-1},this.readRenderTargetPixels=function(E,G,et,it,Z,yt,Rt,kt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){Vt.bindFramebuffer(O.FRAMEBUFFER,Dt);try{let jt=E.textures[kt],te=jt.format,Zt=jt.type;if(!Jt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-it&&et>=0&&et<=E.height-Z&&(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(G,et,it,Z,St.convert(te),St.convert(Zt),yt))}finally{let jt=z!==null?Ft.get(z).__webglFramebuffer:null;Vt.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,G,et,it,Z,yt,Rt,kt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt)if(G>=0&&G<=E.width-it&&et>=0&&et<=E.height-Z){Vt.bindFramebuffer(O.FRAMEBUFFER,Dt);let jt=E.textures[kt],te=jt.format,Zt=jt.type;if(!Jt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+kt),O.readPixels(G,et,it,Z,St.convert(te),St.convert(Zt),0);let Qt=z!==null?Ft.get(z).__webglFramebuffer:null;Vt.bindFramebuffer(O.FRAMEBUFFER,Qt);let Pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rp(O,Pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.deleteBuffer(Ot),O.deleteSync(Pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,et=0){let it=Math.pow(2,-et),Z=Math.floor(E.image.width*it),yt=Math.floor(E.image.height*it),Rt=G!==null?G.x:0,kt=G!==null?G.y:0;se.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,Rt,kt,Z,yt),Vt.unbindTexture()};let ql=O.createFramebuffer(),To=O.createFramebuffer();this.copyTextureToTexture=function(E,G,et=null,it=null,Z=0,yt=null){yt===null&&(Z!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=Z,Z=0):yt=0);let Rt,kt,Dt,jt,te,Zt,Ot,Qt,Pe,be=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(et!==null)Rt=et.max.x-et.min.x,kt=et.max.y-et.min.y,Dt=et.isBox3?et.max.z-et.min.z:1,jt=et.min.x,te=et.min.y,Zt=et.isBox3?et.min.z:0;else{let xe=Math.pow(2,-Z);Rt=Math.floor(be.width*xe),kt=Math.floor(be.height*xe),E.isDataArrayTexture?Dt=be.depth:E.isData3DTexture?Dt=Math.floor(be.depth*xe):Dt=1,jt=0,te=0,Zt=0}it!==null?(Ot=it.x,Qt=it.y,Pe=it.z):(Ot=0,Qt=0,Pe=0);let pe=St.convert(G.format),Yt=St.convert(G.type),zt;G.isData3DTexture?(se.setTexture3D(G,0),zt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(se.setTexture2DArray(G,0),zt=O.TEXTURE_2D_ARRAY):(se.setTexture2D(G,0),zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Kt=O.getParameter(O.UNPACK_ROW_LENGTH),ii=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ki=O.getParameter(O.UNPACK_SKIP_PIXELS),Ie=O.getParameter(O.UNPACK_SKIP_ROWS),nr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,te),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Ee=E.isDataArrayTexture||E.isData3DTexture,We=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let xe=Ft.get(E),ze=Ft.get(G),Xe=Ft.get(xe.__renderTarget),un=Ft.get(ze.__renderTarget);Vt.bindFramebuffer(O.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let zi=0;zi<Dt;zi++)Ee&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,Z,Zt+zi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(G).__webglTexture,yt,Pe+zi)),O.blitFramebuffer(jt,te,Rt,kt,Ot,Qt,Rt,kt,O.DEPTH_BUFFER_BIT,O.NEAREST);Vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ft.has(E)){let xe=Ft.get(E),ze=Ft.get(G);Vt.bindFramebuffer(O.READ_FRAMEBUFFER,ql),Vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,To);for(let Xe=0;Xe<Dt;Xe++)Ee?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,Z,Zt+Xe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Z),We?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.__webglTexture,yt,Pe+Xe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ze.__webglTexture,yt),Z!==0?O.blitFramebuffer(jt,te,Rt,kt,Ot,Qt,Rt,kt,O.COLOR_BUFFER_BIT,O.NEAREST):We?O.copyTexSubImage3D(zt,yt,Ot,Qt,Pe+Xe,jt,te,Rt,kt):O.copyTexSubImage2D(zt,yt,Ot,Qt,jt,te,Rt,kt);Vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else We?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(zt,yt,Ot,Qt,Pe,Rt,kt,Dt,pe,Yt,be.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,yt,Ot,Qt,Pe,Rt,kt,Dt,pe,be.data):O.texSubImage3D(zt,yt,Ot,Qt,Pe,Rt,kt,Dt,pe,Yt,be):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Ot,Qt,Rt,kt,pe,Yt,be.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Ot,Qt,be.width,be.height,pe,be.data):O.texSubImage2D(O.TEXTURE_2D,yt,Ot,Qt,Rt,kt,pe,Yt,be);O.pixelStorei(O.UNPACK_ROW_LENGTH,Kt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ii),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ki),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,nr),yt===0&&G.generateMipmaps&&O.generateMipmap(zt),Vt.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&se.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?se.setTextureCube(E,0):E.isData3DTexture?se.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?se.setTexture2DArray(E,0):se.setTexture2D(E,0),Vt.unbindTexture()},this.resetState=function(){U=0,P=0,z=null,Vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};function Hp(n,t){let e=new Map,[r,o,a]=n.merc,c=0,u=[],d=0,f=!1,p=0,m="",_=0,v=0;function b(){if(!f)for(;d<8&&u.length;){let A=function(N){x.done||(x.done=!0,clearTimeout(R),d--,x.ok=N,x.error=!N,!f&&(N?v++:_++,p||(p=setTimeout(()=>{p=0,f||t(!v&&!d&&!u.length&&_>0)},120)),b()))},x=u.shift();if(x.img||x.error)continue;d++;let D=x.img=new Image;D.crossOrigin="anonymous";let R=setTimeout(()=>A(!1),12500);D.onload=()=>A(!0),D.onerror=()=>A(!1),D.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/"+x.key}}function C({u:x,v:D,w:R},A){let N=Math.max(7,Math.min(19,Math.floor(Math.log2(Math.min(9.7,A/256)/(R*a))))),U=2**N,P=1/(U*a),z=(r+x*a)*U,w=(o+D*a)*U,T=R/P,F=[N,Math.floor(z),Math.floor(w),Math.ceil(z+T),Math.ceil(w+T)].join();if(m===F)return;m=F,c=N;let W=[];for(let $=Math.floor(w);$<w+T;$++)for(let J=Math.floor(z);J<z+T;J++){let st=N+"/"+$+"/"+J,X=e.get(st)||{key:st,z:N,u:(J/U-r)/a,v:($/U-o)/a,w:P};e.delete(st),e.set(st,X),X.img||W.push(X)}for(W.sort(($,J)=>Math.hypot($.u+P/2-x-R/2,$.v+P/2-D-R/2)-Math.hypot(J.u+P/2-x-R/2,J.v+P/2-D-R/2)),u=W;e.size>235;)e.delete(e.keys().next().value);b()}function y(x,D,R){let A=R/D.w,N=0;for(let U of Array.from(e.values()).filter(P=>P.ok).sort((P,z)=>P.z-z.z)){let P=Math.round((U.u-D.u)*A),z=Math.round((U.v-D.v)*A),w=Math.round((U.u+U.w-D.u)*A),T=Math.round((U.v+U.w-D.v)*A);P>=R||z>=R||w<=0||T<=0||(x.drawImage(U.img,P,z,w-P,T-z),U.z===c&&N++)}return{visible:N,zoom:c,loading:d+u.length,missing:[...e.values()].some(U=>U.z===c&&U.error&&U.u<D.u+D.w&&U.v<D.v+D.w&&U.u+U.w>D.u&&U.v+U.w>D.v)}}return{view:C,paint:y,retry(){m="",_=0,v=0,e.clear()},dispose(){f=!0,e.clear(),u=[],clearTimeout(p)}}}function Vp(n){let t=new Path2D,e=n.n,r=n.z;function o(a,c,u){let d=Math.min(r[a],r[c],r[u]),f=Math.max(r[a],r[c],r[u]);for(let p=Math.floor(d/10)*10+10;p<=f;p+=10){let _=function(v,b){if(r[v]<p==r[b]<p)return;let C=(p-r[v])/(r[b]-r[v]),y=(v%e*(1-C)+b%e*C)/(e-1),x=(Math.floor(v/e)*(1-C)+Math.floor(b/e)*C)/(e-1);m?t.moveTo(y,x):t.lineTo(y,x),m=!1},m=!0;_(a,c),_(c,u),_(u,a)}}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){let u=a*e+c;o(u,u+e,u+1),o(u+e,u+e+1,u+1)}return t}function Gp(n,t,e){let r=[],o=[],a=[],c=[],u=new Path2D;function d(v,b){r.push(v.x-.5,0,v.y-.5),a.push((v.altitude-e)/n.width,b?4/n.width:-2/n.width),o.push(...b?[.91,.83,.66]:[.41,.32,.21])}for(let[v,b]of n.buildings.entries()){let C=r.length/3,y=Math.abs(b.reduce((A,[N,U],P)=>{let[z,w]=b[(P+1)%b.length];return A+N*w-z*U},0))*n.width**2/2,x=b[0];u.moveTo(...x);for(let A of b.slice(1))u.lineTo(...A);u.closePath();let D=b.map(([A,N])=>{let U=new re(A,N);return U.altitude=t(n,A,N),U}),R=os.triangulateShape(D,[]);if(R.length){for(let[A,N,U]of R)d(D[A],!0),d(D[U],!0),d(D[N],!0);os.isClockWise(D)||D.reverse(),D.forEach((A,N)=>{let U=D[(N+1)%D.length];d(A,!0),d(U,!0),d(U,!1),d(A,!0),d(U,!1),d(A,!1)}),c.push({start:C,end:r.length/3,area:y,id:v})}}let f=new Ui;f.setAttribute("position",new ai(r,3)),f.setAttribute("color",new ai(o,3));let p=new ri(f,new vr({vertexColors:!0,side:mi,flatShading:!0}));function m(v){let b=f.attributes.position;for(let C=0;C<b.count;C++)b.setY(C,a[2*C]*v+a[2*C+1]);b.needsUpdate=!0,f.computeVertexNormals(),f.computeBoundingSphere()}function _(v){let b=new Set(n.sites[v].hits),C=f.attributes.color;for(let{id:y,start:x,end:D}of c){let R=b.has(y);for(let A=x;A<D;A++)a[2*A+1]>0?C.setXYZ(A,...R?[1,.47,.105]:[.9,.82,.69]):C.setXYZ(A,...R?[.38,.13,.036]:[.36,.28,.2])}C.needsUpdate=!0}return{mesh:p,scale:m,tint:_,shade:u}}var Wp={type:"change"},Uu={type:"start"},Zp={type:"end"},El=new gr,Xp=new Ri,Qy=Math.cos(70*fu.DEG2RAD),Ke=new j,vi=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Du=1e-6,Cl=class extends uo{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xn.ROTATE,MIDDLE:Xn.DOLLY,RIGHT:Xn.PAN},this.touches={ONE:Zn.ROTATE,TWO:Zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Ii,this._lastTargetPosition=new j,this._quat=new Ii().setFromUnitVectors(t.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wn,this._sphericalDelta=new Wn,this._scale=1,this._panOffset=new j,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new j,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eb.bind(this),this._onPointerDown=tb.bind(this),this._onPointerUp=ib.bind(this),this._onContextMenu=cb.bind(this),this._onMouseWheel=sb.bind(this),this._onKeyDown=ob.bind(this),this._onTouchStart=ab.bind(this),this._onTouchMove=lb.bind(this),this._onMouseDown=nb.bind(this),this._onMouseMove=rb.bind(this),this._interceptControlDown=ub.bind(this),this._interceptControlUp=hb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wp),this.update(),this.state=Ce.NONE}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=vi:r>Math.PI&&(r-=vi),o<-Math.PI?o+=vi:o>Math.PI&&(o-=vi),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let u=Ke.length();c=this._clampDistance(u*this._scale);let d=u-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){let u=new j(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;let f=new j(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<Qy?this.object.lookAt(this.target):(Xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(Xp,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Du||this._lastTargetPosition.distanceToSquared(this.target)>Du?(this.dispatchEvent(Wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vi/60*this.autoRotateSpeed*t:vi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let r=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;Ke.copy(o).sub(this.target);let a=Ke.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/r.clientHeight,this.object.matrix),this._panUp(2*e*a/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),o=t-r.left,a=e-r.top,c=r.width,u=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(r,o)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(r*r+o*o);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let r=this._getSecondPointerPosition(t),o=.5*(t.pageX+r.x),a=.5*(t.pageY+r.y);this._rotateEnd.set(o,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(vi*this._rotateDelta.x/e.clientHeight),this._rotateUp(vi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new re,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function tb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function eb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ib(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zp),this.state=Ce.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function nb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ce.DOLLY;break;case Xn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}break;case Xn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uu)}function rb(n){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function sb(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zp))}function ob(n){this.enabled!==!1&&this._handleKeyDown(n)}function ab(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ce.TOUCH_ROTATE;break;case Zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ce.TOUCH_DOLLY_PAN;break;case Zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(Uu)}function lb(n){switch(this._trackPointer(n),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ce.NONE}}function cb(n){this.enabled!==!1&&n.preventDefault()}function ub(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ni=(n,t,e)=>Math.min(e,Math.max(t,n));function fb(n){return new Promise((t,e)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>t(r),r.onerror=e,r.src=n})}function Ou(n){let t=document.createElement("canvas");return t.width=n,t.height=n,t}function Jn(n,t,e,r=n.z){let o=n.n-1,a=Ni(t,0,1)*o,c=Ni(e,0,1)*o,u=Math.min(Math.floor(a),o-1),d=Math.min(Math.floor(c),o-1),f=a-u,p=c-d,m=d*n.n+u;return(r[m]*(1-f)+r[m+1]*f)*(1-p)+(r[m+n.n]*(1-f)+r[m+n.n+1]*f)*p}function db(n){let t=n.n,e=n.width/(t-1),r=n.z;return r.map((o,a)=>{let c=a%t,u=Math.floor(a/t),d=c===0?0:1,f=c===t-1?0:1,p=u===0?0:1,m=u===t-1?0:1;return Math.atan(Math.hypot((r[a+f]-r[a-d])/(d+f),(r[a+t*m]-r[a-t*p])/(p+m))/e)*180/Math.PI})}var pb=["#124c56","#478673","#aebd84","#e6ce92","#df9b60","#b76144","#fff1d7"],mb=["#296657","#85ac82","#efdf99","#e8a662","#cf6247","#983c3a"];function gb(n){let t=Ou(256),e=t.getContext("2d"),r=e.createLinearGradient(0,0,256,0);return n.forEach((o,a)=>r.addColorStop(a/(n.length-1),o)),e.fillStyle=r,e.fillRect(0,0,256,1),e.getImageData(0,0,256,1).data}function qp(n,t,e,r,o){let c=Ou(1024),u=c.getContext("2d"),d=u.createImageData(1024,1024),f=gb(o);for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){let _=4*(m+1024*p),v=Jn(n,m/1024,p/1024,t),b=4*Ni(Math.round((v-e)*255/(r-e||1)),0,255);d.data[_]=f[b],d.data[_+1]=f[b+1],d.data[_+2]=f[b+2],d.data[_+3]=255}return u.putImageData(d,0,0),c}function Yp(n,t,e){let r=t.z.reduce((V,K)=>Math.min(V,K),1/0),o=t.z.reduce((V,K)=>Math.max(V,K),-1/0),a=db(t),c=t.n,u=o-r,d=(r+o)/2,f=new $s,p=new br(-1,1,1,-1,.001,30),m=document.createElement("canvas");m.className="model",m.tabIndex=0,m.setAttribute("aria-label","3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate."),n.append(m);let _=m.getContext("webgl2",{alpha:!0,antialias:!0}),v=_?new Tl({alpha:!0,antialias:!0,canvas:m,context:_}):null;v&&v.setPixelRatio(Math.min(window.devicePixelRatio,2));let b=new Cl(p,m);b.enableDamping=!1,b.minZoom=1,b.zoomToCursor=!0,b.maxZoom=Math.min(160,t.width/95),b.maxPolarAngle=Math.PI*.38,b.minPolarAngle=.03,b.screenSpacePanning=!1,b.zoomSpeed=.85,b.panSpeed=.72;let C=1.45,y="satellite",x=e.active,D=!1,R=0,A=!1,N=Ou(_&&n.clientWidth>700?2560:1792),U=N.getContext("2d",{willReadFrequently:!_}),P=new js(N);P.colorSpace=di,P.anisotropy=_?Math.min(8,v.capabilities.getMaxAnisotropy()):1;let z=new _r(1,1,c-1,c-1);z.rotateX(-Math.PI/2);let w=new ro({map:P,roughness:1,side:mi}),T=new ri(z,w);f.add(T);let F=Gp(t,Jn,d);f.add(F.mesh),F.tint(x);let W=!1,$,J={u:0,v:0,w:1},st,X=!1,xt=Hp(t,V=>{if(!(y!=="satellite"||D)){if(V){X=!0,Mt("height");return}O()}});function H(){let V=n.clientWidth,K=n.clientHeight,Q=2*p.right/p.zoom,ft=2*p.top/p.zoom,wt=b.getAzimuthalAngle(),St=b.getPolarAngle(),dt=Math.abs(Math.cos(wt)),It=Math.abs(Math.sin(wt)),k=ft/Math.cos(St)+Math.tan(St)*u*C/t.width,ut=Math.min(1,Math.max(Q*dt+k*It,Q*It+k*dt)*1.08),vt=Ni(.5+b.target.x-ut/2,0,1-ut),Et=Ni(.5+b.target.z-ut/2,0,1-ut);return{u:vt,v:Et,w:ut}}function ht(){D||(J=H(),y==="satellite"&&xt.view(J,N.width),O())}function bt(){let V=b.target,K=Ni(V.x,-.48,.48),Q=Ni(V.z,-.48,.48),ft=(Jn(t,K+.5,Q+.5)-d)*C/t.width;p.position.x+=K-V.x,p.position.z+=Q-V.z,p.position.y+=ft-V.y,V.set(K,ft,Q),ve(),clearTimeout(st),st=setTimeout(ht,150)}let Tt=new Ui,Ht=new ri(Tt,new vr({vertexColors:!0,side:mi,flatShading:!0}));f.add(Ht);let Nt=new lo(16774364,2.05);f.add(Nt,new ao(16186623,16767933,1.7));let Ct=[];for(let V=0;V<c-1;V++)Ct.push(V);for(let V=0;V<c-1;V++)Ct.push(V*c+c-1);for(let V=c-1;V>0;V--)Ct.push((c-1)*c+V);for(let V=c-1;V>0;V--)Ct.push(V*c);let $t=new ai(new Float32Array(Ct.length*6*3),3),nt=new ai(new Float32Array(Ct.length*6*3),3);Tt.setAttribute("position",$t),Tt.setAttribute("color",nt);let ct=t.sites.map((V,K)=>{let Q=document.createElement("button");return Q.className="flagPin flag"+K,Q.textContent=String.fromCharCode(65+K),Q.title="Select site "+Q.textContent,Q.onclick=()=>e.select(K),n.append(Q),Q}),Lt={height:qp(t,t.z,r,o,pb),slope:qp(t,a,0,25,mb)},qt=null,At=[],ne=!1,Te=null;function O(){let V=N.width,K=U;K.clearRect(0,0,V,V);let Q=J,ft=V/Q.w;if(P.repeat.set(1/Q.w,1/Q.w),P.offset.set(-Q.u/Q.w,1-(1-Q.v)/Q.w),K.imageSmoothingEnabled=y!=="cover",K.drawImage(Lt[y]||Lt.height,-Q.u*ft,-Q.v*ft,ft,ft),y==="satellite"){let dt=xt.paint(K,Q,V);e.legend(dt.visible||!dt.loading?"satellite":"loading",r,o,dt.missing?"Partial imagery \xB7 elevation fills gaps":null,dt)}if(K.save(),K.scale(ft,ft),K.translate(-Q.u,-Q.v),F.mesh.visible){let dt=4/(Nt.position.y*t.width);K.save(),K.translate(-Nt.position.x*dt,-Nt.position.z*dt),K.fillStyle="#1b140e75",K.fill(F.shade),K.restore()}W&&($||=Vp(t),K.lineWidth=2/ft,K.strokeStyle=y==="satellite"?"#fff7d5a0":"#16392886",K.stroke($)),K.scale(1/V,1/V);let wt=Q.w*1.35;function St(dt,It,k,ut,vt){K.save(),K.beginPath(),dt.forEach(([Et,_t],lt)=>lt===0?K.moveTo(Et*V,_t*V):K.lineTo(Et*V,_t*V)),K.closePath(),K.lineJoin="round",K.fillStyle=It+k,K.fill(),K.setLineDash(vt.map(Et=>Et*wt)),K.strokeStyle="#102925cc",K.lineWidth=(ut+5)*wt,K.stroke(),K.lineWidth=ut*wt,K.strokeStyle=It,K.stroke(),K.restore()}for(let dt of t.exclude)St(dt,"#ff9691","83",5,[14,10]);if(t.sites.forEach((dt,It)=>St(dt.points,It?"#7eefff":"#e2ff71",x===It?"23":"17",It===x?5.5:4,It===x?[]:[22,14])),At.length){K.save(),K.beginPath(),At.forEach(([It,k],ut)=>ut?K.lineTo(It*V,k*V):K.moveTo(It*V,k*V)),K.strokeStyle="#173c38",K.lineWidth=10*wt,K.stroke(),K.strokeStyle="#ffffff",K.lineWidth=4*wt,K.stroke();for(let[It,k]of At)K.beginPath(),K.arc(It*V,k*V,11*wt,0,Math.PI*2),K.fillStyle="#fff",K.fill(),K.strokeStyle="#15392d",K.lineWidth=4*wt,K.stroke();K.restore()}K.restore(),P.needsUpdate=!0,qt=null,ct.forEach((dt,It)=>dt.classList.toggle("active",It===x)),ve()}function ge(V){return(t.z[V]-d)*C/t.width}function ee(V){C=V,F.scale(C);let K=z.attributes.position;for(let ft=0;ft<t.z.length;ft++)K.setY(ft,ge(ft));K.needsUpdate=!0,z.computeVertexNormals(),z.computeBoundingSphere();let Q=(r-d)*C/t.width-.047;Ct.forEach((ft,wt)=>{let St=Ct[(wt+1)%Ct.length];[ft,St,ft,St,St,ft].forEach((dt,It)=>{let k=It===2||It===4||It===5;$t.setXYZ(wt*6+It,K.getX(dt),k?Q:K.getY(dt),K.getZ(dt)),nt.setXYZ(wt*6+It,...k?[.115,.072,.044]:[.48,.328,.188])})}),$t.needsUpdate=!0,nt.needsUpdate=!0,Tt.computeVertexNormals(),Tt.computeBoundingSphere(),bt(),ve()}function Jt(V,K){let Q=(Jn(t,V,K)-d)*C/t.width;return new j(V-.5,Q,K-.5).project(p)}function Vt(){if(D)return;R=0,p.updateMatrixWorld();let V=H();(V.u<J.u-.001||V.v<J.v-.001||V.u+V.w>J.u+J.w+.001||V.v+V.w>J.v+J.w+.001)&&(J={u:0,v:0,w:1},O()),e.scale(t.width*p.right*2/p.zoom/n.clientWidth),v?v.render(f,p):(qt||(qt=U.getImageData(0,0,N.width,N.height)),xb(m,z,Tt,p,Nt,qt,J,F.mesh)),ct.forEach((ft,wt)=>{let St=Jt(...t.sites[wt].center);ft.style.left=(St.x+1)*50+"%",ft.style.top=(1-St.y)*50+"%"});let K=new j(0,0,-1).project(p),Q=new j().project(p);e.bearing(Math.atan2((K.x-Q.x)*n.clientWidth,(K.y-Q.y)*n.clientHeight)*180/Math.PI)}function ve(){!R&&!D&&(R=requestAnimationFrame(Vt))}function Ft(){let V=n.clientWidth,K=n.clientHeight;if(!V||!K)return;if(v)v.setSize(V,K,!1);else{let ft=Math.min(1,1580/Math.max(V,K));m.width=Math.round(V*ft),m.height=Math.round(K*ft)}let Q=Math.max(.43,.53*K/V);p.top=Q,p.bottom=-Q,p.right=Q*V/K,p.left=-p.right,p.updateProjectionMatrix(),bt()}function se(V){let K=t.sites[x],Q=V==="focus",ft=V==="top",[wt,St]=Q?K.center:[.5,.5],dt=K.points.map(Et=>Et[0]),It=K.points.map(Et=>Et[1]),k=Q?Math.max(Math.max(...dt)-Math.min(...dt),Math.max(...It)-Math.min(...It))*t.width:t.footprint,ut=Math.min(2*p.right,2*p.top),vt=Math.max(Q?210:540,k*(Q?1.42:1.83));b.target.set(wt-.5,(Jn(t,wt,St)-d)*C/t.width,St-.5),p.position.set(...ft?[0,3,.092]:V==="low"?[1.3,1.34,2.65]:[1.08,2.04,2.7]).add(b.target),p.zoom=V==="wide"?1.35:Ni(ut*t.width/vt,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),bt(),ht()}function Fe(){se("home")}function Le(V,K=0){let Q=new Wn().setFromVector3(p.position.clone().sub(b.target));Q.theta+=V,Q.phi=Ni(Q.phi+K,b.minPolarAngle,b.maxPolarAngle),p.position.setFromSpherical(Q).add(b.target),b.update(),ve()}function I(V){p.zoom=Ni(p.zoom*V,b.minZoom,b.maxZoom),p.updateProjectionMatrix(),bt()}function S(V){let K=V*Math.PI/180;Nt.position.set(Math.sin(K),.87,-Math.cos(K)),O()}let Y=new ResizeObserver(Ft);Y.observe(n),b.addEventListener("change",bt),b.addEventListener("start",()=>A=!0),b.addEventListener("end",()=>A=!1),m.onkeydown=V=>{let K={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.16],ArrowRight:[.16]}[V.key];K&&(V.preventDefault(),Le(...K))};let at=new co;function mt(V,K=!1){if(A||V.buttons||D)return;let Q=m.getBoundingClientRect();at.setFromCamera({x:(V.clientX-Q.left)/Q.width*2-1,y:1-(V.clientY-Q.top)/Q.height*2},p);let ft=at.intersectObject(T)[0];if(!ft)return e.hover();let{x:wt,y:St}=ft.uv,[dt,It,k]=t.merc;if(e.hover(Jn(t,wt,1-St),Jn(t,wt,1-St,a),(dt+wt*k)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(It+(1-St)*k))))*180/Math.PI),K&&ne){if(At.length===1&&Math.hypot(At[0][0]-wt,At[0][1]-(1-St))*t.width<30){e.profile("Choose a point at least 30 m from the first.");return}if(At.push([wt,1-St]),O(),At.length===1){e.profile("Choose the second point.");return}ne=!1,m.classList.remove("tracing");let[ut,vt]=At,Et=Math.hypot(ut[0]-vt[0],ut[1]-vt[1])*t.width,_t=Array.from({length:101},(lt,Bt)=>Jn(t,ut[0]+Bt/100*(vt[0]-ut[0]),ut[1]+Bt/100*(vt[1]-ut[1])));e.profile({dist:Et,z:_t})}}let rt=0;m.onpointermove=V=>{V.timeStamp-rt>75&&(rt=V.timeStamp,mt(V))},m.onpointerleave=()=>e.hover(),m.addEventListener("pointerdown",V=>{Te=[V.clientX,V.clientY]}),m.onclick=V=>mt(V,!!Te&&Math.hypot(V.clientX-Te[0],V.clientY-Te[1])<6);function Gt(V){At=[],ne=V,m.classList.toggle("tracing",V),O(),e.profile(V?"Choose two points on the surface.":null)}async function Mt(V){if(y=V,V==="satellite"){X&&(X=!1,xt.retry()),ht();return}if(O(),Lt[V]){e.legend(V,r,o,X?"Imagery unavailable. Showing elevation.":null),X=!1;return}e.legend("loading",r,o);try{V==="cover"&&(Lt[V]=await fb("data:image/png;base64,"+t.cover)),!D&&y===V&&(O(),e.legend(y,r,o))}catch{!D&&y===V&&(y="height",O(),e.legend(y,r,o,"Imagery unavailable. Showing elevation."))}}return Ft(),S(305),ee(C),Fe(),Mt("satellite"),{reset:Fe,preset:se,contours(V){W=V,O()},buildings(V){F.mesh.visible=V,O()},measure:Gt,rotate:Le,zoom:I,exaggerate:ee,lighting:S,changeLayer:Mt,select(V){x=V,F.tint(x),O()},dispose(){D=!0,clearTimeout(st),xt.dispose(),F.mesh.geometry.dispose(),F.mesh.material.dispose(),cancelAnimationFrame(R),Y.disconnect(),b.dispose();for(let V of[z,Tt,w,P,Ht.material,v])V?.dispose();ct.forEach(V=>V.remove()),m.remove()}}}function xb(n,t,e,r,o,a,c,u){let d=n.getContext("2d"),f=n.width,p=n.height,m=d.createImageData(f,p),_=new Float32Array(f*p).fill(1/0),v=o.position.clone().normalize(),b=new Be().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements;function C(y,x){let D=y.attributes.position.array,R=y.attributes.normal.array,A=y.attributes.uv?.array,N=y.index?.array,U=new Float32Array(D.length),P=new Float32Array(D.length/3);for(let w=0;w<D.length;w+=3){let T=D[w],F=D[w+1],W=D[w+2];U[w]=(b[0]*T+b[4]*F+b[8]*W+b[12]+1)*.5*f,U[w+1]=(1-b[1]*T-b[5]*F-b[9]*W-b[13])*.5*p,U[w+2]=b[2]*T+b[6]*F+b[10]*W+b[14],P[w/3]=.7+.42*Math.max(0,R[w]*v.x+R[w+1]*v.y+R[w+2]*v.z)}let z=N?N.length:D.length/3;for(let w=0;w<z;w+=3){let T=N?N[w]:w,F=N?N[w+1]:w+1,W=N?N[w+2]:w+2,$=U[3*T],J=U[3*T+1],st=U[3*F],X=U[3*F+1],xt=U[3*W],H=U[3*W+1],ht=(X-H)*($-xt)+(xt-st)*(J-H);if(Math.abs(ht)<1e-4)continue;let bt=Math.min(f-1,Math.ceil(Math.max($,st,xt))),Tt=Math.min(p-1,Math.ceil(Math.max(J,X,H))),Ht=Math.max(0,Math.floor(Math.min($,st,xt)));for(let Nt=Math.max(0,Math.floor(Math.min(J,X,H)));Nt<=Tt;Nt++)for(let Ct=Ht;Ct<=bt;Ct++){let $t=((X-H)*(Ct-xt)+(xt-st)*(Nt-H))/ht,nt=((H-J)*(Ct-xt)+($-xt)*(Nt-H))/ht,ct=1-$t-nt;if(Math.min($t,nt,ct)<-1e-5)continue;let Lt=$t*U[3*T+2]+nt*U[3*F+2]+ct*U[3*W+2],qt=Nt*f+Ct;if(Lt>_[qt])continue;_[qt]=Lt;let At=4*qt,ne=$t*P[T]+nt*P[F]+ct*P[W];if(x){let Te=Ni(($t*A[T*2]+nt*A[F*2]+ct*A[W*2]-c.u)/c.w*a.width|0,0,a.width-1),ge=4*(Ni((1-$t*A[T*2+1]-nt*A[F*2+1]-ct*A[W*2+1]-c.v)/c.w*a.height|0,0,a.height-1)*a.width+Te);m.data[At]=a.data[ge]*ne,m.data[At+1]=a.data[ge+1]*ne,m.data[At+2]=a.data[ge+2]*ne}else{let Te=y.attributes.color.array;for(let O=0;O<3;O++)m.data[At+O]=Math.sqrt($t*Te[T*3+O]+nt*Te[F*3+O]+ct*Te[W*3+O])*255*ne}m.data[At+3]=255}}}C(e,!1),C(t,!0),u.visible&&C(u.geometry,!1),d.putImageData(m,0,0)}var de=n=>document.getElementById(n),ke=(n,t=0)=>n.toLocaleString("en-US",{maximumFractionDigits:t}),Nu=(n,t,e)=>'<button data-model="'+n+'" title="'+t+'" aria-label="'+t+'"><i data-lucide="'+e+'"></i></button>',Kn=(n,t)=>'<div class="telem"><span>'+n+"</span><b>"+t+"</b></div>",gs=(n,t)=>'<span><i style="background:'+n+'"></i>'+t+"</span>",Pl="produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";function Jp({state:n,selected:t,api:e,ink:r,onSelect:o,leave:a}){let c=de("twin"),u=t==="B"?1:0,d,f,p=!1,m=[],_=!1;c.hidden=!1,c.innerHTML=`<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><button class="float toMap" data-model="leave"><i data-lucide="arrow-left"></i> 2D planner</button>
 <button class="float transectStart" data-model="measure"><i data-lucide="route"></i><span>Elevation profile</span></button><button class="float expandTw" data-model="expand" title="Expand scene" aria-label="Expand scene"><i data-lucide="maximize-2"></i></button><div class="float orientation"><span id="north">\u2191</span>N</div></div>
 <div class="float presets" aria-label="Camera views"><button data-model="focus"><i data-lucide="focus"></i>Site</button><button data-model="top"><i data-lucide="view"></i>Top</button><button data-model="low"><i data-lucide="mountain"></i>Low</button><button data-model="wide"><i data-lucide="globe-2"></i>Wide</button></div>
 <div id="groundScale"></div>
 <div id="readout" class="float" hidden></div>
 <div id="twinZoom" class="float">${Nu("reset","Reset camera","scan")}${Nu("zoomin","Zoom in","plus")}${Nu("zoomout","Zoom out","minus")}</div>
 <div class="bottomTw"><div id="twLayer" class="float"><button data-model="satellite" class="chosen">Satellite</button><button data-model="height">Elevation</button><button data-model="slope">Slope</button><button data-model="cover">Land cover</button></div>
 <div id="twKey"></div></div>
 <div id="transect" hidden></div><div id="spin" role="status">Building the surface\u2026</div>
 <div class="credit"><span id="tilesCredit"></span><span id="buildingCredit"></span>Copernicus GLO-30 \xB7 <button data-act="sources">Credits</button></div>
 </div>
 <aside class="modelPanel"><div id="twinHeading"><div class="row"><span class="eyebrow">3D terrain twin</span><div id="pinSwitch"></div></div><h1 id="planTitle"></h1>
 <div id="sizeInfo"></div></div>
 <div id="twScroll">
 <section id="terrainStats"></section>
 <section id="settings3d"><h2>Scene layers</h2>
 <label class="overlay3"><i data-lucide="building-2"></i> Buildings <input type="checkbox" id="showBuildings" checked></label>
 <div id="buildingStatus" class="hint3"></div>
 <label class="overlay3"><i data-lucide="mountain"></i> 10 m contours <input type="checkbox" id="showLines"></label>
 </section><section id="lighting3d"><h2>Terrain & light</h2>
 <label for="relief">Vertical scale <b id="reliefVal">1.45\xD7</b></label><input id="relief" type="range" min="1" max="4" step="0.05" value="1.45">
 <label for="light">Light direction <b id="lightVal">305\xB0</b></label><input id="light" type="range" min="0" max="360" step="5" value="305">
 <div class="hint3">Drag to orbit \xB7 Scroll or pinch to zoom \xB7 Right-drag to pan</div></section>
 <section id="conditions"></section>
 <section class="twinNote"><b>About this model</b> Amber roofs mark detected footprints touching the selected site. Building heights and shadows are illustrative. Surface elevations include vegetation and structures. Vertical scale and lighting affect the view only. Use the 2D planner to edit a site or verify habitats.</section>
 </div>
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`,de("planTitle").textContent=n.name;let v=de("twinAction").querySelector("button");v.innerHTML=n.B?'Compare plans in 2D <i data-lucide="arrow-right"></i>':'Find an alternative in 2D <i data-lucide="arrow-right"></i>';function b(){let P=m[u];de("conditions").innerHTML='<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" '+(_?"disabled":"")+">"+(_?"Loading\u2026":P?"Refresh":"Load weather")+"</button></div>"+(P&&!P.error?'<div class="weather">'+Kn("Temperature",ke(P.temperature_2m,1)+" \xB0C")+Kn("Humidity",ke(P.relative_humidity_2m)+"%")+Kn("Wind",ke(P.wind_speed_10m,1)+" km/h")+Kn("From",ke(P.wind_direction_10m)+"\xB0")+'</div><div class="hint3">'+P.time.slice(0,16).replace("T"," \xB7 ")+' GST \xB7 Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>':'<div class="hint3">'+(P?.error?"Weather unavailable. Retry later.":"Load the latest weather model for site "+(u?"B":"A")+". This shares its center rounded to 0.01\xB0 with Open-Meteo.")+"</div>")}async function C(){let P=u;_=!0,b();try{let z=await e({center:n[P?"B":"A"].center},"weather");if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(z.time))throw Error();m[P]=z}catch{m[P]={error:!0}}finally{_=!1,p||b()}}function y(){let P=u?"B":"A",z=n[P],w=n.checks[P]?.counts;de("pinSwitch").innerHTML=n.B?'<div class="switch"><button data-model="A" class="'+(u?"":"on")+'">Site A</button><button data-model="B" class="'+(u?"on":"")+'">Site B</button></div>':'<span class="ready">Site A</span>',de("sizeInfo").textContent=ke(z.area/1e4,2)+" ha footprint"+(d?" \xB7 "+ke(d.width/1e3,2)+" km scene":"");let T=d?.sites[u].metrics,F='<div class="hint3">Loading elevation samples\u2026</div>';if(T){let W=T.maximum-T.minimum;if(F='<div class="elevNumbers"><div>Mean surface height<b>'+ke(T.mean)+" <em>m</em></b></div><div>Mean slope<b>"+ke(T.slope,1)+'\xB0</b></div></div><div class="miniTable">'+Kn("Elevation range",ke(T.minimum)+" \u2013 "+ke(T.maximum)+" m")+Kn("Vegetation overlap",(z.cover[1]>0&&z.cover[1]<50?"&lt;0.01":ke(z.cover[1]/1e4,2))+" ha")+(d.width<=16e3?Kn("Building overlaps",'<span class="hitKey"></span>'+ke(d.sites[u].hits.length)+(d.cropped?" shown":" detected")):"")+Kn("EAD layers",w?w.some($=>$>0)?"Review matches":w.some($=>$===null)?"Incomplete":"No matches":"Unchecked")+'</div><div class="hint3">EGM2008 heights \xB7 '+T.step+" m sampling grid"+(T.small?" \xB7 Smaller than one sample cell. Use caution.":"")+"</div>",d.sites.length===2&&d.sites.every($=>$.metrics)){let $=d.sites[1-u].metrics,J=T.slope-$.slope;F+='<div class="relation">Site '+P+" has "+(Math.abs(J)<.05?"a similar mean slope to":ke(Math.abs(J),1)+"\xB0 "+(J>0?"higher":"lower")+" mean slope than")+" site "+(u?"A":"B")+".</div>"}}else d&&(F='<div class="hint3">Insufficient elevation coverage for site '+P+".</div>");de("terrainStats").innerHTML=F,b(),r()}function x(P){u=P,o(P?"B":"A"),f?.select(u),y()}let D=["satellite","height","slope","cover"];function R(P,z,w,T,F){if(p)return;let W=T?"<div>"+T+"</div>":"",$="";if(P==="loading"?$="Loading satellite imagery\u2026":P==="satellite"?$=F?.loading?"Refining satellite imagery\u2026":"Satellite \xB7 30 m terrain":P==="cover"?$=gs("#efce97","Bare")+gs("#4d9158","Green")+gs("#439db8","Water")+gs("#ae7867","Built")+gs("#b1ba57","Crops")+gs("#979aab","Unknown"):P==="height"?$=ke(z)+' m <i class="ramp"></i> '+ke(w)+" m":$='0\xB0 <i class="ramp grade"></i> 25\xB0+',de("twKey").innerHTML=W+$,de("tilesCredit").textContent=P==="satellite"?"Imagery \xA9 Esri, Maxar, Earthstar Geographics, GIS User Community \xB7 ":P==="cover"?"ESA WorldCover 2021 + Sentinel-2 \xB7 ":"",P!=="loading")for(let J of de("twLayer").children)J.classList.toggle("chosen",J.dataset.model===P)}function A(P){let z=de("transect"),w=c.querySelector("[data-model=measure]");if(z.hidden=!P,w.querySelector("span").textContent=P?"Clear profile":"Elevation profile",w.classList.toggle("tracing",!!P),!P)return;if(typeof P=="string"){z.textContent=P;return}let T=Math.min(...P.z),F=Math.max(...P.z),W=P.z.at(-1)-P.z[0],$=P.z.map((J,st)=>(st?"L":"M")+st*3+" "+(47-(J-T)*40/Math.max(F-T,1))).join(" ");z.innerHTML='<div class="row"><b>'+ke(P.dist)+" m across</b><span>"+ke(Math.abs(W),1)+" m "+(W<0?"drop":"rise")+'</span></div><svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="'+$+' L300 51 L0 51Z" fill="#d7efc4"/><path d="'+$+'" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min '+ke(T)+" m</span><span>Max "+ke(F)+" m</span></div>"}function N(P,z,w,T){let F=de("readout");F.hidden=P===void 0,F.hidden||(F.textContent=T.toFixed(5)+"\xB0 N  "+w.toFixed(5)+"\xB0 E   \xB7   "+ke(P)+" m   \xB7   "+ke(z,1)+"\xB0 slope")}c.onclick=P=>{let z=P.target.closest("button[data-model]");if(!z)return;let w=z.dataset.model;if(w==="leave"||w==="compare"){a(w==="compare");return}if(w==="weather"){C();return}if(w==="A"||w==="B"){x(w==="B"?1:0);return}if(w==="expand"){let T=c.classList.toggle("expanded"),F=T?"Restore panel":"Expand scene";z.innerHTML='<i data-lucide="'+(T?"minimize-2":"maximize-2")+'"></i>',z.setAttribute("aria-label",F),z.title=F,r(),window.scrollTo(0,0);return}if(f){if(["wide","top","low","focus"].includes(w))return f.preset(w);w==="measure"?f.measure(de("transect").hidden):w==="reset"?f.reset():w==="zoomin"||w==="zoomout"?f.zoom(w==="zoomin"?1.3:1/1.3):D.includes(w)&&f.changeLayer(w)}},de("showBuildings").onchange=P=>{f?.buildings(P.target.checked),de("buildingCredit").textContent=P.target.checked?"Microsoft footprints \xB7 ":""},de("showLines").onchange=P=>f?.contours(P.target.checked),de("relief").oninput=P=>{de("reliefVal").textContent=P.target.value+"\xD7",f?.exaggerate(+P.target.value)},de("light").oninput=P=>{de("lightVal").textContent=P.target.value+"\xB0",f?.lighting(+P.target.value)};function U(P){let z=de("spin");z.hidden=!1,z.textContent=P.message||"3D view unavailable. Return to the planner.",de("terrainStats").textContent="3D data unavailable for this extent.",c.querySelector("[data-model=measure]").hidden=!0,de("settings3d").hidden=!0,de("lighting3d").hidden=!0,c.querySelector(".presets").hidden=!0,de("twinZoom").hidden=!0,de("twLayer").hidden=!0}return y(),e({sites:[n.A,n.B].filter(Boolean).map(P=>P.coords),exclude:n.exclude},"terrain").then(P=>{if(p)return;d=P,P.sites.forEach((w,T)=>{n[T?"B":"A"].terrain=w.metrics});let z=P.buildings.length;de("buildingStatus").textContent=z?ke(z)+(P.cropped?" nearest":" detected")+" footprints \xB7 4 m illustrative height":P.width>16e3?"Unavailable for scenes wider than 16 km.":"No footprints in this extract.",de("showBuildings").checked=!!z,de("showBuildings").disabled=!z,de("buildingCredit").textContent=z?"Microsoft footprints \xB7 ":"",f=Yp(de("mesh"),P,{select:x,active:u,hover:N,profile:A,legend:R,scale:w=>{let T=w*105,F=10**Math.floor(Math.log10(T)),W=[5,2,1].find($=>$*F<=T)*F;de("groundScale").textContent=W>=1e3?ke(W/1e3,1)+" km":ke(W)+" m",de("groundScale").style.width=W/w+"px"},bearing:w=>de("north").style.transform="rotate("+w+"deg)"}),de("spin").hidden=!0,y(),f.exaggerate(+de("relief").value),f.lighting(+de("light").value)}).catch(P=>{p||U(P)}),()=>{p=!0,f?.dispose(),c.onclick=null,c.classList.remove("expanded"),c.hidden=!0,c.replaceChildren()}}var Ne=dg($p());var jp=(n,t,e=[])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(o=>{r.setAttribute(o,String(t[o]))}),e.length&&e.forEach(o=>{let a=jp(...o);r.appendChild(a)}),r},Qp=([n,t,e])=>jp(n,t,e);var _b=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),vb=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",yb=n=>n.flatMap(vb).map(e=>e.trim()).filter(Boolean).filter((e,r,o)=>o.indexOf(e)===r).join(" "),bb=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,r)=>e.toUpperCase()+r.toLowerCase()),Fu=(n,{nameAttr:t,icons:e,attrs:r})=>{let o=n.getAttribute(t);if(o==null)return;let a=bb(o),c=e[a];if(!c)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);let u=_b(n),[d,f,p]=c,m={...f,"data-lucide":o,...r,...u},_=yb(["lucide",`lucide-${o}`,u,r]);_&&Object.assign(m,{class:_});let v=Qp([d,m,p]);return n.parentNode?.replaceChild(v,n)};var ot={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Bu=["svg",ot,[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]]];var ku=["svg",ot,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var zu=["svg",ot,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var Hu=["svg",ot,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var Vu=["svg",ot,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var Gu=["svg",ot,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Wu=["svg",ot,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var Xu=["svg",ot,[["path",{d:"M20 6 9 17l-5-5"}]]];var Zu=["svg",ot,[["path",{d:"m6 9 6 6 6-6"}]]];var qu=["svg",ot,[["path",{d:"m9 18 6-6-6-6"}]]];var Ll=["svg",ot,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var Yu=["svg",ot,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]]];var Ju=["svg",ot,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Ku=["svg",ot,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];var $u=["svg",ot,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var ju=["svg",ot,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var Il=["svg",ot,[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Qu=["svg",ot,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];var th=["svg",ot,[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M3 15h6"}],["path",{d:"M6 12v6"}]]];var eh=["svg",ot,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];var ih=["svg",ot,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var nh=["svg",ot,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];var rh=["svg",ot,[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]]];var sh=["svg",ot,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var oh=["svg",ot,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var xs=["svg",ot,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var ah=["svg",ot,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];var Dl=["svg",ot,[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]]];var lh=["svg",ot,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var ch=["svg",ot,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var uh=["svg",ot,[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]]];var hh=["svg",ot,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var fh=["svg",ot,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var dh=["svg",ot,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var ph=["svg",ot,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var mh=["svg",ot,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var gh=["svg",ot,[["path",{d:"M5 12h14"}]]];var xh=["svg",ot,[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]]];var _h=["svg",ot,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];var vh=["svg",ot,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var yh=["svg",ot,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var bh=["svg",ot,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var Mh=["svg",ot,[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]]];var Sh=["svg",ot,[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]]];var wh=["svg",ot,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var Th=["svg",ot,[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]]];var Ah=["svg",ot,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var Eh=["svg",ot,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var Ch=["svg",ot,[["path",{d:"M13 7 9 3 5 7l4 4"}],["path",{d:"m17 11 4 4-4 4-4-4"}],["path",{d:"m8 12 4 4 6-6-4-4Z"}],["path",{d:"m16 8 3-3"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}]]];var Ph=["svg",ot,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var Rh=["svg",ot,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Lh=["svg",ot,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var Ih=["svg",ot,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]]];var Dh=["svg",ot,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]];var Uh=["svg",ot,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Ul=["svg",ot,[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]]];var Ol=["svg",ot,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];var Oh=["svg",ot,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Nl=["svg",ot,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];var Nh=["svg",ot,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var Fh=["svg",ot,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var Fl=["svg",ot,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];var Bh=["svg",ot,[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];var kh=["svg",ot,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var tm=({icons:n={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let r=document.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(o=>Fu(o,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){let o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Fu(a,{nameAttr:"icon-name",icons:n,attrs:e})))}};var Mb={Box:Gu,Map:fh,Folder:rh,Layers3:xs,Bookmark:Vu,Download:$u,ChevronDown:Zu,Menu:ph,Search:Lh,Hand:sh,Pentagon:Sh,SquareDashedMousePointer:Ul,Upload:Fh,Globe2:Il,Scan:Rh,Plus:wh,Minus:gh,Satellite:Ch,Layers:xs,MapPin:hh,Pencil:Mh,Check:Xu,TriangleAlert:Nl,SlidersHorizontal:Uh,ArrowRight:zu,ArrowUpRight:Hu,ArrowLeft:ku,Compass:Ju,Copy:Ku,Undo2:Nh,Trash2:Oh,FileJson:Qu,Printer:Th,Save:Ph,X:kh,Leaf:ah,ShieldCheck:Dh,Info:oh,LocateFixed:lh,Route:Eh,Move:vh,CheckCircle2:Ll,LoaderCircle:Dl,FilePlus2:th,ArrowLeftRight:Bu,Droplets:ju,Clock:Yu,MousePointer2:_h,SquareDashed:Ol,ChevronRight:qu,RefreshCw:Ah,FileText:eh,FolderOpen:nh,ShieldAlert:Ih,Maximize2:dh,Minimize2:mh,Mountain:xh,Building2:Wu,View:Bh,Focus:ih,Orbit:yh,UserRound:Fl,LogOut:uh,LockKeyhole:ch,PanelRight:bh},Wt=n=>document.getElementById(n),Re=n=>'<i data-lucide="'+n+'"></i>',tr=()=>tm({icons:Mb}),er=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ei=(n,t=2)=>Number(n).toLocaleString("en-US",{maximumFractionDigits:t}),Ki=n=>n>0&&n<50?"<0.01":ei(n/1e4),Wh=["#ddae67","#438c5f","#539fc2","#bb7959","#9fb956","#9394b5"],bo=["Bare or sparse","Vegetation","Water & wetland","Built-up land","Cropland","Unknown"],Yh=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs","Mangroves","Coastal sabkha","Seagrass"],Sb=["ProtectedArea/MapServer/2","Critical_Habitats/MapServer/10","EnvironmentallySensitiveHabitats/MapServer/6","Critical_Habitats/MapServer/2","EnvironmentallySensitiveHabitats/MapServer/1","Critical_Habitats/MapServer/1"],wb="https://edp.ead.ae/server/rest/services/Enviroportal/",Tb='<a href="https://esa-worldcover.org/en/data-access">\xA9 ESA WorldCover 2021</a> \xB7 Modified Copernicus Sentinel (2021, 2026)',Jh=[["Al Dhafra",23.94,52.88,8],["Liwa Oasis",23.1403,53.7771,15],["Al Mirfa",24.095,53.49,14],["Madinat Zayed",23.652,53.704,13],["Moreeb Dune",22.971,53.786,14],["Ghayathi",23.84,52.81,13],["Ruwais",24.112,52.729,13],["Sir Bani Yas Island",24.32,52.59,12],["Dalma Island",24.49,52.29,12],["Sila",24.06,51.75,13],["Al Dhannah",24.11,52.73,13],["Marawah Island",24.3,53.25,12]],we=Ne.default.map("map",{minZoom:7,maxZoom:19,zoomControl:!1,attributionControl:!1,zoomSnap:.25,maxBounds:[[21.5,49],[26.3,56.5]],maxBoundsViscosity:.85,preferCanvas:!1}).setView([23.1403,53.7771],16);Ne.default.control.attribution({prefix:!1}).addTo(we);Ne.default.control.scale({imperial:!1,position:"bottomright",maxWidth:100}).addTo(we);var zh={maxZoom:19,keepBuffer:1,updateWhenIdle:!0},Xh={sat:Ne.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{...zh,attribution:'Imagery \xA9 <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community'}),street:Ne.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{...zh,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}),cover:Ne.default.tileLayer("/tiles/{z}/{x}/{y}.png",{...zh,maxNativeZoom:16,attribution:Tb})},vo,em,sm=0,Zh=0;function Ti(n,t=4600){clearTimeout(em),(document.body.classList.contains("in3d")?Wt("world"):Wt("stage")).append(Wt("toast")),Wt("toast").textContent=n,Wt("toast").hidden=!1,em=setTimeout(()=>Wt("toast").hidden=!0,t)}function Kh(n){vo&&we.removeLayer(Xh[vo]),vo=n,sm=Zh=0,Xh[n].addTo(we);for(let t of Wt("layers").children)t.classList.toggle("on",t.dataset.act===n);Wt("legend").hidden=n!=="cover",Wt("legend").innerHTML=bo.map((t,e)=>'<span><i class="dot" style="background:'+Wh[e]+'"></i>'+t+"</span>").join("")}for(let n of["sat","street"])Xh[n].on("tileload",()=>{vo===n&&Zh++}).on("tileerror",()=>{vo===n&&++sm>=4&&!Zh&&(Kh("cover"),Ti("Online tiles unavailable. Showing local land cover."))});var Ab=[[53.77536,23.14125],[53.77696,23.14193],[53.77933,23.14097],[53.77965,23.13972],[53.77774,23.13849],[53.77517,23.1391]],ln=n=>n.map(([t,e])=>[e,t]),om=n=>[n.latlng.lng,n.latlng.lat],Vl=()=>crypto.randomUUID(),gt={id:Vl(),name:"Liwa Oasis",A:null,B:null,exclude:[],radius:600,inputs:[1e3,1.5,60],checks:{},example:!0},Ge="A",ti="overview",Me="pan",Oe=[],Fi=!1,jn=[],yi=!1,_s=Ne.default.layerGroup().addTo(we),Bl=Ne.default.layerGroup().addTo(we),im=Ne.default.layerGroup().addTo(we);function Eb(){if(im.clearLayers(),Wt("stage").classList.toggle("far",we.getZoom()<=12),!(we.getZoom()>12))for(let[n,t,e]of Jh.slice(1,-2))Ne.default.marker([t,e],{icon:Ne.default.divIcon({className:"locality",html:n,iconSize:[120,20]}),interactive:!1}).addTo(im)}we.on("zoomend",Eb);function An(){let n=[gt.A,gt.B].filter(Boolean).flatMap(t=>t.coords);n.length?we.fitBounds(ln(n),{paddingTopLeft:[75,110],paddingBottomRight:[75,100],maxZoom:17.5,animate:!1}):qh()}function qh(){we.fitBounds([[22.55,51.47],[24.78,54.25]],{padding:[12,25]})}var Cb=(n,t)=>'<div class="badge '+n+'"><b>'+n+"</b>"+Ki(t.area)+" ha</div>";function Mo(){_s.clearLayers();for(let n of gt.exclude)Ne.default.polygon(ln(n),{color:"#f8c6c5",dashArray:"5 5",weight:2,fillColor:"#c33644",fillOpacity:.45,interactive:!1}).addTo(_s);for(let n of["A","B"]){let t=gt[n];if(!t||Me==="draw"||(Me==="edit"||Me==="move")&&n===Ge)continue;let e=ln(t.coords),r=Ge===n,o=n==="A"?"#e1ff70":"#74ebfa";Ne.default.polygon(e,{color:"#152d2b",weight:5,opacity:.5,fill:!1,interactive:!1}).addTo(_s);let a=Ne.default.polygon(e,{color:o,weight:r?3:2.5,fillOpacity:r?.24:.16,dashArray:r?null:"9,5",interactive:Me==="pan",bubblingMouseEvents:!1}).addTo(_s);if(a.on("click",()=>yo(n)),r&&Me==="pan"&&e.length<40)for(let c of e)Ne.default.circleMarker(c,{radius:4.8,fillColor:"#fff",color:"#1a4539",weight:1.8,fillOpacity:1,interactive:!1}).addTo(_s);if(Me==="pan"){let c=a.getCenter();Ne.default.marker(c,{icon:Ne.default.divIcon({className:"siteBadge",html:Cb(n,t),iconSize:[106,32]}),interactive:!0}).on("click",()=>yo(n)).addTo(_s)}}}function yo(n){Me!=="pan"||!gt[n]||Fi||(Ge=n,Mo(),Cn())}function Qn(n){ys&&(we.removeLayer(ys),ys=null),Me=n,Oe=[],jn=[],Bl.clearLayers(),n!=="pan"&&Wt("stage").scrollIntoView({block:"nearest"}),(n==="edit"||n==="move")&&(An(),Oe=structuredClone(gt[Ge].coords)),n==="pan"?(we.doubleClickZoom.enable(),we.getContainer().classList.remove("drawing")):(we.doubleClickZoom.disable(),we.getContainer().classList.add("drawing")),Wt("tools").hidden=n==="pan",Wt("toolbar").hidden=n!=="pan",Mo(),Pr(),Cn()}function Pr(){if(Bl.clearLayers(),Me==="pan")return;let n=Me==="edit"||Me==="move";Wt("tools").innerHTML='<div class="toolText">'+(Me==="move"?"Drag the center handle to move":n?"Drag points \u2022 tap an edge to add \u2022 right-click to remove":(Me==="exclude"?"Exclude area":"New site")+" \xB7 "+Oe.length+" points \xB7 "+(Oe.length<3?"Tap map to add points":"Tap first point to close"))+'</div><div class="toolButtons"><button data-act="back" '+((n?!jn.length:!Oe.length)?"disabled":"")+">"+Re("undo-2")+'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" '+(Oe.length<3||Fi?"disabled":"")+">"+Re("check")+(n?"Apply":"Finish")+"</button></div>",tr();let t=Me==="exclude"?"#ff9a88":"#e2ff89",e=ln(Oe),r=(e.length>=3?Ne.default.polygon:Ne.default.polyline)(e,{color:t,weight:3,dashArray:"7 4",fillOpacity:.25,interactive:Me==="edit",bubblingMouseEvents:!1}).addTo(Bl);Me==="edit"&&r.on("click",a=>{let c=we.latLngToLayerPoint(a.latlng),u=-1,d=14;e.forEach((f,p)=>{let m=Ne.default.LineUtil.pointToSegmentDistance(c,we.latLngToLayerPoint(f),we.latLngToLayerPoint(e[(p+1)%e.length]));m<d&&(d=m,u=p)}),u!==-1&&Oe.length<200&&(jn.push(structuredClone(Oe)),Oe.splice(u+1,0,om(a)),Pr())}),(Me==="move"?[r.getCenter()]:e).forEach((a,c)=>{let u=Ne.default.marker(a,{icon:Ne.default.divIcon({className:"node "+(c?"":"first")+(Me==="move"?" moving":""),html:Me==="move"?Re("move"):"",iconSize:Me==="move"?[38,38]:[14,14]}),draggable:n,keyboard:!0,autoPan:!0}).addTo(Bl);u.on("click",()=>{!n&&c===0&&e.length>=3&&$h()}),u.on("contextmenu",()=>{Me==="edit"&&Oe.length>3&&(jn.push(structuredClone(Oe)),Oe.splice(c,1),Pr())}),u.on("dragstart",()=>jn.push(structuredClone(Oe))),u.on("drag",()=>{let d=u.getLatLng();Me==="move"?Oe=jn.at(-1).map(([f,p])=>[f+d.lng-a.lng,p+d.lat-a.lat]):Oe[c]=[d.lng,d.lat],r.setLatLngs(ln(Oe))}),u.on("dragend",Pr)}),tr()}we.on("click",n=>{if(Wt("suggest").hidden=!0,!(!["draw","exclude"].includes(Me)||Fi)){if(Oe.length>=200)return Ti("Limit of 200 points reached.");Oe.length&&n.latlng.distanceTo(ln([Oe.at(-1)])[0])<1||(Oe.push(om(n)),Pr())}});async function En(n,t="analyze"){let e=await fetch("/api/"+t,{method:n===void 0?"GET":"POST",signal:AbortSignal.timeout(45e3),headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),r=await e.json();if(!e.ok)throw Object.assign(Error(r.error||"Unable to process request."),{status:e.status});return r}function Pb(n){let t=Ne.default.latLng(n[1],n[0]),e=Jh.slice(1).map(([r,o,a])=>[t.distanceTo([o,a]),r]).sort((r,o)=>r[0]-o[0]);return e[0][0]<2e4?e[0][1]:"Al Dhafra"}async function bs(n){if(!Fi){Fi=!0,Cn();try{await n()}catch(t){Ti(t.message||"Unable to complete action.",7e3)}finally{Fi=!1,Cn(),Me!=="pan"&&Pr()}}}async function $h(){Oe.length<3||await bs(async()=>{let n=Me,t=await En({coords:Oe,exclude:gt.exclude});if(n==="exclude"){if(gt.exclude.length>=25)throw Error("Maximum of 25 exclusions reached.");let e=[...gt.exclude,t.coords],r=await En({coords:gt.A.coords,exclude:e});gt.exclude=e,gt.A=r,gt.B=null,delete gt.checks.B,Ge="A",ti="overview"}else n==="draw"?jh(t):(Ge==="B"&&(t.distance=we.distance(ln([gt.A.center])[0],ln([t.center])[0]),gt.total=null),gt[Ge]=t,delete gt.checks[Ge],gt.example=!1,Ge==="A"&&(gt.B=null,delete gt.checks.B),ti="overview");yi=!0,Qn("pan"),An(),Ti(n==="exclude"?"Exclusion added. Run a new search.":"Footprint analyzed.")})}function jh(n,t){gt={...gt,revision:void 0,updated:void 0,total:null,id:Vl(),A:n,B:null,exclude:[],name:t||Pb(n.center),example:!1,checks:{}},Ge="A",ti="overview"}async function kl(){await bs(async()=>{let n=await En({coords:gt.A.coords,radius:gt.radius,exclude:gt.exclude});gt.total=n.total,gt.B=n.best,delete gt.checks.B,Ge=gt.B?"B":"A",ti=gt.B?"compare":"overview",yi=!0,Mo(),An(),gt.B||Ti("No better location passed these filters. Try a wider radius or a different footprint.",7200)})}var nm="";function Cn(){ti!==nm&&(Wt("insight").scrollTop=0,nm=ti);let n=gt[Ge];if(!n){Wt("siteTop").innerHTML='<div class="empty">Reading environmental data\u2026</div>',tr();return}let t=Ge;Wt("siteTop").innerHTML='<div class="row"><span class="eyebrow">'+(gt.example?"Example plan":"Site plan")+"</span>"+(gt.B?'<div class="switch"><button data-act="A" class="'+(t==="A"?"on":"")+'">Site A</button><button data-act="B" class="'+(t==="B"?"on":"")+'">Site B</button></div>':'<span class="ready">'+Re("check-circle-2")+"Analyzed</span>")+'</div><div class="heading"><h1>'+er(gt.name)+'</h1><button data-act="rename" aria-label="Rename site">'+Re("pencil")+'</button></div><button class="copy" data-act="copy">'+Re("map-pin")+n.center[1].toFixed(5)+"\xB0 N, "+n.center[0].toFixed(5)+"\xB0 E "+Re("copy")+"</button>",Wt("tabs").innerHTML=[["overview","Overview"],["checks","Habitats"],["water","Refills"],...gt.B?[["compare","Compare"]]:[]].map(([r,o])=>'<button data-act="'+r+'" class="'+(ti===r?"on":"")+'">'+o+"</button>").join("");let e=gt.checks[t];Wt("insight").innerHTML=ti==="overview"?Lb(n,e):ti==="checks"?Ib(e):ti==="water"?Ub():Db(),Wt("foot").innerHTML=Me!=="pan"?'<div class="muted">Finish drawing or cancel to return to your plan.</div>':Fi?'<button class="green wide" disabled>'+Re("loader-circle")+"Processing\u2026</button>":ti==="compare"?'<button class="green wide" data-act="reject">'+Re("refresh-cw")+'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>':'<div class="split"><button class="green" data-act="find">'+Re("route")+(gt.B?"Search again":"Find alternative")+Re("arrow-right")+'</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">'+Re("sliders-horizontal")+'</button></div><div class="fine">Same shape \xB7 '+ei(gt.radius)+" m radius \xB7 Land cover only</div>",ti==="water"&&am(),tr()}function Rb(n,t){return'<div class="stats">'+[n,t].map(([e,r,o])=>"<div><span>"+e+"</span><b>"+r+" <em>"+o+"</em></b></div>").join("")+"</div>"}function Lb(n,t){let e=n.cover.map((c,u)=>({n:c,i:u,p:c/n.area*100})).sort((c,u)=>u.n-c.n),r=c=>c>0&&c<.05?"&lt;0.1":ei(c,1),o=t?.counts.some(c=>c>0),a="ESA WorldCover 2021"+(n.sentinel?" + Sentinel-2, Dec 2026"+(n.sentinel<.999?" ("+ei(n.sentinel*100,1)+"% coverage)":""):"");return Rb(["Site area",Ki(n.area),"ha"],["Perimeter",n.perimeter<1e3?ei(n.perimeter,0):ei(n.perimeter/1e3),n.perimeter<1e3?"m":"km"])+'<div class="row"><h2>Land cover</h2><button data-act="sources" class="subtle" aria-label="Land cover method">'+Re("info")+'</button></div><div class="stack">'+e.map(({p:c,i:u})=>'<div style="background:'+Wh[u]+";width:"+c+'%"></div>').join("")+"</div>"+e.filter(({n:c},u)=>c>.01||u<3).map(({i:c,n:u,p:d})=>'<div class="metric"><span><i class="dot" style="background:'+Wh[c]+'"></i>'+bo[c]+"</span><small>"+Ki(u)+" ha</small><b>"+r(d)+"%</b></div>").join("")+'<div class="sourceLine">'+a+" \xB7 "+n.resolution+" m grid</div>"+(n.excluded||n.cover[2]+n.cover[3]+n.cover[4]+n.cover[5]>.001?'<div class="warn">'+Re("triangle-alert")+(n.excluded?"Overlaps a drawn exclusion.":"Overlaps land classes excluded from alternatives.")+"</div>":"")+'<button class="callout" data-act="checks">'+Re("shield-alert")+"<span><b>"+(o?"Habitat overlap flagged":t?"Habitat review":"Check sensitive habitats")+"</b><small>"+(o?"Review official matches before planning.":t?"View the last screening result.":"Sparse desert may be sensitive habitat.")+"</small></span>"+Re("chevron-right")+'</button><div class="miniActions"><button data-act="move">'+Re("move")+'Move site</button><button data-act="exclude">'+Re("square-dashed")+"Add exclusion</button></div>"+(gt.exclude.length?'<button class="text" data-act="undoEx">Undo last exclusion ('+gt.exclude.length+")</button>":"")}function Ib(n){return"<h2>Habitat screening</h2><p>Query Environment Agency \u2013 Abu Dhabi (EAD) for intersections with site "+Ge+". Each result counts mapped features, not hectares.</p>"+Yh.map((t,e)=>{let r=n?.counts[e];return'<div class="check"><a target="_blank" rel="noopener" href="'+wb+Sb[e]+'">'+t+" "+Re("arrow-up-right")+'</a><b class="'+(r>0?"amber":"")+'">'+(n?r==null?"Unknown":r===0?"No match":r+" found":"\u2014")+"</b></div>"}).join("")+(n?'<p class="muted">'+er(new Date(n.time).toLocaleString())+"</p>":"")+'<p class="warn">'+Re("triangle-alert")+'A match requires review. A zero count or missing layer cannot establish clearance.</p><button class="rim wide" data-act="runChecks" '+(Fi?"disabled":"")+">"+Re("shield-check")+(n?"Refresh":"Check")+" site "+Ge+' with EAD</button><small class="note">This sends the selected polygon to EAD. Use only locations you may share. Protected areas include proposed sites. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'}function Db(){let{A:n,B:t}=gt,e=n.cover[1]-t.cover[1];return"<h2>Site comparison</h2><p>"+ei(t.distance,0)+" m between centers \xB7 "+(gt.total===null?"Manual comparison":ei(gt.total)+" positions tested")+"</p>"+(Math.abs(n.area-t.area)>5?'<p class="warn">Footprints differ in size. A: '+Ki(n.area)+" ha \xB7 B: "+Ki(t.area)+" ha</p>":"")+'<div class="result"><b>'+Ki(Math.abs(e))+" ha</b><div>"+(Math.abs(e)<.01?"No change in":e>0?"Less":"More")+' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>'+bo.map((r,o)=>'<div class="metric"><span>'+r+"</span><b>"+Ki(n.cover[o])+"</b><b>"+Ki(t.cover[o])+"</b></div>").join("")+'<p>Search excludes water, developed land, crops, unknown cells and your exclusions. It favors lower vegetation overlap, then shorter moves.</p><button class="rim wide" data-act="reviewB">Review site B habitats '+Re("arrow-right")+'</button><small class="note">Local permissions and access remain unverified. Check official layers for both sites.</small>'}function Ub(){return"<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>"+["Visitor-days","Beverage litres per visitor-day","Share supplied by refills (%)"].map((n,t)=>"<label>"+n+'<input id="water'+t+'" data-water="'+t+'" type="number" min="0" step="'+(t===1?"0.1":"1")+'" max="'+[1e7,100,100][t]+'" value="'+gt.inputs[t]+'"></label>').join("")+'<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'}function am(){let n=[0,1,2].map(a=>Wt("water"+a));if(n.some(a=>!a.value||!a.validity.valid)){Wt("waterResult").textContent="Enter valid nonnegative values and 0\u2013100%.";return}gt.inputs=n.map(a=>+a.value);let[t,e,r]=gt.inputs,o=t*e*r/100;Wt("waterResult").innerHTML='<div class="result"><b>'+ei(o)+" L</b>via refills out of "+ei(t*e)+" L<br>"+ei(o*2)+" half-litre bottle equivalents</div>"}function on(n,t){Wt("modal").innerHTML='<div class="row"><h2>'+n+'</h2><button class="subtle" data-act="close" aria-label="Close">'+Re("x")+"</button></div>"+t,Wt("dialog").open||Wt("dialog").showModal(),tr()}var $n=()=>Wt("dialog").close(),ui=(n,t,e,r="")=>'<button class="option" data-act="'+n+'">'+Re(t)+"<span>"+e+(r?"<small>"+r+"</small>":"")+"</span>"+Re("chevron-right")+"</button>",Qh="darb.earth.v2",zl=[],Hh=!1;function Ob(){on("Explore Darb Earth","<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. Compare the two sites and see how much vegetation each covers.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to check agency records. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Twin</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Agency checks share the selected boundary with EAD on request.</small>"+ui("sample","map-pin","Open Liwa example")+ui("close","arrow-right","Continue exploring"))}function tf(){let n=JSON.parse(localStorage.getItem(Qh)||"[]");if(!Array.isArray(n))throw Error("Browser storage is unavailable.");return n}async function rm(n=!1){if(Hh)return;Hh=!0;let t=gt,e=structuredClone(gt),r=JSON.stringify(gt);n&&(e.id=Vl(),delete e.revision,e.name=e.name.slice(0,44)+" copy");let o=document.querySelector("header [data-act=save]");o.disabled=!0;try{{let a=tf().filter(c=>c.id!==e.id);e.updated=Date.now(),localStorage.setItem(Qh,JSON.stringify([e,...a]))}gt===t&&(JSON.stringify(gt)===r&&(yi=!1),Object.assign(gt,{id:e.id,name:e.name,updated:e.updated,revision:e.revision}),an?Wt("planTitle").textContent=gt.name:Cn()),Ti("Saved in My plans on this browser.")}catch(a){on("Save interrupted","<p>"+er(a.message)+"</p>"+(a.status===409?ui("saveCopy","copy","Save as a new plan")+ui("plans","folder","My plans"):"")+ui("download","download","Export GeoJSON"))}finally{o.disabled=!1,Hh=!1}}async function lm(){zl=tf();let n=zl;on("My plans","<p>Saved in this browser. Export GeoJSON for a portable copy.</p>"+(n.length?'<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>':"")+'<div id="savedRows">'+n.map((t,e)=>'<div class="flex">'+ui("load"+e,"folder-open",er(t.name),Ki(t.area??t.A.area)+" ha \xB7 "+new Date(t.updated).toLocaleDateString()+(t.revision?" \xB7 v"+t.revision:""))+'<button class="subtle" aria-label="Delete plan" data-act="delete'+e+'">'+Re("trash-2")+"</button></div>").join("")+'<p class="empty" '+(n.length?"hidden":"")+">No plans found.</p></div>"+ui("new","file-plus-2","Draw a new site")+ui("import","upload","Import GeoJSON")+ui("sample","map-pin","Open Liwa example")),n.length&&(Wt("filterPlans").oninput=t=>{let e=0;Wt("savedRows").querySelectorAll(".flex").forEach((r,o)=>{r.hidden=!n[o].name.toLowerCase().includes(t.target.value.trim().toLowerCase()),r.hidden||e++}),Wt("savedRows").querySelector(".empty").hidden=!!e})}async function Nb(n){let t=zl[n];confirm("Delete this saved plan?")&&(localStorage.setItem(Qh,JSON.stringify(tf().filter(e=>e.id!==t.id))),t.id===gt.id&&(gt.id=Vl(),delete gt.revision,yi=!0),await lm())}async function Fb(n){if(!Hl())return;let e=zl[n];an&&Gl(),gt=e,Ge="A",ti="overview",yi=!1,$n(),Qn("pan"),An()}async function Vh(n){try{await n()}catch(t){on("Workspace unavailable","<p>"+er(t.message)+"</p>"+ui("plans","refresh-cw","Retry"))}}async function Bb(){if(Kh("sat"),await um(),!gt.A)throw Error("Unable to read environmental data.");location.hash==="#twin"&&hm()}async function cm(){try{await Bb()}catch(n){on("Darb Earth is unavailable","<p>"+er(n.message)+"</p>"+ui("retryStart","refresh-cw","Reconnect"))}}function kb(){on("Data sources",'<h3>3D surface \xB7 Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011\u20132015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>'+Pl+'</small><h3>Buildings \xB7 Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover \xB7 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 \xB7 6 December 2026</h3><p>Two 4.2 \xD7 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site '+Ge+": "+ei(gt[Ge].sentinel*100,1)+'%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>Live counts from <a href="https://edp.ead.ae/" target="_blank">EAD</a> are requested only when you run a habitat check. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search translates your shape in 10 m steps. Always verify roads, ownership and protected boundaries locally.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles \xA9 Esri and contributors. Street tiles \xA9 OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>')}function zb(){return{type:"FeatureCollection",features:[gt.A,gt.B,...gt.exclude.map(n=>({coords:n}))].map((n,t)=>{if(!n)return null;let e=n.coords.slice();e.reduce((a,[c,u],d)=>{let[f,p]=e[(d+1)%e.length];return a+c*p-u*f},0)<0&&e.reverse();let o=["A","B"][t]||"exclusion";return{type:"Feature",geometry:{type:"Polygon",coordinates:[[...e,e[0]]]},properties:{name:gt.name,role:o,area_m2:n.area,perimeter_m:n.perimeter,land_cover_m2:n.cover&&Object.fromEntries(bo.map((a,c)=>[a,n.cover[c]])),grid_m:n.resolution,terrain_summary:n.terrain??null,terrain_credit:n.terrain?Pl:void 0,projection:n.epsg,sentinel_fraction:n.sentinel,radius_m:gt.radius,refill_inputs:gt.inputs,checks:gt.checks[o],layer_order:Yh,source:"ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 \xB7 \xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",review:"Preliminary. Verify all boundaries locally."}}}).filter(Boolean)}}function Hb(){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(zb(),null,2)],{type:"application/geo+json"})),n.download=gt.name.replace(/[^\p{L}\p{N} -]/gu,"")+" - Darb Earth.geojson",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e3)}function Vb(){let[n,t,e]=gt.inputs;Wt("print").innerHTML="<h1>Darb Earth \xB7 "+er(gt.name)+"</h1><p>Al Dhafra \u2022 "+new Date().toLocaleString()+" \xB7 Preliminary site screening</p>"+["A","B"].filter(r=>gt[r]).map(r=>{let o=gt[r],a=gt.checks[r];return"<h2>Site "+r+" \xB7 "+Ki(o.area)+" ha</h2><p>"+o.center.slice().reverse().map(c=>c.toFixed(6)).join(", ")+" \xB7 Perimeter "+ei(o.perimeter)+" m \xB7 Grid "+o.resolution+" m</p><p>"+bo.map((c,u)=>c+" "+Ki(o.cover[u])+" ha").join(" \xB7 ")+(o.terrain?"</p><p>Surface elevation "+ei(o.terrain.minimum,0)+" to "+ei(o.terrain.maximum,0)+" m \xB7 Mean surface slope "+ei(o.terrain.slope,1)+"\xB0":"")+"</p><p>Official checks: "+(a?Yh.map((c,u)=>c+" "+(a.counts[u]??"unknown")).join(" \xB7 ")+" ("+new Date(a.time).toLocaleString()+")":"not requested")+"</p>"}).join("")+"<h2>Refill scenario</h2><p>"+n+" visitor-days \xD7 "+t+" L \xD7 "+e+"% = "+ei(n*t*e/100)+" L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. "+(gt.A.terrain?Pl:"")+"</small>",window.print()}function Hl(){return!yi||confirm("Replace your current plan? Unsaved changes will be lost.")}function Gh(n){let t=n.type==="Feature"?n.geometry:n;if(t.type!=="Polygon"||t.coordinates.length!==1)throw Error("Use a single-ring GeoJSON Polygon without holes.");let e=t.coordinates[0].map(r=>r.slice(0,2));return JSON.stringify(e.at(-1))===JSON.stringify(e[0])&&e.pop(),e}Wt("geo").onchange=async n=>{let t=n.target.files[0];n.target.value="",!(!t||!Hl())&&await bs(async()=>{if(t.size>1e6)throw Error("Use a GeoJSON file smaller than 1 MB.");let e=JSON.parse(await t.text()),r=e.type==="FeatureCollection"?e.features:[e];if(!r.length||r.length>27||r.slice(1).some(p=>!["B","exclusion"].includes(p.properties?.role)))throw Error("Choose a single Polygon or a Darb Earth export.");let o=r[0],a=r.filter(p=>p.properties?.role==="exclusion").map(Gh),c=await En({coords:Gh(o),exclude:a}),u=r.find(p=>p.properties?.role==="B"),d=u?await En({coords:Gh(u),exclude:a}):null;d&&(d.distance=we.distance(ln([c.center])[0],ln([d.center])[0])),jh(c,String(o.properties?.name||t.name.replace(/\.[^.]*$/,"")).slice(0,50)),gt.exclude=a,gt.B=d,gt.total=null,[300,600,1e3,2e3].includes(o.properties?.radius_m)&&(gt.radius=o.properties.radius_m);let f=o.properties?.refill_inputs;Array.isArray(f)&&f.length===3&&f.every((p,m)=>Number.isFinite(p)&&p>=0&&p<=[1e7,100,100][m])&&(gt.inputs=f),yi=!0,Qn("pan"),An(),Ti("Imported and reanalyzed. Recheck habitats for this plan.")})};var vs=[],ys=null;function ef(){let n=Wt("search").value.trim().toLowerCase(),t=n.split(/[,\s]+/).map(Number);vs=Jh.filter(([e])=>e.toLowerCase().includes(n)),t.length===2&&t[0]>=22.5&&t[0]<=25.35&&t[1]>=51&&t[1]<=54.65&&vs.unshift(["Coordinates",...t,16]),Wt("suggest").hidden=!1,Wt("suggest").innerHTML='<span class="eyebrow">'+(n?"Search results":"Explore Al Dhafra")+"</span>"+vs.map(([e,r,o],a)=>'<button data-act="loc'+a+'">'+Re("map-pin")+e+"<small>"+r.toFixed(3)+", "+o.toFixed(3)+"</small></button>").join("")+(vs.length?"":"<p>Search a listed place or enter latitude, longitude within the region.</p>"),tr()}Wt("search").onfocus=ef;Wt("search").oninput=ef;Wt("search").onkeydown=n=>{n.key==="Enter"&&vs.length&&nf("loc0")};async function um(){await bs(async()=>{let n=await En({coords:Ab});jh(n,"Liwa Oasis"),gt.example=!0,gt.radius=600,yi=!1,Qn("pan"),An()})}var an=null;function hm(){if(!(an||Fi||!gt.A)){if(Me!=="pan")return Ti("Finish your outline before opening the 3D twin.");$n(),document.body.classList.add("in3d"),document.querySelector('nav [data-act="planner"]').classList.remove("selected"),document.querySelector('nav [data-act="twin"]').classList.add("selected"),an=Jp({state:gt,selected:Ge,api:En,ink:tr,onSelect:n=>{Ge=n},leave:Gl}),window.scrollTo(0,0)}}function Gl(n=!1){an&&(Wt("stage").append(Wt("toast")),an(),an=null,document.body.classList.remove("in3d"),document.querySelector('nav [data-act="planner"]').classList.add("selected"),document.querySelector('nav [data-act="twin"]').classList.remove("selected"),we.invalidateSize(),Mo(),Cn(),window.scrollTo(0,0),n&&(gt.B?(ti="compare",Cn(),An()):kl()))}function nf(n){if(n==="retryStart")return $n(),cm();if(n==="guide")return Ob();if(n==="saveCopy")return $n(),rm(!0);if(n==="twin")return hm();if(an&&["planner","import","new","sample"].includes(n)&&Gl(),!(Fi&&!["close","plus","minus","fit","sat","cover","street"].includes(n))){if(n==="close"){$n();return}if(n.startsWith("loc")){let[t,e,r,o]=vs[+n.slice(3)];Wt("suggest").hidden=!0,Wt("search").blur(),Wt("search").value="",ys&&we.removeLayer(ys),t==="Al Dhafra"?qh():(we.setView([e,r],o,{animate:!1}),ys=Ne.default.circleMarker([e,r],{color:"white",weight:3,fillColor:"#136ac3",fillOpacity:1,radius:7,interactive:!1}).addTo(we)),Ti("Viewing "+t+". Draw a site to analyze this location.");return}if(n==="search"){Wt("suggest").hidden?ef():Wt("suggest").hidden=!0;return}if(["sat","street","cover"].includes(n)){Kh(n);return}if(n==="extent")return qh();if(n==="fit"||n==="planner")return An();if(n==="plus")return we.zoomIn();if(n==="minus")return we.zoomOut();if(n==="cancel"||n==="pan")return Qn("pan");if(n==="back"){["draw","exclude"].includes(Me)?Oe.pop():jn.length&&(Oe=jn.pop()),Pr();return}if(n==="finish")return $h();if(Me!=="pan")return Ti("Finish the outline or cancel drawing first.");if(gt.A){if(["overview","checks","water","compare"].includes(n)){ti=n,Cn(),Wt("insight").scrollTop=0;return}if(["A","B"].includes(n))return yo(n);if(n==="reviewB"){ti="checks",yo("B");return}if(n==="find")return Wt("stage").scrollIntoView({block:"nearest"}),kl();if(n==="runChecks")return bs(async()=>{let t=Ge,e=await En({coords:gt[t].coords},"ead");gt.checks[t]={counts:e.counts,time:Date.now()},yi=!0,Ti(e.counts.some(r=>r===null)?"Some official checks are unavailable. Retry later.":"Official counts updated for site "+t)});if(n==="reject"||n==="undoEx")return bs(async()=>{let t=gt.exclude.slice();n==="reject"?t.push(gt.B.coords):t.pop();let e=await En({coords:gt.A.coords,exclude:t});gt.A=e,gt.exclude=t,gt.B=null,delete gt.checks.B,Ge="A",ti="overview",yi=!0,Mo()}).then(()=>{n==="reject"&&!gt.B&&kl()});if(n==="clearB"){gt.B=null,delete gt.checks.B,ti="overview",yi=!0,yo("A"),An();return}if(n==="settings")return on("Alternative search",'<p>Translate site A without rotating or resizing it. Positions are 10 m apart. The search skips drawn exclusions, built-up areas, cropland, water, wetlands and unknown cells.</p><label>Maximum move from A<select id="radius">'+[300,600,1e3,2e3].map(t=>'<option value="'+t+'" '+(t===gt.radius?"selected":"")+">"+ei(t)+" m</option>").join("")+'</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>');if(n==="applyRadius")return gt.radius=+Wt("radius").value,$n(),kl();if(n==="rename"){on("Site name",'<label>Plan name<input id="rename" maxlength="50" value="'+er(gt.name)+'"></label><button class="green wide" data-act="update">Update name</button>'),Wt("rename").select();return}if(n==="update"){if(!Wt("rename").value.trim())return;gt.name=Wt("rename").value.trim(),yi=!0,$n(),Cn();return}if(n==="exports")return on("Export plan",ui("download","file-json","GeoJSON","Footprints, exclusions and assessment results")+ui("print","printer","Print site brief","Print or save as PDF in your browser"));if(n==="plans")return Vh(lm);if(n==="sources")return kb();if(n==="menu")return on("Darb Earth",ui("plans","folder","My plans")+ui("sources","layers","Data sources")+ui("import","upload","Import GeoJSON"));if(n.startsWith("delete"))return Vh(()=>Nb(+n.slice(6)));if(n.startsWith("load"))return Vh(()=>Fb(+n.slice(4)));if(n==="save")return rm();if(n==="copy")return navigator.clipboard.writeText(gt[Ge].center.slice().reverse().map(t=>t.toFixed(6)).join(", ")).then(()=>Ti("Coordinates copied.")).catch(()=>Ti("Clipboard unavailable."));if($n(),n==="download")return Hb();if(n==="print")return Vb();if(n==="sample"&&Hl())return um();if(n==="import")return Wt("geo").click();if(n==="draw"||n==="new"){Hl()&&(Qn("draw"),Wt("stage").scrollIntoView({block:"nearest"}));return}if(["exclude","edit","move"].includes(n))return Qn(n)}}}document.addEventListener("click",n=>{n.target.closest("#searchBox")||(Wt("suggest").hidden=!0);let t=n.target.closest("button[data-act]");t&&!t.disabled&&nf(t.dataset.act)});document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!Wt("dialog").open){if(an&&Wt("twin").classList.contains("expanded"))return Wt("twin").querySelector("[data-model=expand]").click();if(an)return Gl();Wt("suggest").hidden=!0,Me!=="pan"&&!Fi&&Qn("pan")}n.key==="Enter"&&n.target.id==="rename"&&nf("update"),n.key==="Enter"&&Me!=="pan"&&!Fi&&n.target.tagName!=="BUTTON"&&n.target.tagName!=="INPUT"&&$h()});document.addEventListener("input",n=>{n.target.dataset.water!=null&&(yi=!0,am())});window.addEventListener("beforeunload",n=>{(yi||Me!=="pan")&&(n.preventDefault(),n.returnValue=!0)});new ResizeObserver(()=>we.invalidateSize()).observe(Wt("stage"));tr();cm();})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/createElement.js:
lucide/dist/esm/replaceElement.js:
lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/arrow-left-right.js:
lucide/dist/esm/icons/arrow-left.js:
lucide/dist/esm/icons/arrow-right.js:
lucide/dist/esm/icons/arrow-up-right.js:
lucide/dist/esm/icons/bookmark.js:
lucide/dist/esm/icons/box.js:
lucide/dist/esm/icons/building-2.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/circle-check.js:
lucide/dist/esm/icons/clock.js:
lucide/dist/esm/icons/compass.js:
lucide/dist/esm/icons/copy.js:
lucide/dist/esm/icons/download.js:
lucide/dist/esm/icons/droplets.js:
lucide/dist/esm/icons/earth.js:
lucide/dist/esm/icons/file-json.js:
lucide/dist/esm/icons/file-plus-2.js:
lucide/dist/esm/icons/file-text.js:
lucide/dist/esm/icons/focus.js:
lucide/dist/esm/icons/folder-open.js:
lucide/dist/esm/icons/folder.js:
lucide/dist/esm/icons/hand.js:
lucide/dist/esm/icons/info.js:
lucide/dist/esm/icons/layers.js:
lucide/dist/esm/icons/leaf.js:
lucide/dist/esm/icons/loader-circle.js:
lucide/dist/esm/icons/locate-fixed.js:
lucide/dist/esm/icons/lock-keyhole.js:
lucide/dist/esm/icons/log-out.js:
lucide/dist/esm/icons/map-pin.js:
lucide/dist/esm/icons/map.js:
lucide/dist/esm/icons/maximize-2.js:
lucide/dist/esm/icons/menu.js:
lucide/dist/esm/icons/minimize-2.js:
lucide/dist/esm/icons/minus.js:
lucide/dist/esm/icons/mountain.js:
lucide/dist/esm/icons/mouse-pointer-2.js:
lucide/dist/esm/icons/move.js:
lucide/dist/esm/icons/orbit.js:
lucide/dist/esm/icons/panel-right.js:
lucide/dist/esm/icons/pencil.js:
lucide/dist/esm/icons/pentagon.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/printer.js:
lucide/dist/esm/icons/refresh-cw.js:
lucide/dist/esm/icons/route.js:
lucide/dist/esm/icons/satellite.js:
lucide/dist/esm/icons/save.js:
lucide/dist/esm/icons/scan.js:
lucide/dist/esm/icons/search.js:
lucide/dist/esm/icons/shield-alert.js:
lucide/dist/esm/icons/shield-check.js:
lucide/dist/esm/icons/sliders-horizontal.js:
lucide/dist/esm/icons/square-dashed-mouse-pointer.js:
lucide/dist/esm/icons/square-dashed.js:
lucide/dist/esm/icons/trash-2.js:
lucide/dist/esm/icons/triangle-alert.js:
lucide/dist/esm/icons/undo-2.js:
lucide/dist/esm/icons/upload.js:
lucide/dist/esm/icons/user-round.js:
lucide/dist/esm/icons/view.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
