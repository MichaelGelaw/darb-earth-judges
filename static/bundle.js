(()=>{var vx=Object.create;var Bf=Object.defineProperty;var yx=Object.getOwnPropertyDescriptor;var bx=Object.getOwnPropertyNames;var wx=Object.getPrototypeOf,Mx=Object.prototype.hasOwnProperty;var Sx=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Tx=(i,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of bx(t))!Mx.call(i,a)&&a!==e&&Bf(i,a,{get:()=>t[a],enumerable:!(r=yx(t,a))||r.enumerable});return i};var zf=(i,t,e)=>(e=i!=null?vx(wx(i)):{},Tx(t||!i||!i.__esModule?Bf(e,"default",{value:i,enumerable:!0}):e,i));var Su=Sx((cc,ng)=>{(function(i,t){typeof cc=="object"&&typeof ng<"u"?t(cc):typeof define=="function"&&define.amd?define(["exports"],t):(i=typeof globalThis<"u"?globalThis:i||self,t(i.leaflet={}))})(cc,(function(i){"use strict";var t="1.9.4";function e(n){var o,c,f,v;for(c=1,f=arguments.length;c<f;c++){v=arguments[c];for(o in v)n[o]=v[o]}return n}var r=Object.create||(function(){function n(){}return function(o){return n.prototype=o,new n}})();function a(n,o){var c=Array.prototype.slice;if(n.bind)return n.bind.apply(n,c.call(arguments,1));var f=c.call(arguments,2);return function(){return n.apply(o,f.length?f.concat(c.call(arguments)):arguments)}}var s=0;function l(n){return"_leaflet_id"in n||(n._leaflet_id=++s),n._leaflet_id}function h(n,o,c){var f,v,A,q;return q=function(){f=!1,v&&(A.apply(c,v),v=!1)},A=function(){f?v=arguments:(n.apply(c,arguments),setTimeout(q,o),f=!0)},A}function u(n,o,c){var f=o[1],v=o[0],A=f-v;return n===f&&c?n:((n-v)%A+A)%A+v}function d(){return!1}function p(n,o){if(o===!1)return n;var c=Math.pow(10,o===void 0?6:o);return Math.round(n*c)/c}function m(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function x(n){return m(n).split(/\s+/)}function _(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?r(n.options):{});for(var c in o)n.options[c]=o[c];return n.options}function b(n,o,c){var f=[];for(var v in n)f.push(encodeURIComponent(c?v.toUpperCase():v)+"="+encodeURIComponent(n[v]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var T=/\{ *([\w_ -]+) *\}/g;function y(n,o){return n.replace(T,function(c,f){var v=o[f];if(v===void 0)throw new Error("No value provided for variable "+c);return typeof v=="function"&&(v=v(o)),v})}var g=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function I(n,o){for(var c=0;c<n.length;c++)if(n[c]===o)return c;return-1}var P="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function w(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var O=0;function k(n){var o=+new Date,c=Math.max(0,16-(o-O));return O=o+c,window.setTimeout(n,c)}var N=window.requestAnimationFrame||w("RequestAnimationFrame")||k,V=window.cancelAnimationFrame||w("CancelAnimationFrame")||w("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function S(n,o,c){if(c&&N===k)n.call(o);else return N.call(window,a(n,o))}function M(n){n&&V.call(window,n)}var C={__proto__:null,extend:e,create:r,bind:a,get lastId(){return s},stamp:l,throttle:h,wrapNum:u,falseFn:d,formatNum:p,trim:m,splitWords:x,setOptions:_,getParamString:b,template:y,isArray:g,indexOf:I,emptyImageUrl:P,requestFn:N,cancelFn:V,requestAnimFrame:S,cancelAnimFrame:M};function z(){}z.extend=function(n){var o=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=o.__super__=this.prototype,f=r(c);f.constructor=o,o.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(o[v]=this[v]);return n.statics&&e(o,n.statics),n.includes&&(Z(n.includes),e.apply(null,[f].concat(n.includes))),e(f,n),delete f.statics,delete f.includes,f.options&&(f.options=c.options?r(c.options):{},e(f.options,n.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,q=f._initHooks.length;A<q;A++)f._initHooks[A].call(this)}},o},z.include=function(n){var o=this.prototype.options;return e(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},z.mergeOptions=function(n){return e(this.prototype.options,n),this},z.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),c=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function Z(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=g(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var F={on:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o);else{n=x(n);for(var v=0,A=n.length;v<A;v++)this._on(n[v],o,c)}return this},off:function(n,o,c){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var f in n)this._off(f,n[f],o);else{n=x(n);for(var v=arguments.length===1,A=0,q=n.length;A<q;A++)v?this._off(n[A]):this._off(n[A],o,c)}return this},_on:function(n,o,c,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,c)===!1){c===this&&(c=void 0);var v={fn:o,ctx:c};f&&(v.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(v)}},_off:function(n,o,c){var f,v,A;if(this._events&&(f=this._events[n],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,A=f.length;v<A;v++)f[v].fn=d;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var q=this._listens(n,o,c);if(q!==!1){var Q=f[q];this._firingCount&&(Q.fn=d,this._events[n]=f=f.slice()),f.splice(q,1)}}},fire:function(n,o,c){if(!this.listens(n,c))return this;var f=e({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var v=this._events[n];if(v){this._firingCount=this._firingCount+1||1;for(var A=0,q=v.length;A<q;A++){var Q=v[A],ot=Q.fn;Q.once&&this.off(n,ot,Q.ctx),ot.call(Q.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(n,o,c,f){typeof n!="string"&&console.warn('"string" type argument expected');var v=o;typeof o!="function"&&(f=!!o,v=void 0,c=void 0);var A=this._events&&this._events[n];if(A&&A.length&&this._listens(n,v,c)!==!1)return!0;if(f){for(var q in this._eventParents)if(this._eventParents[q].listens(n,o,c,f))return!0}return!1},_listens:function(n,o,c){if(!this._events)return!1;var f=this._events[n]||[];if(!o)return!!f.length;c===this&&(c=void 0);for(var v=0,A=f.length;v<A;v++)if(f[v].fn===o&&f[v].ctx===c)return v;return!1},once:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o,!0);else{n=x(n);for(var v=0,A=n.length;v<A;v++)this._on(n[v],o,c,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[l(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[l(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,e({layer:n.target,propagatedFrom:n.target},n),!0)}};F.addEventListener=F.on,F.removeEventListener=F.clearAllEventListeners=F.off,F.addOneTimeEventListener=F.once,F.fireEvent=F.fire,F.hasEventListeners=F.listens;var W=z.extend(F);function U(n,o,c){this.x=c?Math.round(n):n,this.y=c?Math.round(o):o}var j=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};U.prototype={clone:function(){return new U(this.x,this.y)},add:function(n){return this.clone()._add(G(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(G(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new U(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new U(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=j(this.x),this.y=j(this.y),this},distanceTo:function(n){n=G(n);var o=n.x-this.x,c=n.y-this.y;return Math.sqrt(o*o+c*c)},equals:function(n){return n=G(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=G(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function G(n,o,c){return n instanceof U?n:g(n)?new U(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new U(n.x,n.y):new U(n,o,c)}function tt(n,o){if(n)for(var c=o?[n,o]:n,f=0,v=c.length;f<v;f++)this.extend(c[f])}tt.prototype={extend:function(n){var o,c;if(!n)return this;if(n instanceof U||typeof n[0]=="number"||"x"in n)o=c=G(n);else if(n=mt(n),o=n.min,c=n.max,!o||!c)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=c.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(n){return G((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return G(this.min.x,this.max.y)},getTopRight:function(){return G(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,c;return typeof n[0]=="number"||n instanceof U?n=G(n):n=mt(n),n instanceof tt?(o=n.min,c=n.max):o=c=n,o.x>=this.min.x&&c.x<=this.max.x&&o.y>=this.min.y&&c.y<=this.max.y},intersects:function(n){n=mt(n);var o=this.min,c=this.max,f=n.min,v=n.max,A=v.x>=o.x&&f.x<=c.x,q=v.y>=o.y&&f.y<=c.y;return A&&q},overlaps:function(n){n=mt(n);var o=this.min,c=this.max,f=n.min,v=n.max,A=v.x>o.x&&f.x<c.x,q=v.y>o.y&&f.y<c.y;return A&&q},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,c=this.max,f=Math.abs(o.x-c.x)*n,v=Math.abs(o.y-c.y)*n;return mt(G(o.x-f,o.y-v),G(c.x+f,c.y+v))},equals:function(n){return n?(n=mt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function mt(n,o){return!n||n instanceof tt?n:new tt(n,o)}function wt(n,o){if(n)for(var c=o?[n,o]:n,f=0,v=c.length;f<v;f++)this.extend(c[f])}wt.prototype={extend:function(n){var o=this._southWest,c=this._northEast,f,v;if(n instanceof Dt)f=n,v=n;else if(n instanceof wt){if(f=n._southWest,v=n._northEast,!f||!v)return this}else return n?this.extend(St(n)||Pt(n)):this;return!o&&!c?(this._southWest=new Dt(f.lat,f.lng),this._northEast=new Dt(v.lat,v.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),c.lat=Math.max(v.lat,c.lat),c.lng=Math.max(v.lng,c.lng)),this},pad:function(n){var o=this._southWest,c=this._northEast,f=Math.abs(o.lat-c.lat)*n,v=Math.abs(o.lng-c.lng)*n;return new wt(new Dt(o.lat-f,o.lng-v),new Dt(c.lat+f,c.lng+v))},getCenter:function(){return new Dt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Dt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Dt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof Dt||"lat"in n?n=St(n):n=Pt(n);var o=this._southWest,c=this._northEast,f,v;return n instanceof wt?(f=n.getSouthWest(),v=n.getNorthEast()):f=v=n,f.lat>=o.lat&&v.lat<=c.lat&&f.lng>=o.lng&&v.lng<=c.lng},intersects:function(n){n=Pt(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),v=n.getNorthEast(),A=v.lat>=o.lat&&f.lat<=c.lat,q=v.lng>=o.lng&&f.lng<=c.lng;return A&&q},overlaps:function(n){n=Pt(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),v=n.getNorthEast(),A=v.lat>o.lat&&f.lat<c.lat,q=v.lng>o.lng&&f.lng<c.lng;return A&&q},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=Pt(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Pt(n,o){return n instanceof wt?n:new wt(n,o)}function Dt(n,o,c){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,c!==void 0&&(this.alt=+c)}Dt.prototype={equals:function(n,o){if(!n)return!1;n=St(n);var c=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return c<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+p(this.lat,n)+", "+p(this.lng,n)+")"},distanceTo:function(n){return X.distance(this,St(n))},wrap:function(){return X.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,c=o/Math.cos(Math.PI/180*this.lat);return Pt([this.lat-o,this.lng-c],[this.lat+o,this.lng+c])},clone:function(){return new Dt(this.lat,this.lng,this.alt)}};function St(n,o,c){return n instanceof Dt?n:g(n)&&typeof n[0]!="object"?n.length===3?new Dt(n[0],n[1],n[2]):n.length===2?new Dt(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new Dt(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new Dt(n,o,c)}var Xt={latLngToPoint:function(n,o){var c=this.projection.project(n),f=this.scale(o);return this.transformation._transform(c,f)},pointToLatLng:function(n,o){var c=this.scale(o),f=this.transformation.untransform(n,c);return this.projection.unproject(f)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,c=this.scale(n),f=this.transformation.transform(o.min,c),v=this.transformation.transform(o.max,c);return new tt(f,v)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?u(n.lng,this.wrapLng,!0):n.lng,c=this.wrapLat?u(n.lat,this.wrapLat,!0):n.lat,f=n.alt;return new Dt(c,o,f)},wrapLatLngBounds:function(n){var o=n.getCenter(),c=this.wrapLatLng(o),f=o.lat-c.lat,v=o.lng-c.lng;if(f===0&&v===0)return n;var A=n.getSouthWest(),q=n.getNorthEast(),Q=new Dt(A.lat-f,A.lng-v),ot=new Dt(q.lat-f,q.lng-v);return new wt(Q,ot)}},X=e({},Xt,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var c=Math.PI/180,f=n.lat*c,v=o.lat*c,A=Math.sin((o.lat-n.lat)*c/2),q=Math.sin((o.lng-n.lng)*c/2),Q=A*A+Math.cos(f)*Math.cos(v)*q*q,ot=2*Math.atan2(Math.sqrt(Q),Math.sqrt(1-Q));return this.R*ot}}),nt=6378137,ut={R:nt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,n.lat),-c),v=Math.sin(f*o);return new U(this.R*n.lng*o,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(n){var o=180/Math.PI;return new Dt((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:(function(){var n=nt*Math.PI;return new tt([-n,-n],[n,n])})()};function Mt(n,o,c,f){if(g(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=c,this._d=f}Mt.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new U((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function Et(n,o,c,f){return new Mt(n,o,c,f)}var jt=e({},X,{code:"EPSG:3857",projection:ut,transformation:(function(){var n=.5/(Math.PI*ut.R);return Et(n,.5,-n,.5)})()}),me=e({},jt,{code:"EPSG:900913"});function H(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function oe(n,o){var c="",f,v,A,q,Q,ot;for(f=0,A=n.length;f<A;f++){for(Q=n[f],v=0,q=Q.length;v<q;v++)ot=Q[v],c+=(v?"L":"M")+ot.x+" "+ot.y;c+=o?Yt.svg?"z":"x":""}return c||"M0 0"}var Ot=document.documentElement.style,Vt="ActiveXObject"in window,Ft=Vt&&!document.addEventListener,fe="msLaunchUri"in navigator&&!("documentMode"in document),Bt=qe("webkit"),le=qe("android"),We=qe("android 2")||qe("android 3"),Ue=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),B=le&&qe("Google")&&Ue<537&&!("AudioNode"in window),E=!!window.opera,et=!fe&&qe("chrome"),ht=qe("gecko")&&!Bt&&!E&&!Vt,xt=!et&&qe("safari"),ct=qe("phantom"),Zt="OTransition"in Ot,Tt=navigator.platform.indexOf("Win")===0,Gt=Vt&&"transition"in Ot,Wt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!We,yt="MozPerspective"in Ot,Rt=!window.L_DISABLE_3D&&(Gt||Wt||yt)&&!Zt&&!ct,$t=typeof orientation<"u"||qe("mobile"),Jt=$t&&Bt,Ct=$t&&Wt,J=!window.PointerEvent&&window.MSPointerEvent,D=!!(window.PointerEvent||J),rt="ontouchstart"in window||!!window.TouchEvent,ft=!window.L_NO_TOUCH&&(rt||D),_t=$t&&E,pt=$t&&ht,at=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,vt=(function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",d,o),window.removeEventListener("testPassiveEventSupport",d,o)}catch{}return n})(),zt=(function(){return!!document.createElement("canvas").getContext})(),Qt=!!(document.createElementNS&&H("svg").createSVGRect),ce=!!Qt&&(function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),ke=!Qt&&(function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}})(),en=navigator.platform.indexOf("Mac")===0,si=navigator.platform.indexOf("Linux")===0;function qe(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Yt={ie:Vt,ielt9:Ft,edge:fe,webkit:Bt,android:le,android23:We,androidStock:B,opera:E,chrome:et,gecko:ht,safari:xt,phantom:ct,opera12:Zt,win:Tt,ie3d:Gt,webkit3d:Wt,gecko3d:yt,any3d:Rt,mobile:$t,mobileWebkit:Jt,mobileWebkit3d:Ct,msPointer:J,pointer:D,touch:ft,touchNative:rt,mobileOpera:_t,mobileGecko:pt,retina:at,passiveEvents:vt,canvas:zt,svg:Qt,vml:ke,inlineSvg:ce,mac:en,linux:si},xr=Yt.msPointer?"MSPointerDown":"pointerdown",qi=Yt.msPointer?"MSPointerMove":"pointermove",li=Yt.msPointer?"MSPointerUp":"pointerup",Xi=Yt.msPointer?"MSPointerCancel":"pointercancel",Ke={touchstart:xr,touchmove:qi,touchend:li,touchcancel:Xi},ci={touchstart:st,touchmove:Y,touchend:Y,touchcancel:Y},Rn={},es=!1;function Cc(n,o,c){return o==="touchstart"&&R(),ci[o]?(c=ci[o].bind(this,c),n.addEventListener(Ke[o],c,!1),c):(console.warn("wrong event specified:",o),d)}function Pc(n,o,c){if(!Ke[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(Ke[o],c,!1)}function Rc(n){Rn[n.pointerId]=n}function Lc(n){Rn[n.pointerId]&&(Rn[n.pointerId]=n)}function ns(n){delete Rn[n.pointerId]}function R(){es||(document.addEventListener(xr,Rc,!0),document.addEventListener(qi,Lc,!0),document.addEventListener(li,ns,!0),document.addEventListener(Xi,ns,!0),es=!0)}function Y(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var c in Rn)o.touches.push(Rn[c]);o.changedTouches=[o],n(o)}}function st(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&un(o),Y(n,o)}function lt(n){var o={},c,f;for(f in n)c=n[f],o[f]=c&&c.bind?c.bind(n):c;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var K=200;function bt(n,o){n.addEventListener("dblclick",o);var c=0,f;function v(A){if(A.detail!==1){f=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var q=tf(A);if(!(q.some(function(ot){return ot instanceof HTMLLabelElement&&ot.attributes.for})&&!q.some(function(ot){return ot instanceof HTMLInputElement||ot instanceof HTMLSelectElement}))){var Q=Date.now();Q-c<=K?(f++,f===2&&o(lt(A))):f=1,c=Q}}}return n.addEventListener("click",v),{dblclick:o,simDblclick:v}}function It(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Ht=Pe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),kt=Pe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),ne=kt==="webkitTransition"||kt==="OTransition"?kt+"End":"transitionend";function re(n){return typeof n=="string"?document.getElementById(n):n}function Kt(n,o){var c=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(n,null);c=f?f[o]:null}return c==="auto"?null:c}function Ut(n,o,c){var f=document.createElement(n);return f.className=o||"",c&&c.appendChild(f),f}function ie(n){var o=n.parentNode;o&&o.removeChild(n)}function Ie(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function Te(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function ye(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function te(n,o){if(n.classList!==void 0)return n.classList.contains(o);var c=Yn(n);return c.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(c)}function qt(n,o){if(n.classList!==void 0)for(var c=x(o),f=0,v=c.length;f<v;f++)n.classList.add(c[f]);else if(!te(n,o)){var A=Yn(n);hn(n,(A?A+" ":"")+o)}}function ee(n,o){n.classList!==void 0?n.classList.remove(o):hn(n,m((" "+Yn(n)+" ").replace(" "+o+" "," ")))}function hn(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function Yn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function Oe(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&_r(n,o)}function _r(n,o){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=n.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),c?(c.Enabled=o!==100,c.Opacity=o):n.style.filter+=" progid:"+f+"(opacity="+o+")"}function Pe(n){for(var o=document.documentElement.style,c=0;c<n.length;c++)if(n[c]in o)return n[c];return!1}function je(n,o,c){var f=o||new U(0,0);n.style[Ht]=(Yt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function Me(n,o){n._leaflet_pos=o,Yt.any3d?je(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function Xe(n){return n._leaflet_pos||new U(0,0)}var $e,Ti,Jn;if("onselectstart"in document)$e=function(){ue(window,"selectstart",un)},Ti=function(){Ne(window,"selectstart",un)};else{var Ga=Pe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);$e=function(){if(Ga){var n=document.documentElement.style;Jn=n[Ga],n[Ga]="none"}},Ti=function(){Ga&&(document.documentElement.style[Ga]=Jn,Jn=void 0)}}function Ic(){ue(window,"dragstart",un)}function Dc(){Ne(window,"dragstart",un)}var is,kc;function Oc(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(rs(),is=n,kc=n.style.outlineStyle,n.style.outlineStyle="none",ue(window,"keydown",rs))}function rs(){is&&(is.style.outlineStyle=kc,is=void 0,kc=void 0,Ne(window,"keydown",rs))}function $d(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function Nc(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var Tg={__proto__:null,TRANSFORM:Ht,TRANSITION:kt,TRANSITION_END:ne,get:re,getStyle:Kt,create:Ut,remove:ie,empty:Ie,toFront:Te,toBack:ye,hasClass:te,addClass:qt,removeClass:ee,setClass:hn,getClass:Yn,setOpacity:Oe,testProp:Pe,setTransform:je,setPosition:Me,getPosition:Xe,get disableTextSelection(){return $e},get enableTextSelection(){return Ti},disableImageDrag:Ic,enableImageDrag:Dc,preventOutline:Oc,restoreOutline:rs,getSizedParentNode:$d,getScale:Nc};function ue(n,o,c,f){if(o&&typeof o=="object")for(var v in o)Fc(n,v,o[v],c);else{o=x(o);for(var A=0,q=o.length;A<q;A++)Fc(n,o[A],c,f)}return this}var hi="_leaflet_events";function Ne(n,o,c,f){if(arguments.length===1)Qd(n),delete n[hi];else if(o&&typeof o=="object")for(var v in o)Bc(n,v,o[v],c);else if(o=x(o),arguments.length===2)Qd(n,function(Q){return I(o,Q)!==-1});else for(var A=0,q=o.length;A<q;A++)Bc(n,o[A],c,f);return this}function Qd(n,o){for(var c in n[hi]){var f=c.split(/\d/)[0];(!o||o(f))&&Bc(n,f,null,null,c)}}var Uc={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Fc(n,o,c,f){var v=o+l(c)+(f?"_"+l(f):"");if(n[hi]&&n[hi][v])return this;var A=function(Q){return c.call(f||n,Q||window.event)},q=A;!Yt.touchNative&&Yt.pointer&&o.indexOf("touch")===0?A=Cc(n,o,A):Yt.touch&&o==="dblclick"?A=bt(n,A):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(Uc[o]||o,A,Yt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(A=function(Q){Q=Q||window.event,Hc(n,Q)&&q(Q)},n.addEventListener(Uc[o],A,!1)):n.addEventListener(o,q,!1):n.attachEvent("on"+o,A),n[hi]=n[hi]||{},n[hi][v]=A}function Bc(n,o,c,f,v){v=v||o+l(c)+(f?"_"+l(f):"");var A=n[hi]&&n[hi][v];if(!A)return this;!Yt.touchNative&&Yt.pointer&&o.indexOf("touch")===0?Pc(n,o,A):Yt.touch&&o==="dblclick"?It(n,A):"removeEventListener"in n?n.removeEventListener(Uc[o]||o,A,!1):n.detachEvent("on"+o,A),n[hi][v]=null}function vr(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function zc(n){return Fc(n,"wheel",vr),this}function Wa(n){return ue(n,"mousedown touchstart dblclick contextmenu",vr),n._leaflet_disable_click=!0,this}function un(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function yr(n){return un(n),vr(n),this}function tf(n){if(n.composedPath)return n.composedPath();for(var o=[],c=n.target;c;)o.push(c),c=c.parentNode;return o}function ef(n,o){if(!o)return new U(n.clientX,n.clientY);var c=Nc(o),f=c.boundingClientRect;return new U((n.clientX-f.left)/c.x-o.clientLeft,(n.clientY-f.top)/c.y-o.clientTop)}var Ag=Yt.linux&&Yt.chrome?window.devicePixelRatio:Yt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function nf(n){return Yt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/Ag:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function Hc(n,o){var c=o.relatedTarget;if(!c)return!0;try{for(;c&&c!==n;)c=c.parentNode}catch{return!1}return c!==n}var Eg={__proto__:null,on:ue,off:Ne,stopPropagation:vr,disableScrollPropagation:zc,disableClickPropagation:Wa,preventDefault:un,stop:yr,getPropagationPath:tf,getMousePosition:ef,getWheelDelta:nf,isExternalTarget:Hc,addListener:ue,removeListener:Ne},rf=W.extend({run:function(n,o,c,f){this.stop(),this._el=n,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=Xe(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=S(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,c=this._duration*1e3;o<c?this._runFrame(this._easeOut(o/c),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var c=this._startPos.add(this._offset.multiplyBy(n));o&&c._round(),Me(this._el,c),this.fire("step")},_complete:function(){M(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),be=W.extend({options:{crs:jt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=_(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(St(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=kt&&Yt.any3d&&!Yt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ue(this._proxy,ne,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,c){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(St(n),o,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=e({animate:c.animate},c.zoom),c.pan=e({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,c.zoom):this._tryAnimatedPan(n,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,c.pan&&c.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,c){var f=this.getZoomScale(o),v=this.getSize().divideBy(2),A=n instanceof U?n:this.latLngToContainerPoint(n),q=A.subtract(v).multiplyBy(1-1/f),Q=this.containerPointToLatLng(v.add(q));return this.setView(Q,o,{zoom:c})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():Pt(n);var c=G(o.paddingTopLeft||o.padding||[0,0]),f=G(o.paddingBottomRight||o.padding||[0,0]),v=this.getBoundsZoom(n,!1,c.add(f));if(v=typeof o.maxZoom=="number"?Math.min(o.maxZoom,v):v,v===1/0)return{center:n.getCenter(),zoom:v};var A=f.subtract(c).divideBy(2),q=this.project(n.getSouthWest(),v),Q=this.project(n.getNorthEast(),v),ot=this.unproject(q.add(Q).divideBy(2).add(A),v);return{center:ot,zoom:v}},fitBounds:function(n,o){if(n=Pt(n),!n.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(n,o);return this.setView(c.center,c.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=G(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new rf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){qt(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,c,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,c){if(c=c||{},c.animate===!1||!Yt.any3d)return this.setView(n,o,c);this._stop();var f=this.project(this.getCenter()),v=this.project(n),A=this.getSize(),q=this._zoom;n=St(n),o=o===void 0?q:o;var Q=Math.max(A.x,A.y),ot=Q*this.getZoomScale(q,o),gt=v.distanceTo(f)||1,Nt=1.42,ae=Nt*Nt;function xe(Qe){var gs=Qe?-1:1,mx=Qe?ot:Q,gx=ot*ot-Q*Q+gs*ae*ae*gt*gt,xx=2*mx*ae*gt,$c=gx/xx,Ff=Math.sqrt($c*$c+1)-$c,_x=Ff<1e-9?-18:Math.log(Ff);return _x}function _n(Qe){return(Math.exp(Qe)-Math.exp(-Qe))/2}function ln(Qe){return(Math.exp(Qe)+Math.exp(-Qe))/2}function Un(Qe){return _n(Qe)/ln(Qe)}var Mn=xe(0);function ta(Qe){return Q*(ln(Mn)/ln(Mn+Nt*Qe))}function ux(Qe){return Q*(ln(Mn)*Un(Mn+Nt*Qe)-_n(Mn))/ae}function dx(Qe){return 1-Math.pow(1-Qe,1.5)}var fx=Date.now(),Nf=(xe(1)-Mn)/Nt,px=c.duration?1e3*c.duration:1e3*Nf*.8;function Uf(){var Qe=(Date.now()-fx)/px,gs=dx(Qe)*Nf;Qe<=1?(this._flyToFrame=S(Uf,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy(ux(gs)/gt)),q),this.getScaleZoom(Q/ta(gs),q),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),Uf.call(this),this},flyToBounds:function(n,o){var c=this._getBoundsCenterZoom(n,o);return this.flyTo(c.center,c.zoom,o)},setMaxBounds:function(n){return n=Pt(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,Pt(n));return c.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var c=G(o.paddingTopLeft||o.padding||[0,0]),f=G(o.paddingBottomRight||o.padding||[0,0]),v=this.project(this.getCenter()),A=this.project(n),q=this.getPixelBounds(),Q=mt([q.min.add(c),q.max.subtract(f)]),ot=Q.getSize();if(!Q.contains(A)){this._enforcingBounds=!0;var gt=A.subtract(Q.getCenter()),Nt=Q.extend(A).getSize().subtract(ot);v.x+=gt.x<0?-Nt.x:Nt.x,v.y+=gt.y<0?-Nt.y:Nt.y,this.panTo(this.unproject(v),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=e({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=o.divideBy(2).round(),v=c.divideBy(2).round(),A=f.subtract(v);return!A.x&&!A.y?this:(n.animate&&n.pan?this.panBy(A):(n.pan&&this._rawPanBy(A),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=e({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=a(this._handleGeolocationResponse,this),c=a(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,c,n):navigator.geolocation.getCurrentPosition(o,c,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,c=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,c=n.coords.longitude,f=new Dt(o,c),v=f.toBounds(n.coords.accuracy*2),A=this._locateOptions;if(A.setView){var q=this.getBoundsZoom(v);this.setView(f,A.maxZoom?Math.min(q,A.maxZoom):q)}var Q={latlng:f,bounds:v,timestamp:n.timestamp};for(var ot in n.coords)typeof n.coords[ot]=="number"&&(Q[ot]=n.coords[ot]);this.fire("locationfound",Q)}},addHandler:function(n,o){if(!o)return this;var c=this[n]=new o(this);return this._handlers.push(c),this.options[n]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),ie(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(M(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)ie(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var c="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),f=Ut("div",c,o||this._mapPane);return n&&(this._panes[n]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),c=this.unproject(n.getTopRight());return new wt(o,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,c){n=Pt(n),c=G(c||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),A=this.getMaxZoom(),q=n.getNorthWest(),Q=n.getSouthEast(),ot=this.getSize().subtract(c),gt=mt(this.project(Q,f),this.project(q,f)).getSize(),Nt=Yt.any3d?this.options.zoomSnap:1,ae=ot.x/gt.x,xe=ot.y/gt.y,_n=o?Math.max(ae,xe):Math.min(ae,xe);return f=this.getScaleZoom(_n,f),Nt&&(f=Math.round(f/(Nt/100))*(Nt/100),f=o?Math.ceil(f/Nt)*Nt:Math.floor(f/Nt)*Nt),Math.max(v,Math.min(A,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new U(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var c=this._getTopLeftPoint(n,o);return new tt(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var c=this.options.crs;return o=o===void 0?this._zoom:o,c.scale(n)/c.scale(o)},getScaleZoom:function(n,o){var c=this.options.crs;o=o===void 0?this._zoom:o;var f=c.zoom(n*c.scale(o));return isNaN(f)?1/0:f},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(St(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(G(n),o)},layerPointToLatLng:function(n){var o=G(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(St(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(St(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(Pt(n))},distance:function(n,o){return this.options.crs.distance(St(n),St(o))},containerPointToLayerPoint:function(n){return G(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return G(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(G(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(St(n)))},mouseEventToContainerPoint:function(n){return ef(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=re(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ue(o,"scroll",this._onScroll,this),this._containerId=l(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Yt.any3d,qt(n,"leaflet-container"+(Yt.touch?" leaflet-touch":"")+(Yt.retina?" leaflet-retina":"")+(Yt.ielt9?" leaflet-oldie":"")+(Yt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Kt(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Me(this._mapPane,new U(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(qt(n.markerPane,"leaflet-zoom-hide"),qt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,c){Me(this._mapPane,new U(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var v=this._zoom!==o;this._moveStart(v,c)._move(n,o)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,c,f){o===void 0&&(o=this._zoom);var v=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),f?c&&c.pinch&&this.fire("zoom",c):((v||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return M(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){Me(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[l(this._container)]=this;var o=n?Ne:ue;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Yt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){M(this._resizeRequest),this._resizeRequest=S(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var c=[],f,v=o==="mouseout"||o==="mouseover",A=n.target||n.srcElement,q=!1;A;){if(f=this._targets[l(A)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){q=!0;break}if(f&&f.listens(o,!0)&&(v&&!Hc(A,n)||(c.push(f),v))||A===this._container)break;A=A.parentNode}return!c.length&&!q&&!v&&this.listens(o,!0)&&(c=[this]),c},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var c=n.type;c==="mousedown"&&Oc(o),this._fireDOMEvent(n,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,c){if(n.type==="click"){var f=e({},n);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var v=this._findEventTargets(n,o);if(c){for(var A=[],q=0;q<c.length;q++)c[q].listens(o,!0)&&A.push(c[q]);v=A.concat(v)}if(v.length){o==="contextmenu"&&un(n);var Q=v[0],ot={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var gt=Q.getLatLng&&(!Q._radius||Q._radius<=10);ot.containerPoint=gt?this.latLngToContainerPoint(Q.getLatLng()):this.mouseEventToContainerPoint(n),ot.layerPoint=this.containerPointToLayerPoint(ot.containerPoint),ot.latlng=gt?Q.getLatLng():this.layerPointToLatLng(ot.layerPoint)}for(q=0;q<v.length;q++)if(v[q].fire(o,ot,!0),ot.originalEvent._stopped||v[q].options.bubblingMouseEvents===!1&&I(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return Xe(this._mapPane)||new U(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var c=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var c=this.getSize()._divideBy(2);return this.project(n,o)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return this.project(n,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return mt([this.project(n.getSouthWest(),o)._subtract(f),this.project(n.getNorthWest(),o)._subtract(f),this.project(n.getSouthEast(),o)._subtract(f),this.project(n.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,c){if(!c)return n;var f=this.project(n,o),v=this.getSize().divideBy(2),A=new tt(f.subtract(v),f.add(v)),q=this._getBoundsOffset(A,c,o);return Math.abs(q.x)<=1&&Math.abs(q.y)<=1?n:this.unproject(f.add(q),o)},_limitOffset:function(n,o){if(!o)return n;var c=this.getPixelBounds(),f=new tt(c.min.add(n),c.max.add(n));return n.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(n,o,c){var f=mt(this.project(o.getNorthEast(),c),this.project(o.getSouthWest(),c)),v=f.min.subtract(n.min),A=f.max.subtract(n.max),q=this._rebound(v.x,-A.x),Q=this._rebound(v.y,-A.y);return new U(q,Q)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),c=this.getMaxZoom(),f=Yt.any3d?this.options.zoomSnap:1;return f&&(n=Math.round(n/f)*f),Math.max(o,Math.min(c,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ee(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var c=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,o),!0)},_createAnimProxy:function(){var n=this._proxy=Ut("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var c=Ht,f=this._proxy.style[c];je(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){ie(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();je(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),v=this._getCenterOffset(n)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(v)?!1:(S(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,qt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ee(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Cg(n,o){return new be(n,o)}var Kn=z.extend({options:{position:"topright"},initialize:function(n){_(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),c=this.getPosition(),f=n._controlCorners[c];return qt(o,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(ie(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),qa=function(n){return new Kn(n)};be.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",c=this._controlContainer=Ut("div",o+"control-container",this._container);function f(v,A){var q=o+v+" "+o+A;n[v+A]=Ut("div",q,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)ie(this._controlCorners[n]);ie(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var af=Kn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,c,f){return c<f?-1:f<c?1:0}},initialize:function(n,o,c){_(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in n)this._addLayer(n[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Kn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(l(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){qt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(qt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):ee(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ee(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=Ut("div",n),c=this.options.collapsed;o.setAttribute("aria-haspopup",!0),Wa(o),zc(o);var f=this._section=Ut("section",n+"-list");c&&(this._map.on("click",this.collapse,this),ue(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=Ut("a",n+"-toggle",o);v.href="#",v.title="Layers",v.setAttribute("role","button"),ue(v,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){un(A),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=Ut("div",n+"-base",f),this._separator=Ut("div",n+"-separator",f),this._overlaysList=Ut("div",n+"-overlays",f),o.appendChild(f)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&l(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,c){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:c}),this.options.sortLayers&&this._layers.sort(a(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Ie(this._baseLayersList),Ie(this._overlaysList),this._layerControlInputs=[];var n,o,c,f,v=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),o=o||f.overlay,n=n||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(n=n&&v>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(l(n.target)),c=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;c&&this._map.fire(c,o)},_createRadioElement:function(n,o){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(n){var o=document.createElement("label"),c=this._map.hasLayer(n.layer),f;n.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+l(this),c),this._layerControlInputs.push(f),f.layerId=l(n.layer),ue(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+n.name;var A=document.createElement("span");o.appendChild(A),A.appendChild(f),A.appendChild(v);var q=n.overlay?this._overlaysList:this._baseLayersList;return q.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,c,f=[],v=[];this._handlingClick=!0;for(var A=n.length-1;A>=0;A--)o=n[A],c=this._getLayer(o.layerId).layer,o.checked?f.push(c):o.checked||v.push(c);for(A=0;A<v.length;A++)this._map.hasLayer(v[A])&&this._map.removeLayer(v[A]);for(A=0;A<f.length;A++)this._map.hasLayer(f[A])||this._map.addLayer(f[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,c,f=this._map.getZoom(),v=n.length-1;v>=0;v--)o=n[v],c=this._getLayer(o.layerId).layer,o.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,ue(n,"click",un),this.expand();var o=this;setTimeout(function(){Ne(n,"click",un),o._preventClick=!1})}}),Pg=function(n,o,c){return new af(n,o,c)},Vc=Kn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",c=Ut("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",c,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,c,f,v){var A=Ut("a",c,f);return A.innerHTML=n,A.href="#",A.title=o,A.setAttribute("role","button"),A.setAttribute("aria-label",o),Wa(A),ue(A,"click",yr),ue(A,"click",v,this),ue(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";ee(this._zoomInButton,o),ee(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(qt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(qt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});be.mergeOptions({zoomControl:!0}),be.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Vc,this.addControl(this.zoomControl))});var Rg=function(n){return new Vc(n)},of=Kn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",c=Ut("div",o),f=this.options;return this._addScales(f,o+"-line",c),n.on(f.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),c},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,c){n.metric&&(this._mScale=Ut("div",o,c)),n.imperial&&(this._iScale=Ut("div",o,c))},_update:function(){var n=this._map,o=n.getSize().y/2,c=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(c)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),c=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,c,o/n)},_updateImperial:function(n){var o=n*3.2808399,c,f,v;o>5280?(c=o/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(v=this._getRoundNum(o),this._updateScale(this._iScale,v+" ft",v/o))},_updateScale:function(n,o,c){n.style.width=Math.round(this.options.maxWidth*c)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),c=n/o;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,o*c}}),Lg=function(n){return new of(n)},Ig='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Gc=Kn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Yt.inlineSvg?Ig+" ":"")+"Leaflet</a>"},initialize:function(n){_(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Ut("div","leaflet-control-attribution"),Wa(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var c=[];this.options.prefix&&c.push(this.options.prefix),n.length&&c.push(n.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});be.mergeOptions({attributionControl:!0}),be.addInitHook(function(){this.options.attributionControl&&new Gc().addTo(this)});var Dg=function(n){return new Gc(n)};Kn.Layers=af,Kn.Zoom=Vc,Kn.Scale=of,Kn.Attribution=Gc,qa.layers=Pg,qa.zoom=Rg,qa.scale=Lg,qa.attribution=Dg;var ui=z.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});ui.addTo=function(n,o){return n.addHandler(o,this),this};var kg={Events:F},sf=Yt.touch?"touchstart mousedown":"mousedown",Zi=W.extend({options:{clickTolerance:3},initialize:function(n,o,c,f){_(this,f),this._element=n,this._dragStartTarget=o||n,this._preventOutline=c},enable:function(){this._enabled||(ue(this._dragStartTarget,sf,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Zi._dragging===this&&this.finishDrag(!0),Ne(this._dragStartTarget,sf,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!te(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){Zi._dragging===this&&this.finishDrag();return}if(!(Zi._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(Zi._dragging=this,this._preventOutline&&Oc(this._element),Ic(),$e(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,c=$d(this._element);this._startPoint=new U(o.clientX,o.clientY),this._startPos=Xe(this._element),this._parentScale=Nc(c);var f=n.type==="mousedown";ue(document,f?"mousemove":"touchmove",this._onMove,this),ue(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,c=new U(o.clientX,o.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,un(n),this._moved||(this.fire("dragstart"),this._moved=!0,qt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),qt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),Me(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){ee(document.body,"leaflet-dragging"),this._lastTarget&&(ee(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ne(document,"mousemove touchmove",this._onMove,this),Ne(document,"mouseup touchend touchcancel",this._onUp,this),Dc(),Ti();var o=this._moved&&this._moving;this._moving=!1,Zi._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function lf(n,o,c){var f,v=[1,4,2,8],A,q,Q,ot,gt,Nt,ae,xe;for(A=0,Nt=n.length;A<Nt;A++)n[A]._code=br(n[A],o);for(Q=0;Q<4;Q++){for(ae=v[Q],f=[],A=0,Nt=n.length,q=Nt-1;A<Nt;q=A++)ot=n[A],gt=n[q],ot._code&ae?gt._code&ae||(xe=as(gt,ot,ae,o,c),xe._code=br(xe,o),f.push(xe)):(gt._code&ae&&(xe=as(gt,ot,ae,o,c),xe._code=br(xe,o),f.push(xe)),f.push(ot));n=f}return n}function cf(n,o){var c,f,v,A,q,Q,ot,gt,Nt;if(!n||n.length===0)throw new Error("latlngs not passed");Nn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var ae=St([0,0]),xe=Pt(n),_n=xe.getNorthWest().distanceTo(xe.getSouthWest())*xe.getNorthEast().distanceTo(xe.getNorthWest());_n<1700&&(ae=Wc(n));var ln=n.length,Un=[];for(c=0;c<ln;c++){var Mn=St(n[c]);Un.push(o.project(St([Mn.lat-ae.lat,Mn.lng-ae.lng])))}for(Q=ot=gt=0,c=0,f=ln-1;c<ln;f=c++)v=Un[c],A=Un[f],q=v.y*A.x-A.y*v.x,ot+=(v.x+A.x)*q,gt+=(v.y+A.y)*q,Q+=q*3;Q===0?Nt=Un[0]:Nt=[ot/Q,gt/Q];var ta=o.unproject(G(Nt));return St([ta.lat+ae.lat,ta.lng+ae.lng])}function Wc(n){for(var o=0,c=0,f=0,v=0;v<n.length;v++){var A=St(n[v]);o+=A.lat,c+=A.lng,f++}return St([o/f,c/f])}var Og={__proto__:null,clipPolygon:lf,polygonCenter:cf,centroid:Wc};function hf(n,o){if(!o||!n.length)return n.slice();var c=o*o;return n=Fg(n,c),n=Ug(n,c),n}function uf(n,o,c){return Math.sqrt(Xa(n,o,c,!0))}function Ng(n,o,c){return Xa(n,o,c)}function Ug(n,o){var c=n.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(c);v[0]=v[c-1]=1,qc(n,v,o,0,c-1);var A,q=[];for(A=0;A<c;A++)v[A]&&q.push(n[A]);return q}function qc(n,o,c,f,v){var A=0,q,Q,ot;for(Q=f+1;Q<=v-1;Q++)ot=Xa(n[Q],n[f],n[v],!0),ot>A&&(q=Q,A=ot);A>c&&(o[q]=1,qc(n,o,c,f,q),qc(n,o,c,q,v))}function Fg(n,o){for(var c=[n[0]],f=1,v=0,A=n.length;f<A;f++)Bg(n[f],n[v])>o&&(c.push(n[f]),v=f);return v<A-1&&c.push(n[A-1]),c}var df;function ff(n,o,c,f,v){var A=f?df:br(n,c),q=br(o,c),Q,ot,gt;for(df=q;;){if(!(A|q))return[n,o];if(A&q)return!1;Q=A||q,ot=as(n,o,Q,c,v),gt=br(ot,c),Q===A?(n=ot,A=gt):(o=ot,q=gt)}}function as(n,o,c,f,v){var A=o.x-n.x,q=o.y-n.y,Q=f.min,ot=f.max,gt,Nt;return c&8?(gt=n.x+A*(ot.y-n.y)/q,Nt=ot.y):c&4?(gt=n.x+A*(Q.y-n.y)/q,Nt=Q.y):c&2?(gt=ot.x,Nt=n.y+q*(ot.x-n.x)/A):c&1&&(gt=Q.x,Nt=n.y+q*(Q.x-n.x)/A),new U(gt,Nt,v)}function br(n,o){var c=0;return n.x<o.min.x?c|=1:n.x>o.max.x&&(c|=2),n.y<o.min.y?c|=4:n.y>o.max.y&&(c|=8),c}function Bg(n,o){var c=o.x-n.x,f=o.y-n.y;return c*c+f*f}function Xa(n,o,c,f){var v=o.x,A=o.y,q=c.x-v,Q=c.y-A,ot=q*q+Q*Q,gt;return ot>0&&(gt=((n.x-v)*q+(n.y-A)*Q)/ot,gt>1?(v=c.x,A=c.y):gt>0&&(v+=q*gt,A+=Q*gt)),q=n.x-v,Q=n.y-A,f?q*q+Q*Q:new U(v,A)}function Nn(n){return!g(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function pf(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Nn(n)}function mf(n,o){var c,f,v,A,q,Q,ot,gt;if(!n||n.length===0)throw new Error("latlngs not passed");Nn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Nt=St([0,0]),ae=Pt(n),xe=ae.getNorthWest().distanceTo(ae.getSouthWest())*ae.getNorthEast().distanceTo(ae.getNorthWest());xe<1700&&(Nt=Wc(n));var _n=n.length,ln=[];for(c=0;c<_n;c++){var Un=St(n[c]);ln.push(o.project(St([Un.lat-Nt.lat,Un.lng-Nt.lng])))}for(c=0,f=0;c<_n-1;c++)f+=ln[c].distanceTo(ln[c+1])/2;if(f===0)gt=ln[0];else for(c=0,A=0;c<_n-1;c++)if(q=ln[c],Q=ln[c+1],v=q.distanceTo(Q),A+=v,A>f){ot=(A-f)/v,gt=[Q.x-ot*(Q.x-q.x),Q.y-ot*(Q.y-q.y)];break}var Mn=o.unproject(G(gt));return St([Mn.lat+Nt.lat,Mn.lng+Nt.lng])}var zg={__proto__:null,simplify:hf,pointToSegmentDistance:uf,closestPointOnSegment:Ng,clipSegment:ff,_getEdgeIntersection:as,_getBitCode:br,_sqClosestPointOnSegment:Xa,isFlat:Nn,_flat:pf,polylineCenter:mf},Xc={project:function(n){return new U(n.lng,n.lat)},unproject:function(n){return new Dt(n.y,n.x)},bounds:new tt([-180,-90],[180,90])},Zc={R:6378137,R_MINOR:6356752314245179e-9,bounds:new tt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,c=this.R,f=n.lat*o,v=this.R_MINOR/c,A=Math.sqrt(1-v*v),q=A*Math.sin(f),Q=Math.tan(Math.PI/4-f/2)/Math.pow((1-q)/(1+q),A/2);return f=-c*Math.log(Math.max(Q,1e-10)),new U(n.lng*o*c,f)},unproject:function(n){for(var o=180/Math.PI,c=this.R,f=this.R_MINOR/c,v=Math.sqrt(1-f*f),A=Math.exp(-n.y/c),q=Math.PI/2-2*Math.atan(A),Q=0,ot=.1,gt;Q<15&&Math.abs(ot)>1e-7;Q++)gt=v*Math.sin(q),gt=Math.pow((1-gt)/(1+gt),v/2),ot=Math.PI/2-2*Math.atan(A*gt)-q,q+=ot;return new Dt(q*o,n.x*o/c)}},Hg={__proto__:null,LonLat:Xc,Mercator:Zc,SphericalMercator:ut},Vg=e({},X,{code:"EPSG:3395",projection:Zc,transformation:(function(){var n=.5/(Math.PI*Zc.R);return Et(n,.5,-n,.5)})()}),gf=e({},X,{code:"EPSG:4326",projection:Xc,transformation:Et(1/180,1,-1/180,.5)}),Gg=e({},Xt,{projection:Xc,transformation:Et(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var c=o.lng-n.lng,f=o.lat-n.lat;return Math.sqrt(c*c+f*f)},infinite:!0});Xt.Earth=X,Xt.EPSG3395=Vg,Xt.EPSG3857=jt,Xt.EPSG900913=me,Xt.EPSG4326=gf,Xt.Simple=Gg;var jn=W.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[l(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[l(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var c=this.getEvents();o.on(c,this),this.once("remove",function(){o.off(c,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});be.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=l(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=l(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return l(n)in this._layers},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},_addLayers:function(n){n=n?g(n)?n:[n]:[];for(var o=0,c=n.length;o<c;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[l(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=l(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;n=v.minZoom===void 0?n:Math.min(n,v.minZoom),o=v.maxZoom===void 0?o:Math.max(o,v.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Jr=jn.extend({initialize:function(n,o){_(this,o),this._layers={};var c,f;if(n)for(c=0,f=n.length;c<f;c++)this.addLayer(n[c])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[n]&&f[n].apply(f,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return l(n)}}),Wg=function(n,o){return new Jr(n,o)},Ai=Jr.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),Jr.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),Jr.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new wt;for(var o in this._layers){var c=this._layers[o];n.extend(c.getBounds?c.getBounds():c.getLatLng())}return n}}),qg=function(n,o){return new Ai(n,o)},Kr=z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){_(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var c=this._getIconUrl(n);if(!c){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(n,o){var c=this.options,f=c[o+"Size"];typeof f=="number"&&(f=[f,f]);var v=G(f),A=G(o==="shadow"&&c.shadowAnchor||c.iconAnchor||v&&v.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(c.className||""),A&&(n.style.marginLeft=-A.x+"px",n.style.marginTop=-A.y+"px"),v&&(n.style.width=v.x+"px",n.style.height=v.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return Yt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Xg(n){return new Kr(n)}var Za=Kr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof Za.imagePath!="string"&&(Za.imagePath=this._detectIconPath()),(this.options.imagePath||Za.imagePath)+Kr.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(c,f,v){var A=f.exec(c);return A&&A[v]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Ut("div","leaflet-default-icon-path",document.body),o=Kt(n,"background-image")||Kt(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),xf=ui.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new Zi(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),qt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ee(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,c=o._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,A=Xe(o._icon),q=c.getPixelBounds(),Q=c.getPixelOrigin(),ot=mt(q.min._subtract(Q).add(v),q.max._subtract(Q).subtract(v));if(!ot.contains(A)){var gt=G((Math.max(ot.max.x,A.x)-ot.max.x)/(q.max.x-ot.max.x)-(Math.min(ot.min.x,A.x)-ot.min.x)/(q.min.x-ot.min.x),(Math.max(ot.max.y,A.y)-ot.max.y)/(q.max.y-ot.max.y)-(Math.min(ot.min.y,A.y)-ot.min.y)/(q.min.y-ot.min.y)).multiplyBy(f);c.panBy(gt,{animate:!1}),this._draggable._newPos._add(gt),this._draggable._startPos._add(gt),Me(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=S(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(M(this._panRequest),this._panRequest=S(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,c=o._shadow,f=Xe(o._icon),v=o._map.layerPointToLatLng(f);c&&Me(c,f),o._latlng=v,n.latlng=v,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){M(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),os=jn.extend({options:{icon:new Za,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){_(this,o),this._latlng=St(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=St(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=n.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,n.title&&(c.title=n.title),c.tagName==="IMG"&&(c.alt=n.alt||"")),qt(c,o),n.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ue(c,"focus",this._panOnFocus,this);var v=n.icon.createShadow(this._shadow),A=!1;v!==this._shadow&&(this._removeShadow(),A=!0),v&&(qt(v,o),v.alt=""),this._shadow=v,n.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&A&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ne(this._icon,"focus",this._panOnFocus,this),ie(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&ie(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&Me(this._icon,n),this._shadow&&Me(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(qt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),xf)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new xf(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&Oe(this._icon,n),this._shadow&&Oe(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,c=o.iconSize?G(o.iconSize):G(0,0),f=o.iconAnchor?G(o.iconAnchor):G(0,0);n.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Zg(n,o){return new os(n,o)}var Yi=jn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return _(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),ss=Yi.extend({options:{fill:!0,radius:10},initialize:function(n,o){_(this,o),this._latlng=St(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=St(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return Yi.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,c=this._clickTolerance(),f=[n+c,o+c];this._pxBounds=new tt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Yg(n,o){return new ss(n,o)}var Yc=ss.extend({initialize:function(n,o,c){if(typeof o=="number"&&(o=e({},c,{radius:o})),_(this,o),this._latlng=St(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new wt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:Yi.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===X.distance){var v=Math.PI/180,A=this._mRadius/X.R/v,q=c.project([o+A,n]),Q=c.project([o-A,n]),ot=q.add(Q).divideBy(2),gt=c.unproject(ot).lat,Nt=Math.acos((Math.cos(A*v)-Math.sin(o*v)*Math.sin(gt*v))/(Math.cos(o*v)*Math.cos(gt*v)))/v;(isNaN(Nt)||Nt===0)&&(Nt=A/Math.cos(Math.PI/180*o)),this._point=ot.subtract(c.getPixelOrigin()),this._radius=isNaN(Nt)?0:ot.x-c.project([gt,n-Nt]).x,this._radiusY=ot.y-q.y}else{var ae=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(ae).x}this._updateBounds()}});function Jg(n,o,c){return new Yc(n,o,c)}var Ei=Yi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){_(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,c=null,f=Xa,v,A,q=0,Q=this._parts.length;q<Q;q++)for(var ot=this._parts[q],gt=1,Nt=ot.length;gt<Nt;gt++){v=ot[gt-1],A=ot[gt];var ae=f(n,v,A,!0);ae<o&&(o=ae,c=f(n,v,A))}return c&&(c.distance=Math.sqrt(o)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return mf(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=St(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new wt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Nn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],c=Nn(n),f=0,v=n.length;f<v;f++)c?(o[f]=St(n[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(n[f]);return o},_project:function(){var n=new tt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new U(n,n);this._rawPxBounds&&(this._pxBounds=new tt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,c){var f=n[0]instanceof Dt,v=n.length,A,q;if(f){for(q=[],A=0;A<v;A++)q[A]=this._map.latLngToLayerPoint(n[A]),c.extend(q[A]);o.push(q)}else for(A=0;A<v;A++)this._projectLatlngs(n[A],o,c)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,c,f,v,A,q,Q,ot;for(c=0,v=0,A=this._rings.length;c<A;c++)for(ot=this._rings[c],f=0,q=ot.length;f<q-1;f++)Q=ff(ot[f],ot[f+1],n,f,!0),Q&&(o[v]=o[v]||[],o[v].push(Q[0]),(Q[1]!==ot[f+1]||f===q-2)&&(o[v].push(Q[1]),v++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,c=0,f=n.length;c<f;c++)n[c]=hf(n[c],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var c,f,v,A,q,Q,ot=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(c=0,A=this._parts.length;c<A;c++)for(Q=this._parts[c],f=0,q=Q.length,v=q-1;f<q;v=f++)if(!(!o&&f===0)&&uf(n,Q[v],Q[f])<=ot)return!0;return!1}});function Kg(n,o){return new Ei(n,o)}Ei._flat=pf;var jr=Ei.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return cf(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=Ei.prototype._convertLatLngs.call(this,n),c=o.length;return c>=2&&o[0]instanceof Dt&&o[0].equals(o[c-1])&&o.pop(),o},_setLatLngs:function(n){Ei.prototype._setLatLngs.call(this,n),Nn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Nn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,c=new U(o,o);if(n=new tt(n.min.subtract(c),n.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,A;f<v;f++)A=lf(this._rings[f],n,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,c,f,v,A,q,Q,ot,gt;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(A=0,ot=this._parts.length;A<ot;A++)for(c=this._parts[A],q=0,gt=c.length,Q=gt-1;q<gt;Q=q++)f=c[q],v=c[Q],f.y>n.y!=v.y>n.y&&n.x<(v.x-f.x)*(n.y-f.y)/(v.y-f.y)+f.x&&(o=!o);return o||Ei.prototype._containsPoint.call(this,n,!0)}});function jg(n,o){return new jr(n,o)}var Ci=Ai.extend({initialize:function(n,o){_(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=g(n)?n:n.features,c,f,v;if(o){for(c=0,f=o.length;c<f;c++)v=o[c],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var A=this.options;if(A.filter&&!A.filter(n))return this;var q=ls(n,A);return q?(q.feature=us(n),q.defaultOptions=q.options,this.resetStyle(q),A.onEachFeature&&A.onEachFeature(n,q),this.addLayer(q)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=e({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function ls(n,o){var c=n.type==="Feature"?n.geometry:n,f=c?c.coordinates:null,v=[],A=o&&o.pointToLayer,q=o&&o.coordsToLatLng||Jc,Q,ot,gt,Nt;if(!f&&!c)return null;switch(c.type){case"Point":return Q=q(f),_f(A,n,Q,o);case"MultiPoint":for(gt=0,Nt=f.length;gt<Nt;gt++)Q=q(f[gt]),v.push(_f(A,n,Q,o));return new Ai(v);case"LineString":case"MultiLineString":return ot=cs(f,c.type==="LineString"?0:1,q),new Ei(ot,o);case"Polygon":case"MultiPolygon":return ot=cs(f,c.type==="Polygon"?1:2,q),new jr(ot,o);case"GeometryCollection":for(gt=0,Nt=c.geometries.length;gt<Nt;gt++){var ae=ls({geometry:c.geometries[gt],type:"Feature",properties:n.properties},o);ae&&v.push(ae)}return new Ai(v);case"FeatureCollection":for(gt=0,Nt=c.features.length;gt<Nt;gt++){var xe=ls(c.features[gt],o);xe&&v.push(xe)}return new Ai(v);default:throw new Error("Invalid GeoJSON object.")}}function _f(n,o,c,f){return n?n(o,c):new os(c,f&&f.markersInheritOptions&&f)}function Jc(n){return new Dt(n[1],n[0],n[2])}function cs(n,o,c){for(var f=[],v=0,A=n.length,q;v<A;v++)q=o?cs(n[v],o-1,c):(c||Jc)(n[v]),f.push(q);return f}function Kc(n,o){return n=St(n),n.alt!==void 0?[p(n.lng,o),p(n.lat,o),p(n.alt,o)]:[p(n.lng,o),p(n.lat,o)]}function hs(n,o,c,f){for(var v=[],A=0,q=n.length;A<q;A++)v.push(o?hs(n[A],Nn(n[A])?0:o-1,c,f):Kc(n[A],f));return!o&&c&&v.length>0&&v.push(v[0].slice()),v}function $r(n,o){return n.feature?e({},n.feature,{geometry:o}):us(o)}function us(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var jc={toGeoJSON:function(n){return $r(this,{type:"Point",coordinates:Kc(this.getLatLng(),n)})}};os.include(jc),Yc.include(jc),ss.include(jc),Ei.include({toGeoJSON:function(n){var o=!Nn(this._latlngs),c=hs(this._latlngs,o?1:0,!1,n);return $r(this,{type:(o?"Multi":"")+"LineString",coordinates:c})}}),jr.include({toGeoJSON:function(n){var o=!Nn(this._latlngs),c=o&&!Nn(this._latlngs[0]),f=hs(this._latlngs,c?2:o?1:0,!0,n);return o||(f=[f]),$r(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),Jr.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(c){o.push(c.toGeoJSON(n).geometry.coordinates)}),$r(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var c=o==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var A=v.toGeoJSON(n);if(c)f.push(A.geometry);else{var q=us(A);q.type==="FeatureCollection"?f.push.apply(f,q.features):f.push(q)}}}),c?$r(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function vf(n,o){return new Ci(n,o)}var $g=vf,ds=jn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,c){this._url=n,this._bounds=Pt(o),_(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(qt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){ie(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&Te(this._image),this},bringToBack:function(){return this._map&&ye(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=Pt(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:Ut("img");if(qt(o,"leaflet-image-layer"),this._zoomAnimated&&qt(o,"leaflet-zoom-animated"),this.options.className&&qt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onload=a(this.fire,this,"load"),o.onerror=a(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;je(this._image,c,o)},_reset:function(){var n=this._image,o=new tt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=o.getSize();Me(n,o.min),n.style.width=c.x+"px",n.style.height=c.y+"px"},_updateOpacity:function(){Oe(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Qg=function(n,o,c){return new ds(n,o,c)},yf=ds.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:Ut("video");if(qt(o,"leaflet-image-layer"),this._zoomAnimated&&qt(o,"leaflet-zoom-animated"),this.options.className&&qt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onloadeddata=a(this.fire,this,"load"),n){for(var c=o.getElementsByTagName("source"),f=[],v=0;v<c.length;v++)f.push(c[v].src);this._url=c.length>0?f:[o.src];return}g(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var q=Ut("source");q.src=this._url[A],o.appendChild(q)}}});function tx(n,o,c){return new yf(n,o,c)}var bf=ds.extend({_initImage:function(){var n=this._image=this._url;qt(n,"leaflet-image-layer"),this._zoomAnimated&&qt(n,"leaflet-zoom-animated"),this.options.className&&qt(n,this.options.className),n.onselectstart=d,n.onmousemove=d}});function ex(n,o,c){return new bf(n,o,c)}var di=jn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof Dt||g(n))?(this._latlng=St(n),_(this,o)):(_(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&Oe(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&Oe(this._container,1),this.bringToFront(),this.options.interactive&&(qt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(Oe(this._container,0),this._removeTimeout=setTimeout(a(ie,void 0,this._container),200)):ie(this._container),this.options.interactive&&(ee(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=St(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Te(this._container),this},bringToBack:function(){return this._map&&ye(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof Ai){o=null;var c=this._source._layers;for(var f in c)if(c[f]._map){o=c[f];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=G(this.options.offset),c=this._getAnchor();this._zoomAnimated?Me(this._container,n.add(c)):o=o.add(n).add(c);var f=this._containerBottom=-o.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});be.include({_initOverlay:function(n,o,c,f){var v=o;return v instanceof n||(v=new n(f).setContent(o)),c&&v.setLatLng(c),v}}),jn.include({_initOverlay:function(n,o,c,f){var v=c;return v instanceof n?(_(v,f),v._source=this):(v=o&&!f?o:new n(f,this),v.setContent(c)),v}});var fs=di.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,di.prototype.openOn.call(this,n)},onAdd:function(n){di.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Yi||this._source.on("preclick",vr))},onRemove:function(n){di.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Yi||this._source.off("preclick",vr))},getEvents:function(){var n=di.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=Ut("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=Ut("div",n+"-content-wrapper",o);if(this._contentNode=Ut("div",n+"-content",c),Wa(o),zc(this._contentNode),ue(o,"contextmenu",vr),this._tipContainer=Ut("div",n+"-tip-container",o),this._tip=Ut("div",n+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Ut("a",n+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ue(f,"click",function(v){un(v),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var c=n.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),o.width=c+1+"px",o.whiteSpace="",o.height="";var f=n.offsetHeight,v=this.options.maxHeight,A="leaflet-popup-scrolled";v&&f>v?(o.height=v+"px",qt(n,A)):ee(n,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),c=this._getAnchor();Me(this._container,o.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(Kt(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+o,f=this._containerWidth,v=new U(this._containerLeft,-c-this._containerBottom);v._add(Xe(this._container));var A=n.layerPointToContainerPoint(v),q=G(this.options.autoPanPadding),Q=G(this.options.autoPanPaddingTopLeft||q),ot=G(this.options.autoPanPaddingBottomRight||q),gt=n.getSize(),Nt=0,ae=0;A.x+f+ot.x>gt.x&&(Nt=A.x+f-gt.x+ot.x),A.x-Nt-Q.x<0&&(Nt=A.x-Q.x),A.y+c+ot.y>gt.y&&(ae=A.y+c-gt.y+ot.y),A.y-ae-Q.y<0&&(ae=A.y-Q.y),(Nt||ae)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Nt,ae]))}},_getAnchor:function(){return G(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),nx=function(n,o){return new fs(n,o)};be.mergeOptions({closePopupOnClick:!0}),be.include({openPopup:function(n,o,c){return this._initOverlay(fs,n,o,c).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),jn.include({bindPopup:function(n,o){return this._popup=this._initOverlay(fs,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof Ai||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){yr(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof Yi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var ps=di.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){di.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){di.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=di.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Ut("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,c,f=this._map,v=this._container,A=f.latLngToContainerPoint(f.getCenter()),q=f.layerPointToContainerPoint(n),Q=this.options.direction,ot=v.offsetWidth,gt=v.offsetHeight,Nt=G(this.options.offset),ae=this._getAnchor();Q==="top"?(o=ot/2,c=gt):Q==="bottom"?(o=ot/2,c=0):Q==="center"?(o=ot/2,c=gt/2):Q==="right"?(o=0,c=gt/2):Q==="left"?(o=ot,c=gt/2):q.x<A.x?(Q="right",o=0,c=gt/2):(Q="left",o=ot+(Nt.x+ae.x)*2,c=gt/2),n=n.subtract(G(o,c,!0)).add(Nt).add(ae),ee(v,"leaflet-tooltip-right"),ee(v,"leaflet-tooltip-left"),ee(v,"leaflet-tooltip-top"),ee(v,"leaflet-tooltip-bottom"),qt(v,"leaflet-tooltip-"+Q),Me(v,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&Oe(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return G(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),ix=function(n,o){return new ps(n,o)};be.include({openTooltip:function(n,o,c){return this._initOverlay(ps,n,o,c).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),jn.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(ps,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[o](c),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof Ai||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(ue(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),ue(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,c,f;this._tooltip.options.sticky&&n.originalEvent&&(c=this._map.mouseEventToContainerPoint(n.originalEvent),f=this._map.containerPointToLayerPoint(c),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var wf=Kr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),c=this.options;if(c.html instanceof Element?(Ie(o),o.appendChild(c.html)):o.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=G(c.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function rx(n){return new wf(n)}Kr.Default=Za;var Ya=jn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Yt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){_(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),ie(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Te(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ye(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof U?n:new U(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,c=-n(-1/0,1/0),f=0,v=o.length,A;f<v;f++)A=o[f].style.zIndex,o[f]!==this._container&&A&&(c=n(c,+A));isFinite(c)&&(this.options.zIndex=c+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Yt.ielt9){Oe(this._container,this.options.opacity);var n=+new Date,o=!1,c=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var A=Math.min(1,(n-v.loaded)/200);Oe(v.el,A),A<1?o=!0:(v.active?c=!0:this._onOpaqueTile(v),v.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),o&&(M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=Ut("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===n?(this._levels[c].el.style.zIndex=o-Math.abs(n-c),this._onUpdateLevel(c)):(ie(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[n],v=this._map;return f||(f=this._levels[n]={},f.el=Ut("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=v.project(v.unproject(v.getPixelOrigin()),n).round(),f.zoom=n,this._setZoomTransform(f,v.getCenter(),v.getZoom()),d(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var n,o,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)ie(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,c,f){var v=Math.floor(n/2),A=Math.floor(o/2),q=c-1,Q=new U(+v,+A);Q.z=+q;var ot=this._tileCoordsToKey(Q),gt=this._tiles[ot];return gt&&gt.active?(gt.retain=!0,!0):(gt&&gt.loaded&&(gt.retain=!0),q>f?this._retainParent(v,A,q,f):!1)},_retainChildren:function(n,o,c,f){for(var v=2*n;v<2*n+2;v++)for(var A=2*o;A<2*o+2;A++){var q=new U(v,A);q.z=c+1;var Q=this._tileCoordsToKey(q),ot=this._tiles[Q];if(ot&&ot.active){ot.retain=!0;continue}else ot&&ot.loaded&&(ot.retain=!0);c+1<f&&this._retainChildren(v,A,c+1,f)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,c,f){var v=Math.round(o);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var A=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||A)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(n),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var c in this._levels)this._setZoomTransform(this._levels[c],n,o)},_setZoomTransform:function(n,o,c){var f=this._map.getZoomScale(c,n.zoom),v=n.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,c)).round();Yt.any3d?je(n.el,v,f):Me(n.el,v)},_resetGrid:function(){var n=this._map,o=n.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],f).x/c.x),Math.ceil(n.project([0,o.wrapLng[1]],f).x/c.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],f).y/c.x),Math.ceil(n.project([o.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,c=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(c,this._tileZoom),v=o.project(n,this._tileZoom).floor(),A=o.getSize().divideBy(f*2);return new tt(v.subtract(A),v.add(A))},_update:function(n){var o=this._map;if(o){var c=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(n),v=this._pxBoundsToTileRange(f),A=v.getCenter(),q=[],Q=this.options.keepBuffer,ot=new tt(v.getBottomLeft().subtract([Q,-Q]),v.getTopRight().add([Q,-Q]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var gt in this._tiles){var Nt=this._tiles[gt].coords;(Nt.z!==this._tileZoom||!ot.contains(new U(Nt.x,Nt.y)))&&(this._tiles[gt].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(n,c);return}for(var ae=v.min.y;ae<=v.max.y;ae++)for(var xe=v.min.x;xe<=v.max.x;xe++){var _n=new U(xe,ae);if(_n.z=this._tileZoom,!!this._isValidTile(_n)){var ln=this._tiles[this._tileCoordsToKey(_n)];ln?ln.current=!0:q.push(_n)}}if(q.sort(function(Mn,ta){return Mn.distanceTo(A)-ta.distanceTo(A)}),q.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Un=document.createDocumentFragment();for(xe=0;xe<q.length;xe++)this._addTile(q[xe],Un);this._level.el.appendChild(Un)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var c=this._globalTileRange;if(!o.wrapLng&&(n.x<c.min.x||n.x>c.max.x)||!o.wrapLat&&(n.y<c.min.y||n.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(n);return Pt(this.options.bounds).overlaps(f)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,c=this.getTileSize(),f=n.scaleBy(c),v=f.add(c),A=o.unproject(f,n.z),q=o.unproject(v,n.z);return[A,q]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),c=new wt(o[0],o[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),c=new U(+o[0],+o[1]);return c.z=+o[2],c},_removeTile:function(n){var o=this._tiles[n];o&&(ie(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){qt(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=d,n.onmousemove=d,Yt.ielt9&&this.options.opacity<1&&Oe(n,this.options.opacity)},_addTile:function(n,o){var c=this._getTilePos(n),f=this._tileCoordsToKey(n),v=this.createTile(this._wrapCoords(n),a(this._tileReady,this,n));this._initTile(v),this.createTile.length<2&&S(a(this._tileReady,this,n,null,v)),Me(v,c),this._tiles[f]={el:v,coords:n,current:!0},o.appendChild(v),this.fire("tileloadstart",{tile:v,coords:n})},_tileReady:function(n,o,c){o&&this.fire("tileerror",{error:o,tile:c,coords:n});var f=this._tileCoordsToKey(n);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?(Oe(c.el,0),M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),o||(qt(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Yt.ielt9||!this._map._fadeAnimated?S(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new U(this._wrapX?u(n.x,this._wrapX):n.x,this._wrapY?u(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new tt(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function ax(n){return new Ya(n)}var Qr=Ya.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=_(this,o),o.detectRetina&&Yt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var c=document.createElement("img");return ue(c,"load",a(this._tileOnLoad,this,o,c)),ue(c,"error",a(this._tileOnError,this,o,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(n),c},getTileUrl:function(n){var o={r:Yt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=c),o["-y"]=c}return y(this._url,e(o,this.options))},_tileOnLoad:function(n,o){Yt.ielt9?setTimeout(a(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,c){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),n(c,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(n=o-n),n+f},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=d,o.onerror=d,!o.complete)){o.src=P;var c=this._tiles[n].coords;ie(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:c})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",P),Ya.prototype._removeTile.call(this,n)},_tileReady:function(n,o,c){if(!(!this._map||c&&c.getAttribute("src")===P))return Ya.prototype._tileReady.call(this,n,o,c)}});function Mf(n,o){return new Qr(n,o)}var Sf=Qr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var c=e({},this.defaultWmsParams);for(var f in o)f in this.options||(c[f]=o[f]);o=_(this,o);var v=o.detectRetina&&Yt.retina?2:1,A=this.getTileSize();c.width=A.x*v,c.height=A.y*v,this.wmsParams=c},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,Qr.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),c=this._crs,f=mt(c.project(o[0]),c.project(o[1])),v=f.min,A=f.max,q=(this._wmsVersion>=1.3&&this._crs===gf?[v.y,v.x,A.y,A.x]:[v.x,v.y,A.x,A.y]).join(","),Q=Qr.prototype.getTileUrl.call(this,n);return Q+b(this.wmsParams,Q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+q},setParams:function(n,o){return e(this.wmsParams,n),o||this.redraw(),this}});function ox(n,o){return new Sf(n,o)}Qr.WMS=Sf,Mf.wms=ox;var Pi=jn.extend({options:{padding:.1},initialize:function(n){_(this,n),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),qt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var c=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,o),A=f.multiplyBy(-c).add(v).subtract(this._map._getNewPixelOrigin(n,o));Yt.any3d?je(this._container,A,c):Me(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),c=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new tt(c,c.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Tf=Pi.extend({options:{tolerance:0},getEvents:function(){var n=Pi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Pi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");ue(n,"mousemove",this._onMouseMove,this),ue(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ue(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){M(this._redrawRequest),delete this._ctx,ie(this._container),Ne(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pi.prototype._update.call(this);var n=this._bounds,o=this._container,c=n.getSize(),f=Yt.retina?2:1;Me(o,n.min),o.width=f*c.x,o.height=f*c.y,o.style.width=c.x+"px",o.style.height=c.y+"px",Yt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){Pi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[l(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,c=o.next,f=o.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete n._order,delete this._layers[l(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),c=[],f,v;for(v=0;v<o.length;v++){if(f=Number(o[v]),isNaN(f))return;c.push(f)}n.options._dashArray=c}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||S(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new tt,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var c=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)n=f.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var c,f,v,A,q=n._parts,Q=q.length,ot=this._ctx;if(Q){for(ot.beginPath(),c=0;c<Q;c++){for(f=0,v=q[c].length;f<v;f++)A=q[c][f],ot[f?"lineTo":"moveTo"](A.x,A.y);o&&ot.closePath()}this._fillStroke(ot,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,c=this._ctx,f=Math.max(Math.round(n._radius),1),v=(Math.max(Math.round(n._radiusY),1)||f)/f;v!==1&&(c.save(),c.scale(1,v)),c.beginPath(),c.arc(o.x,o.y/v,f,0,Math.PI*2,!1),v!==1&&c.restore(),this._fillStroke(c,n)}},_fillStroke:function(n,o){var c=o.options;c.fill&&(n.globalAlpha=c.fillOpacity,n.fillStyle=c.fillColor||c.color,n.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=c.opacity,n.lineWidth=c.weight,n.strokeStyle=c.color,n.lineCap=c.lineCap,n.lineJoin=c.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(ee(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(n),f&&(qt(this._container,"leaflet-interactive"),this._fireEvent([f],n,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,c){this._map._fireDOMEvent(o,c||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function Af(n){return Yt.canvas?new Tf(n):null}var Ja=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),sx={_initContainer:function(){this._container=Ut("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Pi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=Ja("shape");qt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=Ja("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[l(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;ie(o),n.removeInteractiveTarget(o),delete this._layers[l(n)]},_updateStyle:function(n){var o=n._stroke,c=n._fill,f=n.options,v=n._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(o||(o=n._stroke=Ja("stroke")),v.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=g(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(v.removeChild(o),n._stroke=null),f.fill?(c||(c=n._fill=Ja("fill")),v.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(v.removeChild(c),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),c=Math.round(n._radius),f=Math.round(n._radiusY||c);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){Te(n._container)},_bringToBack:function(n){ye(n._container)}},ms=Yt.vml?Ja:H,Ka=Pi.extend({_initContainer:function(){this._container=ms("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ms("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){ie(this._container),Ne(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Pi.prototype._update.call(this);var n=this._bounds,o=n.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,c.setAttribute("width",o.x),c.setAttribute("height",o.y)),Me(c,n.min),c.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=ms("path");n.options.className&&qt(o,n.options.className),n.options.interactive&&qt(o,"leaflet-interactive"),this._updateStyle(n),this._layers[l(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){ie(n._path),n.removeInteractiveTarget(n._path),delete this._layers[l(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,c=n.options;o&&(c.stroke?(o.setAttribute("stroke",c.color),o.setAttribute("stroke-opacity",c.opacity),o.setAttribute("stroke-width",c.weight),o.setAttribute("stroke-linecap",c.lineCap),o.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?o.setAttribute("stroke-dasharray",c.dashArray):o.removeAttribute("stroke-dasharray"),c.dashOffset?o.setAttribute("stroke-dashoffset",c.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),c.fill?(o.setAttribute("fill",c.fillColor||c.color),o.setAttribute("fill-opacity",c.fillOpacity),o.setAttribute("fill-rule",c.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,oe(n._parts,o))},_updateCircle:function(n){var o=n._point,c=Math.max(Math.round(n._radius),1),f=Math.max(Math.round(n._radiusY),1)||c,v="a"+c+","+f+" 0 1,0 ",A=n._empty()?"M0 0":"M"+(o.x-c)+","+o.y+v+c*2+",0 "+v+-c*2+",0 ";this._setPath(n,A)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){Te(n._path)},_bringToBack:function(n){ye(n._path)}});Yt.vml&&Ka.include(sx);function Ef(n){return Yt.svg||Yt.vml?new Ka(n):null}be.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&Af(n)||Ef(n)}});var Cf=jr.extend({initialize:function(n,o){jr.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=Pt(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function lx(n,o){return new Cf(n,o)}Ka.create=ms,Ka.pointsToPath=oe,Ci.geometryToLayer=ls,Ci.coordsToLatLng=Jc,Ci.coordsToLatLngs=cs,Ci.latLngToCoords=Kc,Ci.latLngsToCoords=hs,Ci.getFeature=$r,Ci.asFeature=us,be.mergeOptions({boxZoom:!0});var Pf=ui.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){ue(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ne(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){ie(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),$e(),Ic(),this._startPoint=this._map.mouseEventToContainerPoint(n),ue(document,{contextmenu:yr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Ut("div","leaflet-zoom-box",this._container),qt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new tt(this._point,this._startPoint),c=o.getSize();Me(this._box,o.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(ie(this._box),ee(this._container,"leaflet-crosshair")),Ti(),Dc(),Ne(document,{contextmenu:yr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0);var o=new wt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});be.addInitHook("addHandler","boxZoom",Pf),be.mergeOptions({doubleClickZoom:!0});var Rf=ui.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,c=o.getZoom(),f=o.options.zoomDelta,v=n.originalEvent.shiftKey?c-f:c+f;o.options.doubleClickZoom==="center"?o.setZoom(v):o.setZoomAround(n.containerPoint,v)}});be.addInitHook("addHandler","doubleClickZoom",Rf),be.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Lf=ui.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new Zi(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}qt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ee(this._map._container,"leaflet-grab"),ee(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=Pt(this._map.options.maxBounds);this._offsetLimit=mt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-o+c)%n+o-c,A=(f+o+c)%n-o-c,q=Math.abs(v+c)<Math.abs(A+c)?v:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=q},_onDragEnd:function(n){var o=this._map,c=o.options,f=!c.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),f)o.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,q=c.easeLinearity,Q=v.multiplyBy(q/A),ot=Q.distanceTo([0,0]),gt=Math.min(c.inertiaMaxSpeed,ot),Nt=Q.multiplyBy(gt/ot),ae=gt/(c.inertiaDeceleration*q),xe=Nt.multiplyBy(-ae/2).round();!xe.x&&!xe.y?o.fire("moveend"):(xe=o._limitOffset(xe,o.options.maxBounds),S(function(){o.panBy(xe,{duration:ae,easeLinearity:q,noMoveStart:!0,animate:!0})}))}}});be.addInitHook("addHandler","dragging",Lf),be.mergeOptions({keyboard:!0,keyboardPanDelta:80});var If=ui.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),ue(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ne(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,c=n.scrollTop||o.scrollTop,f=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},c=this.keyCodes,f,v;for(f=0,v=c.left.length;f<v;f++)o[c.left[f]]=[-1*n,0];for(f=0,v=c.right.length;f<v;f++)o[c.right[f]]=[n,0];for(f=0,v=c.down.length;f<v;f++)o[c.down[f]]=[0,n];for(f=0,v=c.up.length;f<v;f++)o[c.up[f]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},c=this.keyCodes,f,v;for(f=0,v=c.zoomIn.length;f<v;f++)o[c.zoomIn[f]]=n;for(f=0,v=c.zoomOut.length;f<v;f++)o[c.zoomOut[f]]=-n},_addHooks:function(){ue(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ne(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,c=this._map,f;if(o in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[o],n.shiftKey&&(f=G(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(G(f),c.options.maxBounds)),c.options.worldCopyJump){var v=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(v)}else c.panBy(f)}else if(o in this._zoomKeys)c.setZoom(c.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;yr(n)}}});be.addInitHook("addHandler","keyboard",If),be.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Df=ui.extend({addHooks:function(){ue(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ne(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=nf(n),c=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),f),yr(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),c=this._map.options.zoomSnap||0;n._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,A=c?Math.ceil(v/c)*c:v,q=n._limitZoom(o+(this._delta>0?A:-A))-o;this._delta=0,this._startTime=null,q&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+q):n.setZoomAround(this._lastMousePos,o+q))}});be.addInitHook("addHandler","scrollWheelZoom",Df);var cx=600;be.mergeOptions({tapHold:Yt.touchNative&&Yt.safari&&Yt.mobile,tapTolerance:15});var kf=ui.extend({addHooks:function(){ue(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ne(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new U(o.clientX,o.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(ue(document,"touchend",un),ue(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),cx),ue(document,"touchend touchcancel contextmenu",this._cancel,this),ue(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Ne(document,"touchend",un),Ne(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Ne(document,"touchend touchcancel contextmenu",this._cancel,this),Ne(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new U(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var c=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});c._simulated=!0,o.target.dispatchEvent(c)}});be.addInitHook("addHandler","tapHold",kf),be.mergeOptions({touchZoom:Yt.touch,bounceAtZoomLimits:!0});var Of=ui.extend({addHooks:function(){qt(this._map._container,"leaflet-touch-zoom"),ue(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ee(this._map._container,"leaflet-touch-zoom"),Ne(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),ue(document,"touchmove",this._onTouchMove,this),ue(document,"touchend touchcancel",this._onTouchEnd,this),un(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]),v=c.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(v,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&v<1||this._zoom>o.getMaxZoom()&&v>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var A=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&A.x===0&&A.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),M(this._animRequest);var q=a(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=S(q,this,!0),un(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,M(this._animRequest),Ne(document,"touchmove",this._onTouchMove,this),Ne(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});be.addInitHook("addHandler","touchZoom",Of),be.BoxZoom=Pf,be.DoubleClickZoom=Rf,be.Drag=Lf,be.Keyboard=If,be.ScrollWheelZoom=Df,be.TapHold=kf,be.TouchZoom=Of,i.Bounds=tt,i.Browser=Yt,i.CRS=Xt,i.Canvas=Tf,i.Circle=Yc,i.CircleMarker=ss,i.Class=z,i.Control=Kn,i.DivIcon=wf,i.DivOverlay=di,i.DomEvent=Eg,i.DomUtil=Tg,i.Draggable=Zi,i.Evented=W,i.FeatureGroup=Ai,i.GeoJSON=Ci,i.GridLayer=Ya,i.Handler=ui,i.Icon=Kr,i.ImageOverlay=ds,i.LatLng=Dt,i.LatLngBounds=wt,i.Layer=jn,i.LayerGroup=Jr,i.LineUtil=zg,i.Map=be,i.Marker=os,i.Mixin=kg,i.Path=Yi,i.Point=U,i.PolyUtil=Og,i.Polygon=jr,i.Polyline=Ei,i.Popup=fs,i.PosAnimation=rf,i.Projection=Hg,i.Rectangle=Cf,i.Renderer=Pi,i.SVG=Ka,i.SVGOverlay=bf,i.TileLayer=Qr,i.Tooltip=ps,i.Transformation=Mt,i.Util=C,i.VideoOverlay=yf,i.bind=a,i.bounds=mt,i.canvas=Af,i.circle=Jg,i.circleMarker=Yg,i.control=qa,i.divIcon=rx,i.extend=e,i.featureGroup=qg,i.geoJSON=vf,i.geoJson=$g,i.gridLayer=ax,i.icon=Xg,i.imageOverlay=Qg,i.latLng=St,i.latLngBounds=Pt,i.layerGroup=Wg,i.map=Cg,i.marker=Zg,i.point=G,i.polygon=jg,i.polyline=Kg,i.popup=nx,i.rectangle=lx,i.setOptions=_,i.stamp=l,i.svg=Ef,i.svgOverlay=ex,i.tileLayer=Mf,i.tooltip=ix,i.transformation=Et,i.version=t,i.videoOverlay=tx;var hx=window.L;i.noConflict=function(){return window.L=hx,this},window.L=i}))});var Fn={stage:{name:"Pavilion",w:30,h:22,color:"#fa9354"},tent:{name:"Tent",w:10,h:9,color:"#fff0bd"},water:{name:"Refill",w:6,h:6,color:"#22ded4"},park:{name:"Parking",w:14,h:12,color:"#b6c1d4"}},Ax=(i,t)=>({x:i,y:t});async function Hf(i,t,e){let r=i.width,a=i.sites[t].points,s=a.map(w=>w[0]*r),l=a.map(w=>w[1]*r),h=Math.floor(Math.min(...s))-2,u=Math.floor(Math.min(...l))-2,d=Math.ceil(Math.max(...s))-h+3,p=Math.ceil(Math.max(...l))-u+3;if(Math.max(d,p)>2006||r>12800||i.cropped)throw Error(i.cropped?"This dense scene omits some buildings. Try a less developed area.":"Choose a site up to 2 km across with a nearby alternative or remove site B.");let m=new Image;m.src="data:image/png;base64,"+i.cover,await m.decode();let x=document.createElement("canvas");x.width=d,x.height=p;let _=x.getContext("2d",{willReadFrequently:!0});function b(w){_.beginPath(),w.forEach(([O,k],N)=>N?_.lineTo(O*r-h,k*r-u):_.moveTo(O*r-h,k*r-u)),_.closePath()}b(a),_.save(),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(m,-h,-u,r,r),_.restore(),_.fillStyle="#000",_.strokeStyle="#000",_.lineWidth=2,_.lineJoin="round",_.stroke();for(let w of[...i.buildings,...i.exclude])b(w),_.fill(),_.stroke();let T=_.getImageData(0,0,d,p).data,y=new Uint32Array((d+1)*(p+1)),g=d+1;for(let w=0;w<p;w++){let O=0;for(let k=0;k<d;k++){let N=(k+w*d)*4;(T[N]!==239||T[N+1]!==206||T[N+2]!==151||T[N+3]!==255)&&O++,y[(w+1)*g+k+1]=y[w*g+k+1]+O}}function I(w,O,k,N){let V=Math.floor(w-h-k/2),S=Math.floor(O-u-N/2),M=Math.ceil(w-h+k/2),C=Math.ceil(O-u+N/2);return V<0||S<0||M>d||C>p?!1:y[C*g+M]-y[S*g+M]-y[C*g+V]+y[S*g+V]===0}function P(w,O,k=[]){let N=Fn[w.kind],{x:V,y:S}=w;if(!N||!Number.isFinite(V+S)||!I(V,S,N.w+3,N.h+3))return!1;for(let M of[-.5,0,.5])for(let C of[-.5,0,.5])if(e((V+N.w*M)/r,(S+N.h*C)/r)>O)return!1;return!k.some(M=>Math.abs(M.x-V)<(N.w+Fn[M.kind].w)/2+3&&Math.abs(M.y-S)<(N.h+Fn[M.kind].h)/2+3)}return{left:h,top:u,nx:d,ny:p,clear:I,eligible:P,grade:e,w:r}}function Qc(i,t,e=0){let{nx:r,ny:a,left:s,top:l,w:h,eligible:u,grade:d}=i,{tents:p,parking:m,water:x,cut:_}=t,b=e%4,T=s+r*.5,y=l+a*.5,g=[],I=17,P=Math.floor(r/I),w=Math.floor(a/I);for(let z=0;z<w;z++)for(let Z=0;Z<P;Z++){let F=T+(Z-(P-1)/2)*I+[0,4,-4,2][b],W=y+(z-(w-1)/2)*I+[0,-3,4,2][b],U=d(F/h,W/h);U>_||!i.clear(F,W,9,9)||g.push({x:F,y:W,s:U,dist:Math.hypot(F-T,W-y)})}let O=[],k=(z,Z,F)=>{if(!Z)return;let W=g.map(U=>({...U,order:F(U)})).sort((U,j)=>U.order-j.order);for(let U of W){let j={kind:z,x:U.x,y:U.y};if(u(j,_,O)&&(z==="park"&&(j.spaces=Math.min(5,m-O.filter(G=>G.kind==="park").length*5)),O.push(j),--Z===0))break}};k("stage",1,z=>z.dist+z.s*5);let N=O[0]||Ax(T,y),V=[Math.PI/2,0,-Math.PI/2,Math.PI][b],S=z=>(z.x-T)*Math.cos(V)+(z.y-y)*Math.sin(V),M=z=>Math.hypot(z.x-N.x,z.y-N.y),C=Math.min(x,g.length);for(let z=0;z<C;z++){let Z=z*2*Math.PI/C+V,F=Math.min(r,a)*.28,W=O.length;if(k("water",1,U=>Math.hypot(U.x-T-F*Math.cos(Z),U.y-y-F*Math.sin(Z))+U.s),W===O.length)break}return k("tent",p,z=>M(z)+S(z)*.37+z.s*1.35),k("park",Math.ceil(m/5),z=>-S(z)+z.dist*.36+z.s*1.4),O}function Vf(i,t){let e=[];for(let r of t)for(let a of[0,17]){let s=17-a;if(!t.some(u=>u.x===r.x+a&&u.y===r.y+s))continue;let l=r.x+a/2,h=r.y+s/2;i.clear(l,h,a+2,s+2)&&e.push([r.x,r.y,r.x+a,r.y+s])}return e}function Gf(i){let{merc:[t,e,r],width:a,items:s,settings:l,paths:h}=i,u=(p,m)=>[(t+p/a*r)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(e+m/a*r))))*180/Math.PI],d=s.map(({kind:p,x:m,y:x,spaces:_},b)=>{let{w:T,h:y}=Fn[p];return{type:"Feature",properties:{kind:p,spaces:_,unit:b+1,concept:!0},geometry:{type:"Polygon",coordinates:[[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([g,I])=>u(m+g*T/2,x+I*y/2))]}}});return h.forEach(([p,m,x,_])=>d.push({type:"Feature",properties:{kind:"guide_link"},geometry:{type:"LineString",coordinates:[u(p,m),u(x,_)]}})),{type:"FeatureCollection",settings:l,notice:"Illustrative placement study. No access or habitat approval. Links indicate adjacency only.",features:d}}var xs=[{label:"Oasis camp",guests:240,days:2,tents:32,water:4,parking:50,cut:8},{label:"Festival",guests:1200,days:3,tents:100,water:10,parking:250,cut:8},{label:"Market",guests:550,days:1,tents:48,water:6,parking:120,cut:6}],wr={guests:[1,1e5,"Daily visitors"],days:[1,30,"Event days"],tents:[0,400,"Tents"],water:[0,40,"Refill points"],parking:[0,1500,"Parking spaces"],cut:[1,20,"Slope limit (\xB0)"]},Ee=i=>document.getElementById(i),Mr=i=>'<i data-lucide="'+i+'"></i>',Ri=(i,t,e)=>'<button type="button" data-studio="'+i+'">'+Mr(e)+t+"</button>",Ex={tent:"Tents",park:"Spaces",water:"Refills",stage:"Pavilion"};function Wf(i,t,e,r,a,s,l){let h=r[a?"B":"A"],u=!1,d,p,m=-1,x=!0,_=0,b=[],T=!1,y=Ee("eventPanel"),g=Ee("eventWidget"),I=h.layout,P=I&&I.width===t.width&&I.merc.every((F,W)=>Math.abs(t.merc[W]-F)<1e-10),w=I?.settings||xs[r.origin==="C"?1:0];y.innerHTML='<div class="sceneLoading" role="status">Checking ground cover and slope\u2026</div>',g.hidden=!0,e.showPlan(null),Ee("eventGenerate").disabled=!0;function O(){y.innerHTML=`<div id="studioTotals"></div>
 <div class="studioHead row"><h2>Event brief</h2><button type="button" data-studio="prompt" class="text">${Mr("pencil")} Write brief</button></div>
 <form id="eventForm">
 <div id="briefBox" hidden><label for="brief">Describe your event</label>
 <textarea id="brief" rows="3" maxlength="280" placeholder="3 days, 1,200 visitors, 100 tents, 250 parking spaces and 10 refill points"></textarea>
 <small>Use numbers and the labels above. Recognized fields update below.</small>
 ${Ri("parse","Apply numbers","check")}<div id="briefResult" role="status"></div></div>
 <div id="templates">${xs.map((U,j)=>'<button type="button" data-studio="type'+j+'">'+U.label+"</button>").join("")}</div>
 <div id="eventFields">${Object.entries(wr).map(([U,[j,G,tt]])=>"<label>"+tt+'<input name="'+U+'" type="number" step="1" required min="'+j+'" max="'+G+'" value="'+w[U]+'"></label>').join("")}</div>
 </form><div id="fitNotice"></div>
 <details class="eventAssumptions"><summary>How placements work</summary><p>Only bare or sparse cells in the displayed cover grid can host units. Placement avoids drawn exclusions and displayed building detections. Each rectangle gets a 1.5 m margin and nine terrain slope samples. Units have at least 3 m separation. A pavilion is 30 \xD7 22 m, tents 10 \xD7 9 m, refill points 6 \xD7 6 m and parking blocks 14 \xD7 12 m for up to five spaces.</p><p>Light lines show adjacent units, not approved routes. Grade, heights and ground classifications are approximate. The generator does not check legal access, capacity or sensitive habitat boundaries. Review Habitats and visit the site before selecting a location.</p></details>
 <div class="eventLinks">${Ri("export","Export layout","download")}${Ri("remove","Clear","trash-2")}</div>`;let F=Ee("eventForm");F.onsubmit=U=>{U.preventDefault(),V()},F.oninput=U=>{U.target.name&&W()};function W(){T=!0,Ee("eventGenerate").innerHTML=Mr("sparkles")+" Generate layout",Ee("fitNotice").textContent="Settings changed. Generate to update the scene.";for(let[U,j]of[...Ee("templates").children].entries())j.classList.toggle("chosen",Object.keys(wr).every(G=>+F.elements[G].value===xs[U][G]));s()}W()}function k(){if(u)return;let F={stage:0,tent:0,water:0,park:0};for(let tt of p.items)F[tt.kind]+=tt.spaces||1;let W=p.settings,U={tent:W.tents,water:W.water,park:W.parking,stage:1},j=Object.keys(F).filter(tt=>F[tt]<U[tt]);Ee("studioTotals").innerHTML='<div class="row"><div class="eyebrow">Placed / requested</div><span class="ready '+(j.length?"partial":"")+'">'+(j.length?"Partial layout":"All placed")+'</span></div><div class="unitGrid">'+Object.keys(U).map(tt=>'<div><i style="background:'+Fn[tt].color+'"></i>'+Ex[tt]+"<strong>"+F[tt]+" <small>/ "+U[tt]+"</small></strong></div>").join("")+'</div><div class="studioHint">'+(j.length?"Some units did not fit. Try fewer units or a different site. ":"")+(W.guests*W.days).toLocaleString("en-US")+" visitor-days \xB7 "+(F.water?Math.ceil(W.guests/F.water).toLocaleString("en-US")+" visitors per refill point per day":"No refill points placed")+".</div>",Ee("fitNotice").innerHTML=T?"Settings changed. Generate to update the scene.":r.checks[a?"B":"A"]?.counts?.some(tt=>tt>0)?"<strong>Habitat match recorded.</strong> Review site before use.":"Concept only \xB7 Verify habitats, capacity and access.",Ee("eventGenerate").disabled=!1,Ee("eventGenerate").innerHTML=T?Mr("sparkles")+" Generate layout":Mr("shuffle")+" Generate variant",Ee("eventGenerate").title="Replaces the current layout",g.hidden=!1;let G=p.items[m];g.innerHTML=G?"<b>"+Fn[G.kind].name+" \xB7 "+(m+1)+"</b><span>Tap clear ground to move</span>"+Ri("done","Done","check")+Ri("delete","Remove","trash-2"):Ri("detail","Close-up","focus")+Ri("orbit",_?"Pause":"Orbit",_?"pause":"orbit")+Ri("visibility",x?"Hide":"Show",x?"eye-off":"eye")+(b.length?Ri("undo","Undo","undo-2"):""),Ee("eventMessage").textContent=x?G?"Move within a clear area or select Done.":p.items.length?"Select a structure to move or remove it.":"No units fit this footprint.":"Event overlay hidden.",Ee("eventMessage").hidden=!1,y.querySelector("[data-studio=export]").disabled=!p.items.length,e.showPlan(x?p:null,m),s()}function N(F=!0){p.paths=Vf(d,p.items),h.layout=p,F&&l(),k()}function V(){if(!d||!Ee("eventForm").reportValidity())return;let F=Object.fromEntries(Object.keys(wr).map(j=>[j,+Ee("eventForm").elements[j].value])),W=(p?.seed??-1)+1,U=Qc(d,F,W);p&&S(),p={settings:F,seed:W,items:U,width:t.width,merc:t.merc,paths:[]},m=-1,x=!0,T=!1,N(),e.preset("focus")}function S(){b.push(structuredClone(p)),b.length>15&&b.shift()}function M(F,W,U){if(!p||!x)return;if(m<0){U<0&&(U=p.items.findIndex(G=>Math.abs(F-G.x)<=Fn[G.kind].w*.5&&Math.abs(W-G.y)<=Fn[G.kind].h*.5)),U>=0&&(m=U,k());return}let j={...p.items[m],x:F,y:W};if(!d.eligible(j,p.settings.cut,p.items.filter((G,tt)=>tt!==m))){Ee("eventMessage").textContent="Blocked by a boundary, object, surface class or slope. Try another spot.";return}S(),p.items[m]=j,m=-1,N()}function C(F){if(!_||F?.target?.closest?.("[data-studio=orbit]"))return;cancelAnimationFrame(_),_=0;let W=g.querySelector("[data-studio=orbit]");W&&(W.innerHTML=Mr("orbit")+"Orbit",s())}function z(){if(_)return C();let F=performance.now();function W(j){j-F>=32&&(e.rotate(Math.min(j-F,80)*18e-5),F=j),_=requestAnimationFrame(W)}_=requestAnimationFrame(W);let U=g.querySelector("[data-studio=orbit]");U.innerHTML=Mr("pause")+"Pause",s()}i.addEventListener("pointerdown",C,!0),i.addEventListener("wheel",C,!0);function Z(F){let W=F.target.closest("[data-studio]")?.dataset.studio;if(!(!W||u||!d)){if(W.startsWith("type")){let U=xs[Number(W.slice(4))];for(let j of Object.keys(wr))Ee("eventForm").elements[j].value=U[j];Ee("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="prompt"){Ee("briefBox").hidden=!Ee("briefBox").hidden,Ee("briefBox").hidden||Ee("brief").focus();return}if(W==="parse"){let U=[];for(let[j,G]of Object.entries(th(Ee("brief").value)))Ee("eventForm").elements[j].value=G,U.push(wr[j][2]);Ee("briefResult").textContent=U.length?"Updated "+U.join(", ")+". Review before generating.":"Use digits followed by visitors, days, tents, parking spaces or refill points.",U.length&&Ee("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="generate")return V();if(p){if(W==="orbit")return z();if(C(),W==="detail"){x=!0,k(),e.inspectVenue();return}if(W==="visibility"){x=!x,m=-1,k();return}if(W==="done"){m=-1,k();return}if(W==="delete"&&m>=0){S(),p.items.splice(m,1),m=-1,N();return}if(W==="remove"){S(),p.items=[],m=-1,N();return}if(W==="undo"&&b.length){p=b.pop(),m=-1,x=!0;for(let U of Object.keys(wr))Ee("eventForm").elements[U].value=p.settings[U];T=!1,N();return}W==="export"&&i.dispatchEvent(new CustomEvent("exportlayout",{bubbles:!0}))}}}return i.addEventListener("click",Z),Hf(t,a,e.grade).then(F=>{if(!u){if(d=F,O(),T=!1,P)p=I,k();else{let W=Object.fromEntries(Object.keys(wr).map(U=>[U,w[U]]));p={settings:W,items:Qc(d,W),width:t.width,merc:t.merc,seed:0},N(!1)}e.preset("focus")}}).catch(F=>{u||(y.textContent=F.message,y.classList.add("sceneLoading"))}),{edit:M,dispose(){u=!0,cancelAnimationFrame(_),i.removeEventListener("pointerdown",C,!0),i.removeEventListener("wheel",C,!0),i.removeEventListener("click",Z),g.hidden=!0,Ee("eventMessage").hidden=!0}}}function th(i){let t=i.toLowerCase().replace(/(\d),(?=\d{3}\b)/g,"$1"),e={guests:/([\d]+)[ -]*(?:daily )?(?:visitors?|people|guests?|attendees?)/,days:/(\d+)[ -]*days?/,tents:/(\d+)[ -]*tents?/,parking:/(\d+)[ -]*(?:parking|cars?|vehicles?)/,water:/(\d+)[ -]*(?:water |drinking )?(?:refill|water stations?)/},r={};for(let[a,s]of Object.entries(e)){let l=t.match(s);l&&(r[a]=Number(l[1]))}return r}var Li=i=>document.getElementById(i),qf={planner:"Map planner",twin:"Terrain",event:"Event studio",time:"Satellite history",challenge:"Liwa Challenge"},Xf={planner:["What does Darb Earth do?","Explain the selected site","How do I find a lower-impact site?"],time:["What changed between these dates?","How do I read the vegetation layer?","What does Darb Earth do?"],challenge:["What should I look for here?","Why can bare dunes be sensitive?","What does Darb Earth do?"],event:["Does everything fit?","Plan 2 days for 300 visitors, 40 tents and 6 refill points","What does Darb Earth do?"],twin:["Explain this terrain","How do I plan an event here?","What does Darb Earth do?"]},Zf={planner:"Open map",twin:"Inspect terrain",event:"Open event studio",time:"Explore satellite history",challenge:"Take the Liwa Challenge",checks:"Review habitats",water:"Estimate refills",sources:"See sources",find:"Find an alternative",brief:"Review in studio"},Yf={guests:"Daily visitors",tents:"Tents",days:"Days",water:"Refill points",cut:"Slope limit (\xB0)",parking:"Parking spaces"};function Jf({view:i,progress:t,state:e,selected:r,tab:a}){if(i==="challenge")return{view:i,...t};if(i==="time")return{view:i,...JSON.parse(Li("timeStage")?.dataset.archive||"{}")};let s={view:i,selected:r,radius:e.radius};i==="planner"&&a==="water"&&(s.refills=e.inputs);for(let l of["A","B"]){let h=e[l];if(!h)continue;let[,u,d,p,m]=h.cover,x={area_ha:h.area/1e4,vegetation_ha:u/1e4,water_wetland_ha:d/1e4,built_ha:p/1e4,cropland_ha:m/1e4,slope_deg:h.terrain?.slope,distance_m:h.distance,archived:e.checks[l]?.archived===!0,counts:e.checks[l]?.counts,sources:e.checks[l]?.sources};if(l==="A"&&e.example&&(x.example=e.origin||"A"),h.layout){x.requested=h.layout.settings,x.placed={tent:0,water:0,park:0,stage:0};for(let _ of h.layout.items)x.placed[_.kind]+=_.spaces||1}s[l]=x}return s}function Kf({snapshot:i,navigate:t,ink:e}){let r=document.createElement("dialog");r.id="darbChat",r.setAttribute("aria-labelledby","chatName"),r.innerHTML=`
 <div class="chatHead"><img src="/mark.svg" alt="" width="32"><div><b id="chatName">Ask Darb</b><small id="chatScope"></small></div>
 <button id="resetChat" aria-label="New chat" title="New chat"><i data-lucide="file-plus-2"></i></button><button id="closeChat" aria-label="Close chat"><i data-lucide="x"></i></button></div>
 <div id="thread" role="log" aria-label="Conversation" aria-live="polite"></div>
 <div class="chatFoot"><form id="composer"><textarea rows="1" maxlength="650" id="question" dir="auto" aria-label="Message Darb" placeholder="Ask about Al Dhafra\u2026"></textarea>
 <button id="sendQuestion" class="green" aria-label="Send question" disabled><i data-lucide="arrow-right"></i></button></form>
 <div class="privacy">Gemini AI can make mistakes. Your chat and a summary of this view go to Google. Leave out personal details.</div></div>`,document.body.append(r);let a=Li("thread"),s=Li("question"),l=Li("sendQuestion"),h=[],u,d="",p=(I,P,w,O)=>{let k=document.createElement(P);return k.className=w,k.textContent=O,I.append(k),k};function m(I,P){let w=p(a,"div",I,P);return w.dir="auto",w}function x(){a.replaceChildren();let I=p(a,"div","chatIntro","");I.innerHTML='<div class="orb"><i data-lucide="sparkles"></i></div><h2>Explore Al Dhafra</h2><p>I\u2019m Darb, your AI guide. I can explain this project, compare sites or prepare a brief for your event.</p>';let P=i(),w=P.view==="planner"?{water:["Explain my refill estimate","How can I reduce bottle waste?"],checks:["What do these habitat results mean?","Which habitats does Darb check?"],compare:["Compare these two sites","Which checks are still missing?"]}[P.tab]:null;for(let O of w||Xf[P.view]||Xf.planner){let k=p(I,"button","suggestion",O);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-up-right"></i>'),k.onclick=()=>g(O)}e()}function _(){s.style.height="auto",s.style.height=Math.min(126,s.scrollHeight)+"px",l.disabled=!u&&!s.value.trim()}function b(I){l.disabled=!I&&!s.value.trim(),l.setAttribute("aria-label",I?"Stop answering":"Send question"),l.innerHTML='<i data-lucide="'+(I?"x":"arrow-right")+'"></i>',e()}function T(){u&&(u.controller.abort(),u.dots.remove(),m("chatInfo","Stopped."),u=null,b(!1))}function y({action:I,brief:P},w,O){if(!Object.hasOwn(Zf,I)||I===w.view)return;if(I==="brief"){let N=th(O);P={...P,...N};for(let S of Object.keys(P))(!Object.hasOwn(Yf,S)||P[S]===0&&N[S]!==0&&!/\b(no|zero|0)\b/i.test(O))&&delete P[S];if(!Object.keys(P).length)return;let V=p(a,"div","chatBrief","");for(let[S,M]of Object.entries(P))p(V,"span","",Yf[S]+" \xB7 "+M)}if(I==="find"&&(w.B||!w.A))return;let k=p(a,"button","nextStep",Zf[I]);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-right"></i>'),k.onclick=()=>{if(["brief","find"].includes(I)&&JSON.stringify(w)!==JSON.stringify(Jf(i()))){m("chatInfo","The site or view changed. Ask again to use the current selection."),a.scrollTop=a.scrollHeight;return}r.close(),t(I,P)}}async function g(I){if(u||!I.trim())return;let P=Jf(i());a.querySelector(".chatIntro")?.remove(),d!==P.view&&(d=P.view,m("chatInfo","Al Dhafra \xB7 "+qf[d])),m("mine",I);let w=new AbortController,O=m("reply thinking","Darb is thinking\u2026");u={controller:w,dots:O},s.value="",_(),b(!0),a.scrollTop=a.scrollHeight;try{let k=await fetch("/api/guide",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:P,messages:[...h.slice(-10),I]}),signal:AbortSignal.any([w.signal,AbortSignal.timeout(27e3)])}),N=await k.json();if(w.signal.aborted)return;if(!k.ok||!N.answer)throw new Error(N.error||"");O.remove(),h.push(I,N.answer),m("reply",N.answer),y(N,P,I)}catch(k){if(w.signal.aborted)return;O.remove(),m("chatError",k.message&&k.name==="Error"?k.message:"Connection interrupted. Please retry.");let N=p(a,"button","nextStep","Try again");N.onclick=()=>{u||(N.remove(),g(I))}}finally{w.signal.aborted||(u=null,b(!1),a.scrollTop=a.scrollHeight)}}Li("ask").onclick=()=>{Li("chatScope").textContent="Al Dhafra \xB7 "+(qf[i().view]||"Map"),(!a.children.length||a.querySelector(".chatIntro"))&&x(),r.showModal(),a.scrollTop=a.scrollHeight,innerWidth>700&&s.focus(),_()},Li("closeChat").onclick=()=>r.close(),r.onclick=I=>{I.target===r&&I.clientX<r.getBoundingClientRect().left&&r.close()},Li("resetChat").onclick=()=>{T(),h=[],d="",s.value="",x(),_(),s.focus()},s.oninput=_,s.onkeydown=I=>{I.key==="Enter"&&!I.shiftKey&&!I.isComposing&&(I.preventDefault(),u||g(s.value.trim()))},Li("composer").onsubmit=I=>{I.preventDefault(),u?T():g(s.value.trim())},e()}var lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wp=0,Oh=1,Mp=2;var Nh=1,Sp=2,mi=3,Fi=0,bn=1,dn=2,Hi=0,Rr=1,Uh=2,Fh=3,Bh=4,Tp=5,ir=100,Ap=101,Ep=102,Cp=103,Pp=104,Rp=200,Lp=201,Ip=202,Dp=203,Bs=204,zs=205,kp=206,Op=207,Np=208,Up=209,Fp=210,Bp=211,zp=212,Hp=213,Vp=214,sl=0,ll=1,cl=2,Lr=3,hl=4,ul=5,dl=6,fl=7,pl=0,Gp=1,Wp=2,Vi=0,qp=1,Xp=2,Zp=3,Yp=4,Jp=5,Kp=6,jp=7;var zh=300,Fr=301,Br=302,ml=303,gl=304,Po=306,Hs=1e3,nr=1001,Vs=1002,Hn=1003,$p=1004;var Ro=1005;var ni=1006,xl=1007;var hr=1008;var ri=1009,Hh=1010,Vh=1011,Aa=1012,_l=1013,ur=1014,gi=1015,Ea=1016,vl=1017,yl=1018,Ca=1020,Gh=35902,Wh=35899,qh=1021,Xh=1022,Wn=1023,ma=1026,Pa=1027,Zh=1028,bl=1029,Yh=1030,wl=1031;var Ml=1033,Lo=33776,Io=33777,Do=33778,ko=33779,Sl=35840,Tl=35841,Al=35842,El=35843,Cl=36196,Pl=37492,Rl=37496,Ll=37808,Il=37809,Dl=37810,kl=37811,Ol=37812,Nl=37813,Ul=37814,Fl=37815,Bl=37816,zl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,ql=36492,Xl=36494,Zl=36495,Yl=36283,Jl=36284,Kl=36285,jl=36286;var ro=2300,Gs=2301,Fs=2302,Mh=2400,Sh=2401,Th=2402;var Qp=3200,tm=3201;var $l=0,em=1,Gi="",yn="srgb",Ir="srgb-linear",ao="linear",Ce="srgb";var Cr=7680;var Ah=519,nm=512,im=513,rm=514,Jh=515,am=516,om=517,sm=518,lm=519,Eh=35044;var Kh="300 es",ei=2e3,oo=2001;var fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let a=r[t];if(a!==void 0){let s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let a=r.slice(0);for(let s=0,l=a.length;s<l;s++)a[s].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,no=Math.PI/180,ga=180/Math.PI;function Ra(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function jh(i,t){return(i%t+t)%t}function Cx(i,t,e,r,a){return r+(i-t)*(a-r)/(e-t)}function Px(i,t,e){return i!==t?(e-i)/(t-i):0}function io(i,t,e){return(1-e)*i+e*t}function Rx(i,t,e,r){return io(i,t,1-Math.exp(-e*r))}function Lx(i,t=1){return t-Math.abs(jh(i,t*2)-t)}function Ix(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ox(i,t){return i+Math.random()*(t-i)}function Nx(i){return i*(.5-Math.random())}function Ux(i){i!==void 0&&(jf=i);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fx(i){return i*no}function Bx(i){return i*ga}function zx(i){return(i&i-1)===0&&i!==0}function Hx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gx(i,t,e,r,a){let s=Math.cos,l=Math.sin,h=s(e/2),u=l(e/2),d=s((t+r)/2),p=l((t+r)/2),m=s((t-r)/2),x=l((t-r)/2),_=s((r-t)/2),b=l((r-t)/2);switch(a){case"XYX":i.set(h*p,u*m,u*x,h*d);break;case"YZY":i.set(u*x,h*p,u*m,h*d);break;case"ZXZ":i.set(u*m,u*x,h*p,h*d);break;case"XZX":i.set(h*p,u*b,u*_,h*d);break;case"YXY":i.set(u*_,h*p,u*b,h*d);break;case"ZYZ":i.set(u*b,u*_,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function fa(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $h={DEG2RAD:no,RAD2DEG:ga,generateUUID:Ra,clamp:_e,euclideanModulo:jh,mapLinear:Cx,inverseLerp:Px,lerp:io,damp:Rx,pingpong:Lx,smoothstep:Ix,smootherstep:Dx,randInt:kx,randFloat:Ox,randFloatSpread:Nx,seededRandom:Ux,degToRad:Fx,radToDeg:Bx,isPowerOfTwo:zx,ceilPowerOfTwo:Hx,floorPowerOfTwo:Vx,setQuaternionFromProperEuler:Gx,normalize:vn,denormalize:fa},se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6],this.y=a[1]*e+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),a=Math.sin(e),s=this.x-t.x,l=this.y-t.y;return this.x=s*r-l*a+t.x,this.y=s*a+l*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,r=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=a}static slerpFlat(t,e,r,a,s,l,h){let u=r[a+0],d=r[a+1],p=r[a+2],m=r[a+3],x=s[l+0],_=s[l+1],b=s[l+2],T=s[l+3];if(h===0){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h===1){t[e+0]=x,t[e+1]=_,t[e+2]=b,t[e+3]=T;return}if(m!==T||u!==x||d!==_||p!==b){let y=1-h,g=u*x+d*_+p*b+m*T,I=g>=0?1:-1,P=1-g*g;if(P>Number.EPSILON){let O=Math.sqrt(P),k=Math.atan2(O,g*I);y=Math.sin(y*k)/O,h=Math.sin(h*k)/O}let w=h*I;if(u=u*y+x*w,d=d*y+_*w,p=p*y+b*w,m=m*y+T*w,y===1-h){let O=1/Math.sqrt(u*u+d*d+p*p+m*m);u*=O,d*=O,p*=O,m*=O}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,a,s,l){let h=r[a],u=r[a+1],d=r[a+2],p=r[a+3],m=s[l],x=s[l+1],_=s[l+2],b=s[l+3];return t[e]=h*b+p*m+u*_-d*x,t[e+1]=u*b+p*x+d*m-h*_,t[e+2]=d*b+p*_+h*x-u*m,t[e+3]=p*b-h*m-u*x-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,a){return this._x=t,this._y=e,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,a=t._y,s=t._z,l=t._order,h=Math.cos,u=Math.sin,d=h(r/2),p=h(a/2),m=h(s/2),x=u(r/2),_=u(a/2),b=u(s/2);switch(l){case"XYZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"YXZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"ZXY":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"ZYX":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"YZX":this._x=x*p*m+d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m-x*_*b;break;case"XZY":this._x=x*p*m-d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m+x*_*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,a=Math.sin(r);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],a=e[4],s=e[8],l=e[1],h=e[5],u=e[9],d=e[2],p=e[6],m=e[10],x=r+h+m;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(p-u)*_,this._y=(s-d)*_,this._z=(l-a)*_}else if(r>h&&r>m){let _=2*Math.sqrt(1+r-h-m);this._w=(p-u)/_,this._x=.25*_,this._y=(a+l)/_,this._z=(s+d)/_}else if(h>m){let _=2*Math.sqrt(1+h-r-m);this._w=(s-d)/_,this._x=(a+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+m-r-h);this._w=(l-a)/_,this._x=(s+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let a=Math.min(1,e/r);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,a=t._y,s=t._z,l=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=r*p+l*h+a*d-s*u,this._y=a*p+l*u+s*h-r*d,this._z=s*p+l*d+r*u-a*h,this._w=l*p-r*h-a*u-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,a=this._y,s=this._z,l=this._w,h=l*t._w+r*t._x+a*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=l,this._x=r,this._y=a,this._z=s,this;let u=1-h*h;if(u<=Number.EPSILON){let _=1-e;return this._w=_*l+e*this._w,this._x=_*r+e*this._x,this._y=_*a+e*this._y,this._z=_*s+e*this._z,this.normalize(),this}let d=Math.sqrt(u),p=Math.atan2(d,h),m=Math.sin((1-e)*p)/d,x=Math.sin(e*p)/d;return this._w=l*m+this._w*x,this._x=r*m+this._x*x,this._y=a*m+this._y*x,this._z=s*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class i{constructor(t=0,e=0,r=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6]*a,this.y=s[1]*e+s[4]*r+s[7]*a,this.z=s[2]*e+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,a=this.z,s=t.elements,l=1/(s[3]*e+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*r+s[8]*a+s[12])*l,this.y=(s[1]*e+s[5]*r+s[9]*a+s[13])*l,this.z=(s[2]*e+s[6]*r+s[10]*a+s[14])*l,this}applyQuaternion(t){let e=this.x,r=this.y,a=this.z,s=t.x,l=t.y,h=t.z,u=t.w,d=2*(l*a-h*r),p=2*(h*e-s*a),m=2*(s*r-l*e);return this.x=e+u*d+l*m-h*p,this.y=r+u*p+h*d-s*m,this.z=a+u*m+s*p-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*a,this.y=s[1]*e+s[5]*r+s[9]*a,this.z=s[2]*e+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,a=t.y,s=t.z,l=e.x,h=e.y,u=e.z;return this.x=a*u-s*h,this.y=s*l-r*u,this.z=r*h-a*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return e*e+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let a=Math.sin(e)*t;return this.x=a*Math.sin(r),this.y=Math.cos(e)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new it,$f=new Vn,de=class i{constructor(t,e,r,a,s,l,h,u,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,a,s,l,h,u,d)}set(t,e,r,a,s,l,h,u,d){let p=this.elements;return p[0]=t,p[1]=a,p[2]=h,p[3]=e,p[4]=s,p[5]=u,p[6]=r,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,a=e.elements,s=this.elements,l=r[0],h=r[3],u=r[6],d=r[1],p=r[4],m=r[7],x=r[2],_=r[5],b=r[8],T=a[0],y=a[3],g=a[6],I=a[1],P=a[4],w=a[7],O=a[2],k=a[5],N=a[8];return s[0]=l*T+h*I+u*O,s[3]=l*y+h*P+u*k,s[6]=l*g+h*w+u*N,s[1]=d*T+p*I+m*O,s[4]=d*y+p*P+m*k,s[7]=d*g+p*w+m*N,s[2]=x*T+_*I+b*O,s[5]=x*y+_*P+b*k,s[8]=x*g+_*w+b*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*l*p-e*h*d-r*s*p+r*h*u+a*s*d-a*l*u}invert(){let t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=p*l-h*d,x=h*u-p*s,_=d*s-l*u,b=e*m+r*x+a*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=m*T,t[1]=(a*d-p*r)*T,t[2]=(h*r-a*l)*T,t[3]=x*T,t[4]=(p*e-a*u)*T,t[5]=(a*s-h*e)*T,t[6]=_*T,t[7]=(r*u-d*e)*T,t[8]=(l*e-r*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,a,s,l,h){let u=Math.cos(s),d=Math.sin(s);return this.set(r*u,r*d,-r*(u*l+d*h)+l+t,-a*d,a*u,-a*(-d*l+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(nh.makeScale(t,e)),this}rotate(t){return this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let a=0;a<9;a++)if(e[a]!==r[a])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nh=new de;function Qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=so("canvas");return i.style.display="block",i}var Qf={};function xa(i){i in Qf||(Qf[i]=!0,console.warn(i))}function hm(i,t,e){return new Promise(function(r,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:r()}}setTimeout(s,e)})}var tp=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wx(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(a,s,l){return this.enabled===!1||s===l||!s||!l||(this.spaces[s].transfer===Ce&&(a.r=Ui(a.r),a.g=Ui(a.g),a.b=Ui(a.b)),this.spaces[s].primaries!==this.spaces[l].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Ce&&(a.r=pa(a.r),a.g=pa(a.g),a.b=pa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Gi?ao:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,l){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return xa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return xa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:r,transfer:ao,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:r,transfer:Ce,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var Se=Wx();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ea,Ws=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{ea===void 0&&(ea=so("canvas")),ea.width=t.width,ea.height=t.height;let a=ea.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),r=ea}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let a=r.getImageData(0,0,t.width,t.height),s=a.data;for(let l=0;l<s.length;l++)s[l]=Ui(s[l]/255)*255;return r.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(Ui(e[r]/255)*255):e[r]=Ui(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qx=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let l=0,h=a.length;l<h;l++)a[l].isDataTexture?s.push(ih(a[l].image)):s.push(ih(a[l]))}else s=ih(a);r.url=s}return e||(t.images[this.uuid]=r),r}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ws.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xx=0,rh=new it,Tn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,r=nr,a=nr,s=ni,l=hr,h=Wn,u=ri,d=i.DEFAULT_ANISOTROPY,p=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ra(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=zh;Tn.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,r=0,a=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,a){return this.x=t,this.y=e,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,a=this.z,s=this.w,l=t.elements;return this.x=l[0]*e+l[4]*r+l[8]*a+l[12]*s,this.y=l[1]*e+l[5]*r+l[9]*a+l[13]*s,this.z=l[2]*e+l[6]*r+l[10]*a+l[14]*s,this.w=l[3]*e+l[7]*r+l[11]*a+l[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,a,s,u=t.elements,d=u[0],p=u[4],m=u[8],x=u[1],_=u[5],b=u[9],T=u[2],y=u[6],g=u[10];if(Math.abs(p-x)<.01&&Math.abs(m-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+x)<.1&&Math.abs(m+T)<.1&&Math.abs(b+y)<.1&&Math.abs(d+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(d+1)/2,w=(_+1)/2,O=(g+1)/2,k=(p+x)/4,N=(m+T)/4,V=(b+y)/4;return P>w&&P>O?P<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(P),a=k/r,s=N/r):w>O?w<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(w),r=k/a,s=V/a):O<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(O),r=N/s,a=V/s),this.set(r,a,s,e),this}let I=Math.sqrt((y-b)*(y-b)+(m-T)*(m-T)+(x-p)*(x-p));return Math.abs(I)<.001&&(I=1),this.x=(y-b)/I,this.y=(m-T)/I,this.z=(x-p)/I,this.w=Math.acos((d+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qs=class extends fi{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let a={width:t,height:e,depth:r.depth},s=new Tn(a);this.textures=[];let l=r.count;for(let h=0;h<l;h++)this.textures[h]=s.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=r,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let a=Object.assign({},t.textures[e].image);this.textures[e].source=new _a(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends qs{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},lo=class extends Tn{constructor(t=null,e=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:a},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xs=class extends Tn{constructor(t=null,e=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:a},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let s=r.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=s.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,$n):$n.fromBufferAttribute(s,l),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),_s.copy(r.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}let a=t.children;for(let s=0,l=a.length;s<l;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ja),vs.subVectors(this.max,ja),na.subVectors(t.a,ja),ia.subVectors(t.b,ja),ra.subVectors(t.c,ja),Ji.subVectors(ia,na),Ki.subVectors(ra,ia),Sr.subVectors(na,ra);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-Sr.z,Sr.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,Sr.z,0,-Sr.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-Sr.y,Sr.x,0];return!ah(e,na,ia,ra,vs)||(e=[1,0,0,0,1,0,0,0,1],!ah(e,na,ia,ra,vs))?!1:(ys.crossVectors(Ji,Ki),e=[ys.x,ys.y,ys.z],ah(e,na,ia,ra,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new it,new it,new it,new it,new it,new it,new it,new it],$n=new it,_s=new rr,na=new it,ia=new it,ra=new it,Ji=new it,Ki=new it,Sr=new it,ja=new it,vs=new it,ys=new it,Tr=new it;function ah(i,t,e,r,a){for(let s=0,l=i.length-3;s<=l;s+=3){Tr.fromArray(i,s);let h=a.x*Math.abs(Tr.x)+a.y*Math.abs(Tr.y)+a.z*Math.abs(Tr.z),u=t.dot(Tr),d=e.dot(Tr),p=r.dot(Tr);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var Zx=new rr,$a=new it,oh=new it,va=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Zx.setFromPoints(t).getCenter(r);let a=0;for(let s=0,l=t.length;s<l;s++)a=Math.max(a,r.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),a=(r-this.radius)*.5;this.center.addScaledVector($a,a/r),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(oh)),this.expandByPoint($a.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Di=new it,sh=new it,bs=new it,ji=new it,lh=new it,ws=new it,ch=new it,Dr=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,r,a){sh.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(sh);let s=t.distanceTo(e)*.5,l=-this.direction.dot(bs),h=ji.dot(this.direction),u=-ji.dot(bs),d=ji.lengthSq(),p=Math.abs(1-l*l),m,x,_,b;if(p>0)if(m=l*u-h,x=l*h-u,b=s*p,m>=0)if(x>=-b)if(x<=b){let T=1/p;m*=T,x*=T,_=m*(m+l*x+2*h)+x*(l*m+x+2*u)+d}else x=s,m=Math.max(0,-(l*x+h)),_=-m*m+x*(x+2*u)+d;else x=-s,m=Math.max(0,-(l*x+h)),_=-m*m+x*(x+2*u)+d;else x<=-b?(m=Math.max(0,-(-l*s+h)),x=m>0?-s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+d):x<=b?(m=0,x=Math.min(Math.max(-s,-u),s),_=x*(x+2*u)+d):(m=Math.max(0,-(l*s+h)),x=m>0?s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+d);else x=l>0?-s:s,m=Math.max(0,-(l*x+h)),_=-m*m+x*(x+2*u)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(sh).addScaledVector(bs,x),_}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let r=Di.dot(this.direction),a=Di.dot(Di)-r*r,s=t.radius*t.radius;if(a>s)return null;let l=Math.sqrt(s-a),h=r-l,u=r+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,a,s,l,h,u,d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,x=this.origin;return d>=0?(r=(t.min.x-x.x)*d,a=(t.max.x-x.x)*d):(r=(t.max.x-x.x)*d,a=(t.min.x-x.x)*d),p>=0?(s=(t.min.y-x.y)*p,l=(t.max.y-x.y)*p):(s=(t.max.y-x.y)*p,l=(t.min.y-x.y)*p),r>l||s>a||((s>r||isNaN(r))&&(r=s),(l<a||isNaN(a))&&(a=l),m>=0?(h=(t.min.z-x.z)*m,u=(t.max.z-x.z)*m):(h=(t.max.z-x.z)*m,u=(t.min.z-x.z)*m),r>u||h>a)||((h>r||r!==r)&&(r=h),(u<a||a!==a)&&(a=u),a<0)?null:this.at(r>=0?r:a,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,r,a,s){lh.subVectors(e,t),ws.subVectors(r,t),ch.crossVectors(lh,ws);let l=this.direction.dot(ch),h;if(l>0){if(a)return null;h=1}else if(l<0)h=-1,l=-l;else return null;ji.subVectors(this.origin,t);let u=h*this.direction.dot(ws.crossVectors(ji,ws));if(u<0)return null;let d=h*this.direction.dot(lh.cross(ji));if(d<0||u+d>l)return null;let p=-h*ji.dot(ch);return p<0?null:this.at(p/l,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(t,e,r,a,s,l,h,u,d,p,m,x,_,b,T,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,a,s,l,h,u,d,p,m,x,_,b,T,y)}set(t,e,r,a,s,l,h,u,d,p,m,x,_,b,T,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=r,g[12]=a,g[1]=s,g[5]=l,g[9]=h,g[13]=u,g[2]=d,g[6]=p,g[10]=m,g[14]=x,g[3]=_,g[7]=b,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,a=1/aa.setFromMatrixColumn(t,0).length(),s=1/aa.setFromMatrixColumn(t,1).length(),l=1/aa.setFromMatrixColumn(t,2).length();return e[0]=r[0]*a,e[1]=r[1]*a,e[2]=r[2]*a,e[3]=0,e[4]=r[4]*s,e[5]=r[5]*s,e[6]=r[6]*s,e[7]=0,e[8]=r[8]*l,e[9]=r[9]*l,e[10]=r[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,a=t.y,s=t.z,l=Math.cos(r),h=Math.sin(r),u=Math.cos(a),d=Math.sin(a),p=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let x=l*p,_=l*m,b=h*p,T=h*m;e[0]=u*p,e[4]=-u*m,e[8]=d,e[1]=_+b*d,e[5]=x-T*d,e[9]=-h*u,e[2]=T-x*d,e[6]=b+_*d,e[10]=l*u}else if(t.order==="YXZ"){let x=u*p,_=u*m,b=d*p,T=d*m;e[0]=x+T*h,e[4]=b*h-_,e[8]=l*d,e[1]=l*m,e[5]=l*p,e[9]=-h,e[2]=_*h-b,e[6]=T+x*h,e[10]=l*u}else if(t.order==="ZXY"){let x=u*p,_=u*m,b=d*p,T=d*m;e[0]=x-T*h,e[4]=-l*m,e[8]=b+_*h,e[1]=_+b*h,e[5]=l*p,e[9]=T-x*h,e[2]=-l*d,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let x=l*p,_=l*m,b=h*p,T=h*m;e[0]=u*p,e[4]=b*d-_,e[8]=x*d+T,e[1]=u*m,e[5]=T*d+x,e[9]=_*d-b,e[2]=-d,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let x=l*u,_=l*d,b=h*u,T=h*d;e[0]=u*p,e[4]=T-x*m,e[8]=b*m+_,e[1]=m,e[5]=l*p,e[9]=-h*p,e[2]=-d*p,e[6]=_*m+b,e[10]=x-T*m}else if(t.order==="XZY"){let x=l*u,_=l*d,b=h*u,T=h*d;e[0]=u*p,e[4]=-m,e[8]=d*p,e[1]=x*m+T,e[5]=l*p,e[9]=_*m-b,e[2]=b*m-_,e[6]=h*p,e[10]=T*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yx,t,Jx)}lookAt(t,e,r){let a=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),$i.crossVectors(r,Ln),$i.lengthSq()===0&&(Math.abs(r.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),$i.crossVectors(r,Ln)),$i.normalize(),Ms.crossVectors(Ln,$i),a[0]=$i.x,a[4]=Ms.x,a[8]=Ln.x,a[1]=$i.y,a[5]=Ms.y,a[9]=Ln.y,a[2]=$i.z,a[6]=Ms.z,a[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,a=e.elements,s=this.elements,l=r[0],h=r[4],u=r[8],d=r[12],p=r[1],m=r[5],x=r[9],_=r[13],b=r[2],T=r[6],y=r[10],g=r[14],I=r[3],P=r[7],w=r[11],O=r[15],k=a[0],N=a[4],V=a[8],S=a[12],M=a[1],C=a[5],z=a[9],Z=a[13],F=a[2],W=a[6],U=a[10],j=a[14],G=a[3],tt=a[7],mt=a[11],wt=a[15];return s[0]=l*k+h*M+u*F+d*G,s[4]=l*N+h*C+u*W+d*tt,s[8]=l*V+h*z+u*U+d*mt,s[12]=l*S+h*Z+u*j+d*wt,s[1]=p*k+m*M+x*F+_*G,s[5]=p*N+m*C+x*W+_*tt,s[9]=p*V+m*z+x*U+_*mt,s[13]=p*S+m*Z+x*j+_*wt,s[2]=b*k+T*M+y*F+g*G,s[6]=b*N+T*C+y*W+g*tt,s[10]=b*V+T*z+y*U+g*mt,s[14]=b*S+T*Z+y*j+g*wt,s[3]=I*k+P*M+w*F+O*G,s[7]=I*N+P*C+w*W+O*tt,s[11]=I*V+P*z+w*U+O*mt,s[15]=I*S+P*Z+w*j+O*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],a=t[8],s=t[12],l=t[1],h=t[5],u=t[9],d=t[13],p=t[2],m=t[6],x=t[10],_=t[14],b=t[3],T=t[7],y=t[11],g=t[15];return b*(+s*u*m-a*d*m-s*h*x+r*d*x+a*h*_-r*u*_)+T*(+e*u*_-e*d*x+s*l*x-a*l*_+a*d*p-s*u*p)+y*(+e*d*m-e*h*_-s*l*m+r*l*_+s*h*p-r*d*p)+g*(-a*h*p-e*u*m+e*h*x+a*l*m-r*l*x+r*u*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],a=t[2],s=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],x=t[10],_=t[11],b=t[12],T=t[13],y=t[14],g=t[15],I=m*y*d-T*x*d+T*u*_-h*y*_-m*u*g+h*x*g,P=b*x*d-p*y*d-b*u*_+l*y*_+p*u*g-l*x*g,w=p*T*d-b*m*d+b*h*_-l*T*_-p*h*g+l*m*g,O=b*m*u-p*T*u-b*h*x+l*T*x+p*h*y-l*m*y,k=e*I+r*P+a*w+s*O;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/k;return t[0]=I*N,t[1]=(T*x*s-m*y*s-T*a*_+r*y*_+m*a*g-r*x*g)*N,t[2]=(h*y*s-T*u*s+T*a*d-r*y*d-h*a*g+r*u*g)*N,t[3]=(m*u*s-h*x*s-m*a*d+r*x*d+h*a*_-r*u*_)*N,t[4]=P*N,t[5]=(p*y*s-b*x*s+b*a*_-e*y*_-p*a*g+e*x*g)*N,t[6]=(b*u*s-l*y*s-b*a*d+e*y*d+l*a*g-e*u*g)*N,t[7]=(l*x*s-p*u*s+p*a*d-e*x*d-l*a*_+e*u*_)*N,t[8]=w*N,t[9]=(b*m*s-p*T*s-b*r*_+e*T*_+p*r*g-e*m*g)*N,t[10]=(l*T*s-b*h*s+b*r*d-e*T*d-l*r*g+e*h*g)*N,t[11]=(p*h*s-l*m*s-p*r*d+e*m*d+l*r*_-e*h*_)*N,t[12]=O*N,t[13]=(p*T*a-b*m*a+b*r*x-e*T*x-p*r*y+e*m*y)*N,t[14]=(b*h*a-l*T*a-b*r*u+e*T*u+l*r*y-e*h*y)*N,t[15]=(l*m*a-p*h*a+p*r*u-e*m*u-l*r*x+e*h*x)*N,this}scale(t){let e=this.elements,r=t.x,a=t.y,s=t.z;return e[0]*=r,e[4]*=a,e[8]*=s,e[1]*=r,e[5]*=a,e[9]*=s,e[2]*=r,e[6]*=a,e[10]*=s,e[3]*=r,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,a))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),a=Math.sin(e),s=1-r,l=t.x,h=t.y,u=t.z,d=s*l,p=s*h;return this.set(d*l+r,d*h-a*u,d*u+a*h,0,d*h+a*u,p*h+r,p*u-a*l,0,d*u-a*h,p*u+a*l,s*u*u+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,a,s,l){return this.set(1,r,s,0,t,1,l,0,e,a,1,0,0,0,0,1),this}compose(t,e,r){let a=this.elements,s=e._x,l=e._y,h=e._z,u=e._w,d=s+s,p=l+l,m=h+h,x=s*d,_=s*p,b=s*m,T=l*p,y=l*m,g=h*m,I=u*d,P=u*p,w=u*m,O=r.x,k=r.y,N=r.z;return a[0]=(1-(T+g))*O,a[1]=(_+w)*O,a[2]=(b-P)*O,a[3]=0,a[4]=(_-w)*k,a[5]=(1-(x+g))*k,a[6]=(y+I)*k,a[7]=0,a[8]=(b+P)*N,a[9]=(y-I)*N,a[10]=(1-(x+T))*N,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,r){let a=this.elements,s=aa.set(a[0],a[1],a[2]).length(),l=aa.set(a[4],a[5],a[6]).length(),h=aa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Qn.copy(this);let d=1/s,p=1/l,m=1/h;return Qn.elements[0]*=d,Qn.elements[1]*=d,Qn.elements[2]*=d,Qn.elements[4]*=p,Qn.elements[5]*=p,Qn.elements[6]*=p,Qn.elements[8]*=m,Qn.elements[9]*=m,Qn.elements[10]*=m,e.setFromRotationMatrix(Qn),r.x=s,r.y=l,r.z=h,this}makePerspective(t,e,r,a,s,l,h=ei,u=!1){let d=this.elements,p=2*s/(e-t),m=2*s/(r-a),x=(e+t)/(e-t),_=(r+a)/(r-a),b,T;if(u)b=s/(l-s),T=l*s/(l-s);else if(h===ei)b=-(l+s)/(l-s),T=-2*l*s/(l-s);else if(h===oo)b=-l/(l-s),T=-l*s/(l-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=x,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,r,a,s,l,h=ei,u=!1){let d=this.elements,p=2/(e-t),m=2/(r-a),x=-(e+t)/(e-t),_=-(r+a)/(r-a),b,T;if(u)b=1/(l-s),T=l/(l-s);else if(h===ei)b=-2/(l-s),T=-(l+s)/(l-s);else if(h===oo)b=-1/(l-s),T=-s/(l-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=0,d[12]=x,d[1]=0,d[5]=m,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let a=0;a<16;a++)if(e[a]!==r[a])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},aa=new it,Qn=new ze,Yx=new it(0,0,0),Jx=new it(1,1,1),$i=new it,Ms=new it,Ln=new it,np=new ze,ip=new Vn,Gn=class i{constructor(t=0,e=0,r=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,a=this._order){return this._x=t,this._y=e,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let a=t.elements,s=a[0],l=a[4],h=a[8],u=a[1],d=a[5],p=a[9],m=a[2],x=a[6],_=a[10];switch(e){case"XYZ":this._y=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(np,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ip.setFromEuler(this),this.setFromQuaternion(ip,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kx=0,rp=new it,oa=new Vn,ki=new ze,Ss=new it,Qa=new it,jx=new it,$x=new Vn,ap=new it(1,0,0),op=new it(0,1,0),sp=new it(0,0,1),lp={type:"added"},Qx={type:"removed"},sa={type:"childadded",child:null},hh={type:"childremoved",child:null},mn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new Gn,r=new Vn,a=new it(1,1,1);function s(){r.setFromEuler(e,!1)}function l(){e.setFromQuaternion(r,void 0,!1)}e._onChange(s),r._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ze},normalMatrix:{value:new de}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(op,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return rp.copy(t).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(op,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?Ss.copy(t):Ss.set(t,e,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Qa,Ss,this.up):ki.lookAt(Ss,Qa,this.up),this.quaternion.setFromRotationMatrix(ki),a&&(ki.extractRotation(a.matrixWorld),oa.setFromRotationMatrix(ki),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lp),sa.child=t,this.dispatchEvent(sa),sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qx),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lp),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,a=this.children.length;r<a;r++){let l=this.children[r].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,$x,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,a=e.length;r<a;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(h=>({...h})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let m=u[d];s(t.shapes,m)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(s(t.materials,this.material[u]));a.material=h}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];a.animations.push(s(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),d=l(t.textures),p=l(t.images),m=l(t.shapes),x=l(t.skeletons),_=l(t.animations),b=l(t.nodes);h.length>0&&(r.geometries=h),u.length>0&&(r.materials=u),d.length>0&&(r.textures=d),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),_.length>0&&(r.animations=_),b.length>0&&(r.nodes=b)}return r.object=a,r;function l(h){let u=[];for(let d in h){let p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};mn.DEFAULT_UP=new it(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new it,Oi=new it,uh=new it,Ni=new it,la=new it,ca=new it,cp=new it,dh=new it,fh=new it,ph=new it,mh=new Ye,gh=new Ye,xh=new Ye,er=class i{constructor(t=new it,e=new it,r=new it){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,a){a.subVectors(r,e),ti.subVectors(t,e),a.cross(ti);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,r,a,s){ti.subVectors(a,e),Oi.subVectors(r,e),uh.subVectors(t,e);let l=ti.dot(ti),h=ti.dot(Oi),u=ti.dot(uh),d=Oi.dot(Oi),p=Oi.dot(uh),m=l*d-h*h;if(m===0)return s.set(0,0,0),null;let x=1/m,_=(d*u-h*p)*x,b=(l*p-h*u)*x;return s.set(1-_-b,b,_)}static containsPoint(t,e,r,a){return this.getBarycoord(t,e,r,a,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,r,a,s,l,h,u){return this.getBarycoord(t,e,r,a,Ni)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Ni.x),u.addScaledVector(l,Ni.y),u.addScaledVector(h,Ni.z),u)}static getInterpolatedAttribute(t,e,r,a,s,l){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,r),xh.fromBufferAttribute(t,a),l.setScalar(0),l.addScaledVector(mh,s.x),l.addScaledVector(gh,s.y),l.addScaledVector(xh,s.z),l}static isFrontFacing(t,e,r,a){return ti.subVectors(r,e),Oi.subVectors(t,e),ti.cross(Oi).dot(a)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,a){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,r,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ti.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,a,s){return i.getInterpolation(t,this.a,this.b,this.c,e,r,a,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,a=this.b,s=this.c,l,h;la.subVectors(a,r),ca.subVectors(s,r),dh.subVectors(t,r);let u=la.dot(dh),d=ca.dot(dh);if(u<=0&&d<=0)return e.copy(r);fh.subVectors(t,a);let p=la.dot(fh),m=ca.dot(fh);if(p>=0&&m<=p)return e.copy(a);let x=u*m-p*d;if(x<=0&&u>=0&&p<=0)return l=u/(u-p),e.copy(r).addScaledVector(la,l);ph.subVectors(t,s);let _=la.dot(ph),b=ca.dot(ph);if(b>=0&&_<=b)return e.copy(s);let T=_*d-u*b;if(T<=0&&d>=0&&b<=0)return h=d/(d-b),e.copy(r).addScaledVector(ca,h);let y=p*b-_*m;if(y<=0&&m-p>=0&&_-b>=0)return cp.subVectors(s,a),h=(m-p)/(m-p+(_-b)),e.copy(a).addScaledVector(cp,h);let g=1/(y+T+x);return l=T*g,h=x*g,e.copy(r).addScaledVector(la,l).addScaledVector(ca,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function _h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,r,a=Se.workingColorSpace){return this.r=t,this.g=e,this.b=r,Se.colorSpaceToWorking(this,a),this}setHSL(t,e,r,a=Se.workingColorSpace){if(t=jh(t,1),e=_e(e,0,1),r=_e(r,0,1),e===0)this.r=this.g=this.b=r;else{let s=r<=.5?r*(1+e):r+e-r*e,l=2*r-s;this.r=_h(l,s,t+1/3),this.g=_h(l,s,t),this.b=_h(l,s,t-1/3)}return Se.colorSpaceToWorking(this,a),this}setStyle(t,e=yn){function r(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,l=a[1],h=a[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=a[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let r=um[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Se.workingToColorSpace(pn.copy(this),t),Math.round(_e(pn.r*255,0,255))*65536+Math.round(_e(pn.g*255,0,255))*256+Math.round(_e(pn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(pn.copy(this),e);let r=pn.r,a=pn.g,s=pn.b,l=Math.max(r,a,s),h=Math.min(r,a,s),u,d,p=(h+l)/2;if(h===l)u=0,d=0;else{let m=l-h;switch(d=p<=.5?m/(l+h):m/(2-l-h),l){case r:u=(a-s)/m+(a<s?6:0);break;case a:u=(s-r)/m+2;break;case s:u=(r-a)/m+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=yn){Se.workingToColorSpace(pn.copy(this),t);let e=pn.r,r=pn.g,a=pn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(t,e,r){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Ts);let r=io(Qi.h,Ts.h,e),a=io(Qi.s,Ts.s,e),s=io(Qi.l,Ts.l,e);return this.setHSL(r,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*r+s[6]*a,this.g=s[1]*e+s[4]*r+s[7]*a,this.b=s[2]*e+s[5]*r+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ge;ge.NAMES=um;var t_=0,Bi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=Rr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bs,this.blendDst=zs,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(r.blending=this.blending),this.side!==Fi&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Bs&&(r.blendSrc=this.blendSrc),this.blendDst!==zs&&(r.blendDst=this.blendDst),this.blendEquation!==ir&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(s){let l=[];for(let h in s){let u=s[h];delete u.metadata,l.push(u)}return l}if(e){let s=a(t.textures),l=a(t.images);s.length>0&&(r.textures=s),l.length>0&&(r.images=l)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let a=e.length;r=new Array(a);for(let s=0;s!==a;++s)r[s]=e[s].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},co=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new it,As=new se,e_=0,Dn=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=Eh,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[r+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=fa(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=vn(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fa(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fa(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fa(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,a){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array),a=vn(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=a,this}setXYZW(t,e,r,a,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array),a=vn(a,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}};var ho=class extends Dn{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var uo=class extends Dn{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var nn=class extends Dn{constructor(t,e,r){super(new Float32Array(t),e,r)}},n_=0,Bn=new ze,vh=new mn,ha=new it,In=new rr,to=new rr,cn=new it,An=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new de().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,r){return Bn.makeTranslation(t,e,r),this.applyMatrix4(Bn),this}scale(t,e,r){return Bn.makeScale(t,e,r),this.applyMatrix4(Bn),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let l=t[a];r.push(l.x,l.y,l.z||0)}this.setAttribute("position",new nn(r,3))}else{let r=Math.min(t.length,e.count);for(let a=0;a<r;a++){let s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let s=e[r];In.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let r=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let s=0,l=e.length;s<l;s++){let h=e[s];to.setFromBufferAttribute(h),this.morphTargetsRelative?(cn.addVectors(In.min,to.min),In.expandByPoint(cn),cn.addVectors(In.max,to.max),In.expandByPoint(cn)):(In.expandByPoint(to.min),In.expandByPoint(to.max))}In.getCenter(r);let a=0;for(let s=0,l=t.count;s<l;s++)cn.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(cn));if(e)for(let s=0,l=e.length;s<l;s++){let h=e[s],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)cn.fromBufferAttribute(h,d),u&&(ha.fromBufferAttribute(t,d),cn.add(ha)),a=Math.max(a,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*r.count),4));let l=this.getAttribute("tangent"),h=[],u=[];for(let V=0;V<r.count;V++)h[V]=new it,u[V]=new it;let d=new it,p=new it,m=new it,x=new se,_=new se,b=new se,T=new it,y=new it;function g(V,S,M){d.fromBufferAttribute(r,V),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),x.fromBufferAttribute(s,V),_.fromBufferAttribute(s,S),b.fromBufferAttribute(s,M),p.sub(d),m.sub(d),_.sub(x),b.sub(x);let C=1/(_.x*b.y-b.x*_.y);isFinite(C)&&(T.copy(p).multiplyScalar(b.y).addScaledVector(m,-_.y).multiplyScalar(C),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(C),h[V].add(T),h[S].add(T),h[M].add(T),u[V].add(y),u[S].add(y),u[M].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let P=new it,w=new it,O=new it,k=new it;function N(V){O.fromBufferAttribute(a,V),k.copy(O);let S=h[V];P.copy(S),P.sub(O.multiplyScalar(O.dot(S))).normalize(),w.crossVectors(k,S);let C=w.dot(u[V])<0?-1:1;l.setXYZW(V,P.x,P.y,P.z,C)}for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)N(t.getX(Z+0)),N(t.getX(Z+1)),N(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let x=0,_=r.count;x<_;x++)r.setXYZ(x,0,0,0);let a=new it,s=new it,l=new it,h=new it,u=new it,d=new it,p=new it,m=new it;if(t)for(let x=0,_=t.count;x<_;x+=3){let b=t.getX(x+0),T=t.getX(x+1),y=t.getX(x+2);a.fromBufferAttribute(e,b),s.fromBufferAttribute(e,T),l.fromBufferAttribute(e,y),p.subVectors(l,s),m.subVectors(a,s),p.cross(m),h.fromBufferAttribute(r,b),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),h.add(p),u.add(p),d.add(p),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(T,u.x,u.y,u.z),r.setXYZ(y,d.x,d.y,d.z)}else for(let x=0,_=e.count;x<_;x+=3)a.fromBufferAttribute(e,x+0),s.fromBufferAttribute(e,x+1),l.fromBufferAttribute(e,x+2),p.subVectors(l,s),m.subVectors(a,s),p.cross(m),r.setXYZ(x+0,p.x,p.y,p.z),r.setXYZ(x+1,p.x,p.y,p.z),r.setXYZ(x+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(h,u){let d=h.array,p=h.itemSize,m=h.normalized,x=new d.constructor(u.length*p),_=0,b=0;for(let T=0,y=u.length;T<y;T++){h.isInterleavedBufferAttribute?_=u[T]*h.data.stride+h.offset:_=u[T]*p;for(let g=0;g<p;g++)x[b++]=d[_++]}return new Dn(x,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,r=this.index.array,a=this.attributes;for(let h in a){let u=a[h],d=t(u,r);e.setAttribute(h,d)}let s=this.morphAttributes;for(let h in s){let u=[],d=s[h];for(let p=0,m=d.length;p<m;p++){let x=d[p],_=t(x,r);u.push(_)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let d=l[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let u in r){let d=r[u];t.data.attributes[u]=d.toJSON(t.data)}let a={},s=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let m=0,x=d.length;m<x;m++){let _=d[m];p.push(_.toJSON(t.data))}p.length>0&&(a[u]=p,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let d in a){let p=a[d];this.setAttribute(d,p.clone(e))}let s=t.morphAttributes;for(let d in s){let p=[],m=s[d];for(let x=0,_=m.length;x<_;x++)p.push(m[x].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,p=l.length;d<p;d++){let m=l[d];this.addGroup(m.start,m.count,m.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new ze,Ar=new Dr,Es=new va,up=new it,Cs=new it,Ps=new it,Rs=new it,yh=new it,Ls=new it,dp=new it,Is=new it,rn=class extends mn{constructor(t=new An,e=new co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let a=e[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=a.length;s<l;s++){let h=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let r=this.geometry,a=r.attributes.position,s=r.morphAttributes.position,l=r.morphTargetsRelative;e.fromBufferAttribute(a,t);let h=this.morphTargetInfluences;if(s&&h){Ls.set(0,0,0);for(let u=0,d=s.length;u<d;u++){let p=h[u],m=s[u];p!==0&&(yh.fromBufferAttribute(m,t),l?Ls.addScaledVector(yh,p):Ls.addScaledVector(yh.sub(e),p))}e.add(Ls)}return e}raycast(t,e){let r=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Es.copy(r.boundingSphere),Es.applyMatrix4(s),Ar.copy(t.ray).recast(t.near),!(Es.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Es,up)===null||Ar.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(hp),!(r.boundingBox!==null&&Ar.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,r){let a,s=this.geometry,l=this.material,h=s.index,u=s.attributes.position,d=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,x=s.groups,_=s.drawRange;if(h!==null)if(Array.isArray(l))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=l[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(h.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=h.getX(w),N=h.getX(w+1),V=h.getX(w+2);a=Ds(this,g,t,r,d,p,m,k,N,V),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=y.materialIndex,e.push(a))}}else{let b=Math.max(0,_.start),T=Math.min(h.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=h.getX(y),P=h.getX(y+1),w=h.getX(y+2);a=Ds(this,l,t,r,d,p,m,I,P,w),a&&(a.faceIndex=Math.floor(y/3),e.push(a))}}else if(u!==void 0)if(Array.isArray(l))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=l[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=w,N=w+1,V=w+2;a=Ds(this,g,t,r,d,p,m,k,N,V),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=y.materialIndex,e.push(a))}}else{let b=Math.max(0,_.start),T=Math.min(u.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=y,P=y+1,w=y+2;a=Ds(this,l,t,r,d,p,m,I,P,w),a&&(a.faceIndex=Math.floor(y/3),e.push(a))}}}};function i_(i,t,e,r,a,s,l,h){let u;if(t.side===bn?u=r.intersectTriangle(l,s,a,!0,h):u=r.intersectTriangle(a,s,l,t.side===Fi,h),u===null)return null;Is.copy(h),Is.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(Is);return d<e.near||d>e.far?null:{distance:d,point:Is.clone(),object:i}}function Ds(i,t,e,r,a,s,l,h,u,d){i.getVertexPosition(h,Cs),i.getVertexPosition(u,Ps),i.getVertexPosition(d,Rs);let p=i_(i,t,e,r,Cs,Ps,Rs,dp);if(p){let m=new it;er.getBarycoord(dp,Cs,Ps,Rs,m),a&&(p.uv=er.getInterpolatedAttribute(a,h,u,d,m,new se)),s&&(p.uv1=er.getInterpolatedAttribute(s,h,u,d,m,new se)),l&&(p.normal=er.getInterpolatedAttribute(l,h,u,d,m,new it),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let x={a:h,b:u,c:d,normal:new it,materialIndex:0};er.getNormal(Cs,Ps,Rs,x.normal),p.face=x,p.barycoord=m}return p}var ba=class i extends An{constructor(t=1,e=1,r=1,a=1,s=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:a,heightSegments:s,depthSegments:l};let h=this;a=Math.floor(a),s=Math.floor(s),l=Math.floor(l);let u=[],d=[],p=[],m=[],x=0,_=0;b("z","y","x",-1,-1,r,e,t,l,s,0),b("z","y","x",1,-1,r,e,-t,l,s,1),b("x","z","y",1,1,t,r,e,a,l,2),b("x","z","y",1,-1,t,r,-e,a,l,3),b("x","y","z",1,-1,t,e,r,a,s,4),b("x","y","z",-1,-1,t,e,-r,a,s,5),this.setIndex(u),this.setAttribute("position",new nn(d,3)),this.setAttribute("normal",new nn(p,3)),this.setAttribute("uv",new nn(m,2));function b(T,y,g,I,P,w,O,k,N,V,S){let M=w/N,C=O/V,z=w/2,Z=O/2,F=k/2,W=N+1,U=V+1,j=0,G=0,tt=new it;for(let mt=0;mt<U;mt++){let wt=mt*C-Z;for(let Pt=0;Pt<W;Pt++){let Dt=Pt*M-z;tt[T]=Dt*I,tt[y]=wt*P,tt[g]=F,d.push(tt.x,tt.y,tt.z),tt[T]=0,tt[y]=0,tt[g]=k>0?1:-1,p.push(tt.x,tt.y,tt.z),m.push(Pt/N),m.push(1-mt/V),j+=1}}for(let mt=0;mt<V;mt++)for(let wt=0;wt<N;wt++){let Pt=x+wt+W*mt,Dt=x+wt+W*(mt+1),St=x+(wt+1)+W*(mt+1),Xt=x+(wt+1)+W*mt;u.push(Pt,Dt,Xt),u.push(Dt,St,Xt),G+=6}h.addGroup(_,G,S),_+=G,x+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zr(i){let t={};for(let e in i){t[e]={};for(let r in i[e]){let a=i[e][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=a.clone():Array.isArray(a)?t[e][r]=a.slice():t[e][r]=a}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let r=zr(i[e]);for(let a in r)t[a]=r[a]}return t}function r_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var dm={clone:zr,merge:gn},a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=r_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let a in this.uniforms){let l=this.uniforms[a].value;l&&l.isTexture?e.uniforms[a]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[a]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[a]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[a]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[a]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[a]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[a]={type:"m4",value:l.toArray()}:e.uniforms[a]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},fo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new it,fp=new se,pp=new se,Sn=class extends fo{constructor(t=50,e=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,fp,pp),e.subVectors(pp,fp)}setViewOffset(t,e,r,a,s,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=a,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(no*.5*this.fov)/this.zoom,r=2*e,a=this.aspect*r,s=-.5*a,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;s+=l.offsetX*a/u,e-=l.offsetY*r/d,a*=l.width/u,r*=l.height/d}let h=this.filmOffset;h!==0&&(s+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ua=-90,da=1,Zs=class extends mn{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Sn(ua,da,t,e);a.layers=this.layers,this.add(a);let s=new Sn(ua,da,t,e);s.layers=this.layers,this.add(s);let l=new Sn(ua,da,t,e);l.layers=this.layers,this.add(l);let h=new Sn(ua,da,t,e);h.layers=this.layers,this.add(h);let u=new Sn(ua,da,t,e);u.layers=this.layers,this.add(u);let d=new Sn(ua,da,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,a,s,l,h,u]=e;for(let d of e)this.remove(d);if(t===ei)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===oo)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,l,h,u,d,p]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,a),t.render(e,s),t.setRenderTarget(r,1,a),t.render(e,l),t.setRenderTarget(r,2,a),t.render(e,h),t.setRenderTarget(r,3,a),t.render(e,u),t.setRenderTarget(r,4,a),t.render(e,d),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,a),t.render(e,p),t.setRenderTarget(m,x,_),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}},po=class extends Tn{constructor(t=[],e=Fr,r,a,s,l,h,u,d,p){super(t,e,r,a,s,l,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ys=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},a=[r,r,r,r,r,r];this.texture=new po(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ba(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:zr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:bn,blending:Hi});s.uniforms.tEquirect.value=e;let l=new rn(a,s),h=e.minFilter;return e.minFilter===hr&&(e.minFilter=ni),new Zs(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,r=!0,a=!0){let s=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,r,a);t.setRenderTarget(s)}},Pr=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let a=null,s=null,l=null,h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,r),g=this._getHandJoint(d,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],x=p.position.distanceTo(m.position),_=.02,b=.005;d.inputState.pinching&&x>_+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&x<=_-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,r),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));h!==null&&(a=e.getPose(t.targetRaySpace,r),a===null&&s!==null&&(a=s),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return h!==null&&(h.visible=a!==null),u!==null&&(u.visible=s!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new Pr;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}};var mo=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bh=new it,l_=new it,c_=new de,zn=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,a){return this.normal.set(t,e,r),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let a=bh.subVectors(r,e).cross(l_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(bh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(r,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||c_.getNormalMatrix(t),a=this.coplanarPoint(bh).applyMatrix4(t),s=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new va,h_=new se(.5,.5),ks=new it,Ma=class{constructor(t=new zn,e=new zn,r=new zn,a=new zn,s=new zn,l=new zn){this.planes=[t,e,r,a,s,l]}set(t,e,r,a,s,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(r),h[3].copy(a),h[4].copy(s),h[5].copy(l),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=ei,r=!1){let a=this.planes,s=t.elements,l=s[0],h=s[1],u=s[2],d=s[3],p=s[4],m=s[5],x=s[6],_=s[7],b=s[8],T=s[9],y=s[10],g=s[11],I=s[12],P=s[13],w=s[14],O=s[15];if(a[0].setComponents(d-l,_-p,g-b,O-I).normalize(),a[1].setComponents(d+l,_+p,g+b,O+I).normalize(),a[2].setComponents(d+h,_+m,g+T,O+P).normalize(),a[3].setComponents(d-h,_-m,g-T,O-P).normalize(),r)a[4].setComponents(u,x,y,w).normalize(),a[5].setComponents(d-u,_-x,g-y,O-w).normalize();else if(a[4].setComponents(d-u,_-x,g-y,O-w).normalize(),e===ei)a[5].setComponents(d+u,_+x,g+y,O+w).normalize();else if(e===oo)a[5].setComponents(u,x,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){Er.center.set(0,0,0);let e=h_.distanceTo(t.center);return Er.radius=.7071067811865476+e,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,r=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(r)<a)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let a=e[r];if(ks.x=a.normal.x>0?t.max.x:t.min.x,ks.y=a.normal.y>0?t.max.y:t.min.y,ks.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var go=class extends Tn{constructor(t,e,r,a,s,l,h,u,d){super(t,e,r,a,s,l,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends Tn{constructor(t,e,r=ur,a,s,l,h=Hn,u=Hn,d,p=ma,m=1){if(p!==ma&&p!==Pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,a,s,l,h,u,p,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_o=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function u_(i,t,e=2){let r=t&&t.length,a=r?t[0]*e:i.length,s=fm(i,0,a,e,!0),l=[];if(!s||s.next===s.prev)return l;let h,u,d;if(r&&(s=g_(i,t,s,e)),i.length>80*e){h=1/0,u=1/0;let p=-1/0,m=-1/0;for(let x=e;x<a;x+=e){let _=i[x],b=i[x+1];_<h&&(h=_),b<u&&(u=b),_>p&&(p=_),b>m&&(m=b)}d=Math.max(p-h,m-u),d=d!==0?32767/d:0}return vo(s,l,e,h,u,d,0),l}function fm(i,t,e,r,a){let s;if(a===E_(i,t,e,r)>0)for(let l=t;l<e;l+=r)s=mp(l/r|0,i[l],i[l+1],s);else for(let l=e-r;l>=t;l-=r)s=mp(l/r|0,i[l],i[l+1],s);return s&&Sa(s,s.next)&&(bo(s),s=s.next),s}function kr(i,t){if(!i)return i;t||(t=i);let e=i,r;do if(r=!1,!e.steiner&&(Sa(e,e.next)||Ze(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function vo(i,t,e,r,a,s,l){if(!i)return;!l&&s&&b_(i,r,a,s);let h=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(s?f_(i,r,a,s):d_(i)){t.push(u.i,i.i,d.i),bo(i),i=d.next,h=d.next;continue}if(i=d,i===h){l?l===1?(i=p_(kr(i),t),vo(i,t,e,r,a,s,2)):l===2&&m_(i,t,e,r,a,s):vo(kr(i),t,e,r,a,s,1);break}}}function d_(i){let t=i.prev,e=i,r=i.next;if(Ze(t,e,r)>=0)return!1;let a=t.x,s=e.x,l=r.x,h=t.y,u=e.y,d=r.y,p=Math.min(a,s,l),m=Math.min(h,u,d),x=Math.max(a,s,l),_=Math.max(h,u,d),b=r.next;for(;b!==t;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=_&&eo(a,h,s,u,l,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function f_(i,t,e,r){let a=i.prev,s=i,l=i.next;if(Ze(a,s,l)>=0)return!1;let h=a.x,u=s.x,d=l.x,p=a.y,m=s.y,x=l.y,_=Math.min(h,u,d),b=Math.min(p,m,x),T=Math.max(h,u,d),y=Math.max(p,m,x),g=Ch(_,b,t,e,r),I=Ch(T,y,t,e,r),P=i.prevZ,w=i.nextZ;for(;P&&P.z>=g&&w&&w.z<=I;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==a&&P!==l&&eo(h,p,u,m,d,x,P.x,P.y)&&Ze(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==a&&w!==l&&eo(h,p,u,m,d,x,w.x,w.y)&&Ze(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=g;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==a&&P!==l&&eo(h,p,u,m,d,x,P.x,P.y)&&Ze(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=I;){if(w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==a&&w!==l&&eo(h,p,u,m,d,x,w.x,w.y)&&Ze(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function p_(i,t){let e=i;do{let r=e.prev,a=e.next.next;!Sa(r,a)&&mm(r,e,e.next,a)&&yo(r,a)&&yo(a,r)&&(t.push(r.i,e.i,a.i),bo(e),bo(e.next),e=i=a),e=e.next}while(e!==i);return kr(e)}function m_(i,t,e,r,a,s){let l=i;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&S_(l,h)){let u=gm(l,h);l=kr(l,l.next),u=kr(u,u.next),vo(l,t,e,r,a,s,0),vo(u,t,e,r,a,s,0);return}h=h.next}l=l.next}while(l!==i)}function g_(i,t,e,r){let a=[];for(let s=0,l=t.length;s<l;s++){let h=t[s]*r,u=s<l-1?t[s+1]*r:i.length,d=fm(i,h,u,r,!1);d===d.next&&(d.steiner=!0),a.push(M_(d))}a.sort(x_);for(let s=0;s<a.length;s++)e=__(a[s],e);return e}function x_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let r=(i.next.y-i.y)/(i.next.x-i.x),a=(t.next.y-t.y)/(t.next.x-t.x);e=r-a}return e}function __(i,t){let e=v_(i,t);if(!e)return t;let r=gm(e,i);return kr(r,r.next),kr(e,e.next)}function v_(i,t){let e=t,r=i.x,a=i.y,s=-1/0,l;if(Sa(i,e))return e;do{if(Sa(i,e.next))return e.next;if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let m=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>s&&(s=m,l=e.x<e.next.x?e:e.next,m===r))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,d=l.y,p=1/0;e=l;do{if(r>=e.x&&e.x>=u&&r!==e.x&&pm(a<d?r:s,a,u,d,a<d?s:r,a,e.x,e.y)){let m=Math.abs(a-e.y)/(r-e.x);yo(e,i)&&(m<p||m===p&&(e.x>l.x||e.x===l.x&&y_(l,e)))&&(l=e,p=m)}e=e.next}while(e!==h);return l}function y_(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function b_(i,t,e,r){let a=i;do a.z===0&&(a.z=Ch(a.x,a.y,t,e,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,w_(a)}function w_(i){let t,e=1;do{let r=i,a;i=null;let s=null;for(t=0;r;){t++;let l=r,h=0;for(let d=0;d<e&&(h++,l=l.nextZ,!!l);d++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||r.z<=l.z)?(a=r,r=r.nextZ,h--):(a=l,l=l.nextZ,u--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;r=l}s.nextZ=null,e*=2}while(t>1);return i}function Ch(i,t,e,r,a){return i=(i-e)*a|0,t=(t-r)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pm(i,t,e,r,a,s,l,h){return(a-l)*(t-h)>=(i-l)*(s-h)&&(i-l)*(r-h)>=(e-l)*(t-h)&&(e-l)*(s-h)>=(a-l)*(r-h)}function eo(i,t,e,r,a,s,l,h){return!(i===l&&t===h)&&pm(i,t,e,r,a,s,l,h)}function S_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T_(i,t)&&(yo(i,t)&&yo(t,i)&&A_(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Sa(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sa(i,t){return i.x===t.x&&i.y===t.y}function mm(i,t,e,r){let a=Ns(Ze(i,t,e)),s=Ns(Ze(i,t,r)),l=Ns(Ze(e,r,i)),h=Ns(Ze(e,r,t));return!!(a!==s&&l!==h||a===0&&Os(i,e,t)||s===0&&Os(i,r,t)||l===0&&Os(e,i,r)||h===0&&Os(e,t,r))}function Os(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ns(i){return i>0?1:i<0?-1:0}function T_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function A_(i,t){let e=i,r=!1,a=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==i);return r}function gm(i,t){let e=Ph(i.i,i.x,i.y),r=Ph(t.i,t.x,t.y),a=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=a,a.prev=e,r.next=e,e.prev=r,s.next=r,r.prev=s,r}function mp(i,t,e,r){let a=Ph(i,t,e);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E_(i,t,e,r){let a=0;for(let s=t,l=e-r;s<e;s+=r)a+=(i[l]-i[s])*(i[s+1]+i[l+1]),l=s;return a}var Rh=class{static triangulate(t,e,r=2){return u_(t,e,r)}},Ta=class i{static area(t){let e=t.length,r=0;for(let a=e-1,s=0;s<e;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let r=[],a=[],s=[];gp(t),xp(r,t);let l=t.length;e.forEach(gp);for(let u=0;u<e.length;u++)a.push(l),l+=e[u].length,xp(r,e[u]);let h=Rh.triangulate(r,a);for(let u=0;u<h.length;u+=3)s.push(h.slice(u,u+3));return s}};function gp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Or=class i extends An{constructor(t=1,e=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:a};let s=t/2,l=e/2,h=Math.floor(r),u=Math.floor(a),d=h+1,p=u+1,m=t/h,x=e/u,_=[],b=[],T=[],y=[];for(let g=0;g<p;g++){let I=g*x-l;for(let P=0;P<d;P++){let w=P*m-s;b.push(w,-I,0),T.push(0,0,1),y.push(P/h),y.push(1-g/u)}}for(let g=0;g<u;g++)for(let I=0;I<h;I++){let P=I+d*g,w=I+d*(g+1),O=I+1+d*(g+1),k=I+1+d*g;_.push(P,w,k),_.push(w,O,k)}this.setIndex(_),this.setAttribute("position",new nn(b,3)),this.setAttribute("normal",new nn(T,3)),this.setAttribute("uv",new nn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zi=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Js=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ks=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function C_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Nr=class{constructor(t,e,r,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,a=e[r],s=e[r-1];n:{t:{let l;e:{i:if(!(t<a)){for(let h=r+2;;){if(a===void 0){if(t<s)break i;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===h)break;if(s=a,a=e[++r],t<a)break t}l=e.length;break e}if(!(t>=s)){let h=e[1];t<h&&(r=2,s=h);for(let u=r-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===u)break;if(a=s,s=e[--r-1],t>=s)break t}l=r,r=0;break e}break n}for(;r<l;){let h=r+l>>>1;t<e[h]?l=h:r=h+1}if(a=e[r],s=e[r-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,s,a)}return this.interpolate_(r,s,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,a=this.valueSize,s=t*a;for(let l=0;l!==a;++l)e[l]=r[s+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},js=class extends Nr{constructor(t,e,r,a){super(t,e,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,r){let a=this.parameterPositions,s=t-2,l=t+1,h=a[s],u=a[l];if(h===void 0)switch(this.getSettings_().endingStart){case Sh:s=t,h=2*e-r;break;case Th:s=a.length-2,h=e+a[s]-a[s+1];break;default:s=t,h=r}if(u===void 0)switch(this.getSettings_().endingEnd){case Sh:l=t,u=2*r-e;break;case Th:l=1,u=r+a[1]-a[0];break;default:l=t-1,u=e}let d=(r-e)*.5,p=this.valueSize;this._weightPrev=d/(e-h),this._weightNext=d/(u-r),this._offsetPrev=s*p,this._offsetNext=l*p}interpolate_(t,e,r,a){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,_=this._weightNext,b=(r-e)/(a-e),T=b*b,y=T*b,g=-x*y+2*x*T-x*b,I=(1+x)*y+(-1.5-2*x)*T+(-.5+x)*b+1,P=(-1-_)*y+(1.5+_)*T+.5*b,w=_*y-_*T;for(let O=0;O!==h;++O)s[O]=g*l[p+O]+I*l[d+O]+P*l[u+O]+w*l[m+O];return s}},$s=class extends Nr{constructor(t,e,r,a){super(t,e,r,a)}interpolate_(t,e,r,a){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=(r-e)/(a-e),m=1-p;for(let x=0;x!==h;++x)s[x]=l[d+x]*m+l[u+x]*p;return s}},Qs=class extends Nr{constructor(t,e,r,a){super(t,e,r,a)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,r,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(r.interpolation=a)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Qs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $s(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new js(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case Gs:e=this.InterpolantFactoryMethodLinear;break;case Fs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Fs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,a=e.length;r!==a;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,a=e.length;r!==a;++r)e[r]*=t}return this}trim(t,e){let r=this.times,a=r.length,s=0,l=a-1;for(;s!==a&&r[s]<t;)++s;for(;l!==-1&&r[l]>e;)--l;if(++l,s!==0||l!==a){s>=l&&(l=Math.max(l,1),s=l-1);let h=this.getValueSize();this.times=r.slice(s,l),this.values=this.values.slice(s*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,a=this.values,s=r.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==s;h++){let u=r[h];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(a!==void 0&&C_(a))for(let h=0,u=a.length;h!==u;++h){let d=a[h];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===Fs,s=t.length-1,l=1;for(let h=1;h<s;++h){let u=!1,d=t[h],p=t[h+1];if(d!==p&&(h!==1||d!==t[0]))if(a)u=!0;else{let m=h*r,x=m-r,_=m+r;for(let b=0;b!==r;++b){let T=e[m+b];if(T!==e[x+b]||T!==e[_+b]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let m=h*r,x=l*r;for(let _=0;_!==r;++_)e[x+_]=e[m+_]}++l}}if(s>0){t[l]=t[s];for(let h=s*r,u=l*r,d=0;d!==r;++d)e[u+d]=e[h+d];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,a=new r(this.name,t,e);return a.createInterpolant=this.createInterpolant,a}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Gs;var ar=class extends kn{constructor(t,e,r){super(t,e,r)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=ro;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends kn{constructor(t,e,r,a){super(t,e,r,a)}};tl.prototype.ValueTypeName="color";var el=class extends kn{constructor(t,e,r,a){super(t,e,r,a)}};el.prototype.ValueTypeName="number";var nl=class extends Nr{constructor(t,e,r,a){super(t,e,r,a)}interpolate_(t,e,r,a){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(r-e)/(a-e),d=t*h;for(let p=d+h;d!==p;d+=4)Vn.slerpFlat(s,0,l,d-h,l,d,u);return s}},Mo=class extends kn{constructor(t,e,r,a){super(t,e,r,a)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends kn{constructor(t,e,r){super(t,e,r)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ro;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends kn{constructor(t,e,r,a){super(t,e,r,a)}};il.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,r){let a=this,s=!1,l=0,h=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){h++,s===!1&&a.onStart!==void 0&&a.onStart(p,l,h),s=!0},this.itemEnd=function(p){l++,a.onProgress!==void 0&&a.onProgress(p,l,h),l===h&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return d.push(p,m),this},this.removeHandler=function(p){let m=d.indexOf(p);return m!==-1&&d.splice(m,2),this},this.getHandler=function(p){for(let m=0,x=d.length;m<x;m+=2){let _=d[m],b=d[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xm=new rl,al=class{constructor(t){this.manager=t!==void 0?t:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(a,s){r.load(t,a,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends So{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new ze,_p=new it,vp=new it,Lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vp),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ur=class extends fo{constructor(t=-1,e=1,r=1,a=-1,s=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=a,this.near=s,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,a,s,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=a,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=r-t,l=r+t,h=a+e,u=a-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,l=s+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(s,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Lh{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ol=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var eu="\\[\\]\\.:\\/",P_=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",R_="[^"+eu.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",nu),I_=/(WCOD+)?/.source.replace("WCOD",R_),D_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),k_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),O_=new RegExp("^"+L_+I_+D_+k_+"$"),N_=["material","materials","bones","map"],Dh=class{constructor(t,e,r){let a=r||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=r.length;a!==s;++a)r[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Fe=class i{constructor(t,e,r){this.path=e,this.parsedPath=r||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,r):new i(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(t){let e=O_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);N_.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(s){for(let l=0;l<s.length;l++){let h=s[l];if(h.name===e||h.uuid===e)return h;let u=r(h.children);if(u)return u}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[e++]=r[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,a=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let d=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[a];if(l===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+a+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=s}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=a;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Dh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);var yp=new ze,Eo=class{constructor(t,e,r=0,a=1/0){this.ray=new Dr(t,e),this.near=r,this.far=a,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(t,e=!0,r=[]){return kh(t,this,r,e),r.sort(bp),r}intersectObjects(t,e=!0,r=[]){for(let a=0,s=t.length;a<s;a++)kh(t[a],this,r,e);return r.sort(bp),r}};function bp(i,t){return i.distance-t.distance}function kh(i,t,e,r){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&r===!0){let s=i.children;for(let l=0,h=s.length;l<h;l++)kh(s[l],t,e,!0)}}var sr=class{constructor(t=1,e=0,r=0){this.radius=t,this.phi=e,this.theta=r}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Co=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function iu(i,t,e,r){let a=U_(r);switch(e){case qh:return i*t;case Zh:return i*t/a.components*a.byteLength;case bl:return i*t/a.components*a.byteLength;case Yh:return i*t*2/a.components*a.byteLength;case wl:return i*t*2/a.components*a.byteLength;case Xh:return i*t*3/a.components*a.byteLength;case Wn:return i*t*4/a.components*a.byteLength;case Ml:return i*t*4/a.components*a.byteLength;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case El:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Xl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U_(i){switch(i){case ri:case Hh:return{byteLength:1,components:1};case Aa:case Vh:case Ea:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case ur:case _l:case gi:return{byteLength:4,components:1};case Gh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hm(){let i=null,t=!1,e=null,r=null;function a(s,l){e(s,l),r=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(r=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function B_(i){let t=new WeakMap;function e(h,u){let d=h.array,p=h.usage,m=d.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,d,p),h.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,d){let p=u.array,m=u.updateRanges;if(i.bindBuffer(d,h),m.length===0)i.bufferSubData(d,0,p);else{m.sort((_,b)=>_.start-b.start);let x=0;for(let _=1;_<m.length;_++){let b=m[x],T=m[_];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,m[x]=T)}m.length=x+1;for(let _=0,b=m.length;_<b;_++){let T=m[_];i.bufferSubData(d,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(i.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,u),d.version=h.version}}return{get:a,remove:s,update:l}}var z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H_=`#ifdef USE_ALPHAHASH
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
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X_=`#ifdef USE_AOMAP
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
#endif`,Z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y_=`#ifdef USE_BATCHING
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
#endif`,J_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q_=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,B0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,$v=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,xy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:z_,alphahash_pars_fragment:H_,alphamap_fragment:V_,alphamap_pars_fragment:G_,alphatest_fragment:W_,alphatest_pars_fragment:q_,aomap_fragment:X_,aomap_pars_fragment:Z_,batching_pars_vertex:Y_,batching_vertex:J_,begin_vertex:K_,beginnormal_vertex:j_,bsdfs:$_,iridescence_fragment:Q_,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:s0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:v0,envmap_pars_fragment:y0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:I0,envmap_vertex:w0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:R0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:k0,lights_phong_fragment:O0,lights_phong_pars_fragment:N0,lights_physical_fragment:U0,lights_physical_pars_fragment:F0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:H0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:q0,map_fragment:X0,map_pars_fragment:Z0,map_particle_fragment:Y0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:j0,morphinstance_vertex:$0,morphcolor_vertex:Q0,morphnormal_vertex:tv,morphtarget_pars_vertex:ev,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:rv,normal_pars_fragment:av,normal_pars_vertex:ov,normal_vertex:sv,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:xv,dithering_pars_fragment:_v,roughnessmap_fragment:vv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:wv,shadowmap_vertex:Mv,shadowmask_pars_fragment:Sv,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:Ev,skinnormal_vertex:Cv,specularmap_fragment:Pv,specularmap_pars_fragment:Rv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Iv,transmission_fragment:Dv,transmission_pars_fragment:kv,uv_pars_fragment:Ov,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:Fv,background_vert:Bv,background_frag:zv,backgroundCube_vert:Hv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Wv,depth_vert:qv,depth_frag:Xv,distanceRGBA_vert:Zv,distanceRGBA_frag:Yv,equirect_vert:Jv,equirect_frag:Kv,linedashed_vert:jv,linedashed_frag:$v,meshbasic_vert:Qv,meshbasic_frag:ty,meshlambert_vert:ey,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:ry,meshnormal_vert:ay,meshnormal_frag:oy,meshphong_vert:sy,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:xy,sprite_frag:_y},Lt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},xi={basic:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:gn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:gn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:gn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:gn([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:gn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:gn([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:gn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:gn([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:gn([Lt.common,Lt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:gn([Lt.lights,Lt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};xi.physical={uniforms:gn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Ql={r:0,b:0,g:0},Hr=new Gn,vy=new ze;function yy(i,t,e,r,a,s,l){let h=new ge(0),u=s===!0?0:1,d,p,m=null,x=0,_=null;function b(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?e:t).get(w)),w}function T(P){let w=!1,O=b(P);O===null?g(h,u):O&&O.isColor&&(g(O,1),w=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,l):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,l),(i.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(P,w){let O=b(w);O&&(O.isCubeTexture||O.mapping===Po)?(p===void 0&&(p=new rn(new ba(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:zr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(k,N,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),Hr.copy(w.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),p.material.uniforms.envMap.value=O,p.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(Hr)),p.material.toneMapped=Se.getTransfer(O.colorSpace)!==Ce,(m!==O||x!==O.version||_!==i.toneMapping)&&(p.material.needsUpdate=!0,m=O,x=O.version,_=i.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new rn(new Or(2,2),new ii({name:"BackgroundMaterial",uniforms:zr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Se.getTransfer(O.colorSpace)!==Ce,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,m=O,x=O.version,_=i.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null))}function g(P,w){P.getRGB(Ql,tu(i)),r.buffers.color.setClear(Ql.r,Ql.g,Ql.b,w,l)}function I(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,w=1){h.set(P),u=w,g(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(P){u=P,g(h,u)},render:T,addToRenderList:y,dispose:I}}function by(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},a=x(null),s=a,l=!1;function h(M,C,z,Z,F){let W=!1,U=m(Z,z,C);s!==U&&(s=U,d(s.object)),W=_(M,Z,z,F),W&&b(M,Z,z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||l)&&(l=!1,w(M,C,z,Z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function u(){return i.createVertexArray()}function d(M){return i.bindVertexArray(M)}function p(M){return i.deleteVertexArray(M)}function m(M,C,z){let Z=z.wireframe===!0,F=r[M.id];F===void 0&&(F={},r[M.id]=F);let W=F[C.id];W===void 0&&(W={},F[C.id]=W);let U=W[Z];return U===void 0&&(U=x(u()),W[Z]=U),U}function x(M){let C=[],z=[],Z=[];for(let F=0;F<e;F++)C[F]=0,z[F]=0,Z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:Z,object:M,attributes:{},index:null}}function _(M,C,z,Z){let F=s.attributes,W=C.attributes,U=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=F[G],wt=W[G];if(wt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;U++}return s.attributesNum!==U||s.index!==Z}function b(M,C,z,Z){let F={},W=C.attributes,U=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=W[G];mt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),F[G]=wt,U++}s.attributes=F,s.attributesNum=U,s.index=Z}function T(){let M=s.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function y(M){g(M,0)}function g(M,C){let z=s.newAttributes,Z=s.enabledAttributes,F=s.attributeDivisors;z[M]=1,Z[M]===0&&(i.enableVertexAttribArray(M),Z[M]=1),F[M]!==C&&(i.vertexAttribDivisor(M,C),F[M]=C)}function I(){let M=s.newAttributes,C=s.enabledAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]!==M[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function P(M,C,z,Z,F,W,U){U===!0?i.vertexAttribIPointer(M,C,z,F,W):i.vertexAttribPointer(M,C,z,Z,F,W)}function w(M,C,z,Z){T();let F=Z.attributes,W=z.getAttributes(),U=C.defaultAttributeValues;for(let j in W){let G=W[j];if(G.location>=0){let tt=F[j];if(tt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){let mt=tt.normalized,wt=tt.itemSize,Pt=t.get(tt);if(Pt===void 0)continue;let Dt=Pt.buffer,St=Pt.type,Xt=Pt.bytesPerElement,X=St===i.INT||St===i.UNSIGNED_INT||tt.gpuType===_l;if(tt.isInterleavedBufferAttribute){let nt=tt.data,ut=nt.stride,Mt=tt.offset;if(nt.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)g(G.location+Et,nt.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Et=0;Et<G.locationSize;Et++)y(G.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Et=0;Et<G.locationSize;Et++)P(G.location+Et,wt/G.locationSize,St,mt,ut*Xt,(Mt+wt/G.locationSize*Et)*Xt,X)}else{if(tt.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let nt=0;nt<G.locationSize;nt++)y(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let nt=0;nt<G.locationSize;nt++)P(G.location+nt,wt/G.locationSize,St,mt,wt*Xt,wt/G.locationSize*nt*Xt,X)}}else if(U!==void 0){let mt=U[j];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(G.location,mt);break;case 3:i.vertexAttrib3fv(G.location,mt);break;case 4:i.vertexAttrib4fv(G.location,mt);break;default:i.vertexAttrib1fv(G.location,mt)}}}}I()}function O(){V();for(let M in r){let C=r[M];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M]}}function k(M){if(r[M.id]===void 0)return;let C=r[M.id];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M.id]}function N(M){for(let C in r){let z=r[C];if(z[M.id]===void 0)continue;let Z=z[M.id];for(let F in Z)p(Z[F].object),delete Z[F];delete z[M.id]}}function V(){S(),l=!0,s!==a&&(s=a,d(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:V,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:k,releaseStatesOfProgram:N,initAttributes:T,enableAttribute:y,disableUnusedAttributes:I}}function wy(i,t,e){let r;function a(d){r=d}function s(d,p){i.drawArrays(r,d,p),e.update(p,r,1)}function l(d,p,m){m!==0&&(i.drawArraysInstanced(r,d,p,m),e.update(p,r,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,p,0,m);let _=0;for(let b=0;b<m;b++)_+=p[b];e.update(_,r,1)}function u(d,p,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<d.length;b++)l(d[b],p[b],x[b]);else{_.multiDrawArraysInstancedWEBGL(r,d,0,p,0,x,0,m);let b=0;for(let T=0;T<m;T++)b+=p[T]*x[T];e.update(b,r,1)}}this.setMode=a,this.render=s,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function My(i,t,e,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function l(N){return!(N!==Wn&&r.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){let V=N===Ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ri&&r.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==gi&&!V)}function u(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=u(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let m=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=b>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:O,maxSamples:k}}function Sy(i){let t=this,e=null,r=0,a=!1,s=!1,l=new zn,h=new de,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let _=m.length!==0||x||r!==0||a;return a=x,r=m.length,_},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,x){e=p(m,x,0)},this.setState=function(m,x,_){let b=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,g=i.get(m);if(!a||b===null||b.length===0||s&&!y)s?p(null):d();else{let I=s?0:r,P=I*4,w=g.clippingState||null;u.value=w,w=p(b,x,P,_);for(let O=0;O!==P;++O)w[O]=e[O];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,x,_,b){let T=m!==null?m.length:0,y=null;if(T!==0){if(y=u.value,b!==!0||y===null){let g=_+T*4,I=x.matrixWorldInverse;h.getNormalMatrix(I),(y===null||y.length<g)&&(y=new Float32Array(g));for(let P=0,w=_;P!==T;++P,w+=4)l.copy(m[P]).applyMatrix4(I,h),l.normal.toArray(y,w),y[w+3]=l.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function Ty(i){let t=new WeakMap;function e(l,h){return h===ml?l.mapping=Fr:h===gl&&(l.mapping=Br),l}function r(l){if(l&&l.isTexture){let h=l.mapping;if(h===ml||h===gl)if(t.has(l)){let u=t.get(l).texture;return e(u,l.mapping)}else{let u=l.image;if(u&&u.height>0){let d=new Ys(u.height);return d.fromEquirectangularTexture(i,l),t.set(l,d),l.addEventListener("dispose",a),e(d.texture,l.mapping)}else return null}}return l}function a(l){let h=l.target;h.removeEventListener("dispose",a);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function s(){t=new WeakMap}return{get:r,dispose:s}}var Ia=4,_m=[.125,.215,.35,.446,.526,.582],Wr=20,ru=new Ur,vm=new ge,au=null,ou=0,su=0,lu=!1,Gr=(1+Math.sqrt(5))/2,La=1/Gr,ym=[new it(-Gr,La,0),new it(Gr,La,0),new it(-La,0,Gr),new it(La,0,Gr),new it(0,Gr,-La),new it(0,Gr,La),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],Ay=new it,nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,a=100,s={}){let{size:l=256,position:h=Ay}=s;au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,r,a,u,h),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(au,ou,su),this._renderer.xr.enabled=lu,t.scissorTest=!1,tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fr||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ea,format:Wn,colorSpace:Ir,depthBuffer:!1},a=bm(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(t,e,r);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(s)),this._blurMaterial=Cy(s,t,e)}return a}_compileMaterial(t){let e=new rn(this._lodPlanes[0],t);this._renderer.compile(e,ru)}_sceneToCubeUV(t,e,r,a,s){let u=new Sn(90,1,e,r),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(vm),m.toneMapping=Vi,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(a),m.clearDepth(),m.setRenderTarget(null));let T=new co({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),y=new rn(new ba,T),g=!1,I=t.background;I?I.isColor&&(T.color.copy(I),t.background=null,g=!0):(T.color.copy(vm),g=!0);for(let P=0;P<6;P++){let w=P%3;w===0?(u.up.set(0,d[P],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[P],s.y,s.z)):w===1?(u.up.set(0,0,d[P]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[P],s.z)):(u.up.set(0,d[P],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[P]));let O=this._cubeSize;tc(a,w*O,P>2?O:0,O,O),m.setRenderTarget(a),g&&m.render(y,u),m.render(t,u)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=_,m.autoClear=x,t.background=I}_textureToCubeUV(t,e){let r=this._renderer,a=t.mapping===Fr||t.mapping===Br;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());let s=a?this._cubemapMaterial:this._equirectMaterial,l=new rn(this._lodPlanes[0],s),h=s.uniforms;h.envMap.value=t;let u=this._cubeSize;tc(e,0,0,3*u,2*u),r.setRenderTarget(e),r.render(l,ru)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let a=this._lodPlanes.length;for(let s=1;s<a;s++){let l=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),h=ym[(a-s-1)%ym.length];this._blur(t,s-1,s,l,h)}e.autoClear=r}_blur(t,e,r,a,s){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,r,a,"latitudinal",s),this._halfBlur(l,t,r,r,a,"longitudinal",s)}_halfBlur(t,e,r,a,s,l,h){let u=this._renderer,d=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new rn(this._lodPlanes[a],d),x=d.uniforms,_=this._sizeLods[r]-1,b=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*Wr-1),T=s/b,y=isFinite(s)?1+Math.floor(p*T):Wr;y>Wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Wr}`);let g=[],I=0;for(let N=0;N<Wr;++N){let V=N/T,S=Math.exp(-V*V/2);g.push(S),N===0?I+=S:N<y&&(I+=2*S)}for(let N=0;N<g.length;N++)g[N]=g[N]/I;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=l==="latitudinal",h&&(x.poleAxis.value=h);let{_lodMax:P}=this;x.dTheta.value=b,x.mipInt.value=P-r;let w=this._sizeLods[a],O=3*w*(a>P-Ia?a-P+Ia:0),k=4*(this._cubeSize-w);tc(e,O,k,3*w,2*w),u.setRenderTarget(e),u.render(m,ru)}};function Ey(i){let t=[],e=[],r=[],a=i,s=i-Ia+1+_m.length;for(let l=0;l<s;l++){let h=Math.pow(2,a);e.push(h);let u=1/h;l>i-Ia?u=_m[l-i+Ia-1]:l===0&&(u=0),r.push(u);let d=1/(h-2),p=-d,m=1+d,x=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,b=6,T=3,y=2,g=1,I=new Float32Array(T*b*_),P=new Float32Array(y*b*_),w=new Float32Array(g*b*_);for(let k=0;k<_;k++){let N=k%3*2/3-1,V=k>2?0:-1,S=[N,V,0,N+2/3,V,0,N+2/3,V+1,0,N,V,0,N+2/3,V+1,0,N,V+1,0];I.set(S,T*b*k),P.set(x,y*b*k);let M=[k,k,k,k,k,k];w.set(M,g*b*k)}let O=new An;O.setAttribute("position",new Dn(I,T)),O.setAttribute("uv",new Dn(P,y)),O.setAttribute("faceIndex",new Dn(w,g)),t.push(O),a>Ia&&a--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function bm(i,t,e){let r=new pi(i,t,e);return r.texture.mapping=Po,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function tc(i,t,e,r,a){i.viewport.set(t,e,r,a),i.scissor.set(t,e,r,a)}function Cy(i,t,e){let r=new Float32Array(Wr),a=new it(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function wm(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Mm(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function Py(i){let t=new WeakMap,e=null;function r(h){if(h&&h.isTexture){let u=h.mapping,d=u===ml||u===gl,p=u===Fr||u===Br;if(d||p){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return e===null&&(e=new nc(i)),m=d?e.fromEquirectangular(h,m):e.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return d&&_&&_.height>0||p&&_&&a(_)?(e===null&&(e=new nc(i)),m=d?e.fromEquirectangular(h):e.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",s),m.texture):null}}}return h}function a(h){let u=0,d=6;for(let p=0;p<d;p++)h[p]!==void 0&&u++;return u===d}function s(h){let u=h.target;u.removeEventListener("dispose",s);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:l}}function Ry(i){let t={};function e(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(r)}return t[r]=a,a}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let a=e(r);return a===null&&xa("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Ly(i,t,e,r){let a={},s=new WeakMap;function l(m){let x=m.target;x.index!==null&&t.remove(x.index);for(let b in x.attributes)t.remove(x.attributes[b]);x.removeEventListener("dispose",l),delete a[x.id];let _=s.get(x);_&&(t.remove(_),s.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function h(m,x){return a[x.id]===!0||(x.addEventListener("dispose",l),a[x.id]=!0,e.memory.geometries++),x}function u(m){let x=m.attributes;for(let _ in x)t.update(x[_],i.ARRAY_BUFFER)}function d(m){let x=[],_=m.index,b=m.attributes.position,T=0;if(_!==null){let I=_.array;T=_.version;for(let P=0,w=I.length;P<w;P+=3){let O=I[P+0],k=I[P+1],N=I[P+2];x.push(O,k,k,N,N,O)}}else if(b!==void 0){let I=b.array;T=b.version;for(let P=0,w=I.length/3-1;P<w;P+=3){let O=P+0,k=P+1,N=P+2;x.push(O,k,k,N,N,O)}}else return;let y=new(Qh(x)?uo:ho)(x,1);y.version=T;let g=s.get(m);g&&t.remove(g),s.set(m,y)}function p(m){let x=s.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&d(m)}else d(m);return s.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function Iy(i,t,e){let r;function a(x){r=x}let s,l;function h(x){s=x.type,l=x.bytesPerElement}function u(x,_){i.drawElements(r,_,s,x*l),e.update(_,r,1)}function d(x,_,b){b!==0&&(i.drawElementsInstanced(r,_,s,x*l,b),e.update(_,r,b))}function p(x,_,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,s,x,0,b);let y=0;for(let g=0;g<b;g++)y+=_[g];e.update(y,r,1)}function m(x,_,b,T){if(b===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)d(x[g]/l,_[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,_,0,s,x,0,T,0,b);let g=0;for(let I=0;I<b;I++)g+=_[I]*T[I];e.update(g,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Dy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,l,h){switch(e.calls++,l){case i.TRIANGLES:e.triangles+=h*(s/3);break;case i.LINES:e.lines+=h*(s/2);break;case i.LINE_STRIP:e.lines+=h*(s-1);break;case i.LINE_LOOP:e.lines+=h*s;break;case i.POINTS:e.points+=h*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:r}}function ky(i,t,e){let r=new WeakMap,a=new Ye;function s(l,h,u){let d=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==m){let S=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",S)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],P=0;_===!0&&(P=1),b===!0&&(P=2),T===!0&&(P=3);let w=h.attributes.position.count*P,O=1;w>t.maxTextureSize&&(O=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let k=new Float32Array(w*O*4*m),N=new lo(k,w,O,m);N.type=gi,N.needsUpdate=!0;let V=P*4;for(let M=0;M<m;M++){let C=y[M],z=g[M],Z=I[M],F=w*O*4*M;for(let W=0;W<C.count;W++){let U=W*V;_===!0&&(a.fromBufferAttribute(C,W),k[F+U+0]=a.x,k[F+U+1]=a.y,k[F+U+2]=a.z,k[F+U+3]=0),b===!0&&(a.fromBufferAttribute(z,W),k[F+U+4]=a.x,k[F+U+5]=a.y,k[F+U+6]=a.z,k[F+U+7]=0),T===!0&&(a.fromBufferAttribute(Z,W),k[F+U+8]=a.x,k[F+U+9]=a.y,k[F+U+10]=a.z,k[F+U+11]=Z.itemSize===4?a.w:1)}}x={count:m,texture:N,size:new se(w,O)},r.set(h,x),h.addEventListener("dispose",S)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let _=0;for(let T=0;T<d.length;T++)_+=d[T];let b=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function Oy(i,t,e,r){let a=new WeakMap;function s(u){let d=r.render.frame,p=u.geometry,m=t.get(u,p);if(a.get(m)!==d&&(t.update(m),a.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),a.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),a.set(u,d))),u.isSkinnedMesh){let x=u.skeleton;a.get(x)!==d&&(x.update(),a.set(x,d))}return m}function l(){a=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:l}}var Vm=new Tn,Sm=new xo(1,1),Gm=new lo,Wm=new Xs,qm=new po,Tm=[],Am=[],Em=new Float32Array(16),Cm=new Float32Array(9),Pm=new Float32Array(4);function ka(i,t,e){let r=i[0];if(r<=0||r>0)return i;let a=t*e,s=Tm[a];if(s===void 0&&(s=new Float32Array(a),Tm[a]=s),t!==0){r.toArray(s,0);for(let l=1,h=0;l!==t;++l)h+=e,i[l].toArray(s,h)}return s}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,r=i.length;e<r;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,r=t.length;e<r;e++)i[e]=t[e]}function rc(i,t){let e=Am[t];e===void 0&&(e=new Int32Array(t),Am[t]=e);for(let r=0;r!==t;++r)e[r]=i.allocateTextureUnit();return e}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function zy(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,r))return;Pm.set(r),i.uniformMatrix2fv(this.addr,!1,Pm),on(e,r)}}function Hy(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,r))return;Cm.set(r),i.uniformMatrix3fv(this.addr,!1,Cm),on(e,r)}}function Vy(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,r))return;Em.set(r),i.uniformMatrix4fv(this.addr,!1,Em),on(e,r)}}function Gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Zy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function jy(i,t,e){let r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(i.uniform1i(this.addr,a),r[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Sm.compareFunction=Jh,s=Sm):s=Vm,e.setTexture2D(t||s,a)}function $y(i,t,e){let r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(i.uniform1i(this.addr,a),r[0]=a),e.setTexture3D(t||Wm,a)}function Qy(i,t,e){let r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(i.uniform1i(this.addr,a),r[0]=a),e.setTextureCube(t||qm,a)}function tb(i,t,e){let r=this.cache,a=e.allocateTextureUnit();r[0]!==a&&(i.uniform1i(this.addr,a),r[0]=a),e.setTexture2DArray(t||Gm,a)}function eb(i){switch(i){case 5126:return Ny;case 35664:return Uy;case 35665:return Fy;case 35666:return By;case 35674:return zy;case 35675:return Hy;case 35676:return Vy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return qy;case 35669:case 35673:return Xy;case 5125:return Zy;case 36294:return Yy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return tb}}function nb(i,t){i.uniform1fv(this.addr,t)}function ib(i,t){let e=ka(t,this.size,2);i.uniform2fv(this.addr,e)}function rb(i,t){let e=ka(t,this.size,3);i.uniform3fv(this.addr,e)}function ab(i,t){let e=ka(t,this.size,4);i.uniform4fv(this.addr,e)}function ob(i,t){let e=ka(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sb(i,t){let e=ka(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lb(i,t){let e=ka(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cb(i,t){i.uniform1iv(this.addr,t)}function hb(i,t){i.uniform2iv(this.addr,t)}function ub(i,t){i.uniform3iv(this.addr,t)}function db(i,t){i.uniform4iv(this.addr,t)}function fb(i,t){i.uniform1uiv(this.addr,t)}function pb(i,t){i.uniform2uiv(this.addr,t)}function mb(i,t){i.uniform3uiv(this.addr,t)}function gb(i,t){i.uniform4uiv(this.addr,t)}function xb(i,t,e){let r=this.cache,a=t.length,s=rc(e,a);an(r,s)||(i.uniform1iv(this.addr,s),on(r,s));for(let l=0;l!==a;++l)e.setTexture2D(t[l]||Vm,s[l])}function _b(i,t,e){let r=this.cache,a=t.length,s=rc(e,a);an(r,s)||(i.uniform1iv(this.addr,s),on(r,s));for(let l=0;l!==a;++l)e.setTexture3D(t[l]||Wm,s[l])}function vb(i,t,e){let r=this.cache,a=t.length,s=rc(e,a);an(r,s)||(i.uniform1iv(this.addr,s),on(r,s));for(let l=0;l!==a;++l)e.setTextureCube(t[l]||qm,s[l])}function yb(i,t,e){let r=this.cache,a=t.length,s=rc(e,a);an(r,s)||(i.uniform1iv(this.addr,s),on(r,s));for(let l=0;l!==a;++l)e.setTexture2DArray(t[l]||Gm,s[l])}function bb(i){switch(i){case 5126:return nb;case 35664:return ib;case 35665:return rb;case 35666:return ab;case 35674:return ob;case 35675:return sb;case 35676:return lb;case 5124:case 35670:return cb;case 35667:case 35671:return hb;case 35668:case 35672:return ub;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return yb}}var hu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=eb(e.type)}},uu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bb(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let a=this.seq;for(let s=0,l=a.length;s!==l;++s){let h=a[s];h.setValue(t,e[h.id],r)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Rm(i,t){i.seq.push(t),i.map[t.id]=t}function wb(i,t,e){let r=i.name,a=r.length;for(cu.lastIndex=0;;){let s=cu.exec(r),l=cu.lastIndex,h=s[1],u=s[2]==="]",d=s[3];if(u&&(h=h|0),d===void 0||d==="["&&l+2===a){Rm(e,d===void 0?new hu(h,i,t):new uu(h,i,t));break}else{let m=e.map[h];m===void 0&&(m=new du(h),Rm(e,m)),e=m}}}var Da=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=t.getActiveUniform(e,a),l=t.getUniformLocation(e,s.name);wb(s,l,this)}}setValue(t,e,r,a){let s=this.map[e];s!==void 0&&s.setValue(t,r,a)}setOptional(t,e,r){let a=e[r];a!==void 0&&this.setValue(t,r,a)}static upload(t,e,r,a){for(let s=0,l=e.length;s!==l;++s){let h=e[s],u=r[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,a)}}static seqWithValue(t,e){let r=[];for(let a=0,s=t.length;a!==s;++a){let l=t[a];l.id in e&&r.push(l)}return r}};function Lm(i,t,e){let r=i.createShader(t);return i.shaderSource(r,e),i.compileShader(r),r}var Mb=37297,Sb=0;function Tb(i,t){let e=i.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let l=a;l<s;l++){let h=l+1;r.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return r.join(`
`)}var Im=new de;function Ab(i){Se._getMatrix(Im,Se.workingColorSpace,i);let t=`mat3( ${Im.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case ao:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dm(i,t,e){let r=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(r&&s==="")return"";let l=/ERROR: 0:(\d+)/.exec(s);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+s+`

`+Tb(i.getShaderSource(t),h)}else return s}function Eb(i,t){let e=Ab(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cb(i,t){let e;switch(t){case qp:e="Linear";break;case Xp:e="Reinhard";break;case Zp:e="Cineon";break;case Yp:e="ACESFilmic";break;case Kp:e="AgX";break;case jp:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new it;function Pb(){Se.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Lb(i){let t=[];for(let e in i){let r=i[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function Ib(i,t){let e={},r=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=i.getActiveAttrib(t,a),l=s.name,h=1;s.type===i.FLOAT_MAT2&&(h=2),s.type===i.FLOAT_MAT3&&(h=3),s.type===i.FLOAT_MAT4&&(h=4),e[l]={type:s.type,location:i.getAttribLocation(t,l),locationSize:h}}return e}function Oo(i){return i!==""}function km(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Om(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(Db,Ob)}var kb=new Map;function Ob(i,t){let e=pe[t];if(e===void 0){let r=kb.get(t);if(r!==void 0)e=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var Nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(i){return i.replace(Nb,Ub)}function Ub(i,t,e,r){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Um(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fb(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Bb(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case Br:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zb(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Br&&(t="ENVMAP_MODE_REFRACTION"),t}function Hb(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gp:t="ENVMAP_BLENDING_MIX";break;case Wp:t="ENVMAP_BLENDING_ADD";break}return t}function Vb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Gb(i,t,e,r){let a=i.getContext(),s=e.defines,l=e.vertexShader,h=e.fragmentShader,u=Fb(e),d=Bb(e),p=zb(e),m=Hb(e),x=Vb(e),_=Rb(e),b=Lb(s),T=a.createProgram(),y,g,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Oo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(y=[Um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[Um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Cb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Eb("linearToOutputTexel",e.outputColorSpace),Pb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),l=fu(l),l=km(l,e),l=Om(l,e),h=fu(h),h=km(h,e),h=Om(h,e),l=Nm(l),h=Nm(h),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let P=I+y+l,w=I+g+h,O=Lm(a,a.VERTEX_SHADER,P),k=Lm(a,a.FRAGMENT_SHADER,w);a.attachShader(T,O),a.attachShader(T,k),e.index0AttributeName!==void 0?a.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function N(C){if(i.debug.checkShaderErrors){let z=a.getProgramInfoLog(T)||"",Z=a.getShaderInfoLog(O)||"",F=a.getShaderInfoLog(k)||"",W=z.trim(),U=Z.trim(),j=F.trim(),G=!0,tt=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,T,O,k);else{let mt=Dm(a,O,"vertex"),wt=Dm(a,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+mt+`
`+wt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(U===""||j==="")&&(tt=!1);tt&&(C.diagnostics={runnable:G,programLog:W,vertexShader:{log:U,prefix:y},fragmentShader:{log:j,prefix:g}})}a.deleteShader(O),a.deleteShader(k),V=new Da(a,T),S=Ib(a,T)}let V;this.getUniforms=function(){return V===void 0&&N(this),V};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(T,Mb)),M},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sb++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=k,this}var Wb=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(r),l=this._getShaderCacheForMaterial(t);return l.has(a)===!1&&(l.add(a),a.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new mu(t),e.set(t,r)),r}},mu=class{constructor(t){this.id=Wb++,this.code=t,this.usedTimes=0}};function qb(i,t,e,r,a,s,l){let h=new ya,u=new pu,d=new Set,p=[],m=a.logarithmicDepthBuffer,x=a.vertexTextures,_=a.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(S){return d.add(S),S===0?"uv":`uv${S}`}function y(S,M,C,z,Z){let F=z.fog,W=Z.geometry,U=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),G=j&&j.mapping===Po?j.image.height:null,tt=b[S.type];S.precision!==null&&(_=a.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=mt!==void 0?mt.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let Dt,St,Xt,X;if(tt){let ce=xi[tt];Dt=ce.vertexShader,St=ce.fragmentShader}else Dt=S.vertexShader,St=S.fragmentShader,u.update(S),Xt=u.getVertexShaderID(S),X=u.getFragmentShaderID(S);let nt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Mt=Z.isInstancedMesh===!0,Et=Z.isBatchedMesh===!0,jt=!!S.map,me=!!S.matcap,H=!!j,oe=!!S.aoMap,Ot=!!S.lightMap,Vt=!!S.bumpMap,Ft=!!S.normalMap,fe=!!S.displacementMap,Bt=!!S.emissiveMap,le=!!S.metalnessMap,We=!!S.roughnessMap,Ue=S.anisotropy>0,B=S.clearcoat>0,E=S.dispersion>0,et=S.iridescence>0,ht=S.sheen>0,xt=S.transmission>0,ct=Ue&&!!S.anisotropyMap,Zt=B&&!!S.clearcoatMap,Tt=B&&!!S.clearcoatNormalMap,Gt=B&&!!S.clearcoatRoughnessMap,Wt=et&&!!S.iridescenceMap,yt=et&&!!S.iridescenceThicknessMap,Rt=ht&&!!S.sheenColorMap,$t=ht&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Ct=!!S.specularColorMap,J=!!S.specularIntensityMap,D=xt&&!!S.transmissionMap,rt=xt&&!!S.thicknessMap,ft=!!S.gradientMap,_t=!!S.alphaMap,pt=S.alphaTest>0,at=!!S.alphaHash,vt=!!S.extensions,zt=Vi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(zt=i.toneMapping);let Qt={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:St,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Et,batchingColor:Et&&Z._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&Z.instanceColor!==null,instancingMorph:Mt&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ir,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:me,envMap:H,envMapMode:H&&j.mapping,envMapCubeUVHeight:G,aoMap:oe,lightMap:Ot,bumpMap:Vt,normalMap:Ft,displacementMap:x&&fe,emissiveMap:Bt,normalMapObjectSpace:Ft&&S.normalMapType===em,normalMapTangentSpace:Ft&&S.normalMapType===$l,metalnessMap:le,roughnessMap:We,anisotropy:Ue,anisotropyMap:ct,clearcoat:B,clearcoatMap:Zt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:ht,sheenColorMap:Rt,sheenRoughnessMap:$t,specularMap:Jt,specularColorMap:Ct,specularIntensityMap:J,transmission:xt,transmissionMap:D,thicknessMap:rt,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Rr&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:pt,alphaHash:at,combine:S.combine,mapUv:jt&&T(S.map.channel),aoMapUv:oe&&T(S.aoMap.channel),lightMapUv:Ot&&T(S.lightMap.channel),bumpMapUv:Vt&&T(S.bumpMap.channel),normalMapUv:Ft&&T(S.normalMap.channel),displacementMapUv:fe&&T(S.displacementMap.channel),emissiveMapUv:Bt&&T(S.emissiveMap.channel),metalnessMapUv:le&&T(S.metalnessMap.channel),roughnessMapUv:We&&T(S.roughnessMap.channel),anisotropyMapUv:ct&&T(S.anisotropyMap.channel),clearcoatMapUv:Zt&&T(S.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&T(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&T(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&T(S.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&T(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&T(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&T(S.sheenRoughnessMap.channel),specularMapUv:Jt&&T(S.specularMap.channel),specularColorMapUv:Ct&&T(S.specularColorMap.channel),specularIntensityMapUv:J&&T(S.specularIntensityMap.channel),transmissionMapUv:D&&T(S.transmissionMap.channel),thicknessMapUv:rt&&T(S.thicknessMap.channel),alphaMapUv:_t&&T(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ft||Ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(jt||_t),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ut,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Ce,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Et)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qt.vertexUv1s=d.has(1),Qt.vertexUv2s=d.has(2),Qt.vertexUv3s=d.has(3),d.clear(),Qt}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(I(M,S),P(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function I(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function P(S,M){h.disableAll(),M.supportsVertexTextures&&h.enable(0),M.instancing&&h.enable(1),M.instancingColor&&h.enable(2),M.instancingMorph&&h.enable(3),M.matcap&&h.enable(4),M.envMap&&h.enable(5),M.normalMapObjectSpace&&h.enable(6),M.normalMapTangentSpace&&h.enable(7),M.clearcoat&&h.enable(8),M.iridescence&&h.enable(9),M.alphaTest&&h.enable(10),M.vertexColors&&h.enable(11),M.vertexAlphas&&h.enable(12),M.vertexUv1s&&h.enable(13),M.vertexUv2s&&h.enable(14),M.vertexUv3s&&h.enable(15),M.vertexTangents&&h.enable(16),M.anisotropy&&h.enable(17),M.alphaHash&&h.enable(18),M.batching&&h.enable(19),M.dispersion&&h.enable(20),M.batchingColor&&h.enable(21),M.gradientMap&&h.enable(22),S.push(h.mask),h.disableAll(),M.fog&&h.enable(0),M.useFog&&h.enable(1),M.flatShading&&h.enable(2),M.logarithmicDepthBuffer&&h.enable(3),M.reversedDepthBuffer&&h.enable(4),M.skinning&&h.enable(5),M.morphTargets&&h.enable(6),M.morphNormals&&h.enable(7),M.morphColors&&h.enable(8),M.premultipliedAlpha&&h.enable(9),M.shadowMapEnabled&&h.enable(10),M.doubleSided&&h.enable(11),M.flipSided&&h.enable(12),M.useDepthPacking&&h.enable(13),M.dithering&&h.enable(14),M.transmission&&h.enable(15),M.sheen&&h.enable(16),M.opaque&&h.enable(17),M.pointsUvs&&h.enable(18),M.decodeVideoTexture&&h.enable(19),M.decodeVideoTextureEmissive&&h.enable(20),M.alphaToCoverage&&h.enable(21),S.push(h.mask)}function w(S){let M=b[S.type],C;if(M){let z=xi[M];C=dm.clone(z.uniforms)}else C=S.uniforms;return C}function O(S,M){let C;for(let z=0,Z=p.length;z<Z;z++){let F=p[z];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Gb(i,M,S,s),p.push(C)),C}function k(S){if(--S.usedTimes===0){let M=p.indexOf(S);p[M]=p[p.length-1],p.pop(),S.destroy()}}function N(S){u.remove(S)}function V(){u.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:O,releaseProgram:k,releaseShaderCache:N,programs:p,dispose:V}}function Xb(){let i=new WeakMap;function t(l){return i.has(l)}function e(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function r(l){i.delete(l)}function a(l,h,u){i.get(l)[h]=u}function s(){i=new WeakMap}return{has:t,get:e,remove:r,update:a,dispose:s}}function Zb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bm(){let i=[],t=0,e=[],r=[],a=[];function s(){t=0,e.length=0,r.length=0,a.length=0}function l(m,x,_,b,T,y){let g=i[t];return g===void 0?(g={id:m.id,object:m,geometry:x,material:_,groupOrder:b,renderOrder:m.renderOrder,z:T,group:y},i[t]=g):(g.id=m.id,g.object=m,g.geometry=x,g.material=_,g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=T,g.group=y),t++,g}function h(m,x,_,b,T,y){let g=l(m,x,_,b,T,y);_.transmission>0?r.push(g):_.transparent===!0?a.push(g):e.push(g)}function u(m,x,_,b,T,y){let g=l(m,x,_,b,T,y);_.transmission>0?r.unshift(g):_.transparent===!0?a.unshift(g):e.unshift(g)}function d(m,x){e.length>1&&e.sort(m||Zb),r.length>1&&r.sort(x||Fm),a.length>1&&a.sort(x||Fm)}function p(){for(let m=t,x=i.length;m<x;m++){let _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:r,transparent:a,init:s,push:h,unshift:u,finish:p,sort:d}}function Yb(){let i=new WeakMap;function t(r,a){let s=i.get(r),l;return s===void 0?(l=new Bm,i.set(r,[l])):a>=s.length?(l=new Bm,s.push(l)):l=s[a],l}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new ge};break;case"SpotLight":e={position:new it,direction:new it,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Kb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jb=0;function $b(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qb(i){let t=new Jb,e=Kb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new it);let a=new it,s=new ze,l=new ze;function h(d){let p=0,m=0,x=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let _=0,b=0,T=0,y=0,g=0,I=0,P=0,w=0,O=0,k=0,N=0;d.sort($b);for(let S=0,M=d.length;S<M;S++){let C=d[S],z=C.color,Z=C.intensity,F=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)p+=z.r*Z,m+=z.g*Z,x+=z.b*Z;else if(C.isLightProbe){for(let U=0;U<9;U++)r.probe[U].addScaledVector(C.sh.coefficients[U],Z);N++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.directionalShadow[_]=G,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=C.shadow.matrix,I++}r.directional[_]=U,_++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(z).multiplyScalar(Z),U.distance=F,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,r.spot[T]=U;let j=C.shadow;if(C.map&&(r.spotLightMap[O]=C.map,O++,j.updateMatrices(C),C.castShadow&&k++),r.spotLightMatrix[T]=j.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.spotShadow[T]=G,r.spotShadowMap[T]=W,w++}T++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(z).multiplyScalar(Z),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),r.rectArea[y]=U,y++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,r.pointShadow[b]=G,r.pointShadowMap[b]=W,r.pointShadowMatrix[b]=C.shadow.matrix,P++}r.point[b]=U,b++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(Z),U.groundColor.copy(C.groundColor).multiplyScalar(Z),r.hemi[g]=U,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=x;let V=r.hash;(V.directionalLength!==_||V.pointLength!==b||V.spotLength!==T||V.rectAreaLength!==y||V.hemiLength!==g||V.numDirectionalShadows!==I||V.numPointShadows!==P||V.numSpotShadows!==w||V.numSpotMaps!==O||V.numLightProbes!==N)&&(r.directional.length=_,r.spot.length=T,r.rectArea.length=y,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=w+O-k,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=N,V.directionalLength=_,V.pointLength=b,V.spotLength=T,V.rectAreaLength=y,V.hemiLength=g,V.numDirectionalShadows=I,V.numPointShadows=P,V.numSpotShadows=w,V.numSpotMaps=O,V.numLightProbes=N,r.version=jb++)}function u(d,p){let m=0,x=0,_=0,b=0,T=0,y=p.matrixWorldInverse;for(let g=0,I=d.length;g<I;g++){let P=d[g];if(P.isDirectionalLight){let w=r.directional[m];w.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(y),m++}else if(P.isSpotLight){let w=r.spot[_];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(y),_++}else if(P.isRectAreaLight){let w=r.rectArea[b];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),l.identity(),s.copy(P.matrixWorld),s.premultiply(y),l.extractRotation(s),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(l),w.halfHeight.applyMatrix4(l),b++}else if(P.isPointLight){let w=r.point[x];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){let w=r.hemi[T];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(y),T++}}}return{setup:h,setupView:u,state:r}}function zm(i){let t=new Qb(i),e=[],r=[];function a(p){d.camera=p,e.length=0,r.length=0}function s(p){e.push(p)}function l(p){r.push(p)}function h(){t.setup(e)}function u(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:s,pushShadow:l}}function t1(i){let t=new WeakMap;function e(a,s=0){let l=t.get(a),h;return l===void 0?(h=new zm(i),t.set(a,[h])):s>=l.length?(h=new zm(i),l.push(h)):h=l[s],h}function r(){t=new WeakMap}return{get:e,dispose:r}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;function i1(i,t,e){let r=new Ma,a=new se,s=new se,l=new Ye,h=new Js({depthPacking:tm}),u=new Ks,d={},p=e.maxTextureSize,m={[Fi]:bn,[bn]:Fi,[dn]:dn},x=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let b=new An;b.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new rn(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let g=this.type;this.render=function(k,N,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=g!==mi&&this.type===mi,F=g===mi&&this.type!==mi;for(let W=0,U=k.length;W<U;W++){let j=k[W],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let tt=G.getFrameExtents();if(a.multiply(tt),s.copy(G.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(s.x=Math.floor(p/tt.x),a.x=s.x*tt.x,G.mapSize.x=s.x),a.y>p&&(s.y=Math.floor(p/tt.y),a.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||Z===!0||F===!0){let wt=this.type!==mi?{minFilter:Hn,magFilter:Hn}:{};G.map!==null&&G.map.dispose(),G.map=new pi(a.x,a.y,wt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let mt=G.getViewportCount();for(let wt=0;wt<mt;wt++){let Pt=G.getViewport(wt);l.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),z.viewport(l),G.updateMatrices(j,wt),r=G.getFrustum(),w(N,V,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===mi&&I(G,V),G.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(S,M,C)};function I(k,N){let V=t.update(T);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,_.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new pi(a.x,a.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(N,null,V,x,T,null),_.uniforms.shadow_pass.value=k.mapPass.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(N,null,V,_,T,null)}function P(k,N,V,S){let M=null,C=V.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(C!==void 0)M=C;else if(M=V.isPointLight===!0?u:h,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let z=M.uuid,Z=N.uuid,F=d[z];F===void 0&&(F={},d[z]=F);let W=F[Z];W===void 0&&(W=M.clone(),F[Z]=W,N.addEventListener("dispose",O)),M=W}if(M.visible=N.visible,M.wireframe=N.wireframe,S===mi?M.side=N.shadowSide!==null?N.shadowSide:N.side:M.side=N.shadowSide!==null?N.shadowSide:m[N.side],M.alphaMap=N.alphaMap,M.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,M.map=N.map,M.clipShadows=N.clipShadows,M.clippingPlanes=N.clippingPlanes,M.clipIntersection=N.clipIntersection,M.displacementMap=N.displacementMap,M.displacementScale=N.displacementScale,M.displacementBias=N.displacementBias,M.wireframeLinewidth=N.wireframeLinewidth,M.linewidth=N.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=V}return M}function w(k,N,V,S,M){if(k.visible===!1)return;if(k.layers.test(N.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===mi)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,k.matrixWorld);let Z=t.update(k),F=k.material;if(Array.isArray(F)){let W=Z.groups;for(let U=0,j=W.length;U<j;U++){let G=W[U],tt=F[G.materialIndex];if(tt&&tt.visible){let mt=P(k,tt,S,M);k.onBeforeShadow(i,k,N,V,Z,mt,G),i.renderBufferDirect(V,null,Z,mt,k,G),k.onAfterShadow(i,k,N,V,Z,mt,G)}}}else if(F.visible){let W=P(k,F,S,M);k.onBeforeShadow(i,k,N,V,Z,W,null),i.renderBufferDirect(V,null,Z,W,k,null),k.onAfterShadow(i,k,N,V,Z,W,null)}}let z=k.children;for(let Z=0,F=z.length;Z<F;Z++)w(z[Z],N,V,S,M)}function O(k){k.target.removeEventListener("dispose",O);for(let V in d){let S=d[V],M=k.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var r1={[sl]:ll,[cl]:dl,[hl]:fl,[Lr]:ul,[ll]:sl,[dl]:cl,[fl]:hl,[ul]:Lr};function a1(i,t){function e(){let D=!1,rt=new Ye,ft=null,_t=new Ye(0,0,0,0);return{setMask:function(pt){ft!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),ft=pt)},setLocked:function(pt){D=pt},setClear:function(pt,at,vt,zt,Qt){Qt===!0&&(pt*=zt,at*=zt,vt*=zt),rt.set(pt,at,vt,zt),_t.equals(rt)===!1&&(i.clearColor(pt,at,vt,zt),_t.copy(rt))},reset:function(){D=!1,ft=null,_t.set(-1,0,0,0)}}}function r(){let D=!1,rt=!1,ft=null,_t=null,pt=null;return{setReversed:function(at){if(rt!==at){let vt=t.get("EXT_clip_control");at?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),rt=at;let zt=pt;pt=null,this.setClear(zt)}},getReversed:function(){return rt},setTest:function(at){at?nt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(at){ft!==at&&!D&&(i.depthMask(at),ft=at)},setFunc:function(at){if(rt&&(at=r1[at]),_t!==at){switch(at){case sl:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=at}},setLocked:function(at){D=at},setClear:function(at){pt!==at&&(rt&&(at=1-at),i.clearDepth(at),pt=at)},reset:function(){D=!1,ft=null,_t=null,pt=null,rt=!1}}}function a(){let D=!1,rt=null,ft=null,_t=null,pt=null,at=null,vt=null,zt=null,Qt=null;return{setTest:function(ce){D||(ce?nt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!D&&(i.stencilMask(ce),rt=ce)},setFunc:function(ce,ke,en){(ft!==ce||_t!==ke||pt!==en)&&(i.stencilFunc(ce,ke,en),ft=ce,_t=ke,pt=en)},setOp:function(ce,ke,en){(at!==ce||vt!==ke||zt!==en)&&(i.stencilOp(ce,ke,en),at=ce,vt=ke,zt=en)},setLocked:function(ce){D=ce},setClear:function(ce){Qt!==ce&&(i.clearStencil(ce),Qt=ce)},reset:function(){D=!1,rt=null,ft=null,_t=null,pt=null,at=null,vt=null,zt=null,Qt=null}}}let s=new e,l=new r,h=new a,u=new WeakMap,d=new WeakMap,p={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,N=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=j>=2);let tt=null,mt={},wt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Dt=new Ye().fromArray(wt),St=new Ye().fromArray(Pt);function Xt(D,rt,ft,_t){let pt=new Uint8Array(4),at=i.createTexture();i.bindTexture(D,at),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<ft;vt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(rt+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return at}let X={};X[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),l.setClear(1),h.setClear(0),nt(i.DEPTH_TEST),l.setFunc(Lr),Vt(!1),Ft(Oh),nt(i.CULL_FACE),oe(Hi);function nt(D){p[D]!==!0&&(i.enable(D),p[D]=!0)}function ut(D){p[D]!==!1&&(i.disable(D),p[D]=!1)}function Mt(D,rt){return m[D]!==rt?(i.bindFramebuffer(D,rt),m[D]=rt,D===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=rt),D===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(D,rt){let ft=_,_t=!1;if(D){ft=x.get(rt),ft===void 0&&(ft=[],x.set(rt,ft));let pt=D.textures;if(ft.length!==pt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let at=0,vt=pt.length;at<vt;at++)ft[at]=i.COLOR_ATTACHMENT0+at;ft.length=pt.length,_t=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ft)}function jt(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let me={[ir]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};me[Cp]=i.MIN,me[Pp]=i.MAX;let H={[Rp]:i.ZERO,[Lp]:i.ONE,[Ip]:i.SRC_COLOR,[Bs]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Dp]:i.ONE_MINUS_SRC_COLOR,[zs]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(D,rt,ft,_t,pt,at,vt,zt,Qt,ce){if(D===Hi){T===!0&&(ut(i.BLEND),T=!1);return}if(T===!1&&(nt(i.BLEND),T=!0),D!==Tp){if(D!==y||ce!==S){if((g!==ir||w!==ir)&&(i.blendEquation(i.FUNC_ADD),g=ir,w=ir),ce)switch(D){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}I=null,P=null,O=null,k=null,N.set(0,0,0),V=0,y=D,S=ce}return}pt=pt||rt,at=at||ft,vt=vt||_t,(rt!==g||pt!==w)&&(i.blendEquationSeparate(me[rt],me[pt]),g=rt,w=pt),(ft!==I||_t!==P||at!==O||vt!==k)&&(i.blendFuncSeparate(H[ft],H[_t],H[at],H[vt]),I=ft,P=_t,O=at,k=vt),(zt.equals(N)===!1||Qt!==V)&&(i.blendColor(zt.r,zt.g,zt.b,Qt),N.copy(zt),V=Qt),y=D,S=!1}function Ot(D,rt){D.side===dn?ut(i.CULL_FACE):nt(i.CULL_FACE);let ft=D.side===bn;rt&&(ft=!ft),Vt(ft),D.blending===Rr&&D.transparent===!1?oe(Hi):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),s.setMask(D.colorWrite);let _t=D.stencilWrite;h.setTest(_t),_t&&(h.setMask(D.stencilWriteMask),h.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),h.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Ft(D){D!==wp?(nt(i.CULL_FACE),D!==C&&(D===Oh?i.cullFace(i.BACK):D===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),C=D}function fe(D){D!==z&&(U&&i.lineWidth(D),z=D)}function Bt(D,rt,ft){D?(nt(i.POLYGON_OFFSET_FILL),(Z!==rt||F!==ft)&&(i.polygonOffset(rt,ft),Z=rt,F=ft)):ut(i.POLYGON_OFFSET_FILL)}function le(D){D?nt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function We(D){D===void 0&&(D=i.TEXTURE0+W-1),tt!==D&&(i.activeTexture(D),tt=D)}function Ue(D,rt,ft){ft===void 0&&(tt===null?ft=i.TEXTURE0+W-1:ft=tt);let _t=mt[ft];_t===void 0&&(_t={type:void 0,texture:void 0},mt[ft]=_t),(_t.type!==D||_t.texture!==rt)&&(tt!==ft&&(i.activeTexture(ft),tt=ft),i.bindTexture(D,rt||X[D]),_t.type=D,_t.texture=rt)}function B(){let D=mt[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){Dt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Dt.copy(D))}function $t(D){St.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function Jt(D,rt){let ft=d.get(rt);ft===void 0&&(ft=new WeakMap,d.set(rt,ft));let _t=ft.get(D);_t===void 0&&(_t=i.getUniformBlockIndex(rt,D.name),ft.set(D,_t))}function Ct(D,rt){let _t=d.get(rt).get(D);u.get(rt)!==_t&&(i.uniformBlockBinding(rt,_t,D.__bindingPointIndex),u.set(rt,_t))}function J(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},tt=null,mt={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,N=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,Dt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),s.reset(),l.reset(),h.reset()}return{buffers:{color:s,depth:l,stencil:h},enable:nt,disable:ut,bindFramebuffer:Mt,drawBuffers:Et,useProgram:jt,setBlending:oe,setMaterial:Ot,setFlipSided:Vt,setCullFace:Ft,setLineWidth:fe,setPolygonOffset:Bt,setScissorTest:le,activeTexture:We,bindTexture:Ue,unbindTexture:B,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:yt,updateUBOMapping:Jt,uniformBlockBinding:Ct,texStorage2D:Tt,texStorage3D:Gt,texSubImage2D:ht,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Zt,scissor:Rt,viewport:$t,reset:J}}function o1(i,t,e,r,a,s,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new se,p=new WeakMap,m,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(B,E){return _?new OffscreenCanvas(B,E):so("canvas")}function T(B,E,et){let ht=1,xt=Ue(B);if((xt.width>et||xt.height>et)&&(ht=et/Math.max(xt.width,xt.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ct=Math.floor(ht*xt.width),Zt=Math.floor(ht*xt.height);m===void 0&&(m=b(ct,Zt));let Tt=E?b(ct,Zt):m;return Tt.width=ct,Tt.height=Zt,Tt.getContext("2d").drawImage(B,0,0,ct,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ct+"x"+Zt+")."),Tt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function y(B){return B.generateMipmaps}function g(B){i.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(B,E,et,ht,xt=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ct=E;if(E===i.RED&&(et===i.FLOAT&&(ct=i.R32F),et===i.HALF_FLOAT&&(ct=i.R16F),et===i.UNSIGNED_BYTE&&(ct=i.R8)),E===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.R8UI),et===i.UNSIGNED_SHORT&&(ct=i.R16UI),et===i.UNSIGNED_INT&&(ct=i.R32UI),et===i.BYTE&&(ct=i.R8I),et===i.SHORT&&(ct=i.R16I),et===i.INT&&(ct=i.R32I)),E===i.RG&&(et===i.FLOAT&&(ct=i.RG32F),et===i.HALF_FLOAT&&(ct=i.RG16F),et===i.UNSIGNED_BYTE&&(ct=i.RG8)),E===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RG8UI),et===i.UNSIGNED_SHORT&&(ct=i.RG16UI),et===i.UNSIGNED_INT&&(ct=i.RG32UI),et===i.BYTE&&(ct=i.RG8I),et===i.SHORT&&(ct=i.RG16I),et===i.INT&&(ct=i.RG32I)),E===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),et===i.UNSIGNED_INT&&(ct=i.RGB32UI),et===i.BYTE&&(ct=i.RGB8I),et===i.SHORT&&(ct=i.RGB16I),et===i.INT&&(ct=i.RGB32I)),E===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),et===i.UNSIGNED_INT&&(ct=i.RGBA32UI),et===i.BYTE&&(ct=i.RGBA8I),et===i.SHORT&&(ct=i.RGBA16I),et===i.INT&&(ct=i.RGBA32I)),E===i.RGB&&(et===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),E===i.RGBA){let Zt=xt?ao:Se.getTransfer(ht);et===i.FLOAT&&(ct=i.RGBA32F),et===i.HALF_FLOAT&&(ct=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ct=Zt===Ce?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(B,E){let et;return B?E===null||E===ur||E===Ca?et=i.DEPTH24_STENCIL8:E===gi?et=i.DEPTH32F_STENCIL8:E===Aa&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ur||E===Ca?et=i.DEPTH_COMPONENT24:E===gi?et=i.DEPTH_COMPONENT32F:E===Aa&&(et=i.DEPTH_COMPONENT16),et}function O(B,E){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==Hn&&B.minFilter!==ni?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function k(B){let E=B.target;E.removeEventListener("dispose",k),V(E),E.isVideoTexture&&p.delete(E)}function N(B){let E=B.target;E.removeEventListener("dispose",N),M(E)}function V(B){let E=r.get(B);if(E.__webglInit===void 0)return;let et=B.source,ht=x.get(et);if(ht){let xt=ht[E.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&S(B),Object.keys(ht).length===0&&x.delete(et)}r.remove(B)}function S(B){let E=r.get(B);i.deleteTexture(E.__webglTexture);let et=B.source,ht=x.get(et);delete ht[E.__cacheKey],l.memory.textures--}function M(B){let E=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let xt=0;xt<E.__webglFramebuffer[ht].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[ht][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[ht]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=B.textures;for(let ht=0,xt=et.length;ht<xt;ht++){let ct=r.get(et[ht]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),l.memory.textures--),r.remove(et[ht])}r.remove(B)}let C=0;function z(){C=0}function Z(){let B=C;return B>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+a.maxTextures),C+=1,B}function F(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function W(B,E){let et=r.get(B);if(B.isVideoTexture&&le(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let ht=B.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(et,B,E);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+E)}function U(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+E)}function j(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+E)}function G(B,E){let et=r.get(B);if(B.version>0&&et.__version!==B.version){nt(et,B,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+E)}let tt={[Hs]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},mt={[Hn]:i.NEAREST,[$p]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[hr]:i.LINEAR_MIPMAP_LINEAR},wt={[nm]:i.NEVER,[lm]:i.ALWAYS,[im]:i.LESS,[Jh]:i.LEQUAL,[rm]:i.EQUAL,[sm]:i.GEQUAL,[am]:i.GREATER,[om]:i.NOTEQUAL};function Pt(B,E){if(E.type===gi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ni||E.magFilter===xl||E.magFilter===Ro||E.magFilter===hr||E.minFilter===ni||E.minFilter===xl||E.minFilter===Ro||E.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,tt[E.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,mt[E.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,mt[E.minFilter]),E.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Hn||E.minFilter!==Ro&&E.minFilter!==hr||E.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(B,E){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",k));let ht=E.source,xt=x.get(ht);xt===void 0&&(xt={},x.set(ht,xt));let ct=F(E);if(ct!==B.__cacheKey){xt[ct]===void 0&&(xt[ct]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,et=!0),xt[ct].usedTimes++;let Zt=xt[B.__cacheKey];Zt!==void 0&&(xt[B.__cacheKey].usedTimes--,Zt.usedTimes===0&&S(E)),B.__cacheKey=ct,B.__webglTexture=xt[ct].texture}return et}function St(B,E,et){return Math.floor(Math.floor(B/et)/E)}function Xt(B,E,et,ht){let ct=B.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,et,ht,E.data);else{ct.sort((yt,Rt)=>yt.start-Rt.start);let Zt=0;for(let yt=1;yt<ct.length;yt++){let Rt=ct[Zt],$t=ct[yt],Jt=Rt.start+Rt.count,Ct=St($t.start,E.width,4),J=St(Rt.start,E.width,4);$t.start<=Jt+1&&Ct===J&&St($t.start+$t.count-1,E.width,4)===Ct?Rt.count=Math.max(Rt.count,$t.start+$t.count-Rt.start):(++Zt,ct[Zt]=$t)}ct.length=Zt+1;let Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Gt=i.getParameter(i.UNPACK_SKIP_PIXELS),Wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Rt=ct.length;yt<Rt;yt++){let $t=ct[yt],Jt=Math.floor($t.start/4),Ct=Math.ceil($t.count/4),J=Jt%E.width,D=Math.floor(Jt/E.width),rt=Ct,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,J,D,rt,ft,et,ht,E.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function X(B,E,et){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);let xt=Dt(B,E),ct=E.source;e.bindTexture(ht,B.__webglTexture,i.TEXTURE0+et);let Zt=r.get(ct);if(ct.version!==Zt.__version||xt===!0){e.activeTexture(i.TEXTURE0+et);let Tt=Se.getPrimaries(Se.workingColorSpace),Gt=E.colorSpace===Gi?null:Se.getPrimaries(E.colorSpace),Wt=E.colorSpace===Gi||Tt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=T(E.image,!1,a.maxTextureSize);yt=We(E,yt);let Rt=s.convert(E.format,E.colorSpace),$t=s.convert(E.type),Jt=P(E.internalFormat,Rt,$t,E.colorSpace,E.isVideoTexture);Pt(ht,E);let Ct,J=E.mipmaps,D=E.isVideoTexture!==!0,rt=Zt.__version===void 0||xt===!0,ft=ct.dataReady,_t=O(E,yt);if(E.isDepthTexture)Jt=w(E.format===Pa,E.type),rt&&(D?e.texStorage2D(i.TEXTURE_2D,1,Jt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,$t,null));else if(E.isDataTexture)if(J.length>0){D&&rt&&e.texStorage2D(i.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let pt=0,at=J.length;pt<at;pt++)Ct=J[pt],D?ft&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(i.TEXTURE_2D,pt,Jt,Ct.width,Ct.height,0,Rt,$t,Ct.data);E.generateMipmaps=!1}else D?(rt&&e.texStorage2D(i.TEXTURE_2D,_t,Jt,yt.width,yt.height),ft&&Xt(E,yt,Rt,$t)):e.texImage2D(i.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,$t,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Jt,J[0].width,J[0].height,yt.depth);for(let pt=0,at=J.length;pt<at;pt++)if(Ct=J[pt],E.format!==Wn)if(Rt!==null)if(D){if(ft)if(E.layerUpdates.size>0){let vt=iu(Ct.width,Ct.height,E.format,E.type);for(let zt of E.layerUpdates){let Qt=Ct.data.subarray(zt*vt/Ct.data.BYTES_PER_ELEMENT,(zt+1)*vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,zt,Ct.width,Ct.height,1,Rt,Qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,yt.depth,Rt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Jt,Ct.width,Ct.height,yt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,yt.depth,Rt,$t,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Jt,Ct.width,Ct.height,yt.depth,0,Rt,$t,Ct.data)}else{D&&rt&&e.texStorage2D(i.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let pt=0,at=J.length;pt<at;pt++)Ct=J[pt],E.format!==Wn?Rt!==null?D?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Jt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ft&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(i.TEXTURE_2D,pt,Jt,Ct.width,Ct.height,0,Rt,$t,Ct.data)}else if(E.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Jt,yt.width,yt.height,yt.depth),ft)if(E.layerUpdates.size>0){let pt=iu(yt.width,yt.height,E.format,E.type);for(let at of E.layerUpdates){let vt=yt.data.subarray(at*pt/yt.data.BYTES_PER_ELEMENT,(at+1)*pt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,yt.width,yt.height,1,Rt,$t,vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Rt,$t,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,Rt,$t,yt.data);else if(E.isData3DTexture)D?(rt&&e.texStorage3D(i.TEXTURE_3D,_t,Jt,yt.width,yt.height,yt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Rt,$t,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,Rt,$t,yt.data);else if(E.isFramebufferTexture){if(rt)if(D)e.texStorage2D(i.TEXTURE_2D,_t,Jt,yt.width,yt.height);else{let pt=yt.width,at=yt.height;for(let vt=0;vt<_t;vt++)e.texImage2D(i.TEXTURE_2D,vt,Jt,pt,at,0,Rt,$t,null),pt>>=1,at>>=1}}else if(J.length>0){if(D&&rt){let pt=Ue(J[0]);e.texStorage2D(i.TEXTURE_2D,_t,Jt,pt.width,pt.height)}for(let pt=0,at=J.length;pt<at;pt++)Ct=J[pt],D?ft&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt,$t,Ct):e.texImage2D(i.TEXTURE_2D,pt,Jt,Rt,$t,Ct);E.generateMipmaps=!1}else if(D){if(rt){let pt=Ue(yt);e.texStorage2D(i.TEXTURE_2D,_t,Jt,pt.width,pt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,$t,yt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Rt,$t,yt);y(E)&&g(ht),Zt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function nt(B,E,et){if(E.image.length!==6)return;let ht=Dt(B,E),xt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let ct=r.get(xt);if(xt.version!==ct.__version||ht===!0){e.activeTexture(i.TEXTURE0+et);let Zt=Se.getPrimaries(Se.workingColorSpace),Tt=E.colorSpace===Gi?null:Se.getPrimaries(E.colorSpace),Gt=E.colorSpace===Gi||Zt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let at=0;at<6;at++)!Wt&&!yt?Rt[at]=T(E.image[at],!0,a.maxCubemapSize):Rt[at]=yt?E.image[at].image:E.image[at],Rt[at]=We(E,Rt[at]);let $t=Rt[0],Jt=s.convert(E.format,E.colorSpace),Ct=s.convert(E.type),J=P(E.internalFormat,Jt,Ct,E.colorSpace),D=E.isVideoTexture!==!0,rt=ct.__version===void 0||ht===!0,ft=xt.dataReady,_t=O(E,$t);Pt(i.TEXTURE_CUBE_MAP,E);let pt;if(Wt){D&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,J,$t.width,$t.height);for(let at=0;at<6;at++){pt=Rt[at].mipmaps;for(let vt=0;vt<pt.length;vt++){let zt=pt[vt];E.format!==Wn?Jt!==null?D?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,zt.width,zt.height,Jt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,J,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,zt.width,zt.height,Jt,Ct,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,J,zt.width,zt.height,0,Jt,Ct,zt.data)}}}else{if(pt=E.mipmaps,D&&rt){pt.length>0&&_t++;let at=Ue(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,J,at.width,at.height)}for(let at=0;at<6;at++)if(yt){D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Rt[at].width,Rt[at].height,Jt,Ct,Rt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,J,Rt[at].width,Rt[at].height,0,Jt,Ct,Rt[at].data);for(let vt=0;vt<pt.length;vt++){let Qt=pt[vt].image[at].image;D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Qt.width,Qt.height,Jt,Ct,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,J,Qt.width,Qt.height,0,Jt,Ct,Qt.data)}}else{D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Jt,Ct,Rt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,J,Jt,Ct,Rt[at]);for(let vt=0;vt<pt.length;vt++){let zt=pt[vt];D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Jt,Ct,zt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,J,Jt,Ct,zt.image[at])}}}y(E)&&g(i.TEXTURE_CUBE_MAP),ct.__version=xt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function ut(B,E,et,ht,xt,ct){let Zt=s.convert(et.format,et.colorSpace),Tt=s.convert(et.type),Gt=P(et.internalFormat,Zt,Tt,et.colorSpace),Wt=r.get(E),yt=r.get(et);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){let Rt=Math.max(1,E.width>>ct),$t=Math.max(1,E.height>>ct);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,ct,Gt,Rt,$t,E.depth,0,Zt,Tt,null):e.texImage2D(xt,ct,Gt,Rt,$t,0,Zt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Bt(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,xt,yt.__webglTexture,0,fe(E)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,xt,yt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(B,E,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),E.depthBuffer){let ht=E.depthTexture,xt=ht&&ht.isDepthTexture?ht.type:null,ct=w(E.stencilBuffer,xt),Zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=fe(E);Bt(E)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,ct,E.width,E.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,B)}else{let ht=E.textures;for(let xt=0;xt<ht.length;xt++){let ct=ht[xt],Zt=s.convert(ct.format,ct.colorSpace),Tt=s.convert(ct.type),Gt=P(ct.internalFormat,Zt,Tt,ct.colorSpace),Wt=fe(E);et&&Bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Gt,E.width,E.height):Bt(E)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,Gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=r.get(E.depthTexture);ht.__renderTarget=E,(!ht.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let xt=ht.__webglTexture,ct=fe(E);if(E.depthTexture.format===ma)Bt(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(E.depthTexture.format===Pa)Bt(E)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function jt(B){let E=r.get(B),et=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let ht=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let xt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",xt)};ht.addEventListener("dispose",xt),E.__depthDisposeCallback=xt}E.__boundDepthTexture=ht}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let ht=B.texture.mipmaps;ht&&ht.length>0?Et(E.__webglFramebuffer[0],B):Et(E.__webglFramebuffer,B)}else if(et){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=i.createRenderbuffer(),Mt(E.__webglDepthbuffer[ht],B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,ct)}}else{let ht=B.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Mt(E.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(B,E,et){let ht=r.get(B);E!==void 0&&ut(ht.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&jt(B)}function H(B){let E=B.texture,et=r.get(B),ht=r.get(E);B.addEventListener("dispose",N);let xt=B.textures,ct=B.isWebGLCubeRenderTarget===!0,Zt=xt.length>1;if(Zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,l.memory.textures++),ct){et.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Tt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)et.__webglFramebuffer[Tt][Gt]=i.createFramebuffer()}else et.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)et.__webglFramebuffer[Tt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=r.get(xt[Tt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),l.memory.textures++)}if(B.samples>0&&Bt(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Tt=0;Tt<xt.length;Tt++){let Gt=xt[Tt];et.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[Tt]);let Wt=s.convert(Gt.format,Gt.colorSpace),yt=s.convert(Gt.type),Rt=P(Gt.internalFormat,Wt,yt,Gt.colorSpace,B.isXRRenderTarget===!0),$t=fe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Rt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,et.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ut(et.__webglFramebuffer[Tt][Gt],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Gt);else ut(et.__webglFramebuffer[Tt],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);y(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=xt[Tt],yt=r.get(Wt),Rt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Rt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,yt.__webglTexture),Pt(Rt,Wt),ut(et.__webglFramebuffer,B,Wt,i.COLOR_ATTACHMENT0+Tt,Rt,0),y(Wt)&&g(Rt)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ht.__webglTexture),Pt(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ut(et.__webglFramebuffer[Gt],B,E,i.COLOR_ATTACHMENT0,Tt,Gt);else ut(et.__webglFramebuffer,B,E,i.COLOR_ATTACHMENT0,Tt,0);y(E)&&g(Tt),e.unbindTexture()}B.depthBuffer&&jt(B)}function oe(B){let E=B.textures;for(let et=0,ht=E.length;et<ht;et++){let xt=E[et];if(y(xt)){let ct=I(B),Zt=r.get(xt).__webglTexture;e.bindTexture(ct,Zt),g(ct),e.unbindTexture()}}}let Ot=[],Vt=[];function Ft(B){if(B.samples>0){if(Bt(B)===!1){let E=B.textures,et=B.width,ht=B.height,xt=i.COLOR_BUFFER_BIT,ct=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=r.get(B),Tt=E.length>1;if(Tt)for(let Wt=0;Wt<E.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Gt=B.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,et,ht,0,0,et,ht,xt,i.NEAREST),u===!0&&(Ot.length=0,Vt.length=0,Ot.push(i.COLOR_ATTACHMENT0+Wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ot.push(ct),Vt.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Wt=0;Wt<E.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&u){let E=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(B){return Math.min(a.maxSamples,B.samples)}function Bt(B){let E=r.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(B){let E=l.render.frame;p.get(B)!==E&&(p.set(B,E),B.update())}function We(B,E){let et=B.colorSpace,ht=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Ir&&et!==Gi&&(Se.getTransfer(et)===Ce?(ht!==Wn||xt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function Ue(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(d.width=B.naturalWidth||B.width,d.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(d.width=B.displayWidth,d.height=B.displayHeight):(d.width=B.width,d.height=B.height),d}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=me,this.setupRenderTarget=H,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Bt}function s1(i,t){function e(r,a=Gi){let s,l=Se.getTransfer(a);if(r===ri)return i.UNSIGNED_BYTE;if(r===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hh)return i.BYTE;if(r===Vh)return i.SHORT;if(r===Aa)return i.UNSIGNED_SHORT;if(r===_l)return i.INT;if(r===ur)return i.UNSIGNED_INT;if(r===gi)return i.FLOAT;if(r===Ea)return i.HALF_FLOAT;if(r===qh)return i.ALPHA;if(r===Xh)return i.RGB;if(r===Wn)return i.RGBA;if(r===ma)return i.DEPTH_COMPONENT;if(r===Pa)return i.DEPTH_STENCIL;if(r===Zh)return i.RED;if(r===bl)return i.RED_INTEGER;if(r===Yh)return i.RG;if(r===wl)return i.RG_INTEGER;if(r===Ml)return i.RGBA_INTEGER;if(r===Lo||r===Io||r===Do||r===ko)if(l===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Do)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sl||r===Tl||r===Al||r===El)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===El)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cl||r===Pl||r===Rl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Cl||r===Pl)return l===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Rl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ll||r===Il||r===Dl||r===kl||r===Ol||r===Nl||r===Ul||r===Fl||r===Bl||r===zl||r===Hl||r===Vl||r===Gl||r===Wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Ll)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Il)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ol)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ul)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wl)return l===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ql||r===Xl||r===Zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===ql)return l===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yl||r===Jl||r===Kl||r===jl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ca?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:e}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new ii({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new Or(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends fi{constructor(t,e){super();let r=this,a=null,s=1,l=null,h="local-floor",u=1,d=null,p=null,m=null,x=null,_=null,b=null,T=typeof XRWebGLBinding<"u",y=new gu,g={},I=e.getContextAttributes(),P=null,w=null,O=[],k=[],N=new se,V=null,S=new Sn;S.viewport=new Ye;let M=new Sn;M.viewport=new Ye;let C=[S,M],z=new ol,Z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=O[X];return nt===void 0&&(nt=new wa,O[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=O[X];return nt===void 0&&(nt=new wa,O[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=O[X];return nt===void 0&&(nt=new wa,O[X]=nt),nt.getHandSpace()};function W(X){let nt=k.indexOf(X.inputSource);if(nt===-1)return;let ut=O[nt];ut!==void 0&&(ut.update(X.inputSource,X.frame,d||l),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",j);for(let X=0;X<O.length;X++){let nt=k[X];nt!==null&&(k[X]=null,O[X].disconnect(nt))}Z=null,F=null,y.reset();for(let X in g)delete g[X];t.setRenderTarget(P),_=null,x=null,m=null,a=null,w=null,Xt.stop(),r.isPresenting=!1,t.setPixelRatio(V),t.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(a,e)),m},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(P=t.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",U),a.addEventListener("inputsourceschange",j),I.xrCompatible!==!0&&await e.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(N),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Mt=null,Et=null;I.depth&&(Et=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=I.stencil?Pa:ma,Mt=I.stencil?Ca:ur);let jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};m=this.getBinding(),x=m.createProjectionLayer(jt),a.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),w=new pi(x.textureWidth,x.textureHeight,{format:Wn,type:ri,depthTexture:new xo(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{let ut={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(a,e,ut),a.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new pi(_.framebufferWidth,_.framebufferHeight,{format:Wn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await a.requestReferenceSpace(h),Xt.setContext(a),Xt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(X){for(let nt=0;nt<X.removed.length;nt++){let ut=X.removed[nt],Mt=k.indexOf(ut);Mt>=0&&(k[Mt]=null,O[Mt].disconnect(ut))}for(let nt=0;nt<X.added.length;nt++){let ut=X.added[nt],Mt=k.indexOf(ut);if(Mt===-1){for(let jt=0;jt<O.length;jt++)if(jt>=k.length){k.push(ut),Mt=jt;break}else if(k[jt]===null){k[jt]=ut,Mt=jt;break}if(Mt===-1)break}let Et=O[Mt];Et&&Et.connect(ut)}}let G=new it,tt=new it;function mt(X,nt,ut){G.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(ut.matrixWorld);let Mt=G.distanceTo(tt),Et=nt.projectionMatrix.elements,jt=ut.projectionMatrix.elements,me=Et[14]/(Et[10]-1),H=Et[14]/(Et[10]+1),oe=(Et[9]+1)/Et[5],Ot=(Et[9]-1)/Et[5],Vt=(Et[8]-1)/Et[0],Ft=(jt[8]+1)/jt[0],fe=me*Vt,Bt=me*Ft,le=Mt/(-Vt+Ft),We=le*-Vt;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(We),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Ue=me+le,B=H+le,E=fe-We,et=Bt+(Mt-We),ht=oe*H/B*Ue,xt=Ot*H/B*Ue;X.projectionMatrix.makePerspective(E,et,ht,xt,Ue,B),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let nt=X.near,ut=X.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(ut=y.depthFar)),z.near=M.near=S.near=nt,z.far=M.far=S.far=ut,(Z!==z.near||F!==z.far)&&(a.updateRenderState({depthNear:z.near,depthFar:z.far}),Z=z.near,F=z.far),z.layers.mask=X.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let Mt=X.parent,Et=z.cameras;wt(z,Mt);for(let jt=0;jt<Et.length;jt++)wt(Et[jt],Mt);Et.length===2?mt(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Pt(X,z,Mt)};function Pt(X,nt,ut){ut===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ga*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&_===null))return u},this.setFoveation=function(X){u=X,x!==null&&(x.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(X){return g[X]};let Dt=null;function St(X,nt){if(p=nt.getViewerPose(d||l),b=nt,p!==null){let ut=p.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let Mt=!1;ut.length!==z.cameras.length&&(z.cameras.length=0,Mt=!0);for(let H=0;H<ut.length;H++){let oe=ut[H],Ot=null;if(_!==null)Ot=_.getViewport(oe);else{let Ft=m.getViewSubImage(x,oe);Ot=Ft.viewport,H===0&&(t.setRenderTargetTextures(w,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(w))}let Vt=C[H];Vt===void 0&&(Vt=new Sn,Vt.layers.enable(H),Vt.viewport=new Ye,C[H]=Vt),Vt.matrix.fromArray(oe.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(oe.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),H===0&&(z.matrix.copy(Vt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Mt===!0&&z.cameras.push(Vt)}let Et=a.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){m=r.getBinding();let H=m.getDepthInformation(ut[0]);H&&H.isValid&&H.texture&&y.init(H,a.renderState)}if(Et&&Et.includes("camera-access")&&T){t.state.unbindTexture(),m=r.getBinding();for(let H=0;H<ut.length;H++){let oe=ut[H].camera;if(oe){let Ot=g[oe];Ot||(Ot=new _o,g[oe]=Ot);let Vt=m.getCameraImage(oe);Ot.sourceTexture=Vt}}}}for(let ut=0;ut<O.length;ut++){let Mt=k[ut],Et=O[ut];Mt!==null&&Et!==void 0&&Et.update(Mt,nt,d||l)}Dt&&Dt(X,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),b=null}let Xt=new Hm;Xt.setAnimationLoop(St),this.setAnimationLoop=function(X){Dt=X},this.dispose=function(){}}},Vr=new Gn,h1=new ze;function u1(i,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,tu(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function a(y,g,I,P,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),m(y,g)):g.isMeshPhongMaterial?(s(y,g),p(y,g)):g.isMeshStandardMaterial?(s(y,g),x(y,g),g.isMeshPhysicalMaterial&&_(y,g,w)):g.isMeshMatcapMaterial?(s(y,g),b(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),T(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(l(y,g),g.isLineDashedMaterial&&h(y,g)):g.isPointsMaterial?u(y,g,I,P):g.isSpriteMaterial?d(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===bn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===bn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let I=t.get(g),P=I.envMap,w=I.envMapRotation;P&&(y.envMap.value=P,Vr.copy(w),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),y.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(Vr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function l(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function h(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function u(y,g,I,P){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*I,y.scale.value=P*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,I){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){let I=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function d1(i,t,e,r){let a={},s={},l=[],h=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(I,P){let w=P.program;r.uniformBlockBinding(I,w)}function d(I,P){let w=a[I.id];w===void 0&&(b(I),w=p(I),a[I.id]=w,I.addEventListener("dispose",y));let O=P.program;r.updateUBOMapping(I,O);let k=t.render.frame;s[I.id]!==k&&(x(I),s[I.id]=k)}function p(I){let P=m();I.__bindingPointIndex=P;let w=i.createBuffer(),O=I.__size,k=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,O,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,w),w}function m(){for(let I=0;I<h;I++)if(l.indexOf(I)===-1)return l.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){let P=a[I.id],w=I.uniforms,O=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let k=0,N=w.length;k<N;k++){let V=Array.isArray(w[k])?w[k]:[w[k]];for(let S=0,M=V.length;S<M;S++){let C=V[S];if(_(C,k,S,O)===!0){let z=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],F=0;for(let W=0;W<Z.length;W++){let U=Z[W],j=T(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+F,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(I,P,w,O){let k=I.value,N=P+"_"+w;if(O[N]===void 0)return typeof k=="number"||typeof k=="boolean"?O[N]=k:O[N]=k.clone(),!0;{let V=O[N];if(typeof k=="number"||typeof k=="boolean"){if(V!==k)return O[N]=k,!0}else if(V.equals(k)===!1)return V.copy(k),!0}return!1}function b(I){let P=I.uniforms,w=0,O=16;for(let N=0,V=P.length;N<V;N++){let S=Array.isArray(P[N])?P[N]:[P[N]];for(let M=0,C=S.length;M<C;M++){let z=S[M],Z=Array.isArray(z.value)?z.value:[z.value];for(let F=0,W=Z.length;F<W;F++){let U=Z[F],j=T(U),G=w%O,tt=G%j.boundary,mt=G+tt;w+=tt,mt!==0&&O-mt<j.storage&&(w+=O-mt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=j.storage}}}let k=w%O;return k>0&&(w+=O-k),I.__size=w,I.__cache={},this}function T(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function y(I){let P=I.target;P.removeEventListener("dispose",y);let w=l.indexOf(P.__bindingPointIndex);l.splice(w,1),i.deleteBuffer(a[P.id]),delete a[P.id],delete s[P.id]}function g(){for(let I in a)i.deleteBuffer(a[I]);l=[],a={},s={}}return{bind:u,update:d,dispose:g}}var ic=class{constructor(t={}){let{canvas:e=cm(),context:r=null,depth:a=!0,stencil:s=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=l;let b=new Uint32Array(4),T=new Int32Array(4),y=null,g=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1;this._outputColorSpace=yn;let k=0,N=0,V=null,S=-1,M=null,C=new Ye,z=new Ye,Z=null,F=new ge(0),W=0,U=e.width,j=e.height,G=1,tt=null,mt=null,wt=new Ye(0,0,U,j),Pt=new Ye(0,0,U,j),Dt=!1,St=new Ma,Xt=!1,X=!1,nt=new ze,ut=new it,Mt=new Ye,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function me(){return V===null?G:1}let H=r;function oe(R,Y){return e.getContext(R,Y)}try{let R={alpha:!0,depth:a,stencil:s,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",pt,!1),H===null){let Y="webgl2";if(H=oe(Y,R),H===null)throw oe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ot,Vt,Ft,fe,Bt,le,We,Ue,B,E,et,ht,xt,ct,Zt,Tt,Gt,Wt,yt,Rt,$t,Jt,Ct,J;function D(){Ot=new Ry(H),Ot.init(),Jt=new s1(H,Ot),Vt=new My(H,Ot,t,Jt),Ft=new a1(H,Ot),Vt.reversedDepthBuffer&&x&&Ft.buffers.depth.setReversed(!0),fe=new Dy(H),Bt=new Xb,le=new o1(H,Ot,Ft,Bt,Vt,Jt,fe),We=new Ty(w),Ue=new Py(w),B=new B_(H),Ct=new by(H,B),E=new Ly(H,B,fe,Ct),et=new Oy(H,E,B,fe),yt=new ky(H,Vt,le),Tt=new Sy(Bt),ht=new qb(w,We,Ue,Ot,Vt,Ct,Tt),xt=new u1(w,Bt),ct=new Yb,Zt=new t1(Ot),Wt=new yy(w,We,Ue,Ft,et,_,u),Gt=new i1(w,et,Vt),J=new d1(H,fe,Vt,Ft),Rt=new wy(H,Ot,fe),$t=new Iy(H,Ot,fe),fe.programs=ht.programs,w.capabilities=Vt,w.extensions=Ot,w.properties=Bt,w.renderLists=ct,w.shadowMap=Gt,w.state=Ft,w.info=fe}D();let rt=new xu(w,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(U,j,!1))},this.getSize=function(R){return R.set(U,j)},this.setSize=function(R,Y,st=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,j=Y,e.width=Math.floor(R*G),e.height=Math.floor(Y*G),st===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(U*G,j*G).floor()},this.setDrawingBufferSize=function(R,Y,st){U=R,j=Y,G=st,e.width=Math.floor(R*st),e.height=Math.floor(Y*st),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(wt)},this.setViewport=function(R,Y,st,lt){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,Y,st,lt),Ft.viewport(C.copy(wt).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,Y,st,lt){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,Y,st,lt),Ft.scissor(z.copy(Pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){Ft.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,st=!0){let lt=0;if(R){let K=!1;if(V!==null){let bt=V.texture.format;K=bt===Ml||bt===wl||bt===bl}if(K){let bt=V.texture.type,It=bt===ri||bt===ur||bt===Aa||bt===Ca||bt===vl||bt===yl,Ht=Wt.getClearColor(),kt=Wt.getClearAlpha(),ne=Ht.r,re=Ht.g,Kt=Ht.b;It?(b[0]=ne,b[1]=re,b[2]=Kt,b[3]=kt,H.clearBufferuiv(H.COLOR,0,b)):(T[0]=ne,T[1]=re,T[2]=Kt,T[3]=kt,H.clearBufferiv(H.COLOR,0,T))}else lt|=H.COLOR_BUFFER_BIT}Y&&(lt|=H.DEPTH_BUFFER_BIT),st&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Wt.dispose(),ct.dispose(),Zt.dispose(),Bt.dispose(),We.dispose(),Ue.dispose(),et.dispose(),Ct.dispose(),J.dispose(),ht.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",en),rt.removeEventListener("sessionend",si),qe.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let R=fe.autoReset,Y=Gt.enabled,st=Gt.autoUpdate,lt=Gt.needsUpdate,K=Gt.type;D(),fe.autoReset=R,Gt.enabled=Y,Gt.autoUpdate=st,Gt.needsUpdate=lt,Gt.type=K}function pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){let Y=R.target;Y.removeEventListener("dispose",at),vt(Y)}function vt(R){zt(R),Bt.remove(R)}function zt(R){let Y=Bt.get(R).programs;Y!==void 0&&(Y.forEach(function(st){ht.releaseProgram(st)}),R.isShaderMaterial&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,st,lt,K,bt){Y===null&&(Y=Et);let It=K.isMesh&&K.matrixWorld.determinant()<0,Ht=es(R,Y,st,lt,K);Ft.setMaterial(lt,It);let kt=st.index,ne=1;if(lt.wireframe===!0){if(kt=E.getWireframeAttribute(st),kt===void 0)return;ne=2}let re=st.drawRange,Kt=st.attributes.position,Ut=re.start*ne,ie=(re.start+re.count)*ne;bt!==null&&(Ut=Math.max(Ut,bt.start*ne),ie=Math.min(ie,(bt.start+bt.count)*ne)),kt!==null?(Ut=Math.max(Ut,0),ie=Math.min(ie,kt.count)):Kt!=null&&(Ut=Math.max(Ut,0),ie=Math.min(ie,Kt.count));let Ie=ie-Ut;if(Ie<0||Ie===1/0)return;Ct.setup(K,lt,Ht,st,kt);let Te,ye=Rt;if(kt!==null&&(Te=B.get(kt),ye=$t,ye.setIndex(Te)),K.isMesh)lt.wireframe===!0?(Ft.setLineWidth(lt.wireframeLinewidth*me()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(K.isLine){let te=lt.linewidth;te===void 0&&(te=1),Ft.setLineWidth(te*me()),K.isLineSegments?ye.setMode(H.LINES):K.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else K.isPoints?ye.setMode(H.POINTS):K.isSprite&&ye.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)xa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let te=K._multiDrawStarts,qt=K._multiDrawCounts,ee=K._multiDrawCount,hn=kt?B.get(kt).bytesPerElement:1,Yn=Bt.get(lt).currentProgram.getUniforms();for(let Oe=0;Oe<ee;Oe++)Yn.setValue(H,"_gl_DrawID",Oe),ye.render(te[Oe]/hn,qt[Oe])}else if(K.isInstancedMesh)ye.renderInstances(Ut,Ie,K.count);else if(st.isInstancedBufferGeometry){let te=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,qt=Math.min(st.instanceCount,te);ye.renderInstances(Ut,Ie,qt)}else ye.render(Ut,Ie)};function Qt(R,Y,st){R.transparent===!0&&R.side===dn&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,Ke(R,Y,st),R.side=Fi,R.needsUpdate=!0,Ke(R,Y,st),R.side=dn):Ke(R,Y,st)}this.compile=function(R,Y,st=null){st===null&&(st=R),g=Zt.get(st),g.init(Y),P.push(g),st.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),R!==st&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let lt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let Ht=bt[It];Qt(Ht,st,K),lt.add(Ht)}else Qt(bt,st,K),lt.add(bt)}),g=P.pop(),lt},this.compileAsync=function(R,Y,st=null){let lt=this.compile(R,Y,st);return new Promise(K=>{function bt(){if(lt.forEach(function(It){Bt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){K(R);return}setTimeout(bt,10)}Ot.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ce=null;function ke(R){ce&&ce(R)}function en(){qe.stop()}function si(){qe.start()}let qe=new Hm;qe.setAnimationLoop(ke),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){ce=R,rt.setAnimationLoop(R),R===null?qe.stop():qe.start()},rt.addEventListener("sessionstart",en),rt.addEventListener("sessionend",si),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Y,V),g=Zt.get(R,P.length),g.init(Y),P.push(g),nt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),St.setFromProjectionMatrix(nt,ei,Y.reversedDepth),X=this.localClippingEnabled,Xt=Tt.init(this.clippingPlanes,X),y=ct.get(R,I.length),y.init(),I.push(y),rt.enabled===!0&&rt.isPresenting===!0){let bt=w.xr.getDepthSensingMesh();bt!==null&&Yt(bt,Y,-1/0,w.sortObjects)}Yt(R,Y,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(tt,mt),jt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,jt&&Wt.addToRenderList(y,R),this.info.render.frame++,Xt===!0&&Tt.beginShadows();let st=g.state.shadowsArray;Gt.render(st,R,Y),Xt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=y.opaque,K=y.transmissive;if(g.setupLights(),Y.isArrayCamera){let bt=Y.cameras;if(K.length>0)for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];qi(lt,K,R,kt)}jt&&Wt.render(R);for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];xr(y,R,kt,kt.viewport)}}else K.length>0&&qi(lt,K,R,Y),jt&&Wt.render(R),xr(y,R,Y);V!==null&&N===0&&(le.updateMultisampleRenderTarget(V),le.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(w,R,Y),Ct.resetDefaultState(),S=-1,M=null,P.pop(),P.length>0?(g=P[P.length-1],Xt===!0&&Tt.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function Yt(R,Y,st,lt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||St.intersectsSprite(R)){lt&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let It=et.update(R),Ht=R.material;Ht.visible&&y.push(R,It,Ht,st,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||St.intersectsObject(R))){let It=et.update(R),Ht=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Mt.copy(It.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(Ht)){let kt=It.groups;for(let ne=0,re=kt.length;ne<re;ne++){let Kt=kt[ne],Ut=Ht[Kt.materialIndex];Ut&&Ut.visible&&y.push(R,It,Ut,st,Mt.z,Kt)}}else Ht.visible&&y.push(R,It,Ht,st,Mt.z,null)}}let bt=R.children;for(let It=0,Ht=bt.length;It<Ht;It++)Yt(bt[It],Y,st,lt)}function xr(R,Y,st,lt){let K=R.opaque,bt=R.transmissive,It=R.transparent;g.setupLightsView(st),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,st),lt&&Ft.viewport(C.copy(lt)),K.length>0&&li(K,Y,st),bt.length>0&&li(bt,Y,st),It.length>0&&li(It,Y,st),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function qi(R,Y,st,lt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[lt.id]===void 0&&(g.state.transmissionRenderTarget[lt.id]=new pi(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Ea:ri,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let bt=g.state.transmissionRenderTarget[lt.id],It=lt.viewport||C;bt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let Ht=w.getRenderTarget(),kt=w.getActiveCubeFace(),ne=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(F),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),jt&&Wt.render(st);let re=w.toneMapping;w.toneMapping=Vi;let Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),g.setupLightsView(lt),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,lt),li(R,st,lt),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ie=0,Ie=Y.length;ie<Ie;ie++){let Te=Y[ie],ye=Te.object,te=Te.geometry,qt=Te.material,ee=Te.group;if(qt.side===dn&&ye.layers.test(lt.layers)){let hn=qt.side;qt.side=bn,qt.needsUpdate=!0,Xi(ye,st,lt,te,qt,ee),qt.side=hn,qt.needsUpdate=!0,Ut=!0}}Ut===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}w.setRenderTarget(Ht,kt,ne),w.setClearColor(F,W),Kt!==void 0&&(lt.viewport=Kt),w.toneMapping=re}function li(R,Y,st){let lt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,bt=R.length;K<bt;K++){let It=R[K],Ht=It.object,kt=It.geometry,ne=It.group,re=It.material;re.allowOverride===!0&&lt!==null&&(re=lt),Ht.layers.test(st.layers)&&Xi(Ht,Y,st,kt,re,ne)}}function Xi(R,Y,st,lt,K,bt){R.onBeforeRender(w,Y,st,lt,K,bt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(w,Y,st,lt,R,bt),K.transparent===!0&&K.side===dn&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,w.renderBufferDirect(st,Y,lt,K,R,bt),K.side=Fi,K.needsUpdate=!0,w.renderBufferDirect(st,Y,lt,K,R,bt),K.side=dn):w.renderBufferDirect(st,Y,lt,K,R,bt),R.onAfterRender(w,Y,st,lt,K,bt)}function Ke(R,Y,st){Y.isScene!==!0&&(Y=Et);let lt=Bt.get(R),K=g.state.lights,bt=g.state.shadowsArray,It=K.state.version,Ht=ht.getParameters(R,K.state,bt,Y,st),kt=ht.getProgramCacheKey(Ht),ne=lt.programs;lt.environment=R.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(R.isMeshStandardMaterial?Ue:We).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",at),ne=new Map,lt.programs=ne);let re=ne.get(kt);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===It)return Rn(R,Ht),re}else Ht.uniforms=ht.getUniforms(R),R.onBeforeCompile(Ht,w),re=ht.acquireProgram(Ht,kt),ne.set(kt,re),lt.uniforms=Ht.uniforms;let Kt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Tt.uniform),Rn(R,Ht),lt.needsLights=Pc(R),lt.lightsStateVersion=It,lt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=re,lt.uniformsList=null,re}function ci(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Da.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Rn(R,Y){let st=Bt.get(R);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function es(R,Y,st,lt,K){Y.isScene!==!0&&(Y=Et),le.resetTextureUnits();let bt=Y.fog,It=lt.isMeshStandardMaterial?Y.environment:null,Ht=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ir,kt=(lt.isMeshStandardMaterial?Ue:We).get(lt.envMap||It),ne=lt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,re=!!st.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!st.morphAttributes.position,Ut=!!st.morphAttributes.normal,ie=!!st.morphAttributes.color,Ie=Vi;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Te=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ye=Te!==void 0?Te.length:0,te=Bt.get(lt),qt=g.state.lights;if(Xt===!0&&(X===!0||R!==M)){let Xe=R===M&&lt.id===S;Tt.setState(lt,R,Xe)}let ee=!1;lt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==qt.state.version||te.outputColorSpace!==Ht||K.isBatchedMesh&&te.batching===!1||!K.isBatchedMesh&&te.batching===!0||K.isBatchedMesh&&te.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&te.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&te.instancing===!1||!K.isInstancedMesh&&te.instancing===!0||K.isSkinnedMesh&&te.skinning===!1||!K.isSkinnedMesh&&te.skinning===!0||K.isInstancedMesh&&te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&te.instancingMorph===!1&&K.morphTexture!==null||te.envMap!==kt||lt.fog===!0&&te.fog!==bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Tt.numPlanes||te.numIntersection!==Tt.numIntersection)||te.vertexAlphas!==ne||te.vertexTangents!==re||te.morphTargets!==Kt||te.morphNormals!==Ut||te.morphColors!==ie||te.toneMapping!==Ie||te.morphTargetsCount!==ye)&&(ee=!0):(ee=!0,te.__version=lt.version);let hn=te.currentProgram;ee===!0&&(hn=Ke(lt,Y,K));let Yn=!1,Oe=!1,_r=!1,Pe=hn.getUniforms(),je=te.uniforms;if(Ft.useProgram(hn.program)&&(Yn=!0,Oe=!0,_r=!0),lt.id!==S&&(S=lt.id,Oe=!0),Yn||M!==R){Ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pe.setValue(H,"projectionMatrix",R.projectionMatrix),Pe.setValue(H,"viewMatrix",R.matrixWorldInverse);let $e=Pe.map.cameraPosition;$e!==void 0&&$e.setValue(H,ut.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&Pe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Oe=!0,_r=!0)}if(K.isSkinnedMesh){Pe.setOptional(H,K,"bindMatrix"),Pe.setOptional(H,K,"bindMatrixInverse");let Xe=K.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Pe.setValue(H,"boneTexture",Xe.boneTexture,le))}K.isBatchedMesh&&(Pe.setOptional(H,K,"batchingTexture"),Pe.setValue(H,"batchingTexture",K._matricesTexture,le),Pe.setOptional(H,K,"batchingIdTexture"),Pe.setValue(H,"batchingIdTexture",K._indirectTexture,le),Pe.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(H,"batchingColorTexture",K._colorsTexture,le));let Me=st.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&yt.update(K,st,hn),(Oe||te.receiveShadow!==K.receiveShadow)&&(te.receiveShadow=K.receiveShadow,Pe.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(je.envMap.value=kt,je.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Y.environment!==null&&(je.envMapIntensity.value=Y.environmentIntensity),Oe&&(Pe.setValue(H,"toneMappingExposure",w.toneMappingExposure),te.needsLights&&Cc(je,_r),bt&&lt.fog===!0&&xt.refreshFogUniforms(je,bt),xt.refreshMaterialUniforms(je,lt,G,j,g.state.transmissionRenderTarget[R.id]),Da.upload(H,ci(te),je,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Da.upload(H,ci(te),je,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(H,"center",K.center),Pe.setValue(H,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(H,"normalMatrix",K.normalMatrix),Pe.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Xe=lt.uniformsGroups;for(let $e=0,Ti=Xe.length;$e<Ti;$e++){let Jn=Xe[$e];J.update(Jn,hn),J.bind(Jn,hn)}}return hn}function Cc(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Pc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Y,st){let lt=Bt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Y,Bt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:st,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let st=Bt.get(R);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0};let Rc=H.createFramebuffer();this.setRenderTarget=function(R,Y=0,st=0){V=R,k=Y,N=st;let lt=!0,K=null,bt=!1,It=!1;if(R){let kt=Bt.get(R);if(kt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(kt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(kt.__hasExternalTextures)le.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(kt.__boundDepthTexture!==Kt){if(Kt!==null&&Bt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let ne=R.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(It=!0);let re=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[Y])?K=re[Y][st]:K=re[Y],bt=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?K=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[st]:K=re,C.copy(R.viewport),z.copy(R.scissor),Z=R.scissorTest}else C.copy(wt).multiplyScalar(G).floor(),z.copy(Pt).multiplyScalar(G).floor(),Z=Dt;if(st!==0&&(K=Rc),Ft.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Ft.drawBuffers(R,K),Ft.viewport(C),Ft.scissor(z),Ft.setScissorTest(Z),bt){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,st)}else if(It){let kt=Y;for(let ne=0;ne<R.textures.length;ne++){let re=Bt.get(R.textures[ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ne,re.__webglTexture,st,kt)}}else if(R!==null&&st!==0){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,st)}S=-1},this.readRenderTargetPixels=function(R,Y,st,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);try{let ne=R.textures[Ht],re=ne.format,Kt=ne.type;if(!Vt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-lt&&st>=0&&st<=R.height-K&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,st,lt,K,Jt.convert(re),Jt.convert(Kt),bt))}finally{let ne=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,Y,st,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(Y>=0&&Y<=R.width-lt&&st>=0&&st<=R.height-K){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);let ne=R.textures[Ht],re=ne.format,Kt=ne.type;if(!Vt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,st,lt,K,Jt.convert(re),Jt.convert(Kt),0);let ie=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ie);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hm(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.deleteBuffer(Ut),H.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,st=0){let lt=Math.pow(2,-st),K=Math.floor(R.image.width*lt),bt=Math.floor(R.image.height*lt),It=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;le.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,It,Ht,K,bt),Ft.unbindTexture()};let Lc=H.createFramebuffer(),ns=H.createFramebuffer();this.copyTextureToTexture=function(R,Y,st=null,lt=null,K=0,bt=null){bt===null&&(K!==0?(xa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let It,Ht,kt,ne,re,Kt,Ut,ie,Ie,Te=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(st!==null)It=st.max.x-st.min.x,Ht=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,ne=st.min.x,re=st.min.y,Kt=st.isBox3?st.min.z:0;else{let Me=Math.pow(2,-K);It=Math.floor(Te.width*Me),Ht=Math.floor(Te.height*Me),R.isDataArrayTexture?kt=Te.depth:R.isData3DTexture?kt=Math.floor(Te.depth*Me):kt=1,ne=0,re=0,Kt=0}lt!==null?(Ut=lt.x,ie=lt.y,Ie=lt.z):(Ut=0,ie=0,Ie=0);let ye=Jt.convert(Y.format),te=Jt.convert(Y.type),qt;Y.isData3DTexture?(le.setTexture3D(Y,0),qt=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(le.setTexture2DArray(Y,0),qt=H.TEXTURE_2D_ARRAY):(le.setTexture2D(Y,0),qt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let ee=H.getParameter(H.UNPACK_ROW_LENGTH),hn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Yn=H.getParameter(H.UNPACK_SKIP_PIXELS),Oe=H.getParameter(H.UNPACK_SKIP_ROWS),_r=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ne),H.pixelStorei(H.UNPACK_SKIP_ROWS,re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Kt);let Pe=R.isDataArrayTexture||R.isData3DTexture,je=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Me=Bt.get(R),Xe=Bt.get(Y),$e=Bt.get(Me.__renderTarget),Ti=Bt.get(Xe.__renderTarget);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,$e.__webglFramebuffer),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Jn=0;Jn<kt;Jn++)Pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,K,Kt+Jn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(Y).__webglTexture,bt,Ie+Jn)),H.blitFramebuffer(ne,re,It,Ht,Ut,ie,It,Ht,H.DEPTH_BUFFER_BIT,H.NEAREST);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Bt.has(R)){let Me=Bt.get(R),Xe=Bt.get(Y);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,Lc),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,ns);for(let $e=0;$e<kt;$e++)Pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.__webglTexture,K,Kt+$e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,K),je?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,Ie+$e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xe.__webglTexture,bt),K!==0?H.blitFramebuffer(ne,re,It,Ht,Ut,ie,It,Ht,H.COLOR_BUFFER_BIT,H.NEAREST):je?H.copyTexSubImage3D(qt,bt,Ut,ie,Ie+$e,ne,re,It,Ht):H.copyTexSubImage2D(qt,bt,Ut,ie,ne,re,It,Ht);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else je?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(qt,bt,Ut,ie,Ie,It,Ht,kt,ye,te,Te.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(qt,bt,Ut,ie,Ie,It,Ht,kt,ye,Te.data):H.texSubImage3D(qt,bt,Ut,ie,Ie,It,Ht,kt,ye,te,Te):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Ut,ie,It,Ht,ye,te,Te.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Ut,ie,Te.width,Te.height,ye,Te.data):H.texSubImage2D(H.TEXTURE_2D,bt,Ut,ie,It,Ht,ye,te,Te);H.pixelStorei(H.UNPACK_ROW_LENGTH,ee),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,hn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Yn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Oe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,_r),bt===0&&Y.generateMipmaps&&H.generateMipmap(qt),Ft.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ft.unbindTexture()},this.resetState=function(){k=0,N=0,V=null,Ft.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function Xm(i,t,e){let r=[],a=[],s=[],l=new Map,h=i.width;function u(m,x,_,b,T){l.has(b)||l.set(b,new ge(b).toArray());for(let y of[m,x,_])r.push(...y),a.push(...l.get(b));s.push(T)}i.items.forEach(({kind:m,x,y:_,spaces:b},T)=>{let y=t(x,_);function g(F,W,U){return[(x+F)/h-.5,y+U/h,(_+W)/h-.5]}function I(F,W,U,j){u(F,W,U,j,T)}function P(F,W,U,j,G){I(F,U,W,G),I(F,j,U,G)}function w(F,W,U,j,G){return[g(F-j/2,W-G/2,U),g(F+j/2,W-G/2,U),g(F+j/2,W+G/2,U),g(F-j/2,W+G/2,U)]}function O(F,W,U,j,G,tt,mt,wt=mt){let Pt=w(F,W,U,j,G),Dt=w(F,W,U+tt,j,G);for(let St=0;St<4;St++){let Xt=(St+1)%4;P(Pt[St],Pt[Xt],Dt[Xt],Dt[St],mt)}P(...Dt,wt)}let{w:k,h:N}=Fn[m];if(O(0,0,-1.35,k,N,1.6,"#74604e",e===T?"#fbdd45":m==="park"?"#566568":"#d4b594"),m==="park"){for(let F=0;F<b;F++){let W=(F-2)*2.7;O(W,-2.7,.3,2,4.6,1.05,"#3b4140",["#f2f1e7","#a0b4c7","#d07954","#263d54","#fbf8ef"][(T+F)%5]),O(W,-2.7,1.36,1.86,2.4,.54,"#213c42","#c3d1ce")}for(let F=0;F<6;F++)P(...w((F-2.5)*2.7,-2.7,.3,.1,5.9),"#fff8cc");return}let V=m==="water",S=m==="stage",M=V?3.3:S?6:3.1,C=e===T?"#fff06e":V?"#25e3ce":S?"#ff9560":"#fff1d5",z=V?"#126e73":S?"#bb4727":"#c88b5e";!S&&!V&&O(0,0,.24,7.5,6.7,2.65,"#ddc19b"),V&&O(0,0,.24,3,2.4,1.5,"#007f85","#acffff"),S&&O(0,0,.24,24,15,1.2,"#593a2b","#a87045");let Z=S?3:1;for(let F=0;F<Z;F++){let W=k/Z,U=(F+.5)*W-k/2,j=w(U,0,M,W,N),G=g(U,0,M+(S?5:V?1.3:3.3));if(j.forEach((tt,mt)=>{let wt=j[(mt+1)%4],Pt=tt.map((Xt,X)=>(Xt+wt[X])*.5);mt===0||mt===2?(I(tt,G,Pt,C),I(Pt,G,wt,C)):I(tt,G,wt,S?"#ffe5b8":C);let Dt=tt.slice(),St=wt.slice();Dt[1]-=.44/h,St[1]-=.44/h,P(tt,wt,St,Dt,z)}),V||S)for(let tt of[-1,1])for(let mt of[-1,1])O(U+tt*(W/2-.35),mt*(N/2-.35),.25,.32,.32,M,"#3e554f")}if(m==="tent"&&O(0,3.4,.26,2.5,.18,2.45,"#583d31"),S||V){let F=M+(V?3:8);O(0,0,M,.24,.24,F-M,"#293633"),I(g(0,0,F),g(0,0,F-1.4),g(3,0,F-.5),V?"#47faff":"#ff502c")}});let d=new An;d.setAttribute("position",new nn(r,3)),d.setAttribute("color",new nn(a,3)),d.computeVertexNormals(),d.computeBoundingSphere();let p=new rn(d,new zi({vertexColors:!0,side:dn,flatShading:!0}));return p.userData.items=s,p}function Zm(i,t,e,r){let a=t.width;i.save(),i.scale(1/a,1/a),i.lineCap="round",i.lineWidth=2,i.strokeStyle="#fff5d3d9",i.beginPath();for(let[s,l,h,u]of t.paths)i.moveTo(s,l),i.lineTo(h,u);i.stroke();for(let[s,{kind:l,x:h,y:u}]of t.items.entries()){let d=Fn[l],p=(l==="stage"?10:l==="park"?1:5)/e.y;i.fillStyle="#1d100b68",i.fillRect(h-d.w/2-p*e.x,u-d.h/2-p*e.z,d.w,d.h),i.fillStyle=d.color,i.fillRect(h-d.w/2,u-d.h/2,d.w,d.h),r===s&&(i.strokeStyle="#feff7d",i.strokeRect(h-d.w/2-1,u-d.h/2-1,d.w+2,d.h+2))}i.restore()}function Ym(i,t){let e=new Map,[r,a,s]=i.merc,l=0,h=[],u=0,d=!1,p=0,m="",x=0,_=0;function b(){if(!d)for(;u<8&&h.length;){let w=function(O){g.done||(g.done=!0,clearTimeout(P),u--,g.ok=O,g.error=!O,!d&&(O?_++:x++,p||(p=setTimeout(()=>{p=0,d||t(!_&&!u&&!h.length&&x>0)},120)),b()))},g=h.shift();if(g.img||g.error)continue;u++;let I=g.img=new Image;I.crossOrigin="anonymous";let P=setTimeout(()=>w(!1),12500);I.onload=()=>w(!0),I.onerror=()=>w(!1),I.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/"+g.key}}function T({u:g,v:I,w:P},w){let O=Math.max(7,Math.min(19,Math.floor(Math.log2(Math.min(9.7,w/256)/(P*s))))),k=2**O,N=1/(k*s),V=(r+g*s)*k,S=(a+I*s)*k,M=P/N,C=[O,Math.floor(V),Math.floor(S),Math.ceil(V+M),Math.ceil(S+M)].join();if(m===C)return;m=C,l=O;let z=[];for(let Z=Math.floor(S);Z<S+M;Z++)for(let F=Math.floor(V);F<V+M;F++){let W=O+"/"+Z+"/"+F,U=e.get(W)||{key:W,z:O,u:(F/k-r)/s,v:(Z/k-a)/s,w:N};e.delete(W),e.set(W,U),U.img||z.push(U)}for(z.sort((Z,F)=>Math.hypot(Z.u+N/2-g-P/2,Z.v+N/2-I-P/2)-Math.hypot(F.u+N/2-g-P/2,F.v+N/2-I-P/2)),h=z;e.size>235;)e.delete(e.keys().next().value);b()}function y(g,I,P){let w=P/I.w,O=0;for(let k of Array.from(e.values()).filter(N=>N.ok).sort((N,V)=>N.z-V.z)){let N=Math.round((k.u-I.u)*w),V=Math.round((k.v-I.v)*w),S=Math.round((k.u+k.w-I.u)*w),M=Math.round((k.v+k.w-I.v)*w);N>=P||V>=P||S<=0||M<=0||(g.drawImage(k.img,N,V,S-N,M-V),k.z===l&&O++)}return{visible:O,zoom:l,loading:u+h.length,missing:[...e.values()].some(k=>k.z===l&&k.error&&k.u<I.u+I.w&&k.v<I.v+I.w&&k.u+k.w>I.u&&k.v+k.w>I.v)}}return{view:T,paint:y,retry(){m="",x=0,_=0,e.clear()},dispose(){d=!0,e.clear(),h=[],clearTimeout(p)}}}function Jm(i){let t=new Path2D,e=i.n,r=i.z;function a(s,l,h){let u=Math.min(r[s],r[l],r[h]),d=Math.max(r[s],r[l],r[h]);for(let p=Math.floor(u/10)*10+10;p<=d;p+=10){let x=function(_,b){if(r[_]<p==r[b]<p)return;let T=(p-r[_])/(r[b]-r[_]),y=(_%e*(1-T)+b%e*T)/(e-1),g=(Math.floor(_/e)*(1-T)+Math.floor(b/e)*T)/(e-1);m?t.moveTo(y,g):t.lineTo(y,g),m=!1},m=!0;x(s,l),x(l,h),x(h,s)}}for(let s=0;s<e-1;s++)for(let l=0;l<e-1;l++){let h=s*e+l;a(h,h+e,h+1),a(h+e,h+e+1,h+1)}return t}function Km(i,t,e){let r=[],a=[],s=[],l=[],h=new Path2D;function u(_,b){r.push(_.x-.5,0,_.y-.5),s.push((_.altitude-e)/i.width,b?4/i.width:-2/i.width),a.push(...b?[.91,.83,.66]:[.41,.32,.21])}for(let[_,b]of i.buildings.entries()){let T=r.length/3,y=Math.abs(b.reduce((w,[O,k],N)=>{let[V,S]=b[(N+1)%b.length];return w+O*S-V*k},0))*i.width**2/2,g=b[0];h.moveTo(...g);for(let w of b.slice(1))h.lineTo(...w);h.closePath();let I=b.map(([w,O])=>{let k=new se(w,O);return k.altitude=t(i,w,O),k}),P=Ta.triangulateShape(I,[]);if(P.length){for(let[w,O,k]of P)u(I[w],!0),u(I[k],!0),u(I[O],!0);Ta.isClockWise(I)||I.reverse(),I.forEach((w,O)=>{let k=I[(O+1)%I.length];u(w,!0),u(k,!0),u(k,!1),u(w,!0),u(k,!1),u(w,!1)}),l.push({start:T,end:r.length/3,area:y,id:_})}}let d=new An;d.setAttribute("position",new nn(r,3)),d.setAttribute("color",new nn(a,3));let p=new rn(d,new zi({vertexColors:!0,side:dn,flatShading:!0}));function m(_){let b=d.attributes.position;for(let T=0;T<b.count;T++)b.setY(T,s[2*T]*_+s[2*T+1]);b.needsUpdate=!0,d.computeVertexNormals(),d.computeBoundingSphere()}function x(_){let b=new Set(i.sites[_].hits),T=d.attributes.color;for(let{id:y,start:g,end:I}of l){let P=b.has(y);for(let w=g;w<I;w++)s[2*w+1]>0?T.setXYZ(w,...P?[1,.47,.105]:[.9,.82,.69]):T.setXYZ(w,...P?[.38,.13,.036]:[.36,.28,.2])}T.needsUpdate=!0}return{mesh:p,scale:m,tint:x,shade:h}}var jm={type:"change"},bu={type:"start"},Qm={type:"end"},ac=new Dr,$m=new zn,f1=Math.cos(70*$h.DEG2RAD),sn=new it,En=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yu=1e-6,oc=class extends Co{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:cr.ROTATE,TWO:cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new Vn,this._lastTargetPosition=new it,this._quat=new Vn().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new it,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new it,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m1.bind(this),this._onPointerDown=p1.bind(this),this._onPointerUp=g1.bind(this),this._onContextMenu=M1.bind(this),this._onMouseWheel=v1.bind(this),this._onKeyDown=y1.bind(this),this._onTouchStart=b1.bind(this),this._onTouchMove=w1.bind(this),this._onMouseDown=x1.bind(this),this._onMouseMove=_1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=T1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jm),this.update(),this.state=Re.NONE}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=En:r>Math.PI&&(r-=En),a<-Math.PI?a+=En:a>Math.PI&&(a-=En),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=l!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let h=sn.length();l=this._clampDistance(h*this._scale);let u=h-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){let h=new it(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;let d=new it(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),l=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<f1?this.object.lookAt(this.target):($m.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane($m,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yu||this._lastTargetPosition.distanceToSquared(this.target)>yu?(this.dispatchEvent(jm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let r=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;sn.copy(a).sub(this.target);let s=sn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/r.clientHeight,this.object.matrix),this._panUp(2*e*s/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),a=t-r.left,s=e-r.top,l=r.width,h=r.height;this._mouse.x=a/l*2-1,this._mouse.y=-(s/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(r,a)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(r*r+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let r=this._getSecondPointerPosition(t),a=.5*(t.pageX+r.x),s=.5*(t.pageY+r.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new se,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function p1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function m1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function g1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qm),this.state=Re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function x1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case lr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case lr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(bu)}function _1(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function v1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qm))}function y1(i){this.enabled!==!1&&this._handleKeyDown(i)}function b1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case cr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(bu)}function w1(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function M1(i){this.enabled!==!1&&i.preventDefault()}function S1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function T1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Cn=(i,t,e)=>Math.min(e,Math.max(t,i));function A1(i){return new Promise((t,e)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>t(r),r.onerror=e,r.src=i})}function wu(i){let t=document.createElement("canvas");return t.width=i,t.height=i,t}function ai(i,t,e,r=i.z){let a=i.n-1,s=Cn(t,0,1)*a,l=Cn(e,0,1)*a,h=Math.min(Math.floor(s),a-1),u=Math.min(Math.floor(l),a-1),d=s-h,p=l-u,m=u*i.n+h;return(r[m]*(1-d)+r[m+1]*d)*(1-p)+(r[m+i.n]*(1-d)+r[m+i.n+1]*d)*p}function E1(i){let t=i.n,e=i.width/(t-1),r=i.z;return r.map((a,s)=>{let l=s%t,h=Math.floor(s/t),u=l===0?0:1,d=l===t-1?0:1,p=h===0?0:1,m=h===t-1?0:1;return Math.atan(Math.hypot((r[s+d]-r[s-u])/(u+d),(r[s+t*m]-r[s-t*p])/(p+m))/e)*180/Math.PI})}var C1=["#124c56","#478673","#aebd84","#e6ce92","#df9b60","#b76144","#fff1d7"],P1=["#296657","#85ac82","#efdf99","#e8a662","#cf6247","#983c3a"];function R1(i){let t=wu(256),e=t.getContext("2d"),r=e.createLinearGradient(0,0,256,0);return i.forEach((a,s)=>r.addColorStop(s/(i.length-1),a)),e.fillStyle=r,e.fillRect(0,0,256,1),e.getImageData(0,0,256,1).data}function tg(i,t,e,r,a){let l=wu(1024),h=l.getContext("2d"),u=h.createImageData(1024,1024),d=R1(a);for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){let x=4*(m+1024*p),_=ai(i,m/1024,p/1024,t),b=4*Cn(Math.round((_-e)*255/(r-e||1)),0,255);u.data[x]=d[b],u.data[x+1]=d[b+1],u.data[x+2]=d[b+2],u.data[x+3]=255}return h.putImageData(u,0,0),l}function sc(i,t,e){let r=t.z.reduce((J,D)=>Math.min(J,D),1/0),a=t.z.reduce((J,D)=>Math.max(J,D),-1/0),s=E1(t),l=t.n,h=a-r,u=(r+a)/2,d=new mo,p=new Ur(-1,1,1,-1,.001,30),m=document.createElement("canvas");m.className="model",m.tabIndex=0,m.setAttribute("aria-label","3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate."),i.append(m);let x=m.getContext("webgl2",{alpha:!0,antialias:!0}),_=x?new ic({alpha:!0,antialias:!0,canvas:m,context:x}):null;_&&_.setPixelRatio(Math.min(window.devicePixelRatio,2));let b=new oc(p,m);b.enableDamping=!1,b.minZoom=1,b.zoomToCursor=!0,b.maxZoom=Math.min(160,t.width/95),b.maxPolarAngle=Math.PI*.38,b.minPolarAngle=.03,b.screenSpacePanning=!1,b.zoomSpeed=.85,b.panSpeed=.72;let T=1.45,y="satellite",g=e.active,I=!1,P=0,w=!1,O=wu(x&&i.clientWidth>700?2560:1792),k=O.getContext("2d",{willReadFrequently:!x}),N=new go(O);N.colorSpace=yn,N.anisotropy=x?Math.min(8,_.capabilities.getMaxAnisotropy()):1;let V=new Or(1,1,l-1,l-1);V.rotateX(-Math.PI/2);let S=new wo({map:N,roughness:1,side:dn}),M=new rn(V,S);d.add(M);let C=null,z=null,Z=-1;function F(){z&&(d.remove(z),z.geometry.dispose(),z.material.dispose(),z=null)}function W(){F(),C?.items?.length&&(z=Xm(C,(J,D)=>(ai(t,J/t.width,D/t.width)-u)*T/t.width,Z),d.add(z))}let U=Km(t,ai,u);d.add(U.mesh),U.tint(g);let j=!1,G,tt={u:0,v:0,w:1},mt,wt=!1,Pt=Ym(t,J=>{if(!(y!=="satellite"||I)){if(J){wt=!0,Ct("height");return}fe()}});function Dt(){let J=i.clientWidth,D=i.clientHeight,rt=2*p.right/p.zoom,ft=2*p.top/p.zoom,_t=b.getAzimuthalAngle(),pt=b.getPolarAngle(),at=Math.abs(Math.cos(_t)),vt=Math.abs(Math.sin(_t)),zt=ft/Math.cos(pt)+Math.tan(pt)*h*T/t.width,Qt=Math.min(1,Math.max(rt*at+zt*vt,rt*vt+zt*at)*1.08),ce=Cn(.5+b.target.x-Qt/2,0,1-Qt),ke=Cn(.5+b.target.z-Qt/2,0,1-Qt);return{u:ce,v:ke,w:Qt}}function St(){I||(tt=Dt(),y==="satellite"&&Pt.view(tt,O.width),fe())}function Xt(){let J=b.target,D=Cn(J.x,-.48,.48),rt=Cn(J.z,-.48,.48),ft=(ai(t,D+.5,rt+.5)-u)*T/t.width;p.position.x+=D-J.x,p.position.z+=rt-J.z,p.position.y+=ft-J.y,J.set(D,ft,rt),B(),clearTimeout(mt),mt=setTimeout(St,150)}let X=new An,nt=new rn(X,new zi({vertexColors:!0,side:dn,flatShading:!0}));d.add(nt);let ut=new Ao(16774364,2.05);d.add(ut,new To(16186623,16767933,1.7));let Mt=[];for(let J=0;J<l-1;J++)Mt.push(J);for(let J=0;J<l-1;J++)Mt.push(J*l+l-1);for(let J=l-1;J>0;J--)Mt.push((l-1)*l+J);for(let J=l-1;J>0;J--)Mt.push(J*l);let Et=new nn(new Float32Array(Mt.length*6*3),3),jt=new nn(new Float32Array(Mt.length*6*3),3);X.setAttribute("position",Et),X.setAttribute("color",jt);let me=t.sites.map((J,D)=>{let rt=document.createElement("button");return rt.className="flagPin flag"+D,rt.textContent=String.fromCharCode(65+D),rt.title="Select site "+rt.textContent,rt.onclick=()=>e.select(D),i.append(rt),rt}),H={height:tg(t,t.z,r,a,C1),slope:tg(t,s,0,25,P1)},oe=null,Ot=[],Vt=!1,Ft=null;function fe(){let J=O.width,D=k;D.clearRect(0,0,J,J);let rt=tt,ft=J/rt.w;if(N.repeat.set(1/rt.w,1/rt.w),N.offset.set(-rt.u/rt.w,1-(1-rt.v)/rt.w),D.imageSmoothingEnabled=y!=="cover",D.drawImage(H[y]||H.height,-rt.u*ft,-rt.v*ft,ft,ft),y==="satellite"){let at=Pt.paint(D,rt,J);e.legend(at.visible||!at.loading?"satellite":"loading",r,a,at.missing?"Partial imagery \xB7 elevation fills gaps":null,at)}if(D.save(),D.scale(ft,ft),D.translate(-rt.u,-rt.v),U.mesh.visible){let at=4/(ut.position.y*t.width);D.save(),D.translate(-ut.position.x*at,-ut.position.z*at),D.fillStyle="#1b140e75",D.fill(U.shade),D.restore()}j&&(G||=Jm(t),D.lineWidth=2/ft,D.strokeStyle=y==="satellite"?"#fff7d5a0":"#16392886",D.stroke(G)),C&&Zm(D,C,ut.position,Z),D.scale(1/J,1/J);let _t=rt.w*1.35;function pt(at,vt,zt,Qt,ce){D.save(),D.beginPath(),at.forEach(([ke,en],si)=>si===0?D.moveTo(ke*J,en*J):D.lineTo(ke*J,en*J)),D.closePath(),D.lineJoin="round",D.fillStyle=vt+zt,D.fill(),D.setLineDash(ce.map(ke=>ke*_t)),D.strokeStyle="#102925cc",D.lineWidth=(Qt+5)*_t,D.stroke(),D.lineWidth=Qt*_t,D.strokeStyle=vt,D.stroke(),D.restore()}for(let at of t.exclude)pt(at,"#ff9691","83",5,[14,10]);if(t.sites.slice(0,t.count??t.sites.length).forEach((at,vt)=>pt(at.points,t.count?["#c8edff",t.checked?"#ff9965":"#fff193","#c7ff67"][vt]:vt?"#7eefff":"#e2ff71",g===vt?"32":"17",vt===g?5.5:4,vt===g?[]:[22,14])),Ot.length){D.save(),D.beginPath(),Ot.forEach(([vt,zt],Qt)=>Qt?D.lineTo(vt*J,zt*J):D.moveTo(vt*J,zt*J)),D.strokeStyle="#173c38",D.lineWidth=10*_t,D.stroke(),D.strokeStyle="#ffffff",D.lineWidth=4*_t,D.stroke();for(let[vt,zt]of Ot)D.beginPath(),D.arc(vt*J,zt*J,11*_t,0,Math.PI*2),D.fillStyle="#fff",D.fill(),D.strokeStyle="#15392d",D.lineWidth=4*_t,D.stroke();D.restore()}D.restore(),N.needsUpdate=!0,oe=null,me.forEach((at,vt)=>at.classList.toggle("active",vt===g)),B()}function Bt(J){return(t.z[J]-u)*T/t.width}function le(J){T=J,U.scale(T),W();let D=V.attributes.position;for(let ft=0;ft<t.z.length;ft++)D.setY(ft,Bt(ft));D.needsUpdate=!0,V.computeVertexNormals(),V.computeBoundingSphere();let rt=(r-u)*T/t.width-.047;Mt.forEach((ft,_t)=>{let pt=Mt[(_t+1)%Mt.length];[ft,pt,ft,pt,pt,ft].forEach((at,vt)=>{let zt=vt===2||vt===4||vt===5;Et.setXYZ(_t*6+vt,D.getX(at),zt?rt:D.getY(at),D.getZ(at)),jt.setXYZ(_t*6+vt,...zt?[.115,.072,.044]:[.48,.328,.188])})}),Et.needsUpdate=!0,jt.needsUpdate=!0,X.computeVertexNormals(),X.computeBoundingSphere(),Xt(),B()}function We(J,D){let rt=(ai(t,J,D)-u)*T/t.width;return new it(J-.5,rt,D-.5).project(p)}function Ue(){if(I)return;P=0,p.updateMatrixWorld();let J=Dt();(J.u<tt.u-.001||J.v<tt.v-.001||J.u+J.w>tt.u+tt.w+.001||J.v+J.w>tt.v+tt.w+.001)&&(tt={u:0,v:0,w:1},fe()),e.scale(t.width*p.right*2/p.zoom/i.clientWidth),_?_.render(d,p):(oe||(oe=k.getImageData(0,0,O.width,O.height)),L1(m,V,X,p,ut,oe,tt,U.mesh,z)),me.forEach((ft,_t)=>{if(ft.hidden=!!C||_t>=(t.count??t.sites.length),ft.hidden)return;let pt=We(...t.sites[_t].center);ft.style.left=(pt.x+1)*50+"%",ft.style.top=(1-pt.y)*50+"%"});let D=new it(0,0,-1).project(p),rt=new it().project(p);e.bearing(Math.atan2((D.x-rt.x)*i.clientWidth,(D.y-rt.y)*i.clientHeight)*180/Math.PI)}function B(){!P&&!I&&(P=requestAnimationFrame(Ue))}function E(){let J=i.clientWidth,D=i.clientHeight;if(!J||!D)return;if(_)_.setSize(J,D,!1);else{let ft=Math.min(1,1580/Math.max(J,D));m.width=Math.round(J*ft),m.height=Math.round(D*ft)}let rt=Math.max(.43,.53*D/J);p.top=rt,p.bottom=-rt,p.right=rt*J/D,p.left=-p.right,p.updateProjectionMatrix(),Xt()}function et(J){let D=t.sites[g],rt=J==="focus",ft=J==="top",[_t,pt]=rt?D.center:[.5,.5],at=D.points.map(ke=>ke[0]),vt=D.points.map(ke=>ke[1]),zt=rt?Math.max(Math.max(...at)-Math.min(...at),Math.max(...vt)-Math.min(...vt))*t.width:t.footprint,Qt=Math.min(2*p.right,2*p.top),ce=Math.max(rt?210:540,zt*(rt?1.42:1.83));b.target.set(_t-.5,(ai(t,_t,pt)-u)*T/t.width,pt-.5),p.position.set(...ft?[0,3,.092]:J==="low"?[1.3,1.34,2.65]:[1.08,2.04,2.7]).add(b.target),p.zoom=J==="wide"?1.35:Cn(Qt*t.width/ce,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()}let ht=0;function xt(J=!0,D=!1){cancelAnimationFrame(ht);let ft=(D?[t.sites[g]]:t.sites.slice(0,t.count)).flatMap(Ke=>Ke.points),_t=Math.min(...ft.map(Ke=>Ke[0])),pt=Math.max(...ft.map(Ke=>Ke[0])),at=Math.min(...ft.map(Ke=>Ke[1])),vt=Math.max(...ft.map(Ke=>Ke[1])),zt=(_t+pt)/2-.5,Qt=(at+vt)/2-.5,ce=b.target.clone(),ke=p.position.clone().sub(ce),en=new it(-.69,2.42,2.7),si=p.zoom,qe=(pt-_t)*.99+(vt-at)*.25,Yt=((pt-_t)*.25+(vt-at)*.99)*.67+.012,xr=Math.min(2*p.right/(qe*1.27),2*p.top/(Yt*1.52),b.maxZoom),qi=performance.now(),li=J&&!matchMedia("(prefers-reduced-motion: reduce)").matches?960:0;function Xi(Ke){let ci=li?Cn((Ke-qi)/li,0,1):1,Rn=ci*ci*(3-2*ci);b.target.copy(ce).lerp(new it(zt,0,Qt),Rn),p.position.copy(ke).lerp(en,Rn).add(b.target),p.zoom=si+(xr-si)*Rn,p.updateProjectionMatrix(),b.update(),Xt(),ci<1?ht=requestAnimationFrame(Xi):St()}Xi(qi)}b.addEventListener("start",()=>cancelAnimationFrame(ht));function ct(){t.count?xt(!1):et("home")}function Zt(J,D=0){let rt=new sr().setFromVector3(p.position.clone().sub(b.target));rt.theta+=J,rt.phi=Cn(rt.phi+D,b.minPolarAngle,b.maxPolarAngle),p.position.setFromSpherical(rt).add(b.target),b.update(),B()}function Tt(J){p.zoom=Cn(p.zoom*J,b.minZoom,b.maxZoom),p.updateProjectionMatrix(),Xt()}function Gt(J){let D=J*Math.PI/180;ut.position.set(Math.sin(D),.87,-Math.cos(D)),fe()}let Wt=new ResizeObserver(E);Wt.observe(i),b.addEventListener("change",Xt),b.addEventListener("start",()=>w=!0),b.addEventListener("end",()=>w=!1),m.onkeydown=J=>{let D={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.16],ArrowRight:[.16]}[J.key];D&&(J.preventDefault(),Zt(...D))};let yt=new Eo;function Rt(J,D=!1){if(w||J.buttons||I)return;let rt=m.getBoundingClientRect();yt.setFromCamera({x:(J.clientX-rt.left)/rt.width*2-1,y:1-(J.clientY-rt.top)/rt.height*2},p);let ft=yt.intersectObject(M)[0];if(!ft)return e.hover();let{x:_t,y:pt}=ft.uv,[at,vt,zt]=t.merc;if(e.hover(ai(t,_t,1-pt),ai(t,_t,1-pt,s),(at+_t*zt)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(vt+(1-pt)*zt))))*180/Math.PI),D&&!Vt&&C){let Qt=z&&yt.intersectObject(z)[0];e.edit(_t*t.width,(1-pt)*t.width,Qt?z.userData.items[Qt.faceIndex]:-1);return}if(D&&Vt){if(Ot.length===1&&Math.hypot(Ot[0][0]-_t,Ot[0][1]-(1-pt))*t.width<30){e.profile("Choose a point at least 30 m from the first.");return}if(Ot.push([_t,1-pt]),fe(),Ot.length===1){e.profile("Choose the second point.");return}Vt=!1,m.classList.remove("tracing");let[Qt,ce]=Ot,ke=Math.hypot(Qt[0]-ce[0],Qt[1]-ce[1])*t.width,en=Array.from({length:101},(si,qe)=>ai(t,Qt[0]+qe/100*(ce[0]-Qt[0]),Qt[1]+qe/100*(ce[1]-Qt[1])));e.profile({dist:ke,z:en})}}let $t=0;m.onpointermove=J=>{J.timeStamp-$t>75&&($t=J.timeStamp,Rt(J))},m.onpointerleave=()=>e.hover(),m.addEventListener("pointerdown",J=>{Ft=[J.clientX,J.clientY]}),m.onclick=J=>Rt(J,!!Ft&&Math.hypot(J.clientX-Ft[0],J.clientY-Ft[1])<6);function Jt(J){Ot=[],Vt=J,m.classList.toggle("tracing",J),fe(),e.profile(J?"Choose two points on the surface.":null)}async function Ct(J){if(y=J,J==="satellite"){wt&&(wt=!1,Pt.retry()),St();return}if(fe(),H[J]){e.legend(J,r,a,wt?"Imagery unavailable. Showing elevation.":null),wt=!1;return}e.legend("loading",r,a);try{J==="cover"&&(H[J]=await A1("data:image/png;base64,"+t.cover)),!I&&y===J&&(fe(),e.legend(y,r,a))}catch{!I&&y===J&&(y="height",fe(),e.legend(y,r,a,"Imagery unavailable. Showing elevation."))}}return E(),Gt(305),le(T),ct(),Ct("satellite"),{reset:ct,frameSites:xt,showPlan(J,D=-1){C=J,Z=D,W(),fe()},grade:(J,D)=>ai(t,J,D,s),inspectVenue(){if(!C?.items?.length)return;let J=C.items[Math.max(0,Z)],D=J.x/t.width,rt=J.y/t.width;b.target.set(D-.5,(ai(t,D,rt)-u)*T/t.width,rt-.5),p.position.set(.65,1.25,2.6).add(b.target),p.zoom=Cn(2*Math.min(p.right,p.top)*t.width/135,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()},preset:et,contours(J){j=J,fe()},buildings(J){U.mesh.visible=J,fe()},measure:Jt,rotate:Zt,zoom:Tt,exaggerate:le,lighting:Gt,changeLayer:Ct,select(J){g=J,U.tint(g),fe()},dispose(){I=!0,F(),cancelAnimationFrame(ht),clearTimeout(mt),Pt.dispose(),U.mesh.geometry.dispose(),U.mesh.material.dispose(),cancelAnimationFrame(P),Wt.disconnect(),b.dispose();for(let J of[V,X,S,N,nt.material,_])J?.dispose();me.forEach(J=>J.remove()),m.remove()}}}function L1(i,t,e,r,a,s,l,h,u){let d=i.getContext("2d"),p=i.width,m=i.height,x=d.createImageData(p,m),_=new Float32Array(p*m).fill(1/0),b=a.position.clone().normalize(),T=new ze().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements;function y(g,I){let P=g.attributes.position.array,w=g.attributes.normal.array,O=g.attributes.uv?.array,k=g.index?.array,N=new Float32Array(P.length),V=new Float32Array(P.length/3);for(let M=0;M<P.length;M+=3){let C=P[M],z=P[M+1],Z=P[M+2];N[M]=(T[0]*C+T[4]*z+T[8]*Z+T[12]+1)*.5*p,N[M+1]=(1-T[1]*C-T[5]*z-T[9]*Z-T[13])*.5*m,N[M+2]=T[2]*C+T[6]*z+T[10]*Z+T[14],V[M/3]=.7+.42*Math.max(0,w[M]*b.x+w[M+1]*b.y+w[M+2]*b.z)}let S=k?k.length:P.length/3;for(let M=0;M<S;M+=3){let C=k?k[M]:M,z=k?k[M+1]:M+1,Z=k?k[M+2]:M+2,F=N[3*C],W=N[3*C+1],U=N[3*z],j=N[3*z+1],G=N[3*Z],tt=N[3*Z+1],mt=(j-tt)*(F-G)+(G-U)*(W-tt);if(Math.abs(mt)<1e-4)continue;let wt=Math.min(p-1,Math.ceil(Math.max(F,U,G))),Pt=Math.min(m-1,Math.ceil(Math.max(W,j,tt))),Dt=Math.max(0,Math.floor(Math.min(F,U,G)));for(let St=Math.max(0,Math.floor(Math.min(W,j,tt)));St<=Pt;St++)for(let Xt=Dt;Xt<=wt;Xt++){let X=((j-tt)*(Xt-G)+(G-U)*(St-tt))/mt,nt=((tt-W)*(Xt-G)+(F-G)*(St-tt))/mt,ut=1-X-nt;if(Math.min(X,nt,ut)<-1e-5)continue;let Mt=X*N[3*C+2]+nt*N[3*z+2]+ut*N[3*Z+2],Et=St*p+Xt;if(Mt>_[Et])continue;_[Et]=Mt;let jt=4*Et,me=X*V[C]+nt*V[z]+ut*V[Z];if(I){let H=Cn((X*O[C*2]+nt*O[z*2]+ut*O[Z*2]-l.u)/l.w*s.width|0,0,s.width-1),Ot=4*(Cn((1-X*O[C*2+1]-nt*O[z*2+1]-ut*O[Z*2+1]-l.v)/l.w*s.height|0,0,s.height-1)*s.width+H);x.data[jt]=s.data[Ot]*me,x.data[jt+1]=s.data[Ot+1]*me,x.data[jt+2]=s.data[Ot+2]*me}else{let H=g.attributes.color.array;for(let oe=0;oe<3;oe++)x.data[jt+oe]=Math.sqrt(X*H[C*3+oe]+nt*H[z*3+oe]+ut*H[Z*3+oe])*255*me}x.data[jt+3]=255}}}y(e,!1),y(t,!0),h.visible&&y(h.geometry,!1),u&&y(u.geometry,!1),d.putImageData(x,0,0)}var he=i=>document.getElementById(i),He=(i,t=0)=>i.toLocaleString("en-US",{maximumFractionDigits:t}),Mu=(i,t,e)=>'<button data-model="'+i+'" title="'+t+'" aria-label="'+t+'"><i data-lucide="'+e+'"></i></button>',dr=(i,t)=>'<div class="telem"><span>'+i+"</span><b>"+t+"</b></div>",Oa=(i,t)=>'<span><i style="background:'+i+'"></i>'+t+"</span>",lc="produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";function eg({studio:i,changed:t,state:e,selected:r,api:a,ink:s,onSelect:l,leave:h}){let u=he("twin"),d,p=r==="B"?1:0,m,x,_=!1,b=[],T=!1;u.hidden=!1,u.classList.toggle("studio",i),u.innerHTML=`<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><div class="float modeSwitch" aria-label="3D Studio mode"><button data-act="twin" class="${i?"":"active"}">Terrain</button><button data-act="event" class="${i?"active":""}">Event</button></div>
 <button class="float transectStart" data-model="measure"><i data-lucide="route"></i><span>Elevation profile</span></button><button class="float expandTw" data-model="expand" title="Expand scene" aria-label="Expand scene"><i data-lucide="maximize-2"></i></button><div class="float orientation"><span id="north">\u2191</span>N</div></div>
 <details class="floating cameras"><summary class="float"><i data-lucide="view"></i>Camera<i data-lucide="chevron-down"></i></summary><div class="float presets" aria-label="Camera views"><button data-model="focus"><i data-lucide="focus"></i>Site</button><button data-model="top"><i data-lucide="view"></i>Top</button><button data-model="low"><i data-lucide="mountain"></i>Low</button><button data-model="wide"><i data-lucide="globe-2"></i>Wide</button></div></details>
 <div id="groundScale"></div>
 <div id="eventWidget" class="float" hidden></div><div id="eventMessage" hidden></div>
 <div id="readout" class="float" hidden></div>
 <div id="twinZoom" class="float">${Mu("reset","Reset camera","scan")}${Mu("zoomin","Zoom in","plus")}${Mu("zoomout","Zoom out","minus")}</div>
 <div class="bottomTw"><details class="floating surfaces"><summary class="float"><i data-lucide="layers"></i><span id="surfaceName">Satellite</span><i data-lucide="chevron-down"></i></summary><div id="twLayer" class="float"><button data-model="satellite" class="chosen">Satellite</button><button data-model="height">Elevation</button><button data-model="slope">Slope</button><button data-model="cover">Land cover</button></div></details>
 <div id="twKey"></div></div>
 <div id="transect" hidden></div><div id="spin" role="status">Building the surface\u2026</div>
 <div class="credit"><span id="tilesCredit"></span><span id="buildingCredit"></span>Copernicus GLO-30 \xB7 <button data-act="sources">Credits</button></div>
 </div>
 <aside class="modelPanel"><div id="twinHeading"><div class="row"><span class="eyebrow">Al Dhafra \xB7 Terrain</span><div id="pinSwitch"></div></div><h1 id="planTitle"></h1>
 <div id="sizeInfo"></div></div>
 <div id="twScroll"><div id="eventPanel" hidden></div>
 <section id="terrainStats"></section>
 <section id="settings3d"><h2>Scene layers</h2>
 <label class="overlay3"><i data-lucide="building-2"></i> Buildings <input type="checkbox" id="showBuildings" checked></label>
 <div id="buildingStatus" class="hint3"></div>
 <label class="overlay3"><i data-lucide="mountain"></i> 10 m contours <input type="checkbox" id="showLines"></label>
 </section><section id="lighting3d"><details><summary>Terrain & light</summary>
 <label for="relief">Vertical scale <b id="reliefVal">1.45\xD7</b></label><input id="relief" type="range" min="1" max="4" step="0.05" value="1.45">
 <label for="light">Light direction <b id="lightVal">305\xB0</b></label><input id="light" type="range" min="0" max="360" step="5" value="305">
 <div class="hint3">Drag to orbit \xB7 Scroll or pinch to zoom \xB7 Right-drag to pan</div></details></section>
 <section id="conditions"></section>
 <section class="twinNote"><details><summary>About this model</summary> Amber roofs mark detected footprints touching the selected site. Building heights and shadows are illustrative. Surface elevations include vegetation and structures. Vertical scale and lighting affect the view only. Use the 2D planner to edit a site or verify habitats.</details></section>
 </div>
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`,he("planTitle").textContent=e.name;let y=he("twinAction").querySelector("button");y.innerHTML=e.B?'Compare plans in 2D <i data-lucide="arrow-right"></i>':'Find an alternative in 2D <i data-lucide="arrow-right"></i>',i&&(he("twinHeading").querySelector(".eyebrow").textContent="Al Dhafra \xB7 Event",he("eventPanel").hidden=!1,he("twinAction").innerHTML='<button id="eventGenerate" class="green wide" data-studio="generate" disabled>Preparing site\u2026</button>');function g(){if(x)if(i)d?.dispose(),he("twScroll").scrollTop=0,d=Wf(u,m,x,e,p,s,t);else{let C=e[p?"B":"A"].layout;C?.items?.length&&C.width===m.width&&C.merc.every((z,Z)=>Math.abs(m.merc[Z]-z)<1e-10)?x.showPlan(C):x.showPlan(null)}}function I(){let C=b[p];he("conditions").innerHTML='<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" '+(T?"disabled":"")+">"+(T?"Loading\u2026":C?"Refresh":"Load weather")+"</button></div>"+(C&&!C.error?'<div class="weather">'+dr("Temperature",He(C.temperature_2m,1)+" \xB0C")+dr("Humidity",He(C.relative_humidity_2m)+"%")+dr("Wind",He(C.wind_speed_10m,1)+" km/h")+dr("From",He(C.wind_direction_10m)+"\xB0")+'</div><div class="hint3">'+C.time.slice(0,16).replace("T"," \xB7 ")+' GST \xB7 Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>':'<div class="hint3">'+(C?.error?"Weather unavailable. Retry later.":"Load the latest weather model for site "+(p?"B":"A")+". This shares its center rounded to 0.01\xB0 with Open-Meteo.")+"</div>")}async function P(){let C=p;T=!0,I();try{let z=await a({center:e[C?"B":"A"].center},"weather");if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(z.time))throw Error();b[C]=z}catch{b[C]={error:!0}}finally{T=!1,_||I()}}function w(){let C=p?"B":"A",z=e[C],Z=e.checks[C]?.counts;he("pinSwitch").innerHTML=e.B?'<div class="switch"><button data-model="A" class="'+(p?"":"on")+'">Site A</button><button data-model="B" class="'+(p?"on":"")+'">Site B</button></div>':"",he("sizeInfo").textContent=He(z.area/1e4,2)+" ha footprint"+(m?" \xB7 "+He(m.width/1e3,2)+" km scene":"");let F=m?.sites[p].metrics,W='<div class="hint3">Loading elevation samples\u2026</div>';if(F){let U=F.maximum-F.minimum;if(W='<div class="elevNumbers"><div>Mean surface height<b>'+He(F.mean)+" <em>m</em></b></div><div>Mean slope<b>"+He(F.slope,1)+'\xB0</b></div></div><div class="miniTable">'+dr("Elevation range",He(F.minimum)+" \u2013 "+He(F.maximum)+" m")+dr("Vegetation overlap",(z.cover[1]>0&&z.cover[1]<50?"&lt;0.01":He(z.cover[1]/1e4,2))+" ha")+(m.width<=16e3?dr("Building overlaps",'<span class="hitKey"></span>'+He(m.sites[p].hits.length)+(m.cropped?" shown":" detected")):"")+dr("Habitat layers",Z?Z.some(j=>j>0)?"Review matches":Z.some(j=>j===null)?"Incomplete":"No matches":"Unchecked")+'</div><div class="hint3">EGM2008 heights \xB7 '+F.step+" m sampling grid"+(F.small?" \xB7 Smaller than one sample cell. Use caution.":"")+"</div>",m.sites.length===2&&m.sites.every(j=>j.metrics)){let j=m.sites[1-p].metrics,G=F.slope-j.slope;W+='<div class="relation">Site '+C+" has "+(Math.abs(G)<.05?"a similar mean slope to":He(Math.abs(G),1)+"\xB0 "+(G>0?"higher":"lower")+" mean slope than")+" site "+(p?"A":"B")+".</div>"}}else m&&(W='<div class="hint3">Insufficient elevation coverage for site '+C+".</div>");he("terrainStats").innerHTML=W,I(),s()}function O(C){p=C,l(C?"B":"A"),x?.select(p),w(),g()}let k=["satellite","height","slope","cover"];function N(C,z,Z,F,W){if(_)return;let U=F?"<div>"+F+"</div>":"",j="";C==="loading"?j="Loading satellite imagery\u2026":C==="satellite"?j=W?.loading?"Refining satellite imagery\u2026":"Satellite \xB7 30 m terrain":C==="cover"?j=Oa("#efce97","Bare")+Oa("#4d9158","Green")+Oa("#439db8","Water")+Oa("#ae7867","Built")+Oa("#b1ba57","Crops")+Oa("#979aab","Unknown"):C==="height"?j=He(z)+' m <i class="ramp"></i> '+He(Z)+" m":j='0\xB0 <i class="ramp grade"></i> 25\xB0+',he("twKey").innerHTML=U+j,he("twKey").hidden=C==="satellite"&&!F;let G={satellite:"Satellite",cover:"Land cover",height:"Elevation",slope:"Slope"}[C];if(G&&(he("surfaceName").textContent=G),he("tilesCredit").textContent=C==="satellite"?"Imagery \xA9 Esri, Maxar, Earthstar Geographics, GIS User Community \xB7 ":C==="cover"?"ESA WorldCover 2021 + Sentinel-2 \xB7 ":"",C!=="loading")for(let tt of he("twLayer").children)tt.classList.toggle("chosen",tt.dataset.model===C)}function V(C){let z=he("transect"),Z=u.querySelector("[data-model=measure]");if(z.hidden=!C,Z.querySelector("span").textContent=C?"Clear profile":"Elevation profile",Z.classList.toggle("tracing",!!C),!C)return;if(typeof C=="string"){z.textContent=C;return}let F=Math.min(...C.z),W=Math.max(...C.z),U=C.z.at(-1)-C.z[0],j=C.z.map((G,tt)=>(tt?"L":"M")+tt*3+" "+(47-(G-F)*40/Math.max(W-F,1))).join(" ");z.innerHTML='<div class="row"><b>'+He(C.dist)+" m across</b><span>"+He(Math.abs(U),1)+" m "+(U<0?"drop":"rise")+'</span></div><svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="'+j+' L300 51 L0 51Z" fill="#d7efc4"/><path d="'+j+'" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min '+He(F)+" m</span><span>Max "+He(W)+" m</span></div>"}function S(C,z,Z,F){let W=he("readout");W.hidden=C===void 0,W.hidden||(W.textContent=F.toFixed(5)+"\xB0 N  "+Z.toFixed(5)+"\xB0 E   \xB7   "+He(C)+" m   \xB7   "+He(z,1)+"\xB0 slope")}u.onclick=C=>{let z=C.target.closest("button[data-model]");if(!z)return;let Z=z.dataset.model;if(Z==="leave"||Z==="compare"){h(Z==="compare");return}if(Z==="weather"){P();return}if(Z==="A"||Z==="B"){O(Z==="B"?1:0);return}if(Z==="expand"){let F=u.classList.toggle("expanded"),W=F?"Restore panel":"Expand scene";z.innerHTML='<i data-lucide="'+(F?"minimize-2":"maximize-2")+'"></i>',z.setAttribute("aria-label",W),z.title=W,s(),window.scrollTo(0,0);return}if(x){if(["wide","top","low","focus"].includes(Z))return x.preset(Z);Z==="measure"?x.measure(he("transect").hidden):Z==="reset"?x.reset():Z==="zoomin"||Z==="zoomout"?x.zoom(Z==="zoomin"?1.3:1/1.3):k.includes(Z)&&x.changeLayer(Z)}},he("showBuildings").onchange=C=>{x?.buildings(C.target.checked),he("buildingCredit").textContent=C.target.checked?"Microsoft footprints \xB7 ":""},he("showLines").onchange=C=>x?.contours(C.target.checked),he("relief").oninput=C=>{he("reliefVal").textContent=C.target.value+"\xD7",x?.exaggerate(+C.target.value)},he("light").oninput=C=>{he("lightVal").textContent=C.target.value+"\xB0",x?.lighting(+C.target.value)};function M(C){let z=he("spin");z.hidden=!1,z.textContent=C.message||"3D view unavailable. Return to the planner.",he("terrainStats").textContent="3D data unavailable for this extent.",u.querySelector("[data-model=measure]").hidden=!0,he("settings3d").hidden=!0,he("lighting3d").hidden=!0,u.querySelector(".cameras").hidden=!0,he("twinZoom").hidden=!0,he("twLayer").hidden=!0}return w(),a({sites:[e.A,e.B].filter(Boolean).map(C=>C.coords),exclude:e.exclude},"terrain").then(C=>{if(_)return;m=C,C.sites.forEach((Z,F)=>{e[F?"B":"A"].terrain=Z.metrics});let z=C.buildings.length;he("buildingStatus").textContent=z?He(z)+(C.cropped?" nearest":" detected")+" footprints \xB7 4 m illustrative height":C.width>16e3?"Unavailable for scenes wider than 16 km.":"No footprints in this extract.",he("showBuildings").checked=!!z,he("showBuildings").disabled=!z,he("buildingCredit").textContent=z?"Microsoft footprints \xB7 ":"",x=sc(he("mesh"),C,{select:O,active:p,edit:(...Z)=>d?.edit(...Z),hover:S,profile:V,legend:N,scale:Z=>{let F=Z*105,W=10**Math.floor(Math.log10(F)),U=[5,2,1].find(j=>j*W<=F)*W;he("groundScale").textContent=U>=1e3?He(U/1e3,1)+" km":He(U)+" m",he("groundScale").style.width=U/Z+"px"},bearing:Z=>he("north").style.transform="rotate("+Z+"deg)"}),he("spin").hidden=!0,w(),x.exaggerate(+he("relief").value),x.lighting(+he("light").value),g()}).catch(C=>{_||M(C)}),()=>{_=!0,d?.dispose(),x?.dispose(),u.onclick=null,u.classList.remove("expanded"),u.hidden=!0,u.replaceChildren()}}var Ge=zf(Su());var Tu=zf(Su());var _i={atlas:"https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer",ead:"https://edp.ead.ae/server/rest/services/",layers:[{name:"Protected areas",id:127,backup:"AlDaleela/Al_Daleela_Features/FeatureServer/90",where:"1=1",original:"Enviroportal/ProtectedArea/MapServer/2"},{name:"Shrub-covered dunes",id:147,backup:"Enviroportal/Critical_Habitats/MapServer/10",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/10"},{name:"Dunes with perennial herbs",id:150,backup:"Enviroportal/HabitatMap2020/MapServer/1",where:"HabitatSubtypeNo=4140",original:"Enviroportal/EnvironmentallySensitiveHabitats/MapServer/6"},{name:"Mangroves",id:140,backup:"Enviroportal/Critical_Habitats/MapServer/2",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/2"},{name:"Coastal sabkha",id:133,backup:"Enviroportal/HabitatMap2020/MapServer/1",where:"HabitatSubtypeNo=3100",original:"Enviroportal/EnvironmentallySensitiveHabitats/MapServer/1"},{name:"Seagrass",id:149,backup:"Enviroportal/Critical_Habitats/MapServer/1",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/1"}]};var fr=_i.layers.map(i=>i.name),No=i=>document.getElementById(i);function hc(i,t){let e=_i.layers[t],r=i?.sources?.[t];return r==="ead"?{label:"EAD fallback",url:_i.ead+e.backup,filter:e.where}:i&&!i.sources?{label:i.archived?"EAD snapshot":"EAD (saved)",url:_i.ead+e.original}:{label:i&&!r?"AD-SDI \xB7 failed":"AD-SDI",url:_i.atlas+"/"+e.id}}function D1(i,t){let e=Tu.default.CRS.EPSG3857,r=i.getBounds(),a=e.project(r.getSouthWest()),s=e.project(r.getNorthEast()),{x:l,y:h}=i.getSize(),u=Math.min(1.5,window.devicePixelRatio||1,1800/Math.max(l,h)),d={type:"esriSFS",style:"esriSFSSolid",color:[250,67,125,120],outline:{type:"esriSLS",style:"esriSLSSolid",color:[255,139,179,255],width:1.6}},p={id:t.id,source:{type:"mapLayer",mapLayerId:t.id},drawingInfo:{renderer:{type:"simple",symbol:d}}},m=new URLSearchParams({bbox:[a.x,a.y,s.x,s.y].join(","),bboxSR:3857,imageSR:3857,size:Math.round(l*u)+","+Math.round(h*u),f:"image",format:"png32",transparent:!0,layers:"show:"+t.id,dynamicLayers:JSON.stringify([p])});return[_i.atlas+"/export?"+m,r]}function ig(i){let t=i.createPane("habitat");t.style.zIndex="350",t.style.pointerEvents="none";let e=-1,r,a,s,l=0;function h(){++l,clearTimeout(a),clearTimeout(s),r?.remove(),r=null}function u(){document.querySelectorAll("[data-habitat]").forEach(m=>{let x=Number(m.dataset.habitat)===e;m.setAttribute("aria-pressed",String(x)),m.title=(x?"Hide ":"Show ")+fr[+m.dataset.habitat]+" on map",m.setAttribute("aria-label",m.title)})}function d(){if(h(),e<0||!No("stage").offsetWidth)return;let m=l,x=No("habitatStatus");x.textContent="Loading map\u2026",a=setTimeout(()=>{if(m!==l)return;let[_,b]=D1(i,_i.layers[e]);function T(){m===l&&(h(),x.textContent="Overlay unavailable \xB7 Move to retry")}r=Tu.default.imageOverlay(_,b,{pane:"habitat",interactive:!1,alt:"",opacity:0,attribution:'<a href="'+_i.atlas+"/"+_i.layers[e].id+'">AD-SDI \xB7 EAD</a>'}).on("load",()=>{m===l&&(clearTimeout(s),r.setOpacity(1),x.textContent="AD-SDI \xB7 Mapped extent")}).on("error",T).addTo(i),s=setTimeout(T,16500)},240)}function p(m){e=e===m?-1:m,No("habitatKey").hidden=e<0,No("habitatName").textContent=fr[e]||"",u(),d()}return i.on("moveend resize",d),No("hideHabitat").onclick=()=>p(-1),{show:p,sync:u,refresh:d,active:()=>e}}var rg=(i,t,e=[])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(a=>{r.setAttribute(a,String(t[a]))}),e.length&&e.forEach(a=>{let s=rg(...a);r.appendChild(s)}),r},Uo=([i,t,e])=>rg(i,t,e);var k1=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),O1=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",N1=i=>i.flatMap(O1).map(e=>e.trim()).filter(Boolean).filter((e,r,a)=>a.indexOf(e)===r).join(" "),U1=i=>i.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,r)=>e.toUpperCase()+r.toLowerCase()),Au=(i,{nameAttr:t,icons:e,attrs:r})=>{let a=i.getAttribute(t);if(a==null)return;let s=U1(a),l=e[s];if(!l)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let h=k1(i),[u,d,p]=l,m={...d,"data-lucide":a,...r,...h},x=N1(["lucide",`lucide-${a}`,h,r]);x&&Object.assign(m,{class:x});let _=Uo([u,m,p]);return i.parentNode?.replaceChild(_,i)};var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Eu=["svg",$,[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]]];var Fo=["svg",$,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Bo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var zo=["svg",$,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var Cu=["svg",$,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Pu=["svg",$,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var Ru=["svg",$,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Lu=["svg",$,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var Iu=["svg",$,[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]]];var Du=["svg",$,[["path",{d:"M20 6 9 17l-5-5"}]]];var ku=["svg",$,[["path",{d:"m6 9 6 6 6-6"}]]];var Ou=["svg",$,[["path",{d:"m15 18-6-6 6-6"}]]];var Nu=["svg",$,[["path",{d:"m9 18 6-6-6-6"}]]];var uc=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var Uu=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]]];var dc=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]]];var Fu=["svg",$,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Bu=["svg",$,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];var Ho=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var zu=["svg",$,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var fc=["svg",$,[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Hu=["svg",$,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Vu=["svg",$,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Gu=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];var Wu=["svg",$,[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M3 15h6"}],["path",{d:"M6 12v6"}]]];var qu=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];var Vo=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Xu=["svg",$,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];var Zu=["svg",$,[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]]];var Yu=["svg",$,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var Ju=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];var Ku=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]]];var ju=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var Na=["svg",$,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var $u=["svg",$,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];var pc=["svg",$,[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]]];var Qu=["svg",$,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var td=["svg",$,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var ed=["svg",$,[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]]];var Go=["svg",$,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var nd=["svg",$,[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]]];var id=["svg",$,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var rd=["svg",$,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var ad=["svg",$,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var od=["svg",$,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var Wo=["svg",$,[["path",{d:"M5 12h14"}]]];var sd=["svg",$,[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]]];var ld=["svg",$,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];var mc=["svg",$,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];var cd=["svg",$,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var hd=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var ud=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var dd=["svg",$,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var fd=["svg",$,[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]]];var pd=["svg",$,[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]]];var md=["svg",$,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var qo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var gd=["svg",$,[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]]];var xd=["svg",$,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var Xo=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var _d=["svg",$,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var vd=["svg",$,[["path",{d:"M13 7 9 3 5 7l4 4"}],["path",{d:"m17 11 4 4-4 4-4-4"}],["path",{d:"m8 12 4 4 6-6-4-4Z"}],["path",{d:"m16 8 3-3"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}]]];var yd=["svg",$,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var Zo=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var bd=["svg",$,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var wd=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]]];var Md=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]];var Sd=["svg",$,[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]]];var Td=["svg",$,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var gc=["svg",$,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var xc=["svg",$,[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]]];var _c=["svg",$,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];var Ad=["svg",$,[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]]];var Ed=["svg",$,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Cd=["svg",$,[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]]];var Ua=["svg",$,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];var Pd=["svg",$,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var Rd=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var vc=["svg",$,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];var Ld=["svg",$,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]]];var Id=["svg",$,[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];var Yo=["svg",$,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var ag=({icons:i={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let r=document.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(a=>Au(a,{nameAttr:t,icons:i,attrs:e})),t==="data-lucide"){let a=document.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(s=>Au(s,{nameAttr:"icon-name",icons:i,attrs:e})))}};var yc={ArrowRight:Bo,ArrowUpRight:zo,MapPin:Go,BookOpen:Cu,Scan:Zo,Plus:qo,Minus:Wo,Download:Ho,TriangleAlert:Ua,X:Yo,RotateCcw:Xo,ArrowLeft:Fo,Focus:Vo};function og(i,t,e,r){let a=i.attachShadow({mode:"open"});a.innerHTML=`<style>*{box-sizing:border-box}
:host{--lime:#d4fc85;--deep:#0b302b;--txt:#133730;--muted:#55716a;--line:#d9e4dd}
:host{display:block;margin:0;background:#f9fbf6;color:var(--txt);font:14px/1.48 Inter,system-ui,sans-serif}
button,a{border:0;color:inherit;font:inherit;cursor:pointer;border-radius:10px;text-decoration:none;transition:background .16s,box-shadow .16s}
button{background:none;display:inline-flex;gap:8px;justify-content:center;align-items:center;font-weight:620}
button:focus-visible,a:focus-visible{outline:3px solid #3dc9ab;outline-offset:3px}
button:hover{background:#e3efe6} [hidden]{display:none!important}
header,.brand,header nav,.spread,#controls,#layers,.meta,.actions,.tag{display:flex;align-items:center}
header{height:68px;padding:0 26px;background:var(--deep);color:white;gap:26px}
.brand{font:800 22px Manrope;letter-spacing:-1px;gap:8px;white-space:nowrap}
.brand span{color:var(--lime);font-weight:510}.brand svg{width:36px}
.label{padding-left:24px;border-left:1px solid #ffffff40;color:#d8e8df;font-weight:550}
header nav{margin-left:auto;gap:22px;font-size:13px}header nav a{font-weight:640;color:var(--lime)}
header nav button:hover{background:#fff2}svg.lucide{width:17px;height:17px;stroke-width:1.9;vertical-align:middle}
main{display:grid;grid-template-columns:clamp(398px,33vw,510px) minmax(0,1fr);height:calc(100dvh - 70px)}
aside{padding:clamp(24px,3vw,48px);display:flex;flex-direction:column;overflow:auto;scrollbar-width:thin}
#story{margin:auto 0}#story>div{animation:enter .35s ease both}
@keyframes enter{from{opacity:.4;transform:translateY(5px)}to{opacity:1;transform:none}}
#chapter{display:flex;gap:5px;margin-bottom:20px;border-radius:8px}
#chapter i{height:4px;flex:1;background:#dbe5d9;border-radius:10px}#chapter i.lit{background:#50884c}
.meta,.tag{color:#447352;font-size:11px;text-transform:uppercase;letter-spacing:1.6px;font-weight:750;gap:7px}
h1,h2,p{margin:0}h1{font:790 clamp(34px,3vw,48px)/1.1 Manrope;letter-spacing:-1.9px;margin:16px 0}
p{color:var(--muted);font-size:14px;line-height:1.6;margin:0 0 16px}
#options{display:grid;gap:9px;margin:22px 0 18px}
.option{display:flex;align-items:center;gap:12px;padding:16px;background:white;border:1px solid var(--line);border-radius:14px;justify-content:flex-start;text-align:left;width:100%}
.option.chosen{border-color:#236e53;box-shadow:inset 0 0 0 1px #236e53;background:#eff7e9}
.badge{display:grid;place-items:center;width:35px;height:35px;border-radius:10px;background:#d8effb;font-weight:790;flex-shrink:0}
.b{background:#fff19e}.review .b{background:#ffc595}.c{background:#cdf58a}
.option .desc{flex:1;font-size:14px;font-weight:650}.option small{display:block;font-weight:460;color:var(--muted);font-size:12px;margin-top:3px}
.option .val{font:770 20px Manrope;letter-spacing:-.7px}
.cta{width:100%;padding:16px 18px;background:var(--deep);color:white;font-size:14px;justify-content:space-between;margin-top:10px;border-radius:12px}.cta:hover{background:#215c4c}
.cta svg.lucide{color:var(--lime);width:22px}
.note{font-size:12px;line-height:1.55;color:#5c736b;margin-top:13px}
#viewer{position:relative;overflow:hidden;background:#e1e8db;isolation:isolate}
#mesh,.model{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.model:active{cursor:grabbing}.flagPin{position:absolute;transform:translate(-50%,-134%);height:39px;min-width:39px;background:#d8effb;border-radius:12px;color:var(--txt);border:2px solid var(--deep);box-shadow:0 3px 13px #05261960;font:800 18px Manrope}
.flagPin.active{box-shadow:0 0 0 4px #ffffff9e,0 4px 11px #081d1770}
.flagPin:after{content:"";position:absolute;left:calc(50% - 1px);width:2px;height:14px;top:100%;background:#fff}
.flag1{background:#fff19e}.review .flag1{background:#ffc595}.flag2{background:#cdf58a}
.flagPin:hover{background:white}
.spread{justify-content:space-between;gap:8px}
.top,.bottom{pointer-events:none;position:absolute;left:22px;right:22px;z-index:2}.top{top:22px}.bottom{bottom:37px;align-items:flex-end}
.float{padding:5px;background:#fffffff7;border-radius:11px;box-shadow:0 2px 10px #0a1a1b38;font-size:12px;font-weight:630;pointer-events:auto}
#controls{flex-direction:column;gap:3px}
#controls button,#north,.close{width:36px;height:36px}
#layers{gap:3px;flex-wrap:wrap}#layers button{padding:9px 12px}
#layers button.on{background:var(--deep);color:var(--lime)}
.tag{background:#10352fe8;color:white;border:1px solid #ffffff40;padding:11px 14px;font-size:11px;letter-spacing:1px}
.tag svg{color:var(--lime)}
#north{display:grid;place-items:center;padding:0;color:#993c21;font-size:19px}
#legend{margin-bottom:8px;max-width:320px;padding:8px 10px;font-size:11px}
#credit{position:absolute;bottom:0;left:0;right:0;background:#102e29cf;color:white;font-size:10px;padding:4px;text-align:center}
#camera{position:absolute;pointer-events:none;left:50%;transform:translateX(-50%);top:22px;background:#10352fee;color:#fff;padding:11px 13px;white-space:nowrap}
.report{padding:17px 18px;border:1px solid #ebc095;background:#fff2e0;border-radius:13px;margin:19px 0}
.report strong{display:flex;align-items:center;gap:7px;font-size:15px;color:#8a421d}
.report p{font-size:13px;margin:8px 0 0;color:#674931}
.readings{display:flex;justify-content:space-between;gap:12px;margin:23px 0;border-bottom:1px solid var(--line);padding-bottom:18px}
.readings b{font:780 24px Manrope;display:block;letter-spacing:-.8px}
.readings span{color:var(--muted);font-size:11px;display:block}
table{width:100%;border-collapse:collapse;font-size:13px;margin:16px 0}
th,td{text-align:right;padding:9px 4px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
th:first-child,td:first-child{text-align:left;color:var(--muted);font-weight:480}
th button{width:32px;height:32px;border-radius:9px;font-weight:750;background:#d8effb}
th button.chosen{box-shadow:0 0 0 2px var(--deep)}
td:last-child{font-weight:680;color:#285c36}
#ctaFooter{display:flex;gap:16px;justify-content:space-between;align-items:center;padding-top:14px;font-size:12px;color:#436759}
#ctaFooter button{padding:7px 0}#ctaFooter button:hover{text-decoration:underline;background:none}
dialog{color:var(--txt);border:none;border-radius:20px;padding:24px 27px;width:min(94vw,570px);max-height:86dvh}
dialog::backdrop{background:#071f1bc2;backdrop-filter:blur(5px)}
dialog h2{font:750 23px Manrope}dialog h3{font-size:15px}dialog p,dialog li{font-size:13px}
dialog a{text-decoration:underline;text-underline-offset:3px;color:#25684c}
dialog .note{font-size:11px}
@media(max-width:1000px){#camera{top:76px}.top,.bottom{left:12px;right:12px}#layers button{font-size:11px;padding:8px}}
@media(max-width:790px){
header{height:56px;padding:0 14px;gap:10px}.label{display:none}.brand{font-size:19px}.brand svg{width:30px}header nav{gap:12px;font-size:12px}
main{height:auto;display:flex;flex-direction:column-reverse}
#viewer{height:43dvh;min-height:300px}aside{overflow:visible;padding:21px 22px}
.top{top:11px}.bottom{bottom:33px}.tag{font-size:9px;padding:8px}
#controls{padding:2px}#controls button,#north{height:30px;width:30px}
#layers{padding:3px}#layers button{padding:7px 8px}#credit{font-size:8px}
#legend{font-size:10px;padding:4px 7px;max-width:245px}
#camera{display:none}#chapter{margin-bottom:12px}h1{font-size:29px;letter-spacing:-1px;margin:9px 0 10px}p{font-size:13px;margin-bottom:12px}
#options{margin:12px 0;gap:7px}.option{padding:10px 13px}.option .val{font-size:18px}.flagPin{min-width:29px;height:29px;font-size:14px;border-radius:9px}
.cta{margin-top:6px;padding:13px 15px}.meta{font-size:10px}.report{margin:10px 0;padding:11px}.readings{margin:13px 0;padding-bottom:12px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.handoff{background:#cefa85;color:#14362e;margin-top:14px}.handoff:hover{background:#bbef61}.handoff svg.lucide{color:#173931}.report{margin:12px 0}.download{font-size:12px;margin:10px auto 0;display:flex;padding:6px}.top{justify-content:space-between}
@media(max-height:820px) and (min-width:791px){aside{padding:22px 28px}h1{font-size:34px;margin:10px 0}#chapter{margin-bottom:10px}th,td{padding:6px 3px}p{margin:8px 0}#ctaFooter{padding-top:6px}.cta{padding:12px 16px}}
</style><main><aside><div id="chapter"></div><div id="story" aria-live="polite"></div><div id="ctaFooter"></div></aside>
<section id="viewer" aria-label="Interactive terrain near Liwa">
<div id="mesh"></div>
<div class="top spread"><span class="tag float"><i data-lucide="map-pin"></i> Liwa Oasis &nbsp; / &nbsp; Al Dhafra</span><button id="north" title="North up" class="float" data-action="north">\u2191</button></div><div id="camera" class="float" hidden></div>
<div class="bottom spread"><div><div id="legend" class="float">Loading the Liwa scene\u2026</div><div class="float" id="layers"><button data-layer="satellite" class="on">Satellite</button><button data-layer="cover">Land cover</button><button data-layer="height">Elevation</button></div></div><div class="float" id="controls"><button data-action="fit" title="Fit all sites" aria-label="Fit all sites"><i data-lucide="scan"></i></button><button data-action="plus" title="Zoom in" aria-label="Zoom in"><i data-lucide="plus"></i></button><button data-action="minus" title="Zoom out" aria-label="Zoom out"><i data-lucide="minus"></i></button></div></div>
<div id="credit">Esri, Maxar, Earthstar Geographics &amp; GIS User Community \xB7 Copernicus GLO-30 \xB7 Microsoft footprints \xB7 ESA WorldCover</div></section>
</main><dialog id="sources"></dialog>
`;function s(){a.querySelectorAll("[data-lucide]").forEach(S=>{let M=S.dataset.lucide.split("-").map(C=>C[0].toUpperCase()+C.slice(1)).join("");if(yc[M]){let C=Uo(yc[M]);C.classList.add("lucide"),S.replaceWith(C)}})}let l=a,h=S=>l.getElementById(S),u=S=>'<i data-lucide="'+S+'"></i>',d=S=>S.toLocaleString("en-US",{maximumFractionDigits:1}),p=S=>"ABC"[S],{step:m,active:x,choice:_}=r;t.count=m===2?3:2,t.checked=m>0;let b=sc(h("mesh"),t,{active:x,select:T,scale(){},profile(){},bearing(S){h("north").style.transform="rotate("+S+"deg)"},hover(S,M){h("camera").hidden=S==null,S!=null&&(h("camera").textContent=d(S)+" m elevation  \xB7  "+d(M)+"\xB0 slope")},legend(S,M,C,z,Z){h("legend").textContent=z||{height:Math.round(M)+"\u2013"+Math.round(C)+" m \xB7 Green low, sand high",satellite:Z?.loading?"Refining imagery\u2026":"Drag to orbit \xB7 Scroll or pinch to zoom",cover:"Green \xB7 Vegetation     Sand \xB7 Bare or sparse",loading:"Loading map layer\u2026"}[S],S!=="loading"&&l.querySelectorAll("[data-layer]").forEach(F=>F.classList.toggle("on",F.dataset.layer===S))}});function T(S){S>=t.count||(x=S,m===0&&(_=S),Object.assign(r,{step:m,active:x,choice:_}),b.select(x),l.querySelectorAll("[data-site]").forEach(M=>{M.classList.toggle("chosen",+M.dataset.site===S),M.setAttribute("aria-pressed",+M.dataset.site===S)}),m===0&&(h("primary").innerHTML="Check site "+p(S)+' against habitat records <span aria-hidden="true">\u2192</span>'),h("useLabel")&&(h("useLabel").textContent="Design an event at "+p(x)),h("focusName")&&(h("focusName").textContent="Inspect "+p(S)))}let y=["a","b","c"];function g(){let S=(M,C)=>"<tr><td>"+M+"</td>"+C.map(z=>"<td>"+z+"</td>").join("")+"</tr>";return"<table><thead><tr><th>Site</th>"+y.map((M,C)=>'<th><button data-site="'+C+'" class="'+M+'">'+p(C)+"</button></th>").join("")+"</tr></thead><tbody>"+S("Move from A",["\u2014","592 m","973 m"])+S("Vegetation",["7.78 ha","~4 m\xB2","0 m\xB2"])+S("Mean slope",t.facts.map(M=>d(M.terrain.slope)+"\xB0"))+S("Buildings\xB9",t.facts.map(M=>M.buildings))+S("Habitat hits",t.facts.map(M=>M.counts.reduce((C,z)=>C+z,0)))+"</tbody></table>"}function I(){t.count=m===2?3:2,t.checked=m>0,a.querySelector("main").classList.toggle("review",m>0),h("chapter").innerHTML=[0,1,2].map(C=>'<i class="'+(C<=m?"lit":"")+'"></i>').join("");let S='<div class="meta">0'+(m+1)+" / 03 &nbsp; \xB7 &nbsp; "+["Your decision","The habitat check","A wider search"][m]+"</div>",M="";m===0?M='<h1>Where would you put a festival?</h1><p>Two sites in Al Dhafra. Both cover 12.41 hectares. Which would you investigate first?</p><div id="options">'+["Original site","Nearby alternative"].map((C,z)=>'<button class="option" data-site="'+z+'"><span class="badge '+y[z]+'">'+p(z)+'</span><span class="desc">'+C+"<small>"+(z?"592 m from A":"Proposed location")+'</small></span><span class="val">'+(z?"~4 m\xB2":"7.78 ha")+"</span></button>").join("")+'</div><button class="cta" id="primary" data-action="check"></button><div class="note">Areas show mapped vegetation inside each site.</div>':m===1?M="<h1>"+(_?"The desert looked empty.":"A has no habitat hit. Is that enough?")+"</h1><p>"+(_?"You chose B. It has almost no mapped vegetation, yet an agency record tells a different story.":"You chose A. None of the six agency layers matched, but its boundary covers 7.78 ha of mapped vegetation. Moving to B creates another concern.")+'</p><div class="report"><strong>'+u("triangle-alert")+' Site B \xB7 1 habitat match</strong><p>The footprint touches mapped sandsheets or dunes with perennial herbs and grasses. It needs further review.</p></div><p>What if we exclude B, keep the same footprint and widen the search from 600 m to 1 km?</p><button class="cta" id="primary" data-action="more">Reveal the 1 km search '+u("arrow-right")+'</button><div class="note">Replay of a real search and six EAD layer checks from 14 December 2026.</div>':M="<h1>A third option, 973&nbsp;m away.</h1><p>Site C has the lowest mean slope of the three. Its footprint has zero mapped vegetation overlap and no matches in the six agency layers checked.</p>"+g()+'<div class="note">\xB9 Detected building footprints touching the site. Zero means none detected in these datasets.</div><p style="margin:13px 0 5px"><b>Next step</b> &nbsp;Check habitat, access and land use in person.</p><button class="cta handoff" id="primary" data-action="use"><span id="useLabel"></span> '+u("arrow-right")+'</button><button class="download" data-action="export">Download all three sites '+u("download")+"</button>",h("story").innerHTML="<div>"+S+M+"</div>",h("ctaFooter").innerHTML='<button data-action="focus">'+u("focus")+'<span id="focusName">Inspect A</span></button>'+(m?'<button data-action="back">'+u("arrow-left")+" Back</button>":"")+(m===2?'<button data-action="replay">'+u("rotate-ccw")+" Replay</button>":'<button data-action="evidence">View evidence '+u("book-open")+"</button>"),s({icons:yc}),T(x),l.querySelector("aside").scrollTop=0}function P(S){m=S,x=m===2?2:m===1?1:_,I(),b.frameSites(),innerWidth<791&&window.scrollTo({top:0,behavior:"instant"})}let w=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs and grasses","Mangroves","Coastal sabkha","Seagrass"];function O(){h("sources").innerHTML='<div class="spread"><h2>Behind the challenge</h2><button class="close" aria-label="Close" data-action="close">'+u("x")+"</button></div><h3>Same outline, different ground</h3><p>The illustrative event covers 12.41 ha. The first search tested 11,288 translations in 10 m steps within 600 m of A. The second excluded B and tested 31,416 positions within 1 km of A. These are search positions, not feasible venues.</p><p>The search excludes developed land, water, wetland, crops and unknown cells, then minimizes vegetation overlap and distance. It does not rank by habitat or slope. We checked those separately.</p><h3>Agency records \xB7 14 December 2026</h3><p>Counts of features intersecting each polygon from Environment Agency \u2013 Abu Dhabi. Select a layer to inspect its source. No match cannot establish absence of habitat or legal clearance.</p><table><tr><th>EAD layer</th>"+["A","B","C"].slice(0,t.count).map(S=>"<th>"+S+"</th>").join("")+"</tr>"+w.map((S,M)=>'<tr><td><a target="_blank" rel="noopener" href="'+t.sources[M]+'">'+S+"</a></td>"+t.facts.slice(0,t.count).map(C=>"<td>"+C.counts[M]+"</td>").join("")+"</tr>").join("")+'</table><h3>Data limits</h3><p><a rel="noopener" href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover 2021</a> plus a Sentinel-2 scene mask from 6 December 2026. Vegetation overlap is weighted by partial cell area. The ~4 m\xB2 value is a fraction of a 10 m grid cell. Treat tiny differences as uncertain.</p><p><a rel="noopener" href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus GLO-30</a> surface heights with 1.6\xD7 display relief. Slopes use 30 m sampling. <a rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Microsoft ML footprints</a> have illustrative 4 m heights. Satellite images are display context.</p><p class="note">\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>',s({icons:yc}),h("sources").showModal(),h("sources").scrollTop=0}function k(){let S={type:"FeatureCollection",features:t.facts.map((C,z)=>{let{coords:Z,terrain:F,buildings:W,counts:U,cover:j,time:G,area:tt,distance:mt,tested:wt}=C,Pt=Z.slice().reverse();return{type:"Feature",properties:{site:p(z),area_m2:tt,move_m:mt,vegetation_m2:j[1],mean_slope_degrees:F.slope,building_detections:W,screened_at:G,positions_tested:wt,habitat_checks:w.map((Dt,St)=>({layer:Dt,count:U[St],url:t.sources[St]})),sources:"ESA WorldCover 2021 CC BY 4.0 + modified Copernicus Sentinel data 2026, Copernicus GLO-30, Microsoft Global ML Footprints, Environment Agency Abu Dhabi",status:"Illustrative screening only. Field verification and permits required."},geometry:{type:"Polygon",coordinates:[[...Pt,Pt[0]]]}}})},M=window.document.createElement("a");M.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/geo+json"})),M.download="Liwa-three-sites.geojson",M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),5e3)}l.addEventListener("click",S=>{let M=S.target.closest("button");if(!M)return;let{action:C,site:z,layer:Z}=M.dataset;if(z!==void 0)return T(+z);if(Z)return b.changeLayer(Z);switch(C){case"check":P(1);break;case"more":P(2);break;case"replay":_=0,P(0);break;case"back":P(m-1);break;case"fit":b.frameSites();break;case"north":b.preset("top");break;case"focus":b.frameSites(!0,!0),innerWidth<791&&scrollTo(0,0);break;case"plus":b.zoom(1.4);break;case"minus":b.zoom(1/1.4);break;case"evidence":O();break;case"close":h("sources").close();break;case"use":e(t.facts[x],p(x));break;case"export":k();break}}),I(),b.exaggerate(1.6);let N,V=()=>{clearTimeout(N),N=setTimeout(()=>b.frameSites(!1),160)};return window.addEventListener("resize",V),()=>{clearTimeout(N),window.removeEventListener("resize",V),b.dispose(),i.remove()}}function sg([i,t],[e,r,a,s]){let l=6378137*i*Math.PI/180,h=6378137*Math.asinh(Math.tan(t*Math.PI/180));return[(l-e)/(a-e),(s-h)/(s-r)]}var Dd=i=>new Date(i.date+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),lg=i=>new Promise((t,e)=>{let r=new Image;r.onload=()=>t(r),r.onerror=e,r.src=i}),Fa=i=>'<i data-lucide="'+i+'"></i>';function cg(i,t,e,r){let a=X=>e.coords.map(nt=>sg(nt,X.bbox)).every(nt=>nt.every(ut=>ut>=0&&ut<=1)),s=t.find(a)||t[0],l=0,h=s.frames.length-1,u=!1,d=0,p=!1,m=36,x=1,_=.5,b=.5,T=0,y=!1,g,I,P=new Map;i.innerHTML=`<section id="archive"><div class="timeBar"><div><div class="eyebrow">SENTINEL-2 &nbsp; / &nbsp; 2018\u20132026</div><h1>Al Dhafra from space</h1></div>
 <div class="timeSettings"><label>${Fa("map-pin")}<select id="region" aria-label="Satellite location">${t.map((X,nt)=>'<option value="'+nt+'" '+(X===s?"selected":"")+">"+X.name+(a(X)?" \xB7 Your site":"")+"</option>").join("")}</select></label>
 <div class="segmented"><button data-tm="rgb" class="chosen">True colour</button><button data-tm="green">${Fa("leaf")}Vegetation</button></div></div></div>
 <div id="timeStage"><canvas aria-label="Satellite comparison. Drag to pan, use plus or minus to zoom."></canvas>
 <div class="timeStamp left"></div><div class="timeStamp right"></div>
 <div id="separator" tabindex="0" role="slider" aria-label="Comparison divider" aria-valuemin="3" aria-valuemax="97"><b>${Fa("arrow-left-right")}</b></div>
 <div id="timeTools" class="float"><button data-tm="center" aria-label="Fit scene" title="Fit scene">${Fa("scan")}</button><button data-tm="in" aria-label="Zoom in">+</button><button data-tm="out" aria-label="Zoom out">\u2212</button></div>
 <div id="timeInfo"></div><span id="timeCredits">Modified Copernicus Sentinel data \xB7 <button data-tm="info">Scene details</button></span>
 <span id="timeWait" role="status">Loading archive\u2026</span></div>
 <div id="timeStrip"><div class="timeControl"><button data-tm="play" aria-label="Play timeline"></button><div><button data-tm="mode"></button><small id="timeHelp"></small></div></div>
 <div id="frames"></div></div><dialog id="timeSources"></dialog></section>`;let w=X=>i.querySelector("#"+X),O=X=>i.querySelector('[data-tm="'+X+'"]'),k=w("timeStage"),N=k.querySelector("canvas"),V=N.getContext("2d"),S=w("separator"),M=(X,nt,ut)=>Math.max(nt,Math.min(ut,X));function C(){let X=e.coords.map(nt=>sg(nt,s.bbox));g=a(s)?X:null,_=b=.5,x=1,g&&(_=X.reduce((nt,ut)=>nt+ut[0],0)/X.length,b=X.reduce((nt,ut)=>nt+ut[1],0)/X.length)}function z(X){if(!P.has(X.key)){let nt="/archive/"+X.key;P.set(X.key,Promise.all([lg(nt+".webp"),lg(nt+".png")]).then(([ut,Mt])=>{let Et=document.createElement("canvas");Et.width=Et.height=320;let jt=Et.getContext("2d");jt.drawImage(Mt,0,0);let me=jt.getImageData(0,0,320,320),H=me.data,oe=new Uint8Array(H.length/4);for(let Ot=0;Ot<H.length;Ot+=4){let Vt=H[Ot];oe[Ot/4]=Vt,H[Ot]=Vt===4?164:15,H[Ot+1]=Vt===4?252:35,H[Ot+2]=Vt===4?77:52,H[Ot+3]=Vt===4?215:[5,6].includes(Vt)?65:145}return jt.putImageData(me,0,0),{rgb:ut,mask:Et,classes:oe}}).catch(ut=>{throw P.delete(X.key),ut}))}return P.get(X.key)}let Z,F=null;function W(){if(!Z)return;let X=N.width,nt=N.height,ut=Math.max(X,nt)*x;_=M(_,X/(ut*2),1-X/(2*ut)),b=M(b,nt/(ut*2),1-nt/(2*ut));let Mt=X/2-_*ut,Et=nt/2-b*ut;function jt(me){V.imageSmoothingEnabled=!0,V.drawImage(me.rgb,Mt,Et,ut,ut),u&&(V.imageSmoothingEnabled=!1,V.drawImage(me.mask,Mt,Et,ut,ut))}jt(Z[1]),p||(V.save(),V.beginPath(),V.rect(0,0,X*m/100,nt),V.clip(),jt(Z[0]),V.restore()),g&&(V.beginPath(),g.forEach(([me,H],oe)=>oe?V.lineTo(Mt+me*ut,Et+H*ut):V.moveTo(Mt+me*ut,Et+H*ut)),V.closePath(),V.lineWidth=5,V.strokeStyle="#112b29a8",V.stroke(),V.lineWidth=2.6,V.strokeStyle="#fff",V.stroke()),S.hidden=p,S.style.left=m+"%",S.setAttribute("aria-valuenow",Math.round(m))}function U(){let X=s.frames;w("frames").innerHTML=X.map((nt,ut)=>'<button data-year="'+ut+'" class="'+(ut===h?"last":ut===l&&!p?"first":"")+'" style="background-image:linear-gradient(0deg,#051d1bec,transparent),url(/archive/'+nt.key+'.webp)" title="'+Dd(nt)+'"><span>'+nt.date.slice(0,4)+"</span></button>").join(""),O("play").innerHTML=Fa(d?"pause":"play"),O("play").setAttribute("aria-label",d?"Pause timeline":"Play timeline"),O("mode").innerHTML=Fa(p?"columns-2":"image")+(p?"Compare dates":"Single image"),w("timeHelp").textContent=p?"Pick a frame":F===null?"Pick two years":"Compare "+X[F].date.slice(0,4)+" with\u2026",O("green").classList.toggle("chosen",u),O("rgb").classList.toggle("chosen",!u),r()}function j(){if(p)return null;let[X,nt]=Z.map(Mt=>Mt.classes),ut=0;for(let Mt=0;Mt<X.length;Mt++)X[Mt]<4||X[Mt]>6||nt[Mt]<4||nt[Mt]>6||(ut+=+(nt[Mt]===4)-+(X[Mt]===4));return ut*.04}function G(X){return X===null||!u?"":'<strong class="vegDelta">'+(X>0?"+":"")+X.toFixed(2)+" ha \xB7 Scene vegetation change</strong>"}async function tt(){U();let X=++T,nt=s.frames,ut=nt[l],Mt=nt[h];delete k.dataset.archive,w("timeWait").hidden=!1,w("timeWait").textContent="Loading archive\u2026";try{let Et=await Promise.all([z(p?Mt:ut),z(Mt)]);if(X!==T||y)return;Z=Et;let jt=j();k.dataset.archive=JSON.stringify({region:t.indexOf(s),dates:p?[Mt.date]:[ut.date,Mt.date],delta:jt});for(let[me,H]of[["left",ut],["right",Mt]]){let oe=i.querySelector(".timeStamp."+me);oe.hidden=me==="left"&&p,oe.innerHTML=Dd(H)+(u?"<small>"+H.vegetation+"% of valid scene pixels</small>":"")}w("timeInfo").innerHTML=G(jt)+(u?'<span class="leafMark"></span> ':"")+(g?"White outline \xB7 Selected site":"6.4 km archive \xB7 "+s.name)+"<span> \xB7 Drag to pan</span>",w("timeWait").hidden=!0,W()}catch{!y&&X===T&&(mt(),U(),w("timeWait").textContent="Frame unavailable. Select another date.")}}function mt(){clearInterval(d),d=0}function wt(X){mt(),p?h=X:F===null?(F=X,X!==l&&X!==h&&(Math.abs(X-l)<=Math.abs(X-h)?l=X:h=X)):(F!==X&&(l=Math.min(F,X),h=Math.max(F,X)),F=null),tt()}function Pt(){mt(),F=null,p=!p,p||(l=0,h===0&&(h=s.frames.length-1),m=50),tt()}function Dt(){mt(),U(),w("timeSources").innerHTML='<div class="row"><h2>Scene details</h2><button data-tm="close" class="subtle">Close</button></div><p>Each image covers the same 6.4 km square at '+s.name+". The viewport crops the square to fill your screen. Drag to see the edges.</p><p>10 m true colour (a fixed display stretch across all dates) and 20 m scene classification from Sentinel-2 Level 2A. Green shows the vegetation class. Percentages refer to the whole archive square, among pixels classified as vegetation, bare ground or water. The net change compares only pixels valid on both dates across the entire 6.4 km square. Each 20 m pixel represents about 0.04 ha. This is a change in classification, independent of your outline or zoom. Seasonal conditions and processing changes affect the results. A colour difference alone cannot establish habitat loss.</p>"+s.frames.map(X=>"<p><b>"+Dd(X)+"</b> \xB7 "+X.valid+'% valid<br><a target="_blank" rel="noopener" href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'+X.scene+'">'+X.scene+"</a></p>").join("")+"<small>Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026) via Earth Search and AWS.</small>",w("timeSources").showModal()}function St(X){x=M(x*X,1,6),W()}i.onclick=X=>{let nt=X.target.closest("button")?.dataset;if(nt){if(nt.year!==void 0)return wt(+nt.year);switch(nt.tm){case"in":St(1.4);break;case"out":St(1/1.4);break;case"center":C(),W();break;case"info":Dt();break;case"close":w("timeSources").close();break;case"rgb":case"green":u=nt.tm==="green",tt();break;case"mode":Pt();break;case"play":if(d){mt(),U();break}F=null,p=!0,h=0,d=setInterval(()=>{if(h===s.frames.length-1){mt(),U();return}h++,tt()},1600),tt();break}}},w("region").onchange=X=>{mt(),F=null,s=t[+X.target.value],P.clear(),l=0,h=s.frames.length-1,p=!1,m=50,C(),tt()},S.onkeydown=X=>{["ArrowRight","ArrowLeft"].includes(X.key)&&(m=M(m+(X.key==="ArrowRight"?3:-3),3,97),W(),X.preventDefault())};for(let X of[S,N])X.onpointerdown=nt=>{X.setPointerCapture(nt.pointerId),I={x:_,y:b,l:nt.clientX,t:nt.clientY}},X.onpointermove=nt=>{if(!X.hasPointerCapture(nt.pointerId)||!I)return;let ut=N.getBoundingClientRect(),Mt=Math.max(ut.width,ut.height)*x;X===S?m=M(100*(nt.clientX-ut.left)/ut.width,3,97):(_=I.x-(nt.clientX-I.l)/Mt,b=I.y-(nt.clientY-I.t)/Mt),W()};N.onwheel=X=>{X.preventDefault(),St(X.deltaY>0?.87:1.15)};let Xt=new ResizeObserver(()=>{N.width=k.clientWidth*1.5,N.height=k.clientHeight*1.5,W()});return Xt.observe(k),C(),tt(),()=>{y=!0,mt(),Xt.disconnect(),P.clear(),i.remove()}}var F1={Box:Ru,Map:id,Folder:Zu,Layers3:Na,Bookmark:Pu,Download:Ho,ChevronDown:ku,Menu:ad,Search:bd,Hand:Yu,Pentagon:pd,SquareDashedMousePointer:xc,Upload:Rd,Globe2:fc,Scan:Zo,Plus:qo,Minus:Wo,Satellite:vd,Layers:Na,MapPin:Go,Pencil:fd,Check:Du,TriangleAlert:Ua,SlidersHorizontal:Td,ArrowRight:Bo,ArrowUpRight:zo,ArrowLeft:Fo,Compass:Fu,Copy:Bu,Undo2:Pd,Trash2:Ed,FileJson:Gu,Printer:gd,Save:yd,X:Yo,Leaf:$u,ShieldCheck:Md,Info:ju,LocateFixed:Qu,Route:_d,Move:cd,CheckCircle2:uc,LoaderCircle:pc,FilePlus2:Wu,ArrowLeftRight:Eu,Droplets:zu,Clock:Uu,MousePointer2:ld,SquareDashed:_c,ChevronRight:Nu,RefreshCw:xd,FileText:qu,FolderOpen:Xu,ShieldAlert:wd,Maximize2:rd,Minimize2:od,Mountain:sd,Building2:Lu,View:Id,Focus:Vo,Orbit:hd,UserRound:vc,LogOut:ed,LockKeyhole:td,PanelRight:ud,History:Ju,Tent:Ad,Sparkles:gc,Play:md,Pause:dd,Columns2:dc,Image:Ku,Shuffle:Sd,Car:Iu,Users:Ld,ChevronLeft:Ou,Eye:Vu,EyeOff:Hu,Move3d:mc,TreePine:Cd,MapPinned:nd,RotateCcw:Xo},At=i=>document.getElementById(i),De=i=>'<i data-lucide="'+i+'"></i>',oi=()=>ag({icons:F1}),Si=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Je=(i,t=2)=>Number(i).toLocaleString("en-US",{maximumFractionDigits:t}),Xn=i=>i>0&&i<50?"<0.01":Je(i/1e4),Fd=["#ddae67","#438c5f","#539fc2","#bb7959","#9fb956","#9394b5"],ts=["Bare or sparse","Vegetation","Water & wetland","Built-up land","Cropland","Unknown"],B1='<a href="https://esa-worldcover.org/en/data-access">\xA9 ESA WorldCover 2021</a> \xB7 Modified Copernicus Sentinel (2021, 2026)',Gd=[["Al Dhafra",23.94,52.88,8],["Liwa Oasis",23.1403,53.7771,15],["Al Mirfa",24.095,53.49,14],["Madinat Zayed",23.652,53.704,13],["Moreeb Dune",22.971,53.786,14],["Ghayathi",23.84,52.81,13],["Ruwais",24.112,52.729,13],["Sir Bani Yas Island",24.32,52.59,12],["Dalma Island",24.49,52.29,12],["Sila",24.06,51.75,13],["Al Dhannah",24.11,52.73,13],["Marawah Island",24.3,53.25,12]],we=Ge.default.map("map",{minZoom:6,maxZoom:19,zoomControl:!1,attributionControl:!1,zoomSnap:.25,maxBounds:[[21.5,49],[26.3,56.5]],maxBoundsViscosity:.85,preferCanvas:!1}).setView([23.1403,53.7771],16);Ge.default.control.attribution({prefix:!1}).addTo(we);var Mc=ig(we),gr=At("planner"),$o=()=>gr.classList.contains("compact");function qr(i){gr.classList.toggle("compact",!i),At("fold").setAttribute("aria-expanded",String(i)),At("fold").title=i?"Minimise site details":"Expand site details",At("fold").setAttribute("aria-label",At("fold").title)}function Wd(i){let t=At("expandMap");gr.classList.toggle("immersive",i),t.setAttribute("aria-pressed",String(i)),t.title=i?"Restore planner":"Full map",t.setAttribute("aria-label",t.title),t.innerHTML=De(i?"minimize-2":"maximize-2"),oi(),we.invalidateSize({pan:!0,animate:!1}),document.querySelector("header").inert=i}function pg(){let{x:i,y:t}=we.getSize(),e=gr.classList.contains("immersive")||ve!=="pan";if(innerWidth<=850){let s=e?66:Math.min(t*.48,$o()?194:250);return{paddingTopLeft:[31,Math.min(t*.28,ve!=="pan"?150:117)],paddingBottomRight:[44,s]}}let a=e?0:$o()?Math.min(245,i*.2):At("sitePanel").offsetWidth+24;return{paddingTopLeft:[Math.min(100,i*.12),Math.min(83,t*.2)],paddingBottomRight:[Math.max(58,a),Math.min(74,t*.16)]}}Ge.default.control.scale({imperial:!1,position:"bottomright",maxWidth:100}).addTo(we);var kd={maxZoom:19,keepBuffer:1,updateWhenIdle:!0},Bd={sat:Ge.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{...kd,attribution:'Imagery \xA9 <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community'}),street:Ge.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{...kd,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}),cover:Ge.default.tileLayer("/tiles/{z}/{x}/{y}.png",{...kd,maxNativeZoom:16,attribution:B1})},Ko,hg,mg=0,zd=0;function wn(i,t=4600){clearTimeout(hg),(document.body.classList.contains("in3d")?At("world"):At("stage")).append(At("toast")),At("toast").textContent=i,At("toast").hidden=!1,hg=setTimeout(()=>At("toast").hidden=!0,t)}function qd(i){Ko&&we.removeLayer(Bd[Ko]),Ko=i,At("layerLabel").textContent={sat:"Satellite",cover:"Land cover",street:"Streets"}[i],mg=zd=0,Bd[i].addTo(we);for(let t of At("layers").children)t.classList.toggle("on",t.dataset.act===i);At("legend").hidden=i!=="cover",At("legend").innerHTML=ts.map((t,e)=>'<span><i class="dot" style="background:'+Fd[e]+'"></i>'+t+"</span>").join("")}for(let i of["sat","street"])Bd[i].on("tileload",()=>{Ko===i&&zd++}).on("tileerror",()=>{Ko===i&&++mg>=4&&!zd&&(qd("cover"),wn("Online tiles unavailable. Showing local land cover."))});var z1=[[53.77536,23.14125],[53.77696,23.14193],[53.77933,23.14097],[53.77965,23.13972],[53.77774,23.13849],[53.77517,23.1391]],bi=i=>i.map(([t,e])=>[e,t]),gg=i=>[i.latlng.lng,i.latlng.lat],Tc=()=>crypto.randomUUID(),dt={id:Tc(),name:"Liwa Oasis",A:null,B:null,exclude:[],radius:1e3,inputs:[1e3,1.5,60],checks:{},example:!0},Le="A",Ve="overview",ve="pan",Be=[],On=!1,pr=[],xn=!1,Jo=Ge.default.layerGroup().addTo(we),bc=Ge.default.layerGroup().addTo(we),ug=Ge.default.layerGroup().addTo(we);function H1(){if(ug.clearLayers(),At("stage").classList.toggle("far",we.getZoom()<=12),!(we.getZoom()>12))for(let[i,t,e]of Gd.slice(1,-2))Ge.default.marker([t,e],{icon:Ge.default.divIcon({className:"locality",html:i,iconSize:[120,20]}),interactive:!1}).addTo(ug)}we.on("zoomend",H1);function wi(){let i=[dt.A,dt.B].filter(Boolean).flatMap(t=>t.coords);i.length?we.fitBounds(bi(i),{...pg(),maxZoom:17.5,animate:!1}):Hd()}function Hd(){we.fitBounds([[22.55,51.47],[24.78,54.25]],{...pg(),animate:!1})}var V1=(i,t)=>'<div class="badge '+i+'"><b>'+i+"</b>"+Xn(t.area)+" ha</div>";function Va(){Jo.clearLayers();for(let i of dt.exclude)Ge.default.polygon(bi(i),{color:"#f8c6c5",dashArray:"5 5",weight:2,fillColor:"#c33644",fillOpacity:.45,interactive:!1}).addTo(Jo);for(let i of["A","B"]){let t=dt[i];if(!t||ve==="draw"||(ve==="edit"||ve==="move")&&i===Le)continue;let e=bi(t.coords),r=Le===i,a=i==="A"?"#e1ff70":"#74ebfa";Ge.default.polygon(e,{color:"#152d2b",weight:5,opacity:.5,fill:!1,interactive:!1}).addTo(Jo);let s=Ge.default.polygon(e,{color:a,weight:r?3:2.5,fillOpacity:r?.24:.16,dashArray:r?null:"9,5",interactive:ve==="pan",bubblingMouseEvents:!1}).addTo(Jo);if(s.on("click",()=>jo(i)),ve==="pan"){let l=s.getCenter();Ge.default.marker(l,{icon:Ge.default.divIcon({className:"siteBadge",html:V1(i,t),iconSize:[106,32]}),interactive:!0}).on("click",()=>jo(i)).addTo(Jo)}}}function jo(i){ve!=="pan"||!dt[i]||On||(Le=i,Va(),Zn())}function mr(i){Yr&&(we.removeLayer(Yr),Yr=null),ve=i,gr.classList.toggle("sketch",i!=="pan"),Be=[],pr=[],bc.clearLayers(),i!=="pan"&&At("stage").scrollIntoView({block:"nearest"}),(i==="edit"||i==="move")&&(wi(),Be=structuredClone(dt[Le].coords)),i==="pan"?(we.doubleClickZoom.enable(),we.getContainer().classList.remove("drawing")):(we.doubleClickZoom.disable(),we.getContainer().classList.add("drawing")),At("tools").hidden=i==="pan",At("toolbar").hidden=i!=="pan",Va(),Zr(),Zn()}function Zr(){if(bc.clearLayers(),ve==="pan")return;let i=ve==="edit"||ve==="move";At("tools").innerHTML='<div class="toolText">'+(ve==="move"?"Drag the center handle to move":i?"Drag points \u2022 tap an edge to add \u2022 right-click to remove":(ve==="exclude"?"Exclude area":"New site")+" \xB7 "+Be.length+" points \xB7 "+(Be.length<3?"Tap map to add points":"Tap first point to close"))+'</div><div class="toolButtons"><button data-act="back" '+((i?!pr.length:!Be.length)?"disabled":"")+">"+De("undo-2")+'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" '+(Be.length<3||On?"disabled":"")+">"+De("check")+(i?"Apply":"Finish")+"</button></div>",oi();let t=ve==="exclude"?"#ff9a88":"#e2ff89",e=bi(Be),r=(e.length>=3?Ge.default.polygon:Ge.default.polyline)(e,{color:t,weight:3,dashArray:"7 4",fillOpacity:.25,interactive:ve==="edit",bubblingMouseEvents:!1}).addTo(bc);ve==="edit"&&r.on("click",s=>{let l=we.latLngToLayerPoint(s.latlng),h=-1,u=14;e.forEach((d,p)=>{let m=Ge.default.LineUtil.pointToSegmentDistance(l,we.latLngToLayerPoint(d),we.latLngToLayerPoint(e[(p+1)%e.length]));m<u&&(u=m,h=p)}),h!==-1&&Be.length<200&&(pr.push(structuredClone(Be)),Be.splice(h+1,0,gg(s)),Zr())}),(ve==="move"?[r.getCenter()]:e).forEach((s,l)=>{let h=Ge.default.marker(s,{icon:Ge.default.divIcon({className:"node "+(l?"":"first")+(ve==="move"?" moving":""),html:ve==="move"?De("move"):"",iconSize:ve==="move"?[38,38]:[14,14]}),draggable:i,keyboard:!0,autoPan:!0}).addTo(bc);h.on("click",()=>{!i&&l===0&&e.length>=3&&Xd()}),h.on("contextmenu",()=>{ve==="edit"&&Be.length>3&&(pr.push(structuredClone(Be)),Be.splice(l,1),Zr())}),h.on("dragstart",()=>pr.push(structuredClone(Be))),h.on("drag",()=>{let u=h.getLatLng();ve==="move"?Be=pr.at(-1).map(([d,p])=>[d+u.lng-s.lng,p+u.lat-s.lat]):Be[l]=[u.lng,u.lat],r.setLatLngs(bi(Be))}),h.on("dragend",Zr)}),oi()}we.on("click",i=>{if(At("suggest").hidden=!0,!(!["draw","exclude"].includes(ve)||On)){if(Be.length>=200)return wn("Limit of 200 points reached.");Be.length&&i.latlng.distanceTo(bi([Be.at(-1)])[0])<1||(Be.push(gg(i)),Zr())}});async function Mi(i,t="analyze"){let e=await fetch("/api/"+t,{method:i===void 0?"GET":"POST",signal:AbortSignal.timeout(45e3),headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}),r=await e.json();if(!e.ok)throw Object.assign(Error(r.error||"Unable to process request."),{status:e.status});return r}function G1(i){let t=Ge.default.latLng(i[1],i[0]),e=Gd.slice(1).map(([r,a,s])=>[t.distanceTo([a,s]),r]).sort((r,a)=>r[0]-a[0]);return e[0][0]<2e4?e[0][1]:"Al Dhafra"}var xg;async function za(i,t="Processing\u2026"){if(!On){On=!0,xg=t,Zn();try{await i()}catch(e){wn(e.message||"Unable to complete action.",7e3)}finally{On=!1,Zn(),ve!=="pan"&&Zr()}}}async function Xd(){Be.length<3||await za(async()=>{let i=ve,t=await Mi({coords:Be,exclude:dt.exclude});if(i==="exclude"){if(dt.exclude.length>=25)throw Error("Maximum of 25 exclusions reached.");let e=[...dt.exclude,t.coords],r=await Mi({coords:dt.A.coords,exclude:e});dt.exclude=e,dt.A=r,dt.B=null,delete dt.checks.B,Le="A",Ve="overview"}else i==="draw"?Ac(t):(Le==="B"&&(t.distance=we.distance(bi([dt.A.center])[0],bi([t.center])[0]),dt.total=null),dt[Le]=t,delete dt.checks[Le],dt.example=!1,Le==="A"&&delete dt.origin,Le==="A"&&(dt.B=null,delete dt.checks.B),Ve="overview");xn=!0,mr("pan"),wi(),wn(i==="exclude"?"Exclusion added. Run a new search.":"Footprint analyzed.")})}function Ac(i,t){dt={...dt,revision:void 0,updated:void 0,total:null,id:Tc(),A:i,B:null,exclude:[],name:t||G1(i.center),example:!1,origin:void 0,checks:{}},Le="A",Ve="overview"}async function wc(){await za(async()=>{let i;try{i=await Mi({coords:dt.A.coords,radius:dt.radius,exclude:dt.exclude});let l=i.screening,h=u=>Array.isArray(u)&&u.length===fr.length&&u.every(d=>Number.isInteger(d)&&d>=0);if(!h(l?.original)||i.best&&(!h(l.alternative)||l.alternative.some(u=>u>0)))throw Error("Six-layer screening is unavailable. Refresh and retry.")}catch(l){Pn("Search incomplete","<p>"+Si(l.message)+"</p>"+(dt.B?"<p>Your previous alternative is unchanged.</p>":"")+Ae("retrySearch","refresh-cw","Retry search")+Ae("settings","sliders-horizontal","Search settings"));return}let{original:t,alternative:e,skipped:r,sources:a}=i.screening,s=Date.now();dt.total=i.total,dt.B=i.best,dt.checks.A={counts:t,sources:a,time:s},delete dt.checks.B,dt.B&&(dt.checks.B={counts:e,sources:a,time:s},dt.B.search={skipped:r,radius:i.radius}),Le=dt.B?"B":"A",Ve=dt.B?"compare":"overview",dt.B&&qr(!0),xn=!0,Va(),wi(),dt.B||Pn("No lower-impact move found","<p>We tested "+Je(i.total)+" positions within "+Je(i.radius)+" m. No move met all six habitat, land cover and exclusion rules while improving on A.</p>"+(r?"<p>"+Je(r)+" otherwise eligible positions touched mapped habitats.</p>":"")+(i.radius<2e3?Ae("settings","sliders-horizontal","Try a wider search"):"")+Ae("close","map","Return to site A"))},"Screening six habitat layers\u2026")}var dg="";function Zn(){Ve!==dg&&(At("insight").scrollTop=0,dg=Ve);let i=dt[Le];if(!i){At("siteTop").innerHTML='<div class="empty">Reading environmental data\u2026</div>',oi();return}let t=Le;At("siteTop").innerHTML='<div class="row"><span class="eyebrow">'+(dt.example?"Al Dhafra \xB7 Example":"Al Dhafra \xB7 Site plan")+"</span>"+(dt.B?'<div class="switch"><button data-act="A" class="'+(t==="A"?"on":"")+'">Site A</button><button data-act="B" class="'+(t==="B"?"on":"")+'">Site B</button></div>':"")+'</div><div class="heading"><h1><button data-act="fold" title="Toggle site details">'+Si(dt.name)+'</button></h1><button data-act="rename" aria-label="Rename site">'+De("pencil")+'</button></div><button class="copy" data-act="copy">'+De("map-pin")+i.center[1].toFixed(5)+"\xB0 N, "+i.center[0].toFixed(5)+"\xB0 E "+De("copy")+"</button>",At("tabs").innerHTML=[["overview","Overview"],["checks","Habitats"],["water","Refills"],...dt.B?[["compare","Compare"]]:[]].map(([r,a])=>'<button data-act="'+r+'" class="'+(Ve===r?"on":"")+'">'+a+"</button>").join("");let e=dt.checks[t];At("insight").innerHTML=Ve==="overview"?q1(i,e):Ve==="checks"?X1(e):Ve==="water"?J1():Y1(),At("foot").innerHTML=ve!=="pan"?'<div class="muted">Finish drawing or cancel to return to your plan.</div>':On?'<button class="green wide" disabled>'+De("loader-circle")+xg+"</button>":Ve==="water"?'<button class="green wide" data-act="event">'+De("tent")+" Plan event in 3D</button>":Ve==="checks"?'<button class="green wide" data-act="runChecks">'+De("shield-check")+(e?"Refresh":"Check")+" site "+Le+'</button><div class="fine">Shares the outline with AD-SDI and, if needed, EAD.</div>':Ve==="compare"?'<button class="green wide" data-act="reject">'+De("refresh-cw")+'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>':'<div class="split"><button class="green" data-act="find">'+De("route")+(dt.B?"Search again":"Find alternative")+De("arrow-right")+'</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">'+De("sliders-horizontal")+'</button></div><div class="searchNote">6 habitat layers \xB7 '+Je(dt.radius)+" m \xB7 Area sent to AD-SDI</div>",Ve==="checks"&&Mc.sync(),Ve==="water"&&_g(),oi()}function W1(i,t){return'<div class="stats">'+[i,t].map(([e,r,a])=>"<div><span>"+e+"</span><b>"+r+" <em>"+a+"</em></b></div>").join("")+"</div>"}function q1(i,t){let e=i.cover.map((l,h)=>({n:l,i:h,p:l/i.area*100})).sort((l,h)=>h.n-l.n),r=l=>l>0&&l<.05?"&lt;0.1":Je(l,1),a=t?.counts.some(l=>l>0),s="ESA WorldCover 2021"+(i.sentinel?" + Sentinel-2, Dec 2026"+(i.sentinel<.999?" ("+Je(i.sentinel*100,1)+"% coverage)":""):"");return W1(["Site area",Xn(i.area),"ha"],$o()?["Vegetation",Xn(i.cover[1]),"ha"]:["Perimeter",i.perimeter<1e3?Je(i.perimeter,0):Je(i.perimeter/1e3),i.perimeter<1e3?"m":"km"])+'<h2>Land cover</h2><div class="stack">'+e.map(({p:l,i:h})=>'<div style="background:'+Fd[h]+";width:"+l+'%"></div>').join("")+"</div>"+e.filter(({n:l},h)=>l>.01||h<3).map(({i:l,n:h,p:u})=>'<div class="metric"><span><i class="dot" style="background:'+Fd[l]+'"></i>'+ts[l]+"</span><small>"+Xn(h)+" ha</small><b>"+r(u)+"%</b></div>").join("")+'<details class="dataNote"><summary>How we measured this</summary><p>'+s+" \xB7 "+i.resolution+' m grid. Areas show overlap with mapped land classes. Check conditions on site.</p><button class="text" data-act="sources">See all sources</button></details>'+(i.excluded||i.cover[2]+i.cover[3]+i.cover[4]+i.cover[5]>.001?'<div class="warn">'+De("triangle-alert")+(i.excluded?"Overlaps a drawn exclusion.":"The search avoids built areas, water, crops and unmapped land.")+"</div>":"")+(t?'<button class="callout" data-act="checks">'+De("shield-alert")+"<span><b>"+(a?"Habitat overlap flagged":t.counts.includes(null)?"Incomplete habitat check":"Habitat review")+"</b><small>"+(a?"Review official matches before planning.":"View the last screening result.")+"</small></span>"+De("chevron-right")+"</button>":"")+(dt.exclude.length?'<button class="text" data-act="undoEx">Undo last exclusion ('+dt.exclude.length+")</button>":"")}function X1(i){return"<div class='checkIntro'>Site "+Le+" \xB7 "+(i?i.counts.filter(Number.isInteger).length+" of 6 checked":"Select an eye to view a layer")+"</div>"+fr.map((t,e)=>{let r=i?.counts[e],a=hc(i,e);return'<div class="check"><button class="seeLayer" data-habitat="'+e+'" data-act="habitat'+e+'">'+De("eye")+"</button><div><span>"+t+'</span><a target="_blank" rel="noopener" href="'+a.url+'">'+a.label+" "+De("arrow-up-right")+'</a></div><b class="'+(r>0?"amber":"")+'">'+(i?r==null?"Unknown":r===0?"No match":r+" found":"\u2014")+"</b></div>"}).join("")+(i?'<p class="muted">'+(i.archived?"Challenge snapshot \xB7 ":"Checked \xB7 ")+Si(new Date(i.time).toLocaleString())+"</p>"+(i.counts.some(t=>t===null)?'<p class="partialCheck" role="status">Only '+i.counts.filter(t=>t!==null).length+" of 6 layers responded. Unknown layers still need review.</p>":""):"")+'<p class="warn">'+De("triangle-alert")+'Check matches in the field. Zero matches or a blank map cannot establish clearance.</p><small class="note">Protected areas can include proposals. EAD fallback maps may differ. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'}function Z1(i){let t=dt.checks.B?.counts;if(!t||t.length!==6||t.some(r=>!Number.isInteger(r)))return'<p class="warn">Incomplete habitat check. Review site B before planning.</p>';if(t.some(r=>r>0))return'<p class="warn">Habitat overlap at B. Run a new search before planning.</p>';let e=i.search?.skipped;return'<div class="screenSummary">'+De("shield-check")+"<div><b>Site B \xB7 No matches in 6 layers</b>"+(e?"<small>"+Je(e)+(e===1?" other position was":" other positions were")+" ruled out for habitat overlap.</small>":"")+"</div></div>"}function Y1(){let{A:i,B:t}=dt,e=i.cover[1]-t.cover[1];return Z1(t)+"<p>"+Je(t.distance,0)+" m between centers \xB7 "+(dt.total===null?"Manual comparison":Je(dt.total)+" positions tested")+"</p>"+(Math.abs(i.area-t.area)>5?'<p class="warn">Footprints differ in size. A: '+Xn(i.area)+" ha \xB7 B: "+Xn(t.area)+" ha</p>":"")+'<div class="result"><b>'+Xn(Math.abs(e))+" ha</b><div>"+(Math.abs(e)<.01?"No change in":e>0?"Less":"More")+' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>'+ts.map((r,a)=>i.cover[a]===0&&t.cover[a]===0?"":'<div class="metric"><span>'+r+"</span><b>"+Xn(i.cover[a])+"</b><b>"+Xn(t.cover[a])+"</b></div>").join("")+'<button class="rim wide" data-act="reviewB">Review site B habitats '+De("arrow-right")+'</button><small class="note">Verify habitat boundaries, access and permissions locally.</small>'}function J1(){return"<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>"+["Visitor-days","Beverage litres per visitor-day","Share supplied by refills (%)"].map((i,t)=>"<label>"+i+'<input id="water'+t+'" data-water="'+t+'" type="number" min="0" step="'+(t===1?"0.1":"1")+'" max="'+[1e7,100,100][t]+'" value="'+dt.inputs[t]+'"></label>').join("")+'<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'}function _g(){let i=[0,1,2].map(s=>At("water"+s));if(i.some(s=>!s.value||!s.validity.valid)){At("waterResult").textContent="Enter valid nonnegative values and 0\u2013100%.";return}dt.inputs=i.map(s=>+s.value);let[t,e,r]=dt.inputs,a=t*e*r/100;At("waterResult").innerHTML='<div class="result"><b>'+Je(a)+" L</b>via refills out of "+Je(t*e)+" L<br>"+Je(a*2)+" half-litre bottle equivalents</div>"}function Pn(i,t){At("modal").innerHTML='<div class="row"><h2>'+i+'</h2><button class="subtle" data-act="close" aria-label="Close">'+De("x")+"</button></div>"+t,At("dialog").open||At("dialog").showModal(),oi()}var qn=()=>At("dialog").close(),Ae=(i,t,e,r="")=>'<button class="option" data-act="'+i+'">'+De(t)+"<span>"+e+(r?"<small>"+r+"</small>":"")+"</span>"+De("chevron-right")+"</button>",Zd="darb.earth.v2",Sc=[],Od=!1;function K1(){Pn("Plan in Al Dhafra","<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. The planner skips sites touching any of six mapped layers, then favours less vegetation overlap and a shorter move.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to see the six results for A or B and view each layer on the map. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Studio</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Alternative searches send the search rectangle to AD-SDI. Agency checks share the selected boundary with AD-SDI and, if needed, EAD on request.</small>"+Ae("event","tent","Plan in 3D","Place tents, parking and refill points")+Ae("time","history","Satellite time machine","Compare six dates across Al Dhafra")+Ae("sample","map-pin","Open Liwa example")+Ae("close","arrow-right","Continue exploring"))}function Yd(){let i=JSON.parse(localStorage.getItem(Zd)||"[]");if(!Array.isArray(i))throw Error("Browser storage is unavailable.");return i}async function fg(i=!1){if(Od)return;Od=!0;let t=dt,e=structuredClone(dt),r=JSON.stringify(dt);i&&(e.id=Tc(),delete e.revision,e.name=e.name.slice(0,44)+" copy");let a=document.querySelector("header [data-act=save]");a.disabled=!0;try{{let s=Yd().filter(l=>l.id!==e.id);e.updated=Date.now(),localStorage.setItem(Zd,JSON.stringify([e,...s]))}dt===t&&(JSON.stringify(dt)===r&&(xn=!1),Object.assign(dt,{id:e.id,name:e.name,updated:e.updated,revision:e.revision}),yi&&At("planTitle")?At("planTitle").textContent=dt.name:Zn()),wn("Saved in My plans on this browser.")}catch(s){Pn("Save interrupted","<p>"+Si(s.message)+"</p>"+(s.status===409?Ae("saveCopy","copy","Save as a new plan")+Ae("plans","folder","My plans"):"")+Ae("download","download","Export GeoJSON"))}finally{a.disabled=!1,Od=!1}}async function vg(){Sc=Yd();let i=Sc;Pn("My plans","<p>Saved in this browser. Export GeoJSON for a portable copy.</p>"+(i.length?'<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>':"")+'<div id="savedRows">'+i.map((t,e)=>'<div class="flex">'+Ae("load"+e,"folder-open",Si(t.name),Xn(t.area??t.A.area)+" ha \xB7 "+new Date(t.updated).toLocaleDateString()+(t.revision?" \xB7 v"+t.revision:""))+'<button class="subtle" aria-label="Delete plan" data-act="delete'+e+'">'+De("trash-2")+"</button></div>").join("")+'<p class="empty" '+(i.length?"hidden":"")+">No plans found.</p></div>"+Ae("new","file-plus-2","Draw a new site")+Ae("import","upload","Import GeoJSON")+Ae("sample","map-pin","Open Liwa example")),i.length&&(At("filterPlans").oninput=t=>{let e=0;At("savedRows").querySelectorAll(".flex").forEach((r,a)=>{r.hidden=!i[a].name.toLowerCase().includes(t.target.value.trim().toLowerCase()),r.hidden||e++}),At("savedRows").querySelector(".empty").hidden=!!e})}async function j1(i){let t=Sc[i];confirm("Delete this saved plan?")&&(localStorage.setItem(Zd,JSON.stringify(Yd().filter(e=>e.id!==t.id))),t.id===dt.id&&(dt.id=Tc(),delete dt.revision,xn=!0),await vg())}async function $1(i){if(!Qo())return;let e=Sc[i];Wi("planner"),dt=e,Le="A",Ve="overview",xn=!1,qn(),mr("pan"),wi()}async function Nd(i){try{await i()}catch(t){Pn("Workspace unavailable","<p>"+Si(t.message)+"</p>"+Ae("plans","refresh-cw","Retry"))}}async function Q1(){if(qd("sat"),await wg(),!dt.A)throw Error("Unable to read environmental data.");Sg()}async function yg(){try{await Q1()}catch(i){Pn("Darb Earth is unavailable","<p>"+Si(i.message)+"</p>"+Ae("retryStart","refresh-cw","Reconnect"))}}function bg(){Pn("Data sources",'<h3>Satellite time machine</h3><p>36 Sentinel-2 Level 2A scenes across six 6.4 km windows. Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026). See Scene details for acquisition IDs, dates and classification limits.</p><h3>3D surface \xB7 Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011\u20132015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>'+lc+'</small><h3>Buildings \xB7 Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover \xB7 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 \xB7 6 December 2026</h3><p>Two 4.2 \xD7 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site '+Le+": "+Je(dt[Le].sentinel*100,1)+'%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>The planner queries <a href="https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer" target="_blank">Abu Dhabi Spatial Data Infrastructure (AD-SDI)</a> on request. If a count fails, that category is checked against <a href="https://edp.ead.ae/" target="_blank">Environment Agency \u2013 Abu Dhabi</a> (EAD) using Al Daleela, Critical Habitats or Habitat Map 2020. Herb dunes use subtype 4140 and coastal sabkha 3100. Counts refer to features, not hectares. Sources may differ in vintage and coverage. Eye buttons send the visible map extent to AD-SDI for a reference image. The Liwa Challenge replays a dated EAD snapshot. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search sends the surrounding rectangle to AD-SDI and tests the same shape in 10 m steps. Any contact with a mapped habitat disqualifies a site. All six layers are required. Remaining sites are ranked by vegetation overlap and then distance. Always verify roads, ownership and protected boundaries locally.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles \xA9 Esri and contributors. Street tiles \xA9 OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>')}function tw(){return{type:"FeatureCollection",features:[dt.A,dt.B,...dt.exclude.map(i=>({coords:i}))].map((i,t)=>{if(!i)return null;let e=i.coords.slice();e.reduce((s,[l,h],u)=>{let[d,p]=e[(u+1)%e.length];return s+l*p-h*d},0)<0&&e.reverse();let a=["A","B"][t]||"exclusion";return{type:"Feature",geometry:{type:"Polygon",coordinates:[[...e,e[0]]]},properties:{name:dt.name,event_layout:i.layout||void 0,role:a,area_m2:i.area,perimeter_m:i.perimeter,land_cover_m2:i.cover&&Object.fromEntries(ts.map((s,l)=>[s,i.cover[l]])),grid_m:i.resolution,terrain_summary:i.terrain??null,terrain_credit:i.terrain?lc:void 0,projection:i.epsg,sentinel_fraction:i.sentinel,radius_m:dt.B?.search?.radius??dt.radius,habitat_search:i.search,refill_inputs:dt.inputs,checks:dt.checks[a],layer_order:fr,layer_sources:dt.checks[a]?fr.map((s,l)=>hc(dt.checks[a],l)):void 0,source:"ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 \xB7 \xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",review:"Preliminary. Verify all boundaries locally."}}}).filter(Boolean)}}function ew(){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([JSON.stringify(tw(),null,2)],{type:"application/geo+json"})),i.download=dt.name.replace(/[^\p{L}\p{N} -]/gu,"")+" - Darb Earth.geojson",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e3)}function nw(){let[i,t,e]=dt.inputs;At("print").innerHTML="<h1>Darb Earth \xB7 "+Si(dt.name)+"</h1><p>Al Dhafra \u2022 "+new Date().toLocaleString()+" \xB7 Preliminary site screening</p>"+["A","B"].filter(r=>dt[r]).map(r=>{let a=dt[r],s=dt.checks[r];return"<h2>Site "+r+" \xB7 "+Xn(a.area)+" ha</h2><p>"+a.center.slice().reverse().map(l=>l.toFixed(6)).join(", ")+" \xB7 Perimeter "+Je(a.perimeter)+" m \xB7 Grid "+a.resolution+" m</p><p>"+ts.map((l,h)=>l+" "+Xn(a.cover[h])+" ha").join(" \xB7 ")+(a.terrain?"</p><p>Surface elevation "+Je(a.terrain.minimum,0)+" to "+Je(a.terrain.maximum,0)+" m \xB7 Mean surface slope "+Je(a.terrain.slope,1)+"\xB0":"")+"</p><p>Official checks: "+(s?fr.map((l,h)=>l+" "+(s.counts[h]??"unknown")+" ("+hc(s,h).label+")").join(" \xB7 ")+" ("+new Date(s.time).toLocaleString()+")":"not requested")+"</p>"}).join("")+"<h2>Refill scenario</h2><p>"+i+" visitor-days \xD7 "+t+" L \xD7 "+e+"% = "+Je(i*t*e/100)+" L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. "+(dt.A.terrain?lc:"")+"</small>",window.print()}function Qo(){return!xn||confirm("Replace your current plan? Unsaved changes will be lost.")}function Ud(i){let t=i.type==="Feature"?i.geometry:i;if(t.type!=="Polygon"||t.coordinates.length!==1)throw Error("Use a single-ring GeoJSON Polygon without holes.");let e=t.coordinates[0].map(r=>r.slice(0,2));return JSON.stringify(e.at(-1))===JSON.stringify(e[0])&&e.pop(),e}At("geo").onchange=async i=>{let t=i.target.files[0];i.target.value="",!(!t||!Qo())&&await za(async()=>{if(t.size>1e6)throw Error("Use a GeoJSON file smaller than 1 MB.");let e=JSON.parse(await t.text()),r=e.type==="FeatureCollection"?e.features:[e];if(!r.length||r.length>27||r.slice(1).some(p=>!["B","exclusion"].includes(p.properties?.role)))throw Error("Choose a single Polygon or a Darb Earth export.");let a=r[0],s=r.filter(p=>p.properties?.role==="exclusion").map(Ud),l=await Mi({coords:Ud(a),exclude:s}),h=r.find(p=>p.properties?.role==="B"),u=h?await Mi({coords:Ud(h),exclude:s}):null;u&&(u.distance=we.distance(bi([l.center])[0],bi([u.center])[0])),Ac(l,String(a.properties?.name||t.name.replace(/\.[^.]*$/,"")).slice(0,50)),dt.exclude=s,dt.B=u,dt.total=null,[300,600,1e3,2e3].includes(a.properties?.radius_m)&&(dt.radius=a.properties.radius_m);let d=a.properties?.refill_inputs;Array.isArray(d)&&d.length===3&&d.every((p,m)=>Number.isFinite(p)&&p>=0&&p<=[1e7,100,100][m])&&(dt.inputs=d),xn=!0,mr("pan"),wi(),wn("Imported and reanalyzed. Recheck habitats for this plan.")})};var Ba=[],Yr=null;function Jd(){let i=At("search").value.trim().toLowerCase(),t=i.split(/[,\s]+/).map(Number);Ba=Gd.filter(([e])=>e.toLowerCase().includes(i)),t.length===2&&t[0]>=22.5&&t[0]<=25.35&&t[1]>=51&&t[1]<=54.65&&Ba.unshift(["Coordinates",...t,16]),At("suggest").hidden=!1,At("suggest").innerHTML='<span class="eyebrow">'+(i?"Search results":"Explore Al Dhafra")+"</span>"+Ba.map(([e,r,a],s)=>'<button data-act="loc'+s+'">'+De("map-pin")+e+"<small>"+r.toFixed(3)+", "+a.toFixed(3)+"</small></button>").join("")+(Ba.length?"":"<p>Search a listed place or enter latitude, longitude within the region.</p>"),oi()}At("search").onfocus=Jd;At("search").oninput=Jd;At("search").onkeydown=i=>{i.key==="Enter"&&Ba.length&&Ha("loc0")};async function wg(){await za(async()=>{let i=await Mi({coords:z1});Ac(i,"Liwa Oasis"),dt.example=!0,dt.radius=1e3,xn=!1,mr("pan"),wi()})}var yi=null,Vd=null,vi="planner",Xr=0,Mg={step:0,choice:0,active:0},Kd=["planner","twin","event","time","challenge"];function Sg(){let i=location.hash.slice(1);Wi(Kd.includes(i)?i:"planner")}function jd(i){vi=i,document.body.dataset.view=i,document.querySelectorAll("nav [data-act],#mobileViews [data-act]").forEach(e=>{let r=e.dataset.act===(i==="event"?"twin":i);e.classList.toggle("selected",r),r?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")});let t=i==="planner"?"":"#"+i;location.hash!==t&&history.replaceState(null,"",location.pathname+location.search+t)}function iw(){++Xr,Vd?.(),Vd=null,At("feature").hidden=!0,At("feature").replaceChildren(),document.body.classList.remove("featureOpen")}async function Wi(i){if(On||!dt.A)return;if(ve!=="pan")return wn("Finish drawing or cancel before changing views.");if(gr.classList.contains("immersive")&&Wd(!1),qn(),yi&&Ec(),iw(),jd(i),window.scrollTo(0,0),i==="planner"){we.invalidateSize(),Yr==null&&wi(),Mc.refresh();return}if(i==="twin"||i==="event")return rw(i==="event");let t=Xr;document.body.classList.add("featureOpen"),At("feature").hidden=!1,At("feature").innerHTML='<div id="featureBusy" role="status">Opening '+(i==="time"?"satellite archive":"Liwa Challenge")+"\u2026</div>";try{let e=await fetch(i==="time"?"/archive/index.json":"/liwa.json",{signal:AbortSignal.timeout(3e4)});if(!e.ok)throw Error();let r=await e.json();if(t!==Xr)return;let a=document.createElement("div");At("feature").replaceChildren(a),Vd=i==="time"?cg(a,r,dt[Le],oi):og(a,r,async(s,l)=>{if(Qo())try{let h=await Mi({coords:s.coords});if(t!==Xr)return;Ac(h,"Liwa \xB7 Site "+l),dt.example=!0,dt.origin=l,xn=!1,dt.checks.A={counts:s.counts,archived:!0,time:Date.parse(s.time)},Va(),Zn(),Wi("event")}catch(h){Pn("Unable to open site","<p>"+Si(h.message)+"</p>")}},Mg)}catch(e){if(Xr!==t)return;console.error(e),At("feature").innerHTML='<div id="featureBusy"><button class="green" data-act="'+i+'">Could not load view \xB7 Retry</button></div>'}}window.addEventListener("hashchange",Sg);function rw(i=!1){if(!(yi||On||!dt.A)){if(ve!=="pan")return wn("Finish your outline before opening the 3D twin.");qn(),document.body.classList.add("in3d"),document.querySelector('nav [data-act="planner"]').classList.remove("selected"),jd(i?"event":"twin"),yi=eg({studio:i,changed:()=>{xn=!0},state:dt,selected:Le,api:Mi,ink:oi,onSelect:t=>{Le=t},leave:Ec}),window.scrollTo(0,0)}}function Ec(i=!1){yi&&(At("stage").append(At("toast")),yi(),yi=null,jd("planner"),document.body.classList.remove("in3d"),document.querySelector('nav [data-act="planner"]').classList.add("selected"),document.querySelector('nav [data-act="twin"]').classList.remove("selected"),we.invalidateSize(),Va(),Zn(),window.scrollTo(0,0),i&&(qr(!0),dt.B?(Ve="compare",Zn(),wi()):wc()))}function Ha(i){if(i==="expandMap")return Wd(!gr.classList.contains("immersive"));if(i==="fold"){$o()?qr(!0):(Ve="overview",qr(!1)),Zn();return}if(/^habitat[0-5]$/.test(i)){let t=Number(i.slice(-1));Mc.show(t),innerWidth<=850&&Mc.active()>=0&&(Ve="overview",qr(!1),Zn());return}if(!(i==="editTools"&&ve!=="pan")){if(["edit","move","exclude"].includes(i)&&qn(),i==="retryStart")return qn(),yg();if(i==="guide")return K1();if(i==="saveCopy")return qn(),fg(!0);if(Kd.includes(i))return Wi(i);if(i==="layoutFile"){qn();let t=dt[Le].layout;if(!t)return;let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(Gf(t),null,2)],{type:"application/geo+json"})),e.download="Darb-Earth-layout.geojson",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e3);return}if(vi!=="planner"&&["new","sample","import"].includes(i)&&Wi("planner"),yi&&["planner","import","new","sample"].includes(i)&&Ec(),!(On&&!["close","plus","minus","fit","sat","cover","street"].includes(i))){if(i==="close"){qn();return}if(i.startsWith("loc")){let[t,e,r,a]=Ba[+i.slice(3)];At("suggest").hidden=!0,At("search").blur(),At("search").value="",Yr&&we.removeLayer(Yr),t==="Al Dhafra"?Hd():(we.setView([e,r],a,{animate:!1}),Yr=Ge.default.circleMarker([e,r],{color:"white",weight:3,fillColor:"#136ac3",fillOpacity:1,radius:7,interactive:!1}).addTo(we)),wn("Viewing "+t+". Draw a site to analyze this location.");return}if(i==="search"){At("suggest").hidden?Jd():At("suggest").hidden=!0;return}if(["sat","street","cover"].includes(i)){qd(i);return}if(i==="extent")return Hd();if(i==="fit"||i==="planner")return wi();if(i==="plus")return we.zoomIn();if(i==="minus")return we.zoomOut();if(i==="cancel"||i==="pan")return mr("pan");if(i==="back"){["draw","exclude"].includes(ve)?Be.pop():pr.length&&(Be=pr.pop()),Zr();return}if(i==="finish")return Xd();if(ve!=="pan")return wn("Finish the outline or cancel drawing first.");if(dt.A){if(["overview","checks","water","compare"].includes(i)){Ve=i,qr(!0),Zn(),At("insight").scrollTop=0;return}if(["A","B"].includes(i))return jo(i);if(i==="reviewB"){Ve="checks",qr(!0),jo("B");return}if(i==="find"||i==="retrySearch")return i==="retrySearch"&&qn(),At("stage").scrollIntoView({block:"nearest"}),wc();if(i==="runChecks")return za(async()=>{let t=Le,e=await Mi({coords:dt[t].coords},"ead");dt.checks[t]={counts:e.counts,sources:e.sources,time:Date.now()},xn=!0,wn(e.counts.some(r=>r===null)?"Some layers are unavailable. Retry later.":"All six layers checked for site "+t)});if(i==="reject"||i==="undoEx")return za(async()=>{let t=dt.exclude.slice();i==="reject"?t.push(dt.B.coords):t.pop();let e=await Mi({coords:dt.A.coords,exclude:t});dt.A=e,dt.exclude=t,dt.B=null,delete dt.checks.B,Le="A",Ve="overview",xn=!0,Va()}).then(()=>{i==="reject"&&!dt.B&&wc()});if(i==="clearB"){dt.B=null,delete dt.checks.B,Ve="overview",xn=!0,jo("A"),wi();return}if(i==="settings")return Pn("Alternative search",'<p>We move the same footprint in 10 m steps. A site that touches any of the six mapped habitats or your exclusions is skipped, along with built-up areas, cropland, water, wetlands and unknown land cover.</p><p>Of the remaining sites, we choose the least vegetation overlap, then the shortest move. If A already passes, B must reduce vegetation overlap.</p><p>Search sends the surrounding rectangle to AD-SDI. All six layers must load to recommend a site.</p><label>Maximum move from A<select id="radius">'+[300,600,1e3,2e3].map(t=>'<option value="'+t+'" '+(t===dt.radius?"selected":"")+">"+Je(t)+" m</option>").join("")+'</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>');if(i==="applyRadius")return dt.radius=+At("radius").value,qn(),wc();if(i==="rename"){Pn("Site name",'<label>Plan name<input id="rename" maxlength="50" value="'+Si(dt.name)+'"></label><button class="green wide" data-act="update">Update name</button>'),At("rename").select();return}if(i==="update"){if(!At("rename").value.trim())return;dt.name=At("rename").value.trim(),xn=!0,qn(),Zn();return}if(i==="exports")return Pn("Export plan",(dt[Le].layout?Ae("layoutFile","tent","3D event layout","Individual structures and guide links \xB7 GeoJSON"):"")+Ae("download","file-json","GeoJSON","Footprints, exclusions and assessment results")+Ae("print","printer","Print site brief","Print or save as PDF in your browser"));if(i==="plans")return Nd(vg);if(i==="sources")return bg();if(i==="editTools")return Pn("Edit site",Ae("edit","square-dashed-mouse-pointer","Edit boundary","Adjust the outline point by point")+Ae("move","move","Move site","Keep the shape and move the whole footprint")+Ae("exclude","square-dashed","Add exclusion","Keep an area out of the alternative search")+Ae("rename","pencil","Rename plan"));if(i==="menu")return Pn("Plans & tools",Ae("plans","folder","My plans")+Ae("exports","download","Export or print plan")+Ae("import","upload","Import GeoJSON")+Ae("challenge","sparkles","Liwa Challenge","Replay the original site comparison")+Ae("sources","layers","Data sources")+Ae("guide","info","Explore Darb Earth"));if(i.startsWith("delete"))return Nd(()=>j1(+i.slice(6)));if(i.startsWith("load"))return Nd(()=>$1(+i.slice(4)));if(i==="save")return fg();if(i==="copy")return navigator.clipboard.writeText(dt[Le].center.slice().reverse().map(t=>t.toFixed(6)).join(", ")).then(()=>wn("Coordinates copied.")).catch(()=>wn("Clipboard unavailable."));if(qn(),i==="download")return ew();if(i==="print")return nw();if(i==="sample"&&Qo())return wg();if(i==="import")return At("geo").click();if(i==="draw"||i==="new"){Qo()&&(mr("draw"),At("stage").scrollIntoView({block:"nearest"}));return}if(["exclude","edit","move"].includes(i))return mr(i)}}}}document.addEventListener("exportlayout",()=>Ha("layoutFile"));document.addEventListener("click",i=>{for(let e of document.querySelectorAll("details.floating[open]"))(!e.contains(i.target)||i.target.closest("button"))&&(e.open=!1);i.target.closest("#searchBox")||(At("suggest").hidden=!0);let t=i.target.closest("button[data-act]");t&&!t.disabled&&Ha(t.dataset.act)});document.addEventListener("keydown",i=>{if(!At("darbChat")?.open){if(i.key==="Escape"&&document.querySelector("details.floating[open]")){document.querySelector("details.floating[open]").open=!1;return}if(i.key==="Escape"&&!At("dialog").open&&!document.querySelector("#timeSources[open]")&&!At("feature").firstElementChild?.shadowRoot?.querySelector("dialog[open]")){if(vi==="planner"&&gr.classList.contains("immersive"))return Wd(!1);if(vi==="planner"&&ve==="pan"&&!$o()){Ha("fold");return}if(yi&&At("twin").classList.contains("expanded"))return At("twin").querySelector("[data-model=expand]").click();if(yi)return Ec();if(vi!=="planner")return Wi("planner");At("suggest").hidden=!0,ve!=="pan"&&!On&&mr("pan")}i.key==="Enter"&&i.target.id==="rename"&&Ha("update"),i.key==="Enter"&&ve!=="pan"&&!On&&i.target.tagName!=="BUTTON"&&i.target.tagName!=="INPUT"&&Xd()}});document.addEventListener("input",i=>{i.target.dataset.water!=null&&(xn=!0,_g())});window.addEventListener("beforeunload",i=>{(xn||ve!=="pan")&&(i.preventDefault(),i.returnValue=!0)});new ResizeObserver(()=>we.invalidateSize()).observe(At("stage"));oi();yg();Kf({ink:oi,snapshot(){return{view:vi,progress:Mg,state:dt,selected:Le,tab:Ve}},async navigate(i,t){if(ve!=="pan"||On)return wn("Finish your current task first.");if(i==="sources")return bg();if(["checks","water","find"].includes(i)){vi!=="planner"&&await Wi("planner"),i==="find"&&dt.B&&(i="compare"),await Ha(i);return}if(i==="brief"){vi!=="event"&&await Wi("event");let e=Xr;for(let r=0;r<160;r++){if(vi!=="event"||Xr!==e)return;let a=At("eventForm");if(a){for(let[s,l]of Object.entries(t))a.elements[s]&&(a.elements[s].value=l);a.elements.tents.dispatchEvent(new Event("input",{bubbles:!0})),At("fitNotice").textContent="Darb filled your brief. Review the fields, then generate.",a.scrollIntoView({block:"nearest"});return}if(At("spin")?.hidden&&At("eventPanel")?.classList.contains("sceneLoading"))break;await new Promise(s=>setTimeout(s,100))}return wn("Could not fill this brief. Check the site or try again.")}if(Kd.includes(i)&&i!==vi)return Wi(i)}});})();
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
lucide/dist/esm/icons/book-open.js:
lucide/dist/esm/icons/bookmark.js:
lucide/dist/esm/icons/box.js:
lucide/dist/esm/icons/building-2.js:
lucide/dist/esm/icons/car.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-left.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/circle-check.js:
lucide/dist/esm/icons/clock.js:
lucide/dist/esm/icons/columns-2.js:
lucide/dist/esm/icons/compass.js:
lucide/dist/esm/icons/copy.js:
lucide/dist/esm/icons/download.js:
lucide/dist/esm/icons/droplets.js:
lucide/dist/esm/icons/earth.js:
lucide/dist/esm/icons/eye-off.js:
lucide/dist/esm/icons/eye.js:
lucide/dist/esm/icons/file-json.js:
lucide/dist/esm/icons/file-plus-2.js:
lucide/dist/esm/icons/file-text.js:
lucide/dist/esm/icons/focus.js:
lucide/dist/esm/icons/folder-open.js:
lucide/dist/esm/icons/folder.js:
lucide/dist/esm/icons/hand.js:
lucide/dist/esm/icons/history.js:
lucide/dist/esm/icons/image.js:
lucide/dist/esm/icons/info.js:
lucide/dist/esm/icons/layers.js:
lucide/dist/esm/icons/leaf.js:
lucide/dist/esm/icons/loader-circle.js:
lucide/dist/esm/icons/locate-fixed.js:
lucide/dist/esm/icons/lock-keyhole.js:
lucide/dist/esm/icons/log-out.js:
lucide/dist/esm/icons/map-pin.js:
lucide/dist/esm/icons/map-pinned.js:
lucide/dist/esm/icons/map.js:
lucide/dist/esm/icons/maximize-2.js:
lucide/dist/esm/icons/menu.js:
lucide/dist/esm/icons/minimize-2.js:
lucide/dist/esm/icons/minus.js:
lucide/dist/esm/icons/mountain.js:
lucide/dist/esm/icons/mouse-pointer-2.js:
lucide/dist/esm/icons/move-3d.js:
lucide/dist/esm/icons/move.js:
lucide/dist/esm/icons/orbit.js:
lucide/dist/esm/icons/panel-right.js:
lucide/dist/esm/icons/pause.js:
lucide/dist/esm/icons/pencil.js:
lucide/dist/esm/icons/pentagon.js:
lucide/dist/esm/icons/play.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/printer.js:
lucide/dist/esm/icons/refresh-cw.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/icons/route.js:
lucide/dist/esm/icons/satellite.js:
lucide/dist/esm/icons/save.js:
lucide/dist/esm/icons/scan.js:
lucide/dist/esm/icons/search.js:
lucide/dist/esm/icons/shield-alert.js:
lucide/dist/esm/icons/shield-check.js:
lucide/dist/esm/icons/shuffle.js:
lucide/dist/esm/icons/sliders-horizontal.js:
lucide/dist/esm/icons/sparkles.js:
lucide/dist/esm/icons/square-dashed-mouse-pointer.js:
lucide/dist/esm/icons/square-dashed.js:
lucide/dist/esm/icons/tent.js:
lucide/dist/esm/icons/trash-2.js:
lucide/dist/esm/icons/tree-pine.js:
lucide/dist/esm/icons/triangle-alert.js:
lucide/dist/esm/icons/undo-2.js:
lucide/dist/esm/icons/upload.js:
lucide/dist/esm/icons/user-round.js:
lucide/dist/esm/icons/users.js:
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
