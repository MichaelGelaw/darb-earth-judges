(()=>{var _x=Object.create;var Bf=Object.defineProperty;var vx=Object.getOwnPropertyDescriptor;var yx=Object.getOwnPropertyNames;var bx=Object.getPrototypeOf,wx=Object.prototype.hasOwnProperty;var Mx=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Sx=(n,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of yx(t))!wx.call(n,o)&&o!==e&&Bf(n,o,{get:()=>t[o],enumerable:!(r=vx(t,o))||r.enumerable});return n};var zf=(n,t,e)=>(e=n!=null?_x(bx(n)):{},Sx(t||!n||!n.__esModule?Bf(e,"default",{value:n,enumerable:!0}):e,n));var Su=Mx((cc,ig)=>{(function(n,t){typeof cc=="object"&&typeof ig<"u"?t(cc):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(cc,(function(n){"use strict";var t="1.9.4";function e(i){var a,l,f,v;for(l=1,f=arguments.length;l<f;l++){v=arguments[l];for(a in v)i[a]=v[a]}return i}var r=Object.create||(function(){function i(){}return function(a){return i.prototype=a,new i}})();function o(i,a){var l=Array.prototype.slice;if(i.bind)return i.bind.apply(i,l.call(arguments,1));var f=l.call(arguments,2);return function(){return i.apply(a,f.length?f.concat(l.call(arguments)):arguments)}}var s=0;function c(i){return"_leaflet_id"in i||(i._leaflet_id=++s),i._leaflet_id}function h(i,a,l){var f,v,A,q;return q=function(){f=!1,v&&(A.apply(l,v),v=!1)},A=function(){f?v=arguments:(i.apply(l,arguments),setTimeout(q,a),f=!0)},A}function u(i,a,l){var f=a[1],v=a[0],A=f-v;return i===f&&l?i:((i-v)%A+A)%A+v}function d(){return!1}function p(i,a){if(a===!1)return i;var l=Math.pow(10,a===void 0?6:a);return Math.round(i*l)/l}function m(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function x(i){return m(i).split(/\s+/)}function _(i,a){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?r(i.options):{});for(var l in a)i.options[l]=a[l];return i.options}function b(i,a,l){var f=[];for(var v in i)f.push(encodeURIComponent(l?v.toUpperCase():v)+"="+encodeURIComponent(i[v]));return(!a||a.indexOf("?")===-1?"?":"&")+f.join("&")}var T=/\{ *([\w_ -]+) *\}/g;function y(i,a){return i.replace(T,function(l,f){var v=a[f];if(v===void 0)throw new Error("No value provided for variable "+l);return typeof v=="function"&&(v=v(a)),v})}var g=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function I(i,a){for(var l=0;l<i.length;l++)if(i[l]===a)return l;return-1}var P="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function w(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var O=0;function k(i){var a=+new Date,l=Math.max(0,16-(a-O));return O=a+l,window.setTimeout(i,l)}var U=window.requestAnimationFrame||w("RequestAnimationFrame")||k,V=window.cancelAnimationFrame||w("CancelAnimationFrame")||w("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function S(i,a,l){if(l&&U===k)i.call(a);else return U.call(window,o(i,a))}function M(i){i&&V.call(window,i)}var C={__proto__:null,extend:e,create:r,bind:o,get lastId(){return s},stamp:c,throttle:h,wrapNum:u,falseFn:d,formatNum:p,trim:m,splitWords:x,setOptions:_,getParamString:b,template:y,isArray:g,indexOf:I,emptyImageUrl:P,requestFn:U,cancelFn:V,requestAnimFrame:S,cancelAnimFrame:M};function z(){}z.extend=function(i){var a=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=a.__super__=this.prototype,f=r(l);f.constructor=a,a.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(a[v]=this[v]);return i.statics&&e(a,i.statics),i.includes&&(Z(i.includes),e.apply(null,[f].concat(i.includes))),e(f,i),delete f.statics,delete f.includes,f.options&&(f.options=l.options?r(l.options):{},e(f.options,i.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,q=f._initHooks.length;A<q;A++)f._initHooks[A].call(this)}},a},z.include=function(i){var a=this.prototype.options;return e(this.prototype,i),i.options&&(this.prototype.options=a,this.mergeOptions(i.options)),this},z.mergeOptions=function(i){return e(this.prototype.options,i),this},z.addInitHook=function(i){var a=Array.prototype.slice.call(arguments,1),l=typeof i=="function"?i:function(){this[i].apply(this,a)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function Z(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=g(i)?i:[i];for(var a=0;a<i.length;a++)i[a]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var F={on:function(i,a,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],a);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],a,l)}return this},off:function(i,a,l){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var f in i)this._off(f,i[f],a);else{i=x(i);for(var v=arguments.length===1,A=0,q=i.length;A<q;A++)v?this._off(i[A]):this._off(i[A],a,l)}return this},_on:function(i,a,l,f){if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}if(this._listens(i,a,l)===!1){l===this&&(l=void 0);var v={fn:a,ctx:l};f&&(v.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(v)}},_off:function(i,a,l){var f,v,A;if(this._events&&(f=this._events[i],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,A=f.length;v<A;v++)f[v].fn=d;delete this._events[i];return}if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}var q=this._listens(i,a,l);if(q!==!1){var Q=f[q];this._firingCount&&(Q.fn=d,this._events[i]=f=f.slice()),f.splice(q,1)}}},fire:function(i,a,l){if(!this.listens(i,l))return this;var f=e({},a,{type:i,target:this,sourceTarget:a&&a.sourceTarget||this});if(this._events){var v=this._events[i];if(v){this._firingCount=this._firingCount+1||1;for(var A=0,q=v.length;A<q;A++){var Q=v[A],ot=Q.fn;Q.once&&this.off(i,ot,Q.ctx),ot.call(Q.ctx||this,f)}this._firingCount--}}return l&&this._propagateEvent(f),this},listens:function(i,a,l,f){typeof i!="string"&&console.warn('"string" type argument expected');var v=a;typeof a!="function"&&(f=!!a,v=void 0,l=void 0);var A=this._events&&this._events[i];if(A&&A.length&&this._listens(i,v,l)!==!1)return!0;if(f){for(var q in this._eventParents)if(this._eventParents[q].listens(i,a,l,f))return!0}return!1},_listens:function(i,a,l){if(!this._events)return!1;var f=this._events[i]||[];if(!a)return!!f.length;l===this&&(l=void 0);for(var v=0,A=f.length;v<A;v++)if(f[v].fn===a&&f[v].ctx===l)return v;return!1},once:function(i,a,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],a,!0);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],a,l,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[c(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[c(i)],this},_propagateEvent:function(i){for(var a in this._eventParents)this._eventParents[a].fire(i.type,e({layer:i.target,propagatedFrom:i.target},i),!0)}};F.addEventListener=F.on,F.removeEventListener=F.clearAllEventListeners=F.off,F.addOneTimeEventListener=F.once,F.fireEvent=F.fire,F.hasEventListeners=F.listens;var W=z.extend(F);function N(i,a,l){this.x=l?Math.round(i):i,this.y=l?Math.round(a):a}var j=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};N.prototype={clone:function(){return new N(this.x,this.y)},add:function(i){return this.clone()._add(G(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(G(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new N(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new N(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=j(this.x),this.y=j(this.y),this},distanceTo:function(i){i=G(i);var a=i.x-this.x,l=i.y-this.y;return Math.sqrt(a*a+l*l)},equals:function(i){return i=G(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=G(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function G(i,a,l){return i instanceof N?i:g(i)?new N(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new N(i.x,i.y):new N(i,a,l)}function tt(i,a){if(i)for(var l=a?[i,a]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}tt.prototype={extend:function(i){var a,l;if(!i)return this;if(i instanceof N||typeof i[0]=="number"||"x"in i)a=l=G(i);else if(i=mt(i),a=i.min,l=i.max,!a||!l)return this;return!this.min&&!this.max?(this.min=a.clone(),this.max=l.clone()):(this.min.x=Math.min(a.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(a.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(i){return G((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return G(this.min.x,this.max.y)},getTopRight:function(){return G(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var a,l;return typeof i[0]=="number"||i instanceof N?i=G(i):i=mt(i),i instanceof tt?(a=i.min,l=i.max):a=l=i,a.x>=this.min.x&&l.x<=this.max.x&&a.y>=this.min.y&&l.y<=this.max.y},intersects:function(i){i=mt(i);var a=this.min,l=this.max,f=i.min,v=i.max,A=v.x>=a.x&&f.x<=l.x,q=v.y>=a.y&&f.y<=l.y;return A&&q},overlaps:function(i){i=mt(i);var a=this.min,l=this.max,f=i.min,v=i.max,A=v.x>a.x&&f.x<l.x,q=v.y>a.y&&f.y<l.y;return A&&q},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var a=this.min,l=this.max,f=Math.abs(a.x-l.x)*i,v=Math.abs(a.y-l.y)*i;return mt(G(a.x-f,a.y-v),G(l.x+f,l.y+v))},equals:function(i){return i?(i=mt(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function mt(i,a){return!i||i instanceof tt?i:new tt(i,a)}function wt(i,a){if(i)for(var l=a?[i,a]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}wt.prototype={extend:function(i){var a=this._southWest,l=this._northEast,f,v;if(i instanceof Dt)f=i,v=i;else if(i instanceof wt){if(f=i._southWest,v=i._northEast,!f||!v)return this}else return i?this.extend(St(i)||Pt(i)):this;return!a&&!l?(this._southWest=new Dt(f.lat,f.lng),this._northEast=new Dt(v.lat,v.lng)):(a.lat=Math.min(f.lat,a.lat),a.lng=Math.min(f.lng,a.lng),l.lat=Math.max(v.lat,l.lat),l.lng=Math.max(v.lng,l.lng)),this},pad:function(i){var a=this._southWest,l=this._northEast,f=Math.abs(a.lat-l.lat)*i,v=Math.abs(a.lng-l.lng)*i;return new wt(new Dt(a.lat-f,a.lng-v),new Dt(l.lat+f,l.lng+v))},getCenter:function(){return new Dt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Dt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Dt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof Dt||"lat"in i?i=St(i):i=Pt(i);var a=this._southWest,l=this._northEast,f,v;return i instanceof wt?(f=i.getSouthWest(),v=i.getNorthEast()):f=v=i,f.lat>=a.lat&&v.lat<=l.lat&&f.lng>=a.lng&&v.lng<=l.lng},intersects:function(i){i=Pt(i);var a=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>=a.lat&&f.lat<=l.lat,q=v.lng>=a.lng&&f.lng<=l.lng;return A&&q},overlaps:function(i){i=Pt(i);var a=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>a.lat&&f.lat<l.lat,q=v.lng>a.lng&&f.lng<l.lng;return A&&q},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,a){return i?(i=Pt(i),this._southWest.equals(i.getSouthWest(),a)&&this._northEast.equals(i.getNorthEast(),a)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Pt(i,a){return i instanceof wt?i:new wt(i,a)}function Dt(i,a,l){if(isNaN(i)||isNaN(a))throw new Error("Invalid LatLng object: ("+i+", "+a+")");this.lat=+i,this.lng=+a,l!==void 0&&(this.alt=+l)}Dt.prototype={equals:function(i,a){if(!i)return!1;i=St(i);var l=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return l<=(a===void 0?1e-9:a)},toString:function(i){return"LatLng("+p(this.lat,i)+", "+p(this.lng,i)+")"},distanceTo:function(i){return X.distance(this,St(i))},wrap:function(){return X.wrapLatLng(this)},toBounds:function(i){var a=180*i/40075017,l=a/Math.cos(Math.PI/180*this.lat);return Pt([this.lat-a,this.lng-l],[this.lat+a,this.lng+l])},clone:function(){return new Dt(this.lat,this.lng,this.alt)}};function St(i,a,l){return i instanceof Dt?i:g(i)&&typeof i[0]!="object"?i.length===3?new Dt(i[0],i[1],i[2]):i.length===2?new Dt(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new Dt(i.lat,"lng"in i?i.lng:i.lon,i.alt):a===void 0?null:new Dt(i,a,l)}var Xt={latLngToPoint:function(i,a){var l=this.projection.project(i),f=this.scale(a);return this.transformation._transform(l,f)},pointToLatLng:function(i,a){var l=this.scale(a),f=this.transformation.untransform(i,l);return this.projection.unproject(f)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var a=this.projection.bounds,l=this.scale(i),f=this.transformation.transform(a.min,l),v=this.transformation.transform(a.max,l);return new tt(f,v)},infinite:!1,wrapLatLng:function(i){var a=this.wrapLng?u(i.lng,this.wrapLng,!0):i.lng,l=this.wrapLat?u(i.lat,this.wrapLat,!0):i.lat,f=i.alt;return new Dt(l,a,f)},wrapLatLngBounds:function(i){var a=i.getCenter(),l=this.wrapLatLng(a),f=a.lat-l.lat,v=a.lng-l.lng;if(f===0&&v===0)return i;var A=i.getSouthWest(),q=i.getNorthEast(),Q=new Dt(A.lat-f,A.lng-v),ot=new Dt(q.lat-f,q.lng-v);return new wt(Q,ot)}},X=e({},Xt,{wrapLng:[-180,180],R:6371e3,distance:function(i,a){var l=Math.PI/180,f=i.lat*l,v=a.lat*l,A=Math.sin((a.lat-i.lat)*l/2),q=Math.sin((a.lng-i.lng)*l/2),Q=A*A+Math.cos(f)*Math.cos(v)*q*q,ot=2*Math.atan2(Math.sqrt(Q),Math.sqrt(1-Q));return this.R*ot}}),it=6378137,ut={R:it,MAX_LATITUDE:85.0511287798,project:function(i){var a=Math.PI/180,l=this.MAX_LATITUDE,f=Math.max(Math.min(l,i.lat),-l),v=Math.sin(f*a);return new N(this.R*i.lng*a,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(i){var a=180/Math.PI;return new Dt((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*a,i.x*a/this.R)},bounds:(function(){var i=it*Math.PI;return new tt([-i,-i],[i,i])})()};function Mt(i,a,l,f){if(g(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=a,this._c=l,this._d=f}Mt.prototype={transform:function(i,a){return this._transform(i.clone(),a)},_transform:function(i,a){return a=a||1,i.x=a*(this._a*i.x+this._b),i.y=a*(this._c*i.y+this._d),i},untransform:function(i,a){return a=a||1,new N((i.x/a-this._b)/this._a,(i.y/a-this._d)/this._c)}};function Et(i,a,l,f){return new Mt(i,a,l,f)}var jt=e({},X,{code:"EPSG:3857",projection:ut,transformation:(function(){var i=.5/(Math.PI*ut.R);return Et(i,.5,-i,.5)})()}),me=e({},jt,{code:"EPSG:900913"});function H(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function oe(i,a){var l="",f,v,A,q,Q,ot;for(f=0,A=i.length;f<A;f++){for(Q=i[f],v=0,q=Q.length;v<q;v++)ot=Q[v],l+=(v?"L":"M")+ot.x+" "+ot.y;l+=a?Yt.svg?"z":"x":""}return l||"M0 0"}var Ot=document.documentElement.style,Vt="ActiveXObject"in window,Ft=Vt&&!document.addEventListener,fe="msLaunchUri"in navigator&&!("documentMode"in document),Bt=qe("webkit"),le=qe("android"),We=qe("android 2")||qe("android 3"),Ne=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),B=le&&qe("Google")&&Ne<537&&!("AudioNode"in window),E=!!window.opera,et=!fe&&qe("chrome"),ht=qe("gecko")&&!Bt&&!E&&!Vt,xt=!et&&qe("safari"),ct=qe("phantom"),Zt="OTransition"in Ot,Tt=navigator.platform.indexOf("Win")===0,Gt=Vt&&"transition"in Ot,Wt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!We,yt="MozPerspective"in Ot,Rt=!window.L_DISABLE_3D&&(Gt||Wt||yt)&&!Zt&&!ct,$t=typeof orientation<"u"||qe("mobile"),Jt=$t&&Bt,Ct=$t&&Wt,J=!window.PointerEvent&&window.MSPointerEvent,D=!!(window.PointerEvent||J),rt="ontouchstart"in window||!!window.TouchEvent,dt=!window.L_NO_TOUCH&&(rt||D),_t=$t&&E,ft=$t&&ht,at=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,vt=(function(){var i=!1;try{var a=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",d,a),window.removeEventListener("testPassiveEventSupport",d,a)}catch{}return i})(),zt=(function(){return!!document.createElement("canvas").getContext})(),Qt=!!(document.createElementNS&&H("svg").createSVGRect),ce=!!Qt&&(function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Ie=!Qt&&(function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var a=i.firstChild;return a.style.behavior="url(#default#VML)",a&&typeof a.adj=="object"}catch{return!1}})(),ti=navigator.platform.indexOf("Mac")===0,sn=navigator.platform.indexOf("Linux")===0;function qe(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var Yt={ie:Vt,ielt9:Ft,edge:fe,webkit:Bt,android:le,android23:We,androidStock:B,opera:E,chrome:et,gecko:ht,safari:xt,phantom:ct,opera12:Zt,win:Tt,ie3d:Gt,webkit3d:Wt,gecko3d:yt,any3d:Rt,mobile:$t,mobileWebkit:Jt,mobileWebkit3d:Ct,msPointer:J,pointer:D,touch:dt,touchNative:rt,mobileOpera:_t,mobileGecko:ft,retina:at,passiveEvents:vt,canvas:zt,svg:Qt,vml:Ie,inlineSvg:ce,mac:ti,linux:sn},gr=Yt.msPointer?"MSPointerDown":"pointerdown",qn=Yt.msPointer?"MSPointerMove":"pointermove",ln=Yt.msPointer?"MSPointerUp":"pointerup",Xn=Yt.msPointer?"MSPointerCancel":"pointercancel",Je={touchstart:gr,touchmove:qn,touchend:ln,touchcancel:Xn},cn={touchstart:st,touchmove:Y,touchend:Y,touchcancel:Y},Ci={},es=!1;function Cc(i,a,l){return a==="touchstart"&&R(),cn[a]?(l=cn[a].bind(this,l),i.addEventListener(Je[a],l,!1),l):(console.warn("wrong event specified:",a),d)}function Pc(i,a,l){if(!Je[a]){console.warn("wrong event specified:",a);return}i.removeEventListener(Je[a],l,!1)}function Rc(i){Ci[i.pointerId]=i}function Lc(i){Ci[i.pointerId]&&(Ci[i.pointerId]=i)}function is(i){delete Ci[i.pointerId]}function R(){es||(document.addEventListener(gr,Rc,!0),document.addEventListener(qn,Lc,!0),document.addEventListener(ln,is,!0),document.addEventListener(Xn,is,!0),es=!0)}function Y(i,a){if(a.pointerType!==(a.MSPOINTER_TYPE_MOUSE||"mouse")){a.touches=[];for(var l in Ci)a.touches.push(Ci[l]);a.changedTouches=[a],i(a)}}function st(i,a){a.MSPOINTER_TYPE_TOUCH&&a.pointerType===a.MSPOINTER_TYPE_TOUCH&&hi(a),Y(i,a)}function lt(i){var a={},l,f;for(f in i)l=i[f],a[f]=l&&l.bind?l.bind(i):l;return i=a,a.type="dblclick",a.detail=2,a.isTrusted=!1,a._simulated=!0,a}var K=200;function bt(i,a){i.addEventListener("dblclick",a);var l=0,f;function v(A){if(A.detail!==1){f=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var q=tf(A);if(!(q.some(function(ot){return ot instanceof HTMLLabelElement&&ot.attributes.for})&&!q.some(function(ot){return ot instanceof HTMLInputElement||ot instanceof HTMLSelectElement}))){var Q=Date.now();Q-l<=K?(f++,f===2&&a(lt(A))):f=1,l=Q}}}return i.addEventListener("click",v),{dblclick:a,simDblclick:v}}function It(i,a){i.removeEventListener("dblclick",a.dblclick),i.removeEventListener("click",a.simDblclick)}var Ht=Ce(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),kt=Ce(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),ie=kt==="webkitTransition"||kt==="OTransition"?kt+"End":"transitionend";function re(i){return typeof i=="string"?document.getElementById(i):i}function Kt(i,a){var l=i.style[a]||i.currentStyle&&i.currentStyle[a];if((!l||l==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(i,null);l=f?f[a]:null}return l==="auto"?null:l}function Nt(i,a,l){var f=document.createElement(i);return f.className=a||"",l&&l.appendChild(f),f}function ne(i){var a=i.parentNode;a&&a.removeChild(i)}function Le(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function Te(i){var a=i.parentNode;a&&a.lastChild!==i&&a.appendChild(i)}function ye(i){var a=i.parentNode;a&&a.firstChild!==i&&a.insertBefore(i,a.firstChild)}function te(i,a){if(i.classList!==void 0)return i.classList.contains(a);var l=Xi(i);return l.length>0&&new RegExp("(^|\\s)"+a+"(\\s|$)").test(l)}function qt(i,a){if(i.classList!==void 0)for(var l=x(a),f=0,v=l.length;f<v;f++)i.classList.add(l[f]);else if(!te(i,a)){var A=Xi(i);ci(i,(A?A+" ":"")+a)}}function ee(i,a){i.classList!==void 0?i.classList.remove(a):ci(i,m((" "+Xi(i)+" ").replace(" "+a+" "," ")))}function ci(i,a){i.className.baseVal===void 0?i.className=a:i.className.baseVal=a}function Xi(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function De(i,a){"opacity"in i.style?i.style.opacity=a:"filter"in i.style&&xr(i,a)}function xr(i,a){var l=!1,f="DXImageTransform.Microsoft.Alpha";try{l=i.filters.item(f)}catch{if(a===1)return}a=Math.round(a*100),l?(l.Enabled=a!==100,l.Opacity=a):i.style.filter+=" progid:"+f+"(opacity="+a+")"}function Ce(i){for(var a=document.documentElement.style,l=0;l<i.length;l++)if(i[l]in a)return i[l];return!1}function Ke(i,a,l){var f=a||new N(0,0);i.style[Ht]=(Yt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(l?" scale("+l+")":"")}function Me(i,a){i._leaflet_pos=a,Yt.any3d?Ke(i,a):(i.style.left=a.x+"px",i.style.top=a.y+"px")}function Xe(i){return i._leaflet_pos||new N(0,0)}var je,Sn,Zi;if("onselectstart"in document)je=function(){ue(window,"selectstart",hi)},Sn=function(){ke(window,"selectstart",hi)};else{var Ga=Ce(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);je=function(){if(Ga){var i=document.documentElement.style;Zi=i[Ga],i[Ga]="none"}},Sn=function(){Ga&&(document.documentElement.style[Ga]=Zi,Zi=void 0)}}function Ic(){ue(window,"dragstart",hi)}function Dc(){ke(window,"dragstart",hi)}var ns,kc;function Oc(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&(rs(),ns=i,kc=i.style.outlineStyle,i.style.outlineStyle="none",ue(window,"keydown",rs))}function rs(){ns&&(ns.style.outlineStyle=kc,ns=void 0,kc=void 0,ke(window,"keydown",rs))}function $d(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function Uc(i){var a=i.getBoundingClientRect();return{x:a.width/i.offsetWidth||1,y:a.height/i.offsetHeight||1,boundingClientRect:a}}var Sg={__proto__:null,TRANSFORM:Ht,TRANSITION:kt,TRANSITION_END:ie,get:re,getStyle:Kt,create:Nt,remove:ne,empty:Le,toFront:Te,toBack:ye,hasClass:te,addClass:qt,removeClass:ee,setClass:ci,getClass:Xi,setOpacity:De,testProp:Ce,setTransform:Ke,setPosition:Me,getPosition:Xe,get disableTextSelection(){return je},get enableTextSelection(){return Sn},disableImageDrag:Ic,enableImageDrag:Dc,preventOutline:Oc,restoreOutline:rs,getSizedParentNode:$d,getScale:Uc};function ue(i,a,l,f){if(a&&typeof a=="object")for(var v in a)Fc(i,v,a[v],l);else{a=x(a);for(var A=0,q=a.length;A<q;A++)Fc(i,a[A],l,f)}return this}var hn="_leaflet_events";function ke(i,a,l,f){if(arguments.length===1)Qd(i),delete i[hn];else if(a&&typeof a=="object")for(var v in a)Bc(i,v,a[v],l);else if(a=x(a),arguments.length===2)Qd(i,function(Q){return I(a,Q)!==-1});else for(var A=0,q=a.length;A<q;A++)Bc(i,a[A],l,f);return this}function Qd(i,a){for(var l in i[hn]){var f=l.split(/\d/)[0];(!a||a(f))&&Bc(i,f,null,null,l)}}var Nc={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Fc(i,a,l,f){var v=a+c(l)+(f?"_"+c(f):"");if(i[hn]&&i[hn][v])return this;var A=function(Q){return l.call(f||i,Q||window.event)},q=A;!Yt.touchNative&&Yt.pointer&&a.indexOf("touch")===0?A=Cc(i,a,A):Yt.touch&&a==="dblclick"?A=bt(i,A):"addEventListener"in i?a==="touchstart"||a==="touchmove"||a==="wheel"||a==="mousewheel"?i.addEventListener(Nc[a]||a,A,Yt.passiveEvents?{passive:!1}:!1):a==="mouseenter"||a==="mouseleave"?(A=function(Q){Q=Q||window.event,Hc(i,Q)&&q(Q)},i.addEventListener(Nc[a],A,!1)):i.addEventListener(a,q,!1):i.attachEvent("on"+a,A),i[hn]=i[hn]||{},i[hn][v]=A}function Bc(i,a,l,f,v){v=v||a+c(l)+(f?"_"+c(f):"");var A=i[hn]&&i[hn][v];if(!A)return this;!Yt.touchNative&&Yt.pointer&&a.indexOf("touch")===0?Pc(i,a,A):Yt.touch&&a==="dblclick"?It(i,A):"removeEventListener"in i?i.removeEventListener(Nc[a]||a,A,!1):i.detachEvent("on"+a,A),i[hn][v]=null}function _r(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function zc(i){return Fc(i,"wheel",_r),this}function Wa(i){return ue(i,"mousedown touchstart dblclick contextmenu",_r),i._leaflet_disable_click=!0,this}function hi(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function vr(i){return hi(i),_r(i),this}function tf(i){if(i.composedPath)return i.composedPath();for(var a=[],l=i.target;l;)a.push(l),l=l.parentNode;return a}function ef(i,a){if(!a)return new N(i.clientX,i.clientY);var l=Uc(a),f=l.boundingClientRect;return new N((i.clientX-f.left)/l.x-a.clientLeft,(i.clientY-f.top)/l.y-a.clientTop)}var Tg=Yt.linux&&Yt.chrome?window.devicePixelRatio:Yt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function nf(i){return Yt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/Tg:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function Hc(i,a){var l=a.relatedTarget;if(!l)return!0;try{for(;l&&l!==i;)l=l.parentNode}catch{return!1}return l!==i}var Ag={__proto__:null,on:ue,off:ke,stopPropagation:_r,disableScrollPropagation:zc,disableClickPropagation:Wa,preventDefault:hi,stop:vr,getPropagationPath:tf,getMousePosition:ef,getWheelDelta:nf,isExternalTarget:Hc,addListener:ue,removeListener:ke},rf=W.extend({run:function(i,a,l,f){this.stop(),this._el=i,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=Xe(i),this._offset=a.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=S(this._animate,this),this._step()},_step:function(i){var a=+new Date-this._startTime,l=this._duration*1e3;a<l?this._runFrame(this._easeOut(a/l),i):(this._runFrame(1),this._complete())},_runFrame:function(i,a){var l=this._startPos.add(this._offset.multiplyBy(i));a&&l._round(),Me(this._el,l),this.fire("step")},_complete:function(){M(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),be=W.extend({options:{crs:jt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,a){a=_(this,a),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),a.maxBounds&&this.setMaxBounds(a.maxBounds),a.zoom!==void 0&&(this._zoom=this._limitZoom(a.zoom)),a.center&&a.zoom!==void 0&&this.setView(St(a.center),a.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=kt&&Yt.any3d&&!Yt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ue(this._proxy,ie,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,a,l){if(a=a===void 0?this._zoom:this._limitZoom(a),i=this._limitCenter(St(i),a,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var f=this._zoom!==a?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,a,l.zoom):this._tryAnimatedPan(i,l.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(i,a,l.pan&&l.pan.noMoveStart),this},setZoom:function(i,a){return this._loaded?this.setView(this.getCenter(),i,{zoom:a}):(this._zoom=i,this)},zoomIn:function(i,a){return i=i||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,a)},zoomOut:function(i,a){return i=i||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,a)},setZoomAround:function(i,a,l){var f=this.getZoomScale(a),v=this.getSize().divideBy(2),A=i instanceof N?i:this.latLngToContainerPoint(i),q=A.subtract(v).multiplyBy(1-1/f),Q=this.containerPointToLatLng(v.add(q));return this.setView(Q,a,{zoom:l})},_getBoundsCenterZoom:function(i,a){a=a||{},i=i.getBounds?i.getBounds():Pt(i);var l=G(a.paddingTopLeft||a.padding||[0,0]),f=G(a.paddingBottomRight||a.padding||[0,0]),v=this.getBoundsZoom(i,!1,l.add(f));if(v=typeof a.maxZoom=="number"?Math.min(a.maxZoom,v):v,v===1/0)return{center:i.getCenter(),zoom:v};var A=f.subtract(l).divideBy(2),q=this.project(i.getSouthWest(),v),Q=this.project(i.getNorthEast(),v),ot=this.unproject(q.add(Q).divideBy(2).add(A),v);return{center:ot,zoom:v}},fitBounds:function(i,a){if(i=Pt(i),!i.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(i,a);return this.setView(l.center,l.zoom,a)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,a){return this.setView(i,this._zoom,{pan:a})},panBy:function(i,a){if(i=G(i).round(),a=a||{},!i.x&&!i.y)return this.fire("moveend");if(a.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new rf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),a.noMoveStart||this.fire("movestart"),a.animate!==!1){qt(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,l,a.duration||.25,a.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,a,l){if(l=l||{},l.animate===!1||!Yt.any3d)return this.setView(i,a,l);this._stop();var f=this.project(this.getCenter()),v=this.project(i),A=this.getSize(),q=this._zoom;i=St(i),a=a===void 0?q:a;var Q=Math.max(A.x,A.y),ot=Q*this.getZoomScale(q,a),gt=v.distanceTo(f)||1,Ut=1.42,ae=Ut*Ut;function xe($e){var gs=$e?-1:1,px=$e?ot:Q,mx=ot*ot-Q*Q+gs*ae*ae*gt*gt,gx=2*px*ae*gt,$c=mx/gx,Ff=Math.sqrt($c*$c+1)-$c,xx=Ff<1e-9?-18:Math.log(Ff);return xx}function _i($e){return(Math.exp($e)-Math.exp(-$e))/2}function oi($e){return(Math.exp($e)+Math.exp(-$e))/2}function Oi($e){return _i($e)/oi($e)}var wi=xe(0);function ta($e){return Q*(oi(wi)/oi(wi+Ut*$e))}function hx($e){return Q*(oi(wi)*Oi(wi+Ut*$e)-_i(wi))/ae}function ux($e){return 1-Math.pow(1-$e,1.5)}var dx=Date.now(),Uf=(xe(1)-wi)/Ut,fx=l.duration?1e3*l.duration:1e3*Uf*.8;function Nf(){var $e=(Date.now()-dx)/fx,gs=ux($e)*Uf;$e<=1?(this._flyToFrame=S(Nf,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy(hx(gs)/gt)),q),this.getScaleZoom(Q/ta(gs),q),{flyTo:!0})):this._move(i,a)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),Nf.call(this),this},flyToBounds:function(i,a){var l=this._getBoundsCenterZoom(i,a);return this.flyTo(l.center,l.zoom,a)},setMaxBounds:function(i){return i=Pt(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var a=this.options.minZoom;return this.options.minZoom=i,this._loaded&&a!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var a=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&a!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,a){this._enforcingBounds=!0;var l=this.getCenter(),f=this._limitCenter(l,this._zoom,Pt(i));return l.equals(f)||this.panTo(f,a),this._enforcingBounds=!1,this},panInside:function(i,a){a=a||{};var l=G(a.paddingTopLeft||a.padding||[0,0]),f=G(a.paddingBottomRight||a.padding||[0,0]),v=this.project(this.getCenter()),A=this.project(i),q=this.getPixelBounds(),Q=mt([q.min.add(l),q.max.subtract(f)]),ot=Q.getSize();if(!Q.contains(A)){this._enforcingBounds=!0;var gt=A.subtract(Q.getCenter()),Ut=Q.extend(A).getSize().subtract(ot);v.x+=gt.x<0?-Ut.x:Ut.x,v.y+=gt.y<0?-Ut.y:Ut.y,this.panTo(this.unproject(v),a),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=e({animate:!1,pan:!0},i===!0?{animate:!0}:i);var a=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),f=a.divideBy(2).round(),v=l.divideBy(2).round(),A=f.subtract(v);return!A.x&&!A.y?this:(i.animate&&i.pan?this.panBy(A):(i.pan&&this._rawPanBy(A),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:a,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=e({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var a=o(this._handleGeolocationResponse,this),l=o(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(a,l,i):navigator.geolocation.getCurrentPosition(a,l,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var a=i.code,l=i.message||(a===1?"permission denied":a===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:a,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var a=i.coords.latitude,l=i.coords.longitude,f=new Dt(a,l),v=f.toBounds(i.coords.accuracy*2),A=this._locateOptions;if(A.setView){var q=this.getBoundsZoom(v);this.setView(f,A.maxZoom?Math.min(q,A.maxZoom):q)}var Q={latlng:f,bounds:v,timestamp:i.timestamp};for(var ot in i.coords)typeof i.coords[ot]=="number"&&(Q[ot]=i.coords[ot]);this.fire("locationfound",Q)}},addHandler:function(i,a){if(!a)return this;var l=this[i]=new a(this);return this._handlers.push(l),this.options[i]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),ne(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(M(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)ne(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,a){var l="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),f=Nt("div",l,a||this._mapPane);return i&&(this._panes[i]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),a=this.unproject(i.getBottomLeft()),l=this.unproject(i.getTopRight());return new wt(a,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,a,l){i=Pt(i),l=G(l||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),A=this.getMaxZoom(),q=i.getNorthWest(),Q=i.getSouthEast(),ot=this.getSize().subtract(l),gt=mt(this.project(Q,f),this.project(q,f)).getSize(),Ut=Yt.any3d?this.options.zoomSnap:1,ae=ot.x/gt.x,xe=ot.y/gt.y,_i=a?Math.max(ae,xe):Math.min(ae,xe);return f=this.getScaleZoom(_i,f),Ut&&(f=Math.round(f/(Ut/100))*(Ut/100),f=a?Math.ceil(f/Ut)*Ut:Math.floor(f/Ut)*Ut),Math.max(v,Math.min(A,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new N(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,a){var l=this._getTopLeftPoint(i,a);return new tt(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,a){var l=this.options.crs;return a=a===void 0?this._zoom:a,l.scale(i)/l.scale(a)},getScaleZoom:function(i,a){var l=this.options.crs;a=a===void 0?this._zoom:a;var f=l.zoom(i*l.scale(a));return isNaN(f)?1/0:f},project:function(i,a){return a=a===void 0?this._zoom:a,this.options.crs.latLngToPoint(St(i),a)},unproject:function(i,a){return a=a===void 0?this._zoom:a,this.options.crs.pointToLatLng(G(i),a)},layerPointToLatLng:function(i){var a=G(i).add(this.getPixelOrigin());return this.unproject(a)},latLngToLayerPoint:function(i){var a=this.project(St(i))._round();return a._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(St(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(Pt(i))},distance:function(i,a){return this.options.crs.distance(St(i),St(a))},containerPointToLayerPoint:function(i){return G(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return G(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var a=this.containerPointToLayerPoint(G(i));return this.layerPointToLatLng(a)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(St(i)))},mouseEventToContainerPoint:function(i){return ef(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var a=this._container=re(i);if(a){if(a._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ue(a,"scroll",this._onScroll,this),this._containerId=c(a)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&Yt.any3d,qt(i,"leaflet-container"+(Yt.touch?" leaflet-touch":"")+(Yt.retina?" leaflet-retina":"")+(Yt.ielt9?" leaflet-oldie":"")+(Yt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var a=Kt(i,"position");a!=="absolute"&&a!=="relative"&&a!=="fixed"&&a!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Me(this._mapPane,new N(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(qt(i.markerPane,"leaflet-zoom-hide"),qt(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,a,l){Me(this._mapPane,new N(0,0));var f=!this._loaded;this._loaded=!0,a=this._limitZoom(a),this.fire("viewprereset");var v=this._zoom!==a;this._moveStart(v,l)._move(i,a)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(i,a){return i&&this.fire("zoomstart"),a||this.fire("movestart"),this},_move:function(i,a,l,f){a===void 0&&(a=this._zoom);var v=this._zoom!==a;return this._zoom=a,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),f?l&&l.pinch&&this.fire("zoom",l):((v||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return M(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){Me(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[c(this._container)]=this;var a=i?ke:ue;a(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&a(window,"resize",this._onResize,this),Yt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){M(this._resizeRequest),this._resizeRequest=S(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,a){for(var l=[],f,v=a==="mouseout"||a==="mouseover",A=i.target||i.srcElement,q=!1;A;){if(f=this._targets[c(A)],f&&(a==="click"||a==="preclick")&&this._draggableMoved(f)){q=!0;break}if(f&&f.listens(a,!0)&&(v&&!Hc(A,i)||(l.push(f),v))||A===this._container)break;A=A.parentNode}return!l.length&&!q&&!v&&this.listens(a,!0)&&(l=[this]),l},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var a=i.target||i.srcElement;if(!(!this._loaded||a._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(a))){var l=i.type;l==="mousedown"&&Oc(a),this._fireDOMEvent(i,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,a,l){if(i.type==="click"){var f=e({},i);f.type="preclick",this._fireDOMEvent(f,f.type,l)}var v=this._findEventTargets(i,a);if(l){for(var A=[],q=0;q<l.length;q++)l[q].listens(a,!0)&&A.push(l[q]);v=A.concat(v)}if(v.length){a==="contextmenu"&&hi(i);var Q=v[0],ot={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var gt=Q.getLatLng&&(!Q._radius||Q._radius<=10);ot.containerPoint=gt?this.latLngToContainerPoint(Q.getLatLng()):this.mouseEventToContainerPoint(i),ot.layerPoint=this.containerPointToLayerPoint(ot.containerPoint),ot.latlng=gt?Q.getLatLng():this.layerPointToLatLng(ot.layerPoint)}for(q=0;q<v.length;q++)if(v[q].fire(a,ot,!0),ot.originalEvent._stopped||v[q].options.bubblingMouseEvents===!1&&I(this._mouseEvents,a)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,a=this._handlers.length;i<a;i++)this._handlers[i].disable()},whenReady:function(i,a){return this._loaded?i.call(a||this,{target:this}):this.on("load",i,a),this},_getMapPanePos:function(){return Xe(this._mapPane)||new N(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,a){var l=i&&a!==void 0?this._getNewPixelOrigin(i,a):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,a){var l=this.getSize()._divideBy(2);return this.project(i,a)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,a,l){var f=this._getNewPixelOrigin(l,a);return this.project(i,a)._subtract(f)},_latLngBoundsToNewLayerBounds:function(i,a,l){var f=this._getNewPixelOrigin(l,a);return mt([this.project(i.getSouthWest(),a)._subtract(f),this.project(i.getNorthWest(),a)._subtract(f),this.project(i.getSouthEast(),a)._subtract(f),this.project(i.getNorthEast(),a)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,a,l){if(!l)return i;var f=this.project(i,a),v=this.getSize().divideBy(2),A=new tt(f.subtract(v),f.add(v)),q=this._getBoundsOffset(A,l,a);return Math.abs(q.x)<=1&&Math.abs(q.y)<=1?i:this.unproject(f.add(q),a)},_limitOffset:function(i,a){if(!a)return i;var l=this.getPixelBounds(),f=new tt(l.min.add(i),l.max.add(i));return i.add(this._getBoundsOffset(f,a))},_getBoundsOffset:function(i,a,l){var f=mt(this.project(a.getNorthEast(),l),this.project(a.getSouthWest(),l)),v=f.min.subtract(i.min),A=f.max.subtract(i.max),q=this._rebound(v.x,-A.x),Q=this._rebound(v.y,-A.y);return new N(q,Q)},_rebound:function(i,a){return i+a>0?Math.round(i-a)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(a))},_limitZoom:function(i){var a=this.getMinZoom(),l=this.getMaxZoom(),f=Yt.any3d?this.options.zoomSnap:1;return f&&(i=Math.round(i/f)*f),Math.max(a,Math.min(l,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ee(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,a){var l=this._getCenterOffset(i)._trunc();return(a&&a.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,a),!0)},_createAnimProxy:function(){var i=this._proxy=Nt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(a){var l=Ht,f=this._proxy.style[l];Ke(this._proxy,this.project(a.center,a.zoom),this.getZoomScale(a.zoom,1)),f===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){ne(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),a=this.getZoom();Ke(this._proxy,this.project(i,a),this.getZoomScale(a,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,a,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(a-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(a),v=this._getCenterOffset(i)._divideBy(1-1/f);return l.animate!==!0&&!this.getSize().contains(v)?!1:(S(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(i,a,!0)},this),!0)},_animateZoom:function(i,a,l,f){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=a,qt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:a,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ee(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Eg(i,a){return new be(i,a)}var Yi=z.extend({options:{position:"topright"},initialize:function(i){_(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var a=this._map;return a&&a.removeControl(this),this.options.position=i,a&&a.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var a=this._container=this.onAdd(i),l=this.getPosition(),f=i._controlCorners[l];return qt(a,"leaflet-control"),l.indexOf("bottom")!==-1?f.insertBefore(a,f.firstChild):f.appendChild(a),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(ne(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),qa=function(i){return new Yi(i)};be.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},a="leaflet-",l=this._controlContainer=Nt("div",a+"control-container",this._container);function f(v,A){var q=a+v+" "+a+A;i[v+A]=Nt("div",q,l)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)ne(this._controlCorners[i]);ne(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var af=Yi.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,a,l,f){return l<f?-1:f<l?1:0}},initialize:function(i,a,l){_(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in i)this._addLayer(i[f],f);for(f in a)this._addLayer(a[f],f,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var a=0;a<this._layers.length;a++)this._layers[a].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return Yi.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,a){return this._addLayer(i,a),this._map?this._update():this},addOverlay:function(i,a){return this._addLayer(i,a,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var a=this._getLayer(c(i));return a&&this._layers.splice(this._layers.indexOf(a),1),this._map?this._update():this},expand:function(){qt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(qt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):ee(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ee(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",a=this._container=Nt("div",i),l=this.options.collapsed;a.setAttribute("aria-haspopup",!0),Wa(a),zc(a);var f=this._section=Nt("section",i+"-list");l&&(this._map.on("click",this.collapse,this),ue(a,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=Nt("a",i+"-toggle",a);v.href="#",v.title="Layers",v.setAttribute("role","button"),ue(v,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){hi(A),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Nt("div",i+"-base",f),this._separator=Nt("div",i+"-separator",f),this._overlaysList=Nt("div",i+"-overlays",f),a.appendChild(f)},_getLayer:function(i){for(var a=0;a<this._layers.length;a++)if(this._layers[a]&&c(this._layers[a].layer)===i)return this._layers[a]},_addLayer:function(i,a,l){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:a,overlay:l}),this.options.sortLayers&&this._layers.sort(o(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Le(this._baseLayersList),Le(this._overlaysList),this._layerControlInputs=[];var i,a,l,f,v=0;for(l=0;l<this._layers.length;l++)f=this._layers[l],this._addItem(f),a=a||f.overlay,i=i||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(i=i&&v>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=a&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var a=this._getLayer(c(i.target)),l=a.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;l&&this._map.fire(l,a)},_createRadioElement:function(i,a){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(a?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=l,f.firstChild},_addItem:function(i){var a=document.createElement("label"),l=this._map.hasLayer(i.layer),f;i.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=l):f=this._createRadioElement("leaflet-base-layers_"+c(this),l),this._layerControlInputs.push(f),f.layerId=c(i.layer),ue(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+i.name;var A=document.createElement("span");a.appendChild(A),A.appendChild(f),A.appendChild(v);var q=i.overlay?this._overlaysList:this._baseLayersList;return q.appendChild(a),this._checkDisabledLayers(),a},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,a,l,f=[],v=[];this._handlingClick=!0;for(var A=i.length-1;A>=0;A--)a=i[A],l=this._getLayer(a.layerId).layer,a.checked?f.push(l):a.checked||v.push(l);for(A=0;A<v.length;A++)this._map.hasLayer(v[A])&&this._map.removeLayer(v[A]);for(A=0;A<f.length;A++)this._map.hasLayer(f[A])||this._map.addLayer(f[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,a,l,f=this._map.getZoom(),v=i.length-1;v>=0;v--)a=i[v],l=this._getLayer(a.layerId).layer,a.disabled=l.options.minZoom!==void 0&&f<l.options.minZoom||l.options.maxZoom!==void 0&&f>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,ue(i,"click",hi),this.expand();var a=this;setTimeout(function(){ke(i,"click",hi),a._preventClick=!1})}}),Cg=function(i,a,l){return new af(i,a,l)},Vc=Yi.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var a="leaflet-control-zoom",l=Nt("div",a+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,a+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,a+"-out",l,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,a,l,f,v){var A=Nt("a",l,f);return A.innerHTML=i,A.href="#",A.title=a,A.setAttribute("role","button"),A.setAttribute("aria-label",a),Wa(A),ue(A,"click",vr),ue(A,"click",v,this),ue(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var i=this._map,a="leaflet-disabled";ee(this._zoomInButton,a),ee(this._zoomOutButton,a),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(qt(this._zoomOutButton,a),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(qt(this._zoomInButton,a),this._zoomInButton.setAttribute("aria-disabled","true"))}});be.mergeOptions({zoomControl:!0}),be.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Vc,this.addControl(this.zoomControl))});var Pg=function(i){return new Vc(i)},of=Yi.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var a="leaflet-control-scale",l=Nt("div",a),f=this.options;return this._addScales(f,a+"-line",l),i.on(f.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),l},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,a,l){i.metric&&(this._mScale=Nt("div",a,l)),i.imperial&&(this._iScale=Nt("div",a,l))},_update:function(){var i=this._map,a=i.getSize().y/2,l=i.distance(i.containerPointToLatLng([0,a]),i.containerPointToLatLng([this.options.maxWidth,a]));this._updateScales(l)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var a=this._getRoundNum(i),l=a<1e3?a+" m":a/1e3+" km";this._updateScale(this._mScale,l,a/i)},_updateImperial:function(i){var a=i*3.2808399,l,f,v;a>5280?(l=a/5280,f=this._getRoundNum(l),this._updateScale(this._iScale,f+" mi",f/l)):(v=this._getRoundNum(a),this._updateScale(this._iScale,v+" ft",v/a))},_updateScale:function(i,a,l){i.style.width=Math.round(this.options.maxWidth*l)+"px",i.innerHTML=a},_getRoundNum:function(i){var a=Math.pow(10,(Math.floor(i)+"").length-1),l=i/a;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,a*l}}),Rg=function(i){return new of(i)},Lg='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Gc=Yi.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Yt.inlineSvg?Lg+" ":"")+"Leaflet</a>"},initialize:function(i){_(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=Nt("div","leaflet-control-attribution"),Wa(this._container);for(var a in i._layers)i._layers[a].getAttribution&&this.addAttribution(i._layers[a].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var a in this._attributions)this._attributions[a]&&i.push(a);var l=[];this.options.prefix&&l.push(this.options.prefix),i.length&&l.push(i.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});be.mergeOptions({attributionControl:!0}),be.addInitHook(function(){this.options.attributionControl&&new Gc().addTo(this)});var Ig=function(i){return new Gc(i)};Yi.Layers=af,Yi.Zoom=Vc,Yi.Scale=of,Yi.Attribution=Gc,qa.layers=Cg,qa.zoom=Pg,qa.scale=Rg,qa.attribution=Ig;var un=z.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});un.addTo=function(i,a){return i.addHandler(a,this),this};var Dg={Events:F},sf=Yt.touch?"touchstart mousedown":"mousedown",Zn=W.extend({options:{clickTolerance:3},initialize:function(i,a,l,f){_(this,f),this._element=i,this._dragStartTarget=a||i,this._preventOutline=l},enable:function(){this._enabled||(ue(this._dragStartTarget,sf,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Zn._dragging===this&&this.finishDrag(!0),ke(this._dragStartTarget,sf,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!te(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){Zn._dragging===this&&this.finishDrag();return}if(!(Zn._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&(Zn._dragging=this,this._preventOutline&&Oc(this._element),Ic(),je(),!this._moving)){this.fire("down");var a=i.touches?i.touches[0]:i,l=$d(this._element);this._startPoint=new N(a.clientX,a.clientY),this._startPos=Xe(this._element),this._parentScale=Uc(l);var f=i.type==="mousedown";ue(document,f?"mousemove":"touchmove",this._onMove,this),ue(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var a=i.touches&&i.touches.length===1?i.touches[0]:i,l=new N(a.clientX,a.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,hi(i),this._moved||(this.fire("dragstart"),this._moved=!0,qt(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),qt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),Me(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){ee(document.body,"leaflet-dragging"),this._lastTarget&&(ee(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),ke(document,"mousemove touchmove",this._onMove,this),ke(document,"mouseup touchend touchcancel",this._onUp,this),Dc(),Sn();var a=this._moved&&this._moving;this._moving=!1,Zn._dragging=!1,a&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function lf(i,a,l){var f,v=[1,4,2,8],A,q,Q,ot,gt,Ut,ae,xe;for(A=0,Ut=i.length;A<Ut;A++)i[A]._code=yr(i[A],a);for(Q=0;Q<4;Q++){for(ae=v[Q],f=[],A=0,Ut=i.length,q=Ut-1;A<Ut;q=A++)ot=i[A],gt=i[q],ot._code&ae?gt._code&ae||(xe=as(gt,ot,ae,a,l),xe._code=yr(xe,a),f.push(xe)):(gt._code&ae&&(xe=as(gt,ot,ae,a,l),xe._code=yr(xe,a),f.push(xe)),f.push(ot));i=f}return i}function cf(i,a){var l,f,v,A,q,Q,ot,gt,Ut;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var ae=St([0,0]),xe=Pt(i),_i=xe.getNorthWest().distanceTo(xe.getSouthWest())*xe.getNorthEast().distanceTo(xe.getNorthWest());_i<1700&&(ae=Wc(i));var oi=i.length,Oi=[];for(l=0;l<oi;l++){var wi=St(i[l]);Oi.push(a.project(St([wi.lat-ae.lat,wi.lng-ae.lng])))}for(Q=ot=gt=0,l=0,f=oi-1;l<oi;f=l++)v=Oi[l],A=Oi[f],q=v.y*A.x-A.y*v.x,ot+=(v.x+A.x)*q,gt+=(v.y+A.y)*q,Q+=q*3;Q===0?Ut=Oi[0]:Ut=[ot/Q,gt/Q];var ta=a.unproject(G(Ut));return St([ta.lat+ae.lat,ta.lng+ae.lng])}function Wc(i){for(var a=0,l=0,f=0,v=0;v<i.length;v++){var A=St(i[v]);a+=A.lat,l+=A.lng,f++}return St([a/f,l/f])}var kg={__proto__:null,clipPolygon:lf,polygonCenter:cf,centroid:Wc};function hf(i,a){if(!a||!i.length)return i.slice();var l=a*a;return i=Ng(i,l),i=Ug(i,l),i}function uf(i,a,l){return Math.sqrt(Xa(i,a,l,!0))}function Og(i,a,l){return Xa(i,a,l)}function Ug(i,a){var l=i.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(l);v[0]=v[l-1]=1,qc(i,v,a,0,l-1);var A,q=[];for(A=0;A<l;A++)v[A]&&q.push(i[A]);return q}function qc(i,a,l,f,v){var A=0,q,Q,ot;for(Q=f+1;Q<=v-1;Q++)ot=Xa(i[Q],i[f],i[v],!0),ot>A&&(q=Q,A=ot);A>l&&(a[q]=1,qc(i,a,l,f,q),qc(i,a,l,q,v))}function Ng(i,a){for(var l=[i[0]],f=1,v=0,A=i.length;f<A;f++)Fg(i[f],i[v])>a&&(l.push(i[f]),v=f);return v<A-1&&l.push(i[A-1]),l}var df;function ff(i,a,l,f,v){var A=f?df:yr(i,l),q=yr(a,l),Q,ot,gt;for(df=q;;){if(!(A|q))return[i,a];if(A&q)return!1;Q=A||q,ot=as(i,a,Q,l,v),gt=yr(ot,l),Q===A?(i=ot,A=gt):(a=ot,q=gt)}}function as(i,a,l,f,v){var A=a.x-i.x,q=a.y-i.y,Q=f.min,ot=f.max,gt,Ut;return l&8?(gt=i.x+A*(ot.y-i.y)/q,Ut=ot.y):l&4?(gt=i.x+A*(Q.y-i.y)/q,Ut=Q.y):l&2?(gt=ot.x,Ut=i.y+q*(ot.x-i.x)/A):l&1&&(gt=Q.x,Ut=i.y+q*(Q.x-i.x)/A),new N(gt,Ut,v)}function yr(i,a){var l=0;return i.x<a.min.x?l|=1:i.x>a.max.x&&(l|=2),i.y<a.min.y?l|=4:i.y>a.max.y&&(l|=8),l}function Fg(i,a){var l=a.x-i.x,f=a.y-i.y;return l*l+f*f}function Xa(i,a,l,f){var v=a.x,A=a.y,q=l.x-v,Q=l.y-A,ot=q*q+Q*Q,gt;return ot>0&&(gt=((i.x-v)*q+(i.y-A)*Q)/ot,gt>1?(v=l.x,A=l.y):gt>0&&(v+=q*gt,A+=Q*gt)),q=i.x-v,Q=i.y-A,f?q*q+Q*Q:new N(v,A)}function ki(i){return!g(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function pf(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ki(i)}function mf(i,a){var l,f,v,A,q,Q,ot,gt;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Ut=St([0,0]),ae=Pt(i),xe=ae.getNorthWest().distanceTo(ae.getSouthWest())*ae.getNorthEast().distanceTo(ae.getNorthWest());xe<1700&&(Ut=Wc(i));var _i=i.length,oi=[];for(l=0;l<_i;l++){var Oi=St(i[l]);oi.push(a.project(St([Oi.lat-Ut.lat,Oi.lng-Ut.lng])))}for(l=0,f=0;l<_i-1;l++)f+=oi[l].distanceTo(oi[l+1])/2;if(f===0)gt=oi[0];else for(l=0,A=0;l<_i-1;l++)if(q=oi[l],Q=oi[l+1],v=q.distanceTo(Q),A+=v,A>f){ot=(A-f)/v,gt=[Q.x-ot*(Q.x-q.x),Q.y-ot*(Q.y-q.y)];break}var wi=a.unproject(G(gt));return St([wi.lat+Ut.lat,wi.lng+Ut.lng])}var Bg={__proto__:null,simplify:hf,pointToSegmentDistance:uf,closestPointOnSegment:Og,clipSegment:ff,_getEdgeIntersection:as,_getBitCode:yr,_sqClosestPointOnSegment:Xa,isFlat:ki,_flat:pf,polylineCenter:mf},Xc={project:function(i){return new N(i.lng,i.lat)},unproject:function(i){return new Dt(i.y,i.x)},bounds:new tt([-180,-90],[180,90])},Zc={R:6378137,R_MINOR:6356752314245179e-9,bounds:new tt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var a=Math.PI/180,l=this.R,f=i.lat*a,v=this.R_MINOR/l,A=Math.sqrt(1-v*v),q=A*Math.sin(f),Q=Math.tan(Math.PI/4-f/2)/Math.pow((1-q)/(1+q),A/2);return f=-l*Math.log(Math.max(Q,1e-10)),new N(i.lng*a*l,f)},unproject:function(i){for(var a=180/Math.PI,l=this.R,f=this.R_MINOR/l,v=Math.sqrt(1-f*f),A=Math.exp(-i.y/l),q=Math.PI/2-2*Math.atan(A),Q=0,ot=.1,gt;Q<15&&Math.abs(ot)>1e-7;Q++)gt=v*Math.sin(q),gt=Math.pow((1-gt)/(1+gt),v/2),ot=Math.PI/2-2*Math.atan(A*gt)-q,q+=ot;return new Dt(q*a,i.x*a/l)}},zg={__proto__:null,LonLat:Xc,Mercator:Zc,SphericalMercator:ut},Hg=e({},X,{code:"EPSG:3395",projection:Zc,transformation:(function(){var i=.5/(Math.PI*Zc.R);return Et(i,.5,-i,.5)})()}),gf=e({},X,{code:"EPSG:4326",projection:Xc,transformation:Et(1/180,1,-1/180,.5)}),Vg=e({},Xt,{projection:Xc,transformation:Et(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,a){var l=a.lng-i.lng,f=a.lat-i.lat;return Math.sqrt(l*l+f*f)},infinite:!0});Xt.Earth=X,Xt.EPSG3395=Hg,Xt.EPSG3857=jt,Xt.EPSG900913=me,Xt.EPSG4326=gf,Xt.Simple=Vg;var Ji=W.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[c(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[c(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var a=i.target;if(a.hasLayer(this)){if(this._map=a,this._zoomAnimated=a._zoomAnimated,this.getEvents){var l=this.getEvents();a.on(l,this),this.once("remove",function(){a.off(l,this)},this)}this.onAdd(a),this.fire("add"),a.fire("layeradd",{layer:this})}}});be.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var a=c(i);return this._layers[a]?this:(this._layers[a]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var a=c(i);return this._layers[a]?(this._loaded&&i.onRemove(this),delete this._layers[a],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return c(i)in this._layers},eachLayer:function(i,a){for(var l in this._layers)i.call(a,this._layers[l]);return this},_addLayers:function(i){i=i?g(i)?i:[i]:[];for(var a=0,l=i.length;a<l;a++)this.addLayer(i[a])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[c(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var a=c(i);this._zoomBoundLayers[a]&&(delete this._zoomBoundLayers[a],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,a=-1/0,l=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;i=v.minZoom===void 0?i:Math.min(i,v.minZoom),a=v.maxZoom===void 0?a:Math.max(a,v.maxZoom)}this._layersMaxZoom=a===-1/0?void 0:a,this._layersMinZoom=i===1/0?void 0:i,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Jr=Ji.extend({initialize:function(i,a){_(this,a),this._layers={};var l,f;if(i)for(l=0,f=i.length;l<f;l++)this.addLayer(i[l])},addLayer:function(i){var a=this.getLayerId(i);return this._layers[a]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var a=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[a]&&this._map.removeLayer(this._layers[a]),delete this._layers[a],this},hasLayer:function(i){var a=typeof i=="number"?i:this.getLayerId(i);return a in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var a=Array.prototype.slice.call(arguments,1),l,f;for(l in this._layers)f=this._layers[l],f[i]&&f[i].apply(f,a);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,a){for(var l in this._layers)i.call(a,this._layers[l]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return c(i)}}),Gg=function(i,a){return new Jr(i,a)},Tn=Jr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),Jr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),Jr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new wt;for(var a in this._layers){var l=this._layers[a];i.extend(l.getBounds?l.getBounds():l.getLatLng())}return i}}),Wg=function(i,a){return new Tn(i,a)},Kr=z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){_(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,a){var l=this._getIconUrl(i);if(!l){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(l,a&&a.tagName==="IMG"?a:null);return this._setIconStyles(f,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(i,a){var l=this.options,f=l[a+"Size"];typeof f=="number"&&(f=[f,f]);var v=G(f),A=G(a==="shadow"&&l.shadowAnchor||l.iconAnchor||v&&v.divideBy(2,!0));i.className="leaflet-marker-"+a+" "+(l.className||""),A&&(i.style.marginLeft=-A.x+"px",i.style.marginTop=-A.y+"px"),v&&(i.style.width=v.x+"px",i.style.height=v.y+"px")},_createImg:function(i,a){return a=a||document.createElement("img"),a.src=i,a},_getIconUrl:function(i){return Yt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function qg(i){return new Kr(i)}var Za=Kr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof Za.imagePath!="string"&&(Za.imagePath=this._detectIconPath()),(this.options.imagePath||Za.imagePath)+Kr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var a=function(l,f,v){var A=f.exec(l);return A&&A[v]};return i=a(i,/^url\((['"])?(.+)\1\)$/,2),i&&a(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=Nt("div","leaflet-default-icon-path",document.body),a=Kt(i,"background-image")||Kt(i,"backgroundImage");if(document.body.removeChild(i),a=this._stripUrl(a),a)return a;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),xf=un.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new Zn(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),qt(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ee(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var a=this._marker,l=a._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,A=Xe(a._icon),q=l.getPixelBounds(),Q=l.getPixelOrigin(),ot=mt(q.min._subtract(Q).add(v),q.max._subtract(Q).subtract(v));if(!ot.contains(A)){var gt=G((Math.max(ot.max.x,A.x)-ot.max.x)/(q.max.x-ot.max.x)-(Math.min(ot.min.x,A.x)-ot.min.x)/(q.min.x-ot.min.x),(Math.max(ot.max.y,A.y)-ot.max.y)/(q.max.y-ot.max.y)-(Math.min(ot.min.y,A.y)-ot.min.y)/(q.min.y-ot.min.y)).multiplyBy(f);l.panBy(gt,{animate:!1}),this._draggable._newPos._add(gt),this._draggable._startPos._add(gt),Me(a._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=S(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(M(this._panRequest),this._panRequest=S(this._adjustPan.bind(this,i)))},_onDrag:function(i){var a=this._marker,l=a._shadow,f=Xe(a._icon),v=a._map.layerPointToLatLng(f);l&&Me(l,f),a._latlng=v,i.latlng=v,i.oldLatLng=this._oldLatLng,a.fire("move",i).fire("drag",i)},_onDragEnd:function(i){M(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),os=Ji.extend({options:{icon:new Za,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,a){_(this,a),this._latlng=St(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var a=this._latlng;return this._latlng=St(i),this.update(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,a="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=i.icon.createIcon(this._icon),f=!1;l!==this._icon&&(this._icon&&this._removeIcon(),f=!0,i.title&&(l.title=i.title),l.tagName==="IMG"&&(l.alt=i.alt||"")),qt(l,a),i.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ue(l,"focus",this._panOnFocus,this);var v=i.icon.createShadow(this._shadow),A=!1;v!==this._shadow&&(this._removeShadow(),A=!0),v&&(qt(v,a),v.alt=""),this._shadow=v,i.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&A&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ke(this._icon,"focus",this._panOnFocus,this),ne(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&ne(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&Me(this._icon,i),this._shadow&&Me(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var a=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(a)},_initInteraction:function(){if(this.options.interactive&&(qt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),xf)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new xf(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&De(this._icon,i),this._shadow&&De(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var a=this.options.icon.options,l=a.iconSize?G(a.iconSize):G(0,0),f=a.iconAnchor?G(a.iconAnchor):G(0,0);i.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:l.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Xg(i,a){return new os(i,a)}var Yn=Ji.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return _(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),ss=Yn.extend({options:{fill:!0,radius:10},initialize:function(i,a){_(this,a),this._latlng=St(i),this._radius=this.options.radius},setLatLng:function(i){var a=this._latlng;return this._latlng=St(i),this.redraw(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var a=i&&i.radius||this._radius;return Yn.prototype.setStyle.call(this,i),this.setRadius(a),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,a=this._radiusY||i,l=this._clickTolerance(),f=[i+l,a+l];this._pxBounds=new tt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Zg(i,a){return new ss(i,a)}var Yc=ss.extend({initialize:function(i,a,l){if(typeof a=="number"&&(a=e({},l,{radius:a})),_(this,a),this._latlng=St(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new wt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:Yn.prototype.setStyle,_project:function(){var i=this._latlng.lng,a=this._latlng.lat,l=this._map,f=l.options.crs;if(f.distance===X.distance){var v=Math.PI/180,A=this._mRadius/X.R/v,q=l.project([a+A,i]),Q=l.project([a-A,i]),ot=q.add(Q).divideBy(2),gt=l.unproject(ot).lat,Ut=Math.acos((Math.cos(A*v)-Math.sin(a*v)*Math.sin(gt*v))/(Math.cos(a*v)*Math.cos(gt*v)))/v;(isNaN(Ut)||Ut===0)&&(Ut=A/Math.cos(Math.PI/180*a)),this._point=ot.subtract(l.getPixelOrigin()),this._radius=isNaN(Ut)?0:ot.x-l.project([gt,i-Ut]).x,this._radiusY=ot.y-q.y}else{var ae=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(ae).x}this._updateBounds()}});function Yg(i,a,l){return new Yc(i,a,l)}var An=Yn.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,a){_(this,a),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var a=1/0,l=null,f=Xa,v,A,q=0,Q=this._parts.length;q<Q;q++)for(var ot=this._parts[q],gt=1,Ut=ot.length;gt<Ut;gt++){v=ot[gt-1],A=ot[gt];var ae=f(i,v,A,!0);ae<a&&(a=ae,l=f(i,v,A))}return l&&(l.distance=Math.sqrt(a)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return mf(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,a){return a=a||this._defaultShape(),i=St(i),a.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new wt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return ki(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var a=[],l=ki(i),f=0,v=i.length;f<v;f++)l?(a[f]=St(i[f]),this._bounds.extend(a[f])):a[f]=this._convertLatLngs(i[f]);return a},_project:function(){var i=new tt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),a=new N(i,i);this._rawPxBounds&&(this._pxBounds=new tt([this._rawPxBounds.min.subtract(a),this._rawPxBounds.max.add(a)]))},_projectLatlngs:function(i,a,l){var f=i[0]instanceof Dt,v=i.length,A,q;if(f){for(q=[],A=0;A<v;A++)q[A]=this._map.latLngToLayerPoint(i[A]),l.extend(q[A]);a.push(q)}else for(A=0;A<v;A++)this._projectLatlngs(i[A],a,l)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var a=this._parts,l,f,v,A,q,Q,ot;for(l=0,v=0,A=this._rings.length;l<A;l++)for(ot=this._rings[l],f=0,q=ot.length;f<q-1;f++)Q=ff(ot[f],ot[f+1],i,f,!0),Q&&(a[v]=a[v]||[],a[v].push(Q[0]),(Q[1]!==ot[f+1]||f===q-2)&&(a[v].push(Q[1]),v++))}},_simplifyPoints:function(){for(var i=this._parts,a=this.options.smoothFactor,l=0,f=i.length;l<f;l++)i[l]=hf(i[l],a)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,a){var l,f,v,A,q,Q,ot=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(l=0,A=this._parts.length;l<A;l++)for(Q=this._parts[l],f=0,q=Q.length,v=q-1;f<q;v=f++)if(!(!a&&f===0)&&uf(i,Q[v],Q[f])<=ot)return!0;return!1}});function Jg(i,a){return new An(i,a)}An._flat=pf;var jr=An.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return cf(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var a=An.prototype._convertLatLngs.call(this,i),l=a.length;return l>=2&&a[0]instanceof Dt&&a[0].equals(a[l-1])&&a.pop(),a},_setLatLngs:function(i){An.prototype._setLatLngs.call(this,i),ki(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ki(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,a=this.options.weight,l=new N(a,a);if(i=new tt(i.min.subtract(l),i.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,A;f<v;f++)A=lf(this._rings[f],i,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var a=!1,l,f,v,A,q,Q,ot,gt;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(A=0,ot=this._parts.length;A<ot;A++)for(l=this._parts[A],q=0,gt=l.length,Q=gt-1;q<gt;Q=q++)f=l[q],v=l[Q],f.y>i.y!=v.y>i.y&&i.x<(v.x-f.x)*(i.y-f.y)/(v.y-f.y)+f.x&&(a=!a);return a||An.prototype._containsPoint.call(this,i,!0)}});function Kg(i,a){return new jr(i,a)}var En=Tn.extend({initialize:function(i,a){_(this,a),this._layers={},i&&this.addData(i)},addData:function(i){var a=g(i)?i:i.features,l,f,v;if(a){for(l=0,f=a.length;l<f;l++)v=a[l],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var A=this.options;if(A.filter&&!A.filter(i))return this;var q=ls(i,A);return q?(q.feature=us(i),q.defaultOptions=q.options,this.resetStyle(q),A.onEachFeature&&A.onEachFeature(i,q),this.addLayer(q)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=e({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(a){this._setLayerStyle(a,i)},this)},_setLayerStyle:function(i,a){i.setStyle&&(typeof a=="function"&&(a=a(i.feature)),i.setStyle(a))}});function ls(i,a){var l=i.type==="Feature"?i.geometry:i,f=l?l.coordinates:null,v=[],A=a&&a.pointToLayer,q=a&&a.coordsToLatLng||Jc,Q,ot,gt,Ut;if(!f&&!l)return null;switch(l.type){case"Point":return Q=q(f),_f(A,i,Q,a);case"MultiPoint":for(gt=0,Ut=f.length;gt<Ut;gt++)Q=q(f[gt]),v.push(_f(A,i,Q,a));return new Tn(v);case"LineString":case"MultiLineString":return ot=cs(f,l.type==="LineString"?0:1,q),new An(ot,a);case"Polygon":case"MultiPolygon":return ot=cs(f,l.type==="Polygon"?1:2,q),new jr(ot,a);case"GeometryCollection":for(gt=0,Ut=l.geometries.length;gt<Ut;gt++){var ae=ls({geometry:l.geometries[gt],type:"Feature",properties:i.properties},a);ae&&v.push(ae)}return new Tn(v);case"FeatureCollection":for(gt=0,Ut=l.features.length;gt<Ut;gt++){var xe=ls(l.features[gt],a);xe&&v.push(xe)}return new Tn(v);default:throw new Error("Invalid GeoJSON object.")}}function _f(i,a,l,f){return i?i(a,l):new os(l,f&&f.markersInheritOptions&&f)}function Jc(i){return new Dt(i[1],i[0],i[2])}function cs(i,a,l){for(var f=[],v=0,A=i.length,q;v<A;v++)q=a?cs(i[v],a-1,l):(l||Jc)(i[v]),f.push(q);return f}function Kc(i,a){return i=St(i),i.alt!==void 0?[p(i.lng,a),p(i.lat,a),p(i.alt,a)]:[p(i.lng,a),p(i.lat,a)]}function hs(i,a,l,f){for(var v=[],A=0,q=i.length;A<q;A++)v.push(a?hs(i[A],ki(i[A])?0:a-1,l,f):Kc(i[A],f));return!a&&l&&v.length>0&&v.push(v[0].slice()),v}function $r(i,a){return i.feature?e({},i.feature,{geometry:a}):us(a)}function us(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var jc={toGeoJSON:function(i){return $r(this,{type:"Point",coordinates:Kc(this.getLatLng(),i)})}};os.include(jc),Yc.include(jc),ss.include(jc),An.include({toGeoJSON:function(i){var a=!ki(this._latlngs),l=hs(this._latlngs,a?1:0,!1,i);return $r(this,{type:(a?"Multi":"")+"LineString",coordinates:l})}}),jr.include({toGeoJSON:function(i){var a=!ki(this._latlngs),l=a&&!ki(this._latlngs[0]),f=hs(this._latlngs,l?2:a?1:0,!0,i);return a||(f=[f]),$r(this,{type:(l?"Multi":"")+"Polygon",coordinates:f})}}),Jr.include({toMultiPoint:function(i){var a=[];return this.eachLayer(function(l){a.push(l.toGeoJSON(i).geometry.coordinates)}),$r(this,{type:"MultiPoint",coordinates:a})},toGeoJSON:function(i){var a=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(a==="MultiPoint")return this.toMultiPoint(i);var l=a==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var A=v.toGeoJSON(i);if(l)f.push(A.geometry);else{var q=us(A);q.type==="FeatureCollection"?f.push.apply(f,q.features):f.push(q)}}}),l?$r(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function vf(i,a){return new En(i,a)}var jg=vf,ds=Ji.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,a,l){this._url=i,this._bounds=Pt(a),_(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(qt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){ne(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&Te(this._image),this},bringToBack:function(){return this._map&&ye(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=Pt(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",a=this._image=i?this._url:Nt("img");if(qt(a,"leaflet-image-layer"),this._zoomAnimated&&qt(a,"leaflet-zoom-animated"),this.options.className&&qt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onload=o(this.fire,this,"load"),a.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=a.src;return}a.src=this._url,a.alt=this.options.alt},_animateZoom:function(i){var a=this._map.getZoomScale(i.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;Ke(this._image,l,a)},_reset:function(){var i=this._image,a=new tt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=a.getSize();Me(i,a.min),i.style.width=l.x+"px",i.style.height=l.y+"px"},_updateOpacity:function(){De(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),$g=function(i,a,l){return new ds(i,a,l)},yf=ds.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",a=this._image=i?this._url:Nt("video");if(qt(a,"leaflet-image-layer"),this._zoomAnimated&&qt(a,"leaflet-zoom-animated"),this.options.className&&qt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onloadeddata=o(this.fire,this,"load"),i){for(var l=a.getElementsByTagName("source"),f=[],v=0;v<l.length;v++)f.push(l[v].src);this._url=l.length>0?f:[a.src];return}g(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(a.style,"objectFit")&&(a.style.objectFit="fill"),a.autoplay=!!this.options.autoplay,a.loop=!!this.options.loop,a.muted=!!this.options.muted,a.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var q=Nt("source");q.src=this._url[A],a.appendChild(q)}}});function Qg(i,a,l){return new yf(i,a,l)}var bf=ds.extend({_initImage:function(){var i=this._image=this._url;qt(i,"leaflet-image-layer"),this._zoomAnimated&&qt(i,"leaflet-zoom-animated"),this.options.className&&qt(i,this.options.className),i.onselectstart=d,i.onmousemove=d}});function tx(i,a,l){return new bf(i,a,l)}var dn=Ji.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,a){i&&(i instanceof Dt||g(i))?(this._latlng=St(i),_(this,a)):(_(this,i),this._source=a),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&De(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&De(this._container,1),this.bringToFront(),this.options.interactive&&(qt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(De(this._container,0),this._removeTimeout=setTimeout(o(ne,void 0,this._container),200)):ne(this._container),this.options.interactive&&(ee(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=St(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Te(this._container),this},bringToBack:function(){return this._map&&ye(this._container),this},_prepareOpen:function(i){var a=this._source;if(!a._map)return!1;if(a instanceof Tn){a=null;var l=this._source._layers;for(var f in l)if(l[f]._map){a=l[f];break}if(!a)return!1;this._source=a}if(!i)if(a.getCenter)i=a.getCenter();else if(a.getLatLng)i=a.getLatLng();else if(a.getBounds)i=a.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,a=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof a=="string")i.innerHTML=a;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(a)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),a=G(this.options.offset),l=this._getAnchor();this._zoomAnimated?Me(this._container,i.add(l)):a=a.add(i).add(l);var f=this._containerBottom=-a.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+a.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});be.include({_initOverlay:function(i,a,l,f){var v=a;return v instanceof i||(v=new i(f).setContent(a)),l&&v.setLatLng(l),v}}),Ji.include({_initOverlay:function(i,a,l,f){var v=l;return v instanceof i?(_(v,f),v._source=this):(v=a&&!f?a:new i(f,this),v.setContent(l)),v}});var fs=dn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,dn.prototype.openOn.call(this,i)},onAdd:function(i){dn.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Yn||this._source.on("preclick",_r))},onRemove:function(i){dn.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Yn||this._source.off("preclick",_r))},getEvents:function(){var i=dn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",a=this._container=Nt("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Nt("div",i+"-content-wrapper",a);if(this._contentNode=Nt("div",i+"-content",l),Wa(a),zc(this._contentNode),ue(a,"contextmenu",_r),this._tipContainer=Nt("div",i+"-tip-container",a),this._tip=Nt("div",i+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Nt("a",i+"-close-button",a);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ue(f,"click",function(v){hi(v),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,a=i.style;a.width="",a.whiteSpace="nowrap";var l=i.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),a.width=l+1+"px",a.whiteSpace="",a.height="";var f=i.offsetHeight,v=this.options.maxHeight,A="leaflet-popup-scrolled";v&&f>v?(a.height=v+"px",qt(i,A)):ee(i,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var a=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),l=this._getAnchor();Me(this._container,a.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,a=parseInt(Kt(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+a,f=this._containerWidth,v=new N(this._containerLeft,-l-this._containerBottom);v._add(Xe(this._container));var A=i.layerPointToContainerPoint(v),q=G(this.options.autoPanPadding),Q=G(this.options.autoPanPaddingTopLeft||q),ot=G(this.options.autoPanPaddingBottomRight||q),gt=i.getSize(),Ut=0,ae=0;A.x+f+ot.x>gt.x&&(Ut=A.x+f-gt.x+ot.x),A.x-Ut-Q.x<0&&(Ut=A.x-Q.x),A.y+l+ot.y>gt.y&&(ae=A.y+l-gt.y+ot.y),A.y-ae-Q.y<0&&(ae=A.y-Q.y),(Ut||ae)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Ut,ae]))}},_getAnchor:function(){return G(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ex=function(i,a){return new fs(i,a)};be.mergeOptions({closePopupOnClick:!0}),be.include({openPopup:function(i,a,l){return this._initOverlay(fs,i,a,l).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Ji.include({bindPopup:function(i,a){return this._popup=this._initOverlay(fs,this._popup,i,a),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof Tn||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){vr(i);var a=i.layer||i.target;if(this._popup._source===a&&!(a instanceof Yn)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=a,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var ps=dn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){dn.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){dn.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=dn.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",a=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Nt("div",a),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var a,l,f=this._map,v=this._container,A=f.latLngToContainerPoint(f.getCenter()),q=f.layerPointToContainerPoint(i),Q=this.options.direction,ot=v.offsetWidth,gt=v.offsetHeight,Ut=G(this.options.offset),ae=this._getAnchor();Q==="top"?(a=ot/2,l=gt):Q==="bottom"?(a=ot/2,l=0):Q==="center"?(a=ot/2,l=gt/2):Q==="right"?(a=0,l=gt/2):Q==="left"?(a=ot,l=gt/2):q.x<A.x?(Q="right",a=0,l=gt/2):(Q="left",a=ot+(Ut.x+ae.x)*2,l=gt/2),i=i.subtract(G(a,l,!0)).add(Ut).add(ae),ee(v,"leaflet-tooltip-right"),ee(v,"leaflet-tooltip-left"),ee(v,"leaflet-tooltip-top"),ee(v,"leaflet-tooltip-bottom"),qt(v,"leaflet-tooltip-"+Q),Me(v,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&De(this._container,i)},_animateZoom:function(i){var a=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(a)},_getAnchor:function(){return G(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),ix=function(i,a){return new ps(i,a)};be.include({openTooltip:function(i,a,l){return this._initOverlay(ps,i,a,l).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Ji.include({bindTooltip:function(i,a){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(ps,this._tooltip,i,a),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var a=i?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[a](l),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof Tn||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var a=typeof i.getElement=="function"&&i.getElement();a&&(ue(a,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),ue(a,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var a=typeof i.getElement=="function"&&i.getElement();a&&a.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var a=this;this._map.once("moveend",function(){a._openOnceFlag=!1,a._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var a=i.latlng,l,f;this._tooltip.options.sticky&&i.originalEvent&&(l=this._map.mouseEventToContainerPoint(i.originalEvent),f=this._map.containerPointToLayerPoint(l),a=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(a)}});var wf=Kr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var a=i&&i.tagName==="DIV"?i:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Le(a),a.appendChild(l.html)):a.innerHTML=l.html!==!1?l.html:"",l.bgPos){var f=G(l.bgPos);a.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(a,"icon"),a},createShadow:function(){return null}});function nx(i){return new wf(i)}Kr.Default=Za;var Ya=Ji.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Yt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){_(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),ne(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Te(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ye(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof N?i:new N(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var a=this.getPane().children,l=-i(-1/0,1/0),f=0,v=a.length,A;f<v;f++)A=a[f].style.zIndex,a[f]!==this._container&&A&&(l=i(l,+A));isFinite(l)&&(this.options.zIndex=l+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Yt.ielt9){De(this._container,this.options.opacity);var i=+new Date,a=!1,l=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var A=Math.min(1,(i-v.loaded)/200);De(v.el,A),A<1?a=!0:(v.active?l=!0:this._onOpaqueTile(v),v.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),a&&(M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=Nt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,a=this.options.maxZoom;if(i!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===i?(this._levels[l].el.style.zIndex=a-Math.abs(i-l),this._onUpdateLevel(l)):(ne(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var f=this._levels[i],v=this._map;return f||(f=this._levels[i]={},f.el=Nt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=a,f.origin=v.project(v.unproject(v.getPixelOrigin()),i).round(),f.zoom=i,this._setZoomTransform(f,v.getCenter(),v.getZoom()),d(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var i,a,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)a=this._tiles[i],a.retain=a.current;for(i in this._tiles)if(a=this._tiles[i],a.current&&!a.active){var f=a.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var a in this._tiles)this._tiles[a].coords.z===i&&this._removeTile(a)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)ne(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,a,l,f){var v=Math.floor(i/2),A=Math.floor(a/2),q=l-1,Q=new N(+v,+A);Q.z=+q;var ot=this._tileCoordsToKey(Q),gt=this._tiles[ot];return gt&&gt.active?(gt.retain=!0,!0):(gt&&gt.loaded&&(gt.retain=!0),q>f?this._retainParent(v,A,q,f):!1)},_retainChildren:function(i,a,l,f){for(var v=2*i;v<2*i+2;v++)for(var A=2*a;A<2*a+2;A++){var q=new N(v,A);q.z=l+1;var Q=this._tileCoordsToKey(q),ot=this._tiles[Q];if(ot&&ot.active){ot.retain=!0;continue}else ot&&ot.loaded&&(ot.retain=!0);l+1<f&&this._retainChildren(v,A,l+1,f)}},_resetView:function(i){var a=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),a,a)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var a=this.options;return a.minNativeZoom!==void 0&&i<a.minNativeZoom?a.minNativeZoom:a.maxNativeZoom!==void 0&&a.maxNativeZoom<i?a.maxNativeZoom:i},_setView:function(i,a,l,f){var v=Math.round(a);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var A=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||A)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(i),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(i,a)},_setZoomTransforms:function(i,a){for(var l in this._levels)this._setZoomTransform(this._levels[l],i,a)},_setZoomTransform:function(i,a,l){var f=this._map.getZoomScale(l,i.zoom),v=i.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(a,l)).round();Yt.any3d?Ke(i.el,v,f):Me(i.el,v)},_resetGrid:function(){var i=this._map,a=i.options.crs,l=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=a.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,a.wrapLng[0]],f).x/l.x),Math.ceil(i.project([0,a.wrapLng[1]],f).x/l.y)],this._wrapY=a.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([a.wrapLat[0],0],f).y/l.x),Math.ceil(i.project([a.wrapLat[1],0],f).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var a=this._map,l=a._animatingZoom?Math.max(a._animateToZoom,a.getZoom()):a.getZoom(),f=a.getZoomScale(l,this._tileZoom),v=a.project(i,this._tileZoom).floor(),A=a.getSize().divideBy(f*2);return new tt(v.subtract(A),v.add(A))},_update:function(i){var a=this._map;if(a){var l=this._clampZoom(a.getZoom());if(i===void 0&&(i=a.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(i),v=this._pxBoundsToTileRange(f),A=v.getCenter(),q=[],Q=this.options.keepBuffer,ot=new tt(v.getBottomLeft().subtract([Q,-Q]),v.getTopRight().add([Q,-Q]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var gt in this._tiles){var Ut=this._tiles[gt].coords;(Ut.z!==this._tileZoom||!ot.contains(new N(Ut.x,Ut.y)))&&(this._tiles[gt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(i,l);return}for(var ae=v.min.y;ae<=v.max.y;ae++)for(var xe=v.min.x;xe<=v.max.x;xe++){var _i=new N(xe,ae);if(_i.z=this._tileZoom,!!this._isValidTile(_i)){var oi=this._tiles[this._tileCoordsToKey(_i)];oi?oi.current=!0:q.push(_i)}}if(q.sort(function(wi,ta){return wi.distanceTo(A)-ta.distanceTo(A)}),q.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Oi=document.createDocumentFragment();for(xe=0;xe<q.length;xe++)this._addTile(q[xe],Oi);this._level.el.appendChild(Oi)}}}},_isValidTile:function(i){var a=this._map.options.crs;if(!a.infinite){var l=this._globalTileRange;if(!a.wrapLng&&(i.x<l.min.x||i.x>l.max.x)||!a.wrapLat&&(i.y<l.min.y||i.y>l.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(i);return Pt(this.options.bounds).overlaps(f)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var a=this._map,l=this.getTileSize(),f=i.scaleBy(l),v=f.add(l),A=a.unproject(f,i.z),q=a.unproject(v,i.z);return[A,q]},_tileCoordsToBounds:function(i){var a=this._tileCoordsToNwSe(i),l=new wt(a[0],a[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var a=i.split(":"),l=new N(+a[0],+a[1]);return l.z=+a[2],l},_removeTile:function(i){var a=this._tiles[i];a&&(ne(a.el),delete this._tiles[i],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){qt(i,"leaflet-tile");var a=this.getTileSize();i.style.width=a.x+"px",i.style.height=a.y+"px",i.onselectstart=d,i.onmousemove=d,Yt.ielt9&&this.options.opacity<1&&De(i,this.options.opacity)},_addTile:function(i,a){var l=this._getTilePos(i),f=this._tileCoordsToKey(i),v=this.createTile(this._wrapCoords(i),o(this._tileReady,this,i));this._initTile(v),this.createTile.length<2&&S(o(this._tileReady,this,i,null,v)),Me(v,l),this._tiles[f]={el:v,coords:i,current:!0},a.appendChild(v),this.fire("tileloadstart",{tile:v,coords:i})},_tileReady:function(i,a,l){a&&this.fire("tileerror",{error:a,tile:l,coords:i});var f=this._tileCoordsToKey(i);l=this._tiles[f],l&&(l.loaded=+new Date,this._map._fadeAnimated?(De(l.el,0),M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),a||(qt(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Yt.ielt9||!this._map._fadeAnimated?S(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var a=new N(this._wrapX?u(i.x,this._wrapX):i.x,this._wrapY?u(i.y,this._wrapY):i.y);return a.z=i.z,a},_pxBoundsToTileRange:function(i){var a=this.getTileSize();return new tt(i.min.unscaleBy(a).floor(),i.max.unscaleBy(a).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function rx(i){return new Ya(i)}var Qr=Ya.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,a){this._url=i,a=_(this,a),a.detectRetina&&Yt.retina&&a.maxZoom>0?(a.tileSize=Math.floor(a.tileSize/2),a.zoomReverse?(a.zoomOffset--,a.minZoom=Math.min(a.maxZoom,a.minZoom+1)):(a.zoomOffset++,a.maxZoom=Math.max(a.minZoom,a.maxZoom-1)),a.minZoom=Math.max(0,a.minZoom)):a.zoomReverse?a.minZoom=Math.min(a.maxZoom,a.minZoom):a.maxZoom=Math.max(a.minZoom,a.maxZoom),typeof a.subdomains=="string"&&(a.subdomains=a.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,a){return this._url===i&&a===void 0&&(a=!0),this._url=i,a||this.redraw(),this},createTile:function(i,a){var l=document.createElement("img");return ue(l,"load",o(this._tileOnLoad,this,a,l)),ue(l,"error",o(this._tileOnError,this,a,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(i),l},getTileUrl:function(i){var a={r:Yt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-i.y;this.options.tms&&(a.y=l),a["-y"]=l}return y(this._url,e(a,this.options))},_tileOnLoad:function(i,a){Yt.ielt9?setTimeout(o(i,this,null,a),0):i(null,a)},_tileOnError:function(i,a,l){var f=this.options.errorTileUrl;f&&a.getAttribute("src")!==f&&(a.src=f),i(l,a)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,a=this.options.maxZoom,l=this.options.zoomReverse,f=this.options.zoomOffset;return l&&(i=a-i),i+f},_getSubdomain:function(i){var a=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[a]},_abortLoading:function(){var i,a;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(a=this._tiles[i].el,a.onload=d,a.onerror=d,!a.complete)){a.src=P;var l=this._tiles[i].coords;ne(a),delete this._tiles[i],this.fire("tileabort",{tile:a,coords:l})}},_removeTile:function(i){var a=this._tiles[i];if(a)return a.el.setAttribute("src",P),Ya.prototype._removeTile.call(this,i)},_tileReady:function(i,a,l){if(!(!this._map||l&&l.getAttribute("src")===P))return Ya.prototype._tileReady.call(this,i,a,l)}});function Mf(i,a){return new Qr(i,a)}var Sf=Qr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,a){this._url=i;var l=e({},this.defaultWmsParams);for(var f in a)f in this.options||(l[f]=a[f]);a=_(this,a);var v=a.detectRetina&&Yt.retina?2:1,A=this.getTileSize();l.width=A.x*v,l.height=A.y*v,this.wmsParams=l},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var a=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[a]=this._crs.code,Qr.prototype.onAdd.call(this,i)},getTileUrl:function(i){var a=this._tileCoordsToNwSe(i),l=this._crs,f=mt(l.project(a[0]),l.project(a[1])),v=f.min,A=f.max,q=(this._wmsVersion>=1.3&&this._crs===gf?[v.y,v.x,A.y,A.x]:[v.x,v.y,A.x,A.y]).join(","),Q=Qr.prototype.getTileUrl.call(this,i);return Q+b(this.wmsParams,Q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+q},setParams:function(i,a){return e(this.wmsParams,i),a||this.redraw(),this}});function ax(i,a){return new Sf(i,a)}Qr.WMS=Sf,Mf.wms=ax;var Cn=Ji.extend({options:{padding:.1},initialize:function(i){_(this,i),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),qt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,a){var l=this._map.getZoomScale(a,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,a),A=f.multiplyBy(-l).add(v).subtract(this._map._getNewPixelOrigin(i,a));Yt.any3d?Ke(this._container,A,l):Me(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,a=this._map.getSize(),l=this._map.containerPointToLayerPoint(a.multiplyBy(-i)).round();this._bounds=new tt(l,l.add(a.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Tf=Cn.extend({options:{tolerance:0},getEvents:function(){var i=Cn.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Cn.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");ue(i,"mousemove",this._onMouseMove,this),ue(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ue(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){M(this._redrawRequest),delete this._ctx,ne(this._container),ke(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var a in this._layers)i=this._layers[a],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Cn.prototype._update.call(this);var i=this._bounds,a=this._container,l=i.getSize(),f=Yt.retina?2:1;Me(a,i.min),a.width=f*l.x,a.height=f*l.y,a.style.width=l.x+"px",a.style.height=l.y+"px",Yt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){Cn.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[c(i)]=i;var a=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=a),this._drawLast=a,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var a=i._order,l=a.next,f=a.prev;l?l.prev=f:this._drawLast=f,f?f.next=l:this._drawFirst=l,delete i._order,delete this._layers[c(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var a=i.options.dashArray.split(/[, ]+/),l=[],f,v;for(v=0;v<a.length;v++){if(f=Number(a[v]),isNaN(f))return;l.push(f)}i.options._dashArray=l}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||S(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var a=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new tt,this._redrawBounds.extend(i._pxBounds.min.subtract([a,a])),this._redrawBounds.extend(i._pxBounds.max.add([a,a]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var a=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,a.x,a.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,a=this._redrawBounds;if(this._ctx.save(),a){var l=a.getSize();this._ctx.beginPath(),this._ctx.rect(a.min.x,a.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)i=f.layer,(!a||i._pxBounds&&i._pxBounds.intersects(a))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,a){if(this._drawing){var l,f,v,A,q=i._parts,Q=q.length,ot=this._ctx;if(Q){for(ot.beginPath(),l=0;l<Q;l++){for(f=0,v=q[l].length;f<v;f++)A=q[l][f],ot[f?"lineTo":"moveTo"](A.x,A.y);a&&ot.closePath()}this._fillStroke(ot,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var a=i._point,l=this._ctx,f=Math.max(Math.round(i._radius),1),v=(Math.max(Math.round(i._radiusY),1)||f)/f;v!==1&&(l.save(),l.scale(1,v)),l.beginPath(),l.arc(a.x,a.y/v,f,0,Math.PI*2,!1),v!==1&&l.restore(),this._fillStroke(l,i)}},_fillStroke:function(i,a){var l=a.options;l.fill&&(i.globalAlpha=l.fillOpacity,i.fillStyle=l.fillColor||l.color,i.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(i.setLineDash&&i.setLineDash(a.options&&a.options._dashArray||[]),i.globalAlpha=l.opacity,i.lineWidth=l.weight,i.strokeStyle=l.color,i.lineCap=l.lineCap,i.lineJoin=l.lineJoin,i.stroke())},_onClick:function(i){for(var a=this._map.mouseEventToLayerPoint(i),l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(a)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(l))&&(f=l);this._fireEvent(f?[f]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var a=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,a)}},_handleMouseOut:function(i){var a=this._hoveredLayer;a&&(ee(this._container,"leaflet-interactive"),this._fireEvent([a],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,a){if(!this._mouseHoverThrottled){for(var l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(a)&&(f=l);f!==this._hoveredLayer&&(this._handleMouseOut(i),f&&(qt(this._container,"leaflet-interactive"),this._fireEvent([f],i,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,a,l){this._map._fireDOMEvent(a,l||a.type,i)},_bringToFront:function(i){var a=i._order;if(a){var l=a.next,f=a.prev;if(l)l.prev=f;else return;f?f.next=l:l&&(this._drawFirst=l),a.prev=this._drawLast,this._drawLast.next=a,a.next=null,this._drawLast=a,this._requestRedraw(i)}},_bringToBack:function(i){var a=i._order;if(a){var l=a.next,f=a.prev;if(f)f.next=l;else return;l?l.prev=f:f&&(this._drawLast=f),a.prev=null,a.next=this._drawFirst,this._drawFirst.prev=a,this._drawFirst=a,this._requestRedraw(i)}}});function Af(i){return Yt.canvas?new Tf(i):null}var Ja=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),ox={_initContainer:function(){this._container=Nt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Cn.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var a=i._container=Ja("shape");qt(a,"leaflet-vml-shape "+(this.options.className||"")),a.coordsize="1 1",i._path=Ja("path"),a.appendChild(i._path),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){var a=i._container;this._container.appendChild(a),i.options.interactive&&i.addInteractiveTarget(a)},_removePath:function(i){var a=i._container;ne(a),i.removeInteractiveTarget(a),delete this._layers[c(i)]},_updateStyle:function(i){var a=i._stroke,l=i._fill,f=i.options,v=i._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(a||(a=i._stroke=Ja("stroke")),v.appendChild(a),a.weight=f.weight+"px",a.color=f.color,a.opacity=f.opacity,f.dashArray?a.dashStyle=g(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):a.dashStyle="",a.endcap=f.lineCap.replace("butt","flat"),a.joinstyle=f.lineJoin):a&&(v.removeChild(a),i._stroke=null),f.fill?(l||(l=i._fill=Ja("fill")),v.appendChild(l),l.color=f.fillColor||f.color,l.opacity=f.fillOpacity):l&&(v.removeChild(l),i._fill=null)},_updateCircle:function(i){var a=i._point.round(),l=Math.round(i._radius),f=Math.round(i._radiusY||l);this._setPath(i,i._empty()?"M0 0":"AL "+a.x+","+a.y+" "+l+","+f+" 0,"+65535*360)},_setPath:function(i,a){i._path.v=a},_bringToFront:function(i){Te(i._container)},_bringToBack:function(i){ye(i._container)}},ms=Yt.vml?Ja:H,Ka=Cn.extend({_initContainer:function(){this._container=ms("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ms("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){ne(this._container),ke(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Cn.prototype._update.call(this);var i=this._bounds,a=i.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(a))&&(this._svgSize=a,l.setAttribute("width",a.x),l.setAttribute("height",a.y)),Me(l,i.min),l.setAttribute("viewBox",[i.min.x,i.min.y,a.x,a.y].join(" ")),this.fire("update")}},_initPath:function(i){var a=i._path=ms("path");i.options.className&&qt(a,i.options.className),i.options.interactive&&qt(a,"leaflet-interactive"),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){ne(i._path),i.removeInteractiveTarget(i._path),delete this._layers[c(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var a=i._path,l=i.options;a&&(l.stroke?(a.setAttribute("stroke",l.color),a.setAttribute("stroke-opacity",l.opacity),a.setAttribute("stroke-width",l.weight),a.setAttribute("stroke-linecap",l.lineCap),a.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?a.setAttribute("stroke-dasharray",l.dashArray):a.removeAttribute("stroke-dasharray"),l.dashOffset?a.setAttribute("stroke-dashoffset",l.dashOffset):a.removeAttribute("stroke-dashoffset")):a.setAttribute("stroke","none"),l.fill?(a.setAttribute("fill",l.fillColor||l.color),a.setAttribute("fill-opacity",l.fillOpacity),a.setAttribute("fill-rule",l.fillRule||"evenodd")):a.setAttribute("fill","none"))},_updatePoly:function(i,a){this._setPath(i,oe(i._parts,a))},_updateCircle:function(i){var a=i._point,l=Math.max(Math.round(i._radius),1),f=Math.max(Math.round(i._radiusY),1)||l,v="a"+l+","+f+" 0 1,0 ",A=i._empty()?"M0 0":"M"+(a.x-l)+","+a.y+v+l*2+",0 "+v+-l*2+",0 ";this._setPath(i,A)},_setPath:function(i,a){i._path.setAttribute("d",a)},_bringToFront:function(i){Te(i._path)},_bringToBack:function(i){ye(i._path)}});Yt.vml&&Ka.include(ox);function Ef(i){return Yt.svg||Yt.vml?new Ka(i):null}be.include({getRenderer:function(i){var a=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return a||(a=this._renderer=this._createRenderer()),this.hasLayer(a)||this.addLayer(a),a},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var a=this._paneRenderers[i];return a===void 0&&(a=this._createRenderer({pane:i}),this._paneRenderers[i]=a),a},_createRenderer:function(i){return this.options.preferCanvas&&Af(i)||Ef(i)}});var Cf=jr.extend({initialize:function(i,a){jr.prototype.initialize.call(this,this._boundsToLatLngs(i),a)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=Pt(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function sx(i,a){return new Cf(i,a)}Ka.create=ms,Ka.pointsToPath=oe,En.geometryToLayer=ls,En.coordsToLatLng=Jc,En.coordsToLatLngs=cs,En.latLngToCoords=Kc,En.latLngsToCoords=hs,En.getFeature=$r,En.asFeature=us,be.mergeOptions({boxZoom:!0});var Pf=un.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){ue(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){ke(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){ne(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),je(),Ic(),this._startPoint=this._map.mouseEventToContainerPoint(i),ue(document,{contextmenu:vr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=Nt("div","leaflet-zoom-box",this._container),qt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var a=new tt(this._point,this._startPoint),l=a.getSize();Me(this._box,a.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(ne(this._box),ee(this._container,"leaflet-crosshair")),Sn(),Dc(),ke(document,{contextmenu:vr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var a=new wt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(a).fire("boxzoomend",{boxZoomBounds:a})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});be.addInitHook("addHandler","boxZoom",Pf),be.mergeOptions({doubleClickZoom:!0});var Rf=un.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var a=this._map,l=a.getZoom(),f=a.options.zoomDelta,v=i.originalEvent.shiftKey?l-f:l+f;a.options.doubleClickZoom==="center"?a.setZoom(v):a.setZoomAround(i.containerPoint,v)}});be.addInitHook("addHandler","doubleClickZoom",Rf),be.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Lf=un.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new Zn(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}qt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ee(this._map._container,"leaflet-grab"),ee(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var a=Pt(this._map.options.maxBounds);this._offsetLimit=mt(this._map.latLngToContainerPoint(a.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(a.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var a=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(a),this._prunePositions(a)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),a=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=a.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,a){return i-(i-a)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),a=this._offsetLimit;i.x<a.min.x&&(i.x=this._viscousLimit(i.x,a.min.x)),i.y<a.min.y&&(i.y=this._viscousLimit(i.y,a.min.y)),i.x>a.max.x&&(i.x=this._viscousLimit(i.x,a.max.x)),i.y>a.max.y&&(i.y=this._viscousLimit(i.y,a.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,a=Math.round(i/2),l=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-a+l)%i+a-l,A=(f+a+l)%i-a-l,q=Math.abs(v+l)<Math.abs(A+l)?v:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=q},_onDragEnd:function(i){var a=this._map,l=a.options,f=!l.inertia||i.noInertia||this._times.length<2;if(a.fire("dragend",i),f)a.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,q=l.easeLinearity,Q=v.multiplyBy(q/A),ot=Q.distanceTo([0,0]),gt=Math.min(l.inertiaMaxSpeed,ot),Ut=Q.multiplyBy(gt/ot),ae=gt/(l.inertiaDeceleration*q),xe=Ut.multiplyBy(-ae/2).round();!xe.x&&!xe.y?a.fire("moveend"):(xe=a._limitOffset(xe,a.options.maxBounds),S(function(){a.panBy(xe,{duration:ae,easeLinearity:q,noMoveStart:!0,animate:!0})}))}}});be.addInitHook("addHandler","dragging",Lf),be.mergeOptions({keyboard:!0,keyboardPanDelta:80});var If=un.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),ue(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),ke(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,a=document.documentElement,l=i.scrollTop||a.scrollTop,f=i.scrollLeft||a.scrollLeft;this._map._container.focus(),window.scrollTo(f,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var a=this._panKeys={},l=this.keyCodes,f,v;for(f=0,v=l.left.length;f<v;f++)a[l.left[f]]=[-1*i,0];for(f=0,v=l.right.length;f<v;f++)a[l.right[f]]=[i,0];for(f=0,v=l.down.length;f<v;f++)a[l.down[f]]=[0,i];for(f=0,v=l.up.length;f<v;f++)a[l.up[f]]=[0,-1*i]},_setZoomDelta:function(i){var a=this._zoomKeys={},l=this.keyCodes,f,v;for(f=0,v=l.zoomIn.length;f<v;f++)a[l.zoomIn[f]]=i;for(f=0,v=l.zoomOut.length;f<v;f++)a[l.zoomOut[f]]=-i},_addHooks:function(){ue(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){ke(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var a=i.keyCode,l=this._map,f;if(a in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(f=this._panKeys[a],i.shiftKey&&(f=G(f).multiplyBy(3)),l.options.maxBounds&&(f=l._limitOffset(G(f),l.options.maxBounds)),l.options.worldCopyJump){var v=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(f)));l.panTo(v)}else l.panBy(f)}else if(a in this._zoomKeys)l.setZoom(l.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[a]);else if(a===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;vr(i)}}});be.addInitHook("addHandler","keyboard",If),be.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Df=un.extend({addHooks:function(){ue(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){ke(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var a=nf(i),l=this._map.options.wheelDebounceTime;this._delta+=a,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var f=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),f),vr(i)},_performZoom:function(){var i=this._map,a=i.getZoom(),l=this._map.options.zoomSnap||0;i._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,A=l?Math.ceil(v/l)*l:v,q=i._limitZoom(a+(this._delta>0?A:-A))-a;this._delta=0,this._startTime=null,q&&(i.options.scrollWheelZoom==="center"?i.setZoom(a+q):i.setZoomAround(this._lastMousePos,a+q))}});be.addInitHook("addHandler","scrollWheelZoom",Df);var lx=600;be.mergeOptions({tapHold:Yt.touchNative&&Yt.safari&&Yt.mobile,tapTolerance:15});var kf=un.extend({addHooks:function(){ue(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){ke(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var a=i.touches[0];this._startPos=this._newPos=new N(a.clientX,a.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(ue(document,"touchend",hi),ue(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",a))},this),lx),ue(document,"touchend touchcancel contextmenu",this._cancel,this),ue(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){ke(document,"touchend",hi),ke(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),ke(document,"touchend touchcancel contextmenu",this._cancel,this),ke(document,"touchmove",this._onMove,this)},_onMove:function(i){var a=i.touches[0];this._newPos=new N(a.clientX,a.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,a){var l=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:a.screenX,screenY:a.screenY,clientX:a.clientX,clientY:a.clientY});l._simulated=!0,a.target.dispatchEvent(l)}});be.addInitHook("addHandler","tapHold",kf),be.mergeOptions({touchZoom:Yt.touch,bounceAtZoomLimits:!0});var Of=un.extend({addHooks:function(){qt(this._map._container,"leaflet-touch-zoom"),ue(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ee(this._map._container,"leaflet-touch-zoom"),ke(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var a=this._map;if(!(!i.touches||i.touches.length!==2||a._animatingZoom||this._zooming)){var l=a.mouseEventToContainerPoint(i.touches[0]),f=a.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=a.getSize()._divideBy(2),this._startLatLng=a.containerPointToLatLng(this._centerPoint),a.options.touchZoom!=="center"&&(this._pinchStartLatLng=a.containerPointToLatLng(l.add(f)._divideBy(2))),this._startDist=l.distanceTo(f),this._startZoom=a.getZoom(),this._moved=!1,this._zooming=!0,a._stop(),ue(document,"touchmove",this._onTouchMove,this),ue(document,"touchend touchcancel",this._onTouchEnd,this),hi(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var a=this._map,l=a.mouseEventToContainerPoint(i.touches[0]),f=a.mouseEventToContainerPoint(i.touches[1]),v=l.distanceTo(f)/this._startDist;if(this._zoom=a.getScaleZoom(v,this._startZoom),!a.options.bounceAtZoomLimits&&(this._zoom<a.getMinZoom()&&v<1||this._zoom>a.getMaxZoom()&&v>1)&&(this._zoom=a._limitZoom(this._zoom)),a.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var A=l._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&A.x===0&&A.y===0)return;this._center=a.unproject(a.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(a._moveStart(!0,!1),this._moved=!0),M(this._animRequest);var q=o(a._move,a,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=S(q,this,!0),hi(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,M(this._animRequest),ke(document,"touchmove",this._onTouchMove,this),ke(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});be.addInitHook("addHandler","touchZoom",Of),be.BoxZoom=Pf,be.DoubleClickZoom=Rf,be.Drag=Lf,be.Keyboard=If,be.ScrollWheelZoom=Df,be.TapHold=kf,be.TouchZoom=Of,n.Bounds=tt,n.Browser=Yt,n.CRS=Xt,n.Canvas=Tf,n.Circle=Yc,n.CircleMarker=ss,n.Class=z,n.Control=Yi,n.DivIcon=wf,n.DivOverlay=dn,n.DomEvent=Ag,n.DomUtil=Sg,n.Draggable=Zn,n.Evented=W,n.FeatureGroup=Tn,n.GeoJSON=En,n.GridLayer=Ya,n.Handler=un,n.Icon=Kr,n.ImageOverlay=ds,n.LatLng=Dt,n.LatLngBounds=wt,n.Layer=Ji,n.LayerGroup=Jr,n.LineUtil=Bg,n.Map=be,n.Marker=os,n.Mixin=Dg,n.Path=Yn,n.Point=N,n.PolyUtil=kg,n.Polygon=jr,n.Polyline=An,n.Popup=fs,n.PosAnimation=rf,n.Projection=zg,n.Rectangle=Cf,n.Renderer=Cn,n.SVG=Ka,n.SVGOverlay=bf,n.TileLayer=Qr,n.Tooltip=ps,n.Transformation=Mt,n.Util=C,n.VideoOverlay=yf,n.bind=o,n.bounds=mt,n.canvas=Af,n.circle=Yg,n.circleMarker=Zg,n.control=qa,n.divIcon=nx,n.extend=e,n.featureGroup=Wg,n.geoJSON=vf,n.geoJson=jg,n.gridLayer=rx,n.icon=qg,n.imageOverlay=$g,n.latLng=St,n.latLngBounds=Pt,n.layerGroup=Gg,n.map=Eg,n.marker=Xg,n.point=G,n.polygon=Kg,n.polyline=Jg,n.popup=ex,n.rectangle=sx,n.setOptions=_,n.stamp=c,n.svg=Ef,n.svgOverlay=tx,n.tileLayer=Mf,n.tooltip=ix,n.transformation=Et,n.version=t,n.videoOverlay=Qg;var cx=window.L;n.noConflict=function(){return window.L=cx,this},window.L=n}))});var Ui={stage:{name:"Pavilion",w:30,h:22,color:"#fa9354"},tent:{name:"Tent",w:10,h:9,color:"#fff0bd"},water:{name:"Refill",w:6,h:6,color:"#22ded4"},park:{name:"Parking",w:14,h:12,color:"#b6c1d4"}},Tx=(n,t)=>({x:n,y:t});async function Hf(n,t,e){let r=n.width,o=n.sites[t].points,s=o.map(w=>w[0]*r),c=o.map(w=>w[1]*r),h=Math.floor(Math.min(...s))-2,u=Math.floor(Math.min(...c))-2,d=Math.ceil(Math.max(...s))-h+3,p=Math.ceil(Math.max(...c))-u+3;if(Math.max(d,p)>2006||r>12800||n.cropped)throw Error(n.cropped?"This dense scene omits some buildings. Try a less developed area.":"Choose a site up to 2 km across with a nearby alternative or remove site B.");let m=new Image;m.src="data:image/png;base64,"+n.cover,await m.decode();let x=document.createElement("canvas");x.width=d,x.height=p;let _=x.getContext("2d",{willReadFrequently:!0});function b(w){_.beginPath(),w.forEach(([O,k],U)=>U?_.lineTo(O*r-h,k*r-u):_.moveTo(O*r-h,k*r-u)),_.closePath()}b(o),_.save(),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(m,-h,-u,r,r),_.restore(),_.fillStyle="#000",_.strokeStyle="#000",_.lineWidth=2,_.lineJoin="round",_.stroke();for(let w of[...n.buildings,...n.exclude])b(w),_.fill(),_.stroke();let T=_.getImageData(0,0,d,p).data,y=new Uint32Array((d+1)*(p+1)),g=d+1;for(let w=0;w<p;w++){let O=0;for(let k=0;k<d;k++){let U=(k+w*d)*4;(T[U]!==239||T[U+1]!==206||T[U+2]!==151||T[U+3]!==255)&&O++,y[(w+1)*g+k+1]=y[w*g+k+1]+O}}function I(w,O,k,U){let V=Math.floor(w-h-k/2),S=Math.floor(O-u-U/2),M=Math.ceil(w-h+k/2),C=Math.ceil(O-u+U/2);return V<0||S<0||M>d||C>p?!1:y[C*g+M]-y[S*g+M]-y[C*g+V]+y[S*g+V]===0}function P(w,O,k=[]){let U=Ui[w.kind],{x:V,y:S}=w;if(!U||!Number.isFinite(V+S)||!I(V,S,U.w+3,U.h+3))return!1;for(let M of[-.5,0,.5])for(let C of[-.5,0,.5])if(e((V+U.w*M)/r,(S+U.h*C)/r)>O)return!1;return!k.some(M=>Math.abs(M.x-V)<(U.w+Ui[M.kind].w)/2+3&&Math.abs(M.y-S)<(U.h+Ui[M.kind].h)/2+3)}return{left:h,top:u,nx:d,ny:p,clear:I,eligible:P,grade:e,w:r}}function Qc(n,t,e=0){let{nx:r,ny:o,left:s,top:c,w:h,eligible:u,grade:d}=n,{tents:p,parking:m,water:x,cut:_}=t,b=e%4,T=s+r*.5,y=c+o*.5,g=[],I=17,P=Math.floor(r/I),w=Math.floor(o/I);for(let z=0;z<w;z++)for(let Z=0;Z<P;Z++){let F=T+(Z-(P-1)/2)*I+[0,4,-4,2][b],W=y+(z-(w-1)/2)*I+[0,-3,4,2][b],N=d(F/h,W/h);N>_||!n.clear(F,W,9,9)||g.push({x:F,y:W,s:N,dist:Math.hypot(F-T,W-y)})}let O=[],k=(z,Z,F)=>{if(!Z)return;let W=g.map(N=>({...N,order:F(N)})).sort((N,j)=>N.order-j.order);for(let N of W){let j={kind:z,x:N.x,y:N.y};if(u(j,_,O)&&(z==="park"&&(j.spaces=Math.min(5,m-O.filter(G=>G.kind==="park").length*5)),O.push(j),--Z===0))break}};k("stage",1,z=>z.dist+z.s*5);let U=O[0]||Tx(T,y),V=[Math.PI/2,0,-Math.PI/2,Math.PI][b],S=z=>(z.x-T)*Math.cos(V)+(z.y-y)*Math.sin(V),M=z=>Math.hypot(z.x-U.x,z.y-U.y),C=Math.min(x,g.length);for(let z=0;z<C;z++){let Z=z*2*Math.PI/C+V,F=Math.min(r,o)*.28,W=O.length;if(k("water",1,N=>Math.hypot(N.x-T-F*Math.cos(Z),N.y-y-F*Math.sin(Z))+N.s),W===O.length)break}return k("tent",p,z=>M(z)+S(z)*.37+z.s*1.35),k("park",Math.ceil(m/5),z=>-S(z)+z.dist*.36+z.s*1.4),O}function Vf(n,t){let e=[];for(let r of t)for(let o of[0,17]){let s=17-o;if(!t.some(u=>u.x===r.x+o&&u.y===r.y+s))continue;let c=r.x+o/2,h=r.y+s/2;n.clear(c,h,o+2,s+2)&&e.push([r.x,r.y,r.x+o,r.y+s])}return e}function Gf(n){let{merc:[t,e,r],width:o,items:s,settings:c,paths:h}=n,u=(p,m)=>[(t+p/o*r)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(e+m/o*r))))*180/Math.PI],d=s.map(({kind:p,x:m,y:x,spaces:_},b)=>{let{w:T,h:y}=Ui[p];return{type:"Feature",properties:{kind:p,spaces:_,unit:b+1,concept:!0},geometry:{type:"Polygon",coordinates:[[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([g,I])=>u(m+g*T/2,x+I*y/2))]}}});return h.forEach(([p,m,x,_])=>d.push({type:"Feature",properties:{kind:"guide_link"},geometry:{type:"LineString",coordinates:[u(p,m),u(x,_)]}})),{type:"FeatureCollection",settings:c,notice:"Illustrative placement study. No access or habitat approval. Links indicate adjacency only.",features:d}}var xs=[{label:"Oasis camp",guests:240,days:2,tents:32,water:4,parking:50,cut:8},{label:"Festival",guests:1200,days:3,tents:100,water:10,parking:250,cut:8},{label:"Market",guests:550,days:1,tents:48,water:6,parking:120,cut:6}],br={guests:[1,1e5,"Daily visitors"],days:[1,30,"Event days"],tents:[0,400,"Tents"],water:[0,40,"Refill points"],parking:[0,1500,"Parking spaces"],cut:[1,20,"Slope limit (\xB0)"]},Ae=n=>document.getElementById(n),wr=n=>'<i data-lucide="'+n+'"></i>',Pn=(n,t,e)=>'<button type="button" data-studio="'+n+'">'+wr(e)+t+"</button>",Ax={tent:"Tents",park:"Spaces",water:"Refills",stage:"Pavilion"};function Wf(n,t,e,r,o,s,c){let h=r[o?"B":"A"],u=!1,d,p,m=-1,x=!0,_=0,b=[],T=!1,y=Ae("eventPanel"),g=Ae("eventWidget"),I=h.layout,P=I&&I.width===t.width&&I.merc.every((F,W)=>Math.abs(t.merc[W]-F)<1e-10),w=I?.settings||xs[r.origin==="C"?1:0];y.innerHTML='<div class="sceneLoading" role="status">Checking ground cover and slope\u2026</div>',g.hidden=!0,e.showPlan(null),Ae("eventGenerate").disabled=!0;function O(){y.innerHTML=`<div id="studioTotals"></div>
 <div class="studioHead row"><h2>Event brief</h2><button type="button" data-studio="prompt" class="text">${wr("pencil")} Write brief</button></div>
 <form id="eventForm">
 <div id="briefBox" hidden><label for="brief">Describe your event</label>
 <textarea id="brief" rows="3" maxlength="280" placeholder="3 days, 1,200 visitors, 100 tents, 250 parking spaces and 10 refill points"></textarea>
 <small>Use numbers and the labels above. Recognized fields update below.</small>
 ${Pn("parse","Apply numbers","check")}<div id="briefResult" role="status"></div></div>
 <div id="templates">${xs.map((N,j)=>'<button type="button" data-studio="type'+j+'">'+N.label+"</button>").join("")}</div>
 <div id="eventFields">${Object.entries(br).map(([N,[j,G,tt]])=>"<label>"+tt+'<input name="'+N+'" type="number" step="1" required min="'+j+'" max="'+G+'" value="'+w[N]+'"></label>').join("")}</div>
 </form><div id="fitNotice"></div>
 <details class="eventAssumptions"><summary>How placements work</summary><p>Only bare or sparse cells in the displayed cover grid can host units. Placement avoids drawn exclusions and displayed building detections. Each rectangle gets a 1.5 m margin and nine terrain slope samples. Units have at least 3 m separation. A pavilion is 30 \xD7 22 m, tents 10 \xD7 9 m, refill points 6 \xD7 6 m and parking blocks 14 \xD7 12 m for up to five spaces.</p><p>Light lines show adjacent units, not approved routes. Grade, heights and ground classifications are approximate. The generator does not check legal access, capacity or sensitive habitat boundaries. Review Habitats and visit the site before selecting a location.</p></details>
 <div class="eventLinks">${Pn("export","Export layout","download")}${Pn("remove","Clear","trash-2")}</div>`;let F=Ae("eventForm");F.onsubmit=N=>{N.preventDefault(),V()},F.oninput=N=>{N.target.name&&W()};function W(){T=!0,Ae("eventGenerate").innerHTML=wr("sparkles")+" Generate layout",Ae("fitNotice").textContent="Settings changed. Generate to update the scene.";for(let[N,j]of[...Ae("templates").children].entries())j.classList.toggle("chosen",Object.keys(br).every(G=>+F.elements[G].value===xs[N][G]));s()}W()}function k(){if(u)return;let F={stage:0,tent:0,water:0,park:0};for(let tt of p.items)F[tt.kind]+=tt.spaces||1;let W=p.settings,N={tent:W.tents,water:W.water,park:W.parking,stage:1},j=Object.keys(F).filter(tt=>F[tt]<N[tt]);Ae("studioTotals").innerHTML='<div class="row"><div class="eyebrow">Placed / requested</div><span class="ready '+(j.length?"partial":"")+'">'+(j.length?"Partial layout":"All placed")+'</span></div><div class="unitGrid">'+Object.keys(N).map(tt=>'<div><i style="background:'+Ui[tt].color+'"></i>'+Ax[tt]+"<strong>"+F[tt]+" <small>/ "+N[tt]+"</small></strong></div>").join("")+'</div><div class="studioHint">'+(j.length?"Some units did not fit. Try fewer units or a different site. ":"")+(W.guests*W.days).toLocaleString("en-US")+" visitor-days \xB7 "+(F.water?Math.ceil(W.guests/F.water).toLocaleString("en-US")+" visitors per refill point per day":"No refill points placed")+".</div>",Ae("fitNotice").innerHTML=T?"Settings changed. Generate to update the scene.":r.checks[o?"B":"A"]?.counts?.some(tt=>tt>0)?"<strong>Habitat match recorded.</strong> Review site before use.":"Concept only \xB7 Verify habitats, capacity and access.",Ae("eventGenerate").disabled=!1,Ae("eventGenerate").innerHTML=T?wr("sparkles")+" Generate layout":wr("shuffle")+" Generate variant",Ae("eventGenerate").title="Replaces the current layout",g.hidden=!1;let G=p.items[m];g.innerHTML=G?"<b>"+Ui[G.kind].name+" \xB7 "+(m+1)+"</b><span>Tap clear ground to move</span>"+Pn("done","Done","check")+Pn("delete","Remove","trash-2"):Pn("detail","Close-up","focus")+Pn("orbit",_?"Pause":"Orbit",_?"pause":"orbit")+Pn("visibility",x?"Hide":"Show",x?"eye-off":"eye")+(b.length?Pn("undo","Undo","undo-2"):""),Ae("eventMessage").textContent=x?G?"Move within a clear area or select Done.":p.items.length?"Select a structure to move or remove it.":"No units fit this footprint.":"Event overlay hidden.",Ae("eventMessage").hidden=!1,y.querySelector("[data-studio=export]").disabled=!p.items.length,e.showPlan(x?p:null,m),s()}function U(F=!0){p.paths=Vf(d,p.items),h.layout=p,F&&c(),k()}function V(){if(!d||!Ae("eventForm").reportValidity())return;let F=Object.fromEntries(Object.keys(br).map(j=>[j,+Ae("eventForm").elements[j].value])),W=(p?.seed??-1)+1,N=Qc(d,F,W);p&&S(),p={settings:F,seed:W,items:N,width:t.width,merc:t.merc,paths:[]},m=-1,x=!0,T=!1,U(),e.preset("focus")}function S(){b.push(structuredClone(p)),b.length>15&&b.shift()}function M(F,W,N){if(!p||!x)return;if(m<0){N<0&&(N=p.items.findIndex(G=>Math.abs(F-G.x)<=Ui[G.kind].w*.5&&Math.abs(W-G.y)<=Ui[G.kind].h*.5)),N>=0&&(m=N,k());return}let j={...p.items[m],x:F,y:W};if(!d.eligible(j,p.settings.cut,p.items.filter((G,tt)=>tt!==m))){Ae("eventMessage").textContent="Blocked by a boundary, object, surface class or slope. Try another spot.";return}S(),p.items[m]=j,m=-1,U()}function C(F){if(!_||F?.target?.closest?.("[data-studio=orbit]"))return;cancelAnimationFrame(_),_=0;let W=g.querySelector("[data-studio=orbit]");W&&(W.innerHTML=wr("orbit")+"Orbit",s())}function z(){if(_)return C();let F=performance.now();function W(j){j-F>=32&&(e.rotate(Math.min(j-F,80)*18e-5),F=j),_=requestAnimationFrame(W)}_=requestAnimationFrame(W);let N=g.querySelector("[data-studio=orbit]");N.innerHTML=wr("pause")+"Pause",s()}n.addEventListener("pointerdown",C,!0),n.addEventListener("wheel",C,!0);function Z(F){let W=F.target.closest("[data-studio]")?.dataset.studio;if(!(!W||u||!d)){if(W.startsWith("type")){let N=xs[Number(W.slice(4))];for(let j of Object.keys(br))Ae("eventForm").elements[j].value=N[j];Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="prompt"){Ae("briefBox").hidden=!Ae("briefBox").hidden,Ae("briefBox").hidden||Ae("brief").focus();return}if(W==="parse"){let N=[];for(let[j,G]of Object.entries(th(Ae("brief").value)))Ae("eventForm").elements[j].value=G,N.push(br[j][2]);Ae("briefResult").textContent=N.length?"Updated "+N.join(", ")+". Review before generating.":"Use digits followed by visitors, days, tents, parking spaces or refill points.",N.length&&Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="generate")return V();if(p){if(W==="orbit")return z();if(C(),W==="detail"){x=!0,k(),e.inspectVenue();return}if(W==="visibility"){x=!x,m=-1,k();return}if(W==="done"){m=-1,k();return}if(W==="delete"&&m>=0){S(),p.items.splice(m,1),m=-1,U();return}if(W==="remove"){S(),p.items=[],m=-1,U();return}if(W==="undo"&&b.length){p=b.pop(),m=-1,x=!0;for(let N of Object.keys(br))Ae("eventForm").elements[N].value=p.settings[N];T=!1,U();return}W==="export"&&n.dispatchEvent(new CustomEvent("exportlayout",{bubbles:!0}))}}}return n.addEventListener("click",Z),Hf(t,o,e.grade).then(F=>{if(!u){if(d=F,O(),T=!1,P)p=I,k();else{let W=Object.fromEntries(Object.keys(br).map(N=>[N,w[N]]));p={settings:W,items:Qc(d,W),width:t.width,merc:t.merc,seed:0},U(!1)}e.preset("focus")}}).catch(F=>{u||(y.textContent=F.message,y.classList.add("sceneLoading"))}),{edit:M,dispose(){u=!0,cancelAnimationFrame(_),n.removeEventListener("pointerdown",C,!0),n.removeEventListener("wheel",C,!0),n.removeEventListener("click",Z),g.hidden=!0,Ae("eventMessage").hidden=!0}}}function th(n){let t=n.toLowerCase().replace(/(\d),(?=\d{3}\b)/g,"$1"),e={guests:/([\d]+)[ -]*(?:daily )?(?:visitors?|people|guests?|attendees?)/,days:/(\d+)[ -]*days?/,tents:/(\d+)[ -]*tents?/,parking:/(\d+)[ -]*(?:parking|cars?|vehicles?)/,water:/(\d+)[ -]*(?:water |drinking )?(?:refill|water stations?)/},r={};for(let[o,s]of Object.entries(e)){let c=t.match(s);c&&(r[o]=Number(c[1]))}return r}var Rn=n=>document.getElementById(n),qf={planner:"Map planner",twin:"Terrain",event:"Event studio",time:"Satellite history",challenge:"Liwa Challenge"},Xf={planner:["What does Darb Earth do?","Explain the selected site","How do I find a lower-impact site?"],time:["What changed between these dates?","How do I read the vegetation layer?","What does Darb Earth do?"],challenge:["What should I look for here?","Why can bare dunes be sensitive?","What does Darb Earth do?"],event:["Does everything fit?","Plan 2 days for 300 visitors, 40 tents and 6 refill points","What does Darb Earth do?"],twin:["Explain this terrain","How do I plan an event here?","What does Darb Earth do?"]},Zf={planner:"Open map",twin:"Inspect terrain",event:"Open event studio",time:"Explore satellite history",challenge:"Take the Liwa Challenge",checks:"Review habitats",water:"Estimate refills",sources:"See sources",find:"Find an alternative",brief:"Review in studio"},Yf={guests:"Daily visitors",tents:"Tents",days:"Days",water:"Refill points",cut:"Slope limit (\xB0)",parking:"Parking spaces"};function Jf({view:n,progress:t,state:e,selected:r,tab:o}){if(n==="challenge")return{view:n,...t};if(n==="time")return{view:n,...JSON.parse(Rn("timeStage")?.dataset.archive||"{}")};let s={view:n,selected:r,radius:e.radius};n==="planner"&&o==="water"&&(s.refills=e.inputs);for(let c of["A","B"]){let h=e[c];if(!h)continue;let[,u,d,p,m]=h.cover,x={area_ha:h.area/1e4,vegetation_ha:u/1e4,water_wetland_ha:d/1e4,built_ha:p/1e4,cropland_ha:m/1e4,slope_deg:h.terrain?.slope,distance_m:h.distance,archived:e.checks[c]?.archived===!0,counts:e.checks[c]?.counts,sources:e.checks[c]?.sources};if(c==="A"&&e.example&&(x.example=e.origin||"A"),h.layout){x.requested=h.layout.settings,x.placed={tent:0,water:0,park:0,stage:0};for(let _ of h.layout.items)x.placed[_.kind]+=_.spaces||1}s[c]=x}return s}function Kf({snapshot:n,navigate:t,ink:e}){let r=document.createElement("dialog");r.id="darbChat",r.setAttribute("aria-labelledby","chatName"),r.innerHTML=`
 <div class="chatHead"><img src="/mark.svg" alt="" width="32"><div><b id="chatName">Ask Darb</b><small id="chatScope"></small></div>
 <button id="resetChat" aria-label="New chat" title="New chat"><i data-lucide="file-plus-2"></i></button><button id="closeChat" aria-label="Close chat"><i data-lucide="x"></i></button></div>
 <div id="thread" role="log" aria-label="Conversation" aria-live="polite"></div>
 <div class="chatFoot"><form id="composer"><textarea rows="1" maxlength="650" id="question" dir="auto" aria-label="Message Darb" placeholder="Ask about Al Dhafra\u2026"></textarea>
 <button id="sendQuestion" class="green" aria-label="Send question" disabled><i data-lucide="arrow-right"></i></button></form>
 <div class="privacy">Gemini AI can make mistakes. Your chat and a summary of this view go to Google. Leave out personal details.</div></div>`,document.body.append(r);let o=Rn("thread"),s=Rn("question"),c=Rn("sendQuestion"),h=[],u,d="",p=(I,P,w,O)=>{let k=document.createElement(P);return k.className=w,k.textContent=O,I.append(k),k};function m(I,P){let w=p(o,"div",I,P);return w.dir="auto",w}function x(){o.replaceChildren();let I=p(o,"div","chatIntro","");I.innerHTML='<div class="orb"><i data-lucide="sparkles"></i></div><h2>Explore Al Dhafra</h2><p>I\u2019m Darb, your AI guide. I can explain this project, compare sites or prepare a brief for your event.</p>';let P=n(),w=P.view==="planner"?{water:["Explain my refill estimate","How can I reduce bottle waste?"],checks:["What do these habitat results mean?","Which habitats does Darb check?"],compare:["Compare these two sites","Which checks are still missing?"]}[P.tab]:null;for(let O of w||Xf[P.view]||Xf.planner){let k=p(I,"button","suggestion",O);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-up-right"></i>'),k.onclick=()=>g(O)}e()}function _(){s.style.height="auto",s.style.height=Math.min(126,s.scrollHeight)+"px",c.disabled=!u&&!s.value.trim()}function b(I){c.disabled=!I&&!s.value.trim(),c.setAttribute("aria-label",I?"Stop answering":"Send question"),c.innerHTML='<i data-lucide="'+(I?"x":"arrow-right")+'"></i>',e()}function T(){u&&(u.controller.abort(),u.dots.remove(),m("chatInfo","Stopped."),u=null,b(!1))}function y({action:I,brief:P},w,O){if(!Object.hasOwn(Zf,I)||I===w.view)return;if(I==="brief"){let U=th(O);P={...P,...U};for(let S of Object.keys(P))(!Object.hasOwn(Yf,S)||P[S]===0&&U[S]!==0&&!/\b(no|zero|0)\b/i.test(O))&&delete P[S];if(!Object.keys(P).length)return;let V=p(o,"div","chatBrief","");for(let[S,M]of Object.entries(P))p(V,"span","",Yf[S]+" \xB7 "+M)}if(I==="find"&&(w.B||!w.A))return;let k=p(o,"button","nextStep",Zf[I]);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-right"></i>'),k.onclick=()=>{if(["brief","find"].includes(I)&&JSON.stringify(w)!==JSON.stringify(Jf(n()))){m("chatInfo","The site or view changed. Ask again to use the current selection."),o.scrollTop=o.scrollHeight;return}r.close(),t(I,P)}}async function g(I){if(u||!I.trim())return;let P=Jf(n());o.querySelector(".chatIntro")?.remove(),d!==P.view&&(d=P.view,m("chatInfo","Al Dhafra \xB7 "+qf[d])),m("mine",I);let w=new AbortController,O=m("reply thinking","Darb is thinking\u2026");u={controller:w,dots:O},s.value="",_(),b(!0),o.scrollTop=o.scrollHeight;try{let k=await fetch("/api/guide",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:P,messages:[...h.slice(-10),I]}),signal:AbortSignal.any([w.signal,AbortSignal.timeout(27e3)])}),U=await k.json();if(w.signal.aborted)return;if(!k.ok||!U.answer)throw new Error(U.error||"");O.remove(),h.push(I,U.answer),m("reply",U.answer),y(U,P,I)}catch(k){if(w.signal.aborted)return;O.remove(),m("chatError",k.message&&k.name==="Error"?k.message:"Connection interrupted. Please retry.");let U=p(o,"button","nextStep","Try again");U.onclick=()=>{u||(U.remove(),g(I))}}finally{w.signal.aborted||(u=null,b(!1),o.scrollTop=o.scrollHeight)}}Rn("ask").onclick=()=>{Rn("chatScope").textContent="Al Dhafra \xB7 "+(qf[n().view]||"Map"),(!o.children.length||o.querySelector(".chatIntro"))&&x(),r.showModal(),o.scrollTop=o.scrollHeight,innerWidth>700&&s.focus(),_()},Rn("closeChat").onclick=()=>r.close(),r.onclick=I=>{I.target===r&&I.clientX<r.getBoundingClientRect().left&&r.close()},Rn("resetChat").onclick=()=>{T(),h=[],d="",s.value="",x(),_(),s.focus()},s.oninput=_,s.onkeydown=I=>{I.key==="Enter"&&!I.shiftKey&&!I.isComposing&&(I.preventDefault(),u||g(s.value.trim()))},Rn("composer").onsubmit=I=>{I.preventDefault(),u?T():g(s.value.trim())},e()}var lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wp=0,Oh=1,Mp=2;var Uh=1,Sp=2,mn=3,Nn=0,bi=1,ui=2,zn=0,Pr=1,Nh=2,Fh=3,Bh=4,Tp=5,nr=100,Ap=101,Ep=102,Cp=103,Pp=104,Rp=200,Lp=201,Ip=202,Dp=203,Bs=204,zs=205,kp=206,Op=207,Up=208,Np=209,Fp=210,Bp=211,zp=212,Hp=213,Vp=214,sl=0,ll=1,cl=2,Rr=3,hl=4,ul=5,dl=6,fl=7,pl=0,Gp=1,Wp=2,Hn=0,qp=1,Xp=2,Zp=3,Yp=4,Jp=5,Kp=6,jp=7;var zh=300,Nr=301,Fr=302,ml=303,gl=304,Po=306,Hs=1e3,ir=1001,Vs=1002,Bi=1003,$p=1004;var Ro=1005;var tn=1006,xl=1007;var hr=1008;var nn=1009,Hh=1010,Vh=1011,Aa=1012,_l=1013,ur=1014,gn=1015,Ea=1016,vl=1017,yl=1018,Ca=1020,Gh=35902,Wh=35899,qh=1021,Xh=1022,Vi=1023,ma=1026,Pa=1027,Zh=1028,bl=1029,Yh=1030,wl=1031;var Ml=1033,Lo=33776,Io=33777,Do=33778,ko=33779,Sl=35840,Tl=35841,Al=35842,El=35843,Cl=36196,Pl=37492,Rl=37496,Ll=37808,Il=37809,Dl=37810,kl=37811,Ol=37812,Ul=37813,Nl=37814,Fl=37815,Bl=37816,zl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,ql=36492,Xl=36494,Zl=36495,Yl=36283,Jl=36284,Kl=36285,jl=36286;var ro=2300,Gs=2301,Fs=2302,Mh=2400,Sh=2401,Th=2402;var Qp=3200,tm=3201;var $l=0,em=1,Vn="",yi="srgb",Lr="srgb-linear",ao="linear",Ee="srgb";var Er=7680;var Ah=519,im=512,nm=513,rm=514,Jh=515,am=516,om=517,sm=518,lm=519,Eh=35044;var Kh="300 es",Qi=2e3,oo=2001;var fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let o=r[t];if(o!==void 0){let s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let o=r.slice(0);for(let s=0,c=o.length;s<c;s++)o[s].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,io=Math.PI/180,ga=180/Math.PI;function Ra(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function jh(n,t){return(n%t+t)%t}function Ex(n,t,e,r,o){return r+(n-t)*(o-r)/(e-t)}function Cx(n,t,e){return n!==t?(e-n)/(t-n):0}function no(n,t,e){return(1-e)*n+e*t}function Px(n,t,e,r){return no(n,t,1-Math.exp(-e*r))}function Rx(n,t=1){return t-Math.abs(jh(n,t*2)-t)}function Lx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ix(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Dx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kx(n,t){return n+Math.random()*(t-n)}function Ox(n){return n*(.5-Math.random())}function Ux(n){n!==void 0&&(jf=n);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nx(n){return n*io}function Fx(n){return n*ga}function Bx(n){return(n&n-1)===0&&n!==0}function zx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vx(n,t,e,r,o){let s=Math.cos,c=Math.sin,h=s(e/2),u=c(e/2),d=s((t+r)/2),p=c((t+r)/2),m=s((t-r)/2),x=c((t-r)/2),_=s((r-t)/2),b=c((r-t)/2);switch(o){case"XYX":n.set(h*p,u*m,u*x,h*d);break;case"YZY":n.set(u*x,h*p,u*m,h*d);break;case"ZXZ":n.set(u*m,u*x,h*p,h*d);break;case"XZX":n.set(h*p,u*b,u*_,h*d);break;case"YXY":n.set(u*_,h*p,u*b,h*d);break;case"ZYZ":n.set(u*b,u*_,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function fa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $h={DEG2RAD:io,RAD2DEG:ga,generateUUID:Ra,clamp:_e,euclideanModulo:jh,mapLinear:Ex,inverseLerp:Cx,lerp:no,damp:Px,pingpong:Rx,smoothstep:Lx,smootherstep:Ix,randInt:Dx,randFloat:kx,randFloatSpread:Ox,seededRandom:Ux,degToRad:Nx,radToDeg:Fx,isPowerOfTwo:Bx,ceilPowerOfTwo:zx,floorPowerOfTwo:Hx,setQuaternionFromProperEuler:Vx,normalize:vi,denormalize:fa},se=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,o=t.elements;return this.x=o[0]*e+o[3]*r+o[6],this.y=o[1]*e+o[4]*r+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),o=Math.sin(e),s=this.x-t.x,c=this.y-t.y;return this.x=s*r-c*o+t.x,this.y=s*o+c*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(t=0,e=0,r=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=o}static slerpFlat(t,e,r,o,s,c,h){let u=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3],x=s[c+0],_=s[c+1],b=s[c+2],T=s[c+3];if(h===0){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h===1){t[e+0]=x,t[e+1]=_,t[e+2]=b,t[e+3]=T;return}if(m!==T||u!==x||d!==_||p!==b){let y=1-h,g=u*x+d*_+p*b+m*T,I=g>=0?1:-1,P=1-g*g;if(P>Number.EPSILON){let O=Math.sqrt(P),k=Math.atan2(O,g*I);y=Math.sin(y*k)/O,h=Math.sin(h*k)/O}let w=h*I;if(u=u*y+x*w,d=d*y+_*w,p=p*y+b*w,m=m*y+T*w,y===1-h){let O=1/Math.sqrt(u*u+d*d+p*p+m*m);u*=O,d*=O,p*=O,m*=O}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,o,s,c){let h=r[o],u=r[o+1],d=r[o+2],p=r[o+3],m=s[c],x=s[c+1],_=s[c+2],b=s[c+3];return t[e]=h*b+p*m+u*_-d*x,t[e+1]=u*b+p*x+d*m-h*_,t[e+2]=d*b+p*_+h*x-u*m,t[e+3]=p*b-h*m-u*x-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,o){return this._x=t,this._y=e,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,o=t._y,s=t._z,c=t._order,h=Math.cos,u=Math.sin,d=h(r/2),p=h(o/2),m=h(s/2),x=u(r/2),_=u(o/2),b=u(s/2);switch(c){case"XYZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"YXZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"ZXY":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"ZYX":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"YZX":this._x=x*p*m+d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m-x*_*b;break;case"XZY":this._x=x*p*m-d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m+x*_*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,o=Math.sin(r);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],o=e[4],s=e[8],c=e[1],h=e[5],u=e[9],d=e[2],p=e[6],m=e[10],x=r+h+m;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(p-u)*_,this._y=(s-d)*_,this._z=(c-o)*_}else if(r>h&&r>m){let _=2*Math.sqrt(1+r-h-m);this._w=(p-u)/_,this._x=.25*_,this._y=(o+c)/_,this._z=(s+d)/_}else if(h>m){let _=2*Math.sqrt(1+h-r-m);this._w=(s-d)/_,this._x=(o+c)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+m-r-h);this._w=(c-o)/_,this._x=(s+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let o=Math.min(1,e/r);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,o=t._y,s=t._z,c=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=r*p+c*h+o*d-s*u,this._y=o*p+c*u+s*h-r*d,this._z=s*p+c*d+r*u-o*h,this._w=c*p-r*h-o*u-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,o=this._y,s=this._z,c=this._w,h=c*t._w+r*t._x+o*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=c,this._x=r,this._y=o,this._z=s,this;let u=1-h*h;if(u<=Number.EPSILON){let _=1-e;return this._w=_*c+e*this._w,this._x=_*r+e*this._x,this._y=_*o+e*this._y,this._z=_*s+e*this._z,this.normalize(),this}let d=Math.sqrt(u),p=Math.atan2(d,h),m=Math.sin((1-e)*p)/d,x=Math.sin(e*p)/d;return this._w=c*m+this._w*x,this._x=r*m+this._x*x,this._y=o*m+this._y*x,this._z=s*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{constructor(t=0,e=0,r=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6]*o,this.y=s[1]*e+s[4]*r+s[7]*o,this.z=s[2]*e+s[5]*r+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,s=t.elements,c=1/(s[3]*e+s[7]*r+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*r+s[8]*o+s[12])*c,this.y=(s[1]*e+s[5]*r+s[9]*o+s[13])*c,this.z=(s[2]*e+s[6]*r+s[10]*o+s[14])*c,this}applyQuaternion(t){let e=this.x,r=this.y,o=this.z,s=t.x,c=t.y,h=t.z,u=t.w,d=2*(c*o-h*r),p=2*(h*e-s*o),m=2*(s*r-c*e);return this.x=e+u*d+c*m-h*p,this.y=r+u*p+h*d-s*m,this.z=o+u*m+s*p-c*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*r+s[8]*o,this.y=s[1]*e+s[5]*r+s[9]*o,this.z=s[2]*e+s[6]*r+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,o=t.y,s=t.z,c=e.x,h=e.y,u=e.z;return this.x=o*u-s*h,this.y=s*c-r*u,this.z=r*h-o*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,o=this.z-t.z;return e*e+r*r+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let o=Math.sin(e)*t;return this.x=o*Math.sin(r),this.y=Math.cos(e)*t,this.z=o*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new nt,$f=new zi,de=class n{constructor(t,e,r,o,s,c,h,u,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,o,s,c,h,u,d)}set(t,e,r,o,s,c,h,u,d){let p=this.elements;return p[0]=t,p[1]=o,p[2]=h,p[3]=e,p[4]=s,p[5]=u,p[6]=r,p[7]=c,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,s=this.elements,c=r[0],h=r[3],u=r[6],d=r[1],p=r[4],m=r[7],x=r[2],_=r[5],b=r[8],T=o[0],y=o[3],g=o[6],I=o[1],P=o[4],w=o[7],O=o[2],k=o[5],U=o[8];return s[0]=c*T+h*I+u*O,s[3]=c*y+h*P+u*k,s[6]=c*g+h*w+u*U,s[1]=d*T+p*I+m*O,s[4]=d*y+p*P+m*k,s[7]=d*g+p*w+m*U,s[2]=x*T+_*I+b*O,s[5]=x*y+_*P+b*k,s[8]=x*g+_*w+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],o=t[2],s=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*c*p-e*h*d-r*s*p+r*h*u+o*s*d-o*c*u}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],s=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=p*c-h*d,x=h*u-p*s,_=d*s-c*u,b=e*m+r*x+o*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=m*T,t[1]=(o*d-p*r)*T,t[2]=(h*r-o*c)*T,t[3]=x*T,t[4]=(p*e-o*u)*T,t[5]=(o*s-h*e)*T,t[6]=_*T,t[7]=(r*u-d*e)*T,t[8]=(c*e-r*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,o,s,c,h){let u=Math.cos(s),d=Math.sin(s);return this.set(r*u,r*d,-r*(u*c+d*h)+c+t,-o*d,o*u,-o*(-d*c+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(ih.makeScale(t,e)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<9;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new de;function Qh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=so("canvas");return n.style.display="block",n}var Qf={};function xa(n){n in Qf||(Qf[n]=!0,console.warn(n))}function hm(n,t,e){return new Promise(function(r,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:r()}}setTimeout(s,e)})}var tp=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(o,s,c){return this.enabled===!1||s===c||!s||!c||(this.spaces[s].transfer===Ee&&(o.r=Un(o.r),o.g=Un(o.g),o.b=Un(o.b)),this.spaces[s].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ee&&(o.r=pa(o.r),o.g=pa(o.g),o.b=pa(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Vn?ao:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,c){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return xa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return xa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:r,transfer:ao,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:r,transfer:Ee,toXYZ:tp,fromXYZ:ep,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),n}var Se=Gx();function Un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ea,Ws=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{ea===void 0&&(ea=so("canvas")),ea.width=t.width,ea.height=t.height;let o=ea.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),r=ea}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let o=r.getImageData(0,0,t.width,t.height),s=o.data;for(let c=0;c<s.length;c++)s[c]=Un(s[c]/255)*255;return r.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(Un(e[r]/255)*255):e[r]=Un(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?s.push(nh(o[c].image)):s.push(nh(o[c]))}else s=nh(o);r.url=s}return e||(t.images[this.uuid]=r),r}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ws.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qx=0,rh=new nt,Si=class n extends fn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=ir,o=ir,s=tn,c=hr,h=Vi,u=nn,d=n.DEFAULT_ANISOTROPY,p=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Ra(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=s,this.minFilter=c,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=zh;Si.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,r=0,o=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,o){return this.x=t,this.y=e,this.z=r,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,s=this.w,c=t.elements;return this.x=c[0]*e+c[4]*r+c[8]*o+c[12]*s,this.y=c[1]*e+c[5]*r+c[9]*o+c[13]*s,this.z=c[2]*e+c[6]*r+c[10]*o+c[14]*s,this.w=c[3]*e+c[7]*r+c[11]*o+c[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,o,s,u=t.elements,d=u[0],p=u[4],m=u[8],x=u[1],_=u[5],b=u[9],T=u[2],y=u[6],g=u[10];if(Math.abs(p-x)<.01&&Math.abs(m-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+x)<.1&&Math.abs(m+T)<.1&&Math.abs(b+y)<.1&&Math.abs(d+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(d+1)/2,w=(_+1)/2,O=(g+1)/2,k=(p+x)/4,U=(m+T)/4,V=(b+y)/4;return P>w&&P>O?P<.01?(r=0,o=.707106781,s=.707106781):(r=Math.sqrt(P),o=k/r,s=U/r):w>O?w<.01?(r=.707106781,o=0,s=.707106781):(o=Math.sqrt(w),r=k/o,s=V/o):O<.01?(r=.707106781,o=.707106781,s=0):(s=Math.sqrt(O),r=U/s,o=V/s),this.set(r,o,s,e),this}let I=Math.sqrt((y-b)*(y-b)+(m-T)*(m-T)+(x-p)*(x-p));return Math.abs(I)<.001&&(I=1),this.x=(y-b)/I,this.y=(m-T)/I,this.z=(x-p)/I,this.w=Math.acos((d+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qs=class extends fn{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let o={width:t,height:e,depth:r.depth},s=new Si(o);this.textures=[];let c=r.count;for(let h=0;h<c;h++)this.textures[h]=s.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new _a(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends qs{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},lo=class extends Si{constructor(t=null,e=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xs=class extends Si{constructor(t=null,e=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let s=r.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let c=0,h=s.count;c<h;c++)t.isMesh===!0?t.getVertexPosition(c,Ki):Ki.fromBufferAttribute(s,c),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),_s.copy(r.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}let o=t.children;for(let s=0,c=o.length;s<c;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ja),vs.subVectors(this.max,ja),ia.subVectors(t.a,ja),na.subVectors(t.b,ja),ra.subVectors(t.c,ja),Jn.subVectors(na,ia),Kn.subVectors(ra,na),Mr.subVectors(ia,ra);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-Mr.z,Mr.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,Mr.z,0,-Mr.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-Mr.y,Mr.x,0];return!ah(e,ia,na,ra,vs)||(e=[1,0,0,0,1,0,0,0,1],!ah(e,ia,na,ra,vs))?!1:(ys.crossVectors(Jn,Kn),e=[ys.x,ys.y,ys.z],ah(e,ia,na,ra,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ki=new nt,_s=new rr,ia=new nt,na=new nt,ra=new nt,Jn=new nt,Kn=new nt,Mr=new nt,ja=new nt,vs=new nt,ys=new nt,Sr=new nt;function ah(n,t,e,r,o){for(let s=0,c=n.length-3;s<=c;s+=3){Sr.fromArray(n,s);let h=o.x*Math.abs(Sr.x)+o.y*Math.abs(Sr.y)+o.z*Math.abs(Sr.z),u=t.dot(Sr),d=e.dot(Sr),p=r.dot(Sr);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var Xx=new rr,$a=new nt,oh=new nt,va=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Xx.setFromPoints(t).getCenter(r);let o=0;for(let s=0,c=t.length;s<c;s++)o=Math.max(o,r.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);let e=$a.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),o=(r-this.radius)*.5;this.center.addScaledVector($a,o/r),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(oh)),this.expandByPoint($a.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},In=new nt,sh=new nt,bs=new nt,jn=new nt,lh=new nt,ws=new nt,ch=new nt,Ir=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,r,o){sh.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(sh);let s=t.distanceTo(e)*.5,c=-this.direction.dot(bs),h=jn.dot(this.direction),u=-jn.dot(bs),d=jn.lengthSq(),p=Math.abs(1-c*c),m,x,_,b;if(p>0)if(m=c*u-h,x=c*h-u,b=s*p,m>=0)if(x>=-b)if(x<=b){let T=1/p;m*=T,x*=T,_=m*(m+c*x+2*h)+x*(c*m+x+2*u)+d}else x=s,m=Math.max(0,-(c*x+h)),_=-m*m+x*(x+2*u)+d;else x=-s,m=Math.max(0,-(c*x+h)),_=-m*m+x*(x+2*u)+d;else x<=-b?(m=Math.max(0,-(-c*s+h)),x=m>0?-s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+d):x<=b?(m=0,x=Math.min(Math.max(-s,-u),s),_=x*(x+2*u)+d):(m=Math.max(0,-(c*s+h)),x=m>0?s:Math.min(Math.max(-s,-u),s),_=-m*m+x*(x+2*u)+d);else x=c>0?-s:s,m=Math.max(0,-(c*x+h)),_=-m*m+x*(x+2*u)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(sh).addScaledVector(bs,x),_}intersectSphere(t,e){In.subVectors(t.center,this.origin);let r=In.dot(this.direction),o=In.dot(In)-r*r,s=t.radius*t.radius;if(o>s)return null;let c=Math.sqrt(s-o),h=r-c,u=r+c;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,o,s,c,h,u,d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,x=this.origin;return d>=0?(r=(t.min.x-x.x)*d,o=(t.max.x-x.x)*d):(r=(t.max.x-x.x)*d,o=(t.min.x-x.x)*d),p>=0?(s=(t.min.y-x.y)*p,c=(t.max.y-x.y)*p):(s=(t.max.y-x.y)*p,c=(t.min.y-x.y)*p),r>c||s>o||((s>r||isNaN(r))&&(r=s),(c<o||isNaN(o))&&(o=c),m>=0?(h=(t.min.z-x.z)*m,u=(t.max.z-x.z)*m):(h=(t.max.z-x.z)*m,u=(t.min.z-x.z)*m),r>u||h>o)||((h>r||r!==r)&&(r=h),(u<o||o!==o)&&(o=u),o<0)?null:this.at(r>=0?r:o,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,r,o,s){lh.subVectors(e,t),ws.subVectors(r,t),ch.crossVectors(lh,ws);let c=this.direction.dot(ch),h;if(c>0){if(o)return null;h=1}else if(c<0)h=-1,c=-c;else return null;jn.subVectors(this.origin,t);let u=h*this.direction.dot(ws.crossVectors(jn,ws));if(u<0)return null;let d=h*this.direction.dot(lh.cross(jn));if(d<0||u+d>c)return null;let p=-h*jn.dot(ch);return p<0?null:this.at(p/c,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(t,e,r,o,s,c,h,u,d,p,m,x,_,b,T,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,o,s,c,h,u,d,p,m,x,_,b,T,y)}set(t,e,r,o,s,c,h,u,d,p,m,x,_,b,T,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=r,g[12]=o,g[1]=s,g[5]=c,g[9]=h,g[13]=u,g[2]=d,g[6]=p,g[10]=m,g[14]=x,g[3]=_,g[7]=b,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,o=1/aa.setFromMatrixColumn(t,0).length(),s=1/aa.setFromMatrixColumn(t,1).length(),c=1/aa.setFromMatrixColumn(t,2).length();return e[0]=r[0]*o,e[1]=r[1]*o,e[2]=r[2]*o,e[3]=0,e[4]=r[4]*s,e[5]=r[5]*s,e[6]=r[6]*s,e[7]=0,e[8]=r[8]*c,e[9]=r[9]*c,e[10]=r[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,o=t.y,s=t.z,c=Math.cos(r),h=Math.sin(r),u=Math.cos(o),d=Math.sin(o),p=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let x=c*p,_=c*m,b=h*p,T=h*m;e[0]=u*p,e[4]=-u*m,e[8]=d,e[1]=_+b*d,e[5]=x-T*d,e[9]=-h*u,e[2]=T-x*d,e[6]=b+_*d,e[10]=c*u}else if(t.order==="YXZ"){let x=u*p,_=u*m,b=d*p,T=d*m;e[0]=x+T*h,e[4]=b*h-_,e[8]=c*d,e[1]=c*m,e[5]=c*p,e[9]=-h,e[2]=_*h-b,e[6]=T+x*h,e[10]=c*u}else if(t.order==="ZXY"){let x=u*p,_=u*m,b=d*p,T=d*m;e[0]=x-T*h,e[4]=-c*m,e[8]=b+_*h,e[1]=_+b*h,e[5]=c*p,e[9]=T-x*h,e[2]=-c*d,e[6]=h,e[10]=c*u}else if(t.order==="ZYX"){let x=c*p,_=c*m,b=h*p,T=h*m;e[0]=u*p,e[4]=b*d-_,e[8]=x*d+T,e[1]=u*m,e[5]=T*d+x,e[9]=_*d-b,e[2]=-d,e[6]=h*u,e[10]=c*u}else if(t.order==="YZX"){let x=c*u,_=c*d,b=h*u,T=h*d;e[0]=u*p,e[4]=T-x*m,e[8]=b*m+_,e[1]=m,e[5]=c*p,e[9]=-h*p,e[2]=-d*p,e[6]=_*m+b,e[10]=x-T*m}else if(t.order==="XZY"){let x=c*u,_=c*d,b=h*u,T=h*d;e[0]=u*p,e[4]=-m,e[8]=d*p,e[1]=x*m+T,e[5]=c*p,e[9]=_*m-b,e[2]=b*m-_,e[6]=h*p,e[10]=T*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zx,t,Yx)}lookAt(t,e,r){let o=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),$n.crossVectors(r,Pi),$n.lengthSq()===0&&(Math.abs(r.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),$n.crossVectors(r,Pi)),$n.normalize(),Ms.crossVectors(Pi,$n),o[0]=$n.x,o[4]=Ms.x,o[8]=Pi.x,o[1]=$n.y,o[5]=Ms.y,o[9]=Pi.y,o[2]=$n.z,o[6]=Ms.z,o[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,s=this.elements,c=r[0],h=r[4],u=r[8],d=r[12],p=r[1],m=r[5],x=r[9],_=r[13],b=r[2],T=r[6],y=r[10],g=r[14],I=r[3],P=r[7],w=r[11],O=r[15],k=o[0],U=o[4],V=o[8],S=o[12],M=o[1],C=o[5],z=o[9],Z=o[13],F=o[2],W=o[6],N=o[10],j=o[14],G=o[3],tt=o[7],mt=o[11],wt=o[15];return s[0]=c*k+h*M+u*F+d*G,s[4]=c*U+h*C+u*W+d*tt,s[8]=c*V+h*z+u*N+d*mt,s[12]=c*S+h*Z+u*j+d*wt,s[1]=p*k+m*M+x*F+_*G,s[5]=p*U+m*C+x*W+_*tt,s[9]=p*V+m*z+x*N+_*mt,s[13]=p*S+m*Z+x*j+_*wt,s[2]=b*k+T*M+y*F+g*G,s[6]=b*U+T*C+y*W+g*tt,s[10]=b*V+T*z+y*N+g*mt,s[14]=b*S+T*Z+y*j+g*wt,s[3]=I*k+P*M+w*F+O*G,s[7]=I*U+P*C+w*W+O*tt,s[11]=I*V+P*z+w*N+O*mt,s[15]=I*S+P*Z+w*j+O*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],o=t[8],s=t[12],c=t[1],h=t[5],u=t[9],d=t[13],p=t[2],m=t[6],x=t[10],_=t[14],b=t[3],T=t[7],y=t[11],g=t[15];return b*(+s*u*m-o*d*m-s*h*x+r*d*x+o*h*_-r*u*_)+T*(+e*u*_-e*d*x+s*c*x-o*c*_+o*d*p-s*u*p)+y*(+e*d*m-e*h*_-s*c*m+r*c*_+s*h*p-r*d*p)+g*(-o*h*p-e*u*m+e*h*x+o*c*m-r*c*x+r*u*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],s=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],x=t[10],_=t[11],b=t[12],T=t[13],y=t[14],g=t[15],I=m*y*d-T*x*d+T*u*_-h*y*_-m*u*g+h*x*g,P=b*x*d-p*y*d-b*u*_+c*y*_+p*u*g-c*x*g,w=p*T*d-b*m*d+b*h*_-c*T*_-p*h*g+c*m*g,O=b*m*u-p*T*u-b*h*x+c*T*x+p*h*y-c*m*y,k=e*I+r*P+o*w+s*O;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/k;return t[0]=I*U,t[1]=(T*x*s-m*y*s-T*o*_+r*y*_+m*o*g-r*x*g)*U,t[2]=(h*y*s-T*u*s+T*o*d-r*y*d-h*o*g+r*u*g)*U,t[3]=(m*u*s-h*x*s-m*o*d+r*x*d+h*o*_-r*u*_)*U,t[4]=P*U,t[5]=(p*y*s-b*x*s+b*o*_-e*y*_-p*o*g+e*x*g)*U,t[6]=(b*u*s-c*y*s-b*o*d+e*y*d+c*o*g-e*u*g)*U,t[7]=(c*x*s-p*u*s+p*o*d-e*x*d-c*o*_+e*u*_)*U,t[8]=w*U,t[9]=(b*m*s-p*T*s-b*r*_+e*T*_+p*r*g-e*m*g)*U,t[10]=(c*T*s-b*h*s+b*r*d-e*T*d-c*r*g+e*h*g)*U,t[11]=(p*h*s-c*m*s-p*r*d+e*m*d+c*r*_-e*h*_)*U,t[12]=O*U,t[13]=(p*T*o-b*m*o+b*r*x-e*T*x-p*r*y+e*m*y)*U,t[14]=(b*h*o-c*T*o-b*r*u+e*T*u+c*r*y-e*h*y)*U,t[15]=(c*m*o-p*h*o+p*r*u-e*m*u-c*r*x+e*h*x)*U,this}scale(t){let e=this.elements,r=t.x,o=t.y,s=t.z;return e[0]*=r,e[4]*=o,e[8]*=s,e[1]*=r,e[5]*=o,e[9]*=s,e[2]*=r,e[6]*=o,e[10]*=s,e[3]*=r,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,o))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),o=Math.sin(e),s=1-r,c=t.x,h=t.y,u=t.z,d=s*c,p=s*h;return this.set(d*c+r,d*h-o*u,d*u+o*h,0,d*h+o*u,p*h+r,p*u-o*c,0,d*u-o*h,p*u+o*c,s*u*u+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,o,s,c){return this.set(1,r,s,0,t,1,c,0,e,o,1,0,0,0,0,1),this}compose(t,e,r){let o=this.elements,s=e._x,c=e._y,h=e._z,u=e._w,d=s+s,p=c+c,m=h+h,x=s*d,_=s*p,b=s*m,T=c*p,y=c*m,g=h*m,I=u*d,P=u*p,w=u*m,O=r.x,k=r.y,U=r.z;return o[0]=(1-(T+g))*O,o[1]=(_+w)*O,o[2]=(b-P)*O,o[3]=0,o[4]=(_-w)*k,o[5]=(1-(x+g))*k,o[6]=(y+I)*k,o[7]=0,o[8]=(b+P)*U,o[9]=(y-I)*U,o[10]=(1-(x+T))*U,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,r){let o=this.elements,s=aa.set(o[0],o[1],o[2]).length(),c=aa.set(o[4],o[5],o[6]).length(),h=aa.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],ji.copy(this);let d=1/s,p=1/c,m=1/h;return ji.elements[0]*=d,ji.elements[1]*=d,ji.elements[2]*=d,ji.elements[4]*=p,ji.elements[5]*=p,ji.elements[6]*=p,ji.elements[8]*=m,ji.elements[9]*=m,ji.elements[10]*=m,e.setFromRotationMatrix(ji),r.x=s,r.y=c,r.z=h,this}makePerspective(t,e,r,o,s,c,h=Qi,u=!1){let d=this.elements,p=2*s/(e-t),m=2*s/(r-o),x=(e+t)/(e-t),_=(r+o)/(r-o),b,T;if(u)b=s/(c-s),T=c*s/(c-s);else if(h===Qi)b=-(c+s)/(c-s),T=-2*c*s/(c-s);else if(h===oo)b=-c/(c-s),T=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=x,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,r,o,s,c,h=Qi,u=!1){let d=this.elements,p=2/(e-t),m=2/(r-o),x=-(e+t)/(e-t),_=-(r+o)/(r-o),b,T;if(u)b=1/(c-s),T=c/(c-s);else if(h===Qi)b=-2/(c-s),T=-(c+s)/(c-s);else if(h===oo)b=-1/(c-s),T=-s/(c-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=0,d[12]=x,d[1]=0,d[5]=m,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<16;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},aa=new nt,ji=new ze,Zx=new nt(0,0,0),Yx=new nt(1,1,1),$n=new nt,Ms=new nt,Pi=new nt,ip=new ze,np=new zi,Hi=class n{constructor(t=0,e=0,r=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,o=this._order){return this._x=t,this._y=e,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let o=t.elements,s=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],x=o[6],_=o[10];switch(e){case"XYZ":this._y=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ip,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return np.setFromEuler(this),this.setFromQuaternion(np,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jx=0,rp=new nt,oa=new zi,Dn=new ze,Ss=new nt,Qa=new nt,Kx=new nt,jx=new zi,ap=new nt(1,0,0),op=new nt(0,1,0),sp=new nt(0,0,1),lp={type:"added"},$x={type:"removed"},sa={type:"childadded",child:null},hh={type:"childremoved",child:null},pi=class n extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Hi,r=new zi,o=new nt(1,1,1);function s(){r.setFromEuler(e,!1)}function c(){e.setFromQuaternion(r,void 0,!1)}e._onChange(s),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ze},normalMatrix:{value:new de}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(op,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return rp.copy(t).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(op,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?Ss.copy(t):Ss.set(t,e,r);let o=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Qa,Ss,this.up):Dn.lookAt(Ss,Qa,this.up),this.quaternion.setFromRotationMatrix(Dn),o&&(Dn.extractRotation(o.matrixWorld),oa.setFromRotationMatrix(Dn),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lp),sa.child=t,this.dispatchEvent(sa),sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($x),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lp),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,o=this.children.length;r<o;r++){let c=this.children[r].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let o=this.children;for(let s=0,c=o.length;s<c;s++)o[s].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,Kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let o=this.children;for(let s=0,c=o.length;s<c;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let m=u[d];s(t.shapes,m)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(s(t.materials,this.material[u]));o.material=h}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];o.animations.push(s(t.animations,u))}}if(e){let h=c(t.geometries),u=c(t.materials),d=c(t.textures),p=c(t.images),m=c(t.shapes),x=c(t.skeletons),_=c(t.animations),b=c(t.nodes);h.length>0&&(r.geometries=h),u.length>0&&(r.materials=u),d.length>0&&(r.textures=d),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),_.length>0&&(r.animations=_),b.length>0&&(r.nodes=b)}return r.object=o,r;function c(h){let u=[];for(let d in h){let p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let o=t.children[r];this.add(o.clone())}return this}};pi.DEFAULT_UP=new nt(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new nt,kn=new nt,uh=new nt,On=new nt,la=new nt,ca=new nt,cp=new nt,dh=new nt,fh=new nt,ph=new nt,mh=new Ye,gh=new Ye,xh=new Ye,er=class n{constructor(t=new nt,e=new nt,r=new nt){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,o){o.subVectors(r,e),$i.subVectors(t,e),o.cross($i);let s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,r,o,s){$i.subVectors(o,e),kn.subVectors(r,e),uh.subVectors(t,e);let c=$i.dot($i),h=$i.dot(kn),u=$i.dot(uh),d=kn.dot(kn),p=kn.dot(uh),m=c*d-h*h;if(m===0)return s.set(0,0,0),null;let x=1/m,_=(d*u-h*p)*x,b=(c*p-h*u)*x;return s.set(1-_-b,b,_)}static containsPoint(t,e,r,o){return this.getBarycoord(t,e,r,o,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,r,o,s,c,h,u){return this.getBarycoord(t,e,r,o,On)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,On.x),u.addScaledVector(c,On.y),u.addScaledVector(h,On.z),u)}static getInterpolatedAttribute(t,e,r,o,s,c){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,r),xh.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(mh,s.x),c.addScaledVector(gh,s.y),c.addScaledVector(xh,s.z),c}static isFrontFacing(t,e,r,o){return $i.subVectors(r,e),kn.subVectors(t,e),$i.cross(kn).dot(o)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,o){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,r,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),$i.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,o,s){return n.getInterpolation(t,this.a,this.b,this.c,e,r,o,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,o=this.b,s=this.c,c,h;la.subVectors(o,r),ca.subVectors(s,r),dh.subVectors(t,r);let u=la.dot(dh),d=ca.dot(dh);if(u<=0&&d<=0)return e.copy(r);fh.subVectors(t,o);let p=la.dot(fh),m=ca.dot(fh);if(p>=0&&m<=p)return e.copy(o);let x=u*m-p*d;if(x<=0&&u>=0&&p<=0)return c=u/(u-p),e.copy(r).addScaledVector(la,c);ph.subVectors(t,s);let _=la.dot(ph),b=ca.dot(ph);if(b>=0&&_<=b)return e.copy(s);let T=_*d-u*b;if(T<=0&&d>=0&&b<=0)return h=d/(d-b),e.copy(r).addScaledVector(ca,h);let y=p*b-_*m;if(y<=0&&m-p>=0&&_-b>=0)return cp.subVectors(s,o),h=(m-p)/(m-p+(_-b)),e.copy(o).addScaledVector(cp,h);let g=1/(y+T+x);return c=T*g,h=x*g,e.copy(r).addScaledVector(la,c).addScaledVector(ca,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function _h(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,r,o=Se.workingColorSpace){return this.r=t,this.g=e,this.b=r,Se.colorSpaceToWorking(this,o),this}setHSL(t,e,r,o=Se.workingColorSpace){if(t=jh(t,1),e=_e(e,0,1),r=_e(r,0,1),e===0)this.r=this.g=this.b=r;else{let s=r<=.5?r*(1+e):r+e-r*e,c=2*r-s;this.r=_h(c,s,t+1/3),this.g=_h(c,s,t),this.b=_h(c,s,t-1/3)}return Se.colorSpaceToWorking(this,o),this}setStyle(t,e=yi){function r(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=o[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let r=um[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return Se.workingToColorSpace(fi.copy(this),t),Math.round(_e(fi.r*255,0,255))*65536+Math.round(_e(fi.g*255,0,255))*256+Math.round(_e(fi.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(fi.copy(this),e);let r=fi.r,o=fi.g,s=fi.b,c=Math.max(r,o,s),h=Math.min(r,o,s),u,d,p=(h+c)/2;if(h===c)u=0,d=0;else{let m=c-h;switch(d=p<=.5?m/(c+h):m/(2-c-h),c){case r:u=(o-s)/m+(o<s?6:0);break;case o:u=(s-r)/m+2;break;case s:u=(r-o)/m+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=yi){Se.workingToColorSpace(fi.copy(this),t);let e=fi.r,r=fi.g,o=fi.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(t,e,r){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Ts);let r=no(Qn.h,Ts.h,e),o=no(Qn.s,Ts.s,e),s=no(Qn.l,Ts.l,e);return this.setHSL(r,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*r+s[6]*o,this.g=s[1]*e+s[4]*r+s[7]*o,this.b=s[2]*e+s[5]*r+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new ge;ge.NAMES=um;var Qx=0,Fn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=Pr,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bs,this.blendDst=zs,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(r.blending=this.blending),this.side!==Nn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Bs&&(r.blendSrc=this.blendSrc),this.blendDst!==zs&&(r.blendDst=this.blendDst),this.blendEquation!==nr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(s){let c=[];for(let h in s){let u=s[h];delete u.metadata,c.push(u)}return c}if(e){let s=o(t.textures),c=o(t.images);s.length>0&&(r.textures=s),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let o=e.length;r=new Array(o);for(let s=0;s!==o;++s)r[s]=e[s].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},co=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new nt,As=new se,t_=0,Li=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=Eh,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[r+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=fa(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=vi(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fa(e,this.array)),e}setX(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fa(e,this.array)),e}setY(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fa(e,this.array)),e}setW(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,o){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array),o=vi(o,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this}setXYZW(t,e,r,o,s){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array),o=vi(o,this.array),s=vi(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}};var ho=class extends Li{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var uo=class extends Li{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var ei=class extends Li{constructor(t,e,r){super(new Float32Array(t),e,r)}},e_=0,Ni=new ze,vh=new pi,ha=new nt,Ri=new rr,to=new rr,si=new nt,Ti=class n extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?uo:ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new de().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,r){return Ni.makeTranslation(t,e,r),this.applyMatrix4(Ni),this}scale(t,e,r){return Ni.makeScale(t,e,r),this.applyMatrix4(Ni),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let o=0,s=t.length;o<s;o++){let c=t[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ei(r,3))}else{let r=Math.min(t.length,e.count);for(let o=0;o<r;o++){let s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let s=e[r];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let r=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let s=0,c=e.length;s<c;s++){let h=e[s];to.setFromBufferAttribute(h),this.morphTargetsRelative?(si.addVectors(Ri.min,to.min),Ri.expandByPoint(si),si.addVectors(Ri.max,to.max),Ri.expandByPoint(si)):(Ri.expandByPoint(to.min),Ri.expandByPoint(to.max))}Ri.getCenter(r);let o=0;for(let s=0,c=t.count;s<c;s++)si.fromBufferAttribute(t,s),o=Math.max(o,r.distanceToSquared(si));if(e)for(let s=0,c=e.length;s<c;s++){let h=e[s],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)si.fromBufferAttribute(h,d),u&&(ha.fromBufferAttribute(t,d),si.add(ha)),o=Math.max(o,r.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));let c=this.getAttribute("tangent"),h=[],u=[];for(let V=0;V<r.count;V++)h[V]=new nt,u[V]=new nt;let d=new nt,p=new nt,m=new nt,x=new se,_=new se,b=new se,T=new nt,y=new nt;function g(V,S,M){d.fromBufferAttribute(r,V),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),x.fromBufferAttribute(s,V),_.fromBufferAttribute(s,S),b.fromBufferAttribute(s,M),p.sub(d),m.sub(d),_.sub(x),b.sub(x);let C=1/(_.x*b.y-b.x*_.y);isFinite(C)&&(T.copy(p).multiplyScalar(b.y).addScaledVector(m,-_.y).multiplyScalar(C),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(C),h[V].add(T),h[S].add(T),h[M].add(T),u[V].add(y),u[S].add(y),u[M].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let P=new nt,w=new nt,O=new nt,k=new nt;function U(V){O.fromBufferAttribute(o,V),k.copy(O);let S=h[V];P.copy(S),P.sub(O.multiplyScalar(O.dot(S))).normalize(),w.crossVectors(k,S);let C=w.dot(u[V])<0?-1:1;c.setXYZW(V,P.x,P.y,P.z,C)}for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)U(t.getX(Z+0)),U(t.getX(Z+1)),U(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let x=0,_=r.count;x<_;x++)r.setXYZ(x,0,0,0);let o=new nt,s=new nt,c=new nt,h=new nt,u=new nt,d=new nt,p=new nt,m=new nt;if(t)for(let x=0,_=t.count;x<_;x+=3){let b=t.getX(x+0),T=t.getX(x+1),y=t.getX(x+2);o.fromBufferAttribute(e,b),s.fromBufferAttribute(e,T),c.fromBufferAttribute(e,y),p.subVectors(c,s),m.subVectors(o,s),p.cross(m),h.fromBufferAttribute(r,b),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),h.add(p),u.add(p),d.add(p),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(T,u.x,u.y,u.z),r.setXYZ(y,d.x,d.y,d.z)}else for(let x=0,_=e.count;x<_;x+=3)o.fromBufferAttribute(e,x+0),s.fromBufferAttribute(e,x+1),c.fromBufferAttribute(e,x+2),p.subVectors(c,s),m.subVectors(o,s),p.cross(m),r.setXYZ(x+0,p.x,p.y,p.z),r.setXYZ(x+1,p.x,p.y,p.z),r.setXYZ(x+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(h,u){let d=h.array,p=h.itemSize,m=h.normalized,x=new d.constructor(u.length*p),_=0,b=0;for(let T=0,y=u.length;T<y;T++){h.isInterleavedBufferAttribute?_=u[T]*h.data.stride+h.offset:_=u[T]*p;for(let g=0;g<p;g++)x[b++]=d[_++]}return new Li(x,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,o=this.attributes;for(let h in o){let u=o[h],d=t(u,r);e.setAttribute(h,d)}let s=this.morphAttributes;for(let h in s){let u=[],d=s[h];for(let p=0,m=d.length;p<m;p++){let x=d[p],_=t(x,r);u.push(_)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let h=0,u=c.length;h<u;h++){let d=c[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let u in r){let d=r[u];t.data.attributes[u]=d.toJSON(t.data)}let o={},s=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let m=0,x=d.length;m<x;m++){let _=d[m];p.push(_.toJSON(t.data))}p.length>0&&(o[u]=p,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let o=t.attributes;for(let d in o){let p=o[d];this.setAttribute(d,p.clone(e))}let s=t.morphAttributes;for(let d in s){let p=[],m=s[d];for(let x=0,_=m.length;x<_;x++)p.push(m[x].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let d=0,p=c.length;d<p;d++){let m=c[d];this.addGroup(m.start,m.count,m.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new ze,Tr=new Ir,Es=new va,up=new nt,Cs=new nt,Ps=new nt,Rs=new nt,yh=new nt,Ls=new nt,dp=new nt,Is=new nt,ii=class extends pi{constructor(t=new Ti,e=new co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let o=e[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=o.length;s<c;s++){let h=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let r=this.geometry,o=r.attributes.position,s=r.morphAttributes.position,c=r.morphTargetsRelative;e.fromBufferAttribute(o,t);let h=this.morphTargetInfluences;if(s&&h){Ls.set(0,0,0);for(let u=0,d=s.length;u<d;u++){let p=h[u],m=s[u];p!==0&&(yh.fromBufferAttribute(m,t),c?Ls.addScaledVector(yh,p):Ls.addScaledVector(yh.sub(e),p))}e.add(Ls)}return e}raycast(t,e){let r=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Es.copy(r.boundingSphere),Es.applyMatrix4(s),Tr.copy(t.ray).recast(t.near),!(Es.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Es,up)===null||Tr.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(hp),!(r.boundingBox!==null&&Tr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,r){let o,s=this.geometry,c=this.material,h=s.index,u=s.attributes.position,d=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,x=s.groups,_=s.drawRange;if(h!==null)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(h.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=h.getX(w),U=h.getX(w+1),V=h.getX(w+2);o=Ds(this,g,t,r,d,p,m,k,U,V),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,_.start),T=Math.min(h.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=h.getX(y),P=h.getX(y+1),w=h.getX(y+2);o=Ds(this,c,t,r,d,p,m,I,P,w),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}else if(u!==void 0)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=w,U=w+1,V=w+2;o=Ds(this,g,t,r,d,p,m,k,U,V),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,_.start),T=Math.min(u.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=y,P=y+1,w=y+2;o=Ds(this,c,t,r,d,p,m,I,P,w),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}}};function i_(n,t,e,r,o,s,c,h){let u;if(t.side===bi?u=r.intersectTriangle(c,s,o,!0,h):u=r.intersectTriangle(o,s,c,t.side===Nn,h),u===null)return null;Is.copy(h),Is.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Is);return d<e.near||d>e.far?null:{distance:d,point:Is.clone(),object:n}}function Ds(n,t,e,r,o,s,c,h,u,d){n.getVertexPosition(h,Cs),n.getVertexPosition(u,Ps),n.getVertexPosition(d,Rs);let p=i_(n,t,e,r,Cs,Ps,Rs,dp);if(p){let m=new nt;er.getBarycoord(dp,Cs,Ps,Rs,m),o&&(p.uv=er.getInterpolatedAttribute(o,h,u,d,m,new se)),s&&(p.uv1=er.getInterpolatedAttribute(s,h,u,d,m,new se)),c&&(p.normal=er.getInterpolatedAttribute(c,h,u,d,m,new nt),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let x={a:h,b:u,c:d,normal:new nt,materialIndex:0};er.getNormal(Cs,Ps,Rs,x.normal),p.face=x,p.barycoord=m}return p}var ba=class n extends Ti{constructor(t=1,e=1,r=1,o=1,s=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:o,heightSegments:s,depthSegments:c};let h=this;o=Math.floor(o),s=Math.floor(s),c=Math.floor(c);let u=[],d=[],p=[],m=[],x=0,_=0;b("z","y","x",-1,-1,r,e,t,c,s,0),b("z","y","x",1,-1,r,e,-t,c,s,1),b("x","z","y",1,1,t,r,e,o,c,2),b("x","z","y",1,-1,t,r,-e,o,c,3),b("x","y","z",1,-1,t,e,r,o,s,4),b("x","y","z",-1,-1,t,e,-r,o,s,5),this.setIndex(u),this.setAttribute("position",new ei(d,3)),this.setAttribute("normal",new ei(p,3)),this.setAttribute("uv",new ei(m,2));function b(T,y,g,I,P,w,O,k,U,V,S){let M=w/U,C=O/V,z=w/2,Z=O/2,F=k/2,W=U+1,N=V+1,j=0,G=0,tt=new nt;for(let mt=0;mt<N;mt++){let wt=mt*C-Z;for(let Pt=0;Pt<W;Pt++){let Dt=Pt*M-z;tt[T]=Dt*I,tt[y]=wt*P,tt[g]=F,d.push(tt.x,tt.y,tt.z),tt[T]=0,tt[y]=0,tt[g]=k>0?1:-1,p.push(tt.x,tt.y,tt.z),m.push(Pt/U),m.push(1-mt/V),j+=1}}for(let mt=0;mt<V;mt++)for(let wt=0;wt<U;wt++){let Pt=x+wt+W*mt,Dt=x+wt+W*(mt+1),St=x+(wt+1)+W*(mt+1),Xt=x+(wt+1)+W*mt;u.push(Pt,Dt,Xt),u.push(Dt,St,Xt),G+=6}h.addGroup(_,G,S),_+=G,x+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let o=n[e][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=o.clone():Array.isArray(o)?t[e][r]=o.slice():t[e][r]=o}}return t}function mi(n){let t={};for(let e=0;e<n.length;e++){let r=Br(n[e]);for(let o in r)t[o]=r[o]}return t}function n_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var dm={clone:Br,merge:mi},r_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r_,this.fragmentShader=a_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=n_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?e.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[o]={type:"m4",value:c.toArray()}:e.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},fo=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new nt,fp=new se,pp=new se,Mi=class extends fo{constructor(t=50,e=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,fp,pp),e.subVectors(pp,fp)}setViewOffset(t,e,r,o,s,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,r=2*e,o=this.aspect*r,s=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let u=c.fullWidth,d=c.fullHeight;s+=c.offsetX*o/u,e-=c.offsetY*r/d,o*=c.width/u,r*=c.height/d}let h=this.filmOffset;h!==0&&(s+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ua=-90,da=1,Zs=class extends pi{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Mi(ua,da,t,e);o.layers=this.layers,this.add(o);let s=new Mi(ua,da,t,e);s.layers=this.layers,this.add(s);let c=new Mi(ua,da,t,e);c.layers=this.layers,this.add(c);let h=new Mi(ua,da,t,e);h.layers=this.layers,this.add(h);let u=new Mi(ua,da,t,e);u.layers=this.layers,this.add(u);let d=new Mi(ua,da,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,o,s,c,h,u]=e;for(let d of e)this.remove(d);if(t===Qi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===oo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,c,h,u,d,p]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,o),t.render(e,s),t.setRenderTarget(r,1,o),t.render(e,c),t.setRenderTarget(r,2,o),t.render(e,h),t.setRenderTarget(r,3,o),t.render(e,u),t.setRenderTarget(r,4,o),t.render(e,d),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,o),t.render(e,p),t.setRenderTarget(m,x,_),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}},po=class extends Si{constructor(t=[],e=Nr,r,o,s,c,h,u,d,p){super(t,e,r,o,s,c,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ys=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},o=[r,r,r,r,r,r];this.texture=new po(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ba(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:Br(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:bi,blending:zn});s.uniforms.tEquirect.value=e;let c=new ii(o,s),h=e.minFilter;return e.minFilter===hr&&(e.minFilter=tn),new Zs(1,10,this).update(t,c),e.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,r=!0,o=!0){let s=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,r,o);t.setRenderTarget(s)}},Cr=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},o_={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let o=null,s=null,c=null,h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){c=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,r),g=this._getHandJoint(d,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],x=p.position.distanceTo(m.position),_=.02,b=.005;d.inputState.pinching&&x>_+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&x<=_-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,r),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));h!==null&&(o=e.getPose(t.targetRaySpace,r),o===null&&s!==null&&(o=s),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return h!==null&&(h.visible=o!==null),u!==null&&(u.visible=s!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new Cr;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}};var mo=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bh=new nt,s_=new nt,l_=new de,Fi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,o){return this.normal.set(t,e,r),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let o=bh.subVectors(r,e).cross(s_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(bh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(r,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||l_.getNormalMatrix(t),o=this.coplanarPoint(bh).applyMatrix4(t),s=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new va,c_=new se(.5,.5),ks=new nt,Ma=class{constructor(t=new Fi,e=new Fi,r=new Fi,o=new Fi,s=new Fi,c=new Fi){this.planes=[t,e,r,o,s,c]}set(t,e,r,o,s,c){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(r),h[3].copy(o),h[4].copy(s),h[5].copy(c),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Qi,r=!1){let o=this.planes,s=t.elements,c=s[0],h=s[1],u=s[2],d=s[3],p=s[4],m=s[5],x=s[6],_=s[7],b=s[8],T=s[9],y=s[10],g=s[11],I=s[12],P=s[13],w=s[14],O=s[15];if(o[0].setComponents(d-c,_-p,g-b,O-I).normalize(),o[1].setComponents(d+c,_+p,g+b,O+I).normalize(),o[2].setComponents(d+h,_+m,g+T,O+P).normalize(),o[3].setComponents(d-h,_-m,g-T,O-P).normalize(),r)o[4].setComponents(u,x,y,w).normalize(),o[5].setComponents(d-u,_-x,g-y,O-w).normalize();else if(o[4].setComponents(d-u,_-x,g-y,O-w).normalize(),e===Qi)o[5].setComponents(d+u,_+x,g+y,O+w).normalize();else if(e===oo)o[5].setComponents(u,x,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=c_.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,r=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(r)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let o=e[r];if(ks.x=o.normal.x>0?t.max.x:t.min.x,ks.y=o.normal.y>0?t.max.y:t.min.y,ks.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var go=class extends Si{constructor(t,e,r,o,s,c,h,u,d){super(t,e,r,o,s,c,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends Si{constructor(t,e,r=ur,o,s,c,h=Bi,u=Bi,d,p=ma,m=1){if(p!==ma&&p!==Pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,o,s,c,h,u,p,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_o=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function h_(n,t,e=2){let r=t&&t.length,o=r?t[0]*e:n.length,s=fm(n,0,o,e,!0),c=[];if(!s||s.next===s.prev)return c;let h,u,d;if(r&&(s=m_(n,t,s,e)),n.length>80*e){h=1/0,u=1/0;let p=-1/0,m=-1/0;for(let x=e;x<o;x+=e){let _=n[x],b=n[x+1];_<h&&(h=_),b<u&&(u=b),_>p&&(p=_),b>m&&(m=b)}d=Math.max(p-h,m-u),d=d!==0?32767/d:0}return vo(s,c,e,h,u,d,0),c}function fm(n,t,e,r,o){let s;if(o===A_(n,t,e,r)>0)for(let c=t;c<e;c+=r)s=mp(c/r|0,n[c],n[c+1],s);else for(let c=e-r;c>=t;c-=r)s=mp(c/r|0,n[c],n[c+1],s);return s&&Sa(s,s.next)&&(bo(s),s=s.next),s}function Dr(n,t){if(!n)return n;t||(t=n);let e=n,r;do if(r=!1,!e.steiner&&(Sa(e,e.next)||Ze(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function vo(n,t,e,r,o,s,c){if(!n)return;!c&&s&&y_(n,r,o,s);let h=n;for(;n.prev!==n.next;){let u=n.prev,d=n.next;if(s?d_(n,r,o,s):u_(n)){t.push(u.i,n.i,d.i),bo(n),n=d.next,h=d.next;continue}if(n=d,n===h){c?c===1?(n=f_(Dr(n),t),vo(n,t,e,r,o,s,2)):c===2&&p_(n,t,e,r,o,s):vo(Dr(n),t,e,r,o,s,1);break}}}function u_(n){let t=n.prev,e=n,r=n.next;if(Ze(t,e,r)>=0)return!1;let o=t.x,s=e.x,c=r.x,h=t.y,u=e.y,d=r.y,p=Math.min(o,s,c),m=Math.min(h,u,d),x=Math.max(o,s,c),_=Math.max(h,u,d),b=r.next;for(;b!==t;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=_&&eo(o,h,s,u,c,d,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function d_(n,t,e,r){let o=n.prev,s=n,c=n.next;if(Ze(o,s,c)>=0)return!1;let h=o.x,u=s.x,d=c.x,p=o.y,m=s.y,x=c.y,_=Math.min(h,u,d),b=Math.min(p,m,x),T=Math.max(h,u,d),y=Math.max(p,m,x),g=Ch(_,b,t,e,r),I=Ch(T,y,t,e,r),P=n.prevZ,w=n.nextZ;for(;P&&P.z>=g&&w&&w.z<=I;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==o&&P!==c&&eo(h,p,u,m,d,x,P.x,P.y)&&Ze(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==o&&w!==c&&eo(h,p,u,m,d,x,w.x,w.y)&&Ze(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=g;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==o&&P!==c&&eo(h,p,u,m,d,x,P.x,P.y)&&Ze(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=I;){if(w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==o&&w!==c&&eo(h,p,u,m,d,x,w.x,w.y)&&Ze(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function f_(n,t){let e=n;do{let r=e.prev,o=e.next.next;!Sa(r,o)&&mm(r,e,e.next,o)&&yo(r,o)&&yo(o,r)&&(t.push(r.i,e.i,o.i),bo(e),bo(e.next),e=n=o),e=e.next}while(e!==n);return Dr(e)}function p_(n,t,e,r,o,s){let c=n;do{let h=c.next.next;for(;h!==c.prev;){if(c.i!==h.i&&M_(c,h)){let u=gm(c,h);c=Dr(c,c.next),u=Dr(u,u.next),vo(c,t,e,r,o,s,0),vo(u,t,e,r,o,s,0);return}h=h.next}c=c.next}while(c!==n)}function m_(n,t,e,r){let o=[];for(let s=0,c=t.length;s<c;s++){let h=t[s]*r,u=s<c-1?t[s+1]*r:n.length,d=fm(n,h,u,r,!1);d===d.next&&(d.steiner=!0),o.push(w_(d))}o.sort(g_);for(let s=0;s<o.length;s++)e=x_(o[s],e);return e}function g_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=r-o}return e}function x_(n,t){let e=__(n,t);if(!e)return t;let r=gm(e,n);return Dr(r,r.next),Dr(e,e.next)}function __(n,t){let e=t,r=n.x,o=n.y,s=-1/0,c;if(Sa(n,e))return e;do{if(Sa(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let m=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>s&&(s=m,c=e.x<e.next.x?e:e.next,m===r))return c}e=e.next}while(e!==t);if(!c)return null;let h=c,u=c.x,d=c.y,p=1/0;e=c;do{if(r>=e.x&&e.x>=u&&r!==e.x&&pm(o<d?r:s,o,u,d,o<d?s:r,o,e.x,e.y)){let m=Math.abs(o-e.y)/(r-e.x);yo(e,n)&&(m<p||m===p&&(e.x>c.x||e.x===c.x&&v_(c,e)))&&(c=e,p=m)}e=e.next}while(e!==h);return c}function v_(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function y_(n,t,e,r){let o=n;do o.z===0&&(o.z=Ch(o.x,o.y,t,e,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,b_(o)}function b_(n){let t,e=1;do{let r=n,o;n=null;let s=null;for(t=0;r;){t++;let c=r,h=0;for(let d=0;d<e&&(h++,c=c.nextZ,!!c);d++);let u=e;for(;h>0||u>0&&c;)h!==0&&(u===0||!c||r.z<=c.z)?(o=r,r=r.nextZ,h--):(o=c,c=c.nextZ,u--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;r=c}s.nextZ=null,e*=2}while(t>1);return n}function Ch(n,t,e,r,o){return n=(n-e)*o|0,t=(t-r)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function w_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pm(n,t,e,r,o,s,c,h){return(o-c)*(t-h)>=(n-c)*(s-h)&&(n-c)*(r-h)>=(e-c)*(t-h)&&(e-c)*(s-h)>=(o-c)*(r-h)}function eo(n,t,e,r,o,s,c,h){return!(n===c&&t===h)&&pm(n,t,e,r,o,s,c,h)}function M_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S_(n,t)&&(yo(n,t)&&yo(t,n)&&T_(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Sa(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sa(n,t){return n.x===t.x&&n.y===t.y}function mm(n,t,e,r){let o=Us(Ze(n,t,e)),s=Us(Ze(n,t,r)),c=Us(Ze(e,r,n)),h=Us(Ze(e,r,t));return!!(o!==s&&c!==h||o===0&&Os(n,e,t)||s===0&&Os(n,r,t)||c===0&&Os(e,n,r)||h===0&&Os(e,t,r))}function Os(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Us(n){return n>0?1:n<0?-1:0}function S_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function yo(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function T_(n,t){let e=n,r=!1,o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==n);return r}function gm(n,t){let e=Ph(n.i,n.x,n.y),r=Ph(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,r.next=e,e.prev=r,s.next=r,r.prev=s,r}function mp(n,t,e,r){let o=Ph(n,t,e);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ph(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A_(n,t,e,r){let o=0;for(let s=t,c=e-r;s<e;s+=r)o+=(n[c]-n[s])*(n[s+1]+n[c+1]),c=s;return o}var Rh=class{static triangulate(t,e,r=2){return h_(t,e,r)}},Ta=class n{static area(t){let e=t.length,r=0;for(let o=e-1,s=0;s<e;o=s++)r+=t[o].x*t[s].y-t[s].x*t[o].y;return r*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let r=[],o=[],s=[];gp(t),xp(r,t);let c=t.length;e.forEach(gp);for(let u=0;u<e.length;u++)o.push(c),c+=e[u].length,xp(r,e[u]);let h=Rh.triangulate(r,o);for(let u=0;u<h.length;u+=3)s.push(h.slice(u,u+3));return s}};function gp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var kr=class n extends Ti{constructor(t=1,e=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:o};let s=t/2,c=e/2,h=Math.floor(r),u=Math.floor(o),d=h+1,p=u+1,m=t/h,x=e/u,_=[],b=[],T=[],y=[];for(let g=0;g<p;g++){let I=g*x-c;for(let P=0;P<d;P++){let w=P*m-s;b.push(w,-I,0),T.push(0,0,1),y.push(P/h),y.push(1-g/u)}}for(let g=0;g<u;g++)for(let I=0;I<h;I++){let P=I+d*g,w=I+d*(g+1),O=I+1+d*(g+1),k=I+1+d*g;_.push(P,w,k),_.push(w,O,k)}this.setIndex(_),this.setAttribute("position",new ei(b,3)),this.setAttribute("normal",new ei(T,3)),this.setAttribute("uv",new ei(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bn=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Js=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ks=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function E_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Or=class{constructor(t,e,r,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,o=e[r],s=e[r-1];i:{t:{let c;e:{n:if(!(t<o)){for(let h=r+2;;){if(o===void 0){if(t<s)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===h)break;if(s=o,o=e[++r],t<o)break t}c=e.length;break e}if(!(t>=s)){let h=e[1];t<h&&(r=2,s=h);for(let u=r-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===u)break;if(o=s,s=e[--r-1],t>=s)break t}c=r,r=0;break e}break i}for(;r<c;){let h=r+c>>>1;t<e[h]?c=h:r=h+1}if(o=e[r],s=e[r-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,s,o)}return this.interpolate_(r,s,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,o=this.valueSize,s=t*o;for(let c=0;c!==o;++c)e[c]=r[s+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},js=class extends Or{constructor(t,e,r,o){super(t,e,r,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,r){let o=this.parameterPositions,s=t-2,c=t+1,h=o[s],u=o[c];if(h===void 0)switch(this.getSettings_().endingStart){case Sh:s=t,h=2*e-r;break;case Th:s=o.length-2,h=e+o[s]-o[s+1];break;default:s=t,h=r}if(u===void 0)switch(this.getSettings_().endingEnd){case Sh:c=t,u=2*r-e;break;case Th:c=1,u=r+o[1]-o[0];break;default:c=t-1,u=e}let d=(r-e)*.5,p=this.valueSize;this._weightPrev=d/(e-h),this._weightNext=d/(u-r),this._offsetPrev=s*p,this._offsetNext=c*p}interpolate_(t,e,r,o){let s=this.resultBuffer,c=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,_=this._weightNext,b=(r-e)/(o-e),T=b*b,y=T*b,g=-x*y+2*x*T-x*b,I=(1+x)*y+(-1.5-2*x)*T+(-.5+x)*b+1,P=(-1-_)*y+(1.5+_)*T+.5*b,w=_*y-_*T;for(let O=0;O!==h;++O)s[O]=g*c[p+O]+I*c[d+O]+P*c[u+O]+w*c[m+O];return s}},$s=class extends Or{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let s=this.resultBuffer,c=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=(r-e)/(o-e),m=1-p;for(let x=0;x!==h;++x)s[x]=c[d+x]*m+c[u+x]*p;return s}},Qs=class extends Or{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,r,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(r.interpolation=o)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Qs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $s(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new js(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case Gs:e=this.InterpolantFactoryMethodLinear;break;case Fs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Fs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]*=t}return this}trim(t,e){let r=this.times,o=r.length,s=0,c=o-1;for(;s!==o&&r[s]<t;)++s;for(;c!==-1&&r[c]>e;)--c;if(++c,s!==0||c!==o){s>=c&&(c=Math.max(c,1),s=c-1);let h=this.getValueSize();this.times=r.slice(s,c),this.values=this.values.slice(s*h,c*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,o=this.values,s=r.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let h=0;h!==s;h++){let u=r[h];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(c!==null&&c>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,u,c),t=!1;break}c=u}if(o!==void 0&&E_(o))for(let h=0,u=o.length;h!==u;++h){let d=o[h];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===Fs,s=t.length-1,c=1;for(let h=1;h<s;++h){let u=!1,d=t[h],p=t[h+1];if(d!==p&&(h!==1||d!==t[0]))if(o)u=!0;else{let m=h*r,x=m-r,_=m+r;for(let b=0;b!==r;++b){let T=e[m+b];if(T!==e[x+b]||T!==e[_+b]){u=!0;break}}}if(u){if(h!==c){t[c]=t[h];let m=h*r,x=c*r;for(let _=0;_!==r;++_)e[x+_]=e[m+_]}++c}}if(s>0){t[c]=t[s];for(let h=s*r,u=c*r,d=0;d!==r;++d)e[u+d]=e[h+d];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,o=new r(this.name,t,e);return o.createInterpolant=this.createInterpolant,o}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Gs;var ar=class extends Ii{constructor(t,e,r){super(t,e,r)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=ro;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};tl.prototype.ValueTypeName="color";var el=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};el.prototype.ValueTypeName="number";var il=class extends Or{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let s=this.resultBuffer,c=this.sampleValues,h=this.valueSize,u=(r-e)/(o-e),d=t*h;for(let p=d+h;d!==p;d+=4)zi.slerpFlat(s,0,c,d-h,c,d,u);return s}},Mo=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ii{constructor(t,e,r){super(t,e,r)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ro;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};nl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,r){let o=this,s=!1,c=0,h=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){h++,s===!1&&o.onStart!==void 0&&o.onStart(p,c,h),s=!0},this.itemEnd=function(p){c++,o.onProgress!==void 0&&o.onProgress(p,c,h),c===h&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(p){o.onError!==void 0&&o.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return d.push(p,m),this},this.removeHandler=function(p){let m=d.indexOf(p);return m!==-1&&d.splice(m,2),this},this.getHandler=function(p){for(let m=0,x=d.length;m<x;m+=2){let _=d[m],b=d[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xm=new rl,al=class{constructor(t){this.manager=t!==void 0?t:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(o,s){r.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends pi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends So{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new ze,_p=new nt,vp=new nt,Lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vp),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ur=class extends fo{constructor(t=-1,e=1,r=1,o=-1,s=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=o,this.near=s,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,o,s,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=s,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,s=r-t,c=r+t,h=o+e,u=o-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,c=s+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(s,c,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Lh{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ol=class extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var eu="\\[\\]\\.:\\/",C_=new RegExp("["+eu+"]","g"),iu="[^"+eu+"]",P_="[^"+eu.replace("\\.","")+"]",R_=/((?:WC+[\/:])*)/.source.replace("WC",iu),L_=/(WCOD+)?/.source.replace("WCOD",P_),I_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),k_=new RegExp("^"+R_+L_+I_+D_+"$"),O_=["material","materials","bones","map"],Dh=class{constructor(t,e,r){let o=r||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=r.length;o!==s;++o)r[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Fe=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(t){let e=k_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let s=r.nodeName.substring(o+1);O_.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(s){for(let c=0;c<s.length;c++){let h=s[c];if(h.name===e||h.uuid===e)return h;let u=r(h.children);if(u)return u}return null},o=r(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let o=0,s=r.length;o!==s;++o)t[e++]=r[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let o=0,s=r.length;o!==s;++o)r[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,s=r.length;o!==s;++o)r[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,s=r.length;o!==s;++o)r[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,o=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let d=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let c=t[o];if(c===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+o+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(u=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Dh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cw=new Float32Array(1);var yp=new ze,Eo=class{constructor(t,e,r=0,o=1/0){this.ray=new Ir(t,e),this.near=r,this.far=o,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(t,e=!0,r=[]){return kh(t,this,r,e),r.sort(bp),r}intersectObjects(t,e=!0,r=[]){for(let o=0,s=t.length;o<s;o++)kh(t[o],this,r,e);return r.sort(bp),r}};function bp(n,t){return n.distance-t.distance}function kh(n,t,e,r){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&r===!0){let s=n.children;for(let c=0,h=s.length;c<h;c++)kh(s[c],t,e,!0)}}var sr=class{constructor(t=1,e=0,r=0){this.radius=t,this.phi=e,this.theta=r}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Co=class extends fn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function nu(n,t,e,r){let o=U_(r);switch(e){case qh:return n*t;case Zh:return n*t/o.components*o.byteLength;case bl:return n*t/o.components*o.byteLength;case Yh:return n*t*2/o.components*o.byteLength;case wl:return n*t*2/o.components*o.byteLength;case Xh:return n*t*3/o.components*o.byteLength;case Vi:return n*t*4/o.components*o.byteLength;case Ml:return n*t*4/o.components*o.byteLength;case Lo:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Do:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:case El:return Math.max(n,16)*Math.max(t,8)/4;case Sl:case Al:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ql:case Xl:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U_(n){switch(n){case nn:case Hh:return{byteLength:1,components:1};case Aa:case Vh:case Ea:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case ur:case _l:case gn:return{byteLength:4,components:1};case Gh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hm(){let n=null,t=!1,e=null,r=null;function o(s,c){e(s,c),r=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function F_(n){let t=new WeakMap;function e(h,u){let d=h.array,p=h.usage,m=d.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,d,p),h.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=n.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,d){let p=u.array,m=u.updateRanges;if(n.bindBuffer(d,h),m.length===0)n.bufferSubData(d,0,p);else{m.sort((_,b)=>_.start-b.start);let x=0;for(let _=1;_<m.length;_++){let b=m[x],T=m[_];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,m[x]=T)}m.length=x+1;for(let _=0,b=m.length;_<b;_++){let T=m[_];n.bufferSubData(d,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(n.deleteBuffer(u.buffer),t.delete(h))}function c(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,u),d.version=h.version}}return{get:o,remove:s,update:c}}var B_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z_=`#ifdef USE_ALPHAHASH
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
#endif`,H_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,X_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,Y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sv=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,Zv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:B_,alphahash_pars_fragment:z_,alphamap_fragment:H_,alphamap_pars_fragment:V_,alphatest_fragment:G_,alphatest_pars_fragment:W_,aomap_fragment:q_,aomap_pars_fragment:X_,batching_pars_vertex:Z_,batching_vertex:Y_,begin_vertex:J_,beginnormal_vertex:K_,bsdfs:j_,iridescence_fragment:$_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:t0,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:n0,color_fragment:r0,color_pars_fragment:a0,color_pars_vertex:o0,color_vertex:s0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:d0,emissivemap_fragment:f0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:_0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:L0,envmap_vertex:b0,fog_vertex:w0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:E0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:P0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:D0,lights_phong_fragment:k0,lights_phong_pars_fragment:O0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:q0,map_pars_fragment:X0,map_particle_fragment:Z0,map_particle_pars_fragment:Y0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:$0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:iv,normal_fragment_maps:nv,normal_pars_fragment:rv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:sv,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:bv,shadowmap_vertex:wv,shadowmask_pars_fragment:Mv,skinbase_vertex:Sv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Cv,specularmap_pars_fragment:Pv,tonemapping_fragment:Rv,tonemapping_pars_fragment:Lv,transmission_fragment:Iv,transmission_pars_fragment:Dv,uv_pars_fragment:kv,uv_pars_vertex:Ov,uv_vertex:Uv,worldpos_vertex:Nv,background_vert:Fv,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Hv,cube_vert:Vv,cube_frag:Gv,depth_vert:Wv,depth_frag:qv,distanceRGBA_vert:Xv,distanceRGBA_frag:Zv,equirect_vert:Yv,equirect_frag:Jv,linedashed_vert:Kv,linedashed_frag:jv,meshbasic_vert:$v,meshbasic_frag:Qv,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:iy,meshmatcap_frag:ny,meshnormal_vert:ry,meshnormal_frag:ay,meshphong_vert:oy,meshphong_frag:sy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Lt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},xn={basic:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:mi([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:mi([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:mi([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:mi([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:mi([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:mi([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:mi([Lt.common,Lt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:mi([Lt.lights,Lt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};xn.physical={uniforms:mi([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Ql={r:0,b:0,g:0},zr=new Hi,_y=new ze;function vy(n,t,e,r,o,s,c){let h=new ge(0),u=s===!0?0:1,d,p,m=null,x=0,_=null;function b(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?e:t).get(w)),w}function T(P){let w=!1,O=b(P);O===null?g(h,u):O&&O.isColor&&(g(O,1),w=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,c):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(n.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(P,w){let O=b(w);O&&(O.isCubeTexture||O.mapping===Po)?(p===void 0&&(p=new ii(new ba(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Br(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(k,U,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),zr.copy(w.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),p.material.uniforms.envMap.value=O,p.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(zr)),p.material.toneMapped=Se.getTransfer(O.colorSpace)!==Ee,(m!==O||x!==O.version||_!==n.toneMapping)&&(p.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new ii(new kr(2,2),new en({name:"BackgroundMaterial",uniforms:Br(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Se.getTransfer(O.colorSpace)!==Ee,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||_!==n.toneMapping)&&(d.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null))}function g(P,w){P.getRGB(Ql,tu(n)),r.buffers.color.setClear(Ql.r,Ql.g,Ql.b,w,c)}function I(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,w=1){h.set(P),u=w,g(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(P){u=P,g(h,u)},render:T,addToRenderList:y,dispose:I}}function yy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=x(null),s=o,c=!1;function h(M,C,z,Z,F){let W=!1,N=m(Z,z,C);s!==N&&(s=N,d(s.object)),W=_(M,Z,z,F),W&&b(M,Z,z,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,w(M,C,z,Z),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function u(){return n.createVertexArray()}function d(M){return n.bindVertexArray(M)}function p(M){return n.deleteVertexArray(M)}function m(M,C,z){let Z=z.wireframe===!0,F=r[M.id];F===void 0&&(F={},r[M.id]=F);let W=F[C.id];W===void 0&&(W={},F[C.id]=W);let N=W[Z];return N===void 0&&(N=x(u()),W[Z]=N),N}function x(M){let C=[],z=[],Z=[];for(let F=0;F<e;F++)C[F]=0,z[F]=0,Z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:Z,object:M,attributes:{},index:null}}function _(M,C,z,Z){let F=s.attributes,W=C.attributes,N=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=F[G],wt=W[G];if(wt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;N++}return s.attributesNum!==N||s.index!==Z}function b(M,C,z,Z){let F={},W=C.attributes,N=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=W[G];mt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),F[G]=wt,N++}s.attributes=F,s.attributesNum=N,s.index=Z}function T(){let M=s.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function y(M){g(M,0)}function g(M,C){let z=s.newAttributes,Z=s.enabledAttributes,F=s.attributeDivisors;z[M]=1,Z[M]===0&&(n.enableVertexAttribArray(M),Z[M]=1),F[M]!==C&&(n.vertexAttribDivisor(M,C),F[M]=C)}function I(){let M=s.newAttributes,C=s.enabledAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]!==M[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function P(M,C,z,Z,F,W,N){N===!0?n.vertexAttribIPointer(M,C,z,F,W):n.vertexAttribPointer(M,C,z,Z,F,W)}function w(M,C,z,Z){T();let F=Z.attributes,W=z.getAttributes(),N=C.defaultAttributeValues;for(let j in W){let G=W[j];if(G.location>=0){let tt=F[j];if(tt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){let mt=tt.normalized,wt=tt.itemSize,Pt=t.get(tt);if(Pt===void 0)continue;let Dt=Pt.buffer,St=Pt.type,Xt=Pt.bytesPerElement,X=St===n.INT||St===n.UNSIGNED_INT||tt.gpuType===_l;if(tt.isInterleavedBufferAttribute){let it=tt.data,ut=it.stride,Mt=tt.offset;if(it.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)g(G.location+Et,it.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<G.locationSize;Et++)y(G.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Et=0;Et<G.locationSize;Et++)P(G.location+Et,wt/G.locationSize,St,mt,ut*Xt,(Mt+wt/G.locationSize*Et)*Xt,X)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)g(G.location+it,tt.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<G.locationSize;it++)y(G.location+it);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let it=0;it<G.locationSize;it++)P(G.location+it,wt/G.locationSize,St,mt,wt*Xt,wt/G.locationSize*it*Xt,X)}}else if(N!==void 0){let mt=N[j];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(G.location,mt);break;case 3:n.vertexAttrib3fv(G.location,mt);break;case 4:n.vertexAttrib4fv(G.location,mt);break;default:n.vertexAttrib1fv(G.location,mt)}}}}I()}function O(){V();for(let M in r){let C=r[M];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M]}}function k(M){if(r[M.id]===void 0)return;let C=r[M.id];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M.id]}function U(M){for(let C in r){let z=r[C];if(z[M.id]===void 0)continue;let Z=z[M.id];for(let F in Z)p(Z[F].object),delete Z[F];delete z[M.id]}}function V(){S(),c=!0,s!==o&&(s=o,d(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:V,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:k,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:y,disableUnusedAttributes:I}}function by(n,t,e){let r;function o(d){r=d}function s(d,p){n.drawArrays(r,d,p),e.update(p,r,1)}function c(d,p,m){m!==0&&(n.drawArraysInstanced(r,d,p,m),e.update(p,r,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,p,0,m);let _=0;for(let b=0;b<m;b++)_+=p[b];e.update(_,r,1)}function u(d,p,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<d.length;b++)c(d[b],p[b],x[b]);else{_.multiDrawArraysInstancedWEBGL(r,d,0,p,0,x,0,m);let b=0;for(let T=0;T<m;T++)b+=p[T]*x[T];e.update(b,r,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wy(n,t,e,r){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(U){return!(U!==Vi&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){let V=U===Ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==nn&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==gn&&!V)}function u(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=u(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let m=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=b>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:O,maxSamples:k}}function My(n){let t=this,e=null,r=0,o=!1,s=!1,c=new Fi,h=new de,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let _=m.length!==0||x||r!==0||o;return o=x,r=m.length,_},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,x){e=p(m,x,0)},this.setState=function(m,x,_){let b=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,g=n.get(m);if(!o||b===null||b.length===0||s&&!y)s?p(null):d();else{let I=s?0:r,P=I*4,w=g.clippingState||null;u.value=w,w=p(b,x,P,_);for(let O=0;O!==P;++O)w[O]=e[O];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,x,_,b){let T=m!==null?m.length:0,y=null;if(T!==0){if(y=u.value,b!==!0||y===null){let g=_+T*4,I=x.matrixWorldInverse;h.getNormalMatrix(I),(y===null||y.length<g)&&(y=new Float32Array(g));for(let P=0,w=_;P!==T;++P,w+=4)c.copy(m[P]).applyMatrix4(I,h),c.normal.toArray(y,w),y[w+3]=c.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function Sy(n){let t=new WeakMap;function e(c,h){return h===ml?c.mapping=Nr:h===gl&&(c.mapping=Fr),c}function r(c){if(c&&c.isTexture){let h=c.mapping;if(h===ml||h===gl)if(t.has(c)){let u=t.get(c).texture;return e(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Ys(u.height);return d.fromEquirectangularTexture(n,c),t.set(c,d),c.addEventListener("dispose",o),e(d.texture,c.mapping)}else return null}}return c}function o(c){let h=c.target;h.removeEventListener("dispose",o);let u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function s(){t=new WeakMap}return{get:r,dispose:s}}var Ia=4,_m=[.125,.215,.35,.446,.526,.582],Gr=20,ru=new Ur,vm=new ge,au=null,ou=0,su=0,lu=!1,Vr=(1+Math.sqrt(5))/2,La=1/Vr,ym=[new nt(-Vr,La,0),new nt(Vr,La,0),new nt(-La,0,Vr),new nt(La,0,Vr),new nt(0,Vr,-La),new nt(0,Vr,La),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],Ty=new nt,ic=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,o=100,s={}){let{size:c=256,position:h=Ty}=s;au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,r,o,u,h),e>0&&this._blur(u,0,0,e),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(au,ou,su),this._renderer.xr.enabled=lu,t.scissorTest=!1,tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Ea,format:Vi,colorSpace:Lr,depthBuffer:!1},o=bm(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(t,e,r);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ay(s)),this._blurMaterial=Ey(s,t,e)}return o}_compileMaterial(t){let e=new ii(this._lodPlanes[0],t);this._renderer.compile(e,ru)}_sceneToCubeUV(t,e,r,o,s){let u=new Mi(90,1,e,r),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(vm),m.toneMapping=Hn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(o),m.clearDepth(),m.setRenderTarget(null));let T=new co({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),y=new ii(new ba,T),g=!1,I=t.background;I?I.isColor&&(T.color.copy(I),t.background=null,g=!0):(T.color.copy(vm),g=!0);for(let P=0;P<6;P++){let w=P%3;w===0?(u.up.set(0,d[P],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[P],s.y,s.z)):w===1?(u.up.set(0,0,d[P]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[P],s.z)):(u.up.set(0,d[P],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[P]));let O=this._cubeSize;tc(o,w*O,P>2?O:0,O,O),m.setRenderTarget(o),g&&m.render(y,u),m.render(t,u)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=_,m.autoClear=x,t.background=I}_textureToCubeUV(t,e){let r=this._renderer,o=t.mapping===Nr||t.mapping===Fr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());let s=o?this._cubemapMaterial:this._equirectMaterial,c=new ii(this._lodPlanes[0],s),h=s.uniforms;h.envMap.value=t;let u=this._cubeSize;tc(e,0,0,3*u,2*u),r.setRenderTarget(e),r.render(c,ru)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let o=this._lodPlanes.length;for(let s=1;s<o;s++){let c=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),h=ym[(o-s-1)%ym.length];this._blur(t,s-1,s,c,h)}e.autoClear=r}_blur(t,e,r,o,s){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,r,o,"latitudinal",s),this._halfBlur(c,t,r,r,o,"longitudinal",s)}_halfBlur(t,e,r,o,s,c,h){let u=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new ii(this._lodPlanes[o],d),x=d.uniforms,_=this._sizeLods[r]-1,b=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*Gr-1),T=s/b,y=isFinite(s)?1+Math.floor(p*T):Gr;y>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Gr}`);let g=[],I=0;for(let U=0;U<Gr;++U){let V=U/T,S=Math.exp(-V*V/2);g.push(S),U===0?I+=S:U<y&&(I+=2*S)}for(let U=0;U<g.length;U++)g[U]=g[U]/I;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=c==="latitudinal",h&&(x.poleAxis.value=h);let{_lodMax:P}=this;x.dTheta.value=b,x.mipInt.value=P-r;let w=this._sizeLods[o],O=3*w*(o>P-Ia?o-P+Ia:0),k=4*(this._cubeSize-w);tc(e,O,k,3*w,2*w),u.setRenderTarget(e),u.render(m,ru)}};function Ay(n){let t=[],e=[],r=[],o=n,s=n-Ia+1+_m.length;for(let c=0;c<s;c++){let h=Math.pow(2,o);e.push(h);let u=1/h;c>n-Ia?u=_m[c-n+Ia-1]:c===0&&(u=0),r.push(u);let d=1/(h-2),p=-d,m=1+d,x=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,b=6,T=3,y=2,g=1,I=new Float32Array(T*b*_),P=new Float32Array(y*b*_),w=new Float32Array(g*b*_);for(let k=0;k<_;k++){let U=k%3*2/3-1,V=k>2?0:-1,S=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];I.set(S,T*b*k),P.set(x,y*b*k);let M=[k,k,k,k,k,k];w.set(M,g*b*k)}let O=new Ti;O.setAttribute("position",new Li(I,T)),O.setAttribute("uv",new Li(P,y)),O.setAttribute("faceIndex",new Li(w,g)),t.push(O),o>Ia&&o--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function bm(n,t,e){let r=new pn(n,t,e);return r.texture.mapping=Po,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function tc(n,t,e,r,o){n.viewport.set(t,e,r,o),n.scissor.set(t,e,r,o)}function Ey(n,t,e){let r=new Float32Array(Gr),o=new nt(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:_u(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function wm(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Mm(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function Cy(n){let t=new WeakMap,e=null;function r(h){if(h&&h.isTexture){let u=h.mapping,d=u===ml||u===gl,p=u===Nr||u===Fr;if(d||p){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return e===null&&(e=new ic(n)),m=d?e.fromEquirectangular(h,m):e.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return d&&_&&_.height>0||p&&_&&o(_)?(e===null&&(e=new ic(n)),m=d?e.fromEquirectangular(h):e.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",s),m.texture):null}}}return h}function o(h){let u=0,d=6;for(let p=0;p<d;p++)h[p]!==void 0&&u++;return u===d}function s(h){let u=h.target;u.removeEventListener("dispose",s);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:c}}function Py(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return t[r]=o,o}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let o=e(r);return o===null&&xa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function Ry(n,t,e,r){let o={},s=new WeakMap;function c(m){let x=m.target;x.index!==null&&t.remove(x.index);for(let b in x.attributes)t.remove(x.attributes[b]);x.removeEventListener("dispose",c),delete o[x.id];let _=s.get(x);_&&(t.remove(_),s.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function h(m,x){return o[x.id]===!0||(x.addEventListener("dispose",c),o[x.id]=!0,e.memory.geometries++),x}function u(m){let x=m.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function d(m){let x=[],_=m.index,b=m.attributes.position,T=0;if(_!==null){let I=_.array;T=_.version;for(let P=0,w=I.length;P<w;P+=3){let O=I[P+0],k=I[P+1],U=I[P+2];x.push(O,k,k,U,U,O)}}else if(b!==void 0){let I=b.array;T=b.version;for(let P=0,w=I.length/3-1;P<w;P+=3){let O=P+0,k=P+1,U=P+2;x.push(O,k,k,U,U,O)}}else return;let y=new(Qh(x)?uo:ho)(x,1);y.version=T;let g=s.get(m);g&&t.remove(g),s.set(m,y)}function p(m){let x=s.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&d(m)}else d(m);return s.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function Ly(n,t,e){let r;function o(x){r=x}let s,c;function h(x){s=x.type,c=x.bytesPerElement}function u(x,_){n.drawElements(r,_,s,x*c),e.update(_,r,1)}function d(x,_,b){b!==0&&(n.drawElementsInstanced(r,_,s,x*c,b),e.update(_,r,b))}function p(x,_,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,s,x,0,b);let y=0;for(let g=0;g<b;g++)y+=_[g];e.update(y,r,1)}function m(x,_,b,T){if(b===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)d(x[g]/c,_[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,_,0,s,x,0,T,0,b);let g=0;for(let I=0;I<b;I++)g+=_[I]*T[I];e.update(g,r,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Iy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,c,h){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=h*(s/3);break;case n.LINES:e.lines+=h*(s/2);break;case n.LINE_STRIP:e.lines+=h*(s-1);break;case n.LINE_LOOP:e.lines+=h*s;break;case n.POINTS:e.points+=h*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:r}}function Dy(n,t,e){let r=new WeakMap,o=new Ye;function s(c,h,u){let d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==m){let S=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",S)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],P=0;_===!0&&(P=1),b===!0&&(P=2),T===!0&&(P=3);let w=h.attributes.position.count*P,O=1;w>t.maxTextureSize&&(O=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let k=new Float32Array(w*O*4*m),U=new lo(k,w,O,m);U.type=gn,U.needsUpdate=!0;let V=P*4;for(let M=0;M<m;M++){let C=y[M],z=g[M],Z=I[M],F=w*O*4*M;for(let W=0;W<C.count;W++){let N=W*V;_===!0&&(o.fromBufferAttribute(C,W),k[F+N+0]=o.x,k[F+N+1]=o.y,k[F+N+2]=o.z,k[F+N+3]=0),b===!0&&(o.fromBufferAttribute(z,W),k[F+N+4]=o.x,k[F+N+5]=o.y,k[F+N+6]=o.z,k[F+N+7]=0),T===!0&&(o.fromBufferAttribute(Z,W),k[F+N+8]=o.x,k[F+N+9]=o.y,k[F+N+10]=o.z,k[F+N+11]=Z.itemSize===4?o.w:1)}}x={count:m,texture:U,size:new se(w,O)},r.set(h,x),h.addEventListener("dispose",S)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let _=0;for(let T=0;T<d.length;T++)_+=d[T];let b=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",b),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:s}}function ky(n,t,e,r){let o=new WeakMap;function s(u){let d=r.render.frame,p=u.geometry,m=t.get(u,p);if(o.get(m)!==d&&(t.update(m),o.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),o.get(u)!==d&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,d))),u.isSkinnedMesh){let x=u.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return m}function c(){o=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:c}}var Vm=new Si,Sm=new xo(1,1),Gm=new lo,Wm=new Xs,qm=new po,Tm=[],Am=[],Em=new Float32Array(16),Cm=new Float32Array(9),Pm=new Float32Array(4);function ka(n,t,e){let r=n[0];if(r<=0||r>0)return n;let o=t*e,s=Tm[o];if(s===void 0&&(s=new Float32Array(o),Tm[o]=s),t!==0){r.toArray(s,0);for(let c=1,h=0;c!==t;++c)h+=e,n[c].toArray(s,h)}return s}function ni(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function ri(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function rc(n,t){let e=Am[t];e===void 0&&(e=new Int32Array(t),Am[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function Oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2fv(this.addr,t),ri(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;n.uniform3fv(this.addr,t),ri(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4fv(this.addr,t),ri(e,t)}}function By(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;Pm.set(r),n.uniformMatrix2fv(this.addr,!1,Pm),ri(e,r)}}function zy(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;Cm.set(r),n.uniformMatrix3fv(this.addr,!1,Cm),ri(e,r)}}function Hy(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;Em.set(r),n.uniformMatrix4fv(this.addr,!1,Em),ri(e,r)}}function Vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2iv(this.addr,t),ri(e,t)}}function Wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;n.uniform3iv(this.addr,t),ri(e,t)}}function qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4iv(this.addr,t),ri(e,t)}}function Xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2uiv(this.addr,t),ri(e,t)}}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;n.uniform3uiv(this.addr,t),ri(e,t)}}function Jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4uiv(this.addr,t),ri(e,t)}}function Ky(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Sm.compareFunction=Jh,s=Sm):s=Vm,e.setTexture2D(t||s,o)}function jy(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture3D(t||Wm,o)}function $y(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTextureCube(t||qm,o)}function Qy(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture2DArray(t||Gm,o)}function tb(n){switch(n){case 5126:return Oy;case 35664:return Uy;case 35665:return Ny;case 35666:return Fy;case 35674:return By;case 35675:return zy;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return qy;case 5125:return Xy;case 36294:return Zy;case 36295:return Yy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Qy}}function eb(n,t){n.uniform1fv(this.addr,t)}function ib(n,t){let e=ka(t,this.size,2);n.uniform2fv(this.addr,e)}function nb(n,t){let e=ka(t,this.size,3);n.uniform3fv(this.addr,e)}function rb(n,t){let e=ka(t,this.size,4);n.uniform4fv(this.addr,e)}function ab(n,t){let e=ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ob(n,t){let e=ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sb(n,t){let e=ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lb(n,t){n.uniform1iv(this.addr,t)}function cb(n,t){n.uniform2iv(this.addr,t)}function hb(n,t){n.uniform3iv(this.addr,t)}function ub(n,t){n.uniform4iv(this.addr,t)}function db(n,t){n.uniform1uiv(this.addr,t)}function fb(n,t){n.uniform2uiv(this.addr,t)}function pb(n,t){n.uniform3uiv(this.addr,t)}function mb(n,t){n.uniform4uiv(this.addr,t)}function gb(n,t,e){let r=this.cache,o=t.length,s=rc(e,o);ni(r,s)||(n.uniform1iv(this.addr,s),ri(r,s));for(let c=0;c!==o;++c)e.setTexture2D(t[c]||Vm,s[c])}function xb(n,t,e){let r=this.cache,o=t.length,s=rc(e,o);ni(r,s)||(n.uniform1iv(this.addr,s),ri(r,s));for(let c=0;c!==o;++c)e.setTexture3D(t[c]||Wm,s[c])}function _b(n,t,e){let r=this.cache,o=t.length,s=rc(e,o);ni(r,s)||(n.uniform1iv(this.addr,s),ri(r,s));for(let c=0;c!==o;++c)e.setTextureCube(t[c]||qm,s[c])}function vb(n,t,e){let r=this.cache,o=t.length,s=rc(e,o);ni(r,s)||(n.uniform1iv(this.addr,s),ri(r,s));for(let c=0;c!==o;++c)e.setTexture2DArray(t[c]||Gm,s[c])}function yb(n){switch(n){case 5126:return eb;case 35664:return ib;case 35665:return nb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return sb;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return vb}}var hu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=tb(e.type)}},uu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yb(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let o=this.seq;for(let s=0,c=o.length;s!==c;++s){let h=o[s];h.setValue(t,e[h.id],r)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Rm(n,t){n.seq.push(t),n.map[t.id]=t}function bb(n,t,e){let r=n.name,o=r.length;for(cu.lastIndex=0;;){let s=cu.exec(r),c=cu.lastIndex,h=s[1],u=s[2]==="]",d=s[3];if(u&&(h=h|0),d===void 0||d==="["&&c+2===o){Rm(e,d===void 0?new hu(h,n,t):new uu(h,n,t));break}else{let m=e.map[h];m===void 0&&(m=new du(h),Rm(e,m)),e=m}}}var Da=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){let s=t.getActiveUniform(e,o),c=t.getUniformLocation(e,s.name);bb(s,c,this)}}setValue(t,e,r,o){let s=this.map[e];s!==void 0&&s.setValue(t,r,o)}setOptional(t,e,r){let o=e[r];o!==void 0&&this.setValue(t,r,o)}static upload(t,e,r,o){for(let s=0,c=e.length;s!==c;++s){let h=e[s],u=r[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,o)}}static seqWithValue(t,e){let r=[];for(let o=0,s=t.length;o!==s;++o){let c=t[o];c.id in e&&r.push(c)}return r}};function Lm(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var wb=37297,Mb=0;function Sb(n,t){let e=n.split(`
`),r=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let c=o;c<s;c++){let h=c+1;r.push(`${h===t?">":" "} ${h}: ${e[c]}`)}return r.join(`
`)}var Im=new de;function Tb(n){Se._getMatrix(Im,Se.workingColorSpace,n);let t=`mat3( ${Im.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dm(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(r&&s==="")return"";let c=/ERROR: 0:(\d+)/.exec(s);if(c){let h=parseInt(c[1]);return e.toUpperCase()+`

`+s+`

`+Sb(n.getShaderSource(t),h)}else return s}function Ab(n,t){let e=Tb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eb(n,t){let e;switch(t){case qp:e="Linear";break;case Xp:e="Reinhard";break;case Zp:e="Cineon";break;case Yp:e="ACESFilmic";break;case Kp:e="AgX";break;case jp:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new nt;function Cb(){Se.getLuminanceCoefficients(ec);let n=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Rb(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function Lb(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let s=n.getActiveAttrib(t,o),c=s.name,h=1;s.type===n.FLOAT_MAT2&&(h=2),s.type===n.FLOAT_MAT3&&(h=3),s.type===n.FLOAT_MAT4&&(h=4),e[c]={type:s.type,location:n.getAttribLocation(t,c),locationSize:h}}return e}function Oo(n){return n!==""}function km(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Om(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(Ib,kb)}var Db=new Map;function kb(n,t){let e=pe[t];if(e===void 0){let r=Db.get(t);if(r!==void 0)e=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(n){return n.replace(Ob,Ub)}function Ub(n,t,e,r){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Nm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Nb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(t="ENVMAP_MODE_REFRACTION"),t}function zb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gp:t="ENVMAP_BLENDING_MIX";break;case Wp:t="ENVMAP_BLENDING_ADD";break}return t}function Hb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Vb(n,t,e,r){let o=n.getContext(),s=e.defines,c=e.vertexShader,h=e.fragmentShader,u=Nb(e),d=Fb(e),p=Bb(e),m=zb(e),x=Hb(e),_=Pb(e),b=Rb(s),T=o.createProgram(),y,g,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Oo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(y=[Nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[Nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Eb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Ab("linearToOutputTexel",e.outputColorSpace),Cb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),c=fu(c),c=km(c,e),c=Om(c,e),h=fu(h),h=km(h,e),h=Om(h,e),c=Um(c),h=Um(h),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let P=I+y+c,w=I+g+h,O=Lm(o,o.VERTEX_SHADER,P),k=Lm(o,o.FRAGMENT_SHADER,w);o.attachShader(T,O),o.attachShader(T,k),e.index0AttributeName!==void 0?o.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function U(C){if(n.debug.checkShaderErrors){let z=o.getProgramInfoLog(T)||"",Z=o.getShaderInfoLog(O)||"",F=o.getShaderInfoLog(k)||"",W=z.trim(),N=Z.trim(),j=F.trim(),G=!0,tt=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,T,O,k);else{let mt=Dm(o,O,"vertex"),wt=Dm(o,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+mt+`
`+wt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||j==="")&&(tt=!1);tt&&(C.diagnostics={runnable:G,programLog:W,vertexShader:{log:N,prefix:y},fragmentShader:{log:j,prefix:g}})}o.deleteShader(O),o.deleteShader(k),V=new Da(o,T),S=Lb(o,T)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let S;this.getAttributes=function(){return S===void 0&&U(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(T,wb)),M},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mb++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=k,this}var Gb=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(r),c=this._getShaderCacheForMaterial(t);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(s)===!1&&(c.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new mu(t),e.set(t,r)),r}},mu=class{constructor(t){this.id=Gb++,this.code=t,this.usedTimes=0}};function Wb(n,t,e,r,o,s,c){let h=new ya,u=new pu,d=new Set,p=[],m=o.logarithmicDepthBuffer,x=o.vertexTextures,_=o.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(S){return d.add(S),S===0?"uv":`uv${S}`}function y(S,M,C,z,Z){let F=z.fog,W=Z.geometry,N=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),G=j&&j.mapping===Po?j.image.height:null,tt=b[S.type];S.precision!==null&&(_=o.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=mt!==void 0?mt.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let Dt,St,Xt,X;if(tt){let ce=xn[tt];Dt=ce.vertexShader,St=ce.fragmentShader}else Dt=S.vertexShader,St=S.fragmentShader,u.update(S),Xt=u.getVertexShaderID(S),X=u.getFragmentShaderID(S);let it=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Mt=Z.isInstancedMesh===!0,Et=Z.isBatchedMesh===!0,jt=!!S.map,me=!!S.matcap,H=!!j,oe=!!S.aoMap,Ot=!!S.lightMap,Vt=!!S.bumpMap,Ft=!!S.normalMap,fe=!!S.displacementMap,Bt=!!S.emissiveMap,le=!!S.metalnessMap,We=!!S.roughnessMap,Ne=S.anisotropy>0,B=S.clearcoat>0,E=S.dispersion>0,et=S.iridescence>0,ht=S.sheen>0,xt=S.transmission>0,ct=Ne&&!!S.anisotropyMap,Zt=B&&!!S.clearcoatMap,Tt=B&&!!S.clearcoatNormalMap,Gt=B&&!!S.clearcoatRoughnessMap,Wt=et&&!!S.iridescenceMap,yt=et&&!!S.iridescenceThicknessMap,Rt=ht&&!!S.sheenColorMap,$t=ht&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Ct=!!S.specularColorMap,J=!!S.specularIntensityMap,D=xt&&!!S.transmissionMap,rt=xt&&!!S.thicknessMap,dt=!!S.gradientMap,_t=!!S.alphaMap,ft=S.alphaTest>0,at=!!S.alphaHash,vt=!!S.extensions,zt=Hn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Qt={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:St,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Et,batchingColor:Et&&Z._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&Z.instanceColor!==null,instancingMorph:Mt&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Lr,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:me,envMap:H,envMapMode:H&&j.mapping,envMapCubeUVHeight:G,aoMap:oe,lightMap:Ot,bumpMap:Vt,normalMap:Ft,displacementMap:x&&fe,emissiveMap:Bt,normalMapObjectSpace:Ft&&S.normalMapType===em,normalMapTangentSpace:Ft&&S.normalMapType===$l,metalnessMap:le,roughnessMap:We,anisotropy:Ne,anisotropyMap:ct,clearcoat:B,clearcoatMap:Zt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:ht,sheenColorMap:Rt,sheenRoughnessMap:$t,specularMap:Jt,specularColorMap:Ct,specularIntensityMap:J,transmission:xt,transmissionMap:D,thicknessMap:rt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Pr&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:ft,alphaHash:at,combine:S.combine,mapUv:jt&&T(S.map.channel),aoMapUv:oe&&T(S.aoMap.channel),lightMapUv:Ot&&T(S.lightMap.channel),bumpMapUv:Vt&&T(S.bumpMap.channel),normalMapUv:Ft&&T(S.normalMap.channel),displacementMapUv:fe&&T(S.displacementMap.channel),emissiveMapUv:Bt&&T(S.emissiveMap.channel),metalnessMapUv:le&&T(S.metalnessMap.channel),roughnessMapUv:We&&T(S.roughnessMap.channel),anisotropyMapUv:ct&&T(S.anisotropyMap.channel),clearcoatMapUv:Zt&&T(S.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&T(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&T(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&T(S.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&T(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&T(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&T(S.sheenRoughnessMap.channel),specularMapUv:Jt&&T(S.specularMap.channel),specularColorMapUv:Ct&&T(S.specularColorMap.channel),specularIntensityMapUv:J&&T(S.specularIntensityMap.channel),transmissionMapUv:D&&T(S.transmissionMap.channel),thicknessMapUv:rt&&T(S.thicknessMap.channel),alphaMapUv:_t&&T(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ft||Ne),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(jt||_t),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ut,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ui,flipSided:S.side===bi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Et)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qt.vertexUv1s=d.has(1),Qt.vertexUv2s=d.has(2),Qt.vertexUv3s=d.has(3),d.clear(),Qt}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(I(M,S),P(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function I(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function P(S,M){h.disableAll(),M.supportsVertexTextures&&h.enable(0),M.instancing&&h.enable(1),M.instancingColor&&h.enable(2),M.instancingMorph&&h.enable(3),M.matcap&&h.enable(4),M.envMap&&h.enable(5),M.normalMapObjectSpace&&h.enable(6),M.normalMapTangentSpace&&h.enable(7),M.clearcoat&&h.enable(8),M.iridescence&&h.enable(9),M.alphaTest&&h.enable(10),M.vertexColors&&h.enable(11),M.vertexAlphas&&h.enable(12),M.vertexUv1s&&h.enable(13),M.vertexUv2s&&h.enable(14),M.vertexUv3s&&h.enable(15),M.vertexTangents&&h.enable(16),M.anisotropy&&h.enable(17),M.alphaHash&&h.enable(18),M.batching&&h.enable(19),M.dispersion&&h.enable(20),M.batchingColor&&h.enable(21),M.gradientMap&&h.enable(22),S.push(h.mask),h.disableAll(),M.fog&&h.enable(0),M.useFog&&h.enable(1),M.flatShading&&h.enable(2),M.logarithmicDepthBuffer&&h.enable(3),M.reversedDepthBuffer&&h.enable(4),M.skinning&&h.enable(5),M.morphTargets&&h.enable(6),M.morphNormals&&h.enable(7),M.morphColors&&h.enable(8),M.premultipliedAlpha&&h.enable(9),M.shadowMapEnabled&&h.enable(10),M.doubleSided&&h.enable(11),M.flipSided&&h.enable(12),M.useDepthPacking&&h.enable(13),M.dithering&&h.enable(14),M.transmission&&h.enable(15),M.sheen&&h.enable(16),M.opaque&&h.enable(17),M.pointsUvs&&h.enable(18),M.decodeVideoTexture&&h.enable(19),M.decodeVideoTextureEmissive&&h.enable(20),M.alphaToCoverage&&h.enable(21),S.push(h.mask)}function w(S){let M=b[S.type],C;if(M){let z=xn[M];C=dm.clone(z.uniforms)}else C=S.uniforms;return C}function O(S,M){let C;for(let z=0,Z=p.length;z<Z;z++){let F=p[z];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Vb(n,M,S,s),p.push(C)),C}function k(S){if(--S.usedTimes===0){let M=p.indexOf(S);p[M]=p[p.length-1],p.pop(),S.destroy()}}function U(S){u.remove(S)}function V(){u.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:O,releaseProgram:k,releaseShaderCache:U,programs:p,dispose:V}}function qb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let h=n.get(c);return h===void 0&&(h={},n.set(c,h)),h}function r(c){n.delete(c)}function o(c,h,u){n.get(c)[h]=u}function s(){n=new WeakMap}return{has:t,get:e,remove:r,update:o,dispose:s}}function Xb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bm(){let n=[],t=0,e=[],r=[],o=[];function s(){t=0,e.length=0,r.length=0,o.length=0}function c(m,x,_,b,T,y){let g=n[t];return g===void 0?(g={id:m.id,object:m,geometry:x,material:_,groupOrder:b,renderOrder:m.renderOrder,z:T,group:y},n[t]=g):(g.id=m.id,g.object=m,g.geometry=x,g.material=_,g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=T,g.group=y),t++,g}function h(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.push(g):_.transparent===!0?o.push(g):e.push(g)}function u(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.unshift(g):_.transparent===!0?o.unshift(g):e.unshift(g)}function d(m,x){e.length>1&&e.sort(m||Xb),r.length>1&&r.sort(x||Fm),o.length>1&&o.sort(x||Fm)}function p(){for(let m=t,x=n.length;m<x;m++){let _=n[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:r,transparent:o,init:s,push:h,unshift:u,finish:p,sort:d}}function Zb(){let n=new WeakMap;function t(r,o){let s=n.get(r),c;return s===void 0?(c=new Bm,n.set(r,[c])):o>=s.length?(c=new Bm,s.push(c)):c=s[o],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new ge};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function Jb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Kb=0;function jb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $b(n){let t=new Yb,e=Jb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new nt);let o=new nt,s=new ze,c=new ze;function h(d){let p=0,m=0,x=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let _=0,b=0,T=0,y=0,g=0,I=0,P=0,w=0,O=0,k=0,U=0;d.sort(jb);for(let S=0,M=d.length;S<M;S++){let C=d[S],z=C.color,Z=C.intensity,F=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)p+=z.r*Z,m+=z.g*Z,x+=z.b*Z;else if(C.isLightProbe){for(let N=0;N<9;N++)r.probe[N].addScaledVector(C.sh.coefficients[N],Z);U++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.directionalShadow[_]=G,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=C.shadow.matrix,I++}r.directional[_]=N,_++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(z).multiplyScalar(Z),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,r.spot[T]=N;let j=C.shadow;if(C.map&&(r.spotLightMap[O]=C.map,O++,j.updateMatrices(C),C.castShadow&&k++),r.spotLightMatrix[T]=j.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.spotShadow[T]=G,r.spotShadowMap[T]=W,w++}T++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(z).multiplyScalar(Z),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),r.rectArea[y]=N,y++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,r.pointShadow[b]=G,r.pointShadowMap[b]=W,r.pointShadowMatrix[b]=C.shadow.matrix,P++}r.point[b]=N,b++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(Z),N.groundColor.copy(C.groundColor).multiplyScalar(Z),r.hemi[g]=N,g++}}y>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=x;let V=r.hash;(V.directionalLength!==_||V.pointLength!==b||V.spotLength!==T||V.rectAreaLength!==y||V.hemiLength!==g||V.numDirectionalShadows!==I||V.numPointShadows!==P||V.numSpotShadows!==w||V.numSpotMaps!==O||V.numLightProbes!==U)&&(r.directional.length=_,r.spot.length=T,r.rectArea.length=y,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=w+O-k,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=U,V.directionalLength=_,V.pointLength=b,V.spotLength=T,V.rectAreaLength=y,V.hemiLength=g,V.numDirectionalShadows=I,V.numPointShadows=P,V.numSpotShadows=w,V.numSpotMaps=O,V.numLightProbes=U,r.version=Kb++)}function u(d,p){let m=0,x=0,_=0,b=0,T=0,y=p.matrixWorldInverse;for(let g=0,I=d.length;g<I;g++){let P=d[g];if(P.isDirectionalLight){let w=r.directional[m];w.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(y),m++}else if(P.isSpotLight){let w=r.spot[_];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(y),_++}else if(P.isRectAreaLight){let w=r.rectArea[b];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),c.identity(),s.copy(P.matrixWorld),s.premultiply(y),c.extractRotation(s),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),b++}else if(P.isPointLight){let w=r.point[x];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){let w=r.hemi[T];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(y),T++}}}return{setup:h,setupView:u,state:r}}function zm(n){let t=new $b(n),e=[],r=[];function o(p){d.camera=p,e.length=0,r.length=0}function s(p){e.push(p)}function c(p){r.push(p)}function h(){t.setup(e)}function u(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:u,pushLight:s,pushShadow:c}}function Qb(n){let t=new WeakMap;function e(o,s=0){let c=t.get(o),h;return c===void 0?(h=new zm(n),t.set(o,[h])):s>=c.length?(h=new zm(n),c.push(h)):h=c[s],h}function r(){t=new WeakMap}return{get:e,dispose:r}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`;function i1(n,t,e){let r=new Ma,o=new se,s=new se,c=new Ye,h=new Js({depthPacking:tm}),u=new Ks,d={},p=e.maxTextureSize,m={[Nn]:bi,[bi]:Nn,[ui]:ui},x=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let b=new Ti;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ii(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let g=this.type;this.render=function(k,U,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(zn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=g!==mn&&this.type===mn,F=g===mn&&this.type!==mn;for(let W=0,N=k.length;W<N;W++){let j=k[W],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);let tt=G.getFrameExtents();if(o.multiply(tt),s.copy(G.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(s.x=Math.floor(p/tt.x),o.x=s.x*tt.x,G.mapSize.x=s.x),o.y>p&&(s.y=Math.floor(p/tt.y),o.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||Z===!0||F===!0){let wt=this.type!==mn?{minFilter:Bi,magFilter:Bi}:{};G.map!==null&&G.map.dispose(),G.map=new pn(o.x,o.y,wt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let mt=G.getViewportCount();for(let wt=0;wt<mt;wt++){let Pt=G.getViewport(wt);c.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),z.viewport(c),G.updateMatrices(j,wt),r=G.getFrustum(),w(U,V,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===mn&&I(G,V),G.needsUpdate=!1}g=this.type,y.needsUpdate=!1,n.setRenderTarget(S,M,C)};function I(k,U){let V=t.update(T);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,_.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new pn(o.x,o.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(U,null,V,x,T,null),_.uniforms.shadow_pass.value=k.mapPass.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(U,null,V,_,T,null)}function P(k,U,V,S){let M=null,C=V.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(C!==void 0)M=C;else if(M=V.isPointLight===!0?u:h,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let z=M.uuid,Z=U.uuid,F=d[z];F===void 0&&(F={},d[z]=F);let W=F[Z];W===void 0&&(W=M.clone(),F[Z]=W,U.addEventListener("dispose",O)),M=W}if(M.visible=U.visible,M.wireframe=U.wireframe,S===mn?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:m[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=V}return M}function w(k,U,V,S,M){if(k.visible===!1)return;if(k.layers.test(U.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===mn)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,k.matrixWorld);let Z=t.update(k),F=k.material;if(Array.isArray(F)){let W=Z.groups;for(let N=0,j=W.length;N<j;N++){let G=W[N],tt=F[G.materialIndex];if(tt&&tt.visible){let mt=P(k,tt,S,M);k.onBeforeShadow(n,k,U,V,Z,mt,G),n.renderBufferDirect(V,null,Z,mt,k,G),k.onAfterShadow(n,k,U,V,Z,mt,G)}}}else if(F.visible){let W=P(k,F,S,M);k.onBeforeShadow(n,k,U,V,Z,W,null),n.renderBufferDirect(V,null,Z,W,k,null),k.onAfterShadow(n,k,U,V,Z,W,null)}}let z=k.children;for(let Z=0,F=z.length;Z<F;Z++)w(z[Z],U,V,S,M)}function O(k){k.target.removeEventListener("dispose",O);for(let V in d){let S=d[V],M=k.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var n1={[sl]:ll,[cl]:dl,[hl]:fl,[Rr]:ul,[ll]:sl,[dl]:cl,[fl]:hl,[ul]:Rr};function r1(n,t){function e(){let D=!1,rt=new Ye,dt=null,_t=new Ye(0,0,0,0);return{setMask:function(ft){dt!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),dt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,at,vt,zt,Qt){Qt===!0&&(ft*=zt,at*=zt,vt*=zt),rt.set(ft,at,vt,zt),_t.equals(rt)===!1&&(n.clearColor(ft,at,vt,zt),_t.copy(rt))},reset:function(){D=!1,dt=null,_t.set(-1,0,0,0)}}}function r(){let D=!1,rt=!1,dt=null,_t=null,ft=null;return{setReversed:function(at){if(rt!==at){let vt=t.get("EXT_clip_control");at?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),rt=at;let zt=ft;ft=null,this.setClear(zt)}},getReversed:function(){return rt},setTest:function(at){at?it(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(at){dt!==at&&!D&&(n.depthMask(at),dt=at)},setFunc:function(at){if(rt&&(at=n1[at]),_t!==at){switch(at){case sl:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=at}},setLocked:function(at){D=at},setClear:function(at){ft!==at&&(rt&&(at=1-at),n.clearDepth(at),ft=at)},reset:function(){D=!1,dt=null,_t=null,ft=null,rt=!1}}}function o(){let D=!1,rt=null,dt=null,_t=null,ft=null,at=null,vt=null,zt=null,Qt=null;return{setTest:function(ce){D||(ce?it(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!D&&(n.stencilMask(ce),rt=ce)},setFunc:function(ce,Ie,ti){(dt!==ce||_t!==Ie||ft!==ti)&&(n.stencilFunc(ce,Ie,ti),dt=ce,_t=Ie,ft=ti)},setOp:function(ce,Ie,ti){(at!==ce||vt!==Ie||zt!==ti)&&(n.stencilOp(ce,Ie,ti),at=ce,vt=Ie,zt=ti)},setLocked:function(ce){D=ce},setClear:function(ce){Qt!==ce&&(n.clearStencil(ce),Qt=ce)},reset:function(){D=!1,rt=null,dt=null,_t=null,ft=null,at=null,vt=null,zt=null,Qt=null}}}let s=new e,c=new r,h=new o,u=new WeakMap,d=new WeakMap,p={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,U=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,j=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=j>=2);let tt=null,mt={},wt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Dt=new Ye().fromArray(wt),St=new Ye().fromArray(Pt);function Xt(D,rt,dt,_t){let ft=new Uint8Array(4),at=n.createTexture();n.bindTexture(D,at),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<dt;vt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(rt+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return at}let X={};X[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),c.setClear(1),h.setClear(0),it(n.DEPTH_TEST),c.setFunc(Rr),Vt(!1),Ft(Oh),it(n.CULL_FACE),oe(zn);function it(D){p[D]!==!0&&(n.enable(D),p[D]=!0)}function ut(D){p[D]!==!1&&(n.disable(D),p[D]=!1)}function Mt(D,rt){return m[D]!==rt?(n.bindFramebuffer(D,rt),m[D]=rt,D===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(D,rt){let dt=_,_t=!1;if(D){dt=x.get(rt),dt===void 0&&(dt=[],x.set(rt,dt));let ft=D.textures;if(dt.length!==ft.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,vt=ft.length;at<vt;at++)dt[at]=n.COLOR_ATTACHMENT0+at;dt.length=ft.length,_t=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(dt)}function jt(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let me={[nr]:n.FUNC_ADD,[Ap]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};me[Cp]=n.MIN,me[Pp]=n.MAX;let H={[Rp]:n.ZERO,[Lp]:n.ONE,[Ip]:n.SRC_COLOR,[Bs]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Dp]:n.ONE_MINUS_SRC_COLOR,[zs]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[zp]:n.ONE_MINUS_CONSTANT_COLOR,[Hp]:n.CONSTANT_ALPHA,[Vp]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(D,rt,dt,_t,ft,at,vt,zt,Qt,ce){if(D===zn){T===!0&&(ut(n.BLEND),T=!1);return}if(T===!1&&(it(n.BLEND),T=!0),D!==Tp){if(D!==y||ce!==S){if((g!==nr||w!==nr)&&(n.blendEquation(n.FUNC_ADD),g=nr,w=nr),ce)switch(D){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}I=null,P=null,O=null,k=null,U.set(0,0,0),V=0,y=D,S=ce}return}ft=ft||rt,at=at||dt,vt=vt||_t,(rt!==g||ft!==w)&&(n.blendEquationSeparate(me[rt],me[ft]),g=rt,w=ft),(dt!==I||_t!==P||at!==O||vt!==k)&&(n.blendFuncSeparate(H[dt],H[_t],H[at],H[vt]),I=dt,P=_t,O=at,k=vt),(zt.equals(U)===!1||Qt!==V)&&(n.blendColor(zt.r,zt.g,zt.b,Qt),U.copy(zt),V=Qt),y=D,S=!1}function Ot(D,rt){D.side===ui?ut(n.CULL_FACE):it(n.CULL_FACE);let dt=D.side===bi;rt&&(dt=!dt),Vt(dt),D.blending===Pr&&D.transparent===!1?oe(zn):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),s.setMask(D.colorWrite);let _t=D.stencilWrite;h.setTest(_t),_t&&(h.setMask(D.stencilWriteMask),h.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),h.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Ft(D){D!==wp?(it(n.CULL_FACE),D!==C&&(D===Oh?n.cullFace(n.BACK):D===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),C=D}function fe(D){D!==z&&(N&&n.lineWidth(D),z=D)}function Bt(D,rt,dt){D?(it(n.POLYGON_OFFSET_FILL),(Z!==rt||F!==dt)&&(n.polygonOffset(rt,dt),Z=rt,F=dt)):ut(n.POLYGON_OFFSET_FILL)}function le(D){D?it(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function We(D){D===void 0&&(D=n.TEXTURE0+W-1),tt!==D&&(n.activeTexture(D),tt=D)}function Ne(D,rt,dt){dt===void 0&&(tt===null?dt=n.TEXTURE0+W-1:dt=tt);let _t=mt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},mt[dt]=_t),(_t.type!==D||_t.texture!==rt)&&(tt!==dt&&(n.activeTexture(dt),tt=dt),n.bindTexture(D,rt||X[D]),_t.type=D,_t.texture=rt)}function B(){let D=mt[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){Dt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Dt.copy(D))}function $t(D){St.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function Jt(D,rt){let dt=d.get(rt);dt===void 0&&(dt=new WeakMap,d.set(rt,dt));let _t=dt.get(D);_t===void 0&&(_t=n.getUniformBlockIndex(rt,D.name),dt.set(D,_t))}function Ct(D,rt){let _t=d.get(rt).get(D);u.get(rt)!==_t&&(n.uniformBlockBinding(rt,_t,D.__bindingPointIndex),u.set(rt,_t))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},tt=null,mt={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,U=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,Dt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),s.reset(),c.reset(),h.reset()}return{buffers:{color:s,depth:c,stencil:h},enable:it,disable:ut,bindFramebuffer:Mt,drawBuffers:Et,useProgram:jt,setBlending:oe,setMaterial:Ot,setFlipSided:Vt,setCullFace:Ft,setLineWidth:fe,setPolygonOffset:Bt,setScissorTest:le,activeTexture:We,bindTexture:Ne,unbindTexture:B,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:yt,updateUBOMapping:Jt,uniformBlockBinding:Ct,texStorage2D:Tt,texStorage3D:Gt,texSubImage2D:ht,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Zt,scissor:Rt,viewport:$t,reset:J}}function a1(n,t,e,r,o,s,c){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new se,p=new WeakMap,m,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(B,E){return _?new OffscreenCanvas(B,E):so("canvas")}function T(B,E,et){let ht=1,xt=Ne(B);if((xt.width>et||xt.height>et)&&(ht=et/Math.max(xt.width,xt.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ct=Math.floor(ht*xt.width),Zt=Math.floor(ht*xt.height);m===void 0&&(m=b(ct,Zt));let Tt=E?b(ct,Zt):m;return Tt.width=ct,Tt.height=Zt,Tt.getContext("2d").drawImage(B,0,0,ct,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ct+"x"+Zt+")."),Tt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function y(B){return B.generateMipmaps}function g(B){n.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(B,E,et,ht,xt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ct=E;if(E===n.RED&&(et===n.FLOAT&&(ct=n.R32F),et===n.HALF_FLOAT&&(ct=n.R16F),et===n.UNSIGNED_BYTE&&(ct=n.R8)),E===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.R8UI),et===n.UNSIGNED_SHORT&&(ct=n.R16UI),et===n.UNSIGNED_INT&&(ct=n.R32UI),et===n.BYTE&&(ct=n.R8I),et===n.SHORT&&(ct=n.R16I),et===n.INT&&(ct=n.R32I)),E===n.RG&&(et===n.FLOAT&&(ct=n.RG32F),et===n.HALF_FLOAT&&(ct=n.RG16F),et===n.UNSIGNED_BYTE&&(ct=n.RG8)),E===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RG8UI),et===n.UNSIGNED_SHORT&&(ct=n.RG16UI),et===n.UNSIGNED_INT&&(ct=n.RG32UI),et===n.BYTE&&(ct=n.RG8I),et===n.SHORT&&(ct=n.RG16I),et===n.INT&&(ct=n.RG32I)),E===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),et===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),et===n.UNSIGNED_INT&&(ct=n.RGB32UI),et===n.BYTE&&(ct=n.RGB8I),et===n.SHORT&&(ct=n.RGB16I),et===n.INT&&(ct=n.RGB32I)),E===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),et===n.UNSIGNED_INT&&(ct=n.RGBA32UI),et===n.BYTE&&(ct=n.RGBA8I),et===n.SHORT&&(ct=n.RGBA16I),et===n.INT&&(ct=n.RGBA32I)),E===n.RGB&&(et===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),E===n.RGBA){let Zt=xt?ao:Se.getTransfer(ht);et===n.FLOAT&&(ct=n.RGBA32F),et===n.HALF_FLOAT&&(ct=n.RGBA16F),et===n.UNSIGNED_BYTE&&(ct=Zt===Ee?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(B,E){let et;return B?E===null||E===ur||E===Ca?et=n.DEPTH24_STENCIL8:E===gn?et=n.DEPTH32F_STENCIL8:E===Aa&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ur||E===Ca?et=n.DEPTH_COMPONENT24:E===gn?et=n.DEPTH_COMPONENT32F:E===Aa&&(et=n.DEPTH_COMPONENT16),et}function O(B,E){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==Bi&&B.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function k(B){let E=B.target;E.removeEventListener("dispose",k),V(E),E.isVideoTexture&&p.delete(E)}function U(B){let E=B.target;E.removeEventListener("dispose",U),M(E)}function V(B){let E=r.get(B);if(E.__webglInit===void 0)return;let et=B.source,ht=x.get(et);if(ht){let xt=ht[E.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&S(B),Object.keys(ht).length===0&&x.delete(et)}r.remove(B)}function S(B){let E=r.get(B);n.deleteTexture(E.__webglTexture);let et=B.source,ht=x.get(et);delete ht[E.__cacheKey],c.memory.textures--}function M(B){let E=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let xt=0;xt<E.__webglFramebuffer[ht].length;xt++)n.deleteFramebuffer(E.__webglFramebuffer[ht][xt]);else n.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[ht]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=B.textures;for(let ht=0,xt=et.length;ht<xt;ht++){let ct=r.get(et[ht]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),c.memory.textures--),r.remove(et[ht])}r.remove(B)}let C=0;function z(){C=0}function Z(){let B=C;return B>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+o.maxTextures),C+=1,B}function F(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function W(B,E){let et=r.get(B);if(B.isVideoTexture&&le(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let ht=B.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(et,B,E);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+E)}function N(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+E)}function j(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+E)}function G(B,E){let et=r.get(B);if(B.version>0&&et.__version!==B.version){it(et,B,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+E)}let tt={[Hs]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Vs]:n.MIRRORED_REPEAT},mt={[Bi]:n.NEAREST,[$p]:n.NEAREST_MIPMAP_NEAREST,[Ro]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},wt={[im]:n.NEVER,[lm]:n.ALWAYS,[nm]:n.LESS,[Jh]:n.LEQUAL,[rm]:n.EQUAL,[sm]:n.GEQUAL,[am]:n.GREATER,[om]:n.NOTEQUAL};function Pt(B,E){if(E.type===gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===xl||E.magFilter===Ro||E.magFilter===hr||E.minFilter===tn||E.minFilter===xl||E.minFilter===Ro||E.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,tt[E.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,tt[E.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,tt[E.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,mt[E.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,mt[E.minFilter]),E.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bi||E.minFilter!==Ro&&E.minFilter!==hr||E.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(B,E){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",k));let ht=E.source,xt=x.get(ht);xt===void 0&&(xt={},x.set(ht,xt));let ct=F(E);if(ct!==B.__cacheKey){xt[ct]===void 0&&(xt[ct]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,et=!0),xt[ct].usedTimes++;let Zt=xt[B.__cacheKey];Zt!==void 0&&(xt[B.__cacheKey].usedTimes--,Zt.usedTimes===0&&S(E)),B.__cacheKey=ct,B.__webglTexture=xt[ct].texture}return et}function St(B,E,et){return Math.floor(Math.floor(B/et)/E)}function Xt(B,E,et,ht){let ct=B.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,et,ht,E.data);else{ct.sort((yt,Rt)=>yt.start-Rt.start);let Zt=0;for(let yt=1;yt<ct.length;yt++){let Rt=ct[Zt],$t=ct[yt],Jt=Rt.start+Rt.count,Ct=St($t.start,E.width,4),J=St(Rt.start,E.width,4);$t.start<=Jt+1&&Ct===J&&St($t.start+$t.count-1,E.width,4)===Ct?Rt.count=Math.max(Rt.count,$t.start+$t.count-Rt.start):(++Zt,ct[Zt]=$t)}ct.length=Zt+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Rt=ct.length;yt<Rt;yt++){let $t=ct[yt],Jt=Math.floor($t.start/4),Ct=Math.ceil($t.count/4),J=Jt%E.width,D=Math.floor(Jt/E.width),rt=Ct,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,J,D,rt,dt,et,ht,E.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Wt)}}function X(B,E,et){let ht=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=n.TEXTURE_3D);let xt=Dt(B,E),ct=E.source;e.bindTexture(ht,B.__webglTexture,n.TEXTURE0+et);let Zt=r.get(ct);if(ct.version!==Zt.__version||xt===!0){e.activeTexture(n.TEXTURE0+et);let Tt=Se.getPrimaries(Se.workingColorSpace),Gt=E.colorSpace===Vn?null:Se.getPrimaries(E.colorSpace),Wt=E.colorSpace===Vn||Tt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=T(E.image,!1,o.maxTextureSize);yt=We(E,yt);let Rt=s.convert(E.format,E.colorSpace),$t=s.convert(E.type),Jt=P(E.internalFormat,Rt,$t,E.colorSpace,E.isVideoTexture);Pt(ht,E);let Ct,J=E.mipmaps,D=E.isVideoTexture!==!0,rt=Zt.__version===void 0||xt===!0,dt=ct.dataReady,_t=O(E,yt);if(E.isDepthTexture)Jt=w(E.format===Pa,E.type),rt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Jt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,$t,null));else if(E.isDataTexture)if(J.length>0){D&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let ft=0,at=J.length;ft<at;ft++)Ct=J[ft],D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Jt,Ct.width,Ct.height,0,Rt,$t,Ct.data);E.generateMipmaps=!1}else D?(rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,yt.width,yt.height),dt&&Xt(E,yt,Rt,$t)):e.texImage2D(n.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Rt,$t,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Jt,J[0].width,J[0].height,yt.depth);for(let ft=0,at=J.length;ft<at;ft++)if(Ct=J[ft],E.format!==Vi)if(Rt!==null)if(D){if(dt)if(E.layerUpdates.size>0){let vt=nu(Ct.width,Ct.height,E.format,E.type);for(let zt of E.layerUpdates){let Qt=Ct.data.subarray(zt*vt/Ct.data.BYTES_PER_ELEMENT,(zt+1)*vt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,zt,Ct.width,Ct.height,1,Rt,Qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,yt.depth,Rt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Jt,Ct.width,Ct.height,yt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,yt.depth,Rt,$t,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Jt,Ct.width,Ct.height,yt.depth,0,Rt,$t,Ct.data)}else{D&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let ft=0,at=J.length;ft<at;ft++)Ct=J[ft],E.format!==Vi?Rt!==null?D?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Jt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Jt,Ct.width,Ct.height,0,Rt,$t,Ct.data)}else if(E.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Jt,yt.width,yt.height,yt.depth),dt)if(E.layerUpdates.size>0){let ft=nu(yt.width,yt.height,E.format,E.type);for(let at of E.layerUpdates){let vt=yt.data.subarray(at*ft/yt.data.BYTES_PER_ELEMENT,(at+1)*ft/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,yt.width,yt.height,1,Rt,$t,vt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Rt,$t,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,Rt,$t,yt.data);else if(E.isData3DTexture)D?(rt&&e.texStorage3D(n.TEXTURE_3D,_t,Jt,yt.width,yt.height,yt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Rt,$t,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,Rt,$t,yt.data);else if(E.isFramebufferTexture){if(rt)if(D)e.texStorage2D(n.TEXTURE_2D,_t,Jt,yt.width,yt.height);else{let ft=yt.width,at=yt.height;for(let vt=0;vt<_t;vt++)e.texImage2D(n.TEXTURE_2D,vt,Jt,ft,at,0,Rt,$t,null),ft>>=1,at>>=1}}else if(J.length>0){if(D&&rt){let ft=Ne(J[0]);e.texStorage2D(n.TEXTURE_2D,_t,Jt,ft.width,ft.height)}for(let ft=0,at=J.length;ft<at;ft++)Ct=J[ft],D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Rt,$t,Ct):e.texImage2D(n.TEXTURE_2D,ft,Jt,Rt,$t,Ct);E.generateMipmaps=!1}else if(D){if(rt){let ft=Ne(yt);e.texStorage2D(n.TEXTURE_2D,_t,Jt,ft.width,ft.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,$t,yt)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Rt,$t,yt);y(E)&&g(ht),Zt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function it(B,E,et){if(E.image.length!==6)return;let ht=Dt(B,E),xt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+et);let ct=r.get(xt);if(xt.version!==ct.__version||ht===!0){e.activeTexture(n.TEXTURE0+et);let Zt=Se.getPrimaries(Se.workingColorSpace),Tt=E.colorSpace===Vn?null:Se.getPrimaries(E.colorSpace),Gt=E.colorSpace===Vn||Zt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let at=0;at<6;at++)!Wt&&!yt?Rt[at]=T(E.image[at],!0,o.maxCubemapSize):Rt[at]=yt?E.image[at].image:E.image[at],Rt[at]=We(E,Rt[at]);let $t=Rt[0],Jt=s.convert(E.format,E.colorSpace),Ct=s.convert(E.type),J=P(E.internalFormat,Jt,Ct,E.colorSpace),D=E.isVideoTexture!==!0,rt=ct.__version===void 0||ht===!0,dt=xt.dataReady,_t=O(E,$t);Pt(n.TEXTURE_CUBE_MAP,E);let ft;if(Wt){D&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,J,$t.width,$t.height);for(let at=0;at<6;at++){ft=Rt[at].mipmaps;for(let vt=0;vt<ft.length;vt++){let zt=ft[vt];E.format!==Vi?Jt!==null?D?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,zt.width,zt.height,Jt,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,J,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,zt.width,zt.height,Jt,Ct,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,J,zt.width,zt.height,0,Jt,Ct,zt.data)}}}else{if(ft=E.mipmaps,D&&rt){ft.length>0&&_t++;let at=Ne(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,J,at.width,at.height)}for(let at=0;at<6;at++)if(yt){D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Rt[at].width,Rt[at].height,Jt,Ct,Rt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,J,Rt[at].width,Rt[at].height,0,Jt,Ct,Rt[at].data);for(let vt=0;vt<ft.length;vt++){let Qt=ft[vt].image[at].image;D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Qt.width,Qt.height,Jt,Ct,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,J,Qt.width,Qt.height,0,Jt,Ct,Qt.data)}}else{D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Jt,Ct,Rt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,J,Jt,Ct,Rt[at]);for(let vt=0;vt<ft.length;vt++){let zt=ft[vt];D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Jt,Ct,zt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,J,Jt,Ct,zt.image[at])}}}y(E)&&g(n.TEXTURE_CUBE_MAP),ct.__version=xt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function ut(B,E,et,ht,xt,ct){let Zt=s.convert(et.format,et.colorSpace),Tt=s.convert(et.type),Gt=P(et.internalFormat,Zt,Tt,et.colorSpace),Wt=r.get(E),yt=r.get(et);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){let Rt=Math.max(1,E.width>>ct),$t=Math.max(1,E.height>>ct);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,ct,Gt,Rt,$t,E.depth,0,Zt,Tt,null):e.texImage2D(xt,ct,Gt,Rt,$t,0,Zt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Bt(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,xt,yt.__webglTexture,0,fe(E)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,xt,yt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(B,E,et){if(n.bindRenderbuffer(n.RENDERBUFFER,B),E.depthBuffer){let ht=E.depthTexture,xt=ht&&ht.isDepthTexture?ht.type:null,ct=w(E.stencilBuffer,xt),Zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=fe(E);Bt(E)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ct,E.width,E.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ct,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ct,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,B)}else{let ht=E.textures;for(let xt=0;xt<ht.length;xt++){let ct=ht[xt],Zt=s.convert(ct.format,ct.colorSpace),Tt=s.convert(ct.type),Gt=P(ct.internalFormat,Zt,Tt,ct.colorSpace),Wt=fe(E);et&&Bt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Gt,E.width,E.height):Bt(E)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,Gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=r.get(E.depthTexture);ht.__renderTarget=E,(!ht.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let xt=ht.__webglTexture,ct=fe(E);if(E.depthTexture.format===ma)Bt(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0);else if(E.depthTexture.format===Pa)Bt(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function jt(B){let E=r.get(B),et=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let ht=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let xt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",xt)};ht.addEventListener("dispose",xt),E.__depthDisposeCallback=xt}E.__boundDepthTexture=ht}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let ht=B.texture.mipmaps;ht&&ht.length>0?Et(E.__webglFramebuffer[0],B):Et(E.__webglFramebuffer,B)}else if(et){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=n.createRenderbuffer(),Mt(E.__webglDepthbuffer[ht],B,!1);else{let xt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ct)}}else{let ht=B.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Mt(E.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(B,E,et){let ht=r.get(B);E!==void 0&&ut(ht.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&jt(B)}function H(B){let E=B.texture,et=r.get(B),ht=r.get(E);B.addEventListener("dispose",U);let xt=B.textures,ct=B.isWebGLCubeRenderTarget===!0,Zt=xt.length>1;if(Zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=E.version,c.memory.textures++),ct){et.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Tt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)et.__webglFramebuffer[Tt][Gt]=n.createFramebuffer()}else et.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)et.__webglFramebuffer[Tt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=r.get(xt[Tt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),c.memory.textures++)}if(B.samples>0&&Bt(B)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Tt=0;Tt<xt.length;Tt++){let Gt=xt[Tt];et.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt]);let Wt=s.convert(Gt.format,Gt.colorSpace),yt=s.convert(Gt.type),Rt=P(Gt.internalFormat,Wt,yt,Gt.colorSpace,B.isXRRenderTarget===!0),$t=fe(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Rt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ut(et.__webglFramebuffer[Tt][Gt],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Gt);else ut(et.__webglFramebuffer[Tt],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);y(E)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=xt[Tt],yt=r.get(Wt),Rt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Rt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,yt.__webglTexture),Pt(Rt,Wt),ut(et.__webglFramebuffer,B,Wt,n.COLOR_ATTACHMENT0+Tt,Rt,0),y(Wt)&&g(Rt)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ht.__webglTexture),Pt(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ut(et.__webglFramebuffer[Gt],B,E,n.COLOR_ATTACHMENT0,Tt,Gt);else ut(et.__webglFramebuffer,B,E,n.COLOR_ATTACHMENT0,Tt,0);y(E)&&g(Tt),e.unbindTexture()}B.depthBuffer&&jt(B)}function oe(B){let E=B.textures;for(let et=0,ht=E.length;et<ht;et++){let xt=E[et];if(y(xt)){let ct=I(B),Zt=r.get(xt).__webglTexture;e.bindTexture(ct,Zt),g(ct),e.unbindTexture()}}}let Ot=[],Vt=[];function Ft(B){if(B.samples>0){if(Bt(B)===!1){let E=B.textures,et=B.width,ht=B.height,xt=n.COLOR_BUFFER_BIT,ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=r.get(B),Tt=E.length>1;if(Tt)for(let Wt=0;Wt<E.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Gt=B.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,et,ht,0,0,et,ht,xt,n.NEAREST),u===!0&&(Ot.length=0,Vt.length=0,Ot.push(n.COLOR_ATTACHMENT0+Wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ot.push(ct),Vt.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Wt=0;Wt<E.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&u){let E=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function fe(B){return Math.min(o.maxSamples,B.samples)}function Bt(B){let E=r.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(B){let E=c.render.frame;p.get(B)!==E&&(p.set(B,E),B.update())}function We(B,E){let et=B.colorSpace,ht=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Lr&&et!==Vn&&(Se.getTransfer(et)===Ee?(ht!==Vi||xt!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function Ne(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(d.width=B.naturalWidth||B.width,d.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(d.width=B.displayWidth,d.height=B.displayHeight):(d.width=B.width,d.height=B.height),d}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=me,this.setupRenderTarget=H,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Bt}function o1(n,t){function e(r,o=Vn){let s,c=Se.getTransfer(o);if(r===nn)return n.UNSIGNED_BYTE;if(r===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hh)return n.BYTE;if(r===Vh)return n.SHORT;if(r===Aa)return n.UNSIGNED_SHORT;if(r===_l)return n.INT;if(r===ur)return n.UNSIGNED_INT;if(r===gn)return n.FLOAT;if(r===Ea)return n.HALF_FLOAT;if(r===qh)return n.ALPHA;if(r===Xh)return n.RGB;if(r===Vi)return n.RGBA;if(r===ma)return n.DEPTH_COMPONENT;if(r===Pa)return n.DEPTH_STENCIL;if(r===Zh)return n.RED;if(r===bl)return n.RED_INTEGER;if(r===Yh)return n.RG;if(r===wl)return n.RG_INTEGER;if(r===Ml)return n.RGBA_INTEGER;if(r===Lo||r===Io||r===Do||r===ko)if(c===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Do)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sl||r===Tl||r===Al||r===El)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===El)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cl||r===Pl||r===Rl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Cl||r===Pl)return c===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Rl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ll||r===Il||r===Dl||r===kl||r===Ol||r===Ul||r===Nl||r===Fl||r===Bl||r===zl||r===Hl||r===Vl||r===Gl||r===Wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Ll)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Il)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ol)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ul)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wl)return c===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ql||r===Xl||r===Zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===ql)return c===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yl||r===Jl||r===Kl||r===jl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ca?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new en({vertexShader:s1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new kr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends fn{constructor(t,e){super();let r=this,o=null,s=1,c=null,h="local-floor",u=1,d=null,p=null,m=null,x=null,_=null,b=null,T=typeof XRWebGLBinding<"u",y=new gu,g={},I=e.getContextAttributes(),P=null,w=null,O=[],k=[],U=new se,V=null,S=new Mi;S.viewport=new Ye;let M=new Mi;M.viewport=new Ye;let C=[S,M],z=new ol,Z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=O[X];return it===void 0&&(it=new wa,O[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=O[X];return it===void 0&&(it=new wa,O[X]=it),it.getGripSpace()},this.getHand=function(X){let it=O[X];return it===void 0&&(it=new wa,O[X]=it),it.getHandSpace()};function W(X){let it=k.indexOf(X.inputSource);if(it===-1)return;let ut=O[it];ut!==void 0&&(ut.update(X.inputSource,X.frame,d||c),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){o.removeEventListener("select",W),o.removeEventListener("selectstart",W),o.removeEventListener("selectend",W),o.removeEventListener("squeeze",W),o.removeEventListener("squeezestart",W),o.removeEventListener("squeezeend",W),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",j);for(let X=0;X<O.length;X++){let it=k[X];it!==null&&(k[X]=null,O[X].disconnect(it))}Z=null,F=null,y.reset();for(let X in g)delete g[X];t.setRenderTarget(P),_=null,x=null,m=null,o=null,w=null,Xt.stop(),r.isPresenting=!1,t.setPixelRatio(V),t.setSize(U.width,U.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(o,e)),m},this.getFrame=function(){return b},this.getSession=function(){return o},this.setSession=async function(X){if(o=X,o!==null){if(P=t.getRenderTarget(),o.addEventListener("select",W),o.addEventListener("selectstart",W),o.addEventListener("selectend",W),o.addEventListener("squeeze",W),o.addEventListener("squeezestart",W),o.addEventListener("squeezeend",W),o.addEventListener("end",N),o.addEventListener("inputsourceschange",j),I.xrCompatible!==!0&&await e.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(U),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Mt=null,Et=null;I.depth&&(Et=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=I.stencil?Pa:ma,Mt=I.stencil?Ca:ur);let jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};m=this.getBinding(),x=m.createProjectionLayer(jt),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),w=new pn(x.textureWidth,x.textureHeight,{format:Vi,type:nn,depthTexture:new xo(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{let ut={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(o,e,ut),o.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new pn(_.framebufferWidth,_.framebufferHeight,{format:Vi,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await o.requestReferenceSpace(h),Xt.setContext(o),Xt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(X){for(let it=0;it<X.removed.length;it++){let ut=X.removed[it],Mt=k.indexOf(ut);Mt>=0&&(k[Mt]=null,O[Mt].disconnect(ut))}for(let it=0;it<X.added.length;it++){let ut=X.added[it],Mt=k.indexOf(ut);if(Mt===-1){for(let jt=0;jt<O.length;jt++)if(jt>=k.length){k.push(ut),Mt=jt;break}else if(k[jt]===null){k[jt]=ut,Mt=jt;break}if(Mt===-1)break}let Et=O[Mt];Et&&Et.connect(ut)}}let G=new nt,tt=new nt;function mt(X,it,ut){G.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(ut.matrixWorld);let Mt=G.distanceTo(tt),Et=it.projectionMatrix.elements,jt=ut.projectionMatrix.elements,me=Et[14]/(Et[10]-1),H=Et[14]/(Et[10]+1),oe=(Et[9]+1)/Et[5],Ot=(Et[9]-1)/Et[5],Vt=(Et[8]-1)/Et[0],Ft=(jt[8]+1)/jt[0],fe=me*Vt,Bt=me*Ft,le=Mt/(-Vt+Ft),We=le*-Vt;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(We),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ne=me+le,B=H+le,E=fe-We,et=Bt+(Mt-We),ht=oe*H/B*Ne,xt=Ot*H/B*Ne;X.projectionMatrix.makePerspective(E,et,ht,xt,Ne,B),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(o===null)return;let it=X.near,ut=X.far;y.texture!==null&&(y.depthNear>0&&(it=y.depthNear),y.depthFar>0&&(ut=y.depthFar)),z.near=M.near=S.near=it,z.far=M.far=S.far=ut,(Z!==z.near||F!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),Z=z.near,F=z.far),z.layers.mask=X.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let Mt=X.parent,Et=z.cameras;wt(z,Mt);for(let jt=0;jt<Et.length;jt++)wt(Et[jt],Mt);Et.length===2?mt(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Pt(X,z,Mt)};function Pt(X,it,ut){ut===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ga*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&_===null))return u},this.setFoveation=function(X){u=X,x!==null&&(x.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(X){return g[X]};let Dt=null;function St(X,it){if(p=it.getViewerPose(d||c),b=it,p!==null){let ut=p.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let Mt=!1;ut.length!==z.cameras.length&&(z.cameras.length=0,Mt=!0);for(let H=0;H<ut.length;H++){let oe=ut[H],Ot=null;if(_!==null)Ot=_.getViewport(oe);else{let Ft=m.getViewSubImage(x,oe);Ot=Ft.viewport,H===0&&(t.setRenderTargetTextures(w,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(w))}let Vt=C[H];Vt===void 0&&(Vt=new Mi,Vt.layers.enable(H),Vt.viewport=new Ye,C[H]=Vt),Vt.matrix.fromArray(oe.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(oe.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),H===0&&(z.matrix.copy(Vt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Mt===!0&&z.cameras.push(Vt)}let Et=o.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){m=r.getBinding();let H=m.getDepthInformation(ut[0]);H&&H.isValid&&H.texture&&y.init(H,o.renderState)}if(Et&&Et.includes("camera-access")&&T){t.state.unbindTexture(),m=r.getBinding();for(let H=0;H<ut.length;H++){let oe=ut[H].camera;if(oe){let Ot=g[oe];Ot||(Ot=new _o,g[oe]=Ot);let Vt=m.getCameraImage(oe);Ot.sourceTexture=Vt}}}}for(let ut=0;ut<O.length;ut++){let Mt=k[ut],Et=O[ut];Mt!==null&&Et!==void 0&&Et.update(Mt,it,d||c)}Dt&&Dt(X,it),it.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:it}),b=null}let Xt=new Hm;Xt.setAnimationLoop(St),this.setAnimationLoop=function(X){Dt=X},this.dispose=function(){}}},Hr=new Hi,c1=new ze;function h1(n,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,tu(n)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function o(y,g,I,P,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),m(y,g)):g.isMeshPhongMaterial?(s(y,g),p(y,g)):g.isMeshStandardMaterial?(s(y,g),x(y,g),g.isMeshPhysicalMaterial&&_(y,g,w)):g.isMeshMatcapMaterial?(s(y,g),b(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),T(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(c(y,g),g.isLineDashedMaterial&&h(y,g)):g.isPointsMaterial?u(y,g,I,P):g.isSpriteMaterial?d(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===bi&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===bi&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let I=t.get(g),P=I.envMap,w=I.envMapRotation;P&&(y.envMap.value=P,Hr.copy(w),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),y.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Hr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function h(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function u(y,g,I,P){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*I,y.scale.value=P*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,I){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){let I=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function u1(n,t,e,r){let o={},s={},c=[],h=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(I,P){let w=P.program;r.uniformBlockBinding(I,w)}function d(I,P){let w=o[I.id];w===void 0&&(b(I),w=p(I),o[I.id]=w,I.addEventListener("dispose",y));let O=P.program;r.updateUBOMapping(I,O);let k=t.render.frame;s[I.id]!==k&&(x(I),s[I.id]=k)}function p(I){let P=m();I.__bindingPointIndex=P;let w=n.createBuffer(),O=I.__size,k=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,O,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,w),w}function m(){for(let I=0;I<h;I++)if(c.indexOf(I)===-1)return c.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){let P=o[I.id],w=I.uniforms,O=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let k=0,U=w.length;k<U;k++){let V=Array.isArray(w[k])?w[k]:[w[k]];for(let S=0,M=V.length;S<M;S++){let C=V[S];if(_(C,k,S,O)===!0){let z=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],F=0;for(let W=0;W<Z.length;W++){let N=Z[W],j=T(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,z+F,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(I,P,w,O){let k=I.value,U=P+"_"+w;if(O[U]===void 0)return typeof k=="number"||typeof k=="boolean"?O[U]=k:O[U]=k.clone(),!0;{let V=O[U];if(typeof k=="number"||typeof k=="boolean"){if(V!==k)return O[U]=k,!0}else if(V.equals(k)===!1)return V.copy(k),!0}return!1}function b(I){let P=I.uniforms,w=0,O=16;for(let U=0,V=P.length;U<V;U++){let S=Array.isArray(P[U])?P[U]:[P[U]];for(let M=0,C=S.length;M<C;M++){let z=S[M],Z=Array.isArray(z.value)?z.value:[z.value];for(let F=0,W=Z.length;F<W;F++){let N=Z[F],j=T(N),G=w%O,tt=G%j.boundary,mt=G+tt;w+=tt,mt!==0&&O-mt<j.storage&&(w+=O-mt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=j.storage}}}let k=w%O;return k>0&&(w+=O-k),I.__size=w,I.__cache={},this}function T(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function y(I){let P=I.target;P.removeEventListener("dispose",y);let w=c.indexOf(P.__bindingPointIndex);c.splice(w,1),n.deleteBuffer(o[P.id]),delete o[P.id],delete s[P.id]}function g(){for(let I in o)n.deleteBuffer(o[I]);c=[],o={},s={}}return{bind:u,update:d,dispose:g}}var nc=class{constructor(t={}){let{canvas:e=cm(),context:r=null,depth:o=!0,stencil:s=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=c;let b=new Uint32Array(4),T=new Int32Array(4),y=null,g=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1;this._outputColorSpace=yi;let k=0,U=0,V=null,S=-1,M=null,C=new Ye,z=new Ye,Z=null,F=new ge(0),W=0,N=e.width,j=e.height,G=1,tt=null,mt=null,wt=new Ye(0,0,N,j),Pt=new Ye(0,0,N,j),Dt=!1,St=new Ma,Xt=!1,X=!1,it=new ze,ut=new nt,Mt=new Ye,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function me(){return V===null?G:1}let H=r;function oe(R,Y){return e.getContext(R,Y)}try{let R={alpha:!0,depth:o,stencil:s,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ft,!1),H===null){let Y="webgl2";if(H=oe(Y,R),H===null)throw oe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ot,Vt,Ft,fe,Bt,le,We,Ne,B,E,et,ht,xt,ct,Zt,Tt,Gt,Wt,yt,Rt,$t,Jt,Ct,J;function D(){Ot=new Py(H),Ot.init(),Jt=new o1(H,Ot),Vt=new wy(H,Ot,t,Jt),Ft=new r1(H,Ot),Vt.reversedDepthBuffer&&x&&Ft.buffers.depth.setReversed(!0),fe=new Iy(H),Bt=new qb,le=new a1(H,Ot,Ft,Bt,Vt,Jt,fe),We=new Sy(w),Ne=new Cy(w),B=new F_(H),Ct=new yy(H,B),E=new Ry(H,B,fe,Ct),et=new ky(H,E,B,fe),yt=new Dy(H,Vt,le),Tt=new My(Bt),ht=new Wb(w,We,Ne,Ot,Vt,Ct,Tt),xt=new h1(w,Bt),ct=new Zb,Zt=new Qb(Ot),Wt=new vy(w,We,Ne,Ft,et,_,u),Gt=new i1(w,et,Vt),J=new u1(H,fe,Vt,Ft),Rt=new by(H,Ot,fe),$t=new Ly(H,Ot,fe),fe.programs=ht.programs,w.capabilities=Vt,w.extensions=Ot,w.properties=Bt,w.renderLists=ct,w.shadowMap=Gt,w.state=Ft,w.info=fe}D();let rt=new xu(w,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(N,j,!1))},this.getSize=function(R){return R.set(N,j)},this.setSize=function(R,Y,st=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,j=Y,e.width=Math.floor(R*G),e.height=Math.floor(Y*G),st===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(N*G,j*G).floor()},this.setDrawingBufferSize=function(R,Y,st){N=R,j=Y,G=st,e.width=Math.floor(R*st),e.height=Math.floor(Y*st),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(wt)},this.setViewport=function(R,Y,st,lt){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,Y,st,lt),Ft.viewport(C.copy(wt).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,Y,st,lt){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,Y,st,lt),Ft.scissor(z.copy(Pt).multiplyScalar(G).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){Ft.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,st=!0){let lt=0;if(R){let K=!1;if(V!==null){let bt=V.texture.format;K=bt===Ml||bt===wl||bt===bl}if(K){let bt=V.texture.type,It=bt===nn||bt===ur||bt===Aa||bt===Ca||bt===vl||bt===yl,Ht=Wt.getClearColor(),kt=Wt.getClearAlpha(),ie=Ht.r,re=Ht.g,Kt=Ht.b;It?(b[0]=ie,b[1]=re,b[2]=Kt,b[3]=kt,H.clearBufferuiv(H.COLOR,0,b)):(T[0]=ie,T[1]=re,T[2]=Kt,T[3]=kt,H.clearBufferiv(H.COLOR,0,T))}else lt|=H.COLOR_BUFFER_BIT}Y&&(lt|=H.DEPTH_BUFFER_BIT),st&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Wt.dispose(),ct.dispose(),Zt.dispose(),Bt.dispose(),We.dispose(),Ne.dispose(),et.dispose(),Ct.dispose(),J.dispose(),ht.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ti),rt.removeEventListener("sessionend",sn),qe.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let R=fe.autoReset,Y=Gt.enabled,st=Gt.autoUpdate,lt=Gt.needsUpdate,K=Gt.type;D(),fe.autoReset=R,Gt.enabled=Y,Gt.autoUpdate=st,Gt.needsUpdate=lt,Gt.type=K}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){let Y=R.target;Y.removeEventListener("dispose",at),vt(Y)}function vt(R){zt(R),Bt.remove(R)}function zt(R){let Y=Bt.get(R).programs;Y!==void 0&&(Y.forEach(function(st){ht.releaseProgram(st)}),R.isShaderMaterial&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,st,lt,K,bt){Y===null&&(Y=Et);let It=K.isMesh&&K.matrixWorld.determinant()<0,Ht=es(R,Y,st,lt,K);Ft.setMaterial(lt,It);let kt=st.index,ie=1;if(lt.wireframe===!0){if(kt=E.getWireframeAttribute(st),kt===void 0)return;ie=2}let re=st.drawRange,Kt=st.attributes.position,Nt=re.start*ie,ne=(re.start+re.count)*ie;bt!==null&&(Nt=Math.max(Nt,bt.start*ie),ne=Math.min(ne,(bt.start+bt.count)*ie)),kt!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,kt.count)):Kt!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,Kt.count));let Le=ne-Nt;if(Le<0||Le===1/0)return;Ct.setup(K,lt,Ht,st,kt);let Te,ye=Rt;if(kt!==null&&(Te=B.get(kt),ye=$t,ye.setIndex(Te)),K.isMesh)lt.wireframe===!0?(Ft.setLineWidth(lt.wireframeLinewidth*me()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(K.isLine){let te=lt.linewidth;te===void 0&&(te=1),Ft.setLineWidth(te*me()),K.isLineSegments?ye.setMode(H.LINES):K.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else K.isPoints?ye.setMode(H.POINTS):K.isSprite&&ye.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)xa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let te=K._multiDrawStarts,qt=K._multiDrawCounts,ee=K._multiDrawCount,ci=kt?B.get(kt).bytesPerElement:1,Xi=Bt.get(lt).currentProgram.getUniforms();for(let De=0;De<ee;De++)Xi.setValue(H,"_gl_DrawID",De),ye.render(te[De]/ci,qt[De])}else if(K.isInstancedMesh)ye.renderInstances(Nt,Le,K.count);else if(st.isInstancedBufferGeometry){let te=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,qt=Math.min(st.instanceCount,te);ye.renderInstances(Nt,Le,qt)}else ye.render(Nt,Le)};function Qt(R,Y,st){R.transparent===!0&&R.side===ui&&R.forceSinglePass===!1?(R.side=bi,R.needsUpdate=!0,Je(R,Y,st),R.side=Nn,R.needsUpdate=!0,Je(R,Y,st),R.side=ui):Je(R,Y,st)}this.compile=function(R,Y,st=null){st===null&&(st=R),g=Zt.get(st),g.init(Y),P.push(g),st.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),R!==st&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let lt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let Ht=bt[It];Qt(Ht,st,K),lt.add(Ht)}else Qt(bt,st,K),lt.add(bt)}),g=P.pop(),lt},this.compileAsync=function(R,Y,st=null){let lt=this.compile(R,Y,st);return new Promise(K=>{function bt(){if(lt.forEach(function(It){Bt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){K(R);return}setTimeout(bt,10)}Ot.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ce=null;function Ie(R){ce&&ce(R)}function ti(){qe.stop()}function sn(){qe.start()}let qe=new Hm;qe.setAnimationLoop(Ie),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(R){ce=R,rt.setAnimationLoop(R),R===null?qe.stop():qe.start()},rt.addEventListener("sessionstart",ti),rt.addEventListener("sessionend",sn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Y,V),g=Zt.get(R,P.length),g.init(Y),P.push(g),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),St.setFromProjectionMatrix(it,Qi,Y.reversedDepth),X=this.localClippingEnabled,Xt=Tt.init(this.clippingPlanes,X),y=ct.get(R,I.length),y.init(),I.push(y),rt.enabled===!0&&rt.isPresenting===!0){let bt=w.xr.getDepthSensingMesh();bt!==null&&Yt(bt,Y,-1/0,w.sortObjects)}Yt(R,Y,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(tt,mt),jt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,jt&&Wt.addToRenderList(y,R),this.info.render.frame++,Xt===!0&&Tt.beginShadows();let st=g.state.shadowsArray;Gt.render(st,R,Y),Xt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=y.opaque,K=y.transmissive;if(g.setupLights(),Y.isArrayCamera){let bt=Y.cameras;if(K.length>0)for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];qn(lt,K,R,kt)}jt&&Wt.render(R);for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];gr(y,R,kt,kt.viewport)}}else K.length>0&&qn(lt,K,R,Y),jt&&Wt.render(R),gr(y,R,Y);V!==null&&U===0&&(le.updateMultisampleRenderTarget(V),le.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(w,R,Y),Ct.resetDefaultState(),S=-1,M=null,P.pop(),P.length>0?(g=P[P.length-1],Xt===!0&&Tt.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function Yt(R,Y,st,lt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||St.intersectsSprite(R)){lt&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let It=et.update(R),Ht=R.material;Ht.visible&&y.push(R,It,Ht,st,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||St.intersectsObject(R))){let It=et.update(R),Ht=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Mt.copy(It.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Ht)){let kt=It.groups;for(let ie=0,re=kt.length;ie<re;ie++){let Kt=kt[ie],Nt=Ht[Kt.materialIndex];Nt&&Nt.visible&&y.push(R,It,Nt,st,Mt.z,Kt)}}else Ht.visible&&y.push(R,It,Ht,st,Mt.z,null)}}let bt=R.children;for(let It=0,Ht=bt.length;It<Ht;It++)Yt(bt[It],Y,st,lt)}function gr(R,Y,st,lt){let K=R.opaque,bt=R.transmissive,It=R.transparent;g.setupLightsView(st),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,st),lt&&Ft.viewport(C.copy(lt)),K.length>0&&ln(K,Y,st),bt.length>0&&ln(bt,Y,st),It.length>0&&ln(It,Y,st),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function qn(R,Y,st,lt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[lt.id]===void 0&&(g.state.transmissionRenderTarget[lt.id]=new pn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Ea:nn,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let bt=g.state.transmissionRenderTarget[lt.id],It=lt.viewport||C;bt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let Ht=w.getRenderTarget(),kt=w.getActiveCubeFace(),ie=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(F),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),jt&&Wt.render(st);let re=w.toneMapping;w.toneMapping=Hn;let Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),g.setupLightsView(lt),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,lt),ln(R,st,lt),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ne=0,Le=Y.length;ne<Le;ne++){let Te=Y[ne],ye=Te.object,te=Te.geometry,qt=Te.material,ee=Te.group;if(qt.side===ui&&ye.layers.test(lt.layers)){let ci=qt.side;qt.side=bi,qt.needsUpdate=!0,Xn(ye,st,lt,te,qt,ee),qt.side=ci,qt.needsUpdate=!0,Nt=!0}}Nt===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}w.setRenderTarget(Ht,kt,ie),w.setClearColor(F,W),Kt!==void 0&&(lt.viewport=Kt),w.toneMapping=re}function ln(R,Y,st){let lt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,bt=R.length;K<bt;K++){let It=R[K],Ht=It.object,kt=It.geometry,ie=It.group,re=It.material;re.allowOverride===!0&&lt!==null&&(re=lt),Ht.layers.test(st.layers)&&Xn(Ht,Y,st,kt,re,ie)}}function Xn(R,Y,st,lt,K,bt){R.onBeforeRender(w,Y,st,lt,K,bt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(w,Y,st,lt,R,bt),K.transparent===!0&&K.side===ui&&K.forceSinglePass===!1?(K.side=bi,K.needsUpdate=!0,w.renderBufferDirect(st,Y,lt,K,R,bt),K.side=Nn,K.needsUpdate=!0,w.renderBufferDirect(st,Y,lt,K,R,bt),K.side=ui):w.renderBufferDirect(st,Y,lt,K,R,bt),R.onAfterRender(w,Y,st,lt,K,bt)}function Je(R,Y,st){Y.isScene!==!0&&(Y=Et);let lt=Bt.get(R),K=g.state.lights,bt=g.state.shadowsArray,It=K.state.version,Ht=ht.getParameters(R,K.state,bt,Y,st),kt=ht.getProgramCacheKey(Ht),ie=lt.programs;lt.environment=R.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(R.isMeshStandardMaterial?Ne:We).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",at),ie=new Map,lt.programs=ie);let re=ie.get(kt);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===It)return Ci(R,Ht),re}else Ht.uniforms=ht.getUniforms(R),R.onBeforeCompile(Ht,w),re=ht.acquireProgram(Ht,kt),ie.set(kt,re),lt.uniforms=Ht.uniforms;let Kt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Tt.uniform),Ci(R,Ht),lt.needsLights=Pc(R),lt.lightsStateVersion=It,lt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=re,lt.uniformsList=null,re}function cn(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Da.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Ci(R,Y){let st=Bt.get(R);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function es(R,Y,st,lt,K){Y.isScene!==!0&&(Y=Et),le.resetTextureUnits();let bt=Y.fog,It=lt.isMeshStandardMaterial?Y.environment:null,Ht=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Lr,kt=(lt.isMeshStandardMaterial?Ne:We).get(lt.envMap||It),ie=lt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,re=!!st.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!st.morphAttributes.position,Nt=!!st.morphAttributes.normal,ne=!!st.morphAttributes.color,Le=Hn;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Le=w.toneMapping);let Te=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ye=Te!==void 0?Te.length:0,te=Bt.get(lt),qt=g.state.lights;if(Xt===!0&&(X===!0||R!==M)){let Xe=R===M&&lt.id===S;Tt.setState(lt,R,Xe)}let ee=!1;lt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==qt.state.version||te.outputColorSpace!==Ht||K.isBatchedMesh&&te.batching===!1||!K.isBatchedMesh&&te.batching===!0||K.isBatchedMesh&&te.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&te.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&te.instancing===!1||!K.isInstancedMesh&&te.instancing===!0||K.isSkinnedMesh&&te.skinning===!1||!K.isSkinnedMesh&&te.skinning===!0||K.isInstancedMesh&&te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&te.instancingMorph===!1&&K.morphTexture!==null||te.envMap!==kt||lt.fog===!0&&te.fog!==bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Tt.numPlanes||te.numIntersection!==Tt.numIntersection)||te.vertexAlphas!==ie||te.vertexTangents!==re||te.morphTargets!==Kt||te.morphNormals!==Nt||te.morphColors!==ne||te.toneMapping!==Le||te.morphTargetsCount!==ye)&&(ee=!0):(ee=!0,te.__version=lt.version);let ci=te.currentProgram;ee===!0&&(ci=Je(lt,Y,K));let Xi=!1,De=!1,xr=!1,Ce=ci.getUniforms(),Ke=te.uniforms;if(Ft.useProgram(ci.program)&&(Xi=!0,De=!0,xr=!0),lt.id!==S&&(S=lt.id,De=!0),Xi||M!==R){Ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(H,"projectionMatrix",R.projectionMatrix),Ce.setValue(H,"viewMatrix",R.matrixWorldInverse);let je=Ce.map.cameraPosition;je!==void 0&&je.setValue(H,ut.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&Ce.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ce.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,De=!0,xr=!0)}if(K.isSkinnedMesh){Ce.setOptional(H,K,"bindMatrix"),Ce.setOptional(H,K,"bindMatrixInverse");let Xe=K.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ce.setValue(H,"boneTexture",Xe.boneTexture,le))}K.isBatchedMesh&&(Ce.setOptional(H,K,"batchingTexture"),Ce.setValue(H,"batchingTexture",K._matricesTexture,le),Ce.setOptional(H,K,"batchingIdTexture"),Ce.setValue(H,"batchingIdTexture",K._indirectTexture,le),Ce.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Ce.setValue(H,"batchingColorTexture",K._colorsTexture,le));let Me=st.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&yt.update(K,st,ci),(De||te.receiveShadow!==K.receiveShadow)&&(te.receiveShadow=K.receiveShadow,Ce.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ke.envMap.value=kt,Ke.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Y.environment!==null&&(Ke.envMapIntensity.value=Y.environmentIntensity),De&&(Ce.setValue(H,"toneMappingExposure",w.toneMappingExposure),te.needsLights&&Cc(Ke,xr),bt&&lt.fog===!0&&xt.refreshFogUniforms(Ke,bt),xt.refreshMaterialUniforms(Ke,lt,G,j,g.state.transmissionRenderTarget[R.id]),Da.upload(H,cn(te),Ke,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Da.upload(H,cn(te),Ke,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ce.setValue(H,"center",K.center),Ce.setValue(H,"modelViewMatrix",K.modelViewMatrix),Ce.setValue(H,"normalMatrix",K.normalMatrix),Ce.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Xe=lt.uniformsGroups;for(let je=0,Sn=Xe.length;je<Sn;je++){let Zi=Xe[je];J.update(Zi,ci),J.bind(Zi,ci)}}return ci}function Cc(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Pc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Y,st){let lt=Bt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Y,Bt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:st,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let st=Bt.get(R);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0};let Rc=H.createFramebuffer();this.setRenderTarget=function(R,Y=0,st=0){V=R,k=Y,U=st;let lt=!0,K=null,bt=!1,It=!1;if(R){let kt=Bt.get(R);if(kt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(kt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(kt.__hasExternalTextures)le.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(kt.__boundDepthTexture!==Kt){if(Kt!==null&&Bt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(It=!0);let re=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[Y])?K=re[Y][st]:K=re[Y],bt=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?K=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[st]:K=re,C.copy(R.viewport),z.copy(R.scissor),Z=R.scissorTest}else C.copy(wt).multiplyScalar(G).floor(),z.copy(Pt).multiplyScalar(G).floor(),Z=Dt;if(st!==0&&(K=Rc),Ft.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Ft.drawBuffers(R,K),Ft.viewport(C),Ft.scissor(z),Ft.setScissorTest(Z),bt){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,st)}else if(It){let kt=Y;for(let ie=0;ie<R.textures.length;ie++){let re=Bt.get(R.textures[ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ie,re.__webglTexture,st,kt)}}else if(R!==null&&st!==0){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,st)}S=-1},this.readRenderTargetPixels=function(R,Y,st,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);try{let ie=R.textures[Ht],re=ie.format,Kt=ie.type;if(!Vt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-lt&&st>=0&&st<=R.height-K&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,st,lt,K,Jt.convert(re),Jt.convert(Kt),bt))}finally{let ie=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(R,Y,st,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(Y>=0&&Y<=R.width-lt&&st>=0&&st<=R.height-K){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);let ie=R.textures[Ht],re=ie.format,Kt=ie.type;if(!Vt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,st,lt,K,Jt.convert(re),Jt.convert(Kt),0);let ne=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ne);let Le=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hm(H,Le,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.deleteBuffer(Nt),H.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,st=0){let lt=Math.pow(2,-st),K=Math.floor(R.image.width*lt),bt=Math.floor(R.image.height*lt),It=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;le.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,It,Ht,K,bt),Ft.unbindTexture()};let Lc=H.createFramebuffer(),is=H.createFramebuffer();this.copyTextureToTexture=function(R,Y,st=null,lt=null,K=0,bt=null){bt===null&&(K!==0?(xa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let It,Ht,kt,ie,re,Kt,Nt,ne,Le,Te=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(st!==null)It=st.max.x-st.min.x,Ht=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,ie=st.min.x,re=st.min.y,Kt=st.isBox3?st.min.z:0;else{let Me=Math.pow(2,-K);It=Math.floor(Te.width*Me),Ht=Math.floor(Te.height*Me),R.isDataArrayTexture?kt=Te.depth:R.isData3DTexture?kt=Math.floor(Te.depth*Me):kt=1,ie=0,re=0,Kt=0}lt!==null?(Nt=lt.x,ne=lt.y,Le=lt.z):(Nt=0,ne=0,Le=0);let ye=Jt.convert(Y.format),te=Jt.convert(Y.type),qt;Y.isData3DTexture?(le.setTexture3D(Y,0),qt=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(le.setTexture2DArray(Y,0),qt=H.TEXTURE_2D_ARRAY):(le.setTexture2D(Y,0),qt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let ee=H.getParameter(H.UNPACK_ROW_LENGTH),ci=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Xi=H.getParameter(H.UNPACK_SKIP_PIXELS),De=H.getParameter(H.UNPACK_SKIP_ROWS),xr=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Kt);let Ce=R.isDataArrayTexture||R.isData3DTexture,Ke=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Me=Bt.get(R),Xe=Bt.get(Y),je=Bt.get(Me.__renderTarget),Sn=Bt.get(Xe.__renderTarget);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,je.__webglFramebuffer),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Zi=0;Zi<kt;Zi++)Ce&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,K,Kt+Zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(Y).__webglTexture,bt,Le+Zi)),H.blitFramebuffer(ie,re,It,Ht,Nt,ne,It,Ht,H.DEPTH_BUFFER_BIT,H.NEAREST);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Bt.has(R)){let Me=Bt.get(R),Xe=Bt.get(Y);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,Lc),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,is);for(let je=0;je<kt;je++)Ce?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.__webglTexture,K,Kt+je):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,K),Ke?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,Le+je):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xe.__webglTexture,bt),K!==0?H.blitFramebuffer(ie,re,It,Ht,Nt,ne,It,Ht,H.COLOR_BUFFER_BIT,H.NEAREST):Ke?H.copyTexSubImage3D(qt,bt,Nt,ne,Le+je,ie,re,It,Ht):H.copyTexSubImage2D(qt,bt,Nt,ne,ie,re,It,Ht);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ke?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ye,te,Te.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ye,Te.data):H.texSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ye,te,Te):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Nt,ne,It,Ht,ye,te,Te.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Nt,ne,Te.width,Te.height,ye,Te.data):H.texSubImage2D(H.TEXTURE_2D,bt,Nt,ne,It,Ht,ye,te,Te);H.pixelStorei(H.UNPACK_ROW_LENGTH,ee),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ci),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Xi),H.pixelStorei(H.UNPACK_SKIP_ROWS,De),H.pixelStorei(H.UNPACK_SKIP_IMAGES,xr),bt===0&&Y.generateMipmaps&&H.generateMipmap(qt),Ft.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ft.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,Ft.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function Xm(n,t,e){let r=[],o=[],s=[],c=new Map,h=n.width;function u(m,x,_,b,T){c.has(b)||c.set(b,new ge(b).toArray());for(let y of[m,x,_])r.push(...y),o.push(...c.get(b));s.push(T)}n.items.forEach(({kind:m,x,y:_,spaces:b},T)=>{let y=t(x,_);function g(F,W,N){return[(x+F)/h-.5,y+N/h,(_+W)/h-.5]}function I(F,W,N,j){u(F,W,N,j,T)}function P(F,W,N,j,G){I(F,N,W,G),I(F,j,N,G)}function w(F,W,N,j,G){return[g(F-j/2,W-G/2,N),g(F+j/2,W-G/2,N),g(F+j/2,W+G/2,N),g(F-j/2,W+G/2,N)]}function O(F,W,N,j,G,tt,mt,wt=mt){let Pt=w(F,W,N,j,G),Dt=w(F,W,N+tt,j,G);for(let St=0;St<4;St++){let Xt=(St+1)%4;P(Pt[St],Pt[Xt],Dt[Xt],Dt[St],mt)}P(...Dt,wt)}let{w:k,h:U}=Ui[m];if(O(0,0,-1.35,k,U,1.6,"#74604e",e===T?"#fbdd45":m==="park"?"#566568":"#d4b594"),m==="park"){for(let F=0;F<b;F++){let W=(F-2)*2.7;O(W,-2.7,.3,2,4.6,1.05,"#3b4140",["#f2f1e7","#a0b4c7","#d07954","#263d54","#fbf8ef"][(T+F)%5]),O(W,-2.7,1.36,1.86,2.4,.54,"#213c42","#c3d1ce")}for(let F=0;F<6;F++)P(...w((F-2.5)*2.7,-2.7,.3,.1,5.9),"#fff8cc");return}let V=m==="water",S=m==="stage",M=V?3.3:S?6:3.1,C=e===T?"#fff06e":V?"#25e3ce":S?"#ff9560":"#fff1d5",z=V?"#126e73":S?"#bb4727":"#c88b5e";!S&&!V&&O(0,0,.24,7.5,6.7,2.65,"#ddc19b"),V&&O(0,0,.24,3,2.4,1.5,"#007f85","#acffff"),S&&O(0,0,.24,24,15,1.2,"#593a2b","#a87045");let Z=S?3:1;for(let F=0;F<Z;F++){let W=k/Z,N=(F+.5)*W-k/2,j=w(N,0,M,W,U),G=g(N,0,M+(S?5:V?1.3:3.3));if(j.forEach((tt,mt)=>{let wt=j[(mt+1)%4],Pt=tt.map((Xt,X)=>(Xt+wt[X])*.5);mt===0||mt===2?(I(tt,G,Pt,C),I(Pt,G,wt,C)):I(tt,G,wt,S?"#ffe5b8":C);let Dt=tt.slice(),St=wt.slice();Dt[1]-=.44/h,St[1]-=.44/h,P(tt,wt,St,Dt,z)}),V||S)for(let tt of[-1,1])for(let mt of[-1,1])O(N+tt*(W/2-.35),mt*(U/2-.35),.25,.32,.32,M,"#3e554f")}if(m==="tent"&&O(0,3.4,.26,2.5,.18,2.45,"#583d31"),S||V){let F=M+(V?3:8);O(0,0,M,.24,.24,F-M,"#293633"),I(g(0,0,F),g(0,0,F-1.4),g(3,0,F-.5),V?"#47faff":"#ff502c")}});let d=new Ti;d.setAttribute("position",new ei(r,3)),d.setAttribute("color",new ei(o,3)),d.computeVertexNormals(),d.computeBoundingSphere();let p=new ii(d,new Bn({vertexColors:!0,side:ui,flatShading:!0}));return p.userData.items=s,p}function Zm(n,t,e,r){let o=t.width;n.save(),n.scale(1/o,1/o),n.lineCap="round",n.lineWidth=2,n.strokeStyle="#fff5d3d9",n.beginPath();for(let[s,c,h,u]of t.paths)n.moveTo(s,c),n.lineTo(h,u);n.stroke();for(let[s,{kind:c,x:h,y:u}]of t.items.entries()){let d=Ui[c],p=(c==="stage"?10:c==="park"?1:5)/e.y;n.fillStyle="#1d100b68",n.fillRect(h-d.w/2-p*e.x,u-d.h/2-p*e.z,d.w,d.h),n.fillStyle=d.color,n.fillRect(h-d.w/2,u-d.h/2,d.w,d.h),r===s&&(n.strokeStyle="#feff7d",n.strokeRect(h-d.w/2-1,u-d.h/2-1,d.w+2,d.h+2))}n.restore()}function Ym(n,t){let e=new Map,[r,o,s]=n.merc,c=0,h=[],u=0,d=!1,p=0,m="",x=0,_=0;function b(){if(!d)for(;u<8&&h.length;){let w=function(O){g.done||(g.done=!0,clearTimeout(P),u--,g.ok=O,g.error=!O,!d&&(O?_++:x++,p||(p=setTimeout(()=>{p=0,d||t(!_&&!u&&!h.length&&x>0)},120)),b()))},g=h.shift();if(g.img||g.error)continue;u++;let I=g.img=new Image;I.crossOrigin="anonymous";let P=setTimeout(()=>w(!1),12500);I.onload=()=>w(!0),I.onerror=()=>w(!1),I.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/"+g.key}}function T({u:g,v:I,w:P},w){let O=Math.max(7,Math.min(19,Math.floor(Math.log2(Math.min(9.7,w/256)/(P*s))))),k=2**O,U=1/(k*s),V=(r+g*s)*k,S=(o+I*s)*k,M=P/U,C=[O,Math.floor(V),Math.floor(S),Math.ceil(V+M),Math.ceil(S+M)].join();if(m===C)return;m=C,c=O;let z=[];for(let Z=Math.floor(S);Z<S+M;Z++)for(let F=Math.floor(V);F<V+M;F++){let W=O+"/"+Z+"/"+F,N=e.get(W)||{key:W,z:O,u:(F/k-r)/s,v:(Z/k-o)/s,w:U};e.delete(W),e.set(W,N),N.img||z.push(N)}for(z.sort((Z,F)=>Math.hypot(Z.u+U/2-g-P/2,Z.v+U/2-I-P/2)-Math.hypot(F.u+U/2-g-P/2,F.v+U/2-I-P/2)),h=z;e.size>235;)e.delete(e.keys().next().value);b()}function y(g,I,P){let w=P/I.w,O=0;for(let k of Array.from(e.values()).filter(U=>U.ok).sort((U,V)=>U.z-V.z)){let U=Math.round((k.u-I.u)*w),V=Math.round((k.v-I.v)*w),S=Math.round((k.u+k.w-I.u)*w),M=Math.round((k.v+k.w-I.v)*w);U>=P||V>=P||S<=0||M<=0||(g.drawImage(k.img,U,V,S-U,M-V),k.z===c&&O++)}return{visible:O,zoom:c,loading:u+h.length,missing:[...e.values()].some(k=>k.z===c&&k.error&&k.u<I.u+I.w&&k.v<I.v+I.w&&k.u+k.w>I.u&&k.v+k.w>I.v)}}return{view:T,paint:y,retry(){m="",x=0,_=0,e.clear()},dispose(){d=!0,e.clear(),h=[],clearTimeout(p)}}}function Jm(n){let t=new Path2D,e=n.n,r=n.z;function o(s,c,h){let u=Math.min(r[s],r[c],r[h]),d=Math.max(r[s],r[c],r[h]);for(let p=Math.floor(u/10)*10+10;p<=d;p+=10){let x=function(_,b){if(r[_]<p==r[b]<p)return;let T=(p-r[_])/(r[b]-r[_]),y=(_%e*(1-T)+b%e*T)/(e-1),g=(Math.floor(_/e)*(1-T)+Math.floor(b/e)*T)/(e-1);m?t.moveTo(y,g):t.lineTo(y,g),m=!1},m=!0;x(s,c),x(c,h),x(h,s)}}for(let s=0;s<e-1;s++)for(let c=0;c<e-1;c++){let h=s*e+c;o(h,h+e,h+1),o(h+e,h+e+1,h+1)}return t}function Km(n,t,e){let r=[],o=[],s=[],c=[],h=new Path2D;function u(_,b){r.push(_.x-.5,0,_.y-.5),s.push((_.altitude-e)/n.width,b?4/n.width:-2/n.width),o.push(...b?[.91,.83,.66]:[.41,.32,.21])}for(let[_,b]of n.buildings.entries()){let T=r.length/3,y=Math.abs(b.reduce((w,[O,k],U)=>{let[V,S]=b[(U+1)%b.length];return w+O*S-V*k},0))*n.width**2/2,g=b[0];h.moveTo(...g);for(let w of b.slice(1))h.lineTo(...w);h.closePath();let I=b.map(([w,O])=>{let k=new se(w,O);return k.altitude=t(n,w,O),k}),P=Ta.triangulateShape(I,[]);if(P.length){for(let[w,O,k]of P)u(I[w],!0),u(I[k],!0),u(I[O],!0);Ta.isClockWise(I)||I.reverse(),I.forEach((w,O)=>{let k=I[(O+1)%I.length];u(w,!0),u(k,!0),u(k,!1),u(w,!0),u(k,!1),u(w,!1)}),c.push({start:T,end:r.length/3,area:y,id:_})}}let d=new Ti;d.setAttribute("position",new ei(r,3)),d.setAttribute("color",new ei(o,3));let p=new ii(d,new Bn({vertexColors:!0,side:ui,flatShading:!0}));function m(_){let b=d.attributes.position;for(let T=0;T<b.count;T++)b.setY(T,s[2*T]*_+s[2*T+1]);b.needsUpdate=!0,d.computeVertexNormals(),d.computeBoundingSphere()}function x(_){let b=new Set(n.sites[_].hits),T=d.attributes.color;for(let{id:y,start:g,end:I}of c){let P=b.has(y);for(let w=g;w<I;w++)s[2*w+1]>0?T.setXYZ(w,...P?[1,.47,.105]:[.9,.82,.69]):T.setXYZ(w,...P?[.38,.13,.036]:[.36,.28,.2])}T.needsUpdate=!0}return{mesh:p,scale:m,tint:x,shade:h}}var jm={type:"change"},bu={type:"start"},Qm={type:"end"},ac=new Ir,$m=new Fi,d1=Math.cos(70*$h.DEG2RAD),ai=new nt,Ai=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yu=1e-6,oc=class extends Co{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:cr.ROTATE,TWO:cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new zi,this._lastTargetPosition=new nt,this._quat=new zi().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new nt,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new nt,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=p1.bind(this),this._onPointerDown=f1.bind(this),this._onPointerUp=m1.bind(this),this._onContextMenu=w1.bind(this),this._onMouseWheel=_1.bind(this),this._onKeyDown=v1.bind(this),this._onTouchStart=y1.bind(this),this._onTouchMove=b1.bind(this),this._onMouseDown=g1.bind(this),this._onMouseMove=x1.bind(this),this._interceptControlDown=M1.bind(this),this._interceptControlUp=S1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jm),this.update(),this.state=Pe.NONE}update(t=null){let e=this.object.position;ai.copy(e).sub(this.target),ai.applyQuaternion(this._quat),this._spherical.setFromVector3(ai),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Ai:r>Math.PI&&(r-=Ai),o<-Math.PI?o+=Ai:o>Math.PI&&(o-=Ai),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=c!=this._spherical.radius}if(ai.setFromSpherical(this._spherical),ai.applyQuaternion(this._quatInverse),e.copy(this.target).add(ai),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let h=ai.length();c=this._clampDistance(h*this._scale);let u=h-c;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){let h=new nt(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;let d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),c=ai.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<d1?this.object.lookAt(this.target):($m.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane($m,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yu||this._lastTargetPosition.distanceToSquared(this.target)>yu?(this.dispatchEvent(jm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ai/60*this.autoRotateSpeed*t:Ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ai.setFromMatrixColumn(e,0),ai.multiplyScalar(-t),this._panOffset.add(ai)}_panUp(t,e){this.screenSpacePanning===!0?ai.setFromMatrixColumn(e,1):(ai.setFromMatrixColumn(e,0),ai.crossVectors(this.object.up,ai)),ai.multiplyScalar(t),this._panOffset.add(ai)}_pan(t,e){let r=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;ai.copy(o).sub(this.target);let s=ai.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/r.clientHeight,this.object.matrix),this._panUp(2*e*s/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),o=t-r.left,s=e-r.top,c=r.width,h=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(s/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(r,o)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(r*r+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let r=this._getSecondPointerPosition(t),o=.5*(t.pageX+r.x),s=.5*(t.pageY+r.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(c,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new se,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function f1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function p1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function m1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qm),this.state=Pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function g1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pe.DOLLY;break;case lr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}break;case lr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(bu)}function x1(n){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(n.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qm))}function v1(n){this.enabled!==!1&&this._handleKeyDown(n)}function y1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Pe.TOUCH_ROTATE;break;case cr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pe.TOUCH_DOLLY_PAN;break;case cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(bu)}function b1(n){switch(this._trackPointer(n),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pe.NONE}}function w1(n){this.enabled!==!1&&n.preventDefault()}function M1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ei=(n,t,e)=>Math.min(e,Math.max(t,n));function T1(n){return new Promise((t,e)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>t(r),r.onerror=e,r.src=n})}function wu(n){let t=document.createElement("canvas");return t.width=n,t.height=n,t}function rn(n,t,e,r=n.z){let o=n.n-1,s=Ei(t,0,1)*o,c=Ei(e,0,1)*o,h=Math.min(Math.floor(s),o-1),u=Math.min(Math.floor(c),o-1),d=s-h,p=c-u,m=u*n.n+h;return(r[m]*(1-d)+r[m+1]*d)*(1-p)+(r[m+n.n]*(1-d)+r[m+n.n+1]*d)*p}function A1(n){let t=n.n,e=n.width/(t-1),r=n.z;return r.map((o,s)=>{let c=s%t,h=Math.floor(s/t),u=c===0?0:1,d=c===t-1?0:1,p=h===0?0:1,m=h===t-1?0:1;return Math.atan(Math.hypot((r[s+d]-r[s-u])/(u+d),(r[s+t*m]-r[s-t*p])/(p+m))/e)*180/Math.PI})}var E1=["#124c56","#478673","#aebd84","#e6ce92","#df9b60","#b76144","#fff1d7"],C1=["#296657","#85ac82","#efdf99","#e8a662","#cf6247","#983c3a"];function P1(n){let t=wu(256),e=t.getContext("2d"),r=e.createLinearGradient(0,0,256,0);return n.forEach((o,s)=>r.addColorStop(s/(n.length-1),o)),e.fillStyle=r,e.fillRect(0,0,256,1),e.getImageData(0,0,256,1).data}function tg(n,t,e,r,o){let c=wu(1024),h=c.getContext("2d"),u=h.createImageData(1024,1024),d=P1(o);for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){let x=4*(m+1024*p),_=rn(n,m/1024,p/1024,t),b=4*Ei(Math.round((_-e)*255/(r-e||1)),0,255);u.data[x]=d[b],u.data[x+1]=d[b+1],u.data[x+2]=d[b+2],u.data[x+3]=255}return h.putImageData(u,0,0),c}function sc(n,t,e){let r=t.z.reduce((J,D)=>Math.min(J,D),1/0),o=t.z.reduce((J,D)=>Math.max(J,D),-1/0),s=A1(t),c=t.n,h=o-r,u=(r+o)/2,d=new mo,p=new Ur(-1,1,1,-1,.001,30),m=document.createElement("canvas");m.className="model",m.tabIndex=0,m.setAttribute("aria-label","3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate."),n.append(m);let x=m.getContext("webgl2",{alpha:!0,antialias:!0}),_=x?new nc({alpha:!0,antialias:!0,canvas:m,context:x}):null;_&&_.setPixelRatio(Math.min(window.devicePixelRatio,2));let b=new oc(p,m);b.enableDamping=!1,b.minZoom=1,b.zoomToCursor=!0,b.maxZoom=Math.min(160,t.width/95),b.maxPolarAngle=Math.PI*.38,b.minPolarAngle=.03,b.screenSpacePanning=!1,b.zoomSpeed=.85,b.panSpeed=.72;let T=1.45,y="satellite",g=e.active,I=!1,P=0,w=!1,O=wu(x&&n.clientWidth>700?2560:1792),k=O.getContext("2d",{willReadFrequently:!x}),U=new go(O);U.colorSpace=yi,U.anisotropy=x?Math.min(8,_.capabilities.getMaxAnisotropy()):1;let V=new kr(1,1,c-1,c-1);V.rotateX(-Math.PI/2);let S=new wo({map:U,roughness:1,side:ui}),M=new ii(V,S);d.add(M);let C=null,z=null,Z=-1;function F(){z&&(d.remove(z),z.geometry.dispose(),z.material.dispose(),z=null)}function W(){F(),C?.items?.length&&(z=Xm(C,(J,D)=>(rn(t,J/t.width,D/t.width)-u)*T/t.width,Z),d.add(z))}let N=Km(t,rn,u);d.add(N.mesh),N.tint(g);let j=!1,G,tt={u:0,v:0,w:1},mt,wt=!1,Pt=Ym(t,J=>{if(!(y!=="satellite"||I)){if(J){wt=!0,Ct("height");return}fe()}});function Dt(){let J=n.clientWidth,D=n.clientHeight,rt=2*p.right/p.zoom,dt=2*p.top/p.zoom,_t=b.getAzimuthalAngle(),ft=b.getPolarAngle(),at=Math.abs(Math.cos(_t)),vt=Math.abs(Math.sin(_t)),zt=dt/Math.cos(ft)+Math.tan(ft)*h*T/t.width,Qt=Math.min(1,Math.max(rt*at+zt*vt,rt*vt+zt*at)*1.08),ce=Ei(.5+b.target.x-Qt/2,0,1-Qt),Ie=Ei(.5+b.target.z-Qt/2,0,1-Qt);return{u:ce,v:Ie,w:Qt}}function St(){I||(tt=Dt(),y==="satellite"&&Pt.view(tt,O.width),fe())}function Xt(){let J=b.target,D=Ei(J.x,-.48,.48),rt=Ei(J.z,-.48,.48),dt=(rn(t,D+.5,rt+.5)-u)*T/t.width;p.position.x+=D-J.x,p.position.z+=rt-J.z,p.position.y+=dt-J.y,J.set(D,dt,rt),B(),clearTimeout(mt),mt=setTimeout(St,150)}let X=new Ti,it=new ii(X,new Bn({vertexColors:!0,side:ui,flatShading:!0}));d.add(it);let ut=new Ao(16774364,2.05);d.add(ut,new To(16186623,16767933,1.7));let Mt=[];for(let J=0;J<c-1;J++)Mt.push(J);for(let J=0;J<c-1;J++)Mt.push(J*c+c-1);for(let J=c-1;J>0;J--)Mt.push((c-1)*c+J);for(let J=c-1;J>0;J--)Mt.push(J*c);let Et=new ei(new Float32Array(Mt.length*6*3),3),jt=new ei(new Float32Array(Mt.length*6*3),3);X.setAttribute("position",Et),X.setAttribute("color",jt);let me=t.sites.map((J,D)=>{let rt=document.createElement("button");return rt.className="flagPin flag"+D,rt.textContent=String.fromCharCode(65+D),rt.title="Select site "+rt.textContent,rt.onclick=()=>e.select(D),n.append(rt),rt}),H={height:tg(t,t.z,r,o,E1),slope:tg(t,s,0,25,C1)},oe=null,Ot=[],Vt=!1,Ft=null;function fe(){let J=O.width,D=k;D.clearRect(0,0,J,J);let rt=tt,dt=J/rt.w;if(U.repeat.set(1/rt.w,1/rt.w),U.offset.set(-rt.u/rt.w,1-(1-rt.v)/rt.w),D.imageSmoothingEnabled=y!=="cover",D.drawImage(H[y]||H.height,-rt.u*dt,-rt.v*dt,dt,dt),y==="satellite"){let at=Pt.paint(D,rt,J);e.legend(at.visible||!at.loading?"satellite":"loading",r,o,at.missing?"Partial imagery \xB7 elevation fills gaps":null,at)}if(D.save(),D.scale(dt,dt),D.translate(-rt.u,-rt.v),N.mesh.visible){let at=4/(ut.position.y*t.width);D.save(),D.translate(-ut.position.x*at,-ut.position.z*at),D.fillStyle="#1b140e75",D.fill(N.shade),D.restore()}j&&(G||=Jm(t),D.lineWidth=2/dt,D.strokeStyle=y==="satellite"?"#fff7d5a0":"#16392886",D.stroke(G)),C&&Zm(D,C,ut.position,Z),D.scale(1/J,1/J);let _t=rt.w*1.35;function ft(at,vt,zt,Qt,ce){D.save(),D.beginPath(),at.forEach(([Ie,ti],sn)=>sn===0?D.moveTo(Ie*J,ti*J):D.lineTo(Ie*J,ti*J)),D.closePath(),D.lineJoin="round",D.fillStyle=vt+zt,D.fill(),D.setLineDash(ce.map(Ie=>Ie*_t)),D.strokeStyle="#102925cc",D.lineWidth=(Qt+5)*_t,D.stroke(),D.lineWidth=Qt*_t,D.strokeStyle=vt,D.stroke(),D.restore()}for(let at of t.exclude)ft(at,"#ff9691","83",5,[14,10]);if(t.sites.slice(0,t.count??t.sites.length).forEach((at,vt)=>ft(at.points,t.count?["#c8edff",t.checked?"#ff9965":"#fff193","#c7ff67"][vt]:vt?"#7eefff":"#e2ff71",g===vt?"32":"17",vt===g?5.5:4,vt===g?[]:[22,14])),Ot.length){D.save(),D.beginPath(),Ot.forEach(([vt,zt],Qt)=>Qt?D.lineTo(vt*J,zt*J):D.moveTo(vt*J,zt*J)),D.strokeStyle="#173c38",D.lineWidth=10*_t,D.stroke(),D.strokeStyle="#ffffff",D.lineWidth=4*_t,D.stroke();for(let[vt,zt]of Ot)D.beginPath(),D.arc(vt*J,zt*J,11*_t,0,Math.PI*2),D.fillStyle="#fff",D.fill(),D.strokeStyle="#15392d",D.lineWidth=4*_t,D.stroke();D.restore()}D.restore(),U.needsUpdate=!0,oe=null,me.forEach((at,vt)=>at.classList.toggle("active",vt===g)),B()}function Bt(J){return(t.z[J]-u)*T/t.width}function le(J){T=J,N.scale(T),W();let D=V.attributes.position;for(let dt=0;dt<t.z.length;dt++)D.setY(dt,Bt(dt));D.needsUpdate=!0,V.computeVertexNormals(),V.computeBoundingSphere();let rt=(r-u)*T/t.width-.047;Mt.forEach((dt,_t)=>{let ft=Mt[(_t+1)%Mt.length];[dt,ft,dt,ft,ft,dt].forEach((at,vt)=>{let zt=vt===2||vt===4||vt===5;Et.setXYZ(_t*6+vt,D.getX(at),zt?rt:D.getY(at),D.getZ(at)),jt.setXYZ(_t*6+vt,...zt?[.115,.072,.044]:[.48,.328,.188])})}),Et.needsUpdate=!0,jt.needsUpdate=!0,X.computeVertexNormals(),X.computeBoundingSphere(),Xt(),B()}function We(J,D){let rt=(rn(t,J,D)-u)*T/t.width;return new nt(J-.5,rt,D-.5).project(p)}function Ne(){if(I)return;P=0,p.updateMatrixWorld();let J=Dt();(J.u<tt.u-.001||J.v<tt.v-.001||J.u+J.w>tt.u+tt.w+.001||J.v+J.w>tt.v+tt.w+.001)&&(tt={u:0,v:0,w:1},fe()),e.scale(t.width*p.right*2/p.zoom/n.clientWidth),_?_.render(d,p):(oe||(oe=k.getImageData(0,0,O.width,O.height)),R1(m,V,X,p,ut,oe,tt,N.mesh,z)),me.forEach((dt,_t)=>{if(dt.hidden=!!C||_t>=(t.count??t.sites.length),dt.hidden)return;let ft=We(...t.sites[_t].center);dt.style.left=(ft.x+1)*50+"%",dt.style.top=(1-ft.y)*50+"%"});let D=new nt(0,0,-1).project(p),rt=new nt().project(p);e.bearing(Math.atan2((D.x-rt.x)*n.clientWidth,(D.y-rt.y)*n.clientHeight)*180/Math.PI)}function B(){!P&&!I&&(P=requestAnimationFrame(Ne))}function E(){let J=n.clientWidth,D=n.clientHeight;if(!J||!D)return;if(_)_.setSize(J,D,!1);else{let dt=Math.min(1,1580/Math.max(J,D));m.width=Math.round(J*dt),m.height=Math.round(D*dt)}let rt=Math.max(.43,.53*D/J);p.top=rt,p.bottom=-rt,p.right=rt*J/D,p.left=-p.right,p.updateProjectionMatrix(),Xt()}function et(J){let D=t.sites[g],rt=J==="focus",dt=J==="top",[_t,ft]=rt?D.center:[.5,.5],at=D.points.map(Ie=>Ie[0]),vt=D.points.map(Ie=>Ie[1]),zt=rt?Math.max(Math.max(...at)-Math.min(...at),Math.max(...vt)-Math.min(...vt))*t.width:t.footprint,Qt=Math.min(2*p.right,2*p.top),ce=Math.max(rt?210:540,zt*(rt?1.42:1.83));b.target.set(_t-.5,(rn(t,_t,ft)-u)*T/t.width,ft-.5),p.position.set(...dt?[0,3,.092]:J==="low"?[1.3,1.34,2.65]:[1.08,2.04,2.7]).add(b.target),p.zoom=J==="wide"?1.35:Ei(Qt*t.width/ce,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()}let ht=0;function xt(J=!0,D=!1){cancelAnimationFrame(ht);let dt=(D?[t.sites[g]]:t.sites.slice(0,t.count)).flatMap(Je=>Je.points),_t=Math.min(...dt.map(Je=>Je[0])),ft=Math.max(...dt.map(Je=>Je[0])),at=Math.min(...dt.map(Je=>Je[1])),vt=Math.max(...dt.map(Je=>Je[1])),zt=(_t+ft)/2-.5,Qt=(at+vt)/2-.5,ce=b.target.clone(),Ie=p.position.clone().sub(ce),ti=new nt(-.69,2.42,2.7),sn=p.zoom,qe=(ft-_t)*.99+(vt-at)*.25,Yt=((ft-_t)*.25+(vt-at)*.99)*.67+.012,gr=Math.min(2*p.right/(qe*1.27),2*p.top/(Yt*1.52),b.maxZoom),qn=performance.now(),ln=J&&!matchMedia("(prefers-reduced-motion: reduce)").matches?960:0;function Xn(Je){let cn=ln?Ei((Je-qn)/ln,0,1):1,Ci=cn*cn*(3-2*cn);b.target.copy(ce).lerp(new nt(zt,0,Qt),Ci),p.position.copy(Ie).lerp(ti,Ci).add(b.target),p.zoom=sn+(gr-sn)*Ci,p.updateProjectionMatrix(),b.update(),Xt(),cn<1?ht=requestAnimationFrame(Xn):St()}Xn(qn)}b.addEventListener("start",()=>cancelAnimationFrame(ht));function ct(){t.count?xt(!1):et("home")}function Zt(J,D=0){let rt=new sr().setFromVector3(p.position.clone().sub(b.target));rt.theta+=J,rt.phi=Ei(rt.phi+D,b.minPolarAngle,b.maxPolarAngle),p.position.setFromSpherical(rt).add(b.target),b.update(),B()}function Tt(J){p.zoom=Ei(p.zoom*J,b.minZoom,b.maxZoom),p.updateProjectionMatrix(),Xt()}function Gt(J){let D=J*Math.PI/180;ut.position.set(Math.sin(D),.87,-Math.cos(D)),fe()}let Wt=new ResizeObserver(E);Wt.observe(n),b.addEventListener("change",Xt),b.addEventListener("start",()=>w=!0),b.addEventListener("end",()=>w=!1),m.onkeydown=J=>{let D={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.16],ArrowRight:[.16]}[J.key];D&&(J.preventDefault(),Zt(...D))};let yt=new Eo;function Rt(J,D=!1){if(w||J.buttons||I)return;let rt=m.getBoundingClientRect();yt.setFromCamera({x:(J.clientX-rt.left)/rt.width*2-1,y:1-(J.clientY-rt.top)/rt.height*2},p);let dt=yt.intersectObject(M)[0];if(!dt)return e.hover();let{x:_t,y:ft}=dt.uv,[at,vt,zt]=t.merc;if(e.hover(rn(t,_t,1-ft),rn(t,_t,1-ft,s),(at+_t*zt)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(vt+(1-ft)*zt))))*180/Math.PI),D&&!Vt&&C){let Qt=z&&yt.intersectObject(z)[0];e.edit(_t*t.width,(1-ft)*t.width,Qt?z.userData.items[Qt.faceIndex]:-1);return}if(D&&Vt){if(Ot.length===1&&Math.hypot(Ot[0][0]-_t,Ot[0][1]-(1-ft))*t.width<30){e.profile("Choose a point at least 30 m from the first.");return}if(Ot.push([_t,1-ft]),fe(),Ot.length===1){e.profile("Choose the second point.");return}Vt=!1,m.classList.remove("tracing");let[Qt,ce]=Ot,Ie=Math.hypot(Qt[0]-ce[0],Qt[1]-ce[1])*t.width,ti=Array.from({length:101},(sn,qe)=>rn(t,Qt[0]+qe/100*(ce[0]-Qt[0]),Qt[1]+qe/100*(ce[1]-Qt[1])));e.profile({dist:Ie,z:ti})}}let $t=0;m.onpointermove=J=>{J.timeStamp-$t>75&&($t=J.timeStamp,Rt(J))},m.onpointerleave=()=>e.hover(),m.addEventListener("pointerdown",J=>{Ft=[J.clientX,J.clientY]}),m.onclick=J=>Rt(J,!!Ft&&Math.hypot(J.clientX-Ft[0],J.clientY-Ft[1])<6);function Jt(J){Ot=[],Vt=J,m.classList.toggle("tracing",J),fe(),e.profile(J?"Choose two points on the surface.":null)}async function Ct(J){if(y=J,J==="satellite"){wt&&(wt=!1,Pt.retry()),St();return}if(fe(),H[J]){e.legend(J,r,o,wt?"Imagery unavailable. Showing elevation.":null),wt=!1;return}e.legend("loading",r,o);try{J==="cover"&&(H[J]=await T1("data:image/png;base64,"+t.cover)),!I&&y===J&&(fe(),e.legend(y,r,o))}catch{!I&&y===J&&(y="height",fe(),e.legend(y,r,o,"Imagery unavailable. Showing elevation."))}}return E(),Gt(305),le(T),ct(),Ct("satellite"),{reset:ct,frameSites:xt,showPlan(J,D=-1){C=J,Z=D,W(),fe()},grade:(J,D)=>rn(t,J,D,s),inspectVenue(){if(!C?.items?.length)return;let J=C.items[Math.max(0,Z)],D=J.x/t.width,rt=J.y/t.width;b.target.set(D-.5,(rn(t,D,rt)-u)*T/t.width,rt-.5),p.position.set(.65,1.25,2.6).add(b.target),p.zoom=Ei(2*Math.min(p.right,p.top)*t.width/135,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()},preset:et,contours(J){j=J,fe()},buildings(J){N.mesh.visible=J,fe()},measure:Jt,rotate:Zt,zoom:Tt,exaggerate:le,lighting:Gt,changeLayer:Ct,select(J){g=J,N.tint(g),fe()},dispose(){I=!0,F(),cancelAnimationFrame(ht),clearTimeout(mt),Pt.dispose(),N.mesh.geometry.dispose(),N.mesh.material.dispose(),cancelAnimationFrame(P),Wt.disconnect(),b.dispose();for(let J of[V,X,S,U,it.material,_])J?.dispose();me.forEach(J=>J.remove()),m.remove()}}}function R1(n,t,e,r,o,s,c,h,u){let d=n.getContext("2d"),p=n.width,m=n.height,x=d.createImageData(p,m),_=new Float32Array(p*m).fill(1/0),b=o.position.clone().normalize(),T=new ze().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements;function y(g,I){let P=g.attributes.position.array,w=g.attributes.normal.array,O=g.attributes.uv?.array,k=g.index?.array,U=new Float32Array(P.length),V=new Float32Array(P.length/3);for(let M=0;M<P.length;M+=3){let C=P[M],z=P[M+1],Z=P[M+2];U[M]=(T[0]*C+T[4]*z+T[8]*Z+T[12]+1)*.5*p,U[M+1]=(1-T[1]*C-T[5]*z-T[9]*Z-T[13])*.5*m,U[M+2]=T[2]*C+T[6]*z+T[10]*Z+T[14],V[M/3]=.7+.42*Math.max(0,w[M]*b.x+w[M+1]*b.y+w[M+2]*b.z)}let S=k?k.length:P.length/3;for(let M=0;M<S;M+=3){let C=k?k[M]:M,z=k?k[M+1]:M+1,Z=k?k[M+2]:M+2,F=U[3*C],W=U[3*C+1],N=U[3*z],j=U[3*z+1],G=U[3*Z],tt=U[3*Z+1],mt=(j-tt)*(F-G)+(G-N)*(W-tt);if(Math.abs(mt)<1e-4)continue;let wt=Math.min(p-1,Math.ceil(Math.max(F,N,G))),Pt=Math.min(m-1,Math.ceil(Math.max(W,j,tt))),Dt=Math.max(0,Math.floor(Math.min(F,N,G)));for(let St=Math.max(0,Math.floor(Math.min(W,j,tt)));St<=Pt;St++)for(let Xt=Dt;Xt<=wt;Xt++){let X=((j-tt)*(Xt-G)+(G-N)*(St-tt))/mt,it=((tt-W)*(Xt-G)+(F-G)*(St-tt))/mt,ut=1-X-it;if(Math.min(X,it,ut)<-1e-5)continue;let Mt=X*U[3*C+2]+it*U[3*z+2]+ut*U[3*Z+2],Et=St*p+Xt;if(Mt>_[Et])continue;_[Et]=Mt;let jt=4*Et,me=X*V[C]+it*V[z]+ut*V[Z];if(I){let H=Ei((X*O[C*2]+it*O[z*2]+ut*O[Z*2]-c.u)/c.w*s.width|0,0,s.width-1),Ot=4*(Ei((1-X*O[C*2+1]-it*O[z*2+1]-ut*O[Z*2+1]-c.v)/c.w*s.height|0,0,s.height-1)*s.width+H);x.data[jt]=s.data[Ot]*me,x.data[jt+1]=s.data[Ot+1]*me,x.data[jt+2]=s.data[Ot+2]*me}else{let H=g.attributes.color.array;for(let oe=0;oe<3;oe++)x.data[jt+oe]=Math.sqrt(X*H[C*3+oe]+it*H[z*3+oe]+ut*H[Z*3+oe])*255*me}x.data[jt+3]=255}}}y(e,!1),y(t,!0),h.visible&&y(h.geometry,!1),u&&y(u.geometry,!1),d.putImageData(x,0,0)}var he=n=>document.getElementById(n),He=(n,t=0)=>n.toLocaleString("en-US",{maximumFractionDigits:t}),Mu=(n,t,e)=>'<button data-model="'+n+'" title="'+t+'" aria-label="'+t+'"><i data-lucide="'+e+'"></i></button>',dr=(n,t)=>'<div class="telem"><span>'+n+"</span><b>"+t+"</b></div>",Oa=(n,t)=>'<span><i style="background:'+n+'"></i>'+t+"</span>",lc="produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";function eg({studio:n,changed:t,state:e,selected:r,api:o,ink:s,onSelect:c,leave:h}){let u=he("twin"),d,p=r==="B"?1:0,m,x,_=!1,b=[],T=!1;u.hidden=!1,u.classList.toggle("studio",n),u.innerHTML=`<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><div class="float modeSwitch" aria-label="3D Studio mode"><button data-act="twin" class="${n?"":"active"}">Terrain</button><button data-act="event" class="${n?"active":""}">Event</button></div>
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
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`,he("planTitle").textContent=e.name;let y=he("twinAction").querySelector("button");y.innerHTML=e.B?'Compare plans in 2D <i data-lucide="arrow-right"></i>':'Find an alternative in 2D <i data-lucide="arrow-right"></i>',n&&(he("twinHeading").querySelector(".eyebrow").textContent="Al Dhafra \xB7 Event",he("eventPanel").hidden=!1,he("twinAction").innerHTML='<button id="eventGenerate" class="green wide" data-studio="generate" disabled>Preparing site\u2026</button>');function g(){if(x)if(n)d?.dispose(),he("twScroll").scrollTop=0,d=Wf(u,m,x,e,p,s,t);else{let C=e[p?"B":"A"].layout;C?.items?.length&&C.width===m.width&&C.merc.every((z,Z)=>Math.abs(m.merc[Z]-z)<1e-10)?x.showPlan(C):x.showPlan(null)}}function I(){let C=b[p];he("conditions").innerHTML='<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" '+(T?"disabled":"")+">"+(T?"Loading\u2026":C?"Refresh":"Load weather")+"</button></div>"+(C&&!C.error?'<div class="weather">'+dr("Temperature",He(C.temperature_2m,1)+" \xB0C")+dr("Humidity",He(C.relative_humidity_2m)+"%")+dr("Wind",He(C.wind_speed_10m,1)+" km/h")+dr("From",He(C.wind_direction_10m)+"\xB0")+'</div><div class="hint3">'+C.time.slice(0,16).replace("T"," \xB7 ")+' GST \xB7 Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>':'<div class="hint3">'+(C?.error?"Weather unavailable. Retry later.":"Load the latest weather model for site "+(p?"B":"A")+". This shares its center rounded to 0.01\xB0 with Open-Meteo.")+"</div>")}async function P(){let C=p;T=!0,I();try{let z=await o({center:e[C?"B":"A"].center},"weather");if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(z.time))throw Error();b[C]=z}catch{b[C]={error:!0}}finally{T=!1,_||I()}}function w(){let C=p?"B":"A",z=e[C],Z=e.checks[C]?.counts;he("pinSwitch").innerHTML=e.B?'<div class="switch"><button data-model="A" class="'+(p?"":"on")+'">Site A</button><button data-model="B" class="'+(p?"on":"")+'">Site B</button></div>':"",he("sizeInfo").textContent=He(z.area/1e4,2)+" ha footprint"+(m?" \xB7 "+He(m.width/1e3,2)+" km scene":"");let F=m?.sites[p].metrics,W='<div class="hint3">Loading elevation samples\u2026</div>';if(F){let N=F.maximum-F.minimum;if(W='<div class="elevNumbers"><div>Mean surface height<b>'+He(F.mean)+" <em>m</em></b></div><div>Mean slope<b>"+He(F.slope,1)+'\xB0</b></div></div><div class="miniTable">'+dr("Elevation range",He(F.minimum)+" \u2013 "+He(F.maximum)+" m")+dr("Vegetation overlap",(z.cover[1]>0&&z.cover[1]<50?"&lt;0.01":He(z.cover[1]/1e4,2))+" ha")+(m.width<=16e3?dr("Building overlaps",'<span class="hitKey"></span>'+He(m.sites[p].hits.length)+(m.cropped?" shown":" detected")):"")+dr("Habitat layers",Z?Z.some(j=>j>0)?"Review matches":Z.some(j=>j===null)?"Incomplete":"No matches":"Unchecked")+'</div><div class="hint3">EGM2008 heights \xB7 '+F.step+" m sampling grid"+(F.small?" \xB7 Smaller than one sample cell. Use caution.":"")+"</div>",m.sites.length===2&&m.sites.every(j=>j.metrics)){let j=m.sites[1-p].metrics,G=F.slope-j.slope;W+='<div class="relation">Site '+C+" has "+(Math.abs(G)<.05?"a similar mean slope to":He(Math.abs(G),1)+"\xB0 "+(G>0?"higher":"lower")+" mean slope than")+" site "+(p?"A":"B")+".</div>"}}else m&&(W='<div class="hint3">Insufficient elevation coverage for site '+C+".</div>");he("terrainStats").innerHTML=W,I(),s()}function O(C){p=C,c(C?"B":"A"),x?.select(p),w(),g()}let k=["satellite","height","slope","cover"];function U(C,z,Z,F,W){if(_)return;let N=F?"<div>"+F+"</div>":"",j="";C==="loading"?j="Loading satellite imagery\u2026":C==="satellite"?j=W?.loading?"Refining satellite imagery\u2026":"Satellite \xB7 30 m terrain":C==="cover"?j=Oa("#efce97","Bare")+Oa("#4d9158","Green")+Oa("#439db8","Water")+Oa("#ae7867","Built")+Oa("#b1ba57","Crops")+Oa("#979aab","Unknown"):C==="height"?j=He(z)+' m <i class="ramp"></i> '+He(Z)+" m":j='0\xB0 <i class="ramp grade"></i> 25\xB0+',he("twKey").innerHTML=N+j,he("twKey").hidden=C==="satellite"&&!F;let G={satellite:"Satellite",cover:"Land cover",height:"Elevation",slope:"Slope"}[C];if(G&&(he("surfaceName").textContent=G),he("tilesCredit").textContent=C==="satellite"?"Imagery \xA9 Esri, Maxar, Earthstar Geographics, GIS User Community \xB7 ":C==="cover"?"ESA WorldCover 2021 + Sentinel-2 \xB7 ":"",C!=="loading")for(let tt of he("twLayer").children)tt.classList.toggle("chosen",tt.dataset.model===C)}function V(C){let z=he("transect"),Z=u.querySelector("[data-model=measure]");if(z.hidden=!C,Z.querySelector("span").textContent=C?"Clear profile":"Elevation profile",Z.classList.toggle("tracing",!!C),!C)return;if(typeof C=="string"){z.textContent=C;return}let F=Math.min(...C.z),W=Math.max(...C.z),N=C.z.at(-1)-C.z[0],j=C.z.map((G,tt)=>(tt?"L":"M")+tt*3+" "+(47-(G-F)*40/Math.max(W-F,1))).join(" ");z.innerHTML='<div class="row"><b>'+He(C.dist)+" m across</b><span>"+He(Math.abs(N),1)+" m "+(N<0?"drop":"rise")+'</span></div><svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="'+j+' L300 51 L0 51Z" fill="#d7efc4"/><path d="'+j+'" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min '+He(F)+" m</span><span>Max "+He(W)+" m</span></div>"}function S(C,z,Z,F){let W=he("readout");W.hidden=C===void 0,W.hidden||(W.textContent=F.toFixed(5)+"\xB0 N  "+Z.toFixed(5)+"\xB0 E   \xB7   "+He(C)+" m   \xB7   "+He(z,1)+"\xB0 slope")}u.onclick=C=>{let z=C.target.closest("button[data-model]");if(!z)return;let Z=z.dataset.model;if(Z==="leave"||Z==="compare"){h(Z==="compare");return}if(Z==="weather"){P();return}if(Z==="A"||Z==="B"){O(Z==="B"?1:0);return}if(Z==="expand"){let F=u.classList.toggle("expanded"),W=F?"Restore panel":"Expand scene";z.innerHTML='<i data-lucide="'+(F?"minimize-2":"maximize-2")+'"></i>',z.setAttribute("aria-label",W),z.title=W,s(),window.scrollTo(0,0);return}if(x){if(["wide","top","low","focus"].includes(Z))return x.preset(Z);Z==="measure"?x.measure(he("transect").hidden):Z==="reset"?x.reset():Z==="zoomin"||Z==="zoomout"?x.zoom(Z==="zoomin"?1.3:1/1.3):k.includes(Z)&&x.changeLayer(Z)}},he("showBuildings").onchange=C=>{x?.buildings(C.target.checked),he("buildingCredit").textContent=C.target.checked?"Microsoft footprints \xB7 ":""},he("showLines").onchange=C=>x?.contours(C.target.checked),he("relief").oninput=C=>{he("reliefVal").textContent=C.target.value+"\xD7",x?.exaggerate(+C.target.value)},he("light").oninput=C=>{he("lightVal").textContent=C.target.value+"\xB0",x?.lighting(+C.target.value)};function M(C){let z=he("spin");z.hidden=!1,z.textContent=C.message||"3D view unavailable. Return to the planner.",he("terrainStats").textContent="3D data unavailable for this extent.",u.querySelector("[data-model=measure]").hidden=!0,he("settings3d").hidden=!0,he("lighting3d").hidden=!0,u.querySelector(".cameras").hidden=!0,he("twinZoom").hidden=!0,he("twLayer").hidden=!0}return w(),o({sites:[e.A,e.B].filter(Boolean).map(C=>C.coords),exclude:e.exclude},"terrain").then(C=>{if(_)return;m=C,C.sites.forEach((Z,F)=>{e[F?"B":"A"].terrain=Z.metrics});let z=C.buildings.length;he("buildingStatus").textContent=z?He(z)+(C.cropped?" nearest":" detected")+" footprints \xB7 4 m illustrative height":C.width>16e3?"Unavailable for scenes wider than 16 km.":"No footprints in this extract.",he("showBuildings").checked=!!z,he("showBuildings").disabled=!z,he("buildingCredit").textContent=z?"Microsoft footprints \xB7 ":"",x=sc(he("mesh"),C,{select:O,active:p,edit:(...Z)=>d?.edit(...Z),hover:S,profile:V,legend:U,scale:Z=>{let F=Z*105,W=10**Math.floor(Math.log10(F)),N=[5,2,1].find(j=>j*W<=F)*W;he("groundScale").textContent=N>=1e3?He(N/1e3,1)+" km":He(N)+" m",he("groundScale").style.width=N/Z+"px"},bearing:Z=>he("north").style.transform="rotate("+Z+"deg)"}),he("spin").hidden=!0,w(),x.exaggerate(+he("relief").value),x.lighting(+he("light").value),g()}).catch(C=>{_||M(C)}),()=>{_=!0,d?.dispose(),x?.dispose(),u.onclick=null,u.classList.remove("expanded"),u.hidden=!0,u.replaceChildren()}}var Ge=zf(Su());var Tu=zf(Su());var _n={atlas:"https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer",ead:"https://edp.ead.ae/server/rest/services/",layers:[{name:"Protected areas",id:127,backup:"AlDaleela/Al_Daleela_Features/FeatureServer/90",where:"1=1",original:"Enviroportal/ProtectedArea/MapServer/2"},{name:"Shrub-covered dunes",id:147,backup:"Enviroportal/Critical_Habitats/MapServer/10",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/10"},{name:"Dunes with perennial herbs",id:150,backup:"Enviroportal/HabitatMap2020/MapServer/1",where:"HabitatSubtypeNo=4140",original:"Enviroportal/EnvironmentallySensitiveHabitats/MapServer/6"},{name:"Mangroves",id:140,backup:"Enviroportal/Critical_Habitats/MapServer/2",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/2"},{name:"Coastal sabkha",id:133,backup:"Enviroportal/HabitatMap2020/MapServer/1",where:"HabitatSubtypeNo=3100",original:"Enviroportal/EnvironmentallySensitiveHabitats/MapServer/1"},{name:"Seagrass",id:149,backup:"Enviroportal/Critical_Habitats/MapServer/1",where:"1=1",original:"Enviroportal/Critical_Habitats/MapServer/1"}]};var Wr=_n.layers.map(n=>n.name),Uo=n=>document.getElementById(n);function hc(n,t){let e=_n.layers[t],r=n?.sources?.[t];return r==="ead"?{label:"EAD fallback",url:_n.ead+e.backup,filter:e.where}:n&&!n.sources?{label:n.archived?"EAD snapshot":"EAD (saved)",url:_n.ead+e.original}:{label:n&&!r?"AD-SDI \xB7 failed":"AD-SDI",url:_n.atlas+"/"+e.id}}function I1(n,t){let e=Tu.default.CRS.EPSG3857,r=n.getBounds(),o=e.project(r.getSouthWest()),s=e.project(r.getNorthEast()),{x:c,y:h}=n.getSize(),u=Math.min(1.5,window.devicePixelRatio||1,1800/Math.max(c,h)),d={type:"esriSFS",style:"esriSFSSolid",color:[250,67,125,120],outline:{type:"esriSLS",style:"esriSLSSolid",color:[255,139,179,255],width:1.6}},p={id:t.id,source:{type:"mapLayer",mapLayerId:t.id},drawingInfo:{renderer:{type:"simple",symbol:d}}},m=new URLSearchParams({bbox:[o.x,o.y,s.x,s.y].join(","),bboxSR:3857,imageSR:3857,size:Math.round(c*u)+","+Math.round(h*u),f:"image",format:"png32",transparent:!0,layers:"show:"+t.id,dynamicLayers:JSON.stringify([p])});return[_n.atlas+"/export?"+m,r]}function ng(n){let t=n.createPane("habitat");t.style.zIndex="350",t.style.pointerEvents="none";let e=-1,r,o,s,c=0;function h(){++c,clearTimeout(o),clearTimeout(s),r?.remove(),r=null}function u(){document.querySelectorAll("[data-habitat]").forEach(m=>{let x=Number(m.dataset.habitat)===e;m.setAttribute("aria-pressed",String(x)),m.title=(x?"Hide ":"Show ")+Wr[+m.dataset.habitat]+" on map",m.setAttribute("aria-label",m.title)})}function d(){if(h(),e<0||!Uo("stage").offsetWidth)return;let m=c,x=Uo("habitatStatus");x.textContent="Loading map\u2026",o=setTimeout(()=>{if(m!==c)return;let[_,b]=I1(n,_n.layers[e]);function T(){m===c&&(h(),x.textContent="Overlay unavailable \xB7 Move to retry")}r=Tu.default.imageOverlay(_,b,{pane:"habitat",interactive:!1,alt:"",opacity:0,attribution:'<a href="'+_n.atlas+"/"+_n.layers[e].id+'">AD-SDI \xB7 EAD</a>'}).on("load",()=>{m===c&&(clearTimeout(s),r.setOpacity(1),x.textContent="AD-SDI \xB7 Mapped extent")}).on("error",T).addTo(n),s=setTimeout(T,16500)},240)}function p(m){e=e===m?-1:m,Uo("habitatKey").hidden=e<0,Uo("habitatName").textContent=Wr[e]||"",u(),d()}return n.on("moveend resize",d),Uo("hideHabitat").onclick=()=>p(-1),{show:p,sync:u,refresh:d,active:()=>e}}var rg=(n,t,e=[])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(o=>{r.setAttribute(o,String(t[o]))}),e.length&&e.forEach(o=>{let s=rg(...o);r.appendChild(s)}),r},No=([n,t,e])=>rg(n,t,e);var D1=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),k1=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",O1=n=>n.flatMap(k1).map(e=>e.trim()).filter(Boolean).filter((e,r,o)=>o.indexOf(e)===r).join(" "),U1=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,r)=>e.toUpperCase()+r.toLowerCase()),Au=(n,{nameAttr:t,icons:e,attrs:r})=>{let o=n.getAttribute(t);if(o==null)return;let s=U1(o),c=e[s];if(!c)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);let h=D1(n),[u,d,p]=c,m={...d,"data-lucide":o,...r,...h},x=O1(["lucide",`lucide-${o}`,h,r]);x&&Object.assign(m,{class:x});let _=No([u,m,p]);return n.parentNode?.replaceChild(_,n)};var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Eu=["svg",$,[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]]];var Fo=["svg",$,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Bo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var zo=["svg",$,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var Cu=["svg",$,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Pu=["svg",$,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var Ru=["svg",$,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Lu=["svg",$,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var Iu=["svg",$,[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]]];var Du=["svg",$,[["path",{d:"M20 6 9 17l-5-5"}]]];var ku=["svg",$,[["path",{d:"m6 9 6 6 6-6"}]]];var Ou=["svg",$,[["path",{d:"m15 18-6-6 6-6"}]]];var Uu=["svg",$,[["path",{d:"m9 18 6-6-6-6"}]]];var uc=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var Nu=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]]];var dc=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]]];var Fu=["svg",$,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Bu=["svg",$,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];var Ho=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var zu=["svg",$,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var fc=["svg",$,[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Hu=["svg",$,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Vu=["svg",$,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Gu=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];var Wu=["svg",$,[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M3 15h6"}],["path",{d:"M6 12v6"}]]];var qu=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];var Vo=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Xu=["svg",$,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];var Zu=["svg",$,[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]]];var Yu=["svg",$,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var Ju=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];var Ku=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]]];var ju=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var Ua=["svg",$,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var $u=["svg",$,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];var pc=["svg",$,[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]]];var Qu=["svg",$,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var td=["svg",$,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var ed=["svg",$,[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]]];var Go=["svg",$,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var id=["svg",$,[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]]];var nd=["svg",$,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var rd=["svg",$,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var ad=["svg",$,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var od=["svg",$,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var Wo=["svg",$,[["path",{d:"M5 12h14"}]]];var sd=["svg",$,[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]]];var ld=["svg",$,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];var mc=["svg",$,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];var cd=["svg",$,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var hd=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var ud=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var dd=["svg",$,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var fd=["svg",$,[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]]];var pd=["svg",$,[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]]];var md=["svg",$,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var qo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var gd=["svg",$,[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]]];var xd=["svg",$,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var Xo=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var _d=["svg",$,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var vd=["svg",$,[["path",{d:"M13 7 9 3 5 7l4 4"}],["path",{d:"m17 11 4 4-4 4-4-4"}],["path",{d:"m8 12 4 4 6-6-4-4Z"}],["path",{d:"m16 8 3-3"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}]]];var yd=["svg",$,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var Zo=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var bd=["svg",$,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var wd=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]]];var Md=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]];var Sd=["svg",$,[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]]];var Td=["svg",$,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var gc=["svg",$,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var xc=["svg",$,[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]]];var _c=["svg",$,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];var Ad=["svg",$,[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]]];var Ed=["svg",$,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Cd=["svg",$,[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]]];var Na=["svg",$,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];var Pd=["svg",$,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var Rd=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var vc=["svg",$,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];var Ld=["svg",$,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]]];var Id=["svg",$,[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];var Yo=["svg",$,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var ag=({icons:n={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let r=document.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(o=>Au(o,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){let o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(s=>Au(s,{nameAttr:"icon-name",icons:n,attrs:e})))}};var yc={ArrowRight:Bo,ArrowUpRight:zo,MapPin:Go,BookOpen:Cu,Scan:Zo,Plus:qo,Minus:Wo,Download:Ho,TriangleAlert:Na,X:Yo,RotateCcw:Xo,ArrowLeft:Fo,Focus:Vo};function og(n,t,e,r){let o=n.attachShadow({mode:"open"});o.innerHTML=`<style>*{box-sizing:border-box}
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
`;function s(){o.querySelectorAll("[data-lucide]").forEach(S=>{let M=S.dataset.lucide.split("-").map(C=>C[0].toUpperCase()+C.slice(1)).join("");if(yc[M]){let C=No(yc[M]);C.classList.add("lucide"),S.replaceWith(C)}})}let c=o,h=S=>c.getElementById(S),u=S=>'<i data-lucide="'+S+'"></i>',d=S=>S.toLocaleString("en-US",{maximumFractionDigits:1}),p=S=>"ABC"[S],{step:m,active:x,choice:_}=r;t.count=m===2?3:2,t.checked=m>0;let b=sc(h("mesh"),t,{active:x,select:T,scale(){},profile(){},bearing(S){h("north").style.transform="rotate("+S+"deg)"},hover(S,M){h("camera").hidden=S==null,S!=null&&(h("camera").textContent=d(S)+" m elevation  \xB7  "+d(M)+"\xB0 slope")},legend(S,M,C,z,Z){h("legend").textContent=z||{height:Math.round(M)+"\u2013"+Math.round(C)+" m \xB7 Green low, sand high",satellite:Z?.loading?"Refining imagery\u2026":"Drag to orbit \xB7 Scroll or pinch to zoom",cover:"Green \xB7 Vegetation     Sand \xB7 Bare or sparse",loading:"Loading map layer\u2026"}[S],S!=="loading"&&c.querySelectorAll("[data-layer]").forEach(F=>F.classList.toggle("on",F.dataset.layer===S))}});function T(S){S>=t.count||(x=S,m===0&&(_=S),Object.assign(r,{step:m,active:x,choice:_}),b.select(x),c.querySelectorAll("[data-site]").forEach(M=>{M.classList.toggle("chosen",+M.dataset.site===S),M.setAttribute("aria-pressed",+M.dataset.site===S)}),m===0&&(h("primary").innerHTML="Check site "+p(S)+' against habitat records <span aria-hidden="true">\u2192</span>'),h("useLabel")&&(h("useLabel").textContent="Design an event at "+p(x)),h("focusName")&&(h("focusName").textContent="Inspect "+p(S)))}let y=["a","b","c"];function g(){let S=(M,C)=>"<tr><td>"+M+"</td>"+C.map(z=>"<td>"+z+"</td>").join("")+"</tr>";return"<table><thead><tr><th>Site</th>"+y.map((M,C)=>'<th><button data-site="'+C+'" class="'+M+'">'+p(C)+"</button></th>").join("")+"</tr></thead><tbody>"+S("Move from A",["\u2014","592 m","973 m"])+S("Vegetation",["7.78 ha","~4 m\xB2","0 m\xB2"])+S("Mean slope",t.facts.map(M=>d(M.terrain.slope)+"\xB0"))+S("Buildings\xB9",t.facts.map(M=>M.buildings))+S("Habitat hits",t.facts.map(M=>M.counts.reduce((C,z)=>C+z,0)))+"</tbody></table>"}function I(){t.count=m===2?3:2,t.checked=m>0,o.querySelector("main").classList.toggle("review",m>0),h("chapter").innerHTML=[0,1,2].map(C=>'<i class="'+(C<=m?"lit":"")+'"></i>').join("");let S='<div class="meta">0'+(m+1)+" / 03 &nbsp; \xB7 &nbsp; "+["Your decision","The habitat check","A wider search"][m]+"</div>",M="";m===0?M='<h1>Where would you put a festival?</h1><p>Two sites in Al Dhafra. Both cover 12.41 hectares. Which would you investigate first?</p><div id="options">'+["Original site","Nearby alternative"].map((C,z)=>'<button class="option" data-site="'+z+'"><span class="badge '+y[z]+'">'+p(z)+'</span><span class="desc">'+C+"<small>"+(z?"592 m from A":"Proposed location")+'</small></span><span class="val">'+(z?"~4 m\xB2":"7.78 ha")+"</span></button>").join("")+'</div><button class="cta" id="primary" data-action="check"></button><div class="note">Areas show mapped vegetation inside each site.</div>':m===1?M="<h1>"+(_?"The desert looked empty.":"A has no habitat hit. Is that enough?")+"</h1><p>"+(_?"You chose B. It has almost no mapped vegetation, yet an agency record tells a different story.":"You chose A. None of the six agency layers matched, but its boundary covers 7.78 ha of mapped vegetation. Moving to B creates another concern.")+'</p><div class="report"><strong>'+u("triangle-alert")+' Site B \xB7 1 habitat match</strong><p>The footprint touches mapped sandsheets or dunes with perennial herbs and grasses. It needs further review.</p></div><p>What if we exclude B, keep the same footprint and widen the search from 600 m to 1 km?</p><button class="cta" id="primary" data-action="more">Reveal the 1 km search '+u("arrow-right")+'</button><div class="note">Replay of a real search and six EAD layer checks from 14 December 2026.</div>':M="<h1>A third option, 973&nbsp;m away.</h1><p>Site C has the lowest mean slope of the three. Its footprint has zero mapped vegetation overlap and no matches in the six agency layers checked.</p>"+g()+'<div class="note">\xB9 Detected building footprints touching the site. Zero means none detected in these datasets.</div><p style="margin:13px 0 5px"><b>Next step</b> &nbsp;Check habitat, access and land use in person.</p><button class="cta handoff" id="primary" data-action="use"><span id="useLabel"></span> '+u("arrow-right")+'</button><button class="download" data-action="export">Download all three sites '+u("download")+"</button>",h("story").innerHTML="<div>"+S+M+"</div>",h("ctaFooter").innerHTML='<button data-action="focus">'+u("focus")+'<span id="focusName">Inspect A</span></button>'+(m?'<button data-action="back">'+u("arrow-left")+" Back</button>":"")+(m===2?'<button data-action="replay">'+u("rotate-ccw")+" Replay</button>":'<button data-action="evidence">View evidence '+u("book-open")+"</button>"),s({icons:yc}),T(x),c.querySelector("aside").scrollTop=0}function P(S){m=S,x=m===2?2:m===1?1:_,I(),b.frameSites(),innerWidth<791&&window.scrollTo({top:0,behavior:"instant"})}let w=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs and grasses","Mangroves","Coastal sabkha","Seagrass"];function O(){h("sources").innerHTML='<div class="spread"><h2>Behind the challenge</h2><button class="close" aria-label="Close" data-action="close">'+u("x")+"</button></div><h3>Same outline, different ground</h3><p>The illustrative event covers 12.41 ha. The first search tested 11,288 translations in 10 m steps within 600 m of A. The second excluded B and tested 31,416 positions within 1 km of A. These are search positions, not feasible venues.</p><p>The search excludes developed land, water, wetland, crops and unknown cells, then minimizes vegetation overlap and distance. It does not rank by habitat or slope. We checked those separately.</p><h3>Agency records \xB7 14 December 2026</h3><p>Counts of features intersecting each polygon from Environment Agency \u2013 Abu Dhabi. Select a layer to inspect its source. No match cannot establish absence of habitat or legal clearance.</p><table><tr><th>EAD layer</th>"+["A","B","C"].slice(0,t.count).map(S=>"<th>"+S+"</th>").join("")+"</tr>"+w.map((S,M)=>'<tr><td><a target="_blank" rel="noopener" href="'+t.sources[M]+'">'+S+"</a></td>"+t.facts.slice(0,t.count).map(C=>"<td>"+C.counts[M]+"</td>").join("")+"</tr>").join("")+'</table><h3>Data limits</h3><p><a rel="noopener" href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover 2021</a> plus a Sentinel-2 scene mask from 6 December 2026. Vegetation overlap is weighted by partial cell area. The ~4 m\xB2 value is a fraction of a 10 m grid cell. Treat tiny differences as uncertain.</p><p><a rel="noopener" href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus GLO-30</a> surface heights with 1.6\xD7 display relief. Slopes use 30 m sampling. <a rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Microsoft ML footprints</a> have illustrative 4 m heights. Satellite images are display context.</p><p class="note">\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>',s({icons:yc}),h("sources").showModal(),h("sources").scrollTop=0}function k(){let S={type:"FeatureCollection",features:t.facts.map((C,z)=>{let{coords:Z,terrain:F,buildings:W,counts:N,cover:j,time:G,area:tt,distance:mt,tested:wt}=C,Pt=Z.slice().reverse();return{type:"Feature",properties:{site:p(z),area_m2:tt,move_m:mt,vegetation_m2:j[1],mean_slope_degrees:F.slope,building_detections:W,screened_at:G,positions_tested:wt,habitat_checks:w.map((Dt,St)=>({layer:Dt,count:N[St],url:t.sources[St]})),sources:"ESA WorldCover 2021 CC BY 4.0 + modified Copernicus Sentinel data 2026, Copernicus GLO-30, Microsoft Global ML Footprints, Environment Agency Abu Dhabi",status:"Illustrative screening only. Field verification and permits required."},geometry:{type:"Polygon",coordinates:[[...Pt,Pt[0]]]}}})},M=window.document.createElement("a");M.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/geo+json"})),M.download="Liwa-three-sites.geojson",M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),5e3)}c.addEventListener("click",S=>{let M=S.target.closest("button");if(!M)return;let{action:C,site:z,layer:Z}=M.dataset;if(z!==void 0)return T(+z);if(Z)return b.changeLayer(Z);switch(C){case"check":P(1);break;case"more":P(2);break;case"replay":_=0,P(0);break;case"back":P(m-1);break;case"fit":b.frameSites();break;case"north":b.preset("top");break;case"focus":b.frameSites(!0,!0),innerWidth<791&&scrollTo(0,0);break;case"plus":b.zoom(1.4);break;case"minus":b.zoom(1/1.4);break;case"evidence":O();break;case"close":h("sources").close();break;case"use":e(t.facts[x],p(x));break;case"export":k();break}}),I(),b.exaggerate(1.6);let U,V=()=>{clearTimeout(U),U=setTimeout(()=>b.frameSites(!1),160)};return window.addEventListener("resize",V),()=>{clearTimeout(U),window.removeEventListener("resize",V),b.dispose(),n.remove()}}function sg([n,t],[e,r,o,s]){let c=6378137*n*Math.PI/180,h=6378137*Math.asinh(Math.tan(t*Math.PI/180));return[(c-e)/(o-e),(s-h)/(s-r)]}var Dd=n=>new Date(n.date+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),lg=n=>new Promise((t,e)=>{let r=new Image;r.onload=()=>t(r),r.onerror=e,r.src=n}),Fa=n=>'<i data-lucide="'+n+'"></i>';function cg(n,t,e,r){let o=X=>e.coords.map(it=>sg(it,X.bbox)).every(it=>it.every(ut=>ut>=0&&ut<=1)),s=t.find(o)||t[0],c=0,h=s.frames.length-1,u=!1,d=0,p=!1,m=36,x=1,_=.5,b=.5,T=0,y=!1,g,I,P=new Map;n.innerHTML=`<section id="archive"><div class="timeBar"><div><div class="eyebrow">SENTINEL-2 &nbsp; / &nbsp; 2018\u20132026</div><h1>Al Dhafra from space</h1></div>
 <div class="timeSettings"><label>${Fa("map-pin")}<select id="region" aria-label="Satellite location">${t.map((X,it)=>'<option value="'+it+'" '+(X===s?"selected":"")+">"+X.name+(o(X)?" \xB7 Your site":"")+"</option>").join("")}</select></label>
 <div class="segmented"><button data-tm="rgb" class="chosen">True colour</button><button data-tm="green">${Fa("leaf")}Vegetation</button></div></div></div>
 <div id="timeStage"><canvas aria-label="Satellite comparison. Drag to pan, use plus or minus to zoom."></canvas>
 <div class="timeStamp left"></div><div class="timeStamp right"></div>
 <div id="separator" tabindex="0" role="slider" aria-label="Comparison divider" aria-valuemin="3" aria-valuemax="97"><b>${Fa("arrow-left-right")}</b></div>
 <div id="timeTools" class="float"><button data-tm="center" aria-label="Fit scene" title="Fit scene">${Fa("scan")}</button><button data-tm="in" aria-label="Zoom in">+</button><button data-tm="out" aria-label="Zoom out">\u2212</button></div>
 <div id="timeInfo"></div><span id="timeCredits">Modified Copernicus Sentinel data \xB7 <button data-tm="info">Scene details</button></span>
 <span id="timeWait" role="status">Loading archive\u2026</span></div>
 <div id="timeStrip"><div class="timeControl"><button data-tm="play" aria-label="Play timeline"></button><div><button data-tm="mode"></button><small id="timeHelp"></small></div></div>
 <div id="frames"></div></div><dialog id="timeSources"></dialog></section>`;let w=X=>n.querySelector("#"+X),O=X=>n.querySelector('[data-tm="'+X+'"]'),k=w("timeStage"),U=k.querySelector("canvas"),V=U.getContext("2d"),S=w("separator"),M=(X,it,ut)=>Math.max(it,Math.min(ut,X));function C(){let X=e.coords.map(it=>sg(it,s.bbox));g=o(s)?X:null,_=b=.5,x=1,g&&(_=X.reduce((it,ut)=>it+ut[0],0)/X.length,b=X.reduce((it,ut)=>it+ut[1],0)/X.length)}function z(X){if(!P.has(X.key)){let it="/archive/"+X.key;P.set(X.key,Promise.all([lg(it+".webp"),lg(it+".png")]).then(([ut,Mt])=>{let Et=document.createElement("canvas");Et.width=Et.height=320;let jt=Et.getContext("2d");jt.drawImage(Mt,0,0);let me=jt.getImageData(0,0,320,320),H=me.data,oe=new Uint8Array(H.length/4);for(let Ot=0;Ot<H.length;Ot+=4){let Vt=H[Ot];oe[Ot/4]=Vt,H[Ot]=Vt===4?164:15,H[Ot+1]=Vt===4?252:35,H[Ot+2]=Vt===4?77:52,H[Ot+3]=Vt===4?215:[5,6].includes(Vt)?65:145}return jt.putImageData(me,0,0),{rgb:ut,mask:Et,classes:oe}}).catch(ut=>{throw P.delete(X.key),ut}))}return P.get(X.key)}let Z,F=null;function W(){if(!Z)return;let X=U.width,it=U.height,ut=Math.max(X,it)*x;_=M(_,X/(ut*2),1-X/(2*ut)),b=M(b,it/(ut*2),1-it/(2*ut));let Mt=X/2-_*ut,Et=it/2-b*ut;function jt(me){V.imageSmoothingEnabled=!0,V.drawImage(me.rgb,Mt,Et,ut,ut),u&&(V.imageSmoothingEnabled=!1,V.drawImage(me.mask,Mt,Et,ut,ut))}jt(Z[1]),p||(V.save(),V.beginPath(),V.rect(0,0,X*m/100,it),V.clip(),jt(Z[0]),V.restore()),g&&(V.beginPath(),g.forEach(([me,H],oe)=>oe?V.lineTo(Mt+me*ut,Et+H*ut):V.moveTo(Mt+me*ut,Et+H*ut)),V.closePath(),V.lineWidth=5,V.strokeStyle="#112b29a8",V.stroke(),V.lineWidth=2.6,V.strokeStyle="#fff",V.stroke()),S.hidden=p,S.style.left=m+"%",S.setAttribute("aria-valuenow",Math.round(m))}function N(){let X=s.frames;w("frames").innerHTML=X.map((it,ut)=>'<button data-year="'+ut+'" class="'+(ut===h?"last":ut===c&&!p?"first":"")+'" style="background-image:linear-gradient(0deg,#051d1bec,transparent),url(/archive/'+it.key+'.webp)" title="'+Dd(it)+'"><span>'+it.date.slice(0,4)+"</span></button>").join(""),O("play").innerHTML=Fa(d?"pause":"play"),O("play").setAttribute("aria-label",d?"Pause timeline":"Play timeline"),O("mode").innerHTML=Fa(p?"columns-2":"image")+(p?"Compare dates":"Single image"),w("timeHelp").textContent=p?"Pick a frame":F===null?"Pick two years":"Compare "+X[F].date.slice(0,4)+" with\u2026",O("green").classList.toggle("chosen",u),O("rgb").classList.toggle("chosen",!u),r()}function j(){if(p)return null;let[X,it]=Z.map(Mt=>Mt.classes),ut=0;for(let Mt=0;Mt<X.length;Mt++)X[Mt]<4||X[Mt]>6||it[Mt]<4||it[Mt]>6||(ut+=+(it[Mt]===4)-+(X[Mt]===4));return ut*.04}function G(X){return X===null||!u?"":'<strong class="vegDelta">'+(X>0?"+":"")+X.toFixed(2)+" ha \xB7 Scene vegetation change</strong>"}async function tt(){N();let X=++T,it=s.frames,ut=it[c],Mt=it[h];delete k.dataset.archive,w("timeWait").hidden=!1,w("timeWait").textContent="Loading archive\u2026";try{let Et=await Promise.all([z(p?Mt:ut),z(Mt)]);if(X!==T||y)return;Z=Et;let jt=j();k.dataset.archive=JSON.stringify({region:t.indexOf(s),dates:p?[Mt.date]:[ut.date,Mt.date],delta:jt});for(let[me,H]of[["left",ut],["right",Mt]]){let oe=n.querySelector(".timeStamp."+me);oe.hidden=me==="left"&&p,oe.innerHTML=Dd(H)+(u?"<small>"+H.vegetation+"% of valid scene pixels</small>":"")}w("timeInfo").innerHTML=G(jt)+(u?'<span class="leafMark"></span> ':"")+(g?"White outline \xB7 Selected site":"6.4 km archive \xB7 "+s.name)+"<span> \xB7 Drag to pan</span>",w("timeWait").hidden=!0,W()}catch{!y&&X===T&&(mt(),N(),w("timeWait").textContent="Frame unavailable. Select another date.")}}function mt(){clearInterval(d),d=0}function wt(X){mt(),p?h=X:F===null?(F=X,X!==c&&X!==h&&(Math.abs(X-c)<=Math.abs(X-h)?c=X:h=X)):(F!==X&&(c=Math.min(F,X),h=Math.max(F,X)),F=null),tt()}function Pt(){mt(),F=null,p=!p,p||(c=0,h===0&&(h=s.frames.length-1),m=50),tt()}function Dt(){mt(),N(),w("timeSources").innerHTML='<div class="row"><h2>Scene details</h2><button data-tm="close" class="subtle">Close</button></div><p>Each image covers the same 6.4 km square at '+s.name+". The viewport crops the square to fill your screen. Drag to see the edges.</p><p>10 m true colour (a fixed display stretch across all dates) and 20 m scene classification from Sentinel-2 Level 2A. Green shows the vegetation class. Percentages refer to the whole archive square, among pixels classified as vegetation, bare ground or water. The net change compares only pixels valid on both dates across the entire 6.4 km square. Each 20 m pixel represents about 0.04 ha. This is a change in classification, independent of your outline or zoom. Seasonal conditions and processing changes affect the results. A colour difference alone cannot establish habitat loss.</p>"+s.frames.map(X=>"<p><b>"+Dd(X)+"</b> \xB7 "+X.valid+'% valid<br><a target="_blank" rel="noopener" href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'+X.scene+'">'+X.scene+"</a></p>").join("")+"<small>Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026) via Earth Search and AWS.</small>",w("timeSources").showModal()}function St(X){x=M(x*X,1,6),W()}n.onclick=X=>{let it=X.target.closest("button")?.dataset;if(it){if(it.year!==void 0)return wt(+it.year);switch(it.tm){case"in":St(1.4);break;case"out":St(1/1.4);break;case"center":C(),W();break;case"info":Dt();break;case"close":w("timeSources").close();break;case"rgb":case"green":u=it.tm==="green",tt();break;case"mode":Pt();break;case"play":if(d){mt(),N();break}F=null,p=!0,h=0,d=setInterval(()=>{if(h===s.frames.length-1){mt(),N();return}h++,tt()},1600),tt();break}}},w("region").onchange=X=>{mt(),F=null,s=t[+X.target.value],P.clear(),c=0,h=s.frames.length-1,p=!1,m=50,C(),tt()},S.onkeydown=X=>{["ArrowRight","ArrowLeft"].includes(X.key)&&(m=M(m+(X.key==="ArrowRight"?3:-3),3,97),W(),X.preventDefault())};for(let X of[S,U])X.onpointerdown=it=>{X.setPointerCapture(it.pointerId),I={x:_,y:b,l:it.clientX,t:it.clientY}},X.onpointermove=it=>{if(!X.hasPointerCapture(it.pointerId)||!I)return;let ut=U.getBoundingClientRect(),Mt=Math.max(ut.width,ut.height)*x;X===S?m=M(100*(it.clientX-ut.left)/ut.width,3,97):(_=I.x-(it.clientX-I.l)/Mt,b=I.y-(it.clientY-I.t)/Mt),W()};U.onwheel=X=>{X.preventDefault(),St(X.deltaY>0?.87:1.15)};let Xt=new ResizeObserver(()=>{U.width=k.clientWidth*1.5,U.height=k.clientHeight*1.5,W()});return Xt.observe(k),C(),tt(),()=>{y=!0,mt(),Xt.disconnect(),P.clear(),n.remove()}}var N1={Box:Ru,Map:nd,Folder:Zu,Layers3:Ua,Bookmark:Pu,Download:Ho,ChevronDown:ku,Menu:ad,Search:bd,Hand:Yu,Pentagon:pd,SquareDashedMousePointer:xc,Upload:Rd,Globe2:fc,Scan:Zo,Plus:qo,Minus:Wo,Satellite:vd,Layers:Ua,MapPin:Go,Pencil:fd,Check:Du,TriangleAlert:Na,SlidersHorizontal:Td,ArrowRight:Bo,ArrowUpRight:zo,ArrowLeft:Fo,Compass:Fu,Copy:Bu,Undo2:Pd,Trash2:Ed,FileJson:Gu,Printer:gd,Save:yd,X:Yo,Leaf:$u,ShieldCheck:Md,Info:ju,LocateFixed:Qu,Route:_d,Move:cd,CheckCircle2:uc,LoaderCircle:pc,FilePlus2:Wu,ArrowLeftRight:Eu,Droplets:zu,Clock:Nu,MousePointer2:ld,SquareDashed:_c,ChevronRight:Uu,RefreshCw:xd,FileText:qu,FolderOpen:Xu,ShieldAlert:wd,Maximize2:rd,Minimize2:od,Mountain:sd,Building2:Lu,View:Id,Focus:Vo,Orbit:hd,UserRound:vc,LogOut:ed,LockKeyhole:td,PanelRight:ud,History:Ju,Tent:Ad,Sparkles:gc,Play:md,Pause:dd,Columns2:dc,Image:Ku,Shuffle:Sd,Car:Iu,Users:Ld,ChevronLeft:Ou,Eye:Vu,EyeOff:Hu,Move3d:mc,TreePine:Cd,MapPinned:id,RotateCcw:Xo},At=n=>document.getElementById(n),Ue=n=>'<i data-lucide="'+n+'"></i>',on=()=>ag({icons:N1}),Wn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),li=(n,t=2)=>Number(n).toLocaleString("en-US",{maximumFractionDigits:t}),Gi=n=>n>0&&n<50?"<0.01":li(n/1e4),Fd=["#ddae67","#438c5f","#539fc2","#bb7959","#9fb956","#9394b5"],ts=["Bare or sparse","Vegetation","Water & wetland","Built-up land","Cropland","Unknown"],F1='<a href="https://esa-worldcover.org/en/data-access">\xA9 ESA WorldCover 2021</a> \xB7 Modified Copernicus Sentinel (2021, 2026)',Gd=[["Al Dhafra",23.94,52.88,8],["Liwa Oasis",23.1403,53.7771,15],["Al Mirfa",24.095,53.49,14],["Madinat Zayed",23.652,53.704,13],["Moreeb Dune",22.971,53.786,14],["Ghayathi",23.84,52.81,13],["Ruwais",24.112,52.729,13],["Sir Bani Yas Island",24.32,52.59,12],["Dalma Island",24.49,52.29,12],["Sila",24.06,51.75,13],["Al Dhannah",24.11,52.73,13],["Marawah Island",24.3,53.25,12]],we=Ge.default.map("map",{minZoom:6,maxZoom:19,zoomControl:!1,attributionControl:!1,zoomSnap:.25,maxBounds:[[21.5,49],[26.3,56.5]],maxBoundsViscosity:.85,preferCanvas:!1}).setView([23.1403,53.7771],16);Ge.default.control.attribution({prefix:!1}).addTo(we);var Mc=ng(we),mr=At("planner"),$o=()=>mr.classList.contains("compact");function qr(n){mr.classList.toggle("compact",!n),At("fold").setAttribute("aria-expanded",String(n)),At("fold").title=n?"Minimise site details":"Expand site details",At("fold").setAttribute("aria-label",At("fold").title)}function Wd(n){let t=At("expandMap");mr.classList.toggle("immersive",n),t.setAttribute("aria-pressed",String(n)),t.title=n?"Restore planner":"Full map",t.setAttribute("aria-label",t.title),t.innerHTML=Ue(n?"minimize-2":"maximize-2"),on(),we.invalidateSize({pan:!0,animate:!1}),document.querySelector("header").inert=n}function pg(){let{x:n,y:t}=we.getSize(),e=mr.classList.contains("immersive")||ve!=="pan";if(innerWidth<=850){let s=e?66:Math.min(t*.48,$o()?194:250);return{paddingTopLeft:[31,Math.min(t*.28,ve!=="pan"?150:117)],paddingBottomRight:[44,s]}}let o=e?0:$o()?Math.min(245,n*.2):At("sitePanel").offsetWidth+24;return{paddingTopLeft:[Math.min(100,n*.12),Math.min(83,t*.2)],paddingBottomRight:[Math.max(58,o),Math.min(74,t*.16)]}}Ge.default.control.scale({imperial:!1,position:"bottomright",maxWidth:100}).addTo(we);var kd={maxZoom:19,keepBuffer:1,updateWhenIdle:!0},Bd={sat:Ge.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{...kd,attribution:'Imagery \xA9 <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community'}),street:Ge.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{...kd,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}),cover:Ge.default.tileLayer("/tiles/{z}/{x}/{y}.png",{...kd,maxNativeZoom:16,attribution:F1})},Ko,hg,mg=0,zd=0;function gi(n,t=4600){clearTimeout(hg),(document.body.classList.contains("in3d")?At("world"):At("stage")).append(At("toast")),At("toast").textContent=n,At("toast").hidden=!1,hg=setTimeout(()=>At("toast").hidden=!0,t)}function qd(n){Ko&&we.removeLayer(Bd[Ko]),Ko=n,At("layerLabel").textContent={sat:"Satellite",cover:"Land cover",street:"Streets"}[n],mg=zd=0,Bd[n].addTo(we);for(let t of At("layers").children)t.classList.toggle("on",t.dataset.act===n);At("legend").hidden=n!=="cover",At("legend").innerHTML=ts.map((t,e)=>'<span><i class="dot" style="background:'+Fd[e]+'"></i>'+t+"</span>").join("")}for(let n of["sat","street"])Bd[n].on("tileload",()=>{Ko===n&&zd++}).on("tileerror",()=>{Ko===n&&++mg>=4&&!zd&&(qd("cover"),gi("Online tiles unavailable. Showing local land cover."))});var B1=[[53.77536,23.14125],[53.77696,23.14193],[53.77933,23.14097],[53.77965,23.13972],[53.77774,23.13849],[53.77517,23.1391]],bn=n=>n.map(([t,e])=>[e,t]),gg=n=>[n.latlng.lng,n.latlng.lat],Tc=()=>crypto.randomUUID(),pt={id:Tc(),name:"Liwa Oasis",A:null,B:null,exclude:[],radius:600,inputs:[1e3,1.5,60],checks:{},example:!0},Re="A",Ve="overview",ve="pan",Be=[],Di=!1,fr=[],xi=!1,Jo=Ge.default.layerGroup().addTo(we),bc=Ge.default.layerGroup().addTo(we),ug=Ge.default.layerGroup().addTo(we);function z1(){if(ug.clearLayers(),At("stage").classList.toggle("far",we.getZoom()<=12),!(we.getZoom()>12))for(let[n,t,e]of Gd.slice(1,-2))Ge.default.marker([t,e],{icon:Ge.default.divIcon({className:"locality",html:n,iconSize:[120,20]}),interactive:!1}).addTo(ug)}we.on("zoomend",z1);function wn(){let n=[pt.A,pt.B].filter(Boolean).flatMap(t=>t.coords);n.length?we.fitBounds(bn(n),{...pg(),maxZoom:17.5,animate:!1}):Hd()}function Hd(){we.fitBounds([[22.55,51.47],[24.78,54.25]],{...pg(),animate:!1})}var H1=(n,t)=>'<div class="badge '+n+'"><b>'+n+"</b>"+Gi(t.area)+" ha</div>";function Va(){Jo.clearLayers();for(let n of pt.exclude)Ge.default.polygon(bn(n),{color:"#f8c6c5",dashArray:"5 5",weight:2,fillColor:"#c33644",fillOpacity:.45,interactive:!1}).addTo(Jo);for(let n of["A","B"]){let t=pt[n];if(!t||ve==="draw"||(ve==="edit"||ve==="move")&&n===Re)continue;let e=bn(t.coords),r=Re===n,o=n==="A"?"#e1ff70":"#74ebfa";Ge.default.polygon(e,{color:"#152d2b",weight:5,opacity:.5,fill:!1,interactive:!1}).addTo(Jo);let s=Ge.default.polygon(e,{color:o,weight:r?3:2.5,fillOpacity:r?.24:.16,dashArray:r?null:"9,5",interactive:ve==="pan",bubblingMouseEvents:!1}).addTo(Jo);if(s.on("click",()=>jo(n)),ve==="pan"){let c=s.getCenter();Ge.default.marker(c,{icon:Ge.default.divIcon({className:"siteBadge",html:H1(n,t),iconSize:[106,32]}),interactive:!0}).on("click",()=>jo(n)).addTo(Jo)}}}function jo(n){ve!=="pan"||!pt[n]||Di||(Re=n,Va(),qi())}function pr(n){Yr&&(we.removeLayer(Yr),Yr=null),ve=n,mr.classList.toggle("sketch",n!=="pan"),Be=[],fr=[],bc.clearLayers(),n!=="pan"&&At("stage").scrollIntoView({block:"nearest"}),(n==="edit"||n==="move")&&(wn(),Be=structuredClone(pt[Re].coords)),n==="pan"?(we.doubleClickZoom.enable(),we.getContainer().classList.remove("drawing")):(we.doubleClickZoom.disable(),we.getContainer().classList.add("drawing")),At("tools").hidden=n==="pan",At("toolbar").hidden=n!=="pan",Va(),Zr(),qi()}function Zr(){if(bc.clearLayers(),ve==="pan")return;let n=ve==="edit"||ve==="move";At("tools").innerHTML='<div class="toolText">'+(ve==="move"?"Drag the center handle to move":n?"Drag points \u2022 tap an edge to add \u2022 right-click to remove":(ve==="exclude"?"Exclude area":"New site")+" \xB7 "+Be.length+" points \xB7 "+(Be.length<3?"Tap map to add points":"Tap first point to close"))+'</div><div class="toolButtons"><button data-act="back" '+((n?!fr.length:!Be.length)?"disabled":"")+">"+Ue("undo-2")+'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" '+(Be.length<3||Di?"disabled":"")+">"+Ue("check")+(n?"Apply":"Finish")+"</button></div>",on();let t=ve==="exclude"?"#ff9a88":"#e2ff89",e=bn(Be),r=(e.length>=3?Ge.default.polygon:Ge.default.polyline)(e,{color:t,weight:3,dashArray:"7 4",fillOpacity:.25,interactive:ve==="edit",bubblingMouseEvents:!1}).addTo(bc);ve==="edit"&&r.on("click",s=>{let c=we.latLngToLayerPoint(s.latlng),h=-1,u=14;e.forEach((d,p)=>{let m=Ge.default.LineUtil.pointToSegmentDistance(c,we.latLngToLayerPoint(d),we.latLngToLayerPoint(e[(p+1)%e.length]));m<u&&(u=m,h=p)}),h!==-1&&Be.length<200&&(fr.push(structuredClone(Be)),Be.splice(h+1,0,gg(s)),Zr())}),(ve==="move"?[r.getCenter()]:e).forEach((s,c)=>{let h=Ge.default.marker(s,{icon:Ge.default.divIcon({className:"node "+(c?"":"first")+(ve==="move"?" moving":""),html:ve==="move"?Ue("move"):"",iconSize:ve==="move"?[38,38]:[14,14]}),draggable:n,keyboard:!0,autoPan:!0}).addTo(bc);h.on("click",()=>{!n&&c===0&&e.length>=3&&Xd()}),h.on("contextmenu",()=>{ve==="edit"&&Be.length>3&&(fr.push(structuredClone(Be)),Be.splice(c,1),Zr())}),h.on("dragstart",()=>fr.push(structuredClone(Be))),h.on("drag",()=>{let u=h.getLatLng();ve==="move"?Be=fr.at(-1).map(([d,p])=>[d+u.lng-s.lng,p+u.lat-s.lat]):Be[c]=[u.lng,u.lat],r.setLatLngs(bn(Be))}),h.on("dragend",Zr)}),on()}we.on("click",n=>{if(At("suggest").hidden=!0,!(!["draw","exclude"].includes(ve)||Di)){if(Be.length>=200)return gi("Limit of 200 points reached.");Be.length&&n.latlng.distanceTo(bn([Be.at(-1)])[0])<1||(Be.push(gg(n)),Zr())}});async function Mn(n,t="analyze"){let e=await fetch("/api/"+t,{method:n===void 0?"GET":"POST",signal:AbortSignal.timeout(45e3),headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),r=await e.json();if(!e.ok)throw Object.assign(Error(r.error||"Unable to process request."),{status:e.status});return r}function V1(n){let t=Ge.default.latLng(n[1],n[0]),e=Gd.slice(1).map(([r,o,s])=>[t.distanceTo([o,s]),r]).sort((r,o)=>r[0]-o[0]);return e[0][0]<2e4?e[0][1]:"Al Dhafra"}async function za(n){if(!Di){Di=!0,qi();try{await n()}catch(t){gi(t.message||"Unable to complete action.",7e3)}finally{Di=!1,qi(),ve!=="pan"&&Zr()}}}async function Xd(){Be.length<3||await za(async()=>{let n=ve,t=await Mn({coords:Be,exclude:pt.exclude});if(n==="exclude"){if(pt.exclude.length>=25)throw Error("Maximum of 25 exclusions reached.");let e=[...pt.exclude,t.coords],r=await Mn({coords:pt.A.coords,exclude:e});pt.exclude=e,pt.A=r,pt.B=null,delete pt.checks.B,Re="A",Ve="overview"}else n==="draw"?Ac(t):(Re==="B"&&(t.distance=we.distance(bn([pt.A.center])[0],bn([t.center])[0]),pt.total=null),pt[Re]=t,delete pt.checks[Re],pt.example=!1,Re==="A"&&delete pt.origin,Re==="A"&&(pt.B=null,delete pt.checks.B),Ve="overview");xi=!0,pr("pan"),wn(),gi(n==="exclude"?"Exclusion added. Run a new search.":"Footprint analyzed.")})}function Ac(n,t){pt={...pt,revision:void 0,updated:void 0,total:null,id:Tc(),A:n,B:null,exclude:[],name:t||V1(n.center),example:!1,origin:void 0,checks:{}},Re="A",Ve="overview"}async function wc(){await za(async()=>{let n=await Mn({coords:pt.A.coords,radius:pt.radius,exclude:pt.exclude});pt.total=n.total,pt.B=n.best,delete pt.checks.B,Re=pt.B?"B":"A",Ve=pt.B?"compare":"overview",pt.B&&qr(!0),xi=!0,Va(),wn(),pt.B||gi("No better location passed these filters. Try a wider radius or a different footprint.",7200)})}var dg="";function qi(){Ve!==dg&&(At("insight").scrollTop=0,dg=Ve);let n=pt[Re];if(!n){At("siteTop").innerHTML='<div class="empty">Reading environmental data\u2026</div>',on();return}let t=Re;At("siteTop").innerHTML='<div class="row"><span class="eyebrow">'+(pt.example?"Al Dhafra \xB7 Example":"Al Dhafra \xB7 Site plan")+"</span>"+(pt.B?'<div class="switch"><button data-act="A" class="'+(t==="A"?"on":"")+'">Site A</button><button data-act="B" class="'+(t==="B"?"on":"")+'">Site B</button></div>':"")+'</div><div class="heading"><h1><button data-act="fold" title="Toggle site details">'+Wn(pt.name)+'</button></h1><button data-act="rename" aria-label="Rename site">'+Ue("pencil")+'</button></div><button class="copy" data-act="copy">'+Ue("map-pin")+n.center[1].toFixed(5)+"\xB0 N, "+n.center[0].toFixed(5)+"\xB0 E "+Ue("copy")+"</button>",At("tabs").innerHTML=[["overview","Overview"],["checks","Habitats"],["water","Refills"],...pt.B?[["compare","Compare"]]:[]].map(([r,o])=>'<button data-act="'+r+'" class="'+(Ve===r?"on":"")+'">'+o+"</button>").join("");let e=pt.checks[t];At("insight").innerHTML=Ve==="overview"?W1(n,e):Ve==="checks"?q1(e):Ve==="water"?Z1():X1(),At("foot").innerHTML=ve!=="pan"?'<div class="muted">Finish drawing or cancel to return to your plan.</div>':Di?'<button class="green wide" disabled>'+Ue("loader-circle")+"Processing\u2026</button>":Ve==="water"?'<button class="green wide" data-act="event">'+Ue("tent")+" Plan event in 3D</button>":Ve==="checks"?'<button class="green wide" data-act="runChecks">'+Ue("shield-check")+(e?"Refresh":"Check")+" site "+Re+'</button><div class="fine">Shares the outline with AD-SDI and, if needed, EAD.</div>':Ve==="compare"?'<button class="green wide" data-act="reject">'+Ue("refresh-cw")+'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>':'<div class="split"><button class="green" data-act="find">'+Ue("route")+(pt.B?"Search again":"Find alternative")+Ue("arrow-right")+'</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">'+Ue("sliders-horizontal")+'</button></div><div class="fine">Same shape \xB7 '+li(pt.radius)+" m radius \xB7 Land cover only</div>",Ve==="checks"&&Mc.sync(),Ve==="water"&&xg(),on()}function G1(n,t){return'<div class="stats">'+[n,t].map(([e,r,o])=>"<div><span>"+e+"</span><b>"+r+" <em>"+o+"</em></b></div>").join("")+"</div>"}function W1(n,t){let e=n.cover.map((c,h)=>({n:c,i:h,p:c/n.area*100})).sort((c,h)=>h.n-c.n),r=c=>c>0&&c<.05?"&lt;0.1":li(c,1),o=t?.counts.some(c=>c>0),s="ESA WorldCover 2021"+(n.sentinel?" + Sentinel-2, Dec 2026"+(n.sentinel<.999?" ("+li(n.sentinel*100,1)+"% coverage)":""):"");return G1(["Site area",Gi(n.area),"ha"],$o()?["Vegetation",Gi(n.cover[1]),"ha"]:["Perimeter",n.perimeter<1e3?li(n.perimeter,0):li(n.perimeter/1e3),n.perimeter<1e3?"m":"km"])+'<h2>Land cover</h2><div class="stack">'+e.map(({p:c,i:h})=>'<div style="background:'+Fd[h]+";width:"+c+'%"></div>').join("")+"</div>"+e.filter(({n:c},h)=>c>.01||h<3).map(({i:c,n:h,p:u})=>'<div class="metric"><span><i class="dot" style="background:'+Fd[c]+'"></i>'+ts[c]+"</span><small>"+Gi(h)+" ha</small><b>"+r(u)+"%</b></div>").join("")+'<details class="dataNote"><summary>How we measured this</summary><p>'+s+" \xB7 "+n.resolution+' m grid. Areas show overlap with mapped land classes. Check conditions on site.</p><button class="text" data-act="sources">See all sources</button></details>'+(n.excluded||n.cover[2]+n.cover[3]+n.cover[4]+n.cover[5]>.001?'<div class="warn">'+Ue("triangle-alert")+(n.excluded?"Overlaps a drawn exclusion.":"The search avoids built areas, water, crops and unmapped land.")+"</div>":"")+(t?'<button class="callout" data-act="checks">'+Ue("shield-alert")+"<span><b>"+(o?"Habitat overlap flagged":t.counts.includes(null)?"Incomplete habitat check":"Habitat review")+"</b><small>"+(o?"Review official matches before planning.":"View the last screening result.")+"</small></span>"+Ue("chevron-right")+"</button>":"")+(pt.exclude.length?'<button class="text" data-act="undoEx">Undo last exclusion ('+pt.exclude.length+")</button>":"")}function q1(n){return"<div class='checkIntro'>Site "+Re+" \xB7 "+(n?n.counts.filter(Number.isInteger).length+" of 6 checked":"Select an eye to view a layer")+"</div>"+Wr.map((t,e)=>{let r=n?.counts[e],o=hc(n,e);return'<div class="check"><button class="seeLayer" data-habitat="'+e+'" data-act="habitat'+e+'">'+Ue("eye")+"</button><div><span>"+t+'</span><a target="_blank" rel="noopener" href="'+o.url+'">'+o.label+" "+Ue("arrow-up-right")+'</a></div><b class="'+(r>0?"amber":"")+'">'+(n?r==null?"Unknown":r===0?"No match":r+" found":"\u2014")+"</b></div>"}).join("")+(n?'<p class="muted">'+(n.archived?"Challenge snapshot \xB7 ":"Checked \xB7 ")+Wn(new Date(n.time).toLocaleString())+"</p>"+(n.counts.some(t=>t===null)?'<p class="partialCheck" role="status">Only '+n.counts.filter(t=>t!==null).length+" of 6 layers responded. Unknown layers still need review.</p>":""):"")+'<p class="warn">'+Ue("triangle-alert")+'Check matches in the field. Zero matches or a blank map cannot establish clearance.</p><small class="note">Protected areas can include proposals. EAD fallback maps may differ. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'}function X1(){let{A:n,B:t}=pt,e=n.cover[1]-t.cover[1];return"<h2>Site comparison</h2><p>"+li(t.distance,0)+" m between centers \xB7 "+(pt.total===null?"Manual comparison":li(pt.total)+" positions tested")+"</p>"+(Math.abs(n.area-t.area)>5?'<p class="warn">Footprints differ in size. A: '+Gi(n.area)+" ha \xB7 B: "+Gi(t.area)+" ha</p>":"")+'<div class="result"><b>'+Gi(Math.abs(e))+" ha</b><div>"+(Math.abs(e)<.01?"No change in":e>0?"Less":"More")+' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>'+ts.map((r,o)=>n.cover[o]===0&&t.cover[o]===0?"":'<div class="metric"><span>'+r+"</span><b>"+Gi(n.cover[o])+"</b><b>"+Gi(t.cover[o])+"</b></div>").join("")+'<p>We prioritise lower vegetation overlap, then shorter moves.</p><button class="rim wide" data-act="reviewB">Review site B habitats '+Ue("arrow-right")+'</button><small class="note">Local permissions and access remain unverified. Check official layers for both sites.</small>'}function Z1(){return"<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>"+["Visitor-days","Beverage litres per visitor-day","Share supplied by refills (%)"].map((n,t)=>"<label>"+n+'<input id="water'+t+'" data-water="'+t+'" type="number" min="0" step="'+(t===1?"0.1":"1")+'" max="'+[1e7,100,100][t]+'" value="'+pt.inputs[t]+'"></label>').join("")+'<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'}function xg(){let n=[0,1,2].map(s=>At("water"+s));if(n.some(s=>!s.value||!s.validity.valid)){At("waterResult").textContent="Enter valid nonnegative values and 0\u2013100%.";return}pt.inputs=n.map(s=>+s.value);let[t,e,r]=pt.inputs,o=t*e*r/100;At("waterResult").innerHTML='<div class="result"><b>'+li(o)+" L</b>via refills out of "+li(t*e)+" L<br>"+li(o*2)+" half-litre bottle equivalents</div>"}function Wi(n,t){At("modal").innerHTML='<div class="row"><h2>'+n+'</h2><button class="subtle" data-act="close" aria-label="Close">'+Ue("x")+"</button></div>"+t,At("dialog").open||At("dialog").showModal(),on()}var an=()=>At("dialog").close(),Oe=(n,t,e,r="")=>'<button class="option" data-act="'+n+'">'+Ue(t)+"<span>"+e+(r?"<small>"+r+"</small>":"")+"</span>"+Ue("chevron-right")+"</button>",Zd="darb.earth.v2",Sc=[],Od=!1;function Y1(){Wi("Plan in Al Dhafra","<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. Compare the two sites and see how much vegetation each covers.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to check agency records. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Studio</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Agency checks share the selected boundary with AD-SDI and, if needed, EAD on request.</small>"+Oe("challenge","sparkles","Take the Liwa Challenge","Pick a site and uncover a habitat conflict")+Oe("event","tent","Plan in 3D","Place tents, parking and refill points")+Oe("time","history","Satellite time machine","Compare six dates across Al Dhafra")+Oe("sample","map-pin","Open Liwa example")+Oe("close","arrow-right","Continue exploring"))}function Yd(){let n=JSON.parse(localStorage.getItem(Zd)||"[]");if(!Array.isArray(n))throw Error("Browser storage is unavailable.");return n}async function fg(n=!1){if(Od)return;Od=!0;let t=pt,e=structuredClone(pt),r=JSON.stringify(pt);n&&(e.id=Tc(),delete e.revision,e.name=e.name.slice(0,44)+" copy");let o=document.querySelector("header [data-act=save]");o.disabled=!0;try{{let s=Yd().filter(c=>c.id!==e.id);e.updated=Date.now(),localStorage.setItem(Zd,JSON.stringify([e,...s]))}pt===t&&(JSON.stringify(pt)===r&&(xi=!1),Object.assign(pt,{id:e.id,name:e.name,updated:e.updated,revision:e.revision}),yn&&At("planTitle")?At("planTitle").textContent=pt.name:qi()),gi("Saved in My plans on this browser.")}catch(s){Wi("Save interrupted","<p>"+Wn(s.message)+"</p>"+(s.status===409?Oe("saveCopy","copy","Save as a new plan")+Oe("plans","folder","My plans"):"")+Oe("download","download","Export GeoJSON"))}finally{o.disabled=!1,Od=!1}}async function _g(){Sc=Yd();let n=Sc;Wi("My plans","<p>Saved in this browser. Export GeoJSON for a portable copy.</p>"+(n.length?'<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>':"")+'<div id="savedRows">'+n.map((t,e)=>'<div class="flex">'+Oe("load"+e,"folder-open",Wn(t.name),Gi(t.area??t.A.area)+" ha \xB7 "+new Date(t.updated).toLocaleDateString()+(t.revision?" \xB7 v"+t.revision:""))+'<button class="subtle" aria-label="Delete plan" data-act="delete'+e+'">'+Ue("trash-2")+"</button></div>").join("")+'<p class="empty" '+(n.length?"hidden":"")+">No plans found.</p></div>"+Oe("new","file-plus-2","Draw a new site")+Oe("import","upload","Import GeoJSON")+Oe("sample","map-pin","Open Liwa example")),n.length&&(At("filterPlans").oninput=t=>{let e=0;At("savedRows").querySelectorAll(".flex").forEach((r,o)=>{r.hidden=!n[o].name.toLowerCase().includes(t.target.value.trim().toLowerCase()),r.hidden||e++}),At("savedRows").querySelector(".empty").hidden=!!e})}async function J1(n){let t=Sc[n];confirm("Delete this saved plan?")&&(localStorage.setItem(Zd,JSON.stringify(Yd().filter(e=>e.id!==t.id))),t.id===pt.id&&(pt.id=Tc(),delete pt.revision,xi=!0),await _g())}async function K1(n){if(!Qo())return;let e=Sc[n];Gn("planner"),pt=e,Re="A",Ve="overview",xi=!1,an(),pr("pan"),wn()}async function Ud(n){try{await n()}catch(t){Wi("Workspace unavailable","<p>"+Wn(t.message)+"</p>"+Oe("plans","refresh-cw","Retry"))}}async function j1(){if(qd("sat"),await bg(),!pt.A)throw Error("Unable to read environmental data.");Mg()}async function vg(){try{await j1()}catch(n){Wi("Darb Earth is unavailable","<p>"+Wn(n.message)+"</p>"+Oe("retryStart","refresh-cw","Reconnect"))}}function yg(){Wi("Data sources",'<h3>Satellite time machine</h3><p>36 Sentinel-2 Level 2A scenes across six 6.4 km windows. Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026). See Scene details for acquisition IDs, dates and classification limits.</p><h3>3D surface \xB7 Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011\u20132015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>'+lc+'</small><h3>Buildings \xB7 Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover \xB7 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 \xB7 6 December 2026</h3><p>Two 4.2 \xD7 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site '+Re+": "+li(pt[Re].sentinel*100,1)+'%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>The planner queries <a href="https://arcgis.sdi.abudhabi.ae/agspublish/rest/services/OpenData/ADSDI_OpenData/MapServer" target="_blank">Abu Dhabi Spatial Data Infrastructure (AD-SDI)</a> on request. If a count fails, that category is checked against <a href="https://edp.ead.ae/" target="_blank">Environment Agency \u2013 Abu Dhabi</a> (EAD) using Al Daleela, Critical Habitats or Habitat Map 2020. Herb dunes use subtype 4140 and coastal sabkha 3100. Counts refer to features, not hectares. Sources may differ in vintage and coverage. Eye buttons send the visible map extent to AD-SDI for a reference image. The Liwa Challenge replays a dated EAD snapshot. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search translates your shape in 10 m steps. Always verify roads, ownership and protected boundaries locally.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles \xA9 Esri and contributors. Street tiles \xA9 OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>')}function $1(){return{type:"FeatureCollection",features:[pt.A,pt.B,...pt.exclude.map(n=>({coords:n}))].map((n,t)=>{if(!n)return null;let e=n.coords.slice();e.reduce((s,[c,h],u)=>{let[d,p]=e[(u+1)%e.length];return s+c*p-h*d},0)<0&&e.reverse();let o=["A","B"][t]||"exclusion";return{type:"Feature",geometry:{type:"Polygon",coordinates:[[...e,e[0]]]},properties:{name:pt.name,event_layout:n.layout||void 0,role:o,area_m2:n.area,perimeter_m:n.perimeter,land_cover_m2:n.cover&&Object.fromEntries(ts.map((s,c)=>[s,n.cover[c]])),grid_m:n.resolution,terrain_summary:n.terrain??null,terrain_credit:n.terrain?lc:void 0,projection:n.epsg,sentinel_fraction:n.sentinel,radius_m:pt.radius,refill_inputs:pt.inputs,checks:pt.checks[o],layer_order:Wr,layer_sources:pt.checks[o]?Wr.map((s,c)=>hc(pt.checks[o],c)):void 0,source:"ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 \xB7 \xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",review:"Preliminary. Verify all boundaries locally."}}}).filter(Boolean)}}function Q1(){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify($1(),null,2)],{type:"application/geo+json"})),n.download=pt.name.replace(/[^\p{L}\p{N} -]/gu,"")+" - Darb Earth.geojson",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e3)}function tw(){let[n,t,e]=pt.inputs;At("print").innerHTML="<h1>Darb Earth \xB7 "+Wn(pt.name)+"</h1><p>Al Dhafra \u2022 "+new Date().toLocaleString()+" \xB7 Preliminary site screening</p>"+["A","B"].filter(r=>pt[r]).map(r=>{let o=pt[r],s=pt.checks[r];return"<h2>Site "+r+" \xB7 "+Gi(o.area)+" ha</h2><p>"+o.center.slice().reverse().map(c=>c.toFixed(6)).join(", ")+" \xB7 Perimeter "+li(o.perimeter)+" m \xB7 Grid "+o.resolution+" m</p><p>"+ts.map((c,h)=>c+" "+Gi(o.cover[h])+" ha").join(" \xB7 ")+(o.terrain?"</p><p>Surface elevation "+li(o.terrain.minimum,0)+" to "+li(o.terrain.maximum,0)+" m \xB7 Mean surface slope "+li(o.terrain.slope,1)+"\xB0":"")+"</p><p>Official checks: "+(s?Wr.map((c,h)=>c+" "+(s.counts[h]??"unknown")+" ("+hc(s,h).label+")").join(" \xB7 ")+" ("+new Date(s.time).toLocaleString()+")":"not requested")+"</p>"}).join("")+"<h2>Refill scenario</h2><p>"+n+" visitor-days \xD7 "+t+" L \xD7 "+e+"% = "+li(n*t*e/100)+" L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. "+(pt.A.terrain?lc:"")+"</small>",window.print()}function Qo(){return!xi||confirm("Replace your current plan? Unsaved changes will be lost.")}function Nd(n){let t=n.type==="Feature"?n.geometry:n;if(t.type!=="Polygon"||t.coordinates.length!==1)throw Error("Use a single-ring GeoJSON Polygon without holes.");let e=t.coordinates[0].map(r=>r.slice(0,2));return JSON.stringify(e.at(-1))===JSON.stringify(e[0])&&e.pop(),e}At("geo").onchange=async n=>{let t=n.target.files[0];n.target.value="",!(!t||!Qo())&&await za(async()=>{if(t.size>1e6)throw Error("Use a GeoJSON file smaller than 1 MB.");let e=JSON.parse(await t.text()),r=e.type==="FeatureCollection"?e.features:[e];if(!r.length||r.length>27||r.slice(1).some(p=>!["B","exclusion"].includes(p.properties?.role)))throw Error("Choose a single Polygon or a Darb Earth export.");let o=r[0],s=r.filter(p=>p.properties?.role==="exclusion").map(Nd),c=await Mn({coords:Nd(o),exclude:s}),h=r.find(p=>p.properties?.role==="B"),u=h?await Mn({coords:Nd(h),exclude:s}):null;u&&(u.distance=we.distance(bn([c.center])[0],bn([u.center])[0])),Ac(c,String(o.properties?.name||t.name.replace(/\.[^.]*$/,"")).slice(0,50)),pt.exclude=s,pt.B=u,pt.total=null,[300,600,1e3,2e3].includes(o.properties?.radius_m)&&(pt.radius=o.properties.radius_m);let d=o.properties?.refill_inputs;Array.isArray(d)&&d.length===3&&d.every((p,m)=>Number.isFinite(p)&&p>=0&&p<=[1e7,100,100][m])&&(pt.inputs=d),xi=!0,pr("pan"),wn(),gi("Imported and reanalyzed. Recheck habitats for this plan.")})};var Ba=[],Yr=null;function Jd(){let n=At("search").value.trim().toLowerCase(),t=n.split(/[,\s]+/).map(Number);Ba=Gd.filter(([e])=>e.toLowerCase().includes(n)),t.length===2&&t[0]>=22.5&&t[0]<=25.35&&t[1]>=51&&t[1]<=54.65&&Ba.unshift(["Coordinates",...t,16]),At("suggest").hidden=!1,At("suggest").innerHTML='<span class="eyebrow">'+(n?"Search results":"Explore Al Dhafra")+"</span>"+Ba.map(([e,r,o],s)=>'<button data-act="loc'+s+'">'+Ue("map-pin")+e+"<small>"+r.toFixed(3)+", "+o.toFixed(3)+"</small></button>").join("")+(Ba.length?"":"<p>Search a listed place or enter latitude, longitude within the region.</p>"),on()}At("search").onfocus=Jd;At("search").oninput=Jd;At("search").onkeydown=n=>{n.key==="Enter"&&Ba.length&&Ha("loc0")};async function bg(){await za(async()=>{let n=await Mn({coords:B1});Ac(n,"Liwa Oasis"),pt.example=!0,pt.radius=600,xi=!1,pr("pan"),wn()})}var yn=null,Vd=null,vn="planner",Xr=0,wg={step:0,choice:0,active:0},Kd=["planner","twin","event","time","challenge"];function Mg(){let n=location.hash.slice(1);Gn(Kd.includes(n)?n:"planner")}function jd(n){vn=n,document.body.dataset.view=n,document.querySelectorAll("nav [data-act],#mobileViews [data-act]").forEach(e=>{let r=e.dataset.act===(n==="event"?"twin":n);e.classList.toggle("selected",r),r?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")});let t=n==="planner"?"":"#"+n;location.hash!==t&&history.replaceState(null,"",location.pathname+location.search+t)}function ew(){++Xr,Vd?.(),Vd=null,At("feature").hidden=!0,At("feature").replaceChildren(),document.body.classList.remove("featureOpen")}async function Gn(n){if(Di||!pt.A)return;if(ve!=="pan")return gi("Finish drawing or cancel before changing views.");if(mr.classList.contains("immersive")&&Wd(!1),an(),yn&&Ec(),ew(),jd(n),window.scrollTo(0,0),n==="planner"){we.invalidateSize(),Yr==null&&wn(),Mc.refresh();return}if(n==="twin"||n==="event")return iw(n==="event");let t=Xr;document.body.classList.add("featureOpen"),At("feature").hidden=!1,At("feature").innerHTML='<div id="featureBusy" role="status">Opening '+(n==="time"?"satellite archive":"Liwa Challenge")+"\u2026</div>";try{let e=await fetch(n==="time"?"/archive/index.json":"/liwa.json",{signal:AbortSignal.timeout(3e4)});if(!e.ok)throw Error();let r=await e.json();if(t!==Xr)return;let o=document.createElement("div");At("feature").replaceChildren(o),Vd=n==="time"?cg(o,r,pt[Re],on):og(o,r,async(s,c)=>{if(Qo())try{let h=await Mn({coords:s.coords});if(t!==Xr)return;Ac(h,"Liwa \xB7 Site "+c),pt.example=!0,pt.origin=c,xi=!1,pt.checks.A={counts:s.counts,archived:!0,time:Date.parse(s.time)},Va(),qi(),Gn("event")}catch(h){Wi("Unable to open site","<p>"+Wn(h.message)+"</p>")}},wg)}catch(e){if(Xr!==t)return;console.error(e),At("feature").innerHTML='<div id="featureBusy"><button class="green" data-act="'+n+'">Could not load view \xB7 Retry</button></div>'}}window.addEventListener("hashchange",Mg);function iw(n=!1){if(!(yn||Di||!pt.A)){if(ve!=="pan")return gi("Finish your outline before opening the 3D twin.");an(),document.body.classList.add("in3d"),document.querySelector('nav [data-act="planner"]').classList.remove("selected"),jd(n?"event":"twin"),yn=eg({studio:n,changed:()=>{xi=!0},state:pt,selected:Re,api:Mn,ink:on,onSelect:t=>{Re=t},leave:Ec}),window.scrollTo(0,0)}}function Ec(n=!1){yn&&(At("stage").append(At("toast")),yn(),yn=null,jd("planner"),document.body.classList.remove("in3d"),document.querySelector('nav [data-act="planner"]').classList.add("selected"),document.querySelector('nav [data-act="twin"]').classList.remove("selected"),we.invalidateSize(),Va(),qi(),window.scrollTo(0,0),n&&(qr(!0),pt.B?(Ve="compare",qi(),wn()):wc()))}function Ha(n){if(n==="expandMap")return Wd(!mr.classList.contains("immersive"));if(n==="fold"){$o()?qr(!0):(Ve="overview",qr(!1)),qi();return}if(/^habitat[0-5]$/.test(n)){let t=Number(n.slice(-1));Mc.show(t),innerWidth<=850&&Mc.active()>=0&&(Ve="overview",qr(!1),qi());return}if(!(n==="editTools"&&ve!=="pan")){if(["edit","move","exclude"].includes(n)&&an(),n==="retryStart")return an(),vg();if(n==="guide")return Y1();if(n==="saveCopy")return an(),fg(!0);if(Kd.includes(n))return Gn(n);if(n==="layoutFile"){an();let t=pt[Re].layout;if(!t)return;let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(Gf(t),null,2)],{type:"application/geo+json"})),e.download="Darb-Earth-layout.geojson",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e3);return}if(vn!=="planner"&&["new","sample","import"].includes(n)&&Gn("planner"),yn&&["planner","import","new","sample"].includes(n)&&Ec(),!(Di&&!["close","plus","minus","fit","sat","cover","street"].includes(n))){if(n==="close"){an();return}if(n.startsWith("loc")){let[t,e,r,o]=Ba[+n.slice(3)];At("suggest").hidden=!0,At("search").blur(),At("search").value="",Yr&&we.removeLayer(Yr),t==="Al Dhafra"?Hd():(we.setView([e,r],o,{animate:!1}),Yr=Ge.default.circleMarker([e,r],{color:"white",weight:3,fillColor:"#136ac3",fillOpacity:1,radius:7,interactive:!1}).addTo(we)),gi("Viewing "+t+". Draw a site to analyze this location.");return}if(n==="search"){At("suggest").hidden?Jd():At("suggest").hidden=!0;return}if(["sat","street","cover"].includes(n)){qd(n);return}if(n==="extent")return Hd();if(n==="fit"||n==="planner")return wn();if(n==="plus")return we.zoomIn();if(n==="minus")return we.zoomOut();if(n==="cancel"||n==="pan")return pr("pan");if(n==="back"){["draw","exclude"].includes(ve)?Be.pop():fr.length&&(Be=fr.pop()),Zr();return}if(n==="finish")return Xd();if(ve!=="pan")return gi("Finish the outline or cancel drawing first.");if(pt.A){if(["overview","checks","water","compare"].includes(n)){Ve=n,qr(!0),qi(),At("insight").scrollTop=0;return}if(["A","B"].includes(n))return jo(n);if(n==="reviewB"){Ve="checks",qr(!0),jo("B");return}if(n==="find")return At("stage").scrollIntoView({block:"nearest"}),wc();if(n==="runChecks")return za(async()=>{let t=Re,e=await Mn({coords:pt[t].coords},"ead");pt.checks[t]={counts:e.counts,sources:e.sources,time:Date.now()},xi=!0,gi(e.counts.some(r=>r===null)?"Some layers are unavailable. Retry later.":"All six layers checked for site "+t)});if(n==="reject"||n==="undoEx")return za(async()=>{let t=pt.exclude.slice();n==="reject"?t.push(pt.B.coords):t.pop();let e=await Mn({coords:pt.A.coords,exclude:t});pt.A=e,pt.exclude=t,pt.B=null,delete pt.checks.B,Re="A",Ve="overview",xi=!0,Va()}).then(()=>{n==="reject"&&!pt.B&&wc()});if(n==="clearB"){pt.B=null,delete pt.checks.B,Ve="overview",xi=!0,jo("A"),wn();return}if(n==="settings")return Wi("Alternative search",'<p>Translate site A without rotating or resizing it. Positions are 10 m apart. The search skips drawn exclusions, built-up areas, cropland, water, wetlands and unknown cells.</p><label>Maximum move from A<select id="radius">'+[300,600,1e3,2e3].map(t=>'<option value="'+t+'" '+(t===pt.radius?"selected":"")+">"+li(t)+" m</option>").join("")+'</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>');if(n==="applyRadius")return pt.radius=+At("radius").value,an(),wc();if(n==="rename"){Wi("Site name",'<label>Plan name<input id="rename" maxlength="50" value="'+Wn(pt.name)+'"></label><button class="green wide" data-act="update">Update name</button>'),At("rename").select();return}if(n==="update"){if(!At("rename").value.trim())return;pt.name=At("rename").value.trim(),xi=!0,an(),qi();return}if(n==="exports")return Wi("Export plan",(pt[Re].layout?Oe("layoutFile","tent","3D event layout","Individual structures and guide links \xB7 GeoJSON"):"")+Oe("download","file-json","GeoJSON","Footprints, exclusions and assessment results")+Oe("print","printer","Print site brief","Print or save as PDF in your browser"));if(n==="plans")return Ud(_g);if(n==="sources")return yg();if(n==="editTools")return Wi("Edit site",Oe("edit","square-dashed-mouse-pointer","Edit boundary","Adjust the outline point by point")+Oe("move","move","Move site","Keep the shape and move the whole footprint")+Oe("exclude","square-dashed","Add exclusion","Keep an area out of the alternative search")+Oe("rename","pencil","Rename plan"));if(n==="menu")return Wi("Plans & tools",Oe("plans","folder","My plans")+Oe("exports","download","Export or print plan")+Oe("import","upload","Import GeoJSON")+Oe("sources","layers","Data sources")+Oe("guide","info","Explore Darb Earth"));if(n.startsWith("delete"))return Ud(()=>J1(+n.slice(6)));if(n.startsWith("load"))return Ud(()=>K1(+n.slice(4)));if(n==="save")return fg();if(n==="copy")return navigator.clipboard.writeText(pt[Re].center.slice().reverse().map(t=>t.toFixed(6)).join(", ")).then(()=>gi("Coordinates copied.")).catch(()=>gi("Clipboard unavailable."));if(an(),n==="download")return Q1();if(n==="print")return tw();if(n==="sample"&&Qo())return bg();if(n==="import")return At("geo").click();if(n==="draw"||n==="new"){Qo()&&(pr("draw"),At("stage").scrollIntoView({block:"nearest"}));return}if(["exclude","edit","move"].includes(n))return pr(n)}}}}document.addEventListener("exportlayout",()=>Ha("layoutFile"));document.addEventListener("click",n=>{for(let e of document.querySelectorAll("details.floating[open]"))(!e.contains(n.target)||n.target.closest("button"))&&(e.open=!1);n.target.closest("#searchBox")||(At("suggest").hidden=!0);let t=n.target.closest("button[data-act]");t&&!t.disabled&&Ha(t.dataset.act)});document.addEventListener("keydown",n=>{if(!At("darbChat")?.open){if(n.key==="Escape"&&document.querySelector("details.floating[open]")){document.querySelector("details.floating[open]").open=!1;return}if(n.key==="Escape"&&!At("dialog").open&&!document.querySelector("#timeSources[open]")&&!At("feature").firstElementChild?.shadowRoot?.querySelector("dialog[open]")){if(vn==="planner"&&mr.classList.contains("immersive"))return Wd(!1);if(vn==="planner"&&ve==="pan"&&!$o()){Ha("fold");return}if(yn&&At("twin").classList.contains("expanded"))return At("twin").querySelector("[data-model=expand]").click();if(yn)return Ec();if(vn!=="planner")return Gn("planner");At("suggest").hidden=!0,ve!=="pan"&&!Di&&pr("pan")}n.key==="Enter"&&n.target.id==="rename"&&Ha("update"),n.key==="Enter"&&ve!=="pan"&&!Di&&n.target.tagName!=="BUTTON"&&n.target.tagName!=="INPUT"&&Xd()}});document.addEventListener("input",n=>{n.target.dataset.water!=null&&(xi=!0,xg())});window.addEventListener("beforeunload",n=>{(xi||ve!=="pan")&&(n.preventDefault(),n.returnValue=!0)});new ResizeObserver(()=>we.invalidateSize()).observe(At("stage"));on();vg();Kf({ink:on,snapshot(){return{view:vn,progress:wg,state:pt,selected:Re,tab:Ve}},async navigate(n,t){if(ve!=="pan"||Di)return gi("Finish your current task first.");if(n==="sources")return yg();if(["checks","water","find"].includes(n)){vn!=="planner"&&await Gn("planner"),n==="find"&&pt.B&&(n="compare"),await Ha(n);return}if(n==="brief"){vn!=="event"&&await Gn("event");let e=Xr;for(let r=0;r<160;r++){if(vn!=="event"||Xr!==e)return;let o=At("eventForm");if(o){for(let[s,c]of Object.entries(t))o.elements[s]&&(o.elements[s].value=c);o.elements.tents.dispatchEvent(new Event("input",{bubbles:!0})),At("fitNotice").textContent="Darb filled your brief. Review the fields, then generate.",o.scrollIntoView({block:"nearest"});return}if(At("spin")?.hidden&&At("eventPanel")?.classList.contains("sceneLoading"))break;await new Promise(s=>setTimeout(s,100))}return gi("Could not fill this brief. Check the site or try again.")}if(Kd.includes(n)&&n!==vn)return Gn(n)}});})();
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
