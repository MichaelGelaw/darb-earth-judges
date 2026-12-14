(()=>{var Kg=Object.create;var Af=Object.defineProperty;var jg=Object.getOwnPropertyDescriptor;var $g=Object.getOwnPropertyNames;var Qg=Object.getPrototypeOf,tx=Object.prototype.hasOwnProperty;var ex=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ix=(n,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of $g(t))!tx.call(n,o)&&o!==e&&Af(n,o,{get:()=>t[o],enumerable:!(r=jg(t,o))||r.enumerable});return n};var nx=(n,t,e)=>(e=n!=null?Kg(Qg(n)):{},ix(t||!n||!n.__esModule?Af(e,"default",{value:n,enumerable:!0}):e,n));var Fm=ex((tc,km)=>{(function(n,t){typeof tc=="object"&&typeof km<"u"?t(tc):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(tc,(function(n){"use strict";var t="1.9.4";function e(i){var s,l,f,v;for(l=1,f=arguments.length;l<f;l++){v=arguments[l];for(s in v)i[s]=v[s]}return i}var r=Object.create||(function(){function i(){}return function(s){return i.prototype=s,new i}})();function o(i,s){var l=Array.prototype.slice;if(i.bind)return i.bind.apply(i,l.call(arguments,1));var f=l.call(arguments,2);return function(){return i.apply(s,f.length?f.concat(l.call(arguments)):arguments)}}var a=0;function c(i){return"_leaflet_id"in i||(i._leaflet_id=++a),i._leaflet_id}function u(i,s,l){var f,v,A,q;return q=function(){f=!1,v&&(A.apply(l,v),v=!1)},A=function(){f?v=arguments:(i.apply(l,arguments),setTimeout(q,s),f=!0)},A}function d(i,s,l){var f=s[1],v=s[0],A=f-v;return i===f&&l?i:((i-v)%A+A)%A+v}function h(){return!1}function p(i,s){if(s===!1)return i;var l=Math.pow(10,s===void 0?6:s);return Math.round(i*l)/l}function m(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function x(i){return m(i).split(/\s+/)}function _(i,s){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?r(i.options):{});for(var l in s)i.options[l]=s[l];return i.options}function b(i,s,l){var f=[];for(var v in i)f.push(encodeURIComponent(l?v.toUpperCase():v)+"="+encodeURIComponent(i[v]));return(!s||s.indexOf("?")===-1?"?":"&")+f.join("&")}var T=/\{ *([\w_ -]+) *\}/g;function y(i,s){return i.replace(T,function(l,f){var v=s[f];if(v===void 0)throw new Error("No value provided for variable "+l);return typeof v=="function"&&(v=v(s)),v})}var g=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function D(i,s){for(var l=0;l<i.length;l++)if(i[l]===s)return l;return-1}var R="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function S(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var O=0;function U(i){var s=+new Date,l=Math.max(0,16-(s-O));return O=s+l,window.setTimeout(i,l)}var k=window.requestAnimationFrame||S("RequestAnimationFrame")||U,G=window.cancelAnimationFrame||S("CancelAnimationFrame")||S("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function M(i,s,l){if(l&&k===U)i.call(s);else return k.call(window,o(i,s))}function w(i){i&&G.call(window,i)}var C={__proto__:null,extend:e,create:r,bind:o,get lastId(){return a},stamp:c,throttle:u,wrapNum:d,falseFn:h,formatNum:p,trim:m,splitWords:x,setOptions:_,getParamString:b,template:y,isArray:g,indexOf:D,emptyImageUrl:R,requestFn:k,cancelFn:G,requestAnimFrame:M,cancelAnimFrame:w};function z(){}z.extend=function(i){var s=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=s.__super__=this.prototype,f=r(l);f.constructor=s,s.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(s[v]=this[v]);return i.statics&&e(s,i.statics),i.includes&&(Z(i.includes),e.apply(null,[f].concat(i.includes))),e(f,i),delete f.statics,delete f.includes,f.options&&(f.options=l.options?r(l.options):{},e(f.options,i.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,q=f._initHooks.length;A<q;A++)f._initHooks[A].call(this)}},s},z.include=function(i){var s=this.prototype.options;return e(this.prototype,i),i.options&&(this.prototype.options=s,this.mergeOptions(i.options)),this},z.mergeOptions=function(i){return e(this.prototype.options,i),this},z.addInitHook=function(i){var s=Array.prototype.slice.call(arguments,1),l=typeof i=="function"?i:function(){this[i].apply(this,s)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function Z(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=g(i)?i:[i];for(var s=0;s<i.length;s++)i[s]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var B={on:function(i,s,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],s);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],s,l)}return this},off:function(i,s,l){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var f in i)this._off(f,i[f],s);else{i=x(i);for(var v=arguments.length===1,A=0,q=i.length;A<q;A++)v?this._off(i[A]):this._off(i[A],s,l)}return this},_on:function(i,s,l,f){if(typeof s!="function"){console.warn("wrong listener type: "+typeof s);return}if(this._listens(i,s,l)===!1){l===this&&(l=void 0);var v={fn:s,ctx:l};f&&(v.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(v)}},_off:function(i,s,l){var f,v,A;if(this._events&&(f=this._events[i],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,A=f.length;v<A;v++)f[v].fn=h;delete this._events[i];return}if(typeof s!="function"){console.warn("wrong listener type: "+typeof s);return}var q=this._listens(i,s,l);if(q!==!1){var tt=f[q];this._firingCount&&(tt.fn=h,this._events[i]=f=f.slice()),f.splice(q,1)}}},fire:function(i,s,l){if(!this.listens(i,l))return this;var f=e({},s,{type:i,target:this,sourceTarget:s&&s.sourceTarget||this});if(this._events){var v=this._events[i];if(v){this._firingCount=this._firingCount+1||1;for(var A=0,q=v.length;A<q;A++){var tt=v[A],ot=tt.fn;tt.once&&this.off(i,ot,tt.ctx),ot.call(tt.ctx||this,f)}this._firingCount--}}return l&&this._propagateEvent(f),this},listens:function(i,s,l,f){typeof i!="string"&&console.warn('"string" type argument expected');var v=s;typeof s!="function"&&(f=!!s,v=void 0,l=void 0);var A=this._events&&this._events[i];if(A&&A.length&&this._listens(i,v,l)!==!1)return!0;if(f){for(var q in this._eventParents)if(this._eventParents[q].listens(i,s,l,f))return!0}return!1},_listens:function(i,s,l){if(!this._events)return!1;var f=this._events[i]||[];if(!s)return!!f.length;l===this&&(l=void 0);for(var v=0,A=f.length;v<A;v++)if(f[v].fn===s&&f[v].ctx===l)return v;return!1},once:function(i,s,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],s,!0);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],s,l,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[c(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[c(i)],this},_propagateEvent:function(i){for(var s in this._eventParents)this._eventParents[s].fire(i.type,e({layer:i.target,propagatedFrom:i.target},i),!0)}};B.addEventListener=B.on,B.removeEventListener=B.clearAllEventListeners=B.off,B.addOneTimeEventListener=B.once,B.fireEvent=B.fire,B.hasEventListeners=B.listens;var W=z.extend(B);function F(i,s,l){this.x=l?Math.round(i):i,this.y=l?Math.round(s):s}var j=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};F.prototype={clone:function(){return new F(this.x,this.y)},add:function(i){return this.clone()._add(H(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(H(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new F(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new F(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=j(this.x),this.y=j(this.y),this},distanceTo:function(i){i=H(i);var s=i.x-this.x,l=i.y-this.y;return Math.sqrt(s*s+l*l)},equals:function(i){return i=H(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=H(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function H(i,s,l){return i instanceof F?i:g(i)?new F(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new F(i.x,i.y):new F(i,s,l)}function Q(i,s){if(i)for(var l=s?[i,s]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}Q.prototype={extend:function(i){var s,l;if(!i)return this;if(i instanceof F||typeof i[0]=="number"||"x"in i)s=l=H(i);else if(i=mt(i),s=i.min,l=i.max,!s||!l)return this;return!this.min&&!this.max?(this.min=s.clone(),this.max=l.clone()):(this.min.x=Math.min(s.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(s.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(i){return H((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return H(this.min.x,this.max.y)},getTopRight:function(){return H(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var s,l;return typeof i[0]=="number"||i instanceof F?i=H(i):i=mt(i),i instanceof Q?(s=i.min,l=i.max):s=l=i,s.x>=this.min.x&&l.x<=this.max.x&&s.y>=this.min.y&&l.y<=this.max.y},intersects:function(i){i=mt(i);var s=this.min,l=this.max,f=i.min,v=i.max,A=v.x>=s.x&&f.x<=l.x,q=v.y>=s.y&&f.y<=l.y;return A&&q},overlaps:function(i){i=mt(i);var s=this.min,l=this.max,f=i.min,v=i.max,A=v.x>s.x&&f.x<l.x,q=v.y>s.y&&f.y<l.y;return A&&q},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var s=this.min,l=this.max,f=Math.abs(s.x-l.x)*i,v=Math.abs(s.y-l.y)*i;return mt(H(s.x-f,s.y-v),H(l.x+f,l.y+v))},equals:function(i){return i?(i=mt(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function mt(i,s){return!i||i instanceof Q?i:new Q(i,s)}function wt(i,s){if(i)for(var l=s?[i,s]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}wt.prototype={extend:function(i){var s=this._southWest,l=this._northEast,f,v;if(i instanceof Dt)f=i,v=i;else if(i instanceof wt){if(f=i._southWest,v=i._northEast,!f||!v)return this}else return i?this.extend(St(i)||Pt(i)):this;return!s&&!l?(this._southWest=new Dt(f.lat,f.lng),this._northEast=new Dt(v.lat,v.lng)):(s.lat=Math.min(f.lat,s.lat),s.lng=Math.min(f.lng,s.lng),l.lat=Math.max(v.lat,l.lat),l.lng=Math.max(v.lng,l.lng)),this},pad:function(i){var s=this._southWest,l=this._northEast,f=Math.abs(s.lat-l.lat)*i,v=Math.abs(s.lng-l.lng)*i;return new wt(new Dt(s.lat-f,s.lng-v),new Dt(l.lat+f,l.lng+v))},getCenter:function(){return new Dt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Dt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Dt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof Dt||"lat"in i?i=St(i):i=Pt(i);var s=this._southWest,l=this._northEast,f,v;return i instanceof wt?(f=i.getSouthWest(),v=i.getNorthEast()):f=v=i,f.lat>=s.lat&&v.lat<=l.lat&&f.lng>=s.lng&&v.lng<=l.lng},intersects:function(i){i=Pt(i);var s=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>=s.lat&&f.lat<=l.lat,q=v.lng>=s.lng&&f.lng<=l.lng;return A&&q},overlaps:function(i){i=Pt(i);var s=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>s.lat&&f.lat<l.lat,q=v.lng>s.lng&&f.lng<l.lng;return A&&q},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,s){return i?(i=Pt(i),this._southWest.equals(i.getSouthWest(),s)&&this._northEast.equals(i.getNorthEast(),s)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Pt(i,s){return i instanceof wt?i:new wt(i,s)}function Dt(i,s,l){if(isNaN(i)||isNaN(s))throw new Error("Invalid LatLng object: ("+i+", "+s+")");this.lat=+i,this.lng=+s,l!==void 0&&(this.alt=+l)}Dt.prototype={equals:function(i,s){if(!i)return!1;i=St(i);var l=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return l<=(s===void 0?1e-9:s)},toString:function(i){return"LatLng("+p(this.lat,i)+", "+p(this.lng,i)+")"},distanceTo:function(i){return X.distance(this,St(i))},wrap:function(){return X.wrapLatLng(this)},toBounds:function(i){var s=180*i/40075017,l=s/Math.cos(Math.PI/180*this.lat);return Pt([this.lat-s,this.lng-l],[this.lat+s,this.lng+l])},clone:function(){return new Dt(this.lat,this.lng,this.alt)}};function St(i,s,l){return i instanceof Dt?i:g(i)&&typeof i[0]!="object"?i.length===3?new Dt(i[0],i[1],i[2]):i.length===2?new Dt(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new Dt(i.lat,"lng"in i?i.lng:i.lon,i.alt):s===void 0?null:new Dt(i,s,l)}var ct={latLngToPoint:function(i,s){var l=this.projection.project(i),f=this.scale(s);return this.transformation._transform(l,f)},pointToLatLng:function(i,s){var l=this.scale(s),f=this.transformation.untransform(i,l);return this.projection.unproject(f)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var s=this.projection.bounds,l=this.scale(i),f=this.transformation.transform(s.min,l),v=this.transformation.transform(s.max,l);return new Q(f,v)},infinite:!1,wrapLatLng:function(i){var s=this.wrapLng?d(i.lng,this.wrapLng,!0):i.lng,l=this.wrapLat?d(i.lat,this.wrapLat,!0):i.lat,f=i.alt;return new Dt(l,s,f)},wrapLatLngBounds:function(i){var s=i.getCenter(),l=this.wrapLatLng(s),f=s.lat-l.lat,v=s.lng-l.lng;if(f===0&&v===0)return i;var A=i.getSouthWest(),q=i.getNorthEast(),tt=new Dt(A.lat-f,A.lng-v),ot=new Dt(q.lat-f,q.lng-v);return new wt(tt,ot)}},X=e({},ct,{wrapLng:[-180,180],R:6371e3,distance:function(i,s){var l=Math.PI/180,f=i.lat*l,v=s.lat*l,A=Math.sin((s.lat-i.lat)*l/2),q=Math.sin((s.lng-i.lng)*l/2),tt=A*A+Math.cos(f)*Math.cos(v)*q*q,ot=2*Math.atan2(Math.sqrt(tt),Math.sqrt(1-tt));return this.R*ot}}),nt=6378137,_t={R:nt,MAX_LATITUDE:85.0511287798,project:function(i){var s=Math.PI/180,l=this.MAX_LATITUDE,f=Math.max(Math.min(l,i.lat),-l),v=Math.sin(f*s);return new F(this.R*i.lng*s,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(i){var s=180/Math.PI;return new Dt((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*s,i.x*s/this.R)},bounds:(function(){var i=nt*Math.PI;return new Q([-i,-i],[i,i])})()};function At(i,s,l,f){if(g(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=s,this._c=l,this._d=f}At.prototype={transform:function(i,s){return this._transform(i.clone(),s)},_transform:function(i,s){return s=s||1,i.x=s*(this._a*i.x+this._b),i.y=s*(this._c*i.y+this._d),i},untransform:function(i,s){return s=s||1,new F((i.x/s-this._b)/this._a,(i.y/s-this._d)/this._c)}};function Et(i,s,l,f){return new At(i,s,l,f)}var Jt=e({},X,{code:"EPSG:3857",projection:_t,transformation:(function(){var i=.5/(Math.PI*_t.R);return Et(i,.5,-i,.5)})()}),de=e({},Jt,{code:"EPSG:900913"});function V(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function se(i,s){var l="",f,v,A,q,tt,ot;for(f=0,A=i.length;f<A;f++){for(tt=i[f],v=0,q=tt.length;v<q;v++)ot=tt[v],l+=(v?"L":"M")+ot.x+" "+ot.y;l+=s?Xt.svg?"z":"x":""}return l||"M0 0"}var Nt=document.documentElement.style,jt="ActiveXObject"in window,Bt=jt&&!document.addEventListener,fe="msLaunchUri"in navigator&&!("documentMode"in document),zt=Ge("webkit"),le=Ge("android"),Ve=Ge("android 2")||Ge("android 3"),ke=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),N=le&&Ge("Google")&&ke<537&&!("AudioNode"in window),E=!!window.opera,et=!fe&&Ge("chrome"),ht=Ge("gecko")&&!zt&&!E&&!jt,xt=!et&&Ge("safari"),ut=Ge("phantom"),Zt="OTransition"in Nt,Tt=navigator.platform.indexOf("Win")===0,Gt=jt&&"transition"in Nt,Wt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Ve,bt="MozPerspective"in Nt,Rt=!window.L_DISABLE_3D&&(Gt||Wt||bt)&&!Zt&&!ut,$t=typeof orientation<"u"||Ge("mobile"),Yt=$t&&zt,Ct=$t&&Wt,J=!window.PointerEvent&&window.MSPointerEvent,I=!!(window.PointerEvent||J),rt="ontouchstart"in window||!!window.TouchEvent,dt=!window.L_NO_TOUCH&&(rt||I),vt=$t&&E,ft=$t&&ht,st=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,yt=(function(){var i=!1;try{var s=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",h,s),window.removeEventListener("testPassiveEventSupport",h,s)}catch{}return i})(),Ht=(function(){return!!document.createElement("canvas").getContext})(),Qt=!!(document.createElementNS&&V("svg").createSVGRect),ce=!!Qt&&(function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),De=!Qt&&(function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var s=i.firstChild;return s.style.behavior="url(#default#VML)",s&&typeof s.adj=="object"}catch{return!1}})(),Qe=navigator.platform.indexOf("Mac")===0,rn=navigator.platform.indexOf("Linux")===0;function Ge(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var Xt={ie:jt,ielt9:Bt,edge:fe,webkit:zt,android:le,android23:Ve,androidStock:N,opera:E,chrome:et,gecko:ht,safari:xt,phantom:ut,opera12:Zt,win:Tt,ie3d:Gt,webkit3d:Wt,gecko3d:bt,any3d:Rt,mobile:$t,mobileWebkit:Yt,mobileWebkit3d:Ct,msPointer:J,pointer:I,touch:dt,touchNative:rt,mobileOpera:vt,mobileGecko:ft,retina:st,passiveEvents:yt,canvas:Ht,svg:Qt,vml:De,inlineSvg:ce,mac:Qe,linux:rn},hr=Xt.msPointer?"MSPointerDown":"pointerdown",Hn=Xt.msPointer?"MSPointerMove":"pointermove",sn=Xt.msPointer?"MSPointerUp":"pointerup",Vn=Xt.msPointer?"MSPointerCancel":"pointercancel",Xe={touchstart:hr,touchmove:Hn,touchend:sn,touchcancel:Vn},on={touchstart:at,touchmove:Y,touchend:Y,touchcancel:Y},Ci={},Zo=!1;function _c(i,s,l){return s==="touchstart"&&P(),on[s]?(l=on[s].bind(this,l),i.addEventListener(Xe[s],l,!1),l):(console.warn("wrong event specified:",s),h)}function vc(i,s,l){if(!Xe[s]){console.warn("wrong event specified:",s);return}i.removeEventListener(Xe[s],l,!1)}function yc(i){Ci[i.pointerId]=i}function bc(i){Ci[i.pointerId]&&(Ci[i.pointerId]=i)}function Xo(i){delete Ci[i.pointerId]}function P(){Zo||(document.addEventListener(hr,yc,!0),document.addEventListener(Hn,bc,!0),document.addEventListener(sn,Xo,!0),document.addEventListener(Vn,Xo,!0),Zo=!0)}function Y(i,s){if(s.pointerType!==(s.MSPOINTER_TYPE_MOUSE||"mouse")){s.touches=[];for(var l in Ci)s.touches.push(Ci[l]);s.changedTouches=[s],i(s)}}function at(i,s){s.MSPOINTER_TYPE_TOUCH&&s.pointerType===s.MSPOINTER_TYPE_TOUCH&&ui(s),Y(i,s)}function lt(i){var s={},l,f;for(f in i)l=i[f],s[f]=l&&l.bind?l.bind(i):l;return i=s,s.type="dblclick",s.detail=2,s.isTrusted=!1,s._simulated=!0,s}var K=200;function Mt(i,s){i.addEventListener("dblclick",s);var l=0,f;function v(A){if(A.detail!==1){f=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var q=Hd(A);if(!(q.some(function(ot){return ot instanceof HTMLLabelElement&&ot.attributes.for})&&!q.some(function(ot){return ot instanceof HTMLInputElement||ot instanceof HTMLSelectElement}))){var tt=Date.now();tt-l<=K?(f++,f===2&&s(lt(A))):f=1,l=tt}}}return i.addEventListener("click",v),{dblclick:s,simDblclick:v}}function It(i,s){i.removeEventListener("dblclick",s.dblclick),i.removeEventListener("click",s.simDblclick)}var Vt=Pe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Ut=Pe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),ie=Ut==="webkitTransition"||Ut==="OTransition"?Ut+"End":"transitionend";function re(i){return typeof i=="string"?document.getElementById(i):i}function Kt(i,s){var l=i.style[s]||i.currentStyle&&i.currentStyle[s];if((!l||l==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(i,null);l=f?f[s]:null}return l==="auto"?null:l}function kt(i,s,l){var f=document.createElement(i);return f.className=s||"",l&&l.appendChild(f),f}function ne(i){var s=i.parentNode;s&&s.removeChild(i)}function Le(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function Se(i){var s=i.parentNode;s&&s.lastChild!==i&&s.appendChild(i)}function ve(i){var s=i.parentNode;s&&s.firstChild!==i&&s.insertBefore(i,s.firstChild)}function te(i,s){if(i.classList!==void 0)return i.classList.contains(s);var l=Gi(i);return l.length>0&&new RegExp("(^|\\s)"+s+"(\\s|$)").test(l)}function qt(i,s){if(i.classList!==void 0)for(var l=x(s),f=0,v=l.length;f<v;f++)i.classList.add(l[f]);else if(!te(i,s)){var A=Gi(i);ci(i,(A?A+" ":"")+s)}}function ee(i,s){i.classList!==void 0?i.classList.remove(s):ci(i,m((" "+Gi(i)+" ").replace(" "+s+" "," ")))}function ci(i,s){i.className.baseVal===void 0?i.className=s:i.className.baseVal=s}function Gi(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function Ue(i,s){"opacity"in i.style?i.style.opacity=s:"filter"in i.style&&dr(i,s)}function dr(i,s){var l=!1,f="DXImageTransform.Microsoft.Alpha";try{l=i.filters.item(f)}catch{if(s===1)return}s=Math.round(s*100),l?(l.Enabled=s!==100,l.Opacity=s):i.style.filter+=" progid:"+f+"(opacity="+s+")"}function Pe(i){for(var s=document.documentElement.style,l=0;l<i.length;l++)if(i[l]in s)return i[l];return!1}function Ye(i,s,l){var f=s||new F(0,0);i.style[Vt]=(Xt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(l?" scale("+l+")":"")}function be(i,s){i._leaflet_pos=s,Xt.any3d?Ye(i,s):(i.style.left=s.x+"px",i.style.top=s.y+"px")}function We(i){return i._leaflet_pos||new F(0,0)}var Je,bn,Wi;if("onselectstart"in document)Je=function(){ue(window,"selectstart",ui)},bn=function(){Oe(window,"selectstart",ui)};else{var ks=Pe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Je=function(){if(ks){var i=document.documentElement.style;Wi=i[ks],i[ks]="none"}},bn=function(){ks&&(document.documentElement.style[ks]=Wi,Wi=void 0)}}function wc(){ue(window,"dragstart",ui)}function Mc(){Oe(window,"dragstart",ui)}var Yo,Sc;function Tc(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&(Jo(),Yo=i,Sc=i.style.outlineStyle,i.style.outlineStyle="none",ue(window,"keydown",Jo))}function Jo(){Yo&&(Yo.style.outlineStyle=Sc,Yo=void 0,Sc=void 0,Oe(window,"keydown",Jo))}function Bd(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function Ac(i){var s=i.getBoundingClientRect();return{x:s.width/i.offsetWidth||1,y:s.height/i.offsetHeight||1,boundingClientRect:s}}var ig={__proto__:null,TRANSFORM:Vt,TRANSITION:Ut,TRANSITION_END:ie,get:re,getStyle:Kt,create:kt,remove:ne,empty:Le,toFront:Se,toBack:ve,hasClass:te,addClass:qt,removeClass:ee,setClass:ci,getClass:Gi,setOpacity:Ue,testProp:Pe,setTransform:Ye,setPosition:be,getPosition:We,get disableTextSelection(){return Je},get enableTextSelection(){return bn},disableImageDrag:wc,enableImageDrag:Mc,preventOutline:Tc,restoreOutline:Jo,getSizedParentNode:Bd,getScale:Ac};function ue(i,s,l,f){if(s&&typeof s=="object")for(var v in s)Cc(i,v,s[v],l);else{s=x(s);for(var A=0,q=s.length;A<q;A++)Cc(i,s[A],l,f)}return this}var an="_leaflet_events";function Oe(i,s,l,f){if(arguments.length===1)zd(i),delete i[an];else if(s&&typeof s=="object")for(var v in s)Pc(i,v,s[v],l);else if(s=x(s),arguments.length===2)zd(i,function(tt){return D(s,tt)!==-1});else for(var A=0,q=s.length;A<q;A++)Pc(i,s[A],l,f);return this}function zd(i,s){for(var l in i[an]){var f=l.split(/\d/)[0];(!s||s(f))&&Pc(i,f,null,null,l)}}var Ec={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Cc(i,s,l,f){var v=s+c(l)+(f?"_"+c(f):"");if(i[an]&&i[an][v])return this;var A=function(tt){return l.call(f||i,tt||window.event)},q=A;!Xt.touchNative&&Xt.pointer&&s.indexOf("touch")===0?A=_c(i,s,A):Xt.touch&&s==="dblclick"?A=Mt(i,A):"addEventListener"in i?s==="touchstart"||s==="touchmove"||s==="wheel"||s==="mousewheel"?i.addEventListener(Ec[s]||s,A,Xt.passiveEvents?{passive:!1}:!1):s==="mouseenter"||s==="mouseleave"?(A=function(tt){tt=tt||window.event,Lc(i,tt)&&q(tt)},i.addEventListener(Ec[s],A,!1)):i.addEventListener(s,q,!1):i.attachEvent("on"+s,A),i[an]=i[an]||{},i[an][v]=A}function Pc(i,s,l,f,v){v=v||s+c(l)+(f?"_"+c(f):"");var A=i[an]&&i[an][v];if(!A)return this;!Xt.touchNative&&Xt.pointer&&s.indexOf("touch")===0?vc(i,s,A):Xt.touch&&s==="dblclick"?It(i,A):"removeEventListener"in i?i.removeEventListener(Ec[s]||s,A,!1):i.detachEvent("on"+s,A),i[an][v]=null}function fr(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function Rc(i){return Cc(i,"wheel",fr),this}function Fs(i){return ue(i,"mousedown touchstart dblclick contextmenu",fr),i._leaflet_disable_click=!0,this}function ui(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function pr(i){return ui(i),fr(i),this}function Hd(i){if(i.composedPath)return i.composedPath();for(var s=[],l=i.target;l;)s.push(l),l=l.parentNode;return s}function Vd(i,s){if(!s)return new F(i.clientX,i.clientY);var l=Ac(s),f=l.boundingClientRect;return new F((i.clientX-f.left)/l.x-s.clientLeft,(i.clientY-f.top)/l.y-s.clientTop)}var ng=Xt.linux&&Xt.chrome?window.devicePixelRatio:Xt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Gd(i){return Xt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/ng:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function Lc(i,s){var l=s.relatedTarget;if(!l)return!0;try{for(;l&&l!==i;)l=l.parentNode}catch{return!1}return l!==i}var rg={__proto__:null,on:ue,off:Oe,stopPropagation:fr,disableScrollPropagation:Rc,disableClickPropagation:Fs,preventDefault:ui,stop:pr,getPropagationPath:Hd,getMousePosition:Vd,getWheelDelta:Gd,isExternalTarget:Lc,addListener:ue,removeListener:Oe},Wd=W.extend({run:function(i,s,l,f){this.stop(),this._el=i,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=We(i),this._offset=s.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=M(this._animate,this),this._step()},_step:function(i){var s=+new Date-this._startTime,l=this._duration*1e3;s<l?this._runFrame(this._easeOut(s/l),i):(this._runFrame(1),this._complete())},_runFrame:function(i,s){var l=this._startPos.add(this._offset.multiplyBy(i));s&&l._round(),be(this._el,l),this.fire("step")},_complete:function(){w(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),ye=W.extend({options:{crs:Jt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,s){s=_(this,s),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),s.maxBounds&&this.setMaxBounds(s.maxBounds),s.zoom!==void 0&&(this._zoom=this._limitZoom(s.zoom)),s.center&&s.zoom!==void 0&&this.setView(St(s.center),s.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Ut&&Xt.any3d&&!Xt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ue(this._proxy,ie,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,s,l){if(s=s===void 0?this._zoom:this._limitZoom(s),i=this._limitCenter(St(i),s,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var f=this._zoom!==s?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,s,l.zoom):this._tryAnimatedPan(i,l.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(i,s,l.pan&&l.pan.noMoveStart),this},setZoom:function(i,s){return this._loaded?this.setView(this.getCenter(),i,{zoom:s}):(this._zoom=i,this)},zoomIn:function(i,s){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,s)},zoomOut:function(i,s){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,s)},setZoomAround:function(i,s,l){var f=this.getZoomScale(s),v=this.getSize().divideBy(2),A=i instanceof F?i:this.latLngToContainerPoint(i),q=A.subtract(v).multiplyBy(1-1/f),tt=this.containerPointToLatLng(v.add(q));return this.setView(tt,s,{zoom:l})},_getBoundsCenterZoom:function(i,s){s=s||{},i=i.getBounds?i.getBounds():Pt(i);var l=H(s.paddingTopLeft||s.padding||[0,0]),f=H(s.paddingBottomRight||s.padding||[0,0]),v=this.getBoundsZoom(i,!1,l.add(f));if(v=typeof s.maxZoom=="number"?Math.min(s.maxZoom,v):v,v===1/0)return{center:i.getCenter(),zoom:v};var A=f.subtract(l).divideBy(2),q=this.project(i.getSouthWest(),v),tt=this.project(i.getNorthEast(),v),ot=this.unproject(q.add(tt).divideBy(2).add(A),v);return{center:ot,zoom:v}},fitBounds:function(i,s){if(i=Pt(i),!i.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(i,s);return this.setView(l.center,l.zoom,s)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,s){return this.setView(i,this._zoom,{pan:s})},panBy:function(i,s){if(i=H(i).round(),s=s||{},!i.x&&!i.y)return this.fire("moveend");if(s.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Wd,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),s.noMoveStart||this.fire("movestart"),s.animate!==!1){qt(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,l,s.duration||.25,s.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,s,l){if(l=l||{},l.animate===!1||!Xt.any3d)return this.setView(i,s,l);this._stop();var f=this.project(this.getCenter()),v=this.project(i),A=this.getSize(),q=this._zoom;i=St(i),s=s===void 0?q:s;var tt=Math.max(A.x,A.y),ot=tt*this.getZoomScale(q,s),gt=v.distanceTo(f)||1,Ot=1.42,oe=Ot*Ot;function xe(Ke){var aa=Ke?-1:1,Zg=Ke?ot:tt,Xg=ot*ot-tt*tt+aa*oe*oe*gt*gt,Yg=2*Zg*oe*gt,Vc=Xg/Yg,Tf=Math.sqrt(Vc*Vc+1)-Vc,Jg=Tf<1e-9?-18:Math.log(Tf);return Jg}function xi(Ke){return(Math.exp(Ke)-Math.exp(-Ke))/2}function si(Ke){return(Math.exp(Ke)+Math.exp(-Ke))/2}function Oi(Ke){return xi(Ke)/si(Ke)}var bi=xe(0);function Zr(Ke){return tt*(si(bi)/si(bi+Ot*Ke))}function Vg(Ke){return tt*(si(bi)*Oi(bi+Ot*Ke)-xi(bi))/oe}function Gg(Ke){return 1-Math.pow(1-Ke,1.5)}var Wg=Date.now(),Mf=(xe(1)-bi)/Ot,qg=l.duration?1e3*l.duration:1e3*Mf*.8;function Sf(){var Ke=(Date.now()-Wg)/qg,aa=Gg(Ke)*Mf;Ke<=1?(this._flyToFrame=M(Sf,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy(Vg(aa)/gt)),q),this.getScaleZoom(tt/Zr(aa),q),{flyTo:!0})):this._move(i,s)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),Sf.call(this),this},flyToBounds:function(i,s){var l=this._getBoundsCenterZoom(i,s);return this.flyTo(l.center,l.zoom,s)},setMaxBounds:function(i){return i=Pt(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var s=this.options.minZoom;return this.options.minZoom=i,this._loaded&&s!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var s=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&s!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,s){this._enforcingBounds=!0;var l=this.getCenter(),f=this._limitCenter(l,this._zoom,Pt(i));return l.equals(f)||this.panTo(f,s),this._enforcingBounds=!1,this},panInside:function(i,s){s=s||{};var l=H(s.paddingTopLeft||s.padding||[0,0]),f=H(s.paddingBottomRight||s.padding||[0,0]),v=this.project(this.getCenter()),A=this.project(i),q=this.getPixelBounds(),tt=mt([q.min.add(l),q.max.subtract(f)]),ot=tt.getSize();if(!tt.contains(A)){this._enforcingBounds=!0;var gt=A.subtract(tt.getCenter()),Ot=tt.extend(A).getSize().subtract(ot);v.x+=gt.x<0?-Ot.x:Ot.x,v.y+=gt.y<0?-Ot.y:Ot.y,this.panTo(this.unproject(v),s),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=e({animate:!1,pan:!0},i===!0?{animate:!0}:i);var s=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),f=s.divideBy(2).round(),v=l.divideBy(2).round(),A=f.subtract(v);return!A.x&&!A.y?this:(i.animate&&i.pan?this.panBy(A):(i.pan&&this._rawPanBy(A),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:s,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=e({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var s=o(this._handleGeolocationResponse,this),l=o(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(s,l,i):navigator.geolocation.getCurrentPosition(s,l,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var s=i.code,l=i.message||(s===1?"permission denied":s===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:s,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var s=i.coords.latitude,l=i.coords.longitude,f=new Dt(s,l),v=f.toBounds(i.coords.accuracy*2),A=this._locateOptions;if(A.setView){var q=this.getBoundsZoom(v);this.setView(f,A.maxZoom?Math.min(q,A.maxZoom):q)}var tt={latlng:f,bounds:v,timestamp:i.timestamp};for(var ot in i.coords)typeof i.coords[ot]=="number"&&(tt[ot]=i.coords[ot]);this.fire("locationfound",tt)}},addHandler:function(i,s){if(!s)return this;var l=this[i]=new s(this);return this._handlers.push(l),this.options[i]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),ne(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(w(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)ne(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,s){var l="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),f=kt("div",l,s||this._mapPane);return i&&(this._panes[i]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),s=this.unproject(i.getBottomLeft()),l=this.unproject(i.getTopRight());return new wt(s,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,s,l){i=Pt(i),l=H(l||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),A=this.getMaxZoom(),q=i.getNorthWest(),tt=i.getSouthEast(),ot=this.getSize().subtract(l),gt=mt(this.project(tt,f),this.project(q,f)).getSize(),Ot=Xt.any3d?this.options.zoomSnap:1,oe=ot.x/gt.x,xe=ot.y/gt.y,xi=s?Math.max(oe,xe):Math.min(oe,xe);return f=this.getScaleZoom(xi,f),Ot&&(f=Math.round(f/(Ot/100))*(Ot/100),f=s?Math.ceil(f/Ot)*Ot:Math.floor(f/Ot)*Ot),Math.max(v,Math.min(A,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new F(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,s){var l=this._getTopLeftPoint(i,s);return new Q(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,s){var l=this.options.crs;return s=s===void 0?this._zoom:s,l.scale(i)/l.scale(s)},getScaleZoom:function(i,s){var l=this.options.crs;s=s===void 0?this._zoom:s;var f=l.zoom(i*l.scale(s));return isNaN(f)?1/0:f},project:function(i,s){return s=s===void 0?this._zoom:s,this.options.crs.latLngToPoint(St(i),s)},unproject:function(i,s){return s=s===void 0?this._zoom:s,this.options.crs.pointToLatLng(H(i),s)},layerPointToLatLng:function(i){var s=H(i).add(this.getPixelOrigin());return this.unproject(s)},latLngToLayerPoint:function(i){var s=this.project(St(i))._round();return s._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(St(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(Pt(i))},distance:function(i,s){return this.options.crs.distance(St(i),St(s))},containerPointToLayerPoint:function(i){return H(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return H(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var s=this.containerPointToLayerPoint(H(i));return this.layerPointToLatLng(s)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(St(i)))},mouseEventToContainerPoint:function(i){return Vd(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var s=this._container=re(i);if(s){if(s._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ue(s,"scroll",this._onScroll,this),this._containerId=c(s)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&Xt.any3d,qt(i,"leaflet-container"+(Xt.touch?" leaflet-touch":"")+(Xt.retina?" leaflet-retina":"")+(Xt.ielt9?" leaflet-oldie":"")+(Xt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var s=Kt(i,"position");s!=="absolute"&&s!=="relative"&&s!=="fixed"&&s!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),be(this._mapPane,new F(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(qt(i.markerPane,"leaflet-zoom-hide"),qt(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,s,l){be(this._mapPane,new F(0,0));var f=!this._loaded;this._loaded=!0,s=this._limitZoom(s),this.fire("viewprereset");var v=this._zoom!==s;this._moveStart(v,l)._move(i,s)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(i,s){return i&&this.fire("zoomstart"),s||this.fire("movestart"),this},_move:function(i,s,l,f){s===void 0&&(s=this._zoom);var v=this._zoom!==s;return this._zoom=s,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),f?l&&l.pinch&&this.fire("zoom",l):((v||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return w(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){be(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[c(this._container)]=this;var s=i?Oe:ue;s(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&s(window,"resize",this._onResize,this),Xt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){w(this._resizeRequest),this._resizeRequest=M(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,s){for(var l=[],f,v=s==="mouseout"||s==="mouseover",A=i.target||i.srcElement,q=!1;A;){if(f=this._targets[c(A)],f&&(s==="click"||s==="preclick")&&this._draggableMoved(f)){q=!0;break}if(f&&f.listens(s,!0)&&(v&&!Lc(A,i)||(l.push(f),v))||A===this._container)break;A=A.parentNode}return!l.length&&!q&&!v&&this.listens(s,!0)&&(l=[this]),l},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var s=i.target||i.srcElement;if(!(!this._loaded||s._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(s))){var l=i.type;l==="mousedown"&&Tc(s),this._fireDOMEvent(i,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,s,l){if(i.type==="click"){var f=e({},i);f.type="preclick",this._fireDOMEvent(f,f.type,l)}var v=this._findEventTargets(i,s);if(l){for(var A=[],q=0;q<l.length;q++)l[q].listens(s,!0)&&A.push(l[q]);v=A.concat(v)}if(v.length){s==="contextmenu"&&ui(i);var tt=v[0],ot={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var gt=tt.getLatLng&&(!tt._radius||tt._radius<=10);ot.containerPoint=gt?this.latLngToContainerPoint(tt.getLatLng()):this.mouseEventToContainerPoint(i),ot.layerPoint=this.containerPointToLayerPoint(ot.containerPoint),ot.latlng=gt?tt.getLatLng():this.layerPointToLatLng(ot.layerPoint)}for(q=0;q<v.length;q++)if(v[q].fire(s,ot,!0),ot.originalEvent._stopped||v[q].options.bubblingMouseEvents===!1&&D(this._mouseEvents,s)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,s=this._handlers.length;i<s;i++)this._handlers[i].disable()},whenReady:function(i,s){return this._loaded?i.call(s||this,{target:this}):this.on("load",i,s),this},_getMapPanePos:function(){return We(this._mapPane)||new F(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,s){var l=i&&s!==void 0?this._getNewPixelOrigin(i,s):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,s){var l=this.getSize()._divideBy(2);return this.project(i,s)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,s,l){var f=this._getNewPixelOrigin(l,s);return this.project(i,s)._subtract(f)},_latLngBoundsToNewLayerBounds:function(i,s,l){var f=this._getNewPixelOrigin(l,s);return mt([this.project(i.getSouthWest(),s)._subtract(f),this.project(i.getNorthWest(),s)._subtract(f),this.project(i.getSouthEast(),s)._subtract(f),this.project(i.getNorthEast(),s)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,s,l){if(!l)return i;var f=this.project(i,s),v=this.getSize().divideBy(2),A=new Q(f.subtract(v),f.add(v)),q=this._getBoundsOffset(A,l,s);return Math.abs(q.x)<=1&&Math.abs(q.y)<=1?i:this.unproject(f.add(q),s)},_limitOffset:function(i,s){if(!s)return i;var l=this.getPixelBounds(),f=new Q(l.min.add(i),l.max.add(i));return i.add(this._getBoundsOffset(f,s))},_getBoundsOffset:function(i,s,l){var f=mt(this.project(s.getNorthEast(),l),this.project(s.getSouthWest(),l)),v=f.min.subtract(i.min),A=f.max.subtract(i.max),q=this._rebound(v.x,-A.x),tt=this._rebound(v.y,-A.y);return new F(q,tt)},_rebound:function(i,s){return i+s>0?Math.round(i-s)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(s))},_limitZoom:function(i){var s=this.getMinZoom(),l=this.getMaxZoom(),f=Xt.any3d?this.options.zoomSnap:1;return f&&(i=Math.round(i/f)*f),Math.max(s,Math.min(l,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ee(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,s){var l=this._getCenterOffset(i)._trunc();return(s&&s.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,s),!0)},_createAnimProxy:function(){var i=this._proxy=kt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(s){var l=Vt,f=this._proxy.style[l];Ye(this._proxy,this.project(s.center,s.zoom),this.getZoomScale(s.zoom,1)),f===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){ne(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),s=this.getZoom();Ye(this._proxy,this.project(i,s),this.getZoomScale(s,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,s,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(s-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(s),v=this._getCenterOffset(i)._divideBy(1-1/f);return l.animate!==!0&&!this.getSize().contains(v)?!1:(M(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(i,s,!0)},this),!0)},_animateZoom:function(i,s,l,f){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=s,qt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:s,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ee(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function sg(i,s){return new ye(i,s)}var qi=z.extend({options:{position:"topright"},initialize:function(i){_(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var s=this._map;return s&&s.removeControl(this),this.options.position=i,s&&s.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var s=this._container=this.onAdd(i),l=this.getPosition(),f=i._controlCorners[l];return qt(s,"leaflet-control"),l.indexOf("bottom")!==-1?f.insertBefore(s,f.firstChild):f.appendChild(s),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(ne(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),Ns=function(i){return new qi(i)};ye.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},s="leaflet-",l=this._controlContainer=kt("div",s+"control-container",this._container);function f(v,A){var q=s+v+" "+s+A;i[v+A]=kt("div",q,l)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)ne(this._controlCorners[i]);ne(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var qd=qi.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,s,l,f){return l<f?-1:f<l?1:0}},initialize:function(i,s,l){_(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in i)this._addLayer(i[f],f);for(f in s)this._addLayer(s[f],f,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return qi.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,s){return this._addLayer(i,s),this._map?this._update():this},addOverlay:function(i,s){return this._addLayer(i,s,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var s=this._getLayer(c(i));return s&&this._layers.splice(this._layers.indexOf(s),1),this._map?this._update():this},expand:function(){qt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(qt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):ee(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ee(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",s=this._container=kt("div",i),l=this.options.collapsed;s.setAttribute("aria-haspopup",!0),Fs(s),Rc(s);var f=this._section=kt("section",i+"-list");l&&(this._map.on("click",this.collapse,this),ue(s,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=kt("a",i+"-toggle",s);v.href="#",v.title="Layers",v.setAttribute("role","button"),ue(v,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){ui(A),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=kt("div",i+"-base",f),this._separator=kt("div",i+"-separator",f),this._overlaysList=kt("div",i+"-overlays",f),s.appendChild(f)},_getLayer:function(i){for(var s=0;s<this._layers.length;s++)if(this._layers[s]&&c(this._layers[s].layer)===i)return this._layers[s]},_addLayer:function(i,s,l){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:s,overlay:l}),this.options.sortLayers&&this._layers.sort(o(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Le(this._baseLayersList),Le(this._overlaysList),this._layerControlInputs=[];var i,s,l,f,v=0;for(l=0;l<this._layers.length;l++)f=this._layers[l],this._addItem(f),s=s||f.overlay,i=i||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(i=i&&v>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=s&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var s=this._getLayer(c(i.target)),l=s.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;l&&this._map.fire(l,s)},_createRadioElement:function(i,s){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(s?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=l,f.firstChild},_addItem:function(i){var s=document.createElement("label"),l=this._map.hasLayer(i.layer),f;i.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=l):f=this._createRadioElement("leaflet-base-layers_"+c(this),l),this._layerControlInputs.push(f),f.layerId=c(i.layer),ue(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+i.name;var A=document.createElement("span");s.appendChild(A),A.appendChild(f),A.appendChild(v);var q=i.overlay?this._overlaysList:this._baseLayersList;return q.appendChild(s),this._checkDisabledLayers(),s},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,s,l,f=[],v=[];this._handlingClick=!0;for(var A=i.length-1;A>=0;A--)s=i[A],l=this._getLayer(s.layerId).layer,s.checked?f.push(l):s.checked||v.push(l);for(A=0;A<v.length;A++)this._map.hasLayer(v[A])&&this._map.removeLayer(v[A]);for(A=0;A<f.length;A++)this._map.hasLayer(f[A])||this._map.addLayer(f[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,s,l,f=this._map.getZoom(),v=i.length-1;v>=0;v--)s=i[v],l=this._getLayer(s.layerId).layer,s.disabled=l.options.minZoom!==void 0&&f<l.options.minZoom||l.options.maxZoom!==void 0&&f>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,ue(i,"click",ui),this.expand();var s=this;setTimeout(function(){Oe(i,"click",ui),s._preventClick=!1})}}),og=function(i,s,l){return new qd(i,s,l)},Ic=qi.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var s="leaflet-control-zoom",l=kt("div",s+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,s+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,s+"-out",l,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,s,l,f,v){var A=kt("a",l,f);return A.innerHTML=i,A.href="#",A.title=s,A.setAttribute("role","button"),A.setAttribute("aria-label",s),Fs(A),ue(A,"click",pr),ue(A,"click",v,this),ue(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var i=this._map,s="leaflet-disabled";ee(this._zoomInButton,s),ee(this._zoomOutButton,s),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(qt(this._zoomOutButton,s),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(qt(this._zoomInButton,s),this._zoomInButton.setAttribute("aria-disabled","true"))}});ye.mergeOptions({zoomControl:!0}),ye.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Ic,this.addControl(this.zoomControl))});var ag=function(i){return new Ic(i)},Zd=qi.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var s="leaflet-control-scale",l=kt("div",s),f=this.options;return this._addScales(f,s+"-line",l),i.on(f.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),l},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,s,l){i.metric&&(this._mScale=kt("div",s,l)),i.imperial&&(this._iScale=kt("div",s,l))},_update:function(){var i=this._map,s=i.getSize().y/2,l=i.distance(i.containerPointToLatLng([0,s]),i.containerPointToLatLng([this.options.maxWidth,s]));this._updateScales(l)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var s=this._getRoundNum(i),l=s<1e3?s+" m":s/1e3+" km";this._updateScale(this._mScale,l,s/i)},_updateImperial:function(i){var s=i*3.2808399,l,f,v;s>5280?(l=s/5280,f=this._getRoundNum(l),this._updateScale(this._iScale,f+" mi",f/l)):(v=this._getRoundNum(s),this._updateScale(this._iScale,v+" ft",v/s))},_updateScale:function(i,s,l){i.style.width=Math.round(this.options.maxWidth*l)+"px",i.innerHTML=s},_getRoundNum:function(i){var s=Math.pow(10,(Math.floor(i)+"").length-1),l=i/s;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,s*l}}),lg=function(i){return new Zd(i)},cg='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Dc=qi.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Xt.inlineSvg?cg+" ":"")+"Leaflet</a>"},initialize:function(i){_(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=kt("div","leaflet-control-attribution"),Fs(this._container);for(var s in i._layers)i._layers[s].getAttribution&&this.addAttribution(i._layers[s].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var s in this._attributions)this._attributions[s]&&i.push(s);var l=[];this.options.prefix&&l.push(this.options.prefix),i.length&&l.push(i.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});ye.mergeOptions({attributionControl:!0}),ye.addInitHook(function(){this.options.attributionControl&&new Dc().addTo(this)});var ug=function(i){return new Dc(i)};qi.Layers=qd,qi.Zoom=Ic,qi.Scale=Zd,qi.Attribution=Dc,Ns.layers=og,Ns.zoom=ag,Ns.scale=lg,Ns.attribution=ug;var ln=z.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});ln.addTo=function(i,s){return i.addHandler(s,this),this};var hg={Events:B},Xd=Xt.touch?"touchstart mousedown":"mousedown",Gn=W.extend({options:{clickTolerance:3},initialize:function(i,s,l,f){_(this,f),this._element=i,this._dragStartTarget=s||i,this._preventOutline=l},enable:function(){this._enabled||(ue(this._dragStartTarget,Xd,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Gn._dragging===this&&this.finishDrag(!0),Oe(this._dragStartTarget,Xd,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!te(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){Gn._dragging===this&&this.finishDrag();return}if(!(Gn._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&(Gn._dragging=this,this._preventOutline&&Tc(this._element),wc(),Je(),!this._moving)){this.fire("down");var s=i.touches?i.touches[0]:i,l=Bd(this._element);this._startPoint=new F(s.clientX,s.clientY),this._startPos=We(this._element),this._parentScale=Ac(l);var f=i.type==="mousedown";ue(document,f?"mousemove":"touchmove",this._onMove,this),ue(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var s=i.touches&&i.touches.length===1?i.touches[0]:i,l=new F(s.clientX,s.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,ui(i),this._moved||(this.fire("dragstart"),this._moved=!0,qt(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),qt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),be(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){ee(document.body,"leaflet-dragging"),this._lastTarget&&(ee(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Oe(document,"mousemove touchmove",this._onMove,this),Oe(document,"mouseup touchend touchcancel",this._onUp,this),Mc(),bn();var s=this._moved&&this._moving;this._moving=!1,Gn._dragging=!1,s&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function Yd(i,s,l){var f,v=[1,4,2,8],A,q,tt,ot,gt,Ot,oe,xe;for(A=0,Ot=i.length;A<Ot;A++)i[A]._code=mr(i[A],s);for(tt=0;tt<4;tt++){for(oe=v[tt],f=[],A=0,Ot=i.length,q=Ot-1;A<Ot;q=A++)ot=i[A],gt=i[q],ot._code&oe?gt._code&oe||(xe=Ko(gt,ot,oe,s,l),xe._code=mr(xe,s),f.push(xe)):(gt._code&oe&&(xe=Ko(gt,ot,oe,s,l),xe._code=mr(xe,s),f.push(xe)),f.push(ot));i=f}return i}function Jd(i,s){var l,f,v,A,q,tt,ot,gt,Ot;if(!i||i.length===0)throw new Error("latlngs not passed");Ui(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var oe=St([0,0]),xe=Pt(i),xi=xe.getNorthWest().distanceTo(xe.getSouthWest())*xe.getNorthEast().distanceTo(xe.getNorthWest());xi<1700&&(oe=Uc(i));var si=i.length,Oi=[];for(l=0;l<si;l++){var bi=St(i[l]);Oi.push(s.project(St([bi.lat-oe.lat,bi.lng-oe.lng])))}for(tt=ot=gt=0,l=0,f=si-1;l<si;f=l++)v=Oi[l],A=Oi[f],q=v.y*A.x-A.y*v.x,ot+=(v.x+A.x)*q,gt+=(v.y+A.y)*q,tt+=q*3;tt===0?Ot=Oi[0]:Ot=[ot/tt,gt/tt];var Zr=s.unproject(H(Ot));return St([Zr.lat+oe.lat,Zr.lng+oe.lng])}function Uc(i){for(var s=0,l=0,f=0,v=0;v<i.length;v++){var A=St(i[v]);s+=A.lat,l+=A.lng,f++}return St([s/f,l/f])}var dg={__proto__:null,clipPolygon:Yd,polygonCenter:Jd,centroid:Uc};function Kd(i,s){if(!s||!i.length)return i.slice();var l=s*s;return i=mg(i,l),i=pg(i,l),i}function jd(i,s,l){return Math.sqrt(Bs(i,s,l,!0))}function fg(i,s,l){return Bs(i,s,l)}function pg(i,s){var l=i.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(l);v[0]=v[l-1]=1,Oc(i,v,s,0,l-1);var A,q=[];for(A=0;A<l;A++)v[A]&&q.push(i[A]);return q}function Oc(i,s,l,f,v){var A=0,q,tt,ot;for(tt=f+1;tt<=v-1;tt++)ot=Bs(i[tt],i[f],i[v],!0),ot>A&&(q=tt,A=ot);A>l&&(s[q]=1,Oc(i,s,l,f,q),Oc(i,s,l,q,v))}function mg(i,s){for(var l=[i[0]],f=1,v=0,A=i.length;f<A;f++)gg(i[f],i[v])>s&&(l.push(i[f]),v=f);return v<A-1&&l.push(i[A-1]),l}var $d;function Qd(i,s,l,f,v){var A=f?$d:mr(i,l),q=mr(s,l),tt,ot,gt;for($d=q;;){if(!(A|q))return[i,s];if(A&q)return!1;tt=A||q,ot=Ko(i,s,tt,l,v),gt=mr(ot,l),tt===A?(i=ot,A=gt):(s=ot,q=gt)}}function Ko(i,s,l,f,v){var A=s.x-i.x,q=s.y-i.y,tt=f.min,ot=f.max,gt,Ot;return l&8?(gt=i.x+A*(ot.y-i.y)/q,Ot=ot.y):l&4?(gt=i.x+A*(tt.y-i.y)/q,Ot=tt.y):l&2?(gt=ot.x,Ot=i.y+q*(ot.x-i.x)/A):l&1&&(gt=tt.x,Ot=i.y+q*(tt.x-i.x)/A),new F(gt,Ot,v)}function mr(i,s){var l=0;return i.x<s.min.x?l|=1:i.x>s.max.x&&(l|=2),i.y<s.min.y?l|=4:i.y>s.max.y&&(l|=8),l}function gg(i,s){var l=s.x-i.x,f=s.y-i.y;return l*l+f*f}function Bs(i,s,l,f){var v=s.x,A=s.y,q=l.x-v,tt=l.y-A,ot=q*q+tt*tt,gt;return ot>0&&(gt=((i.x-v)*q+(i.y-A)*tt)/ot,gt>1?(v=l.x,A=l.y):gt>0&&(v+=q*gt,A+=tt*gt)),q=i.x-v,tt=i.y-A,f?q*q+tt*tt:new F(v,A)}function Ui(i){return!g(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function tf(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Ui(i)}function ef(i,s){var l,f,v,A,q,tt,ot,gt;if(!i||i.length===0)throw new Error("latlngs not passed");Ui(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Ot=St([0,0]),oe=Pt(i),xe=oe.getNorthWest().distanceTo(oe.getSouthWest())*oe.getNorthEast().distanceTo(oe.getNorthWest());xe<1700&&(Ot=Uc(i));var xi=i.length,si=[];for(l=0;l<xi;l++){var Oi=St(i[l]);si.push(s.project(St([Oi.lat-Ot.lat,Oi.lng-Ot.lng])))}for(l=0,f=0;l<xi-1;l++)f+=si[l].distanceTo(si[l+1])/2;if(f===0)gt=si[0];else for(l=0,A=0;l<xi-1;l++)if(q=si[l],tt=si[l+1],v=q.distanceTo(tt),A+=v,A>f){ot=(A-f)/v,gt=[tt.x-ot*(tt.x-q.x),tt.y-ot*(tt.y-q.y)];break}var bi=s.unproject(H(gt));return St([bi.lat+Ot.lat,bi.lng+Ot.lng])}var xg={__proto__:null,simplify:Kd,pointToSegmentDistance:jd,closestPointOnSegment:fg,clipSegment:Qd,_getEdgeIntersection:Ko,_getBitCode:mr,_sqClosestPointOnSegment:Bs,isFlat:Ui,_flat:tf,polylineCenter:ef},kc={project:function(i){return new F(i.lng,i.lat)},unproject:function(i){return new Dt(i.y,i.x)},bounds:new Q([-180,-90],[180,90])},Fc={R:6378137,R_MINOR:6356752314245179e-9,bounds:new Q([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var s=Math.PI/180,l=this.R,f=i.lat*s,v=this.R_MINOR/l,A=Math.sqrt(1-v*v),q=A*Math.sin(f),tt=Math.tan(Math.PI/4-f/2)/Math.pow((1-q)/(1+q),A/2);return f=-l*Math.log(Math.max(tt,1e-10)),new F(i.lng*s*l,f)},unproject:function(i){for(var s=180/Math.PI,l=this.R,f=this.R_MINOR/l,v=Math.sqrt(1-f*f),A=Math.exp(-i.y/l),q=Math.PI/2-2*Math.atan(A),tt=0,ot=.1,gt;tt<15&&Math.abs(ot)>1e-7;tt++)gt=v*Math.sin(q),gt=Math.pow((1-gt)/(1+gt),v/2),ot=Math.PI/2-2*Math.atan(A*gt)-q,q+=ot;return new Dt(q*s,i.x*s/l)}},_g={__proto__:null,LonLat:kc,Mercator:Fc,SphericalMercator:_t},vg=e({},X,{code:"EPSG:3395",projection:Fc,transformation:(function(){var i=.5/(Math.PI*Fc.R);return Et(i,.5,-i,.5)})()}),nf=e({},X,{code:"EPSG:4326",projection:kc,transformation:Et(1/180,1,-1/180,.5)}),yg=e({},ct,{projection:kc,transformation:Et(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,s){var l=s.lng-i.lng,f=s.lat-i.lat;return Math.sqrt(l*l+f*f)},infinite:!0});ct.Earth=X,ct.EPSG3395=vg,ct.EPSG3857=Jt,ct.EPSG900913=de,ct.EPSG4326=nf,ct.Simple=yg;var Zi=W.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[c(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[c(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var s=i.target;if(s.hasLayer(this)){if(this._map=s,this._zoomAnimated=s._zoomAnimated,this.getEvents){var l=this.getEvents();s.on(l,this),this.once("remove",function(){s.off(l,this)},this)}this.onAdd(s),this.fire("add"),s.fire("layeradd",{layer:this})}}});ye.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var s=c(i);return this._layers[s]?this:(this._layers[s]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var s=c(i);return this._layers[s]?(this._loaded&&i.onRemove(this),delete this._layers[s],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return c(i)in this._layers},eachLayer:function(i,s){for(var l in this._layers)i.call(s,this._layers[l]);return this},_addLayers:function(i){i=i?g(i)?i:[i]:[];for(var s=0,l=i.length;s<l;s++)this.addLayer(i[s])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[c(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var s=c(i);this._zoomBoundLayers[s]&&(delete this._zoomBoundLayers[s],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,s=-1/0,l=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;i=v.minZoom===void 0?i:Math.min(i,v.minZoom),s=v.maxZoom===void 0?s:Math.max(s,v.maxZoom)}this._layersMaxZoom=s===-1/0?void 0:s,this._layersMinZoom=i===1/0?void 0:i,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Hr=Zi.extend({initialize:function(i,s){_(this,s),this._layers={};var l,f;if(i)for(l=0,f=i.length;l<f;l++)this.addLayer(i[l])},addLayer:function(i){var s=this.getLayerId(i);return this._layers[s]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var s=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[s]&&this._map.removeLayer(this._layers[s]),delete this._layers[s],this},hasLayer:function(i){var s=typeof i=="number"?i:this.getLayerId(i);return s in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var s=Array.prototype.slice.call(arguments,1),l,f;for(l in this._layers)f=this._layers[l],f[i]&&f[i].apply(f,s);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,s){for(var l in this._layers)i.call(s,this._layers[l]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return c(i)}}),bg=function(i,s){return new Hr(i,s)},wn=Hr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),Hr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),Hr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new wt;for(var s in this._layers){var l=this._layers[s];i.extend(l.getBounds?l.getBounds():l.getLatLng())}return i}}),wg=function(i,s){return new wn(i,s)},Vr=z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){_(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,s){var l=this._getIconUrl(i);if(!l){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(l,s&&s.tagName==="IMG"?s:null);return this._setIconStyles(f,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(i,s){var l=this.options,f=l[s+"Size"];typeof f=="number"&&(f=[f,f]);var v=H(f),A=H(s==="shadow"&&l.shadowAnchor||l.iconAnchor||v&&v.divideBy(2,!0));i.className="leaflet-marker-"+s+" "+(l.className||""),A&&(i.style.marginLeft=-A.x+"px",i.style.marginTop=-A.y+"px"),v&&(i.style.width=v.x+"px",i.style.height=v.y+"px")},_createImg:function(i,s){return s=s||document.createElement("img"),s.src=i,s},_getIconUrl:function(i){return Xt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function Mg(i){return new Vr(i)}var zs=Vr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof zs.imagePath!="string"&&(zs.imagePath=this._detectIconPath()),(this.options.imagePath||zs.imagePath)+Vr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var s=function(l,f,v){var A=f.exec(l);return A&&A[v]};return i=s(i,/^url\((['"])?(.+)\1\)$/,2),i&&s(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=kt("div","leaflet-default-icon-path",document.body),s=Kt(i,"background-image")||Kt(i,"backgroundImage");if(document.body.removeChild(i),s=this._stripUrl(s),s)return s;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),rf=ln.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new Gn(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),qt(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ee(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var s=this._marker,l=s._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,A=We(s._icon),q=l.getPixelBounds(),tt=l.getPixelOrigin(),ot=mt(q.min._subtract(tt).add(v),q.max._subtract(tt).subtract(v));if(!ot.contains(A)){var gt=H((Math.max(ot.max.x,A.x)-ot.max.x)/(q.max.x-ot.max.x)-(Math.min(ot.min.x,A.x)-ot.min.x)/(q.min.x-ot.min.x),(Math.max(ot.max.y,A.y)-ot.max.y)/(q.max.y-ot.max.y)-(Math.min(ot.min.y,A.y)-ot.min.y)/(q.min.y-ot.min.y)).multiplyBy(f);l.panBy(gt,{animate:!1}),this._draggable._newPos._add(gt),this._draggable._startPos._add(gt),be(s._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=M(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(w(this._panRequest),this._panRequest=M(this._adjustPan.bind(this,i)))},_onDrag:function(i){var s=this._marker,l=s._shadow,f=We(s._icon),v=s._map.layerPointToLatLng(f);l&&be(l,f),s._latlng=v,i.latlng=v,i.oldLatLng=this._oldLatLng,s.fire("move",i).fire("drag",i)},_onDragEnd:function(i){w(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),jo=Zi.extend({options:{icon:new zs,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,s){_(this,s),this._latlng=St(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var s=this._latlng;return this._latlng=St(i),this.update(),this.fire("move",{oldLatLng:s,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,s="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=i.icon.createIcon(this._icon),f=!1;l!==this._icon&&(this._icon&&this._removeIcon(),f=!0,i.title&&(l.title=i.title),l.tagName==="IMG"&&(l.alt=i.alt||"")),qt(l,s),i.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ue(l,"focus",this._panOnFocus,this);var v=i.icon.createShadow(this._shadow),A=!1;v!==this._shadow&&(this._removeShadow(),A=!0),v&&(qt(v,s),v.alt=""),this._shadow=v,i.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&A&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Oe(this._icon,"focus",this._panOnFocus,this),ne(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&ne(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&be(this._icon,i),this._shadow&&be(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(s)},_initInteraction:function(){if(this.options.interactive&&(qt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),rf)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new rf(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&Ue(this._icon,i),this._shadow&&Ue(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var s=this.options.icon.options,l=s.iconSize?H(s.iconSize):H(0,0),f=s.iconAnchor?H(s.iconAnchor):H(0,0);i.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:l.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Sg(i,s){return new jo(i,s)}var Wn=Zi.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return _(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),$o=Wn.extend({options:{fill:!0,radius:10},initialize:function(i,s){_(this,s),this._latlng=St(i),this._radius=this.options.radius},setLatLng:function(i){var s=this._latlng;return this._latlng=St(i),this.redraw(),this.fire("move",{oldLatLng:s,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var s=i&&i.radius||this._radius;return Wn.prototype.setStyle.call(this,i),this.setRadius(s),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,s=this._radiusY||i,l=this._clickTolerance(),f=[i+l,s+l];this._pxBounds=new Q(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Tg(i,s){return new $o(i,s)}var Nc=$o.extend({initialize:function(i,s,l){if(typeof s=="number"&&(s=e({},l,{radius:s})),_(this,s),this._latlng=St(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new wt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:Wn.prototype.setStyle,_project:function(){var i=this._latlng.lng,s=this._latlng.lat,l=this._map,f=l.options.crs;if(f.distance===X.distance){var v=Math.PI/180,A=this._mRadius/X.R/v,q=l.project([s+A,i]),tt=l.project([s-A,i]),ot=q.add(tt).divideBy(2),gt=l.unproject(ot).lat,Ot=Math.acos((Math.cos(A*v)-Math.sin(s*v)*Math.sin(gt*v))/(Math.cos(s*v)*Math.cos(gt*v)))/v;(isNaN(Ot)||Ot===0)&&(Ot=A/Math.cos(Math.PI/180*s)),this._point=ot.subtract(l.getPixelOrigin()),this._radius=isNaN(Ot)?0:ot.x-l.project([gt,i-Ot]).x,this._radiusY=ot.y-q.y}else{var oe=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(oe).x}this._updateBounds()}});function Ag(i,s,l){return new Nc(i,s,l)}var Mn=Wn.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,s){_(this,s),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var s=1/0,l=null,f=Bs,v,A,q=0,tt=this._parts.length;q<tt;q++)for(var ot=this._parts[q],gt=1,Ot=ot.length;gt<Ot;gt++){v=ot[gt-1],A=ot[gt];var oe=f(i,v,A,!0);oe<s&&(s=oe,l=f(i,v,A))}return l&&(l.distance=Math.sqrt(s)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return ef(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,s){return s=s||this._defaultShape(),i=St(i),s.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new wt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return Ui(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var s=[],l=Ui(i),f=0,v=i.length;f<v;f++)l?(s[f]=St(i[f]),this._bounds.extend(s[f])):s[f]=this._convertLatLngs(i[f]);return s},_project:function(){var i=new Q;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),s=new F(i,i);this._rawPxBounds&&(this._pxBounds=new Q([this._rawPxBounds.min.subtract(s),this._rawPxBounds.max.add(s)]))},_projectLatlngs:function(i,s,l){var f=i[0]instanceof Dt,v=i.length,A,q;if(f){for(q=[],A=0;A<v;A++)q[A]=this._map.latLngToLayerPoint(i[A]),l.extend(q[A]);s.push(q)}else for(A=0;A<v;A++)this._projectLatlngs(i[A],s,l)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var s=this._parts,l,f,v,A,q,tt,ot;for(l=0,v=0,A=this._rings.length;l<A;l++)for(ot=this._rings[l],f=0,q=ot.length;f<q-1;f++)tt=Qd(ot[f],ot[f+1],i,f,!0),tt&&(s[v]=s[v]||[],s[v].push(tt[0]),(tt[1]!==ot[f+1]||f===q-2)&&(s[v].push(tt[1]),v++))}},_simplifyPoints:function(){for(var i=this._parts,s=this.options.smoothFactor,l=0,f=i.length;l<f;l++)i[l]=Kd(i[l],s)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,s){var l,f,v,A,q,tt,ot=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(l=0,A=this._parts.length;l<A;l++)for(tt=this._parts[l],f=0,q=tt.length,v=q-1;f<q;v=f++)if(!(!s&&f===0)&&jd(i,tt[v],tt[f])<=ot)return!0;return!1}});function Eg(i,s){return new Mn(i,s)}Mn._flat=tf;var Gr=Mn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Jd(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var s=Mn.prototype._convertLatLngs.call(this,i),l=s.length;return l>=2&&s[0]instanceof Dt&&s[0].equals(s[l-1])&&s.pop(),s},_setLatLngs:function(i){Mn.prototype._setLatLngs.call(this,i),Ui(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Ui(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,s=this.options.weight,l=new F(s,s);if(i=new Q(i.min.subtract(l),i.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,A;f<v;f++)A=Yd(this._rings[f],i,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var s=!1,l,f,v,A,q,tt,ot,gt;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(A=0,ot=this._parts.length;A<ot;A++)for(l=this._parts[A],q=0,gt=l.length,tt=gt-1;q<gt;tt=q++)f=l[q],v=l[tt],f.y>i.y!=v.y>i.y&&i.x<(v.x-f.x)*(i.y-f.y)/(v.y-f.y)+f.x&&(s=!s);return s||Mn.prototype._containsPoint.call(this,i,!0)}});function Cg(i,s){return new Gr(i,s)}var Sn=wn.extend({initialize:function(i,s){_(this,s),this._layers={},i&&this.addData(i)},addData:function(i){var s=g(i)?i:i.features,l,f,v;if(s){for(l=0,f=s.length;l<f;l++)v=s[l],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var A=this.options;if(A.filter&&!A.filter(i))return this;var q=Qo(i,A);return q?(q.feature=ia(i),q.defaultOptions=q.options,this.resetStyle(q),A.onEachFeature&&A.onEachFeature(i,q),this.addLayer(q)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=e({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(s){this._setLayerStyle(s,i)},this)},_setLayerStyle:function(i,s){i.setStyle&&(typeof s=="function"&&(s=s(i.feature)),i.setStyle(s))}});function Qo(i,s){var l=i.type==="Feature"?i.geometry:i,f=l?l.coordinates:null,v=[],A=s&&s.pointToLayer,q=s&&s.coordsToLatLng||Bc,tt,ot,gt,Ot;if(!f&&!l)return null;switch(l.type){case"Point":return tt=q(f),sf(A,i,tt,s);case"MultiPoint":for(gt=0,Ot=f.length;gt<Ot;gt++)tt=q(f[gt]),v.push(sf(A,i,tt,s));return new wn(v);case"LineString":case"MultiLineString":return ot=ta(f,l.type==="LineString"?0:1,q),new Mn(ot,s);case"Polygon":case"MultiPolygon":return ot=ta(f,l.type==="Polygon"?1:2,q),new Gr(ot,s);case"GeometryCollection":for(gt=0,Ot=l.geometries.length;gt<Ot;gt++){var oe=Qo({geometry:l.geometries[gt],type:"Feature",properties:i.properties},s);oe&&v.push(oe)}return new wn(v);case"FeatureCollection":for(gt=0,Ot=l.features.length;gt<Ot;gt++){var xe=Qo(l.features[gt],s);xe&&v.push(xe)}return new wn(v);default:throw new Error("Invalid GeoJSON object.")}}function sf(i,s,l,f){return i?i(s,l):new jo(l,f&&f.markersInheritOptions&&f)}function Bc(i){return new Dt(i[1],i[0],i[2])}function ta(i,s,l){for(var f=[],v=0,A=i.length,q;v<A;v++)q=s?ta(i[v],s-1,l):(l||Bc)(i[v]),f.push(q);return f}function zc(i,s){return i=St(i),i.alt!==void 0?[p(i.lng,s),p(i.lat,s),p(i.alt,s)]:[p(i.lng,s),p(i.lat,s)]}function ea(i,s,l,f){for(var v=[],A=0,q=i.length;A<q;A++)v.push(s?ea(i[A],Ui(i[A])?0:s-1,l,f):zc(i[A],f));return!s&&l&&v.length>0&&v.push(v[0].slice()),v}function Wr(i,s){return i.feature?e({},i.feature,{geometry:s}):ia(s)}function ia(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var Hc={toGeoJSON:function(i){return Wr(this,{type:"Point",coordinates:zc(this.getLatLng(),i)})}};jo.include(Hc),Nc.include(Hc),$o.include(Hc),Mn.include({toGeoJSON:function(i){var s=!Ui(this._latlngs),l=ea(this._latlngs,s?1:0,!1,i);return Wr(this,{type:(s?"Multi":"")+"LineString",coordinates:l})}}),Gr.include({toGeoJSON:function(i){var s=!Ui(this._latlngs),l=s&&!Ui(this._latlngs[0]),f=ea(this._latlngs,l?2:s?1:0,!0,i);return s||(f=[f]),Wr(this,{type:(l?"Multi":"")+"Polygon",coordinates:f})}}),Hr.include({toMultiPoint:function(i){var s=[];return this.eachLayer(function(l){s.push(l.toGeoJSON(i).geometry.coordinates)}),Wr(this,{type:"MultiPoint",coordinates:s})},toGeoJSON:function(i){var s=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(s==="MultiPoint")return this.toMultiPoint(i);var l=s==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var A=v.toGeoJSON(i);if(l)f.push(A.geometry);else{var q=ia(A);q.type==="FeatureCollection"?f.push.apply(f,q.features):f.push(q)}}}),l?Wr(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function of(i,s){return new Sn(i,s)}var Pg=of,na=Zi.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,s,l){this._url=i,this._bounds=Pt(s),_(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(qt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){ne(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&Se(this._image),this},bringToBack:function(){return this._map&&ve(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=Pt(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",s=this._image=i?this._url:kt("img");if(qt(s,"leaflet-image-layer"),this._zoomAnimated&&qt(s,"leaflet-zoom-animated"),this.options.className&&qt(s,this.options.className),s.onselectstart=h,s.onmousemove=h,s.onload=o(this.fire,this,"load"),s.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(s.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=s.src;return}s.src=this._url,s.alt=this.options.alt},_animateZoom:function(i){var s=this._map.getZoomScale(i.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;Ye(this._image,l,s)},_reset:function(){var i=this._image,s=new Q(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=s.getSize();be(i,s.min),i.style.width=l.x+"px",i.style.height=l.y+"px"},_updateOpacity:function(){Ue(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),Rg=function(i,s,l){return new na(i,s,l)},af=na.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",s=this._image=i?this._url:kt("video");if(qt(s,"leaflet-image-layer"),this._zoomAnimated&&qt(s,"leaflet-zoom-animated"),this.options.className&&qt(s,this.options.className),s.onselectstart=h,s.onmousemove=h,s.onloadeddata=o(this.fire,this,"load"),i){for(var l=s.getElementsByTagName("source"),f=[],v=0;v<l.length;v++)f.push(l[v].src);this._url=l.length>0?f:[s.src];return}g(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(s.style,"objectFit")&&(s.style.objectFit="fill"),s.autoplay=!!this.options.autoplay,s.loop=!!this.options.loop,s.muted=!!this.options.muted,s.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var q=kt("source");q.src=this._url[A],s.appendChild(q)}}});function Lg(i,s,l){return new af(i,s,l)}var lf=na.extend({_initImage:function(){var i=this._image=this._url;qt(i,"leaflet-image-layer"),this._zoomAnimated&&qt(i,"leaflet-zoom-animated"),this.options.className&&qt(i,this.options.className),i.onselectstart=h,i.onmousemove=h}});function Ig(i,s,l){return new lf(i,s,l)}var cn=Zi.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,s){i&&(i instanceof Dt||g(i))?(this._latlng=St(i),_(this,s)):(_(this,i),this._source=s),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&Ue(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&Ue(this._container,1),this.bringToFront(),this.options.interactive&&(qt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(Ue(this._container,0),this._removeTimeout=setTimeout(o(ne,void 0,this._container),200)):ne(this._container),this.options.interactive&&(ee(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=St(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Se(this._container),this},bringToBack:function(){return this._map&&ve(this._container),this},_prepareOpen:function(i){var s=this._source;if(!s._map)return!1;if(s instanceof wn){s=null;var l=this._source._layers;for(var f in l)if(l[f]._map){s=l[f];break}if(!s)return!1;this._source=s}if(!i)if(s.getCenter)i=s.getCenter();else if(s.getLatLng)i=s.getLatLng();else if(s.getBounds)i=s.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,s=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof s=="string")i.innerHTML=s;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(s)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),s=H(this.options.offset),l=this._getAnchor();this._zoomAnimated?be(this._container,i.add(l)):s=s.add(i).add(l);var f=this._containerBottom=-s.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+s.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});ye.include({_initOverlay:function(i,s,l,f){var v=s;return v instanceof i||(v=new i(f).setContent(s)),l&&v.setLatLng(l),v}}),Zi.include({_initOverlay:function(i,s,l,f){var v=l;return v instanceof i?(_(v,f),v._source=this):(v=s&&!f?s:new i(f,this),v.setContent(l)),v}});var ra=cn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,cn.prototype.openOn.call(this,i)},onAdd:function(i){cn.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Wn||this._source.on("preclick",fr))},onRemove:function(i){cn.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Wn||this._source.off("preclick",fr))},getEvents:function(){var i=cn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",s=this._container=kt("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=kt("div",i+"-content-wrapper",s);if(this._contentNode=kt("div",i+"-content",l),Fs(s),Rc(this._contentNode),ue(s,"contextmenu",fr),this._tipContainer=kt("div",i+"-tip-container",s),this._tip=kt("div",i+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=kt("a",i+"-close-button",s);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ue(f,"click",function(v){ui(v),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,s=i.style;s.width="",s.whiteSpace="nowrap";var l=i.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),s.width=l+1+"px",s.whiteSpace="",s.height="";var f=i.offsetHeight,v=this.options.maxHeight,A="leaflet-popup-scrolled";v&&f>v?(s.height=v+"px",qt(i,A)):ee(i,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),l=this._getAnchor();be(this._container,s.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,s=parseInt(Kt(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+s,f=this._containerWidth,v=new F(this._containerLeft,-l-this._containerBottom);v._add(We(this._container));var A=i.layerPointToContainerPoint(v),q=H(this.options.autoPanPadding),tt=H(this.options.autoPanPaddingTopLeft||q),ot=H(this.options.autoPanPaddingBottomRight||q),gt=i.getSize(),Ot=0,oe=0;A.x+f+ot.x>gt.x&&(Ot=A.x+f-gt.x+ot.x),A.x-Ot-tt.x<0&&(Ot=A.x-tt.x),A.y+l+ot.y>gt.y&&(oe=A.y+l-gt.y+ot.y),A.y-oe-tt.y<0&&(oe=A.y-tt.y),(Ot||oe)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Ot,oe]))}},_getAnchor:function(){return H(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Dg=function(i,s){return new ra(i,s)};ye.mergeOptions({closePopupOnClick:!0}),ye.include({openPopup:function(i,s,l){return this._initOverlay(ra,i,s,l).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Zi.include({bindPopup:function(i,s){return this._popup=this._initOverlay(ra,this._popup,i,s),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof wn||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){pr(i);var s=i.layer||i.target;if(this._popup._source===s&&!(s instanceof Wn)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=s,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var sa=cn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){cn.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){cn.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=cn.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",s=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=kt("div",s),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var s,l,f=this._map,v=this._container,A=f.latLngToContainerPoint(f.getCenter()),q=f.layerPointToContainerPoint(i),tt=this.options.direction,ot=v.offsetWidth,gt=v.offsetHeight,Ot=H(this.options.offset),oe=this._getAnchor();tt==="top"?(s=ot/2,l=gt):tt==="bottom"?(s=ot/2,l=0):tt==="center"?(s=ot/2,l=gt/2):tt==="right"?(s=0,l=gt/2):tt==="left"?(s=ot,l=gt/2):q.x<A.x?(tt="right",s=0,l=gt/2):(tt="left",s=ot+(Ot.x+oe.x)*2,l=gt/2),i=i.subtract(H(s,l,!0)).add(Ot).add(oe),ee(v,"leaflet-tooltip-right"),ee(v,"leaflet-tooltip-left"),ee(v,"leaflet-tooltip-top"),ee(v,"leaflet-tooltip-bottom"),qt(v,"leaflet-tooltip-"+tt),be(v,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&Ue(this._container,i)},_animateZoom:function(i){var s=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(s)},_getAnchor:function(){return H(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Ug=function(i,s){return new sa(i,s)};ye.include({openTooltip:function(i,s,l){return this._initOverlay(sa,i,s,l).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Zi.include({bindTooltip:function(i,s){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(sa,this._tooltip,i,s),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var s=i?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[s](l),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof wn||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var s=typeof i.getElement=="function"&&i.getElement();s&&(ue(s,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),ue(s,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var s=typeof i.getElement=="function"&&i.getElement();s&&s.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var s=this;this._map.once("moveend",function(){s._openOnceFlag=!1,s._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var s=i.latlng,l,f;this._tooltip.options.sticky&&i.originalEvent&&(l=this._map.mouseEventToContainerPoint(i.originalEvent),f=this._map.containerPointToLayerPoint(l),s=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(s)}});var cf=Vr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var s=i&&i.tagName==="DIV"?i:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Le(s),s.appendChild(l.html)):s.innerHTML=l.html!==!1?l.html:"",l.bgPos){var f=H(l.bgPos);s.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(s,"icon"),s},createShadow:function(){return null}});function Og(i){return new cf(i)}Vr.Default=zs;var Hs=Zi.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Xt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){_(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),ne(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Se(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ve(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=u(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof F?i:new F(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var s=this.getPane().children,l=-i(-1/0,1/0),f=0,v=s.length,A;f<v;f++)A=s[f].style.zIndex,s[f]!==this._container&&A&&(l=i(l,+A));isFinite(l)&&(this.options.zIndex=l+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Xt.ielt9){Ue(this._container,this.options.opacity);var i=+new Date,s=!1,l=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var A=Math.min(1,(i-v.loaded)/200);Ue(v.el,A),A<1?s=!0:(v.active?l=!0:this._onOpaqueTile(v),v.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),s&&(w(this._fadeFrame),this._fadeFrame=M(this._updateOpacity,this))}},_onOpaqueTile:h,_initContainer:function(){this._container||(this._container=kt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,s=this.options.maxZoom;if(i!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===i?(this._levels[l].el.style.zIndex=s-Math.abs(i-l),this._onUpdateLevel(l)):(ne(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var f=this._levels[i],v=this._map;return f||(f=this._levels[i]={},f.el=kt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=s,f.origin=v.project(v.unproject(v.getPixelOrigin()),i).round(),f.zoom=i,this._setZoomTransform(f,v.getCenter(),v.getZoom()),h(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:h,_onRemoveLevel:h,_onCreateLevel:h,_pruneTiles:function(){if(this._map){var i,s,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)s=this._tiles[i],s.retain=s.current;for(i in this._tiles)if(s=this._tiles[i],s.current&&!s.active){var f=s.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var s in this._tiles)this._tiles[s].coords.z===i&&this._removeTile(s)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)ne(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,s,l,f){var v=Math.floor(i/2),A=Math.floor(s/2),q=l-1,tt=new F(+v,+A);tt.z=+q;var ot=this._tileCoordsToKey(tt),gt=this._tiles[ot];return gt&&gt.active?(gt.retain=!0,!0):(gt&&gt.loaded&&(gt.retain=!0),q>f?this._retainParent(v,A,q,f):!1)},_retainChildren:function(i,s,l,f){for(var v=2*i;v<2*i+2;v++)for(var A=2*s;A<2*s+2;A++){var q=new F(v,A);q.z=l+1;var tt=this._tileCoordsToKey(q),ot=this._tiles[tt];if(ot&&ot.active){ot.retain=!0;continue}else ot&&ot.loaded&&(ot.retain=!0);l+1<f&&this._retainChildren(v,A,l+1,f)}},_resetView:function(i){var s=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),s,s)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var s=this.options;return s.minNativeZoom!==void 0&&i<s.minNativeZoom?s.minNativeZoom:s.maxNativeZoom!==void 0&&s.maxNativeZoom<i?s.maxNativeZoom:i},_setView:function(i,s,l,f){var v=Math.round(s);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var A=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||A)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(i),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(i,s)},_setZoomTransforms:function(i,s){for(var l in this._levels)this._setZoomTransform(this._levels[l],i,s)},_setZoomTransform:function(i,s,l){var f=this._map.getZoomScale(l,i.zoom),v=i.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(s,l)).round();Xt.any3d?Ye(i.el,v,f):be(i.el,v)},_resetGrid:function(){var i=this._map,s=i.options.crs,l=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=s.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,s.wrapLng[0]],f).x/l.x),Math.ceil(i.project([0,s.wrapLng[1]],f).x/l.y)],this._wrapY=s.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([s.wrapLat[0],0],f).y/l.x),Math.ceil(i.project([s.wrapLat[1],0],f).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var s=this._map,l=s._animatingZoom?Math.max(s._animateToZoom,s.getZoom()):s.getZoom(),f=s.getZoomScale(l,this._tileZoom),v=s.project(i,this._tileZoom).floor(),A=s.getSize().divideBy(f*2);return new Q(v.subtract(A),v.add(A))},_update:function(i){var s=this._map;if(s){var l=this._clampZoom(s.getZoom());if(i===void 0&&(i=s.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(i),v=this._pxBoundsToTileRange(f),A=v.getCenter(),q=[],tt=this.options.keepBuffer,ot=new Q(v.getBottomLeft().subtract([tt,-tt]),v.getTopRight().add([tt,-tt]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var gt in this._tiles){var Ot=this._tiles[gt].coords;(Ot.z!==this._tileZoom||!ot.contains(new F(Ot.x,Ot.y)))&&(this._tiles[gt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(i,l);return}for(var oe=v.min.y;oe<=v.max.y;oe++)for(var xe=v.min.x;xe<=v.max.x;xe++){var xi=new F(xe,oe);if(xi.z=this._tileZoom,!!this._isValidTile(xi)){var si=this._tiles[this._tileCoordsToKey(xi)];si?si.current=!0:q.push(xi)}}if(q.sort(function(bi,Zr){return bi.distanceTo(A)-Zr.distanceTo(A)}),q.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Oi=document.createDocumentFragment();for(xe=0;xe<q.length;xe++)this._addTile(q[xe],Oi);this._level.el.appendChild(Oi)}}}},_isValidTile:function(i){var s=this._map.options.crs;if(!s.infinite){var l=this._globalTileRange;if(!s.wrapLng&&(i.x<l.min.x||i.x>l.max.x)||!s.wrapLat&&(i.y<l.min.y||i.y>l.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(i);return Pt(this.options.bounds).overlaps(f)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var s=this._map,l=this.getTileSize(),f=i.scaleBy(l),v=f.add(l),A=s.unproject(f,i.z),q=s.unproject(v,i.z);return[A,q]},_tileCoordsToBounds:function(i){var s=this._tileCoordsToNwSe(i),l=new wt(s[0],s[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var s=i.split(":"),l=new F(+s[0],+s[1]);return l.z=+s[2],l},_removeTile:function(i){var s=this._tiles[i];s&&(ne(s.el),delete this._tiles[i],this.fire("tileunload",{tile:s.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){qt(i,"leaflet-tile");var s=this.getTileSize();i.style.width=s.x+"px",i.style.height=s.y+"px",i.onselectstart=h,i.onmousemove=h,Xt.ielt9&&this.options.opacity<1&&Ue(i,this.options.opacity)},_addTile:function(i,s){var l=this._getTilePos(i),f=this._tileCoordsToKey(i),v=this.createTile(this._wrapCoords(i),o(this._tileReady,this,i));this._initTile(v),this.createTile.length<2&&M(o(this._tileReady,this,i,null,v)),be(v,l),this._tiles[f]={el:v,coords:i,current:!0},s.appendChild(v),this.fire("tileloadstart",{tile:v,coords:i})},_tileReady:function(i,s,l){s&&this.fire("tileerror",{error:s,tile:l,coords:i});var f=this._tileCoordsToKey(i);l=this._tiles[f],l&&(l.loaded=+new Date,this._map._fadeAnimated?(Ue(l.el,0),w(this._fadeFrame),this._fadeFrame=M(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),s||(qt(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Xt.ielt9||!this._map._fadeAnimated?M(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var s=new F(this._wrapX?d(i.x,this._wrapX):i.x,this._wrapY?d(i.y,this._wrapY):i.y);return s.z=i.z,s},_pxBoundsToTileRange:function(i){var s=this.getTileSize();return new Q(i.min.unscaleBy(s).floor(),i.max.unscaleBy(s).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function kg(i){return new Hs(i)}var qr=Hs.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,s){this._url=i,s=_(this,s),s.detectRetina&&Xt.retina&&s.maxZoom>0?(s.tileSize=Math.floor(s.tileSize/2),s.zoomReverse?(s.zoomOffset--,s.minZoom=Math.min(s.maxZoom,s.minZoom+1)):(s.zoomOffset++,s.maxZoom=Math.max(s.minZoom,s.maxZoom-1)),s.minZoom=Math.max(0,s.minZoom)):s.zoomReverse?s.minZoom=Math.min(s.maxZoom,s.minZoom):s.maxZoom=Math.max(s.minZoom,s.maxZoom),typeof s.subdomains=="string"&&(s.subdomains=s.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,s){return this._url===i&&s===void 0&&(s=!0),this._url=i,s||this.redraw(),this},createTile:function(i,s){var l=document.createElement("img");return ue(l,"load",o(this._tileOnLoad,this,s,l)),ue(l,"error",o(this._tileOnError,this,s,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(i),l},getTileUrl:function(i){var s={r:Xt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-i.y;this.options.tms&&(s.y=l),s["-y"]=l}return y(this._url,e(s,this.options))},_tileOnLoad:function(i,s){Xt.ielt9?setTimeout(o(i,this,null,s),0):i(null,s)},_tileOnError:function(i,s,l){var f=this.options.errorTileUrl;f&&s.getAttribute("src")!==f&&(s.src=f),i(l,s)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,s=this.options.maxZoom,l=this.options.zoomReverse,f=this.options.zoomOffset;return l&&(i=s-i),i+f},_getSubdomain:function(i){var s=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[s]},_abortLoading:function(){var i,s;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(s=this._tiles[i].el,s.onload=h,s.onerror=h,!s.complete)){s.src=R;var l=this._tiles[i].coords;ne(s),delete this._tiles[i],this.fire("tileabort",{tile:s,coords:l})}},_removeTile:function(i){var s=this._tiles[i];if(s)return s.el.setAttribute("src",R),Hs.prototype._removeTile.call(this,i)},_tileReady:function(i,s,l){if(!(!this._map||l&&l.getAttribute("src")===R))return Hs.prototype._tileReady.call(this,i,s,l)}});function uf(i,s){return new qr(i,s)}var hf=qr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,s){this._url=i;var l=e({},this.defaultWmsParams);for(var f in s)f in this.options||(l[f]=s[f]);s=_(this,s);var v=s.detectRetina&&Xt.retina?2:1,A=this.getTileSize();l.width=A.x*v,l.height=A.y*v,this.wmsParams=l},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var s=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[s]=this._crs.code,qr.prototype.onAdd.call(this,i)},getTileUrl:function(i){var s=this._tileCoordsToNwSe(i),l=this._crs,f=mt(l.project(s[0]),l.project(s[1])),v=f.min,A=f.max,q=(this._wmsVersion>=1.3&&this._crs===nf?[v.y,v.x,A.y,A.x]:[v.x,v.y,A.x,A.y]).join(","),tt=qr.prototype.getTileUrl.call(this,i);return tt+b(this.wmsParams,tt,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+q},setParams:function(i,s){return e(this.wmsParams,i),s||this.redraw(),this}});function Fg(i,s){return new hf(i,s)}qr.WMS=hf,uf.wms=Fg;var Tn=Zi.extend({options:{padding:.1},initialize:function(i){_(this,i),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),qt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,s){var l=this._map.getZoomScale(s,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,s),A=f.multiplyBy(-l).add(v).subtract(this._map._getNewPixelOrigin(i,s));Xt.any3d?Ye(this._container,A,l):be(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,s=this._map.getSize(),l=this._map.containerPointToLayerPoint(s.multiplyBy(-i)).round();this._bounds=new Q(l,l.add(s.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),df=Tn.extend({options:{tolerance:0},getEvents:function(){var i=Tn.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Tn.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");ue(i,"mousemove",this._onMouseMove,this),ue(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ue(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){w(this._redrawRequest),delete this._ctx,ne(this._container),Oe(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var s in this._layers)i=this._layers[s],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tn.prototype._update.call(this);var i=this._bounds,s=this._container,l=i.getSize(),f=Xt.retina?2:1;be(s,i.min),s.width=f*l.x,s.height=f*l.y,s.style.width=l.x+"px",s.style.height=l.y+"px",Xt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){Tn.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[c(i)]=i;var s=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=s),this._drawLast=s,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var s=i._order,l=s.next,f=s.prev;l?l.prev=f:this._drawLast=f,f?f.next=l:this._drawFirst=l,delete i._order,delete this._layers[c(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var s=i.options.dashArray.split(/[, ]+/),l=[],f,v;for(v=0;v<s.length;v++){if(f=Number(s[v]),isNaN(f))return;l.push(f)}i.options._dashArray=l}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||M(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var s=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new Q,this._redrawBounds.extend(i._pxBounds.min.subtract([s,s])),this._redrawBounds.extend(i._pxBounds.max.add([s,s]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var s=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,s.x,s.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,s=this._redrawBounds;if(this._ctx.save(),s){var l=s.getSize();this._ctx.beginPath(),this._ctx.rect(s.min.x,s.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)i=f.layer,(!s||i._pxBounds&&i._pxBounds.intersects(s))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,s){if(this._drawing){var l,f,v,A,q=i._parts,tt=q.length,ot=this._ctx;if(tt){for(ot.beginPath(),l=0;l<tt;l++){for(f=0,v=q[l].length;f<v;f++)A=q[l][f],ot[f?"lineTo":"moveTo"](A.x,A.y);s&&ot.closePath()}this._fillStroke(ot,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var s=i._point,l=this._ctx,f=Math.max(Math.round(i._radius),1),v=(Math.max(Math.round(i._radiusY),1)||f)/f;v!==1&&(l.save(),l.scale(1,v)),l.beginPath(),l.arc(s.x,s.y/v,f,0,Math.PI*2,!1),v!==1&&l.restore(),this._fillStroke(l,i)}},_fillStroke:function(i,s){var l=s.options;l.fill&&(i.globalAlpha=l.fillOpacity,i.fillStyle=l.fillColor||l.color,i.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(i.setLineDash&&i.setLineDash(s.options&&s.options._dashArray||[]),i.globalAlpha=l.opacity,i.lineWidth=l.weight,i.strokeStyle=l.color,i.lineCap=l.lineCap,i.lineJoin=l.lineJoin,i.stroke())},_onClick:function(i){for(var s=this._map.mouseEventToLayerPoint(i),l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(s)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(l))&&(f=l);this._fireEvent(f?[f]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var s=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,s)}},_handleMouseOut:function(i){var s=this._hoveredLayer;s&&(ee(this._container,"leaflet-interactive"),this._fireEvent([s],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,s){if(!this._mouseHoverThrottled){for(var l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(s)&&(f=l);f!==this._hoveredLayer&&(this._handleMouseOut(i),f&&(qt(this._container,"leaflet-interactive"),this._fireEvent([f],i,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,s,l){this._map._fireDOMEvent(s,l||s.type,i)},_bringToFront:function(i){var s=i._order;if(s){var l=s.next,f=s.prev;if(l)l.prev=f;else return;f?f.next=l:l&&(this._drawFirst=l),s.prev=this._drawLast,this._drawLast.next=s,s.next=null,this._drawLast=s,this._requestRedraw(i)}},_bringToBack:function(i){var s=i._order;if(s){var l=s.next,f=s.prev;if(f)f.next=l;else return;l?l.prev=f:f&&(this._drawLast=f),s.prev=null,s.next=this._drawFirst,this._drawFirst.prev=s,this._drawFirst=s,this._requestRedraw(i)}}});function ff(i){return Xt.canvas?new df(i):null}var Vs=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Ng={_initContainer:function(){this._container=kt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Tn.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var s=i._container=Vs("shape");qt(s,"leaflet-vml-shape "+(this.options.className||"")),s.coordsize="1 1",i._path=Vs("path"),s.appendChild(i._path),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){var s=i._container;this._container.appendChild(s),i.options.interactive&&i.addInteractiveTarget(s)},_removePath:function(i){var s=i._container;ne(s),i.removeInteractiveTarget(s),delete this._layers[c(i)]},_updateStyle:function(i){var s=i._stroke,l=i._fill,f=i.options,v=i._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(s||(s=i._stroke=Vs("stroke")),v.appendChild(s),s.weight=f.weight+"px",s.color=f.color,s.opacity=f.opacity,f.dashArray?s.dashStyle=g(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):s.dashStyle="",s.endcap=f.lineCap.replace("butt","flat"),s.joinstyle=f.lineJoin):s&&(v.removeChild(s),i._stroke=null),f.fill?(l||(l=i._fill=Vs("fill")),v.appendChild(l),l.color=f.fillColor||f.color,l.opacity=f.fillOpacity):l&&(v.removeChild(l),i._fill=null)},_updateCircle:function(i){var s=i._point.round(),l=Math.round(i._radius),f=Math.round(i._radiusY||l);this._setPath(i,i._empty()?"M0 0":"AL "+s.x+","+s.y+" "+l+","+f+" 0,"+65535*360)},_setPath:function(i,s){i._path.v=s},_bringToFront:function(i){Se(i._container)},_bringToBack:function(i){ve(i._container)}},oa=Xt.vml?Vs:V,Gs=Tn.extend({_initContainer:function(){this._container=oa("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=oa("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){ne(this._container),Oe(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Tn.prototype._update.call(this);var i=this._bounds,s=i.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(s))&&(this._svgSize=s,l.setAttribute("width",s.x),l.setAttribute("height",s.y)),be(l,i.min),l.setAttribute("viewBox",[i.min.x,i.min.y,s.x,s.y].join(" ")),this.fire("update")}},_initPath:function(i){var s=i._path=oa("path");i.options.className&&qt(s,i.options.className),i.options.interactive&&qt(s,"leaflet-interactive"),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){ne(i._path),i.removeInteractiveTarget(i._path),delete this._layers[c(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var s=i._path,l=i.options;s&&(l.stroke?(s.setAttribute("stroke",l.color),s.setAttribute("stroke-opacity",l.opacity),s.setAttribute("stroke-width",l.weight),s.setAttribute("stroke-linecap",l.lineCap),s.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?s.setAttribute("stroke-dasharray",l.dashArray):s.removeAttribute("stroke-dasharray"),l.dashOffset?s.setAttribute("stroke-dashoffset",l.dashOffset):s.removeAttribute("stroke-dashoffset")):s.setAttribute("stroke","none"),l.fill?(s.setAttribute("fill",l.fillColor||l.color),s.setAttribute("fill-opacity",l.fillOpacity),s.setAttribute("fill-rule",l.fillRule||"evenodd")):s.setAttribute("fill","none"))},_updatePoly:function(i,s){this._setPath(i,se(i._parts,s))},_updateCircle:function(i){var s=i._point,l=Math.max(Math.round(i._radius),1),f=Math.max(Math.round(i._radiusY),1)||l,v="a"+l+","+f+" 0 1,0 ",A=i._empty()?"M0 0":"M"+(s.x-l)+","+s.y+v+l*2+",0 "+v+-l*2+",0 ";this._setPath(i,A)},_setPath:function(i,s){i._path.setAttribute("d",s)},_bringToFront:function(i){Se(i._path)},_bringToBack:function(i){ve(i._path)}});Xt.vml&&Gs.include(Ng);function pf(i){return Xt.svg||Xt.vml?new Gs(i):null}ye.include({getRenderer:function(i){var s=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return s||(s=this._renderer=this._createRenderer()),this.hasLayer(s)||this.addLayer(s),s},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var s=this._paneRenderers[i];return s===void 0&&(s=this._createRenderer({pane:i}),this._paneRenderers[i]=s),s},_createRenderer:function(i){return this.options.preferCanvas&&ff(i)||pf(i)}});var mf=Gr.extend({initialize:function(i,s){Gr.prototype.initialize.call(this,this._boundsToLatLngs(i),s)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=Pt(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function Bg(i,s){return new mf(i,s)}Gs.create=oa,Gs.pointsToPath=se,Sn.geometryToLayer=Qo,Sn.coordsToLatLng=Bc,Sn.coordsToLatLngs=ta,Sn.latLngToCoords=zc,Sn.latLngsToCoords=ea,Sn.getFeature=Wr,Sn.asFeature=ia,ye.mergeOptions({boxZoom:!0});var gf=ln.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){ue(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Oe(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){ne(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Je(),wc(),this._startPoint=this._map.mouseEventToContainerPoint(i),ue(document,{contextmenu:pr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=kt("div","leaflet-zoom-box",this._container),qt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var s=new Q(this._point,this._startPoint),l=s.getSize();be(this._box,s.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(ne(this._box),ee(this._container,"leaflet-crosshair")),bn(),Mc(),Oe(document,{contextmenu:pr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var s=new wt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(s).fire("boxzoomend",{boxZoomBounds:s})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ye.addInitHook("addHandler","boxZoom",gf),ye.mergeOptions({doubleClickZoom:!0});var xf=ln.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var s=this._map,l=s.getZoom(),f=s.options.zoomDelta,v=i.originalEvent.shiftKey?l-f:l+f;s.options.doubleClickZoom==="center"?s.setZoom(v):s.setZoomAround(i.containerPoint,v)}});ye.addInitHook("addHandler","doubleClickZoom",xf),ye.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var _f=ln.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new Gn(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}qt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ee(this._map._container,"leaflet-grab"),ee(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var s=Pt(this._map.options.maxBounds);this._offsetLimit=mt(this._map.latLngToContainerPoint(s.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(s.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var s=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(s),this._prunePositions(s)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),s=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=s.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,s){return i-(i-s)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),s=this._offsetLimit;i.x<s.min.x&&(i.x=this._viscousLimit(i.x,s.min.x)),i.y<s.min.y&&(i.y=this._viscousLimit(i.y,s.min.y)),i.x>s.max.x&&(i.x=this._viscousLimit(i.x,s.max.x)),i.y>s.max.y&&(i.y=this._viscousLimit(i.y,s.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,s=Math.round(i/2),l=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-s+l)%i+s-l,A=(f+s+l)%i-s-l,q=Math.abs(v+l)<Math.abs(A+l)?v:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=q},_onDragEnd:function(i){var s=this._map,l=s.options,f=!l.inertia||i.noInertia||this._times.length<2;if(s.fire("dragend",i),f)s.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,q=l.easeLinearity,tt=v.multiplyBy(q/A),ot=tt.distanceTo([0,0]),gt=Math.min(l.inertiaMaxSpeed,ot),Ot=tt.multiplyBy(gt/ot),oe=gt/(l.inertiaDeceleration*q),xe=Ot.multiplyBy(-oe/2).round();!xe.x&&!xe.y?s.fire("moveend"):(xe=s._limitOffset(xe,s.options.maxBounds),M(function(){s.panBy(xe,{duration:oe,easeLinearity:q,noMoveStart:!0,animate:!0})}))}}});ye.addInitHook("addHandler","dragging",_f),ye.mergeOptions({keyboard:!0,keyboardPanDelta:80});var vf=ln.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),ue(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Oe(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,s=document.documentElement,l=i.scrollTop||s.scrollTop,f=i.scrollLeft||s.scrollLeft;this._map._container.focus(),window.scrollTo(f,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var s=this._panKeys={},l=this.keyCodes,f,v;for(f=0,v=l.left.length;f<v;f++)s[l.left[f]]=[-1*i,0];for(f=0,v=l.right.length;f<v;f++)s[l.right[f]]=[i,0];for(f=0,v=l.down.length;f<v;f++)s[l.down[f]]=[0,i];for(f=0,v=l.up.length;f<v;f++)s[l.up[f]]=[0,-1*i]},_setZoomDelta:function(i){var s=this._zoomKeys={},l=this.keyCodes,f,v;for(f=0,v=l.zoomIn.length;f<v;f++)s[l.zoomIn[f]]=i;for(f=0,v=l.zoomOut.length;f<v;f++)s[l.zoomOut[f]]=-i},_addHooks:function(){ue(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Oe(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var s=i.keyCode,l=this._map,f;if(s in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(f=this._panKeys[s],i.shiftKey&&(f=H(f).multiplyBy(3)),l.options.maxBounds&&(f=l._limitOffset(H(f),l.options.maxBounds)),l.options.worldCopyJump){var v=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(f)));l.panTo(v)}else l.panBy(f)}else if(s in this._zoomKeys)l.setZoom(l.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[s]);else if(s===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;pr(i)}}});ye.addInitHook("addHandler","keyboard",vf),ye.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var yf=ln.extend({addHooks:function(){ue(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Oe(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var s=Gd(i),l=this._map.options.wheelDebounceTime;this._delta+=s,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var f=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),f),pr(i)},_performZoom:function(){var i=this._map,s=i.getZoom(),l=this._map.options.zoomSnap||0;i._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,A=l?Math.ceil(v/l)*l:v,q=i._limitZoom(s+(this._delta>0?A:-A))-s;this._delta=0,this._startTime=null,q&&(i.options.scrollWheelZoom==="center"?i.setZoom(s+q):i.setZoomAround(this._lastMousePos,s+q))}});ye.addInitHook("addHandler","scrollWheelZoom",yf);var zg=600;ye.mergeOptions({tapHold:Xt.touchNative&&Xt.safari&&Xt.mobile,tapTolerance:15});var bf=ln.extend({addHooks:function(){ue(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Oe(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var s=i.touches[0];this._startPos=this._newPos=new F(s.clientX,s.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(ue(document,"touchend",ui),ue(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",s))},this),zg),ue(document,"touchend touchcancel contextmenu",this._cancel,this),ue(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){Oe(document,"touchend",ui),Oe(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),Oe(document,"touchend touchcancel contextmenu",this._cancel,this),Oe(document,"touchmove",this._onMove,this)},_onMove:function(i){var s=i.touches[0];this._newPos=new F(s.clientX,s.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,s){var l=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:s.screenX,screenY:s.screenY,clientX:s.clientX,clientY:s.clientY});l._simulated=!0,s.target.dispatchEvent(l)}});ye.addInitHook("addHandler","tapHold",bf),ye.mergeOptions({touchZoom:Xt.touch,bounceAtZoomLimits:!0});var wf=ln.extend({addHooks:function(){qt(this._map._container,"leaflet-touch-zoom"),ue(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ee(this._map._container,"leaflet-touch-zoom"),Oe(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var s=this._map;if(!(!i.touches||i.touches.length!==2||s._animatingZoom||this._zooming)){var l=s.mouseEventToContainerPoint(i.touches[0]),f=s.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=s.getSize()._divideBy(2),this._startLatLng=s.containerPointToLatLng(this._centerPoint),s.options.touchZoom!=="center"&&(this._pinchStartLatLng=s.containerPointToLatLng(l.add(f)._divideBy(2))),this._startDist=l.distanceTo(f),this._startZoom=s.getZoom(),this._moved=!1,this._zooming=!0,s._stop(),ue(document,"touchmove",this._onTouchMove,this),ue(document,"touchend touchcancel",this._onTouchEnd,this),ui(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var s=this._map,l=s.mouseEventToContainerPoint(i.touches[0]),f=s.mouseEventToContainerPoint(i.touches[1]),v=l.distanceTo(f)/this._startDist;if(this._zoom=s.getScaleZoom(v,this._startZoom),!s.options.bounceAtZoomLimits&&(this._zoom<s.getMinZoom()&&v<1||this._zoom>s.getMaxZoom()&&v>1)&&(this._zoom=s._limitZoom(this._zoom)),s.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var A=l._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&A.x===0&&A.y===0)return;this._center=s.unproject(s.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(s._moveStart(!0,!1),this._moved=!0),w(this._animRequest);var q=o(s._move,s,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=M(q,this,!0),ui(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,w(this._animRequest),Oe(document,"touchmove",this._onTouchMove,this),Oe(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ye.addInitHook("addHandler","touchZoom",wf),ye.BoxZoom=gf,ye.DoubleClickZoom=xf,ye.Drag=_f,ye.Keyboard=vf,ye.ScrollWheelZoom=yf,ye.TapHold=bf,ye.TouchZoom=wf,n.Bounds=Q,n.Browser=Xt,n.CRS=ct,n.Canvas=df,n.Circle=Nc,n.CircleMarker=$o,n.Class=z,n.Control=qi,n.DivIcon=cf,n.DivOverlay=cn,n.DomEvent=rg,n.DomUtil=ig,n.Draggable=Gn,n.Evented=W,n.FeatureGroup=wn,n.GeoJSON=Sn,n.GridLayer=Hs,n.Handler=ln,n.Icon=Vr,n.ImageOverlay=na,n.LatLng=Dt,n.LatLngBounds=wt,n.Layer=Zi,n.LayerGroup=Hr,n.LineUtil=xg,n.Map=ye,n.Marker=jo,n.Mixin=hg,n.Path=Wn,n.Point=F,n.PolyUtil=dg,n.Polygon=Gr,n.Polyline=Mn,n.Popup=ra,n.PosAnimation=Wd,n.Projection=_g,n.Rectangle=mf,n.Renderer=Tn,n.SVG=Gs,n.SVGOverlay=lf,n.TileLayer=qr,n.Tooltip=sa,n.Transformation=At,n.Util=C,n.VideoOverlay=af,n.bind=o,n.bounds=mt,n.canvas=ff,n.circle=Ag,n.circleMarker=Tg,n.control=Ns,n.divIcon=Og,n.extend=e,n.featureGroup=wg,n.geoJSON=of,n.geoJson=Pg,n.gridLayer=kg,n.icon=Mg,n.imageOverlay=Rg,n.latLng=St,n.latLngBounds=Pt,n.layerGroup=bg,n.map=sg,n.marker=Sg,n.point=H,n.polygon=Cg,n.polyline=Eg,n.popup=Dg,n.rectangle=Bg,n.setOptions=_,n.stamp=c,n.svg=pf,n.svgOverlay=Ig,n.tileLayer=uf,n.tooltip=Ug,n.transformation=Et,n.version=t,n.videoOverlay=Lg;var Hg=window.L;n.noConflict=function(){return window.L=Hg,this},window.L=n}))});var ki={stage:{name:"Pavilion",w:30,h:22,color:"#fa9354"},tent:{name:"Tent",w:10,h:9,color:"#fff0bd"},water:{name:"Refill",w:6,h:6,color:"#22ded4"},park:{name:"Parking",w:14,h:12,color:"#b6c1d4"}},rx=(n,t)=>({x:n,y:t});async function Ef(n,t,e){let r=n.width,o=n.sites[t].points,a=o.map(S=>S[0]*r),c=o.map(S=>S[1]*r),u=Math.floor(Math.min(...a))-2,d=Math.floor(Math.min(...c))-2,h=Math.ceil(Math.max(...a))-u+3,p=Math.ceil(Math.max(...c))-d+3;if(Math.max(h,p)>2006||r>12800||n.cropped)throw Error(n.cropped?"This dense scene omits some buildings. Try a less developed area.":"Choose a site up to 2 km across with a nearby alternative or remove site B.");let m=new Image;m.src="data:image/png;base64,"+n.cover,await m.decode();let x=document.createElement("canvas");x.width=h,x.height=p;let _=x.getContext("2d",{willReadFrequently:!0});function b(S){_.beginPath(),S.forEach(([O,U],k)=>k?_.lineTo(O*r-u,U*r-d):_.moveTo(O*r-u,U*r-d)),_.closePath()}b(o),_.save(),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(m,-u,-d,r,r),_.restore(),_.fillStyle="#000",_.strokeStyle="#000",_.lineWidth=2,_.lineJoin="round",_.stroke();for(let S of[...n.buildings,...n.exclude])b(S),_.fill(),_.stroke();let T=_.getImageData(0,0,h,p).data,y=new Uint32Array((h+1)*(p+1)),g=h+1;for(let S=0;S<p;S++){let O=0;for(let U=0;U<h;U++){let k=(U+S*h)*4;(T[k]!==239||T[k+1]!==206||T[k+2]!==151||T[k+3]!==255)&&O++,y[(S+1)*g+U+1]=y[S*g+U+1]+O}}function D(S,O,U,k){let G=Math.floor(S-u-U/2),M=Math.floor(O-d-k/2),w=Math.ceil(S-u+U/2),C=Math.ceil(O-d+k/2);return G<0||M<0||w>h||C>p?!1:y[C*g+w]-y[M*g+w]-y[C*g+G]+y[M*g+G]===0}function R(S,O,U=[]){let k=ki[S.kind],{x:G,y:M}=S;if(!k||!Number.isFinite(G+M)||!D(G,M,k.w+3,k.h+3))return!1;for(let w of[-.5,0,.5])for(let C of[-.5,0,.5])if(e((G+k.w*w)/r,(M+k.h*C)/r)>O)return!1;return!U.some(w=>Math.abs(w.x-G)<(k.w+ki[w.kind].w)/2+3&&Math.abs(w.y-M)<(k.h+ki[w.kind].h)/2+3)}return{left:u,top:d,nx:h,ny:p,clear:D,eligible:R,grade:e,w:r}}function Gc(n,t,e=0){let{nx:r,ny:o,left:a,top:c,w:u,eligible:d,grade:h}=n,{tents:p,parking:m,water:x,cut:_}=t,b=e%4,T=a+r*.5,y=c+o*.5,g=[],D=17,R=Math.floor(r/D),S=Math.floor(o/D);for(let z=0;z<S;z++)for(let Z=0;Z<R;Z++){let B=T+(Z-(R-1)/2)*D+[0,4,-4,2][b],W=y+(z-(S-1)/2)*D+[0,-3,4,2][b],F=h(B/u,W/u);F>_||!n.clear(B,W,9,9)||g.push({x:B,y:W,s:F,dist:Math.hypot(B-T,W-y)})}let O=[],U=(z,Z,B)=>{if(!Z)return;let W=g.map(F=>({...F,order:B(F)})).sort((F,j)=>F.order-j.order);for(let F of W){let j={kind:z,x:F.x,y:F.y};if(d(j,_,O)&&(z==="park"&&(j.spaces=Math.min(5,m-O.filter(H=>H.kind==="park").length*5)),O.push(j),--Z===0))break}};U("stage",1,z=>z.dist+z.s*5);let k=O[0]||rx(T,y),G=[Math.PI/2,0,-Math.PI/2,Math.PI][b],M=z=>(z.x-T)*Math.cos(G)+(z.y-y)*Math.sin(G),w=z=>Math.hypot(z.x-k.x,z.y-k.y),C=Math.min(x,g.length);for(let z=0;z<C;z++){let Z=z*2*Math.PI/C+G,B=Math.min(r,o)*.28,W=O.length;if(U("water",1,F=>Math.hypot(F.x-T-B*Math.cos(Z),F.y-y-B*Math.sin(Z))+F.s),W===O.length)break}return U("tent",p,z=>w(z)+M(z)*.37+z.s*1.35),U("park",Math.ceil(m/5),z=>-M(z)+z.dist*.36+z.s*1.4),O}function Cf(n,t){let e=[];for(let r of t)for(let o of[0,17]){let a=17-o;if(!t.some(d=>d.x===r.x+o&&d.y===r.y+a))continue;let c=r.x+o/2,u=r.y+a/2;n.clear(c,u,o+2,a+2)&&e.push([r.x,r.y,r.x+o,r.y+a])}return e}function Pf(n){let{merc:[t,e,r],width:o,items:a,settings:c,paths:u}=n,d=(p,m)=>[(t+p/o*r)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(e+m/o*r))))*180/Math.PI],h=a.map(({kind:p,x:m,y:x,spaces:_},b)=>{let{w:T,h:y}=ki[p];return{type:"Feature",properties:{kind:p,spaces:_,unit:b+1,concept:!0},geometry:{type:"Polygon",coordinates:[[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([g,D])=>d(m+g*T/2,x+D*y/2))]}}});return u.forEach(([p,m,x,_])=>h.push({type:"Feature",properties:{kind:"guide_link"},geometry:{type:"LineString",coordinates:[d(p,m),d(x,_)]}})),{type:"FeatureCollection",settings:c,notice:"Illustrative placement study. No access or habitat approval. Links indicate adjacency only.",features:h}}var la=[{label:"Oasis camp",guests:240,days:2,tents:32,water:4,parking:50,cut:8},{label:"Festival",guests:1200,days:3,tents:100,water:10,parking:250,cut:8},{label:"Market",guests:550,days:1,tents:48,water:6,parking:120,cut:6}],gr={guests:[1,1e5,"Daily visitors"],days:[1,30,"Event days"],tents:[0,400,"Tents"],water:[0,40,"Refill points"],parking:[0,1500,"Parking spaces"],cut:[1,20,"Slope limit (\xB0)"]},Ae=n=>document.getElementById(n),xr=n=>'<i data-lucide="'+n+'"></i>',An=(n,t,e)=>'<button type="button" data-studio="'+n+'">'+xr(e)+t+"</button>",sx={tent:"Tents",park:"Spaces",water:"Refills",stage:"Pavilion"};function Rf(n,t,e,r,o,a,c){let u=r[o?"B":"A"],d=!1,h,p,m=-1,x=!0,_=0,b=[],T=!1,y=Ae("eventPanel"),g=Ae("eventWidget"),D=u.layout,R=D&&D.width===t.width&&D.merc.every((B,W)=>Math.abs(t.merc[W]-B)<1e-10),S=D?.settings||la[r.origin==="C"?1:0];y.innerHTML='<div class="sceneLoading" role="status">Checking ground cover and slope\u2026</div>',g.hidden=!0,e.showPlan(null),Ae("eventGenerate").disabled=!0;function O(){y.innerHTML=`<div id="studioTotals"></div>
 <div class="studioHead row"><h2>Event brief</h2><button type="button" data-studio="prompt" class="text">${xr("pencil")} Write brief</button></div>
 <form id="eventForm">
 <div id="briefBox" hidden><label for="brief">Describe your event</label>
 <textarea id="brief" rows="3" maxlength="280" placeholder="3 days, 1,200 visitors, 100 tents, 250 parking spaces and 10 refill points"></textarea>
 <small>Use numbers and the labels above. Recognized fields update below.</small>
 ${An("parse","Apply numbers","check")}<div id="briefResult" role="status"></div></div>
 <div id="templates">${la.map((F,j)=>'<button type="button" data-studio="type'+j+'">'+F.label+"</button>").join("")}</div>
 <div id="eventFields">${Object.entries(gr).map(([F,[j,H,Q]])=>"<label>"+Q+'<input name="'+F+'" type="number" step="1" required min="'+j+'" max="'+H+'" value="'+S[F]+'"></label>').join("")}</div>
 </form><div id="fitNotice"></div>
 <details class="eventAssumptions"><summary>How placements work</summary><p>Only bare or sparse cells in the displayed cover grid can host units. Placement avoids drawn exclusions and displayed building detections. Each rectangle gets a 1.5 m margin and nine terrain slope samples. Units have at least 3 m separation. A pavilion is 30 \xD7 22 m, tents 10 \xD7 9 m, refill points 6 \xD7 6 m and parking blocks 14 \xD7 12 m for up to five spaces.</p><p>Light lines show adjacent units, not approved routes. Grade, heights and ground classifications are approximate. The generator does not check legal access, capacity or sensitive habitat boundaries. Review Habitats and visit the site before selecting a location.</p></details>
 <div class="eventLinks">${An("export","Export layout","download")}${An("remove","Clear","trash-2")}</div>`;let B=Ae("eventForm");B.onsubmit=F=>{F.preventDefault(),G()},B.oninput=F=>{F.target.name&&W()};function W(){T=!0,Ae("eventGenerate").innerHTML=xr("sparkles")+" Generate layout",Ae("fitNotice").textContent="Settings changed. Generate to update the scene.";for(let[F,j]of[...Ae("templates").children].entries())j.classList.toggle("chosen",Object.keys(gr).every(H=>+B.elements[H].value===la[F][H]));a()}W()}function U(){if(d)return;let B={stage:0,tent:0,water:0,park:0};for(let Q of p.items)B[Q.kind]+=Q.spaces||1;let W=p.settings,F={tent:W.tents,water:W.water,park:W.parking,stage:1},j=Object.keys(B).filter(Q=>B[Q]<F[Q]);Ae("studioTotals").innerHTML='<div class="row"><div class="eyebrow">Placed / requested</div><span class="ready '+(j.length?"partial":"")+'">'+(j.length?"Partial layout":"All placed")+'</span></div><div class="unitGrid">'+Object.keys(F).map(Q=>'<div><i style="background:'+ki[Q].color+'"></i>'+sx[Q]+"<strong>"+B[Q]+" <small>/ "+F[Q]+"</small></strong></div>").join("")+'</div><div class="studioHint">'+(j.length?"Some units did not fit. Try fewer units or a different site. ":"")+(W.guests*W.days).toLocaleString("en-US")+" visitor-days \xB7 "+(B.water?Math.ceil(W.guests/B.water).toLocaleString("en-US")+" visitors per refill point per day":"No refill points placed")+".</div>",Ae("fitNotice").innerHTML=T?"Settings changed. Generate to update the scene.":r.checks[o?"B":"A"]?.counts?.some(Q=>Q>0)?"<strong>Habitat match recorded.</strong> Review site before use.":"Concept only \xB7 Verify habitats, capacity and access.",Ae("eventGenerate").disabled=!1,Ae("eventGenerate").innerHTML=T?xr("sparkles")+" Generate layout":xr("shuffle")+" Generate variant",Ae("eventGenerate").title="Replaces the current layout",g.hidden=!1;let H=p.items[m];g.innerHTML=H?"<b>"+ki[H.kind].name+" \xB7 "+(m+1)+"</b><span>Tap clear ground to move</span>"+An("done","Done","check")+An("delete","Remove","trash-2"):An("detail","Close-up","focus")+An("orbit",_?"Pause":"Orbit",_?"pause":"orbit")+An("visibility",x?"Hide":"Show",x?"eye-off":"eye")+(b.length?An("undo","Undo","undo-2"):""),Ae("eventMessage").textContent=x?H?"Move within a clear area or select Done.":p.items.length?"Select a structure to move or remove it.":"No units fit this footprint.":"Event overlay hidden.",Ae("eventMessage").hidden=!1,y.querySelector("[data-studio=export]").disabled=!p.items.length,e.showPlan(x?p:null,m),a()}function k(B=!0){p.paths=Cf(h,p.items),u.layout=p,B&&c(),U()}function G(){if(!h||!Ae("eventForm").reportValidity())return;let B=Object.fromEntries(Object.keys(gr).map(j=>[j,+Ae("eventForm").elements[j].value])),W=(p?.seed??-1)+1,F=Gc(h,B,W);p&&M(),p={settings:B,seed:W,items:F,width:t.width,merc:t.merc,paths:[]},m=-1,x=!0,T=!1,k(),e.preset("focus")}function M(){b.push(structuredClone(p)),b.length>15&&b.shift()}function w(B,W,F){if(!p||!x)return;if(m<0){F<0&&(F=p.items.findIndex(H=>Math.abs(B-H.x)<=ki[H.kind].w*.5&&Math.abs(W-H.y)<=ki[H.kind].h*.5)),F>=0&&(m=F,U());return}let j={...p.items[m],x:B,y:W};if(!h.eligible(j,p.settings.cut,p.items.filter((H,Q)=>Q!==m))){Ae("eventMessage").textContent="Blocked by a boundary, object, surface class or slope. Try another spot.";return}M(),p.items[m]=j,m=-1,k()}function C(B){if(!_||B?.target?.closest?.("[data-studio=orbit]"))return;cancelAnimationFrame(_),_=0;let W=g.querySelector("[data-studio=orbit]");W&&(W.innerHTML=xr("orbit")+"Orbit",a())}function z(){if(_)return C();let B=performance.now();function W(j){j-B>=32&&(e.rotate(Math.min(j-B,80)*18e-5),B=j),_=requestAnimationFrame(W)}_=requestAnimationFrame(W);let F=g.querySelector("[data-studio=orbit]");F.innerHTML=xr("pause")+"Pause",a()}n.addEventListener("pointerdown",C,!0),n.addEventListener("wheel",C,!0);function Z(B){let W=B.target.closest("[data-studio]")?.dataset.studio;if(!(!W||d||!h)){if(W.startsWith("type")){let F=la[Number(W.slice(4))];for(let j of Object.keys(gr))Ae("eventForm").elements[j].value=F[j];Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="prompt"){Ae("briefBox").hidden=!Ae("briefBox").hidden,Ae("briefBox").hidden||Ae("brief").focus();return}if(W==="parse"){let F=Ae("brief").value.toLowerCase().replace(/(\d),(?=\d{3}\b)/g,"$1"),j={guests:/([\d]+)[ -]*(?:daily )?(?:visitors?|people|guests?|attendees?)/,days:/(\d+)[ -]*days?/,tents:/(\d+)[ -]*tents?/,parking:/(\d+)[ -]*(?:parking|cars?|vehicles?)/,water:/(\d+)[ -]*(?:water |drinking )?(?:refill|water stations?)/},H=[];for(let[Q,mt]of Object.entries(j)){let wt=F.match(mt);wt&&(Ae("eventForm").elements[Q].value=+wt[1],H.push(gr[Q][2]))}Ae("briefResult").textContent=H.length?"Updated "+H.join(", ")+". Review before generating.":"Use digits followed by visitors, days, tents, parking spaces or refill points.",H.length&&Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="generate")return G();if(p){if(W==="orbit")return z();if(C(),W==="detail"){x=!0,U(),e.inspectVenue();return}if(W==="visibility"){x=!x,m=-1,U();return}if(W==="done"){m=-1,U();return}if(W==="delete"&&m>=0){M(),p.items.splice(m,1),m=-1,k();return}if(W==="remove"){M(),p.items=[],m=-1,k();return}if(W==="undo"&&b.length){p=b.pop(),m=-1,x=!0;for(let F of Object.keys(gr))Ae("eventForm").elements[F].value=p.settings[F];T=!1,k();return}W==="export"&&n.dispatchEvent(new CustomEvent("exportlayout",{bubbles:!0}))}}}return n.addEventListener("click",Z),Ef(t,o,e.grade).then(B=>{if(!d){if(h=B,O(),T=!1,R)p=D,U();else{let W=Object.fromEntries(Object.keys(gr).map(F=>[F,S[F]]));p={settings:W,items:Gc(h,W),width:t.width,merc:t.merc,seed:0},k(!1)}e.preset("focus")}}).catch(B=>{d||(y.textContent=B.message,y.classList.add("sceneLoading"))}),{edit:w,dispose(){d=!0,cancelAnimationFrame(_),n.removeEventListener("pointerdown",C,!0),n.removeEventListener("wheel",C,!0),n.removeEventListener("click",Z),g.hidden=!0,Ae("eventMessage").hidden=!0}}}var rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ip=0,Su=1,np=2;var Tu=1,rp=2,dn=3,Dn=0,yi=1,hi=2,kn=0,Sr=1,Au=2,Eu=3,Cu=4,sp=5,Qn=100,op=101,ap=102,lp=103,cp=104,up=200,hp=201,dp=202,fp=203,Ra=204,La=205,pp=206,mp=207,gp=208,xp=209,_p=210,vp=211,yp=212,bp=213,wp=214,$a=0,Qa=1,tl=2,Tr=3,el=4,il=5,nl=6,rl=7,sl=0,Mp=1,Sp=2,Fn=0,Tp=1,Ap=2,Ep=3,Cp=4,Pp=5,Rp=6,Lp=7;var Pu=300,Ir=301,Dr=302,ol=303,al=304,wo=306,Ia=1e3,$n=1001,Da=1002,Bi=1003,Ip=1004;var Mo=1005;var ji=1006,ll=1007;var or=1008;var Qi=1009,Ru=1010,Lu=1011,_s=1012,cl=1013,ar=1014,fn=1015,vs=1016,ul=1017,hl=1018,ys=1020,Iu=35902,Du=35899,Uu=1021,Ou=1022,Vi=1023,as=1026,bs=1027,ku=1028,dl=1029,Fu=1030,fl=1031;var pl=1033,So=33776,To=33777,Ao=33778,Eo=33779,ml=35840,gl=35841,xl=35842,_l=35843,vl=36196,yl=37492,bl=37496,wl=37808,Ml=37809,Sl=37810,Tl=37811,Al=37812,El=37813,Cl=37814,Pl=37815,Rl=37816,Ll=37817,Il=37818,Dl=37819,Ul=37820,Ol=37821,kl=36492,Fl=36494,Nl=36495,Bl=36283,zl=36284,Hl=36285,Vl=36286;var js=2300,Ua=2301,Pa=2302,du=2400,fu=2401,pu=2402;var Dp=3200,Up=3201;var Gl=0,Op=1,Nn="",vi="srgb",Ar="srgb-linear",$s="linear",Ee="srgb";var wr=7680;var mu=519,kp=512,Fp=513,Np=514,Nu=515,Bp=516,zp=517,Hp=518,Vp=519,gu=35044;var Bu="300 es",Ki=2e3,Qs=2001;var un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let o=r[t];if(o!==void 0){let a=o.indexOf(e);a!==-1&&o.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lf=1234567,Js=Math.PI/180,ls=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function zu(n,t){return(n%t+t)%t}function ox(n,t,e,r,o){return r+(n-t)*(o-r)/(e-t)}function ax(n,t,e){return n!==t?(e-n)/(t-n):0}function Ks(n,t,e){return(1-e)*n+e*t}function lx(n,t,e,r){return Ks(n,t,1-Math.exp(-e*r))}function cx(n,t=1){return t-Math.abs(zu(n,t*2)-t)}function ux(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fx(n,t){return n+Math.random()*(t-n)}function px(n){return n*(.5-Math.random())}function mx(n){n!==void 0&&(Lf=n);let t=Lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gx(n){return n*Js}function xx(n){return n*ls}function _x(n){return(n&n-1)===0&&n!==0}function vx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bx(n,t,e,r,o){let a=Math.cos,c=Math.sin,u=a(e/2),d=c(e/2),h=a((t+r)/2),p=c((t+r)/2),m=a((t-r)/2),x=c((t-r)/2),_=a((r-t)/2),b=c((r-t)/2);switch(o){case"XYX":n.set(u*p,d*m,d*x,u*h);break;case"YZY":n.set(d*x,u*p,d*m,u*h);break;case"ZXZ":n.set(d*m,d*x,u*p,u*h);break;case"XZX":n.set(u*p,d*b,d*_,u*h);break;case"YXY":n.set(d*_,u*p,d*b,u*h);break;case"ZYZ":n.set(d*b,d*_,u*p,u*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function ss(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Hu={DEG2RAD:Js,RAD2DEG:ls,generateUUID:ws,clamp:_e,euclideanModulo:zu,mapLinear:ox,inverseLerp:ax,lerp:Ks,damp:lx,pingpong:cx,smoothstep:ux,smootherstep:hx,randInt:dx,randFloat:fx,randFloatSpread:px,seededRandom:mx,degToRad:gx,radToDeg:xx,isPowerOfTwo:_x,ceilPowerOfTwo:vx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:bx,normalize:_i,denormalize:ss},ae=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,o=t.elements;return this.x=o[0]*e+o[3]*r+o[6],this.y=o[1]*e+o[4]*r+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),o=Math.sin(e),a=this.x-t.x,c=this.y-t.y;return this.x=a*r-c*o+t.x,this.y=a*o+c*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(t=0,e=0,r=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=o}static slerpFlat(t,e,r,o,a,c,u){let d=r[o+0],h=r[o+1],p=r[o+2],m=r[o+3],x=a[c+0],_=a[c+1],b=a[c+2],T=a[c+3];if(u===0){t[e+0]=d,t[e+1]=h,t[e+2]=p,t[e+3]=m;return}if(u===1){t[e+0]=x,t[e+1]=_,t[e+2]=b,t[e+3]=T;return}if(m!==T||d!==x||h!==_||p!==b){let y=1-u,g=d*x+h*_+p*b+m*T,D=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let O=Math.sqrt(R),U=Math.atan2(O,g*D);y=Math.sin(y*U)/O,u=Math.sin(u*U)/O}let S=u*D;if(d=d*y+x*S,h=h*y+_*S,p=p*y+b*S,m=m*y+T*S,y===1-u){let O=1/Math.sqrt(d*d+h*h+p*p+m*m);d*=O,h*=O,p*=O,m*=O}}t[e]=d,t[e+1]=h,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,o,a,c){let u=r[o],d=r[o+1],h=r[o+2],p=r[o+3],m=a[c],x=a[c+1],_=a[c+2],b=a[c+3];return t[e]=u*b+p*m+d*_-h*x,t[e+1]=d*b+p*x+h*m-u*_,t[e+2]=h*b+p*_+u*x-d*m,t[e+3]=p*b-u*m-d*x-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,o){return this._x=t,this._y=e,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,o=t._y,a=t._z,c=t._order,u=Math.cos,d=Math.sin,h=u(r/2),p=u(o/2),m=u(a/2),x=d(r/2),_=d(o/2),b=d(a/2);switch(c){case"XYZ":this._x=x*p*m+h*_*b,this._y=h*_*m-x*p*b,this._z=h*p*b+x*_*m,this._w=h*p*m-x*_*b;break;case"YXZ":this._x=x*p*m+h*_*b,this._y=h*_*m-x*p*b,this._z=h*p*b-x*_*m,this._w=h*p*m+x*_*b;break;case"ZXY":this._x=x*p*m-h*_*b,this._y=h*_*m+x*p*b,this._z=h*p*b+x*_*m,this._w=h*p*m-x*_*b;break;case"ZYX":this._x=x*p*m-h*_*b,this._y=h*_*m+x*p*b,this._z=h*p*b-x*_*m,this._w=h*p*m+x*_*b;break;case"YZX":this._x=x*p*m+h*_*b,this._y=h*_*m+x*p*b,this._z=h*p*b-x*_*m,this._w=h*p*m-x*_*b;break;case"XZY":this._x=x*p*m-h*_*b,this._y=h*_*m-x*p*b,this._z=h*p*b+x*_*m,this._w=h*p*m+x*_*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,o=Math.sin(r);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],o=e[4],a=e[8],c=e[1],u=e[5],d=e[9],h=e[2],p=e[6],m=e[10],x=r+u+m;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(p-d)*_,this._y=(a-h)*_,this._z=(c-o)*_}else if(r>u&&r>m){let _=2*Math.sqrt(1+r-u-m);this._w=(p-d)/_,this._x=.25*_,this._y=(o+c)/_,this._z=(a+h)/_}else if(u>m){let _=2*Math.sqrt(1+u-r-m);this._w=(a-h)/_,this._x=(o+c)/_,this._y=.25*_,this._z=(d+p)/_}else{let _=2*Math.sqrt(1+m-r-u);this._w=(c-o)/_,this._x=(a+h)/_,this._y=(d+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let o=Math.min(1,e/r);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,o=t._y,a=t._z,c=t._w,u=e._x,d=e._y,h=e._z,p=e._w;return this._x=r*p+c*u+o*h-a*d,this._y=o*p+c*d+a*u-r*h,this._z=a*p+c*h+r*d-o*u,this._w=c*p-r*u-o*d-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,o=this._y,a=this._z,c=this._w,u=c*t._w+r*t._x+o*t._y+a*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=c,this._x=r,this._y=o,this._z=a,this;let d=1-u*u;if(d<=Number.EPSILON){let _=1-e;return this._w=_*c+e*this._w,this._x=_*r+e*this._x,this._y=_*o+e*this._y,this._z=_*a+e*this._z,this.normalize(),this}let h=Math.sqrt(d),p=Math.atan2(h,u),m=Math.sin((1-e)*p)/h,x=Math.sin(e*p)/h;return this._w=c*m+this._w*x,this._x=r*m+this._x*x,this._y=o*m+this._y*x,this._z=a*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class n{constructor(t=0,e=0,r=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*o,this.y=a[1]*e+a[4]*r+a[7]*o,this.z=a[2]*e+a[5]*r+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,a=t.elements,c=1/(a[3]*e+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*e+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*e+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(t){let e=this.x,r=this.y,o=this.z,a=t.x,c=t.y,u=t.z,d=t.w,h=2*(c*o-u*r),p=2*(u*e-a*o),m=2*(a*r-c*e);return this.x=e+d*h+c*m-u*p,this.y=r+d*p+u*h-a*m,this.z=o+d*m+a*p-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*o,this.y=a[1]*e+a[5]*r+a[9]*o,this.z=a[2]*e+a[6]*r+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,o=t.y,a=t.z,c=e.x,u=e.y,d=e.z;return this.x=o*d-a*u,this.y=a*c-r*d,this.z=r*u-o*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,o=this.z-t.z;return e*e+r*r+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let o=Math.sin(e)*t;return this.x=o*Math.sin(r),this.y=Math.cos(e)*t,this.z=o*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new it,If=new zi,he=class n{constructor(t,e,r,o,a,c,u,d,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,o,a,c,u,d,h)}set(t,e,r,o,a,c,u,d,h){let p=this.elements;return p[0]=t,p[1]=o,p[2]=u,p[3]=e,p[4]=a,p[5]=d,p[6]=r,p[7]=c,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,a=this.elements,c=r[0],u=r[3],d=r[6],h=r[1],p=r[4],m=r[7],x=r[2],_=r[5],b=r[8],T=o[0],y=o[3],g=o[6],D=o[1],R=o[4],S=o[7],O=o[2],U=o[5],k=o[8];return a[0]=c*T+u*D+d*O,a[3]=c*y+u*R+d*U,a[6]=c*g+u*S+d*k,a[1]=h*T+p*D+m*O,a[4]=h*y+p*R+m*U,a[7]=h*g+p*S+m*k,a[2]=x*T+_*D+b*O,a[5]=x*y+_*R+b*U,a[8]=x*g+_*S+b*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],h=t[7],p=t[8];return e*c*p-e*u*h-r*a*p+r*u*d+o*a*h-o*c*d}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],h=t[7],p=t[8],m=p*c-u*h,x=u*d-p*a,_=h*a-c*d,b=e*m+r*x+o*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=m*T,t[1]=(o*h-p*r)*T,t[2]=(u*r-o*c)*T,t[3]=x*T,t[4]=(p*e-o*d)*T,t[5]=(o*a-u*e)*T,t[6]=_*T,t[7]=(r*d-h*e)*T,t[8]=(c*e-r*a)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,o,a,c,u){let d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*c+h*u)+c+t,-o*h,o*d,-o*(-h*c+d*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<9;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new he;function Vu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=to("canvas");return n.style.display="block",n}var Df={};function cs(n){n in Df||(Df[n]=!0,console.warn(n))}function Wp(n,t,e){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var Uf=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Ee&&(o.r=In(o.r),o.g=In(o.g),o.b=In(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ee&&(o.r=os(o.r),o.g=os(o.g),o.b=os(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Nn?$s:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:r,transfer:$s,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:r,transfer:Ee,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var we=wx();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Xr===void 0&&(Xr=to("canvas")),Xr.width=t.width,Xr.height=t.height;let o=Xr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),r=Xr}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let o=r.getImageData(0,0,t.width,t.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=In(a[c]/255)*255;return r.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(In(e[r]/255)*255):e[r]=In(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mx=0,us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(Zc(o[c].image)):a.push(Zc(o[c]))}else a=Zc(o);r.url=a}return e||(t.images[this.uuid]=r),r}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sx=0,Xc=new it,Mi=class n extends un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=$n,o=$n,a=ji,c=or,u=Vi,d=Qi,h=n.DEFAULT_ANISOTROPY,p=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ws(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ia:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ia:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Pu;Mi.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(t=0,e=0,r=0,o=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,o){return this.x=t,this.y=e,this.z=r,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,o=this.z,a=this.w,c=t.elements;return this.x=c[0]*e+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*e+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*e+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*e+c[7]*r+c[11]*o+c[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,o,a,d=t.elements,h=d[0],p=d[4],m=d[8],x=d[1],_=d[5],b=d[9],T=d[2],y=d[6],g=d[10];if(Math.abs(p-x)<.01&&Math.abs(m-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+x)<.1&&Math.abs(m+T)<.1&&Math.abs(b+y)<.1&&Math.abs(h+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(h+1)/2,S=(_+1)/2,O=(g+1)/2,U=(p+x)/4,k=(m+T)/4,G=(b+y)/4;return R>S&&R>O?R<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(R),o=U/r,a=k/r):S>O?S<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(S),r=U/o,a=G/o):O<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(O),r=k/a,o=G/a),this.set(r,o,a,e),this}let D=Math.sqrt((y-b)*(y-b)+(m-T)*(m-T)+(x-p)*(x-p));return Math.abs(D)<.001&&(D=1),this.x=(y-b)/D,this.y=(m-T)/D,this.z=(x-p)/D,this.w=Math.acos((h+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends un{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let o={width:t,height:e,depth:r.depth},a=new Mi(o);this.textures=[];let c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:ji,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new us(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ka{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},eo=class extends Mi{constructor(t=null,e=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Mi{constructor(t=null,e=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:o},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)t.isMesh===!0?t.getVertexPosition(c,Xi):Xi.fromBufferAttribute(a,c),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ca.copy(r.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let o=t.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),ua.subVectors(this.max,Ws),Yr.subVectors(t.a,Ws),Jr.subVectors(t.b,Ws),Kr.subVectors(t.c,Ws),qn.subVectors(Jr,Yr),Zn.subVectors(Kr,Jr),_r.subVectors(Yr,Kr);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-_r.z,_r.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,_r.z,0,-_r.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-_r.y,_r.x,0];return!Yc(e,Yr,Jr,Kr,ua)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,Yr,Jr,Kr,ua))?!1:(ha.crossVectors(qn,Zn),e=[ha.x,ha.y,ha.z],Yc(e,Yr,Jr,Kr,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new it,new it,new it,new it,new it,new it,new it,new it],Xi=new it,ca=new tr,Yr=new it,Jr=new it,Kr=new it,qn=new it,Zn=new it,_r=new it,Ws=new it,ua=new it,ha=new it,vr=new it;function Yc(n,t,e,r,o){for(let a=0,c=n.length-3;a<=c;a+=3){vr.fromArray(n,a);let u=o.x*Math.abs(vr.x)+o.y*Math.abs(vr.y)+o.z*Math.abs(vr.z),d=t.dot(vr),h=e.dot(vr),p=r.dot(vr);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>u)return!1}return!0}var Tx=new tr,qs=new it,Jc=new it,hs=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Tx.setFromPoints(t).getCenter(r);let o=0;for(let a=0,c=t.length;a<c;a++)o=Math.max(o,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),o=(r-this.radius)*.5;this.center.addScaledVector(qs,o/r),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Jc)),this.expandByPoint(qs.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cn=new it,Kc=new it,da=new it,Xn=new it,jc=new it,fa=new it,$c=new it,Er=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,r,o){Kc.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Kc);let a=t.distanceTo(e)*.5,c=-this.direction.dot(da),u=Xn.dot(this.direction),d=-Xn.dot(da),h=Xn.lengthSq(),p=Math.abs(1-c*c),m,x,_,b;if(p>0)if(m=c*d-u,x=c*u-d,b=a*p,m>=0)if(x>=-b)if(x<=b){let T=1/p;m*=T,x*=T,_=m*(m+c*x+2*u)+x*(c*m+x+2*d)+h}else x=a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*d)+h;else x=-a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*d)+h;else x<=-b?(m=Math.max(0,-(-c*a+u)),x=m>0?-a:Math.min(Math.max(-a,-d),a),_=-m*m+x*(x+2*d)+h):x<=b?(m=0,x=Math.min(Math.max(-a,-d),a),_=x*(x+2*d)+h):(m=Math.max(0,-(c*a+u)),x=m>0?a:Math.min(Math.max(-a,-d),a),_=-m*m+x*(x+2*d)+h);else x=c>0?-a:a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(Kc).addScaledVector(da,x),_}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let r=Cn.dot(this.direction),o=Cn.dot(Cn)-r*r,a=t.radius*t.radius;if(o>a)return null;let c=Math.sqrt(a-o),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,o,a,c,u,d,h=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,x=this.origin;return h>=0?(r=(t.min.x-x.x)*h,o=(t.max.x-x.x)*h):(r=(t.max.x-x.x)*h,o=(t.min.x-x.x)*h),p>=0?(a=(t.min.y-x.y)*p,c=(t.max.y-x.y)*p):(a=(t.max.y-x.y)*p,c=(t.min.y-x.y)*p),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),m>=0?(u=(t.min.z-x.z)*m,d=(t.max.z-x.z)*m):(u=(t.max.z-x.z)*m,d=(t.min.z-x.z)*m),r>d||u>o)||((u>r||r!==r)&&(r=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,r,o,a){jc.subVectors(e,t),fa.subVectors(r,t),$c.crossVectors(jc,fa);let c=this.direction.dot($c),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Xn.subVectors(this.origin,t);let d=u*this.direction.dot(fa.crossVectors(Xn,fa));if(d<0)return null;let h=u*this.direction.dot(jc.cross(Xn));if(h<0||d+h>c)return null;let p=-u*Xn.dot($c);return p<0?null:this.at(p/c,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(t,e,r,o,a,c,u,d,h,p,m,x,_,b,T,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,o,a,c,u,d,h,p,m,x,_,b,T,y)}set(t,e,r,o,a,c,u,d,h,p,m,x,_,b,T,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=r,g[12]=o,g[1]=a,g[5]=c,g[9]=u,g[13]=d,g[2]=h,g[6]=p,g[10]=m,g[14]=x,g[3]=_,g[7]=b,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,o=1/jr.setFromMatrixColumn(t,0).length(),a=1/jr.setFromMatrixColumn(t,1).length(),c=1/jr.setFromMatrixColumn(t,2).length();return e[0]=r[0]*o,e[1]=r[1]*o,e[2]=r[2]*o,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*c,e[9]=r[9]*c,e[10]=r[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,o=t.y,a=t.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(o),h=Math.sin(o),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){let x=c*p,_=c*m,b=u*p,T=u*m;e[0]=d*p,e[4]=-d*m,e[8]=h,e[1]=_+b*h,e[5]=x-T*h,e[9]=-u*d,e[2]=T-x*h,e[6]=b+_*h,e[10]=c*d}else if(t.order==="YXZ"){let x=d*p,_=d*m,b=h*p,T=h*m;e[0]=x+T*u,e[4]=b*u-_,e[8]=c*h,e[1]=c*m,e[5]=c*p,e[9]=-u,e[2]=_*u-b,e[6]=T+x*u,e[10]=c*d}else if(t.order==="ZXY"){let x=d*p,_=d*m,b=h*p,T=h*m;e[0]=x-T*u,e[4]=-c*m,e[8]=b+_*u,e[1]=_+b*u,e[5]=c*p,e[9]=T-x*u,e[2]=-c*h,e[6]=u,e[10]=c*d}else if(t.order==="ZYX"){let x=c*p,_=c*m,b=u*p,T=u*m;e[0]=d*p,e[4]=b*h-_,e[8]=x*h+T,e[1]=d*m,e[5]=T*h+x,e[9]=_*h-b,e[2]=-h,e[6]=u*d,e[10]=c*d}else if(t.order==="YZX"){let x=c*d,_=c*h,b=u*d,T=u*h;e[0]=d*p,e[4]=T-x*m,e[8]=b*m+_,e[1]=m,e[5]=c*p,e[9]=-u*p,e[2]=-h*p,e[6]=_*m+b,e[10]=x-T*m}else if(t.order==="XZY"){let x=c*d,_=c*h,b=u*d,T=u*h;e[0]=d*p,e[4]=-m,e[8]=h*p,e[1]=x*m+T,e[5]=c*p,e[9]=_*m-b,e[2]=b*m-_,e[6]=u*p,e[10]=T*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,Ex)}lookAt(t,e,r){let o=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Yn.crossVectors(r,Pi),Yn.lengthSq()===0&&(Math.abs(r.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Yn.crossVectors(r,Pi)),Yn.normalize(),pa.crossVectors(Pi,Yn),o[0]=Yn.x,o[4]=pa.x,o[8]=Pi.x,o[1]=Yn.y,o[5]=pa.y,o[9]=Pi.y,o[2]=Yn.z,o[6]=pa.z,o[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,o=e.elements,a=this.elements,c=r[0],u=r[4],d=r[8],h=r[12],p=r[1],m=r[5],x=r[9],_=r[13],b=r[2],T=r[6],y=r[10],g=r[14],D=r[3],R=r[7],S=r[11],O=r[15],U=o[0],k=o[4],G=o[8],M=o[12],w=o[1],C=o[5],z=o[9],Z=o[13],B=o[2],W=o[6],F=o[10],j=o[14],H=o[3],Q=o[7],mt=o[11],wt=o[15];return a[0]=c*U+u*w+d*B+h*H,a[4]=c*k+u*C+d*W+h*Q,a[8]=c*G+u*z+d*F+h*mt,a[12]=c*M+u*Z+d*j+h*wt,a[1]=p*U+m*w+x*B+_*H,a[5]=p*k+m*C+x*W+_*Q,a[9]=p*G+m*z+x*F+_*mt,a[13]=p*M+m*Z+x*j+_*wt,a[2]=b*U+T*w+y*B+g*H,a[6]=b*k+T*C+y*W+g*Q,a[10]=b*G+T*z+y*F+g*mt,a[14]=b*M+T*Z+y*j+g*wt,a[3]=D*U+R*w+S*B+O*H,a[7]=D*k+R*C+S*W+O*Q,a[11]=D*G+R*z+S*F+O*mt,a[15]=D*M+R*Z+S*j+O*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],o=t[8],a=t[12],c=t[1],u=t[5],d=t[9],h=t[13],p=t[2],m=t[6],x=t[10],_=t[14],b=t[3],T=t[7],y=t[11],g=t[15];return b*(+a*d*m-o*h*m-a*u*x+r*h*x+o*u*_-r*d*_)+T*(+e*d*_-e*h*x+a*c*x-o*c*_+o*h*p-a*d*p)+y*(+e*h*m-e*u*_-a*c*m+r*c*_+a*u*p-r*h*p)+g*(-o*u*p-e*d*m+e*u*x+o*c*m-r*c*x+r*d*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],o=t[2],a=t[3],c=t[4],u=t[5],d=t[6],h=t[7],p=t[8],m=t[9],x=t[10],_=t[11],b=t[12],T=t[13],y=t[14],g=t[15],D=m*y*h-T*x*h+T*d*_-u*y*_-m*d*g+u*x*g,R=b*x*h-p*y*h-b*d*_+c*y*_+p*d*g-c*x*g,S=p*T*h-b*m*h+b*u*_-c*T*_-p*u*g+c*m*g,O=b*m*d-p*T*d-b*u*x+c*T*x+p*u*y-c*m*y,U=e*D+r*R+o*S+a*O;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=D*k,t[1]=(T*x*a-m*y*a-T*o*_+r*y*_+m*o*g-r*x*g)*k,t[2]=(u*y*a-T*d*a+T*o*h-r*y*h-u*o*g+r*d*g)*k,t[3]=(m*d*a-u*x*a-m*o*h+r*x*h+u*o*_-r*d*_)*k,t[4]=R*k,t[5]=(p*y*a-b*x*a+b*o*_-e*y*_-p*o*g+e*x*g)*k,t[6]=(b*d*a-c*y*a-b*o*h+e*y*h+c*o*g-e*d*g)*k,t[7]=(c*x*a-p*d*a+p*o*h-e*x*h-c*o*_+e*d*_)*k,t[8]=S*k,t[9]=(b*m*a-p*T*a-b*r*_+e*T*_+p*r*g-e*m*g)*k,t[10]=(c*T*a-b*u*a+b*r*h-e*T*h-c*r*g+e*u*g)*k,t[11]=(p*u*a-c*m*a-p*r*h+e*m*h+c*r*_-e*u*_)*k,t[12]=O*k,t[13]=(p*T*o-b*m*o+b*r*x-e*T*x-p*r*y+e*m*y)*k,t[14]=(b*u*o-c*T*o-b*r*d+e*T*d+c*r*y-e*u*y)*k,t[15]=(c*m*o-p*u*o+p*r*d-e*m*d-c*r*x+e*u*x)*k,this}scale(t){let e=this.elements,r=t.x,o=t.y,a=t.z;return e[0]*=r,e[4]*=o,e[8]*=a,e[1]*=r,e[5]*=o,e[9]*=a,e[2]*=r,e[6]*=o,e[10]*=a,e[3]*=r,e[7]*=o,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,o))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),o=Math.sin(e),a=1-r,c=t.x,u=t.y,d=t.z,h=a*c,p=a*u;return this.set(h*c+r,h*u-o*d,h*d+o*u,0,h*u+o*d,p*u+r,p*d-o*c,0,h*d-o*u,p*d+o*c,a*d*d+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,o,a,c){return this.set(1,r,a,0,t,1,c,0,e,o,1,0,0,0,0,1),this}compose(t,e,r){let o=this.elements,a=e._x,c=e._y,u=e._z,d=e._w,h=a+a,p=c+c,m=u+u,x=a*h,_=a*p,b=a*m,T=c*p,y=c*m,g=u*m,D=d*h,R=d*p,S=d*m,O=r.x,U=r.y,k=r.z;return o[0]=(1-(T+g))*O,o[1]=(_+S)*O,o[2]=(b-R)*O,o[3]=0,o[4]=(_-S)*U,o[5]=(1-(x+g))*U,o[6]=(y+D)*U,o[7]=0,o[8]=(b+R)*k,o[9]=(y-D)*k,o[10]=(1-(x+T))*k,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,r){let o=this.elements,a=jr.set(o[0],o[1],o[2]).length(),c=jr.set(o[4],o[5],o[6]).length(),u=jr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),t.x=o[12],t.y=o[13],t.z=o[14],Yi.copy(this);let h=1/a,p=1/c,m=1/u;return Yi.elements[0]*=h,Yi.elements[1]*=h,Yi.elements[2]*=h,Yi.elements[4]*=p,Yi.elements[5]*=p,Yi.elements[6]*=p,Yi.elements[8]*=m,Yi.elements[9]*=m,Yi.elements[10]*=m,e.setFromRotationMatrix(Yi),r.x=a,r.y=c,r.z=u,this}makePerspective(t,e,r,o,a,c,u=Ki,d=!1){let h=this.elements,p=2*a/(e-t),m=2*a/(r-o),x=(e+t)/(e-t),_=(r+o)/(r-o),b,T;if(d)b=a/(c-a),T=c*a/(c-a);else if(u===Ki)b=-(c+a)/(c-a),T=-2*c*a/(c-a);else if(u===Qs)b=-c/(c-a),T=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=p,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,r,o,a,c,u=Ki,d=!1){let h=this.elements,p=2/(e-t),m=2/(r-o),x=-(e+t)/(e-t),_=-(r+o)/(r-o),b,T;if(d)b=1/(c-a),T=c/(c-a);else if(u===Ki)b=-2/(c-a),T=-(c+a)/(c-a);else if(u===Qs)b=-1/(c-a),T=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=p,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=m,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=b,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let o=0;o<16;o++)if(e[o]!==r[o])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},jr=new it,Yi=new ze,Ax=new it(0,0,0),Ex=new it(1,1,1),Yn=new it,pa=new it,Pi=new it,kf=new ze,Ff=new zi,Hi=class n{constructor(t=0,e=0,r=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,o=this._order){return this._x=t,this._y=e,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let o=t.elements,a=o[0],c=o[4],u=o[8],d=o[1],h=o[5],p=o[9],m=o[2],x=o[6],_=o[10];switch(e){case"XYZ":this._y=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(_e(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cx=0,Nf=new it,$r=new zi,Pn=new ze,ma=new it,Zs=new it,Px=new it,Rx=new zi,Bf=new it(1,0,0),zf=new it(0,1,0),Hf=new it(0,0,1),Vf={type:"added"},Lx={type:"removed"},Qr={type:"childadded",child:null},Qc={type:"childremoved",child:null},pi=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new it,e=new Hi,r=new zi,o=new it(1,1,1);function a(){r.setFromEuler(e,!1)}function c(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ze},normalMatrix:{value:new he}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?ma.copy(t):ma.set(t,e,r);let o=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Zs,ma,this.up):Pn.lookAt(ma,Zs,this.up),this.quaternion.setFromRotationMatrix(Pn),o&&(Pn.extractRotation(o.matrixWorld),$r.setFromRotationMatrix(Pn),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lx),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,o=this.children.length;r<o;r++){let c=this.children[r].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Px),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,o=e.length;r<o;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(u=>({...u})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let d=u.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){let m=d[h];a(t.shapes,m)}else a(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(a(t.materials,this.material[d]));o.material=u}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){let d=this.animations[u];o.animations.push(a(t.animations,d))}}if(e){let u=c(t.geometries),d=c(t.materials),h=c(t.textures),p=c(t.images),m=c(t.shapes),x=c(t.skeletons),_=c(t.animations),b=c(t.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),_.length>0&&(r.animations=_),b.length>0&&(r.nodes=b)}return r.object=o,r;function c(u){let d=[];for(let h in u){let p=u[h];delete p.metadata,d.push(p)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let o=t.children[r];this.add(o.clone())}return this}};pi.DEFAULT_UP=new it(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ji=new it,Rn=new it,tu=new it,Ln=new it,ts=new it,es=new it,Gf=new it,eu=new it,iu=new it,nu=new it,ru=new Ze,su=new Ze,ou=new Ze,jn=class n{constructor(t=new it,e=new it,r=new it){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,o){o.subVectors(r,e),Ji.subVectors(t,e),o.cross(Ji);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(t,e,r,o,a){Ji.subVectors(o,e),Rn.subVectors(r,e),tu.subVectors(t,e);let c=Ji.dot(Ji),u=Ji.dot(Rn),d=Ji.dot(tu),h=Rn.dot(Rn),p=Rn.dot(tu),m=c*h-u*u;if(m===0)return a.set(0,0,0),null;let x=1/m,_=(h*d-u*p)*x,b=(c*p-u*d)*x;return a.set(1-_-b,b,_)}static containsPoint(t,e,r,o){return this.getBarycoord(t,e,r,o,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,r,o,a,c,u,d){return this.getBarycoord(t,e,r,o,Ln)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Ln.x),d.addScaledVector(c,Ln.y),d.addScaledVector(u,Ln.z),d)}static getInterpolatedAttribute(t,e,r,o,a,c){return ru.setScalar(0),su.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(t,e),su.fromBufferAttribute(t,r),ou.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(ru,a.x),c.addScaledVector(su,a.y),c.addScaledVector(ou,a.z),c}static isFrontFacing(t,e,r,o){return Ji.subVectors(r,e),Rn.subVectors(t,e),Ji.cross(Rn).dot(o)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,o){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,r,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ji.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,o,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,o,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,o=this.b,a=this.c,c,u;ts.subVectors(o,r),es.subVectors(a,r),eu.subVectors(t,r);let d=ts.dot(eu),h=es.dot(eu);if(d<=0&&h<=0)return e.copy(r);iu.subVectors(t,o);let p=ts.dot(iu),m=es.dot(iu);if(p>=0&&m<=p)return e.copy(o);let x=d*m-p*h;if(x<=0&&d>=0&&p<=0)return c=d/(d-p),e.copy(r).addScaledVector(ts,c);nu.subVectors(t,a);let _=ts.dot(nu),b=es.dot(nu);if(b>=0&&_<=b)return e.copy(a);let T=_*h-d*b;if(T<=0&&h>=0&&b<=0)return u=h/(h-b),e.copy(r).addScaledVector(es,u);let y=p*b-_*m;if(y<=0&&m-p>=0&&_-b>=0)return Gf.subVectors(a,o),u=(m-p)/(m-p+(_-b)),e.copy(o).addScaledVector(Gf,u);let g=1/(y+T+x);return c=T*g,u=x*g,e.copy(r).addScaledVector(ts,c).addScaledVector(es,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ga={h:0,s:0,l:0};function au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,r,o=we.workingColorSpace){return this.r=t,this.g=e,this.b=r,we.colorSpaceToWorking(this,o),this}setHSL(t,e,r,o=we.workingColorSpace){if(t=zu(t,1),e=_e(e,0,1),r=_e(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,c=2*r-a;this.r=au(c,a,t+1/3),this.g=au(c,a,t),this.b=au(c,a,t-1/3)}return we.colorSpaceToWorking(this,o),this}setStyle(t,e=vi){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vi){let r=qp[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return we.workingToColorSpace(fi.copy(this),t),Math.round(_e(fi.r*255,0,255))*65536+Math.round(_e(fi.g*255,0,255))*256+Math.round(_e(fi.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(fi.copy(this),e);let r=fi.r,o=fi.g,a=fi.b,c=Math.max(r,o,a),u=Math.min(r,o,a),d,h,p=(u+c)/2;if(u===c)d=0,h=0;else{let m=c-u;switch(h=p<=.5?m/(c+u):m/(2-c-u),c){case r:d=(o-a)/m+(o<a?6:0);break;case o:d=(a-r)/m+2;break;case a:d=(r-o)/m+4;break}d/=6}return t.h=d,t.s=h,t.l=p,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=vi){we.workingToColorSpace(fi.copy(this),t);let e=fi.r,r=fi.g,o=fi.b;return t!==vi?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(t,e,r){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(ga);let r=Ks(Jn.h,ga.h,e),o=Ks(Jn.s,ga.s,e),a=Ks(Jn.l,ga.l,e);return this.setHSL(r,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,o=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*o,this.g=a[1]*e+a[4]*r+a[7]*o,this.b=a[2]*e+a[5]*r+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new ge;ge.NAMES=qp;var Ix=0,Un=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Sr,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=La,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(r.blending=this.blending),this.side!==Dn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ra&&(r.blendSrc=this.blendSrc),this.blendDst!==La&&(r.blendDst=this.blendDst),this.blendEquation!==Qn&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){let c=[];for(let u in a){let d=a[u];delete d.metadata,c.push(d)}return c}if(e){let a=o(t.textures),c=o(t.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let o=e.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},io=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new it,xa=new ae,Dx=0,Li=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=gu,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=e.array[r+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=ss(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=_i(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=_i(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),r=_i(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,o){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),r=_i(r,this.array),o=_i(o,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this}setXYZW(t,e,r,o,a){return t*=this.itemSize,this.normalized&&(e=_i(e,this.array),r=_i(r,this.array),o=_i(o,this.array),a=_i(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gu&&(t.usage=this.usage),t}};var no=class extends Li{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var ro=class extends Li{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var ti=class extends Li{constructor(t,e,r){super(new Float32Array(t),e,r)}},Ux=0,Fi=new ze,lu=new pi,is=new it,Ri=new tr,Xs=new tr,oi=new it,Si=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?ro:no)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new he().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,r){return Fi.makeTranslation(t,e,r),this.applyMatrix4(Fi),this}scale(t,e,r){return Fi.makeScale(t,e,r),this.applyMatrix4(Fi),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let o=0,a=t.length;o<a;o++){let c=t[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ti(r,3))}else{let r=Math.min(t.length,e.count);for(let o=0;o<r;o++){let a=t[o];e.setXYZ(o,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ri.setFromBufferAttribute(a),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let r=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let u=e[a];Xs.setFromBufferAttribute(u),this.morphTargetsRelative?(oi.addVectors(Ri.min,Xs.min),Ri.expandByPoint(oi),oi.addVectors(Ri.max,Xs.max),Ri.expandByPoint(oi)):(Ri.expandByPoint(Xs.min),Ri.expandByPoint(Xs.max))}Ri.getCenter(r);let o=0;for(let a=0,c=t.count;a<c;a++)oi.fromBufferAttribute(t,a),o=Math.max(o,r.distanceToSquared(oi));if(e)for(let a=0,c=e.length;a<c;a++){let u=e[a],d=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)oi.fromBufferAttribute(u,h),d&&(is.fromBufferAttribute(t,h),oi.add(is)),o=Math.max(o,r.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,o=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));let c=this.getAttribute("tangent"),u=[],d=[];for(let G=0;G<r.count;G++)u[G]=new it,d[G]=new it;let h=new it,p=new it,m=new it,x=new ae,_=new ae,b=new ae,T=new it,y=new it;function g(G,M,w){h.fromBufferAttribute(r,G),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),x.fromBufferAttribute(a,G),_.fromBufferAttribute(a,M),b.fromBufferAttribute(a,w),p.sub(h),m.sub(h),_.sub(x),b.sub(x);let C=1/(_.x*b.y-b.x*_.y);isFinite(C)&&(T.copy(p).multiplyScalar(b.y).addScaledVector(m,-_.y).multiplyScalar(C),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(C),u[G].add(T),u[M].add(T),u[w].add(T),d[G].add(y),d[M].add(y),d[w].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let G=0,M=D.length;G<M;++G){let w=D[G],C=w.start,z=w.count;for(let Z=C,B=C+z;Z<B;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let R=new it,S=new it,O=new it,U=new it;function k(G){O.fromBufferAttribute(o,G),U.copy(O);let M=u[G];R.copy(M),R.sub(O.multiplyScalar(O.dot(M))).normalize(),S.crossVectors(U,M);let C=S.dot(d[G])<0?-1:1;c.setXYZW(G,R.x,R.y,R.z,C)}for(let G=0,M=D.length;G<M;++G){let w=D[G],C=w.start,z=w.count;for(let Z=C,B=C+z;Z<B;Z+=3)k(t.getX(Z+0)),k(t.getX(Z+1)),k(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let x=0,_=r.count;x<_;x++)r.setXYZ(x,0,0,0);let o=new it,a=new it,c=new it,u=new it,d=new it,h=new it,p=new it,m=new it;if(t)for(let x=0,_=t.count;x<_;x+=3){let b=t.getX(x+0),T=t.getX(x+1),y=t.getX(x+2);o.fromBufferAttribute(e,b),a.fromBufferAttribute(e,T),c.fromBufferAttribute(e,y),p.subVectors(c,a),m.subVectors(o,a),p.cross(m),u.fromBufferAttribute(r,b),d.fromBufferAttribute(r,T),h.fromBufferAttribute(r,y),u.add(p),d.add(p),h.add(p),r.setXYZ(b,u.x,u.y,u.z),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let x=0,_=e.count;x<_;x+=3)o.fromBufferAttribute(e,x+0),a.fromBufferAttribute(e,x+1),c.fromBufferAttribute(e,x+2),p.subVectors(c,a),m.subVectors(o,a),p.cross(m),r.setXYZ(x+0,p.x,p.y,p.z),r.setXYZ(x+1,p.x,p.y,p.z),r.setXYZ(x+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(u,d){let h=u.array,p=u.itemSize,m=u.normalized,x=new h.constructor(d.length*p),_=0,b=0;for(let T=0,y=d.length;T<y;T++){u.isInterleavedBufferAttribute?_=d[T]*u.data.stride+u.offset:_=d[T]*p;for(let g=0;g<p;g++)x[b++]=h[_++]}return new Li(x,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,o=this.attributes;for(let u in o){let d=o[u],h=t(d,r);e.setAttribute(u,h)}let a=this.morphAttributes;for(let u in a){let d=[],h=a[u];for(let p=0,m=h.length;p<m;p++){let x=h[p],_=t(x,r);d.push(_)}e.morphAttributes[u]=d}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let u=0,d=c.length;u<d;u++){let h=c[u];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(t[h]=d[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let d in r){let h=r[d];t.data.attributes[d]=h.toJSON(t.data)}let o={},a=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],p=[];for(let m=0,x=h.length;m<x;m++){let _=h[m];p.push(_.toJSON(t.data))}p.length>0&&(o[d]=p,a=!0)}a&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let o=t.attributes;for(let h in o){let p=o[h];this.setAttribute(h,p.clone(e))}let a=t.morphAttributes;for(let h in a){let p=[],m=a[h];for(let x=0,_=m.length;x<_;x++)p.push(m[x].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,p=c.length;h<p;h++){let m=c[h];this.addGroup(m.start,m.count,m.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new ze,yr=new Er,_a=new hs,qf=new it,va=new it,ya=new it,ba=new it,cu=new it,wa=new it,Zf=new it,Ma=new it,ei=class extends pi{constructor(t=new Si,e=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let o=e[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){let u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(t,e){let r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;e.fromBufferAttribute(o,t);let u=this.morphTargetInfluences;if(a&&u){wa.set(0,0,0);for(let d=0,h=a.length;d<h;d++){let p=u[d],m=a[d];p!==0&&(cu.fromBufferAttribute(m,t),c?wa.addScaledVector(cu,p):wa.addScaledVector(cu.sub(e),p))}e.add(wa)}return e}raycast(t,e){let r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),_a.copy(r.boundingSphere),_a.applyMatrix4(a),yr.copy(t.ray).recast(t.near),!(_a.containsPoint(yr.origin)===!1&&(yr.intersectSphere(_a,qf)===null||yr.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Wf.copy(a).invert(),yr.copy(t.ray).applyMatrix4(Wf),!(r.boundingBox!==null&&yr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,r){let o,a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,x=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],D=Math.max(y.start,_.start),R=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let S=D,O=R;S<O;S+=3){let U=u.getX(S),k=u.getX(S+1),G=u.getX(S+2);o=Sa(this,g,t,r,h,p,m,U,k,G),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,_.start),T=Math.min(u.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let D=u.getX(y),R=u.getX(y+1),S=u.getX(y+2);o=Sa(this,c,t,r,h,p,m,D,R,S),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],D=Math.max(y.start,_.start),R=Math.min(d.count,Math.min(y.start+y.count,_.start+_.count));for(let S=D,O=R;S<O;S+=3){let U=S,k=S+1,G=S+2;o=Sa(this,g,t,r,h,p,m,U,k,G),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=y.materialIndex,e.push(o))}}else{let b=Math.max(0,_.start),T=Math.min(d.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let D=y,R=y+1,S=y+2;o=Sa(this,c,t,r,h,p,m,D,R,S),o&&(o.faceIndex=Math.floor(y/3),e.push(o))}}}};function Ox(n,t,e,r,o,a,c,u){let d;if(t.side===yi?d=r.intersectTriangle(c,a,o,!0,u):d=r.intersectTriangle(o,a,c,t.side===Dn,u),d===null)return null;Ma.copy(u),Ma.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ma);return h<e.near||h>e.far?null:{distance:h,point:Ma.clone(),object:n}}function Sa(n,t,e,r,o,a,c,u,d,h){n.getVertexPosition(u,va),n.getVertexPosition(d,ya),n.getVertexPosition(h,ba);let p=Ox(n,t,e,r,va,ya,ba,Zf);if(p){let m=new it;jn.getBarycoord(Zf,va,ya,ba,m),o&&(p.uv=jn.getInterpolatedAttribute(o,u,d,h,m,new ae)),a&&(p.uv1=jn.getInterpolatedAttribute(a,u,d,h,m,new ae)),c&&(p.normal=jn.getInterpolatedAttribute(c,u,d,h,m,new it),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let x={a:u,b:d,c:h,normal:new it,materialIndex:0};jn.getNormal(va,ya,ba,x.normal),p.face=x,p.barycoord=m}return p}var fs=class n extends Si{constructor(t=1,e=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};let u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);let d=[],h=[],p=[],m=[],x=0,_=0;b("z","y","x",-1,-1,r,e,t,c,a,0),b("z","y","x",1,-1,r,e,-t,c,a,1),b("x","z","y",1,1,t,r,e,o,c,2),b("x","z","y",1,-1,t,r,-e,o,c,3),b("x","y","z",1,-1,t,e,r,o,a,4),b("x","y","z",-1,-1,t,e,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new ti(h,3)),this.setAttribute("normal",new ti(p,3)),this.setAttribute("uv",new ti(m,2));function b(T,y,g,D,R,S,O,U,k,G,M){let w=S/k,C=O/G,z=S/2,Z=O/2,B=U/2,W=k+1,F=G+1,j=0,H=0,Q=new it;for(let mt=0;mt<F;mt++){let wt=mt*C-Z;for(let Pt=0;Pt<W;Pt++){let Dt=Pt*w-z;Q[T]=Dt*D,Q[y]=wt*R,Q[g]=B,h.push(Q.x,Q.y,Q.z),Q[T]=0,Q[y]=0,Q[g]=U>0?1:-1,p.push(Q.x,Q.y,Q.z),m.push(Pt/k),m.push(1-mt/G),j+=1}}for(let mt=0;mt<G;mt++)for(let wt=0;wt<k;wt++){let Pt=x+wt+W*mt,Dt=x+wt+W*(mt+1),St=x+(wt+1)+W*(mt+1),ct=x+(wt+1)+W*mt;d.push(Pt,Dt,ct),d.push(Dt,St,ct),H+=6}u.addGroup(_,H,M),_+=H,x+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let o=n[e][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=o.clone():Array.isArray(o)?t[e][r]=o.slice():t[e][r]=o}}return t}function mi(n){let t={};for(let e=0;e<n.length;e++){let r=Ur(n[e]);for(let o in r)t[o]=r[o]}return t}function kx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Zp={clone:Ur,merge:mi},Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?e.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[o]={type:"m4",value:c.toArray()}:e.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},so=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new it,Xf=new ae,Yf=new ae,wi=class extends so{constructor(t=50,e=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,Yf),e.subVectors(Yf,Xf)}setViewOffset(t,e,r,o,a,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,r=2*e,o=this.aspect*r,a=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let d=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/d,e-=c.offsetY*r/h,o*=c.width/d,r*=c.height/h}let u=this.filmOffset;u!==0&&(a+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,rs=1,Na=class extends pi{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new wi(ns,rs,t,e);o.layers=this.layers,this.add(o);let a=new wi(ns,rs,t,e);a.layers=this.layers,this.add(a);let c=new wi(ns,rs,t,e);c.layers=this.layers,this.add(c);let u=new wi(ns,rs,t,e);u.layers=this.layers,this.add(u);let d=new wi(ns,rs,t,e);d.layers=this.layers,this.add(d);let h=new wi(ns,rs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,o,a,c,u,d]=e;for(let h of e)this.remove(h);if(t===Ki)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Qs)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,c,u,d,h,p]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,o),t.render(e,a),t.setRenderTarget(r,1,o),t.render(e,c),t.setRenderTarget(r,2,o),t.render(e,u),t.setRenderTarget(r,3,o),t.render(e,d),t.setRenderTarget(r,4,o),t.render(e,h),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,o),t.render(e,p),t.setRenderTarget(m,x,_),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}},oo=class extends Mi{constructor(t=[],e=Ir,r,o,a,c,u,d,h,p){super(t,e,r,o,a,c,u,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ba=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},o=[r,r,r,r,r,r];this.texture=new oo(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new fs(5,5,5),a=new $i({name:"CubemapFromEquirect",uniforms:Ur(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:yi,blending:kn});a.uniforms.tEquirect.value=e;let c=new ei(o,a),u=e.minFilter;return e.minFilter===or&&(e.minFilter=ji),new Na(1,10,this).update(t,c),e.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,r=!0,o=!0){let a=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,r,o);t.setRenderTarget(a)}},Mr=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let o=null,a=null,c=null,u=this._targetRay,d=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,r),g=this._getHandJoint(h,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],x=p.position.distanceTo(m.position),_=.02,b=.005;h.inputState.pinching&&x>_+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=_-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(o=e.getPose(t.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new Mr;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}};var ao=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var uu=new it,zx=new it,Hx=new he,Ni=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,o){return this.normal.set(t,e,r),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let o=uu.subVectors(r,e).cross(zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(uu),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||Hx.getNormalMatrix(t),o=this.coplanarPoint(uu).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new hs,Vx=new ae(.5,.5),Ta=new it,ms=class{constructor(t=new Ni,e=new Ni,r=new Ni,o=new Ni,a=new Ni,c=new Ni){this.planes=[t,e,r,o,a,c]}set(t,e,r,o,a,c){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(r),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Ki,r=!1){let o=this.planes,a=t.elements,c=a[0],u=a[1],d=a[2],h=a[3],p=a[4],m=a[5],x=a[6],_=a[7],b=a[8],T=a[9],y=a[10],g=a[11],D=a[12],R=a[13],S=a[14],O=a[15];if(o[0].setComponents(h-c,_-p,g-b,O-D).normalize(),o[1].setComponents(h+c,_+p,g+b,O+D).normalize(),o[2].setComponents(h+u,_+m,g+T,O+R).normalize(),o[3].setComponents(h-u,_-m,g-T,O-R).normalize(),r)o[4].setComponents(d,x,y,S).normalize(),o[5].setComponents(h-d,_-x,g-y,O-S).normalize();else if(o[4].setComponents(h-d,_-x,g-y,O-S).normalize(),e===Ki)o[5].setComponents(h+d,_+x,g+y,O+S).normalize();else if(e===Qs)o[5].setComponents(d,x,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=Vx.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,r=t.center,o=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let o=e[r];if(Ta.x=o.normal.x>0?t.max.x:t.min.x,Ta.y=o.normal.y>0?t.max.y:t.min.y,Ta.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lo=class extends Mi{constructor(t,e,r,o,a,c,u,d,h){super(t,e,r,o,a,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},co=class extends Mi{constructor(t,e,r=ar,o,a,c,u=Bi,d=Bi,h,p=as,m=1){if(p!==as&&p!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,o,a,c,u,d,p,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},uo=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function Gx(n,t,e=2){let r=t&&t.length,o=r?t[0]*e:n.length,a=Xp(n,0,o,e,!0),c=[];if(!a||a.next===a.prev)return c;let u,d,h;if(r&&(a=Yx(n,t,a,e)),n.length>80*e){u=1/0,d=1/0;let p=-1/0,m=-1/0;for(let x=e;x<o;x+=e){let _=n[x],b=n[x+1];_<u&&(u=_),b<d&&(d=b),_>p&&(p=_),b>m&&(m=b)}h=Math.max(p-u,m-d),h=h!==0?32767/h:0}return ho(a,c,e,u,d,h,0),c}function Xp(n,t,e,r,o){let a;if(o===s_(n,t,e,r)>0)for(let c=t;c<e;c+=r)a=Jf(c/r|0,n[c],n[c+1],a);else for(let c=e-r;c>=t;c-=r)a=Jf(c/r|0,n[c],n[c+1],a);return a&&gs(a,a.next)&&(po(a),a=a.next),a}function Cr(n,t){if(!n)return n;t||(t=n);let e=n,r;do if(r=!1,!e.steiner&&(gs(e,e.next)||qe(e.prev,e,e.next)===0)){if(po(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function ho(n,t,e,r,o,a,c){if(!n)return;!c&&a&&Qx(n,r,o,a);let u=n;for(;n.prev!==n.next;){let d=n.prev,h=n.next;if(a?qx(n,r,o,a):Wx(n)){t.push(d.i,n.i,h.i),po(n),n=h.next,u=h.next;continue}if(n=h,n===u){c?c===1?(n=Zx(Cr(n),t),ho(n,t,e,r,o,a,2)):c===2&&Xx(n,t,e,r,o,a):ho(Cr(n),t,e,r,o,a,1);break}}}function Wx(n){let t=n.prev,e=n,r=n.next;if(qe(t,e,r)>=0)return!1;let o=t.x,a=e.x,c=r.x,u=t.y,d=e.y,h=r.y,p=Math.min(o,a,c),m=Math.min(u,d,h),x=Math.max(o,a,c),_=Math.max(u,d,h),b=r.next;for(;b!==t;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=_&&Ys(o,u,a,d,c,h,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function qx(n,t,e,r){let o=n.prev,a=n,c=n.next;if(qe(o,a,c)>=0)return!1;let u=o.x,d=a.x,h=c.x,p=o.y,m=a.y,x=c.y,_=Math.min(u,d,h),b=Math.min(p,m,x),T=Math.max(u,d,h),y=Math.max(p,m,x),g=xu(_,b,t,e,r),D=xu(T,y,t,e,r),R=n.prevZ,S=n.nextZ;for(;R&&R.z>=g&&S&&S.z<=D;){if(R.x>=_&&R.x<=T&&R.y>=b&&R.y<=y&&R!==o&&R!==c&&Ys(u,p,d,m,h,x,R.x,R.y)&&qe(R.prev,R,R.next)>=0||(R=R.prevZ,S.x>=_&&S.x<=T&&S.y>=b&&S.y<=y&&S!==o&&S!==c&&Ys(u,p,d,m,h,x,S.x,S.y)&&qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;R&&R.z>=g;){if(R.x>=_&&R.x<=T&&R.y>=b&&R.y<=y&&R!==o&&R!==c&&Ys(u,p,d,m,h,x,R.x,R.y)&&qe(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;S&&S.z<=D;){if(S.x>=_&&S.x<=T&&S.y>=b&&S.y<=y&&S!==o&&S!==c&&Ys(u,p,d,m,h,x,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zx(n,t){let e=n;do{let r=e.prev,o=e.next.next;!gs(r,o)&&Jp(r,e,e.next,o)&&fo(r,o)&&fo(o,r)&&(t.push(r.i,e.i,o.i),po(e),po(e.next),e=n=o),e=e.next}while(e!==n);return Cr(e)}function Xx(n,t,e,r,o,a){let c=n;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&i_(c,u)){let d=Kp(c,u);c=Cr(c,c.next),d=Cr(d,d.next),ho(c,t,e,r,o,a,0),ho(d,t,e,r,o,a,0);return}u=u.next}c=c.next}while(c!==n)}function Yx(n,t,e,r){let o=[];for(let a=0,c=t.length;a<c;a++){let u=t[a]*r,d=a<c-1?t[a+1]*r:n.length,h=Xp(n,u,d,r,!1);h===h.next&&(h.steiner=!0),o.push(e_(h))}o.sort(Jx);for(let a=0;a<o.length;a++)e=Kx(o[a],e);return e}function Jx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=r-o}return e}function Kx(n,t){let e=jx(n,t);if(!e)return t;let r=Kp(e,n);return Cr(r,r.next),Cr(e,e.next)}function jx(n,t){let e=t,r=n.x,o=n.y,a=-1/0,c;if(gs(n,e))return e;do{if(gs(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let m=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>a&&(a=m,c=e.x<e.next.x?e:e.next,m===r))return c}e=e.next}while(e!==t);if(!c)return null;let u=c,d=c.x,h=c.y,p=1/0;e=c;do{if(r>=e.x&&e.x>=d&&r!==e.x&&Yp(o<h?r:a,o,d,h,o<h?a:r,o,e.x,e.y)){let m=Math.abs(o-e.y)/(r-e.x);fo(e,n)&&(m<p||m===p&&(e.x>c.x||e.x===c.x&&$x(c,e)))&&(c=e,p=m)}e=e.next}while(e!==u);return c}function $x(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function Qx(n,t,e,r){let o=n;do o.z===0&&(o.z=xu(o.x,o.y,t,e,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,t_(o)}function t_(n){let t,e=1;do{let r=n,o;n=null;let a=null;for(t=0;r;){t++;let c=r,u=0;for(let h=0;h<e&&(u++,c=c.nextZ,!!c);h++);let d=e;for(;u>0||d>0&&c;)u!==0&&(d===0||!c||r.z<=c.z)?(o=r,r=r.nextZ,u--):(o=c,c=c.nextZ,d--),a?a.nextZ=o:n=o,o.prevZ=a,a=o;r=c}a.nextZ=null,e*=2}while(t>1);return n}function xu(n,t,e,r,o){return n=(n-e)*o|0,t=(t-r)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function e_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Yp(n,t,e,r,o,a,c,u){return(o-c)*(t-u)>=(n-c)*(a-u)&&(n-c)*(r-u)>=(e-c)*(t-u)&&(e-c)*(a-u)>=(o-c)*(r-u)}function Ys(n,t,e,r,o,a,c,u){return!(n===c&&t===u)&&Yp(n,t,e,r,o,a,c,u)}function i_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!n_(n,t)&&(fo(n,t)&&fo(t,n)&&r_(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||gs(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gs(n,t){return n.x===t.x&&n.y===t.y}function Jp(n,t,e,r){let o=Ea(qe(n,t,e)),a=Ea(qe(n,t,r)),c=Ea(qe(e,r,n)),u=Ea(qe(e,r,t));return!!(o!==a&&c!==u||o===0&&Aa(n,e,t)||a===0&&Aa(n,r,t)||c===0&&Aa(e,n,r)||u===0&&Aa(e,t,r))}function Aa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ea(n){return n>0?1:n<0?-1:0}function n_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fo(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function r_(n,t){let e=n,r=!1,o=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&o<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==n);return r}function Kp(n,t){let e=_u(n.i,n.x,n.y),r=_u(t.i,t.x,t.y),o=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,r.next=e,e.prev=r,a.next=r,r.prev=a,r}function Jf(n,t,e,r){let o=_u(n,t,e);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s_(n,t,e,r){let o=0;for(let a=t,c=e-r;a<e;a+=r)o+=(n[c]-n[a])*(n[a+1]+n[c+1]),c=a;return o}var vu=class{static triangulate(t,e,r=2){return Gx(t,e,r)}},xs=class n{static area(t){let e=t.length,r=0;for(let o=e-1,a=0;a<e;o=a++)r+=t[o].x*t[a].y-t[a].x*t[o].y;return r*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let r=[],o=[],a=[];Kf(t),jf(r,t);let c=t.length;e.forEach(Kf);for(let d=0;d<e.length;d++)o.push(c),c+=e[d].length,jf(r,e[d]);let u=vu.triangulate(r,o);for(let d=0;d<u.length;d+=3)a.push(u.slice(d,d+3));return a}};function Kf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pr=class n extends Si{constructor(t=1,e=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:o};let a=t/2,c=e/2,u=Math.floor(r),d=Math.floor(o),h=u+1,p=d+1,m=t/u,x=e/d,_=[],b=[],T=[],y=[];for(let g=0;g<p;g++){let D=g*x-c;for(let R=0;R<h;R++){let S=R*m-a;b.push(S,-D,0),T.push(0,0,1),y.push(R/u),y.push(1-g/d)}}for(let g=0;g<d;g++)for(let D=0;D<u;D++){let R=D+h*g,S=D+h*(g+1),O=D+1+h*(g+1),U=D+1+h*g;_.push(R,S,U),_.push(S,O,U)}this.setIndex(_),this.setAttribute("position",new ti(b,3)),this.setAttribute("normal",new ti(T,3)),this.setAttribute("uv",new ti(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var mo=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var On=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},za=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function o_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rr=class{constructor(t,e,r,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,o=e[r],a=e[r-1];i:{t:{let c;e:{n:if(!(t<o)){for(let u=r+2;;){if(o===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===u)break;if(a=o,o=e[++r],t<o)break t}c=e.length;break e}if(!(t>=a)){let u=e[1];t<u&&(r=2,a=u);for(let d=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(o=a,a=e[--r-1],t>=a)break t}c=r,r=0;break e}break i}for(;r<c;){let u=r+c>>>1;t<e[u]?c=u:r=u+1}if(o=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,o)}return this.interpolate_(r,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o;for(let c=0;c!==o;++c)e[c]=r[a+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends Rr{constructor(t,e,r,o){super(t,e,r,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,r){let o=this.parameterPositions,a=t-2,c=t+1,u=o[a],d=o[c];if(u===void 0)switch(this.getSettings_().endingStart){case fu:a=t,u=2*e-r;break;case pu:a=o.length-2,u=e+o[a]-o[a+1];break;default:a=t,u=r}if(d===void 0)switch(this.getSettings_().endingEnd){case fu:c=t,d=2*r-e;break;case pu:c=1,d=r+o[1]-o[0];break;default:c=t-1,d=e}let h=(r-e)*.5,p=this.valueSize;this._weightPrev=h/(e-u),this._weightNext=h/(d-r),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=t*u,h=d-u,p=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,_=this._weightNext,b=(r-e)/(o-e),T=b*b,y=T*b,g=-x*y+2*x*T-x*b,D=(1+x)*y+(-1.5-2*x)*T+(-.5+x)*b+1,R=(-1-_)*y+(1.5+_)*T+.5*b,S=_*y-_*T;for(let O=0;O!==u;++O)a[O]=g*c[p+O]+D*c[h+O]+R*c[d+O]+S*c[m+O];return a}},Ga=class extends Rr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=t*u,h=d-u,p=(r-e)/(o-e),m=1-p;for(let x=0;x!==u;++x)a[x]=c[h+x]*m+c[d+x]*p;return a}},Wa=class extends Rr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,r,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(r.interpolation=o)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,o=e.length;r!==o;++r)e[r]*=t}return this}trim(t,e){let r=this.times,o=r.length,a=0,c=o-1;for(;a!==o&&r[a]<t;)++a;for(;c!==-1&&r[c]>e;)--c;if(++c,a!==0||c!==o){a>=c&&(c=Math.max(c,1),a=c-1);let u=this.getValueSize();this.times=r.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,o=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let u=0;u!==a;u++){let d=r[u];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,d),t=!1;break}if(c!==null&&c>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,d,c),t=!1;break}c=d}if(o!==void 0&&o_(o))for(let u=0,d=o.length;u!==d;++u){let h=o[u];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===Pa,a=t.length-1,c=1;for(let u=1;u<a;++u){let d=!1,h=t[u],p=t[u+1];if(h!==p&&(u!==1||h!==t[0]))if(o)d=!0;else{let m=u*r,x=m-r,_=m+r;for(let b=0;b!==r;++b){let T=e[m+b];if(T!==e[x+b]||T!==e[_+b]){d=!0;break}}}if(d){if(u!==c){t[c]=t[u];let m=u*r,x=c*r;for(let _=0;_!==r;++_)e[x+_]=e[m+_]}++c}}if(a>0){t[c]=t[a];for(let u=a*r,d=c*r,h=0;h!==r;++h)e[d+h]=e[u+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,o=new r(this.name,t,e);return o.createInterpolant=this.createInterpolant,o}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Ua;var er=class extends Ii{constructor(t,e,r){super(t,e,r)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=js;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};qa.prototype.ValueTypeName="color";var Za=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};Za.prototype.ValueTypeName="number";var Xa=class extends Rr{constructor(t,e,r,o){super(t,e,r,o)}interpolate_(t,e,r,o){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(r-e)/(o-e),h=t*u;for(let p=h+u;h!==p;h+=4)zi.slerpFlat(a,0,c,h-u,c,h,d);return a}},go=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Ii{constructor(t,e,r){super(t,e,r)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=js;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Ii{constructor(t,e,r,o){super(t,e,r,o)}};Ya.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,r){let o=this,a=!1,c=0,u=0,d,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){u++,a===!1&&o.onStart!==void 0&&o.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,o.onProgress!==void 0&&o.onProgress(p,c,u),c===u&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(p){o.onError!==void 0&&o.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,m){return h.push(p,m),this},this.removeHandler=function(p){let m=h.indexOf(p);return m!==-1&&h.splice(m,2),this},this.getHandler=function(p){for(let m=0,x=h.length;m<x;m+=2){let _=h[m],b=h[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jp=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(o,a){r.load(t,o,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends pi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_o=class extends xo{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hu=new ze,$f=new it,Qf=new it,yu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lr=class extends so{constructor(t=-1,e=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=r-t,c=r+t,u=o+e,d=o-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bu=class extends yu{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ja=class extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wu="\\[\\]\\.:\\/",a_=new RegExp("["+Wu+"]","g"),qu="[^"+Wu+"]",l_="[^"+Wu.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",qu),u_=/(WCOD+)?/.source.replace("WCOD",l_),h_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),f_=new RegExp("^"+c_+u_+h_+d_+"$"),p_=["material","materials","bones","map"],wu=class{constructor(t,e,r){let o=r||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=r.length;o!==a;++o)r[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Fe=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(t){let e=f_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=r.nodeName.substring(o+1);p_.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let c=0;c<a.length;c++){let u=a[c];if(u.name===e||u.uuid===e)return u;let d=r(u.children);if(d)return d}return null},o=r(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)t[e++]=r[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let o=0,a=r.length;o!==a;++o)r[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,o=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[o];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+o+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=wu;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var tp=new ze,yo=class{constructor(t,e,r=0,o=1/0){this.ray=new Er(t,e),this.near=r,this.far=o,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(t,e=!0,r=[]){return Mu(t,this,r,e),r.sort(ep),r}intersectObjects(t,e=!0,r=[]){for(let o=0,a=t.length;o<a;o++)Mu(t[o],this,r,e);return r.sort(ep),r}};function ep(n,t){return n.distance-t.distance}function Mu(n,t,e,r){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&r===!0){let a=n.children;for(let c=0,u=a.length;c<u;c++)Mu(a[c],t,e,!0)}}var nr=class{constructor(t=1,e=0,r=0){this.radius=t,this.phi=e,this.theta=r}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bo=class extends un{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Zu(n,t,e,r){let o=m_(r);switch(e){case Uu:return n*t;case ku:return n*t/o.components*o.byteLength;case dl:return n*t/o.components*o.byteLength;case Fu:return n*t*2/o.components*o.byteLength;case fl:return n*t*2/o.components*o.byteLength;case Ou:return n*t*3/o.components*o.byteLength;case Vi:return n*t*4/o.components*o.byteLength;case pl:return n*t*4/o.components*o.byteLength;case So:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:case _l:return Math.max(n,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(t,8)/2;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kl:case Fl:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bl:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m_(n){switch(n){case Qi:case Ru:return{byteLength:1,components:1};case _s:case Lu:case vs:return{byteLength:2,components:1};case ul:case hl:return{byteLength:2,components:4};case ar:case cl:case fn:return{byteLength:4,components:1};case Iu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bm(){let n=null,t=!1,e=null,r=null;function o(a,c){e(a,c),r=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function x_(n){let t=new WeakMap;function e(u,d){let h=u.array,p=u.usage,m=h.byteLength,x=n.createBuffer();n.bindBuffer(d,x),n.bufferData(d,h,p),u.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,d,h){let p=d.array,m=d.updateRanges;if(n.bindBuffer(h,u),m.length===0)n.bufferSubData(h,0,p);else{m.sort((_,b)=>_.start-b.start);let x=0;for(let _=1;_<m.length;_++){let b=m[x],T=m[_];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,m[x]=T)}m.length=x+1;for(let _=0,b=m.length;_<b;_++){let T=m[_];n.bufferSubData(h,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(n.deleteBuffer(d.buffer),t.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let p=t.get(u);(!p||p.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let h=t.get(u);if(h===void 0)t.set(u,e(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,u,d),h.version=u.version}}return{get:o,remove:a,update:c}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H_=`#define PI 3.141592653589793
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
} // validated`,V_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",J_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Nv=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:y_,alphamap_pars_fragment:b_,alphatest_fragment:w_,alphatest_pars_fragment:M_,aomap_fragment:S_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:E_,begin_vertex:C_,beginnormal_vertex:P_,bsdfs:R_,iridescence_fragment:L_,bumpmap_pars_fragment:I_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:O_,clipping_planes_vertex:k_,color_fragment:F_,color_pars_fragment:N_,color_pars_vertex:B_,color_vertex:z_,common:H_,cube_uv_reflection_fragment:V_,defaultnormal_vertex:G_,displacementmap_pars_vertex:W_,displacementmap_vertex:q_,emissivemap_fragment:Z_,emissivemap_pars_fragment:X_,colorspace_fragment:Y_,colorspace_pars_fragment:J_,envmap_fragment:K_,envmap_common_pars_fragment:j_,envmap_pars_fragment:$_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:i0,fog_fragment:n0,fog_pars_fragment:r0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:v0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:E0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:R0,morphcolor_vertex:L0,morphnormal_vertex:I0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:O0,normal_fragment_maps:k0,normal_pars_fragment:F0,normal_pars_vertex:N0,normal_vertex:B0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:q0,packing:Z0,premultiplied_alpha_fragment:X0,project_vertex:Y0,dithering_fragment:J0,dithering_pars_fragment:K0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:iv,skinbase_vertex:nv,skinning_pars_vertex:rv,skinning_vertex:sv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:uv,transmission_fragment:hv,transmission_pars_fragment:dv,uv_pars_fragment:fv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:_v,backgroundCube_vert:vv,backgroundCube_frag:yv,cube_vert:bv,cube_frag:wv,depth_vert:Mv,depth_frag:Sv,distanceRGBA_vert:Tv,distanceRGBA_frag:Av,equirect_vert:Ev,equirect_frag:Cv,linedashed_vert:Pv,linedashed_frag:Rv,meshbasic_vert:Lv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Uv,meshmatcap_vert:Ov,meshmatcap_frag:kv,meshnormal_vert:Fv,meshnormal_frag:Nv,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:Hv,meshphysical_frag:Vv,meshtoon_vert:Gv,meshtoon_frag:Wv,points_vert:qv,points_frag:Zv,shadow_vert:Xv,shadow_frag:Yv,sprite_vert:Jv,sprite_frag:Kv},Lt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},pn={basic:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:mi([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:mi([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:mi([Lt.points,Lt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:mi([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:mi([Lt.common,Lt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:mi([Lt.sprite,Lt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:mi([Lt.common,Lt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:mi([Lt.lights,Lt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};pn.physical={uniforms:mi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Wl={r:0,b:0,g:0},Or=new Hi,jv=new ze;function $v(n,t,e,r,o,a,c){let u=new ge(0),d=a===!0?0:1,h,p,m=null,x=0,_=null;function b(R){let S=R.isScene===!0?R.background:null;return S&&S.isTexture&&(S=(R.backgroundBlurriness>0?e:t).get(S)),S}function T(R){let S=!1,O=b(R);O===null?g(u,d):O&&O.isColor&&(g(O,1),S=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?r.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(n.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,S){let O=b(S);O&&(O.isCubeTexture||O.mapping===wo)?(p===void 0&&(p=new ei(new fs(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Ur(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,k,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),Or.copy(S.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),p.material.uniforms.envMap.value=O,p.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(Or)),p.material.toneMapped=we.getTransfer(O.colorSpace)!==Ee,(m!==O||x!==O.version||_!==n.toneMapping)&&(p.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new ei(new Pr(2,2),new $i({name:"BackgroundMaterial",uniforms:Ur(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=we.getTransfer(O.colorSpace)!==Ee,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function g(R,S){R.getRGB(Wl,Gu(n)),r.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,c)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(R,S=1){u.set(R),d=S,g(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,g(u,d)},render:T,addToRenderList:y,dispose:D}}function Qv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=x(null),a=o,c=!1;function u(w,C,z,Z,B){let W=!1,F=m(Z,z,C);a!==F&&(a=F,h(a.object)),W=_(w,Z,z,B),W&&b(w,Z,z,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,S(w,C,z,Z),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function d(){return n.createVertexArray()}function h(w){return n.bindVertexArray(w)}function p(w){return n.deleteVertexArray(w)}function m(w,C,z){let Z=z.wireframe===!0,B=r[w.id];B===void 0&&(B={},r[w.id]=B);let W=B[C.id];W===void 0&&(W={},B[C.id]=W);let F=W[Z];return F===void 0&&(F=x(d()),W[Z]=F),F}function x(w){let C=[],z=[],Z=[];for(let B=0;B<e;B++)C[B]=0,z[B]=0,Z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:Z,object:w,attributes:{},index:null}}function _(w,C,z,Z){let B=a.attributes,W=C.attributes,F=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let mt=B[H],wt=W[H];if(wt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;F++}return a.attributesNum!==F||a.index!==Z}function b(w,C,z,Z){let B={},W=C.attributes,F=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let mt=W[H];mt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor));let wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),B[H]=wt,F++}a.attributes=B,a.attributesNum=F,a.index=Z}function T(){let w=a.newAttributes;for(let C=0,z=w.length;C<z;C++)w[C]=0}function y(w){g(w,0)}function g(w,C){let z=a.newAttributes,Z=a.enabledAttributes,B=a.attributeDivisors;z[w]=1,Z[w]===0&&(n.enableVertexAttribArray(w),Z[w]=1),B[w]!==C&&(n.vertexAttribDivisor(w,C),B[w]=C)}function D(){let w=a.newAttributes,C=a.enabledAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]!==w[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function R(w,C,z,Z,B,W,F){F===!0?n.vertexAttribIPointer(w,C,z,B,W):n.vertexAttribPointer(w,C,z,Z,B,W)}function S(w,C,z,Z){T();let B=Z.attributes,W=z.getAttributes(),F=C.defaultAttributeValues;for(let j in W){let H=W[j];if(H.location>=0){let Q=B[j];if(Q===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){let mt=Q.normalized,wt=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let Dt=Pt.buffer,St=Pt.type,ct=Pt.bytesPerElement,X=St===n.INT||St===n.UNSIGNED_INT||Q.gpuType===cl;if(Q.isInterleavedBufferAttribute){let nt=Q.data,_t=nt.stride,At=Q.offset;if(nt.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)g(H.location+Et,nt.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Et=0;Et<H.locationSize;Et++)y(H.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Et=0;Et<H.locationSize;Et++)R(H.location+Et,wt/H.locationSize,St,mt,_t*ct,(At+wt/H.locationSize*Et)*ct,X)}else{if(Q.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)g(H.location+nt,Q.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let nt=0;nt<H.locationSize;nt++)y(H.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let nt=0;nt<H.locationSize;nt++)R(H.location+nt,wt/H.locationSize,St,mt,wt*ct,wt/H.locationSize*nt*ct,X)}}else if(F!==void 0){let mt=F[j];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(H.location,mt);break;case 3:n.vertexAttrib3fv(H.location,mt);break;case 4:n.vertexAttrib4fv(H.location,mt);break;default:n.vertexAttrib1fv(H.location,mt)}}}}D()}function O(){G();for(let w in r){let C=r[w];for(let z in C){let Z=C[z];for(let B in Z)p(Z[B].object),delete Z[B];delete C[z]}delete r[w]}}function U(w){if(r[w.id]===void 0)return;let C=r[w.id];for(let z in C){let Z=C[z];for(let B in Z)p(Z[B].object),delete Z[B];delete C[z]}delete r[w.id]}function k(w){for(let C in r){let z=r[C];if(z[w.id]===void 0)continue;let Z=z[w.id];for(let B in Z)p(Z[B].object),delete Z[B];delete z[w.id]}}function G(){M(),c=!0,a!==o&&(a=o,h(a.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:G,resetDefaultState:M,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfProgram:k,initAttributes:T,enableAttribute:y,disableUnusedAttributes:D}}function ty(n,t,e){let r;function o(h){r=h}function a(h,p){n.drawArrays(r,h,p),e.update(p,r,1)}function c(h,p,m){m!==0&&(n.drawArraysInstanced(r,h,p,m),e.update(p,r,m))}function u(h,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,m);let _=0;for(let b=0;b<m;b++)_+=p[b];e.update(_,r,1)}function d(h,p,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<h.length;b++)c(h[b],p[b],x[b]);else{_.multiDrawArraysInstancedWEBGL(r,h,0,p,0,x,0,m);let b=0;for(let T=0;T<m;T++)b+=p[T]*x[T];e.update(b,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ey(n,t,e,r){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(k){return!(k!==Vi&&r.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(k){let G=k===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Qi&&r.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==fn&&!G)}function d(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=d(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let m=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),D=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=b>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:D,maxVaryings:R,maxFragmentUniforms:S,vertexTextures:O,maxSamples:U}}function iy(n){let t=this,e=null,r=0,o=!1,a=!1,c=new Ni,u=new he,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let _=m.length!==0||x||r!==0||o;return o=x,r=m.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,x){e=p(m,x,0)},this.setState=function(m,x,_){let b=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,g=n.get(m);if(!o||b===null||b.length===0||a&&!y)a?p(null):h();else{let D=a?0:r,R=D*4,S=g.clippingState||null;d.value=S,S=p(b,x,R,_);for(let O=0;O!==R;++O)S[O]=e[O];g.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=D}};function h(){d.value!==e&&(d.value=e,d.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,x,_,b){let T=m!==null?m.length:0,y=null;if(T!==0){if(y=d.value,b!==!0||y===null){let g=_+T*4,D=x.matrixWorldInverse;u.getNormalMatrix(D),(y===null||y.length<g)&&(y=new Float32Array(g));for(let R=0,S=_;R!==T;++R,S+=4)c.copy(m[R]).applyMatrix4(D,u),c.normal.toArray(y,S),y[S+3]=c.constant}d.value=y,d.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function ny(n){let t=new WeakMap;function e(c,u){return u===ol?c.mapping=Ir:u===al&&(c.mapping=Dr),c}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===ol||u===al)if(t.has(c)){let d=t.get(c).texture;return e(d,c.mapping)}else{let d=c.image;if(d&&d.height>0){let h=new Ba(d.height);return h.fromEquirectangularTexture(n,c),t.set(c,h),c.addEventListener("dispose",o),e(h.texture,c.mapping)}else return null}}return c}function o(c){let u=c.target;u.removeEventListener("dispose",o);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ss=4,$p=[.125,.215,.35,.446,.526,.582],Nr=20,Xu=new Lr,Qp=new ge,Yu=null,Ju=0,Ku=0,ju=!1,Fr=(1+Math.sqrt(5))/2,Ms=1/Fr,tm=[new it(-Fr,Ms,0),new it(Fr,Ms,0),new it(-Ms,0,Fr),new it(Ms,0,Fr),new it(0,Fr,-Ms),new it(0,Fr,Ms),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],ry=new it,Xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,o=100,a={}){let{size:c=256,position:u=ry}=a;Yu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,r,o,d,u),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yu,Ju,Ku),this._renderer.xr.enabled=ju,t.scissorTest=!1,ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:ji,minFilter:ji,generateMipmaps:!1,type:vs,format:Vi,colorSpace:Ar,depthBuffer:!1},o=em(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=em(t,e,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sy(a)),this._blurMaterial=oy(a,t,e)}return o}_compileMaterial(t){let e=new ei(this._lodPlanes[0],t);this._renderer.compile(e,Xu)}_sceneToCubeUV(t,e,r,o,a){let d=new wi(90,1,e,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(Qp),m.toneMapping=Fn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(o),m.clearDepth(),m.setRenderTarget(null));let T=new io({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),y=new ei(new fs,T),g=!1,D=t.background;D?D.isColor&&(T.color.copy(D),t.background=null,g=!0):(T.color.copy(Qp),g=!0);for(let R=0;R<6;R++){let S=R%3;S===0?(d.up.set(0,h[R],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[R],a.y,a.z)):S===1?(d.up.set(0,0,h[R]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[R],a.z)):(d.up.set(0,h[R],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[R]));let O=this._cubeSize;ql(o,S*O,R>2?O:0,O,O),m.setRenderTarget(o),g&&m.render(y,d),m.render(t,d)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=_,m.autoClear=x,t.background=D}_textureToCubeUV(t,e){let r=this._renderer,o=t.mapping===Ir||t.mapping===Dr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=im());let a=o?this._cubemapMaterial:this._equirectMaterial,c=new ei(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=t;let d=this._cubeSize;ql(e,0,0,3*d,2*d),r.setRenderTarget(e),r.render(c,Xu)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=tm[(o-a-1)%tm.length];this._blur(t,a-1,a,c,u)}e.autoClear=r}_blur(t,e,r,o,a){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,r,o,"latitudinal",a),this._halfBlur(c,t,r,r,o,"longitudinal",a)}_halfBlur(t,e,r,o,a,c,u){let d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new ei(this._lodPlanes[o],h),x=h.uniforms,_=this._sizeLods[r]-1,b=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*Nr-1),T=a/b,y=isFinite(a)?1+Math.floor(p*T):Nr;y>Nr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Nr}`);let g=[],D=0;for(let k=0;k<Nr;++k){let G=k/T,M=Math.exp(-G*G/2);g.push(M),k===0?D+=M:k<y&&(D+=2*M)}for(let k=0;k<g.length;k++)g[k]=g[k]/D;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=c==="latitudinal",u&&(x.poleAxis.value=u);let{_lodMax:R}=this;x.dTheta.value=b,x.mipInt.value=R-r;let S=this._sizeLods[o],O=3*S*(o>R-Ss?o-R+Ss:0),U=4*(this._cubeSize-S);ql(e,O,U,3*S,2*S),d.setRenderTarget(e),d.render(m,Xu)}};function sy(n){let t=[],e=[],r=[],o=n,a=n-Ss+1+$p.length;for(let c=0;c<a;c++){let u=Math.pow(2,o);e.push(u);let d=1/u;c>n-Ss?d=$p[c-n+Ss-1]:c===0&&(d=0),r.push(d);let h=1/(u-2),p=-h,m=1+h,x=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,b=6,T=3,y=2,g=1,D=new Float32Array(T*b*_),R=new Float32Array(y*b*_),S=new Float32Array(g*b*_);for(let U=0;U<_;U++){let k=U%3*2/3-1,G=U>2?0:-1,M=[k,G,0,k+2/3,G,0,k+2/3,G+1,0,k,G,0,k+2/3,G+1,0,k,G+1,0];D.set(M,T*b*U),R.set(x,y*b*U);let w=[U,U,U,U,U,U];S.set(w,g*b*U)}let O=new Si;O.setAttribute("position",new Li(D,T)),O.setAttribute("uv",new Li(R,y)),O.setAttribute("faceIndex",new Li(S,g)),t.push(O),o>Ss&&o--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function em(n,t,e){let r=new hn(n,t,e);return r.texture.mapping=wo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ql(n,t,e,r,o){n.viewport.set(t,e,r,o),n.scissor.set(t,e,r,o)}function oy(n,t,e){let r=new Float32Array(Nr),o=new it(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ah(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function im(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function nm(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function ay(n){let t=new WeakMap,e=null;function r(u){if(u&&u.isTexture){let d=u.mapping,h=d===ol||d===al,p=d===Ir||d===Dr;if(h||p){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return e===null&&(e=new Xl(n)),m=h?e.fromEquirectangular(u,m):e.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return h&&_&&_.height>0||p&&_&&o(_)?(e===null&&(e=new Xl(n)),m=h?e.fromEquirectangular(u):e.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",a),m.texture):null}}}return u}function o(u){let d=0,h=6;for(let p=0;p<h;p++)u[p]!==void 0&&d++;return d===h}function a(u){let d=u.target;d.removeEventListener("dispose",a);let h=t.get(d);h!==void 0&&(t.delete(d),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:c}}function ly(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return t[r]=o,o}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let o=e(r);return o===null&&cs("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function cy(n,t,e,r){let o={},a=new WeakMap;function c(m){let x=m.target;x.index!==null&&t.remove(x.index);for(let b in x.attributes)t.remove(x.attributes[b]);x.removeEventListener("dispose",c),delete o[x.id];let _=a.get(x);_&&(t.remove(_),a.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function u(m,x){return o[x.id]===!0||(x.addEventListener("dispose",c),o[x.id]=!0,e.memory.geometries++),x}function d(m){let x=m.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function h(m){let x=[],_=m.index,b=m.attributes.position,T=0;if(_!==null){let D=_.array;T=_.version;for(let R=0,S=D.length;R<S;R+=3){let O=D[R+0],U=D[R+1],k=D[R+2];x.push(O,U,U,k,k,O)}}else if(b!==void 0){let D=b.array;T=b.version;for(let R=0,S=D.length/3-1;R<S;R+=3){let O=R+0,U=R+1,k=R+2;x.push(O,U,U,k,k,O)}}else return;let y=new(Vu(x)?ro:no)(x,1);y.version=T;let g=a.get(m);g&&t.remove(g),a.set(m,y)}function p(m){let x=a.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&h(m)}else h(m);return a.get(m)}return{get:u,update:d,getWireframeAttribute:p}}function uy(n,t,e){let r;function o(x){r=x}let a,c;function u(x){a=x.type,c=x.bytesPerElement}function d(x,_){n.drawElements(r,_,a,x*c),e.update(_,r,1)}function h(x,_,b){b!==0&&(n.drawElementsInstanced(r,_,a,x*c,b),e.update(_,r,b))}function p(x,_,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,a,x,0,b);let y=0;for(let g=0;g<b;g++)y+=_[g];e.update(y,r,1)}function m(x,_,b,T){if(b===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)h(x[g]/c,_[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,_,0,a,x,0,T,0,b);let g=0;for(let D=0;D<b;D++)g+=_[D]*T[D];e.update(g,r,1)}}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function hy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=u*(a/3);break;case n.LINES:e.lines+=u*(a/2);break;case n.LINE_STRIP:e.lines+=u*(a-1);break;case n.LINE_LOOP:e.lines+=u*a;break;case n.POINTS:e.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:r}}function dy(n,t,e){let r=new WeakMap,o=new Ze;function a(c,u,d){let h=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==m){let M=function(){k.dispose(),r.delete(u),u.removeEventListener("dispose",M)};x!==void 0&&x.texture.dispose();let _=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],g=u.morphAttributes.normal||[],D=u.morphAttributes.color||[],R=0;_===!0&&(R=1),b===!0&&(R=2),T===!0&&(R=3);let S=u.attributes.position.count*R,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let U=new Float32Array(S*O*4*m),k=new eo(U,S,O,m);k.type=fn,k.needsUpdate=!0;let G=R*4;for(let w=0;w<m;w++){let C=y[w],z=g[w],Z=D[w],B=S*O*4*w;for(let W=0;W<C.count;W++){let F=W*G;_===!0&&(o.fromBufferAttribute(C,W),U[B+F+0]=o.x,U[B+F+1]=o.y,U[B+F+2]=o.z,U[B+F+3]=0),b===!0&&(o.fromBufferAttribute(z,W),U[B+F+4]=o.x,U[B+F+5]=o.y,U[B+F+6]=o.z,U[B+F+7]=0),T===!0&&(o.fromBufferAttribute(Z,W),U[B+F+8]=o.x,U[B+F+9]=o.y,U[B+F+10]=o.z,U[B+F+11]=Z.itemSize===4?o.w:1)}}x={count:m,texture:k,size:new ae(S,O)},r.set(u,x),u.addEventListener("dispose",M)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let _=0;for(let T=0;T<h.length;T++)_+=h[T];let b=u.morphTargetsRelative?1:1-_;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:a}}function fy(n,t,e,r){let o=new WeakMap;function a(d){let h=r.render.frame,p=d.geometry,m=t.get(d,p);if(o.get(m)!==h&&(t.update(m),o.set(m,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==h&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){let x=d.skeleton;o.get(x)!==h&&(x.update(),o.set(x,h))}return m}function c(){o=new WeakMap}function u(d){let h=d.target;h.removeEventListener("dispose",u),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:c}}var wm=new Mi,rm=new co(1,1),Mm=new eo,Sm=new Fa,Tm=new oo,sm=[],om=[],am=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function As(n,t,e){let r=n[0];if(r<=0||r>0)return n;let o=t*e,a=sm[o];if(a===void 0&&(a=new Float32Array(o),sm[o]=a),t!==0){r.toArray(a,0);for(let c=1,u=0;c!==t;++c)u+=e,n[c].toArray(a,u)}return a}function ii(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function ni(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function Jl(n,t){let e=om[t];e===void 0&&(e=new Int32Array(t),om[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function py(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;n.uniform2fv(this.addr,t),ni(e,t)}}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ii(e,t))return;n.uniform3fv(this.addr,t),ni(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;n.uniform4fv(this.addr,t),ni(e,t)}}function _y(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ii(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,r))return;cm.set(r),n.uniformMatrix2fv(this.addr,!1,cm),ni(e,r)}}function vy(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ii(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,r))return;lm.set(r),n.uniformMatrix3fv(this.addr,!1,lm),ni(e,r)}}function yy(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ii(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,r))return;am.set(r),n.uniformMatrix4fv(this.addr,!1,am),ni(e,r)}}function by(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;n.uniform2iv(this.addr,t),ni(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;n.uniform3iv(this.addr,t),ni(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;n.uniform4iv(this.addr,t),ni(e,t)}}function Ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;n.uniform2uiv(this.addr,t),ni(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;n.uniform3uiv(this.addr,t),ni(e,t)}}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;n.uniform4uiv(this.addr,t),ni(e,t)}}function Py(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?(rm.compareFunction=Nu,a=rm):a=wm,e.setTexture2D(t||a,o)}function Ry(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture3D(t||Sm,o)}function Ly(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTextureCube(t||Tm,o)}function Iy(n,t,e){let r=this.cache,o=e.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),e.setTexture2DArray(t||Mm,o)}function Dy(n){switch(n){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return _y;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ey;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Iy}}function Uy(n,t){n.uniform1fv(this.addr,t)}function Oy(n,t){let e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function ky(n,t){let e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function Fy(n,t){let e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function Ny(n,t){let e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function By(n,t){let e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zy(n,t){let e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hy(n,t){n.uniform1iv(this.addr,t)}function Vy(n,t){n.uniform2iv(this.addr,t)}function Gy(n,t){n.uniform3iv(this.addr,t)}function Wy(n,t){n.uniform4iv(this.addr,t)}function qy(n,t){n.uniform1uiv(this.addr,t)}function Zy(n,t){n.uniform2uiv(this.addr,t)}function Xy(n,t){n.uniform3uiv(this.addr,t)}function Yy(n,t){n.uniform4uiv(this.addr,t)}function Jy(n,t,e){let r=this.cache,o=t.length,a=Jl(e,o);ii(r,a)||(n.uniform1iv(this.addr,a),ni(r,a));for(let c=0;c!==o;++c)e.setTexture2D(t[c]||wm,a[c])}function Ky(n,t,e){let r=this.cache,o=t.length,a=Jl(e,o);ii(r,a)||(n.uniform1iv(this.addr,a),ni(r,a));for(let c=0;c!==o;++c)e.setTexture3D(t[c]||Sm,a[c])}function jy(n,t,e){let r=this.cache,o=t.length,a=Jl(e,o);ii(r,a)||(n.uniform1iv(this.addr,a),ni(r,a));for(let c=0;c!==o;++c)e.setTextureCube(t[c]||Tm,a[c])}function $y(n,t,e){let r=this.cache,o=t.length,a=Jl(e,o);ii(r,a)||(n.uniform1iv(this.addr,a),ni(r,a));for(let c=0;c!==o;++c)e.setTexture2DArray(t[c]||Mm,a[c])}function Qy(n){switch(n){case 5126:return Uy;case 35664:return Oy;case 35665:return ky;case 35666:return Fy;case 35674:return Ny;case 35675:return By;case 35676:return zy;case 5124:case 35670:return Hy;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return Zy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return $y}}var Qu=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Dy(e.type)}},th=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qy(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let o=this.seq;for(let a=0,c=o.length;a!==c;++a){let u=o[a];u.setValue(t,e[u.id],r)}}},$u=/(\w+)(\])?(\[|\.)?/g;function um(n,t){n.seq.push(t),n.map[t.id]=t}function tb(n,t,e){let r=n.name,o=r.length;for($u.lastIndex=0;;){let a=$u.exec(r),c=$u.lastIndex,u=a[1],d=a[2]==="]",h=a[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===o){um(e,h===void 0?new Qu(u,n,t):new th(u,n,t));break}else{let m=e.map[u];m===void 0&&(m=new eh(u),um(e,m)),e=m}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);tb(a,c,this)}}setValue(t,e,r,o){let a=this.map[e];a!==void 0&&a.setValue(t,r,o)}setOptional(t,e,r){let o=e[r];o!==void 0&&this.setValue(t,r,o)}static upload(t,e,r,o){for(let a=0,c=e.length;a!==c;++a){let u=e[a],d=r[u.id];d.needsUpdate!==!1&&u.setValue(t,d.value,o)}}static seqWithValue(t,e){let r=[];for(let o=0,a=t.length;o!==a;++o){let c=t[o];c.id in e&&r.push(c)}return r}};function hm(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var eb=37297,ib=0;function nb(n,t){let e=n.split(`
`),r=[],o=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let c=o;c<a;c++){let u=c+1;r.push(`${u===t?">":" "} ${u}: ${e[c]}`)}return r.join(`
`)}var dm=new he;function rb(n){we._getMatrix(dm,we.workingColorSpace,n);let t=`mat3( ${dm.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case $s:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fm(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let c=/ERROR: 0:(\d+)/.exec(a);if(c){let u=parseInt(c[1]);return e.toUpperCase()+`

`+a+`

`+nb(n.getShaderSource(t),u)}else return a}function sb(n,t){let e=rb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ob(n,t){let e;switch(t){case Tp:e="Linear";break;case Ap:e="Reinhard";break;case Ep:e="Cineon";break;case Cp:e="ACESFilmic";break;case Rp:e="AgX";break;case Lp:e="Neutral";break;case Pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new it;function ab(){we.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function cb(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function ub(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=n.getActiveAttrib(t,o),c=a.name,u=1;a.type===n.FLOAT_MAT2&&(u=2),a.type===n.FLOAT_MAT3&&(u=3),a.type===n.FLOAT_MAT4&&(u=4),e[c]={type:a.type,location:n.getAttribLocation(t,c),locationSize:u}}return e}function Co(n){return n!==""}function pm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(n){return n.replace(hb,fb)}var db=new Map;function fb(n,t){let e=me[t];if(e===void 0){let r=db.get(t);if(r!==void 0)e=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return ih(e)}var pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(n){return n.replace(pb,mb)}function mb(n,t,e,r){let o="";for(let a=parseInt(t);a<parseInt(e);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function xm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function gb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===dn&&(t="SHADOWMAP_TYPE_VSM"),t}function xb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Dr:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _b(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Dr&&(t="ENVMAP_MODE_REFRACTION"),t}function vb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function yb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function bb(n,t,e,r){let o=n.getContext(),a=e.defines,c=e.vertexShader,u=e.fragmentShader,d=gb(e),h=xb(e),p=_b(e),m=vb(e),x=yb(e),_=lb(e),b=cb(a),T=o.createProgram(),y,g,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Co).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Co).join(`
`),g.length>0&&(g+=`
`)):(y=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),g=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?me.tonemapping_pars_fragment:"",e.toneMapping!==Fn?ob("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,sb("linearToOutputTexel",e.outputColorSpace),ab(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),c=ih(c),c=pm(c,e),c=mm(c,e),u=ih(u),u=pm(u,e),u=mm(u,e),c=gm(c),u=gm(u),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=D+y+c,S=D+g+u,O=hm(o,o.VERTEX_SHADER,R),U=hm(o,o.FRAGMENT_SHADER,S);o.attachShader(T,O),o.attachShader(T,U),e.index0AttributeName!==void 0?o.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function k(C){if(n.debug.checkShaderErrors){let z=o.getProgramInfoLog(T)||"",Z=o.getShaderInfoLog(O)||"",B=o.getShaderInfoLog(U)||"",W=z.trim(),F=Z.trim(),j=B.trim(),H=!0,Q=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,T,O,U);else{let mt=fm(o,O,"vertex"),wt=fm(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+mt+`
`+wt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(F===""||j==="")&&(Q=!1);Q&&(C.diagnostics={runnable:H,programLog:W,vertexShader:{log:F,prefix:y},fragmentShader:{log:j,prefix:g}})}o.deleteShader(O),o.deleteShader(U),G=new Ts(o,T),M=ub(o,T)}let G;this.getUniforms=function(){return G===void 0&&k(this),G};let M;this.getAttributes=function(){return M===void 0&&k(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(T,eb)),w},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ib++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=U,this}var wb=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,o=this._getShaderStage(e),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(t);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new rh(t),e.set(t,r)),r}},rh=class{constructor(t){this.id=wb++,this.code=t,this.usedTimes=0}};function Mb(n,t,e,r,o,a,c){let u=new ds,d=new nh,h=new Set,p=[],m=o.logarithmicDepthBuffer,x=o.vertexTextures,_=o.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(M){return h.add(M),M===0?"uv":`uv${M}`}function y(M,w,C,z,Z){let B=z.fog,W=Z.geometry,F=M.isMeshStandardMaterial?z.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||F),H=j&&j.mapping===wo?j.image.height:null,Q=b[M.type];M.precision!==null&&(_=o.getMaxPrecision(M.precision),_!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",_,"instead."));let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=mt!==void 0?mt.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let Dt,St,ct,X;if(Q){let ce=pn[Q];Dt=ce.vertexShader,St=ce.fragmentShader}else Dt=M.vertexShader,St=M.fragmentShader,d.update(M),ct=d.getVertexShaderID(M),X=d.getFragmentShaderID(M);let nt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),At=Z.isInstancedMesh===!0,Et=Z.isBatchedMesh===!0,Jt=!!M.map,de=!!M.matcap,V=!!j,se=!!M.aoMap,Nt=!!M.lightMap,jt=!!M.bumpMap,Bt=!!M.normalMap,fe=!!M.displacementMap,zt=!!M.emissiveMap,le=!!M.metalnessMap,Ve=!!M.roughnessMap,ke=M.anisotropy>0,N=M.clearcoat>0,E=M.dispersion>0,et=M.iridescence>0,ht=M.sheen>0,xt=M.transmission>0,ut=ke&&!!M.anisotropyMap,Zt=N&&!!M.clearcoatMap,Tt=N&&!!M.clearcoatNormalMap,Gt=N&&!!M.clearcoatRoughnessMap,Wt=et&&!!M.iridescenceMap,bt=et&&!!M.iridescenceThicknessMap,Rt=ht&&!!M.sheenColorMap,$t=ht&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,Ct=!!M.specularColorMap,J=!!M.specularIntensityMap,I=xt&&!!M.transmissionMap,rt=xt&&!!M.thicknessMap,dt=!!M.gradientMap,vt=!!M.alphaMap,ft=M.alphaTest>0,st=!!M.alphaHash,yt=!!M.extensions,Ht=Fn;M.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let Qt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Dt,fragmentShader:St,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:_,batching:Et,batchingColor:Et&&Z._colorsTexture!==null,instancing:At,instancingColor:At&&Z.instanceColor!==null,instancingMorph:At&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ar,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:de,envMap:V,envMapMode:V&&j.mapping,envMapCubeUVHeight:H,aoMap:se,lightMap:Nt,bumpMap:jt,normalMap:Bt,displacementMap:x&&fe,emissiveMap:zt,normalMapObjectSpace:Bt&&M.normalMapType===Op,normalMapTangentSpace:Bt&&M.normalMapType===Gl,metalnessMap:le,roughnessMap:Ve,anisotropy:ke,anisotropyMap:ut,clearcoat:N,clearcoatMap:Zt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:bt,sheen:ht,sheenColorMap:Rt,sheenRoughnessMap:$t,specularMap:Yt,specularColorMap:Ct,specularIntensityMap:J,transmission:xt,transmissionMap:I,thicknessMap:rt,gradientMap:dt,opaque:M.transparent===!1&&M.blending===Sr&&M.alphaToCoverage===!1,alphaMap:vt,alphaTest:ft,alphaHash:st,combine:M.combine,mapUv:Jt&&T(M.map.channel),aoMapUv:se&&T(M.aoMap.channel),lightMapUv:Nt&&T(M.lightMap.channel),bumpMapUv:jt&&T(M.bumpMap.channel),normalMapUv:Bt&&T(M.normalMap.channel),displacementMapUv:fe&&T(M.displacementMap.channel),emissiveMapUv:zt&&T(M.emissiveMap.channel),metalnessMapUv:le&&T(M.metalnessMap.channel),roughnessMapUv:Ve&&T(M.roughnessMap.channel),anisotropyMapUv:ut&&T(M.anisotropyMap.channel),clearcoatMapUv:Zt&&T(M.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&T(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&T(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&T(M.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&T(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&T(M.sheenColorMap.channel),sheenRoughnessMapUv:$t&&T(M.sheenRoughnessMap.channel),specularMapUv:Yt&&T(M.specularMap.channel),specularColorMapUv:Ct&&T(M.specularColorMap.channel),specularIntensityMapUv:J&&T(M.specularIntensityMap.channel),transmissionMapUv:I&&T(M.transmissionMap.channel),thicknessMapUv:rt&&T(M.thicknessMap.channel),alphaMapUv:vt&&T(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Bt||ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(Jt||vt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:_t,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&we.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&we.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hi,flipSided:M.side===yi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:yt&&M.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&M.extensions.multiDraw===!0||Et)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=h.has(1),Qt.vertexUv2s=h.has(2),Qt.vertexUv3s=h.has(3),h.clear(),Qt}function g(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(D(w,M),R(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function D(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function R(M,w){u.disableAll(),w.supportsVertexTextures&&u.enable(0),w.instancing&&u.enable(1),w.instancingColor&&u.enable(2),w.instancingMorph&&u.enable(3),w.matcap&&u.enable(4),w.envMap&&u.enable(5),w.normalMapObjectSpace&&u.enable(6),w.normalMapTangentSpace&&u.enable(7),w.clearcoat&&u.enable(8),w.iridescence&&u.enable(9),w.alphaTest&&u.enable(10),w.vertexColors&&u.enable(11),w.vertexAlphas&&u.enable(12),w.vertexUv1s&&u.enable(13),w.vertexUv2s&&u.enable(14),w.vertexUv3s&&u.enable(15),w.vertexTangents&&u.enable(16),w.anisotropy&&u.enable(17),w.alphaHash&&u.enable(18),w.batching&&u.enable(19),w.dispersion&&u.enable(20),w.batchingColor&&u.enable(21),w.gradientMap&&u.enable(22),M.push(u.mask),u.disableAll(),w.fog&&u.enable(0),w.useFog&&u.enable(1),w.flatShading&&u.enable(2),w.logarithmicDepthBuffer&&u.enable(3),w.reversedDepthBuffer&&u.enable(4),w.skinning&&u.enable(5),w.morphTargets&&u.enable(6),w.morphNormals&&u.enable(7),w.morphColors&&u.enable(8),w.premultipliedAlpha&&u.enable(9),w.shadowMapEnabled&&u.enable(10),w.doubleSided&&u.enable(11),w.flipSided&&u.enable(12),w.useDepthPacking&&u.enable(13),w.dithering&&u.enable(14),w.transmission&&u.enable(15),w.sheen&&u.enable(16),w.opaque&&u.enable(17),w.pointsUvs&&u.enable(18),w.decodeVideoTexture&&u.enable(19),w.decodeVideoTextureEmissive&&u.enable(20),w.alphaToCoverage&&u.enable(21),M.push(u.mask)}function S(M){let w=b[M.type],C;if(w){let z=pn[w];C=Zp.clone(z.uniforms)}else C=M.uniforms;return C}function O(M,w){let C;for(let z=0,Z=p.length;z<Z;z++){let B=p[z];if(B.cacheKey===w){C=B,++C.usedTimes;break}}return C===void 0&&(C=new bb(n,w,M,a),p.push(C)),C}function U(M){if(--M.usedTimes===0){let w=p.indexOf(M);p[w]=p[p.length-1],p.pop(),M.destroy()}}function k(M){d.remove(M)}function G(){d.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:S,acquireProgram:O,releaseProgram:U,releaseShaderCache:k,programs:p,dispose:G}}function Sb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let u=n.get(c);return u===void 0&&(u={},n.set(c,u)),u}function r(c){n.delete(c)}function o(c,u,d){n.get(c)[u]=d}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:o,dispose:a}}function Tb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _m(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vm(){let n=[],t=0,e=[],r=[],o=[];function a(){t=0,e.length=0,r.length=0,o.length=0}function c(m,x,_,b,T,y){let g=n[t];return g===void 0?(g={id:m.id,object:m,geometry:x,material:_,groupOrder:b,renderOrder:m.renderOrder,z:T,group:y},n[t]=g):(g.id=m.id,g.object=m,g.geometry=x,g.material=_,g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=T,g.group=y),t++,g}function u(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.push(g):_.transparent===!0?o.push(g):e.push(g)}function d(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.unshift(g):_.transparent===!0?o.unshift(g):e.unshift(g)}function h(m,x){e.length>1&&e.sort(m||Tb),r.length>1&&r.sort(x||_m),o.length>1&&o.sort(x||_m)}function p(){for(let m=t,x=n.length;m<x;m++){let _=n[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:r,transparent:o,init:a,push:u,unshift:d,finish:p,sort:h}}function Ab(){let n=new WeakMap;function t(r,o){let a=n.get(r),c;return a===void 0?(c=new vm,n.set(r,[c])):o>=a.length?(c=new vm,a.push(c)):c=a[o],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function Eb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new ge};break;case"SpotLight":e={position:new it,direction:new it,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function Cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Pb=0;function Rb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lb(n){let t=new Eb,e=Cb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new it);let o=new it,a=new ze,c=new ze;function u(h){let p=0,m=0,x=0;for(let M=0;M<9;M++)r.probe[M].set(0,0,0);let _=0,b=0,T=0,y=0,g=0,D=0,R=0,S=0,O=0,U=0,k=0;h.sort(Rb);for(let M=0,w=h.length;M<w;M++){let C=h[M],z=C.color,Z=C.intensity,B=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)p+=z.r*Z,m+=z.g*Z,x+=z.b*Z;else if(C.isLightProbe){for(let F=0;F<9;F++)r.probe[F].addScaledVector(C.sh.coefficients[F],Z);k++}else if(C.isDirectionalLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,r.directionalShadow[_]=H,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=C.shadow.matrix,D++}r.directional[_]=F,_++}else if(C.isSpotLight){let F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(z).multiplyScalar(Z),F.distance=B,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,r.spot[T]=F;let j=C.shadow;if(C.map&&(r.spotLightMap[O]=C.map,O++,j.updateMatrices(C),C.castShadow&&U++),r.spotLightMatrix[T]=j.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,r.spotShadow[T]=H,r.spotShadowMap[T]=W,S++}T++}else if(C.isRectAreaLight){let F=t.get(C);F.color.copy(z).multiplyScalar(Z),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),r.rectArea[y]=F,y++}else if(C.isPointLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let j=C.shadow,H=e.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,r.pointShadow[b]=H,r.pointShadowMap[b]=W,r.pointShadowMatrix[b]=C.shadow.matrix,R++}r.point[b]=F,b++}else if(C.isHemisphereLight){let F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(Z),F.groundColor.copy(C.groundColor).multiplyScalar(Z),r.hemi[g]=F,g++}}y>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=x;let G=r.hash;(G.directionalLength!==_||G.pointLength!==b||G.spotLength!==T||G.rectAreaLength!==y||G.hemiLength!==g||G.numDirectionalShadows!==D||G.numPointShadows!==R||G.numSpotShadows!==S||G.numSpotMaps!==O||G.numLightProbes!==k)&&(r.directional.length=_,r.spot.length=T,r.rectArea.length=y,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=S+O-U,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=k,G.directionalLength=_,G.pointLength=b,G.spotLength=T,G.rectAreaLength=y,G.hemiLength=g,G.numDirectionalShadows=D,G.numPointShadows=R,G.numSpotShadows=S,G.numSpotMaps=O,G.numLightProbes=k,r.version=Pb++)}function d(h,p){let m=0,x=0,_=0,b=0,T=0,y=p.matrixWorldInverse;for(let g=0,D=h.length;g<D;g++){let R=h[g];if(R.isDirectionalLight){let S=r.directional[m];S.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(y),m++}else if(R.isSpotLight){let S=r.spot[_];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(y),_++}else if(R.isRectAreaLight){let S=r.rectArea[b];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(y),c.identity(),a.copy(R.matrixWorld),a.premultiply(y),c.extractRotation(a),S.halfWidth.set(R.width*.5,0,0),S.halfHeight.set(0,R.height*.5,0),S.halfWidth.applyMatrix4(c),S.halfHeight.applyMatrix4(c),b++}else if(R.isPointLight){let S=r.point[x];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(y),x++}else if(R.isHemisphereLight){let S=r.hemi[T];S.direction.setFromMatrixPosition(R.matrixWorld),S.direction.transformDirection(y),T++}}}return{setup:u,setupView:d,state:r}}function ym(n){let t=new Lb(n),e=[],r=[];function o(p){h.camera=p,e.length=0,r.length=0}function a(p){e.push(p)}function c(p){r.push(p)}function u(){t.setup(e)}function d(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function Ib(n){let t=new WeakMap;function e(o,a=0){let c=t.get(o),u;return c===void 0?(u=new ym(n),t.set(o,[u])):a>=c.length?(u=new ym(n),c.push(u)):u=c[a],u}function r(){t=new WeakMap}return{get:e,dispose:r}}var Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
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
}`;function Ob(n,t,e){let r=new ms,o=new ae,a=new ae,c=new Ze,u=new za({depthPacking:Up}),d=new Ha,h={},p=e.maxTextureSize,m={[Dn]:yi,[yi]:Dn,[hi]:hi},x=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Db,fragmentShader:Ub}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let b=new Si;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ei(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let g=this.type;this.render=function(U,k,G){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(kn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=g!==dn&&this.type===dn,B=g===dn&&this.type!==dn;for(let W=0,F=U.length;W<F;W++){let j=U[W],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);let Q=H.getFrameExtents();if(o.multiply(Q),a.copy(H.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/Q.x),o.x=a.x*Q.x,H.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/Q.y),o.y=a.y*Q.y,H.mapSize.y=a.y)),H.map===null||Z===!0||B===!0){let wt=this.type!==dn?{minFilter:Bi,magFilter:Bi}:{};H.map!==null&&H.map.dispose(),H.map=new hn(o.x,o.y,wt),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let mt=H.getViewportCount();for(let wt=0;wt<mt;wt++){let Pt=H.getViewport(wt);c.set(a.x*Pt.x,a.y*Pt.y,a.x*Pt.z,a.y*Pt.w),z.viewport(c),H.updateMatrices(j,wt),r=H.getFrustum(),S(k,G,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===dn&&D(H,G),H.needsUpdate=!1}g=this.type,y.needsUpdate=!1,n.setRenderTarget(M,w,C)};function D(U,k){let G=t.update(T);x.defines.VSM_SAMPLES!==U.blurSamples&&(x.defines.VSM_SAMPLES=U.blurSamples,_.defines.VSM_SAMPLES=U.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new hn(o.x,o.y)),x.uniforms.shadow_pass.value=U.map.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(k,null,G,x,T,null),_.uniforms.shadow_pass.value=U.mapPass.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(k,null,G,_,T,null)}function R(U,k,G,M){let w=null,C=G.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(C!==void 0)w=C;else if(w=G.isPointLight===!0?d:u,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let z=w.uuid,Z=k.uuid,B=h[z];B===void 0&&(B={},h[z]=B);let W=B[Z];W===void 0&&(W=w.clone(),B[Z]=W,k.addEventListener("dispose",O)),w=W}if(w.visible=k.visible,w.wireframe=k.wireframe,M===dn?w.side=k.shadowSide!==null?k.shadowSide:k.side:w.side=k.shadowSide!==null?k.shadowSide:m[k.side],w.alphaMap=k.alphaMap,w.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,w.map=k.map,w.clipShadows=k.clipShadows,w.clippingPlanes=k.clippingPlanes,w.clipIntersection=k.clipIntersection,w.displacementMap=k.displacementMap,w.displacementScale=k.displacementScale,w.displacementBias=k.displacementBias,w.wireframeLinewidth=k.wireframeLinewidth,w.linewidth=k.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=n.properties.get(w);z.light=G}return w}function S(U,k,G,M,w){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===dn)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,U.matrixWorld);let Z=t.update(U),B=U.material;if(Array.isArray(B)){let W=Z.groups;for(let F=0,j=W.length;F<j;F++){let H=W[F],Q=B[H.materialIndex];if(Q&&Q.visible){let mt=R(U,Q,M,w);U.onBeforeShadow(n,U,k,G,Z,mt,H),n.renderBufferDirect(G,null,Z,mt,U,H),U.onAfterShadow(n,U,k,G,Z,mt,H)}}}else if(B.visible){let W=R(U,B,M,w);U.onBeforeShadow(n,U,k,G,Z,W,null),n.renderBufferDirect(G,null,Z,W,U,null),U.onAfterShadow(n,U,k,G,Z,W,null)}}let z=U.children;for(let Z=0,B=z.length;Z<B;Z++)S(z[Z],k,G,M,w)}function O(U){U.target.removeEventListener("dispose",O);for(let G in h){let M=h[G],w=U.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var kb={[$a]:Qa,[tl]:nl,[el]:rl,[Tr]:il,[Qa]:$a,[nl]:tl,[rl]:el,[il]:Tr};function Fb(n,t){function e(){let I=!1,rt=new Ze,dt=null,vt=new Ze(0,0,0,0);return{setMask:function(ft){dt!==ft&&!I&&(n.colorMask(ft,ft,ft,ft),dt=ft)},setLocked:function(ft){I=ft},setClear:function(ft,st,yt,Ht,Qt){Qt===!0&&(ft*=Ht,st*=Ht,yt*=Ht),rt.set(ft,st,yt,Ht),vt.equals(rt)===!1&&(n.clearColor(ft,st,yt,Ht),vt.copy(rt))},reset:function(){I=!1,dt=null,vt.set(-1,0,0,0)}}}function r(){let I=!1,rt=!1,dt=null,vt=null,ft=null;return{setReversed:function(st){if(rt!==st){let yt=t.get("EXT_clip_control");st?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=st;let Ht=ft;ft=null,this.setClear(Ht)}},getReversed:function(){return rt},setTest:function(st){st?nt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(st){dt!==st&&!I&&(n.depthMask(st),dt=st)},setFunc:function(st){if(rt&&(st=kb[st]),vt!==st){switch(st){case $a:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=st}},setLocked:function(st){I=st},setClear:function(st){ft!==st&&(rt&&(st=1-st),n.clearDepth(st),ft=st)},reset:function(){I=!1,dt=null,vt=null,ft=null,rt=!1}}}function o(){let I=!1,rt=null,dt=null,vt=null,ft=null,st=null,yt=null,Ht=null,Qt=null;return{setTest:function(ce){I||(ce?nt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!I&&(n.stencilMask(ce),rt=ce)},setFunc:function(ce,De,Qe){(dt!==ce||vt!==De||ft!==Qe)&&(n.stencilFunc(ce,De,Qe),dt=ce,vt=De,ft=Qe)},setOp:function(ce,De,Qe){(st!==ce||yt!==De||Ht!==Qe)&&(n.stencilOp(ce,De,Qe),st=ce,yt=De,Ht=Qe)},setLocked:function(ce){I=ce},setClear:function(ce){Qt!==ce&&(n.clearStencil(ce),Qt=ce)},reset:function(){I=!1,rt=null,dt=null,vt=null,ft=null,st=null,yt=null,Ht=null,Qt=null}}}let a=new e,c=new r,u=new o,d=new WeakMap,h=new WeakMap,p={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,D=null,R=null,S=null,O=null,U=null,k=new ge(0,0,0),G=0,M=!1,w=null,C=null,z=null,Z=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,j=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=j>=2);let Q=null,mt={},wt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Dt=new Ze().fromArray(wt),St=new Ze().fromArray(Pt);function ct(I,rt,dt,vt){let ft=new Uint8Array(4),st=n.createTexture();n.bindTexture(I,st),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<dt;yt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(rt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return st}let X={};X[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),nt(n.DEPTH_TEST),c.setFunc(Tr),jt(!1),Bt(Su),nt(n.CULL_FACE),se(kn);function nt(I){p[I]!==!0&&(n.enable(I),p[I]=!0)}function _t(I){p[I]!==!1&&(n.disable(I),p[I]=!1)}function At(I,rt){return m[I]!==rt?(n.bindFramebuffer(I,rt),m[I]=rt,I===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=rt),I===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(I,rt){let dt=_,vt=!1;if(I){dt=x.get(rt),dt===void 0&&(dt=[],x.set(rt,dt));let ft=I.textures;if(dt.length!==ft.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,yt=ft.length;st<yt;st++)dt[st]=n.COLOR_ATTACHMENT0+st;dt.length=ft.length,vt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,vt=!0);vt&&n.drawBuffers(dt)}function Jt(I){return b!==I?(n.useProgram(I),b=I,!0):!1}let de={[Qn]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};de[lp]=n.MIN,de[cp]=n.MAX;let V={[up]:n.ZERO,[hp]:n.ONE,[dp]:n.SRC_COLOR,[Ra]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[yp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(I,rt,dt,vt,ft,st,yt,Ht,Qt,ce){if(I===kn){T===!0&&(_t(n.BLEND),T=!1);return}if(T===!1&&(nt(n.BLEND),T=!0),I!==sp){if(I!==y||ce!==M){if((g!==Qn||S!==Qn)&&(n.blendEquation(n.FUNC_ADD),g=Qn,S=Qn),ce)switch(I){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Au:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}D=null,R=null,O=null,U=null,k.set(0,0,0),G=0,y=I,M=ce}return}ft=ft||rt,st=st||dt,yt=yt||vt,(rt!==g||ft!==S)&&(n.blendEquationSeparate(de[rt],de[ft]),g=rt,S=ft),(dt!==D||vt!==R||st!==O||yt!==U)&&(n.blendFuncSeparate(V[dt],V[vt],V[st],V[yt]),D=dt,R=vt,O=st,U=yt),(Ht.equals(k)===!1||Qt!==G)&&(n.blendColor(Ht.r,Ht.g,Ht.b,Qt),k.copy(Ht),G=Qt),y=I,M=!1}function Nt(I,rt){I.side===hi?_t(n.CULL_FACE):nt(n.CULL_FACE);let dt=I.side===yi;rt&&(dt=!dt),jt(dt),I.blending===Sr&&I.transparent===!1?se(kn):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let vt=I.stencilWrite;u.setTest(vt),vt&&(u.setMask(I.stencilWriteMask),u.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),u.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),zt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(I){w!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),w=I)}function Bt(I){I!==ip?(nt(n.CULL_FACE),I!==C&&(I===Su?n.cullFace(n.BACK):I===np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),C=I}function fe(I){I!==z&&(F&&n.lineWidth(I),z=I)}function zt(I,rt,dt){I?(nt(n.POLYGON_OFFSET_FILL),(Z!==rt||B!==dt)&&(n.polygonOffset(rt,dt),Z=rt,B=dt)):_t(n.POLYGON_OFFSET_FILL)}function le(I){I?nt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Ve(I){I===void 0&&(I=n.TEXTURE0+W-1),Q!==I&&(n.activeTexture(I),Q=I)}function ke(I,rt,dt){dt===void 0&&(Q===null?dt=n.TEXTURE0+W-1:dt=Q);let vt=mt[dt];vt===void 0&&(vt={type:void 0,texture:void 0},mt[dt]=vt),(vt.type!==I||vt.texture!==rt)&&(Q!==dt&&(n.activeTexture(dt),Q=dt),n.bindTexture(I,rt||X[I]),vt.type=I,vt.texture=rt)}function N(){let I=mt[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Wt(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(I){Dt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Dt.copy(I))}function $t(I){St.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function Yt(I,rt){let dt=h.get(rt);dt===void 0&&(dt=new WeakMap,h.set(rt,dt));let vt=dt.get(I);vt===void 0&&(vt=n.getUniformBlockIndex(rt,I.name),dt.set(I,vt))}function Ct(I,rt){let vt=h.get(rt).get(I);d.get(rt)!==vt&&(n.uniformBlockBinding(rt,vt,I.__bindingPointIndex),d.set(rt,vt))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},Q=null,mt={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,D=null,R=null,S=null,O=null,U=null,k=new ge(0,0,0),G=0,M=!1,w=null,C=null,z=null,Z=null,B=null,Dt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:nt,disable:_t,bindFramebuffer:At,drawBuffers:Et,useProgram:Jt,setBlending:se,setMaterial:Nt,setFlipSided:jt,setCullFace:Bt,setLineWidth:fe,setPolygonOffset:zt,setScissorTest:le,activeTexture:Ve,bindTexture:ke,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:bt,updateUBOMapping:Yt,uniformBlockBinding:Ct,texStorage2D:Tt,texStorage3D:Gt,texSubImage2D:ht,texSubImage3D:xt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Zt,scissor:Rt,viewport:$t,reset:J}}function Nb(n,t,e,r,o,a,c){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ae,p=new WeakMap,m,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,E){return _?new OffscreenCanvas(N,E):to("canvas")}function T(N,E,et){let ht=1,xt=ke(N);if((xt.width>et||xt.height>et)&&(ht=et/Math.max(xt.width,xt.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ut=Math.floor(ht*xt.width),Zt=Math.floor(ht*xt.height);m===void 0&&(m=b(ut,Zt));let Tt=E?b(ut,Zt):m;return Tt.width=ut,Tt.height=Zt,Tt.getContext("2d").drawImage(N,0,0,ut,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ut+"x"+Zt+")."),Tt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){n.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(N,E,et,ht,xt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=E;if(E===n.RED&&(et===n.FLOAT&&(ut=n.R32F),et===n.HALF_FLOAT&&(ut=n.R16F),et===n.UNSIGNED_BYTE&&(ut=n.R8)),E===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(ut=n.R8UI),et===n.UNSIGNED_SHORT&&(ut=n.R16UI),et===n.UNSIGNED_INT&&(ut=n.R32UI),et===n.BYTE&&(ut=n.R8I),et===n.SHORT&&(ut=n.R16I),et===n.INT&&(ut=n.R32I)),E===n.RG&&(et===n.FLOAT&&(ut=n.RG32F),et===n.HALF_FLOAT&&(ut=n.RG16F),et===n.UNSIGNED_BYTE&&(ut=n.RG8)),E===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(ut=n.RG8UI),et===n.UNSIGNED_SHORT&&(ut=n.RG16UI),et===n.UNSIGNED_INT&&(ut=n.RG32UI),et===n.BYTE&&(ut=n.RG8I),et===n.SHORT&&(ut=n.RG16I),et===n.INT&&(ut=n.RG32I)),E===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),et===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),et===n.UNSIGNED_INT&&(ut=n.RGB32UI),et===n.BYTE&&(ut=n.RGB8I),et===n.SHORT&&(ut=n.RGB16I),et===n.INT&&(ut=n.RGB32I)),E===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),et===n.UNSIGNED_INT&&(ut=n.RGBA32UI),et===n.BYTE&&(ut=n.RGBA8I),et===n.SHORT&&(ut=n.RGBA16I),et===n.INT&&(ut=n.RGBA32I)),E===n.RGB&&(et===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),E===n.RGBA){let Zt=xt?$s:we.getTransfer(ht);et===n.FLOAT&&(ut=n.RGBA32F),et===n.HALF_FLOAT&&(ut=n.RGBA16F),et===n.UNSIGNED_BYTE&&(ut=Zt===Ee?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function S(N,E){let et;return N?E===null||E===ar||E===ys?et=n.DEPTH24_STENCIL8:E===fn?et=n.DEPTH32F_STENCIL8:E===_s&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ar||E===ys?et=n.DEPTH_COMPONENT24:E===fn?et=n.DEPTH_COMPONENT32F:E===_s&&(et=n.DEPTH_COMPONENT16),et}function O(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Bi&&N.minFilter!==ji?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function U(N){let E=N.target;E.removeEventListener("dispose",U),G(E),E.isVideoTexture&&p.delete(E)}function k(N){let E=N.target;E.removeEventListener("dispose",k),w(E)}function G(N){let E=r.get(N);if(E.__webglInit===void 0)return;let et=N.source,ht=x.get(et);if(ht){let xt=ht[E.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&M(N),Object.keys(ht).length===0&&x.delete(et)}r.remove(N)}function M(N){let E=r.get(N);n.deleteTexture(E.__webglTexture);let et=N.source,ht=x.get(et);delete ht[E.__cacheKey],c.memory.textures--}function w(N){let E=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let xt=0;xt<E.__webglFramebuffer[ht].length;xt++)n.deleteFramebuffer(E.__webglFramebuffer[ht][xt]);else n.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[ht]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=N.textures;for(let ht=0,xt=et.length;ht<xt;ht++){let ut=r.get(et[ht]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),c.memory.textures--),r.remove(et[ht])}r.remove(N)}let C=0;function z(){C=0}function Z(){let N=C;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),C+=1,N}function B(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function W(N,E){let et=r.get(N);if(N.isVideoTexture&&le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&et.__version!==N.version){let ht=N.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(et,N,E);return}}else N.isExternalTexture&&(et.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+E)}function F(N,E){let et=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){X(et,N,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+E)}function j(N,E){let et=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){X(et,N,E);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+E)}function H(N,E){let et=r.get(N);if(N.version>0&&et.__version!==N.version){nt(et,N,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+E)}let Q={[Ia]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},mt={[Bi]:n.NEAREST,[Ip]:n.NEAREST_MIPMAP_NEAREST,[Mo]:n.NEAREST_MIPMAP_LINEAR,[ji]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},wt={[kp]:n.NEVER,[Vp]:n.ALWAYS,[Fp]:n.LESS,[Nu]:n.LEQUAL,[Np]:n.EQUAL,[Hp]:n.GEQUAL,[Bp]:n.GREATER,[zp]:n.NOTEQUAL};function Pt(N,E){if(E.type===fn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ji||E.magFilter===ll||E.magFilter===Mo||E.magFilter===or||E.minFilter===ji||E.minFilter===ll||E.minFilter===Mo||E.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Q[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,mt[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,mt[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bi||E.minFilter!==Mo&&E.minFilter!==or||E.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(N,E){let et=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",U));let ht=E.source,xt=x.get(ht);xt===void 0&&(xt={},x.set(ht,xt));let ut=B(E);if(ut!==N.__cacheKey){xt[ut]===void 0&&(xt[ut]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,et=!0),xt[ut].usedTimes++;let Zt=xt[N.__cacheKey];Zt!==void 0&&(xt[N.__cacheKey].usedTimes--,Zt.usedTimes===0&&M(E)),N.__cacheKey=ut,N.__webglTexture=xt[ut].texture}return et}function St(N,E,et){return Math.floor(Math.floor(N/et)/E)}function ct(N,E,et,ht){let ut=N.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,et,ht,E.data);else{ut.sort((bt,Rt)=>bt.start-Rt.start);let Zt=0;for(let bt=1;bt<ut.length;bt++){let Rt=ut[Zt],$t=ut[bt],Yt=Rt.start+Rt.count,Ct=St($t.start,E.width,4),J=St(Rt.start,E.width,4);$t.start<=Yt+1&&Ct===J&&St($t.start+$t.count-1,E.width,4)===Ct?Rt.count=Math.max(Rt.count,$t.start+$t.count-Rt.start):(++Zt,ut[Zt]=$t)}ut.length=Zt+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let bt=0,Rt=ut.length;bt<Rt;bt++){let $t=ut[bt],Yt=Math.floor($t.start/4),Ct=Math.ceil($t.count/4),J=Yt%E.width,I=Math.floor(Yt/E.width),rt=Ct,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,J,I,rt,dt,et,ht,E.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Wt)}}function X(N,E,et){let ht=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=n.TEXTURE_3D);let xt=Dt(N,E),ut=E.source;e.bindTexture(ht,N.__webglTexture,n.TEXTURE0+et);let Zt=r.get(ut);if(ut.version!==Zt.__version||xt===!0){e.activeTexture(n.TEXTURE0+et);let Tt=we.getPrimaries(we.workingColorSpace),Gt=E.colorSpace===Nn?null:we.getPrimaries(E.colorSpace),Wt=E.colorSpace===Nn||Tt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let bt=T(E.image,!1,o.maxTextureSize);bt=Ve(E,bt);let Rt=a.convert(E.format,E.colorSpace),$t=a.convert(E.type),Yt=R(E.internalFormat,Rt,$t,E.colorSpace,E.isVideoTexture);Pt(ht,E);let Ct,J=E.mipmaps,I=E.isVideoTexture!==!0,rt=Zt.__version===void 0||xt===!0,dt=ut.dataReady,vt=O(E,bt);if(E.isDepthTexture)Yt=S(E.format===bs,E.type),rt&&(I?e.texStorage2D(n.TEXTURE_2D,1,Yt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Yt,bt.width,bt.height,0,Rt,$t,null));else if(E.isDataTexture)if(J.length>0){I&&rt&&e.texStorage2D(n.TEXTURE_2D,vt,Yt,J[0].width,J[0].height);for(let ft=0,st=J.length;ft<st;ft++)Ct=J[ft],I?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Yt,Ct.width,Ct.height,0,Rt,$t,Ct.data);E.generateMipmaps=!1}else I?(rt&&e.texStorage2D(n.TEXTURE_2D,vt,Yt,bt.width,bt.height),dt&&ct(E,bt,Rt,$t)):e.texImage2D(n.TEXTURE_2D,0,Yt,bt.width,bt.height,0,Rt,$t,bt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){I&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Yt,J[0].width,J[0].height,bt.depth);for(let ft=0,st=J.length;ft<st;ft++)if(Ct=J[ft],E.format!==Vi)if(Rt!==null)if(I){if(dt)if(E.layerUpdates.size>0){let yt=Zu(Ct.width,Ct.height,E.format,E.type);for(let Ht of E.layerUpdates){let Qt=Ct.data.subarray(Ht*yt/Ct.data.BYTES_PER_ELEMENT,(Ht+1)*yt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ht,Ct.width,Ct.height,1,Rt,Qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,bt.depth,Rt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Yt,Ct.width,Ct.height,bt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ct.width,Ct.height,bt.depth,Rt,$t,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Yt,Ct.width,Ct.height,bt.depth,0,Rt,$t,Ct.data)}else{I&&rt&&e.texStorage2D(n.TEXTURE_2D,vt,Yt,J[0].width,J[0].height);for(let ft=0,st=J.length;ft<st;ft++)Ct=J[ft],E.format!==Vi?Rt!==null?I?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Yt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ct.width,Ct.height,Rt,$t,Ct.data):e.texImage2D(n.TEXTURE_2D,ft,Yt,Ct.width,Ct.height,0,Rt,$t,Ct.data)}else if(E.isDataArrayTexture)if(I){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Yt,bt.width,bt.height,bt.depth),dt)if(E.layerUpdates.size>0){let ft=Zu(bt.width,bt.height,E.format,E.type);for(let st of E.layerUpdates){let yt=bt.data.subarray(st*ft/bt.data.BYTES_PER_ELEMENT,(st+1)*ft/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,bt.width,bt.height,1,Rt,$t,yt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Rt,$t,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,bt.width,bt.height,bt.depth,0,Rt,$t,bt.data);else if(E.isData3DTexture)I?(rt&&e.texStorage3D(n.TEXTURE_3D,vt,Yt,bt.width,bt.height,bt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Rt,$t,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,bt.width,bt.height,bt.depth,0,Rt,$t,bt.data);else if(E.isFramebufferTexture){if(rt)if(I)e.texStorage2D(n.TEXTURE_2D,vt,Yt,bt.width,bt.height);else{let ft=bt.width,st=bt.height;for(let yt=0;yt<vt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Yt,ft,st,0,Rt,$t,null),ft>>=1,st>>=1}}else if(J.length>0){if(I&&rt){let ft=ke(J[0]);e.texStorage2D(n.TEXTURE_2D,vt,Yt,ft.width,ft.height)}for(let ft=0,st=J.length;ft<st;ft++)Ct=J[ft],I?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Rt,$t,Ct):e.texImage2D(n.TEXTURE_2D,ft,Yt,Rt,$t,Ct);E.generateMipmaps=!1}else if(I){if(rt){let ft=ke(bt);e.texStorage2D(n.TEXTURE_2D,vt,Yt,ft.width,ft.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,$t,bt)}else e.texImage2D(n.TEXTURE_2D,0,Yt,Rt,$t,bt);y(E)&&g(ht),Zt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function nt(N,E,et){if(E.image.length!==6)return;let ht=Dt(N,E),xt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+et);let ut=r.get(xt);if(xt.version!==ut.__version||ht===!0){e.activeTexture(n.TEXTURE0+et);let Zt=we.getPrimaries(we.workingColorSpace),Tt=E.colorSpace===Nn?null:we.getPrimaries(E.colorSpace),Gt=E.colorSpace===Nn||Zt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let st=0;st<6;st++)!Wt&&!bt?Rt[st]=T(E.image[st],!0,o.maxCubemapSize):Rt[st]=bt?E.image[st].image:E.image[st],Rt[st]=Ve(E,Rt[st]);let $t=Rt[0],Yt=a.convert(E.format,E.colorSpace),Ct=a.convert(E.type),J=R(E.internalFormat,Yt,Ct,E.colorSpace),I=E.isVideoTexture!==!0,rt=ut.__version===void 0||ht===!0,dt=xt.dataReady,vt=O(E,$t);Pt(n.TEXTURE_CUBE_MAP,E);let ft;if(Wt){I&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,J,$t.width,$t.height);for(let st=0;st<6;st++){ft=Rt[st].mipmaps;for(let yt=0;yt<ft.length;yt++){let Ht=ft[yt];E.format!==Vi?Yt!==null?I?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,Ht.width,Ht.height,Yt,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,J,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,Ht.width,Ht.height,Yt,Ct,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,J,Ht.width,Ht.height,0,Yt,Ct,Ht.data)}}}else{if(ft=E.mipmaps,I&&rt){ft.length>0&&vt++;let st=ke(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,J,st.width,st.height)}for(let st=0;st<6;st++)if(bt){I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Rt[st].width,Rt[st].height,Yt,Ct,Rt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,J,Rt[st].width,Rt[st].height,0,Yt,Ct,Rt[st].data);for(let yt=0;yt<ft.length;yt++){let Qt=ft[yt].image[st].image;I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,Qt.width,Qt.height,Yt,Ct,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,J,Qt.width,Qt.height,0,Yt,Ct,Qt.data)}}else{I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Yt,Ct,Rt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,J,Yt,Ct,Rt[st]);for(let yt=0;yt<ft.length;yt++){let Ht=ft[yt];I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,Yt,Ct,Ht.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,J,Yt,Ct,Ht.image[st])}}}y(E)&&g(n.TEXTURE_CUBE_MAP),ut.__version=xt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function _t(N,E,et,ht,xt,ut){let Zt=a.convert(et.format,et.colorSpace),Tt=a.convert(et.type),Gt=R(et.internalFormat,Zt,Tt,et.colorSpace),Wt=r.get(E),bt=r.get(et);if(bt.__renderTarget=E,!Wt.__hasExternalTextures){let Rt=Math.max(1,E.width>>ut),$t=Math.max(1,E.height>>ut);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,ut,Gt,Rt,$t,E.depth,0,Zt,Tt,null):e.texImage2D(xt,ut,Gt,Rt,$t,0,Zt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),zt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,xt,bt.__webglTexture,0,fe(E)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,xt,bt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(N,E,et){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let ht=E.depthTexture,xt=ht&&ht.isDepthTexture?ht.type:null,ut=S(E.stencilBuffer,xt),Zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=fe(E);zt(E)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ut,E.width,E.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ut,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,N)}else{let ht=E.textures;for(let xt=0;xt<ht.length;xt++){let ut=ht[xt],Zt=a.convert(ut.format,ut.colorSpace),Tt=a.convert(ut.type),Gt=R(ut.internalFormat,Zt,Tt,ut.colorSpace),Wt=fe(E);et&&zt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Gt,E.width,E.height):zt(E)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,Gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=r.get(E.depthTexture);ht.__renderTarget=E,(!ht.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let xt=ht.__webglTexture,ut=fe(E);if(E.depthTexture.format===as)zt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0);else if(E.depthTexture.format===bs)zt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Jt(N){let E=r.get(N),et=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ht=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let xt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",xt)};ht.addEventListener("dispose",xt),E.__depthDisposeCallback=xt}E.__boundDepthTexture=ht}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let ht=N.texture.mipmaps;ht&&ht.length>0?Et(E.__webglFramebuffer[0],N):Et(E.__webglFramebuffer,N)}else if(et){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=n.createRenderbuffer(),At(E.__webglDepthbuffer[ht],N,!1);else{let xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ut)}}else{let ht=N.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),At(E.__webglDepthbuffer,N,!1);else{let xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ut)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(N,E,et){let ht=r.get(N);E!==void 0&&_t(ht.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Jt(N)}function V(N){let E=N.texture,et=r.get(N),ht=r.get(E);N.addEventListener("dispose",k);let xt=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Zt=xt.length>1;if(Zt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=E.version,c.memory.textures++),ut){et.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Tt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)et.__webglFramebuffer[Tt][Gt]=n.createFramebuffer()}else et.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)et.__webglFramebuffer[Tt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=r.get(xt[Tt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),c.memory.textures++)}if(N.samples>0&&zt(N)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Tt=0;Tt<xt.length;Tt++){let Gt=xt[Tt];et.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt]);let Wt=a.convert(Gt.format,Gt.colorSpace),bt=a.convert(Gt.type),Rt=R(Gt.internalFormat,Wt,bt,Gt.colorSpace,N.isXRRenderTarget===!0),$t=fe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Rt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),At(et.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)_t(et.__webglFramebuffer[Tt][Gt],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Gt);else _t(et.__webglFramebuffer[Tt],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);y(E)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=xt[Tt],bt=r.get(Wt),Rt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Rt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,bt.__webglTexture),Pt(Rt,Wt),_t(et.__webglFramebuffer,N,Wt,n.COLOR_ATTACHMENT0+Tt,Rt,0),y(Wt)&&g(Rt)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ht.__webglTexture),Pt(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)_t(et.__webglFramebuffer[Gt],N,E,n.COLOR_ATTACHMENT0,Tt,Gt);else _t(et.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,Tt,0);y(E)&&g(Tt),e.unbindTexture()}N.depthBuffer&&Jt(N)}function se(N){let E=N.textures;for(let et=0,ht=E.length;et<ht;et++){let xt=E[et];if(y(xt)){let ut=D(N),Zt=r.get(xt).__webglTexture;e.bindTexture(ut,Zt),g(ut),e.unbindTexture()}}}let Nt=[],jt=[];function Bt(N){if(N.samples>0){if(zt(N)===!1){let E=N.textures,et=N.width,ht=N.height,xt=n.COLOR_BUFFER_BIT,ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=r.get(N),Tt=E.length>1;if(Tt)for(let Wt=0;Wt<E.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Gt=N.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let bt=r.get(E[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,et,ht,0,0,et,ht,xt,n.NEAREST),d===!0&&(Nt.length=0,jt.length=0,Nt.push(n.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Nt.push(ut),jt.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,jt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Wt=0;Wt<E.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let bt=r.get(E[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function fe(N){return Math.min(o.maxSamples,N.samples)}function zt(N){let E=r.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(N){let E=c.render.frame;p.get(N)!==E&&(p.set(N,E),N.update())}function Ve(N,E){let et=N.colorSpace,ht=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||et!==Ar&&et!==Nn&&(we.getTransfer(et)===Ee?(ht!==Vi||xt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=de,this.setupRenderTarget=V,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=zt}function Bb(n,t){function e(r,o=Nn){let a,c=we.getTransfer(o);if(r===Qi)return n.UNSIGNED_BYTE;if(r===ul)return n.UNSIGNED_SHORT_4_4_4_4;if(r===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ru)return n.BYTE;if(r===Lu)return n.SHORT;if(r===_s)return n.UNSIGNED_SHORT;if(r===cl)return n.INT;if(r===ar)return n.UNSIGNED_INT;if(r===fn)return n.FLOAT;if(r===vs)return n.HALF_FLOAT;if(r===Uu)return n.ALPHA;if(r===Ou)return n.RGB;if(r===Vi)return n.RGBA;if(r===as)return n.DEPTH_COMPONENT;if(r===bs)return n.DEPTH_STENCIL;if(r===ku)return n.RED;if(r===dl)return n.RED_INTEGER;if(r===Fu)return n.RG;if(r===fl)return n.RG_INTEGER;if(r===pl)return n.RGBA_INTEGER;if(r===So||r===To||r===Ao||r===Eo)if(c===Ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===So)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===So)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Eo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ml||r===gl||r===xl||r===_l)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ml)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_l)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vl||r===yl||r===bl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===vl||r===yl)return c===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===bl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===wl||r===Ml||r===Sl||r===Tl||r===Al||r===El||r===Cl||r===Pl||r===Rl||r===Ll||r===Il||r===Dl||r===Ul||r===Ol)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===wl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ml)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Sl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Tl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Al)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===El)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ll)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Il)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ul)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ol)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kl||r===Fl||r===Nl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===kl)return c===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bl||r===zl||r===Hl||r===Vl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Bl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===zl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ys?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new $i({vertexShader:zb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ei(new Pr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends un{constructor(t,e){super();let r=this,o=null,a=1,c=null,u="local-floor",d=1,h=null,p=null,m=null,x=null,_=null,b=null,T=typeof XRWebGLBinding<"u",y=new sh,g={},D=e.getContextAttributes(),R=null,S=null,O=[],U=[],k=new ae,G=null,M=new wi;M.viewport=new Ze;let w=new wi;w.viewport=new Ze;let C=[M,w],z=new ja,Z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=O[X];return nt===void 0&&(nt=new ps,O[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=O[X];return nt===void 0&&(nt=new ps,O[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=O[X];return nt===void 0&&(nt=new ps,O[X]=nt),nt.getHandSpace()};function W(X){let nt=U.indexOf(X.inputSource);if(nt===-1)return;let _t=O[nt];_t!==void 0&&(_t.update(X.inputSource,X.frame,h||c),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){o.removeEventListener("select",W),o.removeEventListener("selectstart",W),o.removeEventListener("selectend",W),o.removeEventListener("squeeze",W),o.removeEventListener("squeezestart",W),o.removeEventListener("squeezeend",W),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",j);for(let X=0;X<O.length;X++){let nt=U[X];nt!==null&&(U[X]=null,O[X].disconnect(nt))}Z=null,B=null,y.reset();for(let X in g)delete g[X];t.setRenderTarget(R),_=null,x=null,m=null,o=null,S=null,ct.stop(),r.isPresenting=!1,t.setPixelRatio(G),t.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(o,e)),m},this.getFrame=function(){return b},this.getSession=function(){return o},this.setSession=async function(X){if(o=X,o!==null){if(R=t.getRenderTarget(),o.addEventListener("select",W),o.addEventListener("selectstart",W),o.addEventListener("selectend",W),o.addEventListener("squeeze",W),o.addEventListener("squeezestart",W),o.addEventListener("squeezeend",W),o.addEventListener("end",F),o.addEventListener("inputsourceschange",j),D.xrCompatible!==!0&&await e.makeXRCompatible(),G=t.getPixelRatio(),t.getSize(k),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,At=null,Et=null;D.depth&&(Et=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=D.stencil?bs:as,At=D.stencil?ys:ar);let Jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:a};m=this.getBinding(),x=m.createProjectionLayer(Jt),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),S=new hn(x.textureWidth,x.textureHeight,{format:Vi,type:Qi,depthTexture:new co(x.textureWidth,x.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{let _t={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(o,e,_t),o.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),S=new hn(_.framebufferWidth,_.framebufferHeight,{format:Vi,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(u),ct.setContext(o),ct.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(X){for(let nt=0;nt<X.removed.length;nt++){let _t=X.removed[nt],At=U.indexOf(_t);At>=0&&(U[At]=null,O[At].disconnect(_t))}for(let nt=0;nt<X.added.length;nt++){let _t=X.added[nt],At=U.indexOf(_t);if(At===-1){for(let Jt=0;Jt<O.length;Jt++)if(Jt>=U.length){U.push(_t),At=Jt;break}else if(U[Jt]===null){U[Jt]=_t,At=Jt;break}if(At===-1)break}let Et=O[At];Et&&Et.connect(_t)}}let H=new it,Q=new it;function mt(X,nt,_t){H.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(_t.matrixWorld);let At=H.distanceTo(Q),Et=nt.projectionMatrix.elements,Jt=_t.projectionMatrix.elements,de=Et[14]/(Et[10]-1),V=Et[14]/(Et[10]+1),se=(Et[9]+1)/Et[5],Nt=(Et[9]-1)/Et[5],jt=(Et[8]-1)/Et[0],Bt=(Jt[8]+1)/Jt[0],fe=de*jt,zt=de*Bt,le=At/(-jt+Bt),Ve=le*-jt;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let ke=de+le,N=V+le,E=fe-Ve,et=zt+(At-Ve),ht=se*V/N*ke,xt=Nt*V/N*ke;X.projectionMatrix.makePerspective(E,et,ht,xt,ke,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(o===null)return;let nt=X.near,_t=X.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(_t=y.depthFar)),z.near=w.near=M.near=nt,z.far=w.far=M.far=_t,(Z!==z.near||B!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),Z=z.near,B=z.far),z.layers.mask=X.layers.mask|6,M.layers.mask=z.layers.mask&3,w.layers.mask=z.layers.mask&5;let At=X.parent,Et=z.cameras;wt(z,At);for(let Jt=0;Jt<Et.length;Jt++)wt(Et[Jt],At);Et.length===2?mt(z,M,w):z.projectionMatrix.copy(M.projectionMatrix),Pt(X,z,At)};function Pt(X,nt,_t){_t===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ls*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&_===null))return d},this.setFoveation=function(X){d=X,x!==null&&(x.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(X){return g[X]};let Dt=null;function St(X,nt){if(p=nt.getViewerPose(h||c),b=nt,p!==null){let _t=p.views;_!==null&&(t.setRenderTargetFramebuffer(S,_.framebuffer),t.setRenderTarget(S));let At=!1;_t.length!==z.cameras.length&&(z.cameras.length=0,At=!0);for(let V=0;V<_t.length;V++){let se=_t[V],Nt=null;if(_!==null)Nt=_.getViewport(se);else{let Bt=m.getViewSubImage(x,se);Nt=Bt.viewport,V===0&&(t.setRenderTargetTextures(S,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(S))}let jt=C[V];jt===void 0&&(jt=new wi,jt.layers.enable(V),jt.viewport=new Ze,C[V]=jt),jt.matrix.fromArray(se.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(se.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),V===0&&(z.matrix.copy(jt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),At===!0&&z.cameras.push(jt)}let Et=o.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){m=r.getBinding();let V=m.getDepthInformation(_t[0]);V&&V.isValid&&V.texture&&y.init(V,o.renderState)}if(Et&&Et.includes("camera-access")&&T){t.state.unbindTexture(),m=r.getBinding();for(let V=0;V<_t.length;V++){let se=_t[V].camera;if(se){let Nt=g[se];Nt||(Nt=new uo,g[se]=Nt);let jt=m.getCameraImage(se);Nt.sourceTexture=jt}}}}for(let _t=0;_t<O.length;_t++){let At=U[_t],Et=O[_t];At!==null&&Et!==void 0&&Et.update(At,nt,h||c)}Dt&&Dt(X,nt),nt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:nt}),b=null}let ct=new bm;ct.setAnimationLoop(St),this.setAnimationLoop=function(X){Dt=X},this.dispose=function(){}}},kr=new Hi,Vb=new ze;function Gb(n,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,Gu(n)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function o(y,g,D,R,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(y,g):g.isMeshToonMaterial?(a(y,g),m(y,g)):g.isMeshPhongMaterial?(a(y,g),p(y,g)):g.isMeshStandardMaterial?(a(y,g),x(y,g),g.isMeshPhysicalMaterial&&_(y,g,S)):g.isMeshMatcapMaterial?(a(y,g),b(y,g)):g.isMeshDepthMaterial?a(y,g):g.isMeshDistanceMaterial?(a(y,g),T(y,g)):g.isMeshNormalMaterial?a(y,g):g.isLineBasicMaterial?(c(y,g),g.isLineDashedMaterial&&u(y,g)):g.isPointsMaterial?d(y,g,D,R):g.isSpriteMaterial?h(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===yi&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===yi&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let D=t.get(g),R=D.envMap,S=D.envMapRotation;R&&(y.envMap.value=R,kr.copy(S),kr.x*=-1,kr.y*=-1,kr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),y.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(kr)),y.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function u(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function d(y,g,D,R){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*D,y.scale.value=R*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,D){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yi&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){let D=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Wb(n,t,e,r){let o={},a={},c=[],u=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(D,R){let S=R.program;r.uniformBlockBinding(D,S)}function h(D,R){let S=o[D.id];S===void 0&&(b(D),S=p(D),o[D.id]=S,D.addEventListener("dispose",y));let O=R.program;r.updateUBOMapping(D,O);let U=t.render.frame;a[D.id]!==U&&(x(D),a[D.id]=U)}function p(D){let R=m();D.__bindingPointIndex=R;let S=n.createBuffer(),O=D.__size,U=D.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,O,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,S),S}function m(){for(let D=0;D<u;D++)if(c.indexOf(D)===-1)return c.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(D){let R=o[D.id],S=D.uniforms,O=D.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let U=0,k=S.length;U<k;U++){let G=Array.isArray(S[U])?S[U]:[S[U]];for(let M=0,w=G.length;M<w;M++){let C=G[M];if(_(C,U,M,O)===!0){let z=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],B=0;for(let W=0;W<Z.length;W++){let F=Z[W],j=T(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,z+B,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(D,R,S,O){let U=D.value,k=R+"_"+S;if(O[k]===void 0)return typeof U=="number"||typeof U=="boolean"?O[k]=U:O[k]=U.clone(),!0;{let G=O[k];if(typeof U=="number"||typeof U=="boolean"){if(G!==U)return O[k]=U,!0}else if(G.equals(U)===!1)return G.copy(U),!0}return!1}function b(D){let R=D.uniforms,S=0,O=16;for(let k=0,G=R.length;k<G;k++){let M=Array.isArray(R[k])?R[k]:[R[k]];for(let w=0,C=M.length;w<C;w++){let z=M[w],Z=Array.isArray(z.value)?z.value:[z.value];for(let B=0,W=Z.length;B<W;B++){let F=Z[B],j=T(F),H=S%O,Q=H%j.boundary,mt=H+Q;S+=Q,mt!==0&&O-mt<j.storage&&(S+=O-mt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=j.storage}}}let U=S%O;return U>0&&(S+=O-U),D.__size=S,D.__cache={},this}function T(D){let R={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(R.boundary=4,R.storage=4):D.isVector2?(R.boundary=8,R.storage=8):D.isVector3||D.isColor?(R.boundary=16,R.storage=12):D.isVector4?(R.boundary=16,R.storage=16):D.isMatrix3?(R.boundary=48,R.storage=48):D.isMatrix4?(R.boundary=64,R.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),R}function y(D){let R=D.target;R.removeEventListener("dispose",y);let S=c.indexOf(R.__bindingPointIndex);c.splice(S,1),n.deleteBuffer(o[R.id]),delete o[R.id],delete a[R.id]}function g(){for(let D in o)n.deleteBuffer(o[D]);c=[],o={},a={}}return{bind:d,update:h,dispose:g}}var Yl=class{constructor(t={}){let{canvas:e=Gp(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=c;let b=new Uint32Array(4),T=new Int32Array(4),y=null,g=null,D=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,O=!1;this._outputColorSpace=vi;let U=0,k=0,G=null,M=-1,w=null,C=new Ze,z=new Ze,Z=null,B=new ge(0),W=0,F=e.width,j=e.height,H=1,Q=null,mt=null,wt=new Ze(0,0,F,j),Pt=new Ze(0,0,F,j),Dt=!1,St=new ms,ct=!1,X=!1,nt=new ze,_t=new it,At=new Ze,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function de(){return G===null?H:1}let V=r;function se(P,Y){return e.getContext(P,Y)}try{let P={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),V===null){let Y="webgl2";if(V=se(Y,P),V===null)throw se(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Nt,jt,Bt,fe,zt,le,Ve,ke,N,E,et,ht,xt,ut,Zt,Tt,Gt,Wt,bt,Rt,$t,Yt,Ct,J;function I(){Nt=new ly(V),Nt.init(),Yt=new Bb(V,Nt),jt=new ey(V,Nt,t,Yt),Bt=new Fb(V,Nt),jt.reversedDepthBuffer&&x&&Bt.buffers.depth.setReversed(!0),fe=new hy(V),zt=new Sb,le=new Nb(V,Nt,Bt,zt,jt,Yt,fe),Ve=new ny(S),ke=new ay(S),N=new x_(V),Ct=new Qv(V,N),E=new cy(V,N,fe,Ct),et=new fy(V,E,N,fe),bt=new dy(V,jt,le),Tt=new iy(zt),ht=new Mb(S,Ve,ke,Nt,jt,Ct,Tt),xt=new Gb(S,zt),ut=new Ab,Zt=new Ib(Nt),Wt=new $v(S,Ve,ke,Bt,et,_,d),Gt=new Ob(S,et,jt),J=new Wb(V,fe,jt,Bt),Rt=new ty(V,Nt,fe),$t=new uy(V,Nt,fe),fe.programs=ht.programs,S.capabilities=jt,S.extensions=Nt,S.properties=zt,S.renderLists=ut,S.shadowMap=Gt,S.state=Bt,S.info=fe}I();let rt=new oh(S,V);this.xr=rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(F,j,!1))},this.getSize=function(P){return P.set(F,j)},this.setSize=function(P,Y,at=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,j=Y,e.width=Math.floor(P*H),e.height=Math.floor(Y*H),at===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(F*H,j*H).floor()},this.setDrawingBufferSize=function(P,Y,at){F=P,j=Y,H=at,e.width=Math.floor(P*at),e.height=Math.floor(Y*at),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(wt)},this.setViewport=function(P,Y,at,lt){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,Y,at,lt),Bt.viewport(C.copy(wt).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(Pt)},this.setScissor=function(P,Y,at,lt){P.isVector4?Pt.set(P.x,P.y,P.z,P.w):Pt.set(P,Y,at,lt),Bt.scissor(z.copy(Pt).multiplyScalar(H).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){Bt.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){mt=P},this.getClearColor=function(P){return P.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,at=!0){let lt=0;if(P){let K=!1;if(G!==null){let Mt=G.texture.format;K=Mt===pl||Mt===fl||Mt===dl}if(K){let Mt=G.texture.type,It=Mt===Qi||Mt===ar||Mt===_s||Mt===ys||Mt===ul||Mt===hl,Vt=Wt.getClearColor(),Ut=Wt.getClearAlpha(),ie=Vt.r,re=Vt.g,Kt=Vt.b;It?(b[0]=ie,b[1]=re,b[2]=Kt,b[3]=Ut,V.clearBufferuiv(V.COLOR,0,b)):(T[0]=ie,T[1]=re,T[2]=Kt,T[3]=Ut,V.clearBufferiv(V.COLOR,0,T))}else lt|=V.COLOR_BUFFER_BIT}Y&&(lt|=V.DEPTH_BUFFER_BIT),at&&(lt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Wt.dispose(),ut.dispose(),Zt.dispose(),zt.dispose(),Ve.dispose(),ke.dispose(),et.dispose(),Ct.dispose(),J.dispose(),ht.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Qe),rt.removeEventListener("sessionend",rn),Ge.stop()};function dt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let P=fe.autoReset,Y=Gt.enabled,at=Gt.autoUpdate,lt=Gt.needsUpdate,K=Gt.type;I(),fe.autoReset=P,Gt.enabled=Y,Gt.autoUpdate=at,Gt.needsUpdate=lt,Gt.type=K}function ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function st(P){let Y=P.target;Y.removeEventListener("dispose",st),yt(Y)}function yt(P){Ht(P),zt.remove(P)}function Ht(P){let Y=zt.get(P).programs;Y!==void 0&&(Y.forEach(function(at){ht.releaseProgram(at)}),P.isShaderMaterial&&ht.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,at,lt,K,Mt){Y===null&&(Y=Et);let It=K.isMesh&&K.matrixWorld.determinant()<0,Vt=Zo(P,Y,at,lt,K);Bt.setMaterial(lt,It);let Ut=at.index,ie=1;if(lt.wireframe===!0){if(Ut=E.getWireframeAttribute(at),Ut===void 0)return;ie=2}let re=at.drawRange,Kt=at.attributes.position,kt=re.start*ie,ne=(re.start+re.count)*ie;Mt!==null&&(kt=Math.max(kt,Mt.start*ie),ne=Math.min(ne,(Mt.start+Mt.count)*ie)),Ut!==null?(kt=Math.max(kt,0),ne=Math.min(ne,Ut.count)):Kt!=null&&(kt=Math.max(kt,0),ne=Math.min(ne,Kt.count));let Le=ne-kt;if(Le<0||Le===1/0)return;Ct.setup(K,lt,Vt,at,Ut);let Se,ve=Rt;if(Ut!==null&&(Se=N.get(Ut),ve=$t,ve.setIndex(Se)),K.isMesh)lt.wireframe===!0?(Bt.setLineWidth(lt.wireframeLinewidth*de()),ve.setMode(V.LINES)):ve.setMode(V.TRIANGLES);else if(K.isLine){let te=lt.linewidth;te===void 0&&(te=1),Bt.setLineWidth(te*de()),K.isLineSegments?ve.setMode(V.LINES):K.isLineLoop?ve.setMode(V.LINE_LOOP):ve.setMode(V.LINE_STRIP)}else K.isPoints?ve.setMode(V.POINTS):K.isSprite&&ve.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let te=K._multiDrawStarts,qt=K._multiDrawCounts,ee=K._multiDrawCount,ci=Ut?N.get(Ut).bytesPerElement:1,Gi=zt.get(lt).currentProgram.getUniforms();for(let Ue=0;Ue<ee;Ue++)Gi.setValue(V,"_gl_DrawID",Ue),ve.render(te[Ue]/ci,qt[Ue])}else if(K.isInstancedMesh)ve.renderInstances(kt,Le,K.count);else if(at.isInstancedBufferGeometry){let te=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,qt=Math.min(at.instanceCount,te);ve.renderInstances(kt,Le,qt)}else ve.render(kt,Le)};function Qt(P,Y,at){P.transparent===!0&&P.side===hi&&P.forceSinglePass===!1?(P.side=yi,P.needsUpdate=!0,Xe(P,Y,at),P.side=Dn,P.needsUpdate=!0,Xe(P,Y,at),P.side=hi):Xe(P,Y,at)}this.compile=function(P,Y,at=null){at===null&&(at=P),g=Zt.get(at),g.init(Y),R.push(g),at.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),P!==at&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let lt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let Vt=Mt[It];Qt(Vt,at,K),lt.add(Vt)}else Qt(Mt,at,K),lt.add(Mt)}),g=R.pop(),lt},this.compileAsync=function(P,Y,at=null){let lt=this.compile(P,Y,at);return new Promise(K=>{function Mt(){if(lt.forEach(function(It){zt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){K(P);return}setTimeout(Mt,10)}Nt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ce=null;function De(P){ce&&ce(P)}function Qe(){Ge.stop()}function rn(){Ge.start()}let Ge=new bm;Ge.setAnimationLoop(De),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(P){ce=P,rt.setAnimationLoop(P),P===null?Ge.stop():Ge.start()},rt.addEventListener("sessionstart",Qe),rt.addEventListener("sessionend",rn),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,Y,G),g=Zt.get(P,R.length),g.init(Y),R.push(g),nt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),St.setFromProjectionMatrix(nt,Ki,Y.reversedDepth),X=this.localClippingEnabled,ct=Tt.init(this.clippingPlanes,X),y=ut.get(P,D.length),y.init(),D.push(y),rt.enabled===!0&&rt.isPresenting===!0){let Mt=S.xr.getDepthSensingMesh();Mt!==null&&Xt(Mt,Y,-1/0,S.sortObjects)}Xt(P,Y,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(Q,mt),Jt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Jt&&Wt.addToRenderList(y,P),this.info.render.frame++,ct===!0&&Tt.beginShadows();let at=g.state.shadowsArray;Gt.render(at,P,Y),ct===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=y.opaque,K=y.transmissive;if(g.setupLights(),Y.isArrayCamera){let Mt=Y.cameras;if(K.length>0)for(let It=0,Vt=Mt.length;It<Vt;It++){let Ut=Mt[It];Hn(lt,K,P,Ut)}Jt&&Wt.render(P);for(let It=0,Vt=Mt.length;It<Vt;It++){let Ut=Mt[It];hr(y,P,Ut,Ut.viewport)}}else K.length>0&&Hn(lt,K,P,Y),Jt&&Wt.render(P),hr(y,P,Y);G!==null&&k===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),P.isScene===!0&&P.onAfterRender(S,P,Y),Ct.resetDefaultState(),M=-1,w=null,R.pop(),R.length>0?(g=R[R.length-1],ct===!0&&Tt.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?y=D[D.length-1]:y=null};function Xt(P,Y,at,lt){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||St.intersectsSprite(P)){lt&&At.setFromMatrixPosition(P.matrixWorld).applyMatrix4(nt);let It=et.update(P),Vt=P.material;Vt.visible&&y.push(P,It,Vt,at,At.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||St.intersectsObject(P))){let It=et.update(P),Vt=P.material;if(lt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),At.copy(P.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),At.copy(It.boundingSphere.center)),At.applyMatrix4(P.matrixWorld).applyMatrix4(nt)),Array.isArray(Vt)){let Ut=It.groups;for(let ie=0,re=Ut.length;ie<re;ie++){let Kt=Ut[ie],kt=Vt[Kt.materialIndex];kt&&kt.visible&&y.push(P,It,kt,at,At.z,Kt)}}else Vt.visible&&y.push(P,It,Vt,at,At.z,null)}}let Mt=P.children;for(let It=0,Vt=Mt.length;It<Vt;It++)Xt(Mt[It],Y,at,lt)}function hr(P,Y,at,lt){let K=P.opaque,Mt=P.transmissive,It=P.transparent;g.setupLightsView(at),ct===!0&&Tt.setGlobalState(S.clippingPlanes,at),lt&&Bt.viewport(C.copy(lt)),K.length>0&&sn(K,Y,at),Mt.length>0&&sn(Mt,Y,at),It.length>0&&sn(It,Y,at),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Hn(P,Y,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[lt.id]===void 0&&(g.state.transmissionRenderTarget[lt.id]=new hn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?vs:Qi,minFilter:or,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let Mt=g.state.transmissionRenderTarget[lt.id],It=lt.viewport||C;Mt.setSize(It.z*S.transmissionResolutionScale,It.w*S.transmissionResolutionScale);let Vt=S.getRenderTarget(),Ut=S.getActiveCubeFace(),ie=S.getActiveMipmapLevel();S.setRenderTarget(Mt),S.getClearColor(B),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),Jt&&Wt.render(at);let re=S.toneMapping;S.toneMapping=Fn;let Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),g.setupLightsView(lt),ct===!0&&Tt.setGlobalState(S.clippingPlanes,lt),sn(P,at,lt),le.updateMultisampleRenderTarget(Mt),le.updateRenderTargetMipmap(Mt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ne=0,Le=Y.length;ne<Le;ne++){let Se=Y[ne],ve=Se.object,te=Se.geometry,qt=Se.material,ee=Se.group;if(qt.side===hi&&ve.layers.test(lt.layers)){let ci=qt.side;qt.side=yi,qt.needsUpdate=!0,Vn(ve,at,lt,te,qt,ee),qt.side=ci,qt.needsUpdate=!0,kt=!0}}kt===!0&&(le.updateMultisampleRenderTarget(Mt),le.updateRenderTargetMipmap(Mt))}S.setRenderTarget(Vt,Ut,ie),S.setClearColor(B,W),Kt!==void 0&&(lt.viewport=Kt),S.toneMapping=re}function sn(P,Y,at){let lt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Mt=P.length;K<Mt;K++){let It=P[K],Vt=It.object,Ut=It.geometry,ie=It.group,re=It.material;re.allowOverride===!0&&lt!==null&&(re=lt),Vt.layers.test(at.layers)&&Vn(Vt,Y,at,Ut,re,ie)}}function Vn(P,Y,at,lt,K,Mt){P.onBeforeRender(S,Y,at,lt,K,Mt),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(S,Y,at,lt,P,Mt),K.transparent===!0&&K.side===hi&&K.forceSinglePass===!1?(K.side=yi,K.needsUpdate=!0,S.renderBufferDirect(at,Y,lt,K,P,Mt),K.side=Dn,K.needsUpdate=!0,S.renderBufferDirect(at,Y,lt,K,P,Mt),K.side=hi):S.renderBufferDirect(at,Y,lt,K,P,Mt),P.onAfterRender(S,Y,at,lt,K,Mt)}function Xe(P,Y,at){Y.isScene!==!0&&(Y=Et);let lt=zt.get(P),K=g.state.lights,Mt=g.state.shadowsArray,It=K.state.version,Vt=ht.getParameters(P,K.state,Mt,Y,at),Ut=ht.getProgramCacheKey(Vt),ie=lt.programs;lt.environment=P.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(P.isMeshStandardMaterial?ke:Ve).get(P.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,ie===void 0&&(P.addEventListener("dispose",st),ie=new Map,lt.programs=ie);let re=ie.get(Ut);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===It)return Ci(P,Vt),re}else Vt.uniforms=ht.getUniforms(P),P.onBeforeCompile(Vt,S),re=ht.acquireProgram(Vt,Ut),ie.set(Ut,re),lt.uniforms=Vt.uniforms;let Kt=lt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Kt.clippingPlanes=Tt.uniform),Ci(P,Vt),lt.needsLights=vc(P),lt.lightsStateVersion=It,lt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=re,lt.uniformsList=null,re}function on(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Ts.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ci(P,Y){let at=zt.get(P);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function Zo(P,Y,at,lt,K){Y.isScene!==!0&&(Y=Et),le.resetTextureUnits();let Mt=Y.fog,It=lt.isMeshStandardMaterial?Y.environment:null,Vt=G===null?S.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ar,Ut=(lt.isMeshStandardMaterial?ke:Ve).get(lt.envMap||It),ie=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,re=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!at.morphAttributes.position,kt=!!at.morphAttributes.normal,ne=!!at.morphAttributes.color,Le=Fn;lt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Le=S.toneMapping);let Se=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ve=Se!==void 0?Se.length:0,te=zt.get(lt),qt=g.state.lights;if(ct===!0&&(X===!0||P!==w)){let We=P===w&&lt.id===M;Tt.setState(lt,P,We)}let ee=!1;lt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==qt.state.version||te.outputColorSpace!==Vt||K.isBatchedMesh&&te.batching===!1||!K.isBatchedMesh&&te.batching===!0||K.isBatchedMesh&&te.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&te.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&te.instancing===!1||!K.isInstancedMesh&&te.instancing===!0||K.isSkinnedMesh&&te.skinning===!1||!K.isSkinnedMesh&&te.skinning===!0||K.isInstancedMesh&&te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&te.instancingMorph===!1&&K.morphTexture!==null||te.envMap!==Ut||lt.fog===!0&&te.fog!==Mt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Tt.numPlanes||te.numIntersection!==Tt.numIntersection)||te.vertexAlphas!==ie||te.vertexTangents!==re||te.morphTargets!==Kt||te.morphNormals!==kt||te.morphColors!==ne||te.toneMapping!==Le||te.morphTargetsCount!==ve)&&(ee=!0):(ee=!0,te.__version=lt.version);let ci=te.currentProgram;ee===!0&&(ci=Xe(lt,Y,K));let Gi=!1,Ue=!1,dr=!1,Pe=ci.getUniforms(),Ye=te.uniforms;if(Bt.useProgram(ci.program)&&(Gi=!0,Ue=!0,dr=!0),lt.id!==M&&(M=lt.id,Ue=!0),Gi||w!==P){Bt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pe.setValue(V,"projectionMatrix",P.projectionMatrix),Pe.setValue(V,"viewMatrix",P.matrixWorldInverse);let Je=Pe.map.cameraPosition;Je!==void 0&&Je.setValue(V,_t.setFromMatrixPosition(P.matrixWorld)),jt.logarithmicDepthBuffer&&Pe.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Pe.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Ue=!0,dr=!0)}if(K.isSkinnedMesh){Pe.setOptional(V,K,"bindMatrix"),Pe.setOptional(V,K,"bindMatrixInverse");let We=K.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Pe.setValue(V,"boneTexture",We.boneTexture,le))}K.isBatchedMesh&&(Pe.setOptional(V,K,"batchingTexture"),Pe.setValue(V,"batchingTexture",K._matricesTexture,le),Pe.setOptional(V,K,"batchingIdTexture"),Pe.setValue(V,"batchingIdTexture",K._indirectTexture,le),Pe.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&Pe.setValue(V,"batchingColorTexture",K._colorsTexture,le));let be=at.morphAttributes;if((be.position!==void 0||be.normal!==void 0||be.color!==void 0)&&bt.update(K,at,ci),(Ue||te.receiveShadow!==K.receiveShadow)&&(te.receiveShadow=K.receiveShadow,Pe.setValue(V,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ye.envMap.value=Ut,Ye.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Y.environment!==null&&(Ye.envMapIntensity.value=Y.environmentIntensity),Ue&&(Pe.setValue(V,"toneMappingExposure",S.toneMappingExposure),te.needsLights&&_c(Ye,dr),Mt&&lt.fog===!0&&xt.refreshFogUniforms(Ye,Mt),xt.refreshMaterialUniforms(Ye,lt,H,j,g.state.transmissionRenderTarget[P.id]),Ts.upload(V,on(te),Ye,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ts.upload(V,on(te),Ye,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Pe.setValue(V,"center",K.center),Pe.setValue(V,"modelViewMatrix",K.modelViewMatrix),Pe.setValue(V,"normalMatrix",K.normalMatrix),Pe.setValue(V,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let We=lt.uniformsGroups;for(let Je=0,bn=We.length;Je<bn;Je++){let Wi=We[Je];J.update(Wi,ci),J.bind(Wi,ci)}}return ci}function _c(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function vc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,Y,at){let lt=zt.get(P);lt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),zt.get(P.texture).__webglTexture=Y,zt.get(P.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let at=zt.get(P);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0};let yc=V.createFramebuffer();this.setRenderTarget=function(P,Y=0,at=0){G=P,U=Y,k=at;let lt=!0,K=null,Mt=!1,It=!1;if(P){let Ut=zt.get(P);if(Ut.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(V.FRAMEBUFFER,null),lt=!1;else if(Ut.__webglFramebuffer===void 0)le.setupRenderTarget(P);else if(Ut.__hasExternalTextures)le.rebindTextures(P,zt.get(P.texture).__webglTexture,zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Kt=P.depthTexture;if(Ut.__boundDepthTexture!==Kt){if(Kt!==null&&zt.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(P)}}let ie=P.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(It=!0);let re=zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(re[Y])?K=re[Y][at]:K=re[Y],Mt=!0):P.samples>0&&le.useMultisampledRTT(P)===!1?K=zt.get(P).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[at]:K=re,C.copy(P.viewport),z.copy(P.scissor),Z=P.scissorTest}else C.copy(wt).multiplyScalar(H).floor(),z.copy(Pt).multiplyScalar(H).floor(),Z=Dt;if(at!==0&&(K=yc),Bt.bindFramebuffer(V.FRAMEBUFFER,K)&&lt&&Bt.drawBuffers(P,K),Bt.viewport(C),Bt.scissor(z),Bt.setScissorTest(Z),Mt){let Ut=zt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,at)}else if(It){let Ut=Y;for(let ie=0;ie<P.textures.length;ie++){let re=zt.get(P.textures[ie]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ie,re.__webglTexture,at,Ut)}}else if(P!==null&&at!==0){let Ut=zt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,at)}M=-1},this.readRenderTargetPixels=function(P,Y,at,lt,K,Mt,It,Vt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){Bt.bindFramebuffer(V.FRAMEBUFFER,Ut);try{let ie=P.textures[Vt],re=ie.format,Kt=ie.type;if(!jt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-lt&&at>=0&&at<=P.height-K&&(P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels(Y,at,lt,K,Yt.convert(re),Yt.convert(Kt),Mt))}finally{let ie=G!==null?zt.get(G).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(P,Y,at,lt,K,Mt,It,Vt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut)if(Y>=0&&Y<=P.width-lt&&at>=0&&at<=P.height-K){Bt.bindFramebuffer(V.FRAMEBUFFER,Ut);let ie=P.textures[Vt],re=ie.format,Kt=ie.type;if(!jt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Vt),V.readPixels(Y,at,lt,K,Yt.convert(re),Yt.convert(Kt),0);let ne=G!==null?zt.get(G).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,ne);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wp(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.deleteBuffer(kt),V.deleteSync(Le),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,at=0){let lt=Math.pow(2,-at),K=Math.floor(P.image.width*lt),Mt=Math.floor(P.image.height*lt),It=Y!==null?Y.x:0,Vt=Y!==null?Y.y:0;le.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,at,0,0,It,Vt,K,Mt),Bt.unbindTexture()};let bc=V.createFramebuffer(),Xo=V.createFramebuffer();this.copyTextureToTexture=function(P,Y,at=null,lt=null,K=0,Mt=null){Mt===null&&(K!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=K,K=0):Mt=0);let It,Vt,Ut,ie,re,Kt,kt,ne,Le,Se=P.isCompressedTexture?P.mipmaps[Mt]:P.image;if(at!==null)It=at.max.x-at.min.x,Vt=at.max.y-at.min.y,Ut=at.isBox3?at.max.z-at.min.z:1,ie=at.min.x,re=at.min.y,Kt=at.isBox3?at.min.z:0;else{let be=Math.pow(2,-K);It=Math.floor(Se.width*be),Vt=Math.floor(Se.height*be),P.isDataArrayTexture?Ut=Se.depth:P.isData3DTexture?Ut=Math.floor(Se.depth*be):Ut=1,ie=0,re=0,Kt=0}lt!==null?(kt=lt.x,ne=lt.y,Le=lt.z):(kt=0,ne=0,Le=0);let ve=Yt.convert(Y.format),te=Yt.convert(Y.type),qt;Y.isData3DTexture?(le.setTexture3D(Y,0),qt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(le.setTexture2DArray(Y,0),qt=V.TEXTURE_2D_ARRAY):(le.setTexture2D(Y,0),qt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let ee=V.getParameter(V.UNPACK_ROW_LENGTH),ci=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Gi=V.getParameter(V.UNPACK_SKIP_PIXELS),Ue=V.getParameter(V.UNPACK_SKIP_ROWS),dr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Se.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ie),V.pixelStorei(V.UNPACK_SKIP_ROWS,re),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);let Pe=P.isDataArrayTexture||P.isData3DTexture,Ye=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let be=zt.get(P),We=zt.get(Y),Je=zt.get(be.__renderTarget),bn=zt.get(We.__renderTarget);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,Je.__webglFramebuffer),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Wi=0;Wi<Ut;Wi++)Pe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(P).__webglTexture,K,Kt+Wi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(Y).__webglTexture,Mt,Le+Wi)),V.blitFramebuffer(ie,re,It,Vt,kt,ne,It,Vt,V.DEPTH_BUFFER_BIT,V.NEAREST);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||zt.has(P)){let be=zt.get(P),We=zt.get(Y);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,bc),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xo);for(let Je=0;Je<Ut;Je++)Pe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,K,Kt+Je):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,K),Ye?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.__webglTexture,Mt,Le+Je):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,We.__webglTexture,Mt),K!==0?V.blitFramebuffer(ie,re,It,Vt,kt,ne,It,Vt,V.COLOR_BUFFER_BIT,V.NEAREST):Ye?V.copyTexSubImage3D(qt,Mt,kt,ne,Le+Je,ie,re,It,Vt):V.copyTexSubImage2D(qt,Mt,kt,ne,ie,re,It,Vt);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ye?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(qt,Mt,kt,ne,Le,It,Vt,Ut,ve,te,Se.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(qt,Mt,kt,ne,Le,It,Vt,Ut,ve,Se.data):V.texSubImage3D(qt,Mt,kt,ne,Le,It,Vt,Ut,ve,te,Se):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,kt,ne,It,Vt,ve,te,Se.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,kt,ne,Se.width,Se.height,ve,Se.data):V.texSubImage2D(V.TEXTURE_2D,Mt,kt,ne,It,Vt,ve,te,Se);V.pixelStorei(V.UNPACK_ROW_LENGTH,ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ci),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Gi),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,dr),Mt===0&&Y.generateMipmaps&&V.generateMipmap(qt),Bt.unbindTexture()},this.initRenderTarget=function(P){zt.get(P).__webglFramebuffer===void 0&&le.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?le.setTextureCube(P,0):P.isData3DTexture?le.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?le.setTexture2DArray(P,0):le.setTexture2D(P,0),Bt.unbindTexture()},this.resetState=function(){U=0,k=0,G=null,Bt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};function Am(n,t,e){let r=[],o=[],a=[],c=new Map,u=n.width;function d(m,x,_,b,T){c.has(b)||c.set(b,new ge(b).toArray());for(let y of[m,x,_])r.push(...y),o.push(...c.get(b));a.push(T)}n.items.forEach(({kind:m,x,y:_,spaces:b},T)=>{let y=t(x,_);function g(B,W,F){return[(x+B)/u-.5,y+F/u,(_+W)/u-.5]}function D(B,W,F,j){d(B,W,F,j,T)}function R(B,W,F,j,H){D(B,F,W,H),D(B,j,F,H)}function S(B,W,F,j,H){return[g(B-j/2,W-H/2,F),g(B+j/2,W-H/2,F),g(B+j/2,W+H/2,F),g(B-j/2,W+H/2,F)]}function O(B,W,F,j,H,Q,mt,wt=mt){let Pt=S(B,W,F,j,H),Dt=S(B,W,F+Q,j,H);for(let St=0;St<4;St++){let ct=(St+1)%4;R(Pt[St],Pt[ct],Dt[ct],Dt[St],mt)}R(...Dt,wt)}let{w:U,h:k}=ki[m];if(O(0,0,-1.35,U,k,1.6,"#74604e",e===T?"#fbdd45":m==="park"?"#566568":"#d4b594"),m==="park"){for(let B=0;B<b;B++){let W=(B-2)*2.7;O(W,-2.7,.3,2,4.6,1.05,"#3b4140",["#f2f1e7","#a0b4c7","#d07954","#263d54","#fbf8ef"][(T+B)%5]),O(W,-2.7,1.36,1.86,2.4,.54,"#213c42","#c3d1ce")}for(let B=0;B<6;B++)R(...S((B-2.5)*2.7,-2.7,.3,.1,5.9),"#fff8cc");return}let G=m==="water",M=m==="stage",w=G?3.3:M?6:3.1,C=e===T?"#fff06e":G?"#25e3ce":M?"#ff9560":"#fff1d5",z=G?"#126e73":M?"#bb4727":"#c88b5e";!M&&!G&&O(0,0,.24,7.5,6.7,2.65,"#ddc19b"),G&&O(0,0,.24,3,2.4,1.5,"#007f85","#acffff"),M&&O(0,0,.24,24,15,1.2,"#593a2b","#a87045");let Z=M?3:1;for(let B=0;B<Z;B++){let W=U/Z,F=(B+.5)*W-U/2,j=S(F,0,w,W,k),H=g(F,0,w+(M?5:G?1.3:3.3));if(j.forEach((Q,mt)=>{let wt=j[(mt+1)%4],Pt=Q.map((ct,X)=>(ct+wt[X])*.5);mt===0||mt===2?(D(Q,H,Pt,C),D(Pt,H,wt,C)):D(Q,H,wt,M?"#ffe5b8":C);let Dt=Q.slice(),St=wt.slice();Dt[1]-=.44/u,St[1]-=.44/u,R(Q,wt,St,Dt,z)}),G||M)for(let Q of[-1,1])for(let mt of[-1,1])O(F+Q*(W/2-.35),mt*(k/2-.35),.25,.32,.32,w,"#3e554f")}if(m==="tent"&&O(0,3.4,.26,2.5,.18,2.45,"#583d31"),M||G){let B=w+(G?3:8);O(0,0,w,.24,.24,B-w,"#293633"),D(g(0,0,B),g(0,0,B-1.4),g(3,0,B-.5),G?"#47faff":"#ff502c")}});let h=new Si;h.setAttribute("position",new ti(r,3)),h.setAttribute("color",new ti(o,3)),h.computeVertexNormals(),h.computeBoundingSphere();let p=new ei(h,new On({vertexColors:!0,side:hi,flatShading:!0}));return p.userData.items=a,p}function Em(n,t,e,r){let o=t.width;n.save(),n.scale(1/o,1/o),n.lineCap="round",n.lineWidth=2,n.strokeStyle="#fff5d3d9",n.beginPath();for(let[a,c,u,d]of t.paths)n.moveTo(a,c),n.lineTo(u,d);n.stroke();for(let[a,{kind:c,x:u,y:d}]of t.items.entries()){let h=ki[c],p=(c==="stage"?10:c==="park"?1:5)/e.y;n.fillStyle="#1d100b68",n.fillRect(u-h.w/2-p*e.x,d-h.h/2-p*e.z,h.w,h.h),n.fillStyle=h.color,n.fillRect(u-h.w/2,d-h.h/2,h.w,h.h),r===a&&(n.strokeStyle="#feff7d",n.strokeRect(u-h.w/2-1,d-h.h/2-1,h.w+2,h.h+2))}n.restore()}function Cm(n,t){let e=new Map,[r,o,a]=n.merc,c=0,u=[],d=0,h=!1,p=0,m="",x=0,_=0;function b(){if(!h)for(;d<8&&u.length;){let S=function(O){g.done||(g.done=!0,clearTimeout(R),d--,g.ok=O,g.error=!O,!h&&(O?_++:x++,p||(p=setTimeout(()=>{p=0,h||t(!_&&!d&&!u.length&&x>0)},120)),b()))},g=u.shift();if(g.img||g.error)continue;d++;let D=g.img=new Image;D.crossOrigin="anonymous";let R=setTimeout(()=>S(!1),12500);D.onload=()=>S(!0),D.onerror=()=>S(!1),D.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/"+g.key}}function T({u:g,v:D,w:R},S){let O=Math.max(7,Math.min(19,Math.floor(Math.log2(Math.min(9.7,S/256)/(R*a))))),U=2**O,k=1/(U*a),G=(r+g*a)*U,M=(o+D*a)*U,w=R/k,C=[O,Math.floor(G),Math.floor(M),Math.ceil(G+w),Math.ceil(M+w)].join();if(m===C)return;m=C,c=O;let z=[];for(let Z=Math.floor(M);Z<M+w;Z++)for(let B=Math.floor(G);B<G+w;B++){let W=O+"/"+Z+"/"+B,F=e.get(W)||{key:W,z:O,u:(B/U-r)/a,v:(Z/U-o)/a,w:k};e.delete(W),e.set(W,F),F.img||z.push(F)}for(z.sort((Z,B)=>Math.hypot(Z.u+k/2-g-R/2,Z.v+k/2-D-R/2)-Math.hypot(B.u+k/2-g-R/2,B.v+k/2-D-R/2)),u=z;e.size>235;)e.delete(e.keys().next().value);b()}function y(g,D,R){let S=R/D.w,O=0;for(let U of Array.from(e.values()).filter(k=>k.ok).sort((k,G)=>k.z-G.z)){let k=Math.round((U.u-D.u)*S),G=Math.round((U.v-D.v)*S),M=Math.round((U.u+U.w-D.u)*S),w=Math.round((U.v+U.w-D.v)*S);k>=R||G>=R||M<=0||w<=0||(g.drawImage(U.img,k,G,M-k,w-G),U.z===c&&O++)}return{visible:O,zoom:c,loading:d+u.length,missing:[...e.values()].some(U=>U.z===c&&U.error&&U.u<D.u+D.w&&U.v<D.v+D.w&&U.u+U.w>D.u&&U.v+U.w>D.v)}}return{view:T,paint:y,retry(){m="",x=0,_=0,e.clear()},dispose(){h=!0,e.clear(),u=[],clearTimeout(p)}}}function Pm(n){let t=new Path2D,e=n.n,r=n.z;function o(a,c,u){let d=Math.min(r[a],r[c],r[u]),h=Math.max(r[a],r[c],r[u]);for(let p=Math.floor(d/10)*10+10;p<=h;p+=10){let x=function(_,b){if(r[_]<p==r[b]<p)return;let T=(p-r[_])/(r[b]-r[_]),y=(_%e*(1-T)+b%e*T)/(e-1),g=(Math.floor(_/e)*(1-T)+Math.floor(b/e)*T)/(e-1);m?t.moveTo(y,g):t.lineTo(y,g),m=!1},m=!0;x(a,c),x(c,u),x(u,a)}}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){let u=a*e+c;o(u,u+e,u+1),o(u+e,u+e+1,u+1)}return t}function Rm(n,t,e){let r=[],o=[],a=[],c=[],u=new Path2D;function d(_,b){r.push(_.x-.5,0,_.y-.5),a.push((_.altitude-e)/n.width,b?4/n.width:-2/n.width),o.push(...b?[.91,.83,.66]:[.41,.32,.21])}for(let[_,b]of n.buildings.entries()){let T=r.length/3,y=Math.abs(b.reduce((S,[O,U],k)=>{let[G,M]=b[(k+1)%b.length];return S+O*M-G*U},0))*n.width**2/2,g=b[0];u.moveTo(...g);for(let S of b.slice(1))u.lineTo(...S);u.closePath();let D=b.map(([S,O])=>{let U=new ae(S,O);return U.altitude=t(n,S,O),U}),R=xs.triangulateShape(D,[]);if(R.length){for(let[S,O,U]of R)d(D[S],!0),d(D[U],!0),d(D[O],!0);xs.isClockWise(D)||D.reverse(),D.forEach((S,O)=>{let U=D[(O+1)%D.length];d(S,!0),d(U,!0),d(U,!1),d(S,!0),d(U,!1),d(S,!1)}),c.push({start:T,end:r.length/3,area:y,id:_})}}let h=new Si;h.setAttribute("position",new ti(r,3)),h.setAttribute("color",new ti(o,3));let p=new ei(h,new On({vertexColors:!0,side:hi,flatShading:!0}));function m(_){let b=h.attributes.position;for(let T=0;T<b.count;T++)b.setY(T,a[2*T]*_+a[2*T+1]);b.needsUpdate=!0,h.computeVertexNormals(),h.computeBoundingSphere()}function x(_){let b=new Set(n.sites[_].hits),T=h.attributes.color;for(let{id:y,start:g,end:D}of c){let R=b.has(y);for(let S=g;S<D;S++)a[2*S+1]>0?T.setXYZ(S,...R?[1,.47,.105]:[.9,.82,.69]):T.setXYZ(S,...R?[.38,.13,.036]:[.36,.28,.2])}T.needsUpdate=!0}return{mesh:p,scale:m,tint:x,shade:u}}var Lm={type:"change"},uh={type:"start"},Dm={type:"end"},Kl=new Er,Im=new Ni,qb=Math.cos(70*Hu.DEG2RAD),ri=new it,Ti=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,jl=class extends bo{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rr.ROTATE,MIDDLE:rr.DOLLY,RIGHT:rr.PAN},this.touches={ONE:sr.ROTATE,TWO:sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new zi,this._lastTargetPosition=new it,this._quat=new zi().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nr,this._sphericalDelta=new nr,this._scale=1,this._panOffset=new it,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new it,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xb.bind(this),this._onPointerDown=Zb.bind(this),this._onPointerUp=Yb.bind(this),this._onContextMenu=e1.bind(this),this._onMouseWheel=jb.bind(this),this._onKeyDown=$b.bind(this),this._onTouchStart=Qb.bind(this),this._onTouchMove=t1.bind(this),this._onMouseDown=Jb.bind(this),this._onMouseMove=Kb.bind(this),this._interceptControlDown=i1.bind(this),this._interceptControlUp=n1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lm),this.update(),this.state=Re.NONE}update(t=null){let e=this.object.position;ri.copy(e).sub(this.target),ri.applyQuaternion(this._quat),this._spherical.setFromVector3(ri),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Ti:r>Math.PI&&(r-=Ti),o<-Math.PI?o+=Ti:o>Math.PI&&(o-=Ti),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(ri.setFromSpherical(this._spherical),ri.applyQuaternion(this._quatInverse),e.copy(this.target).add(ri),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let u=ri.length();c=this._clampDistance(u*this._scale);let d=u-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){let u=new it(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;let h=new it(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(u),this.object.updateMatrixWorld(),c=ri.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<qb?this.object.lookAt(this.target):(Im.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(Im,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(Lm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ti/60*this.autoRotateSpeed*t:Ti/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ri.setFromMatrixColumn(e,0),ri.multiplyScalar(-t),this._panOffset.add(ri)}_panUp(t,e){this.screenSpacePanning===!0?ri.setFromMatrixColumn(e,1):(ri.setFromMatrixColumn(e,0),ri.crossVectors(this.object.up,ri)),ri.multiplyScalar(t),this._panOffset.add(ri)}_pan(t,e){let r=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;ri.copy(o).sub(this.target);let a=ri.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/r.clientHeight,this.object.matrix),this._panUp(2*e*a/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),o=t-r.left,a=e-r.top,c=r.width,u=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(r,o)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(r*r+o*o);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let r=this._getSecondPointerPosition(t),o=.5*(t.pageX+r.x),a=.5*(t.pageY+r.y);this._rotateEnd.set(o,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ae,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function Zb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Xb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Yb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dm),this.state=Re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Jb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Re.DOLLY;break;case rr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}break;case rr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(uh)}function Kb(n){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function jb(n){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(n.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Dm))}function $b(n){this.enabled!==!1&&this._handleKeyDown(n)}function Qb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case sr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Re.TOUCH_ROTATE;break;case sr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Re.TOUCH_DOLLY_PAN;break;case sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(uh)}function t1(n){switch(this._trackPointer(n),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Re.NONE}}function e1(n){this.enabled!==!1&&n.preventDefault()}function i1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ai=(n,t,e)=>Math.min(e,Math.max(t,n));function r1(n){return new Promise((t,e)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>t(r),r.onerror=e,r.src=n})}function hh(n){let t=document.createElement("canvas");return t.width=n,t.height=n,t}function tn(n,t,e,r=n.z){let o=n.n-1,a=Ai(t,0,1)*o,c=Ai(e,0,1)*o,u=Math.min(Math.floor(a),o-1),d=Math.min(Math.floor(c),o-1),h=a-u,p=c-d,m=d*n.n+u;return(r[m]*(1-h)+r[m+1]*h)*(1-p)+(r[m+n.n]*(1-h)+r[m+n.n+1]*h)*p}function s1(n){let t=n.n,e=n.width/(t-1),r=n.z;return r.map((o,a)=>{let c=a%t,u=Math.floor(a/t),d=c===0?0:1,h=c===t-1?0:1,p=u===0?0:1,m=u===t-1?0:1;return Math.atan(Math.hypot((r[a+h]-r[a-d])/(d+h),(r[a+t*m]-r[a-t*p])/(p+m))/e)*180/Math.PI})}var o1=["#124c56","#478673","#aebd84","#e6ce92","#df9b60","#b76144","#fff1d7"],a1=["#296657","#85ac82","#efdf99","#e8a662","#cf6247","#983c3a"];function l1(n){let t=hh(256),e=t.getContext("2d"),r=e.createLinearGradient(0,0,256,0);return n.forEach((o,a)=>r.addColorStop(a/(n.length-1),o)),e.fillStyle=r,e.fillRect(0,0,256,1),e.getImageData(0,0,256,1).data}function Um(n,t,e,r,o){let c=hh(1024),u=c.getContext("2d"),d=u.createImageData(1024,1024),h=l1(o);for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){let x=4*(m+1024*p),_=tn(n,m/1024,p/1024,t),b=4*Ai(Math.round((_-e)*255/(r-e||1)),0,255);d.data[x]=h[b],d.data[x+1]=h[b+1],d.data[x+2]=h[b+2],d.data[x+3]=255}return u.putImageData(d,0,0),c}function $l(n,t,e){let r=t.z.reduce((J,I)=>Math.min(J,I),1/0),o=t.z.reduce((J,I)=>Math.max(J,I),-1/0),a=s1(t),c=t.n,u=o-r,d=(r+o)/2,h=new ao,p=new Lr(-1,1,1,-1,.001,30),m=document.createElement("canvas");m.className="model",m.tabIndex=0,m.setAttribute("aria-label","3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate."),n.append(m);let x=m.getContext("webgl2",{alpha:!0,antialias:!0}),_=x?new Yl({alpha:!0,antialias:!0,canvas:m,context:x}):null;_&&_.setPixelRatio(Math.min(window.devicePixelRatio,2));let b=new jl(p,m);b.enableDamping=!1,b.minZoom=1,b.zoomToCursor=!0,b.maxZoom=Math.min(160,t.width/95),b.maxPolarAngle=Math.PI*.38,b.minPolarAngle=.03,b.screenSpacePanning=!1,b.zoomSpeed=.85,b.panSpeed=.72;let T=1.45,y="satellite",g=e.active,D=!1,R=0,S=!1,O=hh(x&&n.clientWidth>700?2560:1792),U=O.getContext("2d",{willReadFrequently:!x}),k=new lo(O);k.colorSpace=vi,k.anisotropy=x?Math.min(8,_.capabilities.getMaxAnisotropy()):1;let G=new Pr(1,1,c-1,c-1);G.rotateX(-Math.PI/2);let M=new mo({map:k,roughness:1,side:hi}),w=new ei(G,M);h.add(w);let C=null,z=null,Z=-1;function B(){z&&(h.remove(z),z.geometry.dispose(),z.material.dispose(),z=null)}function W(){B(),C?.items?.length&&(z=Am(C,(J,I)=>(tn(t,J/t.width,I/t.width)-d)*T/t.width,Z),h.add(z))}let F=Rm(t,tn,d);h.add(F.mesh),F.tint(g);let j=!1,H,Q={u:0,v:0,w:1},mt,wt=!1,Pt=Cm(t,J=>{if(!(y!=="satellite"||D)){if(J){wt=!0,Ct("height");return}fe()}});function Dt(){let J=n.clientWidth,I=n.clientHeight,rt=2*p.right/p.zoom,dt=2*p.top/p.zoom,vt=b.getAzimuthalAngle(),ft=b.getPolarAngle(),st=Math.abs(Math.cos(vt)),yt=Math.abs(Math.sin(vt)),Ht=dt/Math.cos(ft)+Math.tan(ft)*u*T/t.width,Qt=Math.min(1,Math.max(rt*st+Ht*yt,rt*yt+Ht*st)*1.08),ce=Ai(.5+b.target.x-Qt/2,0,1-Qt),De=Ai(.5+b.target.z-Qt/2,0,1-Qt);return{u:ce,v:De,w:Qt}}function St(){D||(Q=Dt(),y==="satellite"&&Pt.view(Q,O.width),fe())}function ct(){let J=b.target,I=Ai(J.x,-.48,.48),rt=Ai(J.z,-.48,.48),dt=(tn(t,I+.5,rt+.5)-d)*T/t.width;p.position.x+=I-J.x,p.position.z+=rt-J.z,p.position.y+=dt-J.y,J.set(I,dt,rt),N(),clearTimeout(mt),mt=setTimeout(St,150)}let X=new Si,nt=new ei(X,new On({vertexColors:!0,side:hi,flatShading:!0}));h.add(nt);let _t=new vo(16774364,2.05);h.add(_t,new _o(16186623,16767933,1.7));let At=[];for(let J=0;J<c-1;J++)At.push(J);for(let J=0;J<c-1;J++)At.push(J*c+c-1);for(let J=c-1;J>0;J--)At.push((c-1)*c+J);for(let J=c-1;J>0;J--)At.push(J*c);let Et=new ti(new Float32Array(At.length*6*3),3),Jt=new ti(new Float32Array(At.length*6*3),3);X.setAttribute("position",Et),X.setAttribute("color",Jt);let de=t.sites.map((J,I)=>{let rt=document.createElement("button");return rt.className="flagPin flag"+I,rt.textContent=String.fromCharCode(65+I),rt.title="Select site "+rt.textContent,rt.onclick=()=>e.select(I),n.append(rt),rt}),V={height:Um(t,t.z,r,o,o1),slope:Um(t,a,0,25,a1)},se=null,Nt=[],jt=!1,Bt=null;function fe(){let J=O.width,I=U;I.clearRect(0,0,J,J);let rt=Q,dt=J/rt.w;if(k.repeat.set(1/rt.w,1/rt.w),k.offset.set(-rt.u/rt.w,1-(1-rt.v)/rt.w),I.imageSmoothingEnabled=y!=="cover",I.drawImage(V[y]||V.height,-rt.u*dt,-rt.v*dt,dt,dt),y==="satellite"){let st=Pt.paint(I,rt,J);e.legend(st.visible||!st.loading?"satellite":"loading",r,o,st.missing?"Partial imagery \xB7 elevation fills gaps":null,st)}if(I.save(),I.scale(dt,dt),I.translate(-rt.u,-rt.v),F.mesh.visible){let st=4/(_t.position.y*t.width);I.save(),I.translate(-_t.position.x*st,-_t.position.z*st),I.fillStyle="#1b140e75",I.fill(F.shade),I.restore()}j&&(H||=Pm(t),I.lineWidth=2/dt,I.strokeStyle=y==="satellite"?"#fff7d5a0":"#16392886",I.stroke(H)),C&&Em(I,C,_t.position,Z),I.scale(1/J,1/J);let vt=rt.w*1.35;function ft(st,yt,Ht,Qt,ce){I.save(),I.beginPath(),st.forEach(([De,Qe],rn)=>rn===0?I.moveTo(De*J,Qe*J):I.lineTo(De*J,Qe*J)),I.closePath(),I.lineJoin="round",I.fillStyle=yt+Ht,I.fill(),I.setLineDash(ce.map(De=>De*vt)),I.strokeStyle="#102925cc",I.lineWidth=(Qt+5)*vt,I.stroke(),I.lineWidth=Qt*vt,I.strokeStyle=yt,I.stroke(),I.restore()}for(let st of t.exclude)ft(st,"#ff9691","83",5,[14,10]);if(t.sites.slice(0,t.count??t.sites.length).forEach((st,yt)=>ft(st.points,t.count?["#c8edff",t.checked?"#ff9965":"#fff193","#c7ff67"][yt]:yt?"#7eefff":"#e2ff71",g===yt?"32":"17",yt===g?5.5:4,yt===g?[]:[22,14])),Nt.length){I.save(),I.beginPath(),Nt.forEach(([yt,Ht],Qt)=>Qt?I.lineTo(yt*J,Ht*J):I.moveTo(yt*J,Ht*J)),I.strokeStyle="#173c38",I.lineWidth=10*vt,I.stroke(),I.strokeStyle="#ffffff",I.lineWidth=4*vt,I.stroke();for(let[yt,Ht]of Nt)I.beginPath(),I.arc(yt*J,Ht*J,11*vt,0,Math.PI*2),I.fillStyle="#fff",I.fill(),I.strokeStyle="#15392d",I.lineWidth=4*vt,I.stroke();I.restore()}I.restore(),k.needsUpdate=!0,se=null,de.forEach((st,yt)=>st.classList.toggle("active",yt===g)),N()}function zt(J){return(t.z[J]-d)*T/t.width}function le(J){T=J,F.scale(T),W();let I=G.attributes.position;for(let dt=0;dt<t.z.length;dt++)I.setY(dt,zt(dt));I.needsUpdate=!0,G.computeVertexNormals(),G.computeBoundingSphere();let rt=(r-d)*T/t.width-.047;At.forEach((dt,vt)=>{let ft=At[(vt+1)%At.length];[dt,ft,dt,ft,ft,dt].forEach((st,yt)=>{let Ht=yt===2||yt===4||yt===5;Et.setXYZ(vt*6+yt,I.getX(st),Ht?rt:I.getY(st),I.getZ(st)),Jt.setXYZ(vt*6+yt,...Ht?[.115,.072,.044]:[.48,.328,.188])})}),Et.needsUpdate=!0,Jt.needsUpdate=!0,X.computeVertexNormals(),X.computeBoundingSphere(),ct(),N()}function Ve(J,I){let rt=(tn(t,J,I)-d)*T/t.width;return new it(J-.5,rt,I-.5).project(p)}function ke(){if(D)return;R=0,p.updateMatrixWorld();let J=Dt();(J.u<Q.u-.001||J.v<Q.v-.001||J.u+J.w>Q.u+Q.w+.001||J.v+J.w>Q.v+Q.w+.001)&&(Q={u:0,v:0,w:1},fe()),e.scale(t.width*p.right*2/p.zoom/n.clientWidth),_?_.render(h,p):(se||(se=U.getImageData(0,0,O.width,O.height)),c1(m,G,X,p,_t,se,Q,F.mesh,z)),de.forEach((dt,vt)=>{if(dt.hidden=!!C||vt>=(t.count??t.sites.length),dt.hidden)return;let ft=Ve(...t.sites[vt].center);dt.style.left=(ft.x+1)*50+"%",dt.style.top=(1-ft.y)*50+"%"});let I=new it(0,0,-1).project(p),rt=new it().project(p);e.bearing(Math.atan2((I.x-rt.x)*n.clientWidth,(I.y-rt.y)*n.clientHeight)*180/Math.PI)}function N(){!R&&!D&&(R=requestAnimationFrame(ke))}function E(){let J=n.clientWidth,I=n.clientHeight;if(!J||!I)return;if(_)_.setSize(J,I,!1);else{let dt=Math.min(1,1580/Math.max(J,I));m.width=Math.round(J*dt),m.height=Math.round(I*dt)}let rt=Math.max(.43,.53*I/J);p.top=rt,p.bottom=-rt,p.right=rt*J/I,p.left=-p.right,p.updateProjectionMatrix(),ct()}function et(J){let I=t.sites[g],rt=J==="focus",dt=J==="top",[vt,ft]=rt?I.center:[.5,.5],st=I.points.map(De=>De[0]),yt=I.points.map(De=>De[1]),Ht=rt?Math.max(Math.max(...st)-Math.min(...st),Math.max(...yt)-Math.min(...yt))*t.width:t.footprint,Qt=Math.min(2*p.right,2*p.top),ce=Math.max(rt?210:540,Ht*(rt?1.42:1.83));b.target.set(vt-.5,(tn(t,vt,ft)-d)*T/t.width,ft-.5),p.position.set(...dt?[0,3,.092]:J==="low"?[1.3,1.34,2.65]:[1.08,2.04,2.7]).add(b.target),p.zoom=J==="wide"?1.35:Ai(Qt*t.width/ce,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),ct(),St()}let ht=0;function xt(J=!0,I=!1){cancelAnimationFrame(ht);let dt=(I?[t.sites[g]]:t.sites.slice(0,t.count)).flatMap(Xe=>Xe.points),vt=Math.min(...dt.map(Xe=>Xe[0])),ft=Math.max(...dt.map(Xe=>Xe[0])),st=Math.min(...dt.map(Xe=>Xe[1])),yt=Math.max(...dt.map(Xe=>Xe[1])),Ht=(vt+ft)/2-.5,Qt=(st+yt)/2-.5,ce=b.target.clone(),De=p.position.clone().sub(ce),Qe=new it(-.69,2.42,2.7),rn=p.zoom,Ge=(ft-vt)*.99+(yt-st)*.25,Xt=((ft-vt)*.25+(yt-st)*.99)*.67+.012,hr=Math.min(2*p.right/(Ge*1.27),2*p.top/(Xt*1.52),b.maxZoom),Hn=performance.now(),sn=J&&!matchMedia("(prefers-reduced-motion: reduce)").matches?960:0;function Vn(Xe){let on=sn?Ai((Xe-Hn)/sn,0,1):1,Ci=on*on*(3-2*on);b.target.copy(ce).lerp(new it(Ht,0,Qt),Ci),p.position.copy(De).lerp(Qe,Ci).add(b.target),p.zoom=rn+(hr-rn)*Ci,p.updateProjectionMatrix(),b.update(),ct(),on<1?ht=requestAnimationFrame(Vn):St()}Vn(Hn)}b.addEventListener("start",()=>cancelAnimationFrame(ht));function ut(){t.count?xt(!1):et("home")}function Zt(J,I=0){let rt=new nr().setFromVector3(p.position.clone().sub(b.target));rt.theta+=J,rt.phi=Ai(rt.phi+I,b.minPolarAngle,b.maxPolarAngle),p.position.setFromSpherical(rt).add(b.target),b.update(),N()}function Tt(J){p.zoom=Ai(p.zoom*J,b.minZoom,b.maxZoom),p.updateProjectionMatrix(),ct()}function Gt(J){let I=J*Math.PI/180;_t.position.set(Math.sin(I),.87,-Math.cos(I)),fe()}let Wt=new ResizeObserver(E);Wt.observe(n),b.addEventListener("change",ct),b.addEventListener("start",()=>S=!0),b.addEventListener("end",()=>S=!1),m.onkeydown=J=>{let I={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.16],ArrowRight:[.16]}[J.key];I&&(J.preventDefault(),Zt(...I))};let bt=new yo;function Rt(J,I=!1){if(S||J.buttons||D)return;let rt=m.getBoundingClientRect();bt.setFromCamera({x:(J.clientX-rt.left)/rt.width*2-1,y:1-(J.clientY-rt.top)/rt.height*2},p);let dt=bt.intersectObject(w)[0];if(!dt)return e.hover();let{x:vt,y:ft}=dt.uv,[st,yt,Ht]=t.merc;if(e.hover(tn(t,vt,1-ft),tn(t,vt,1-ft,a),(st+vt*Ht)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(yt+(1-ft)*Ht))))*180/Math.PI),I&&!jt&&C){let Qt=z&&bt.intersectObject(z)[0];e.edit(vt*t.width,(1-ft)*t.width,Qt?z.userData.items[Qt.faceIndex]:-1);return}if(I&&jt){if(Nt.length===1&&Math.hypot(Nt[0][0]-vt,Nt[0][1]-(1-ft))*t.width<30){e.profile("Choose a point at least 30 m from the first.");return}if(Nt.push([vt,1-ft]),fe(),Nt.length===1){e.profile("Choose the second point.");return}jt=!1,m.classList.remove("tracing");let[Qt,ce]=Nt,De=Math.hypot(Qt[0]-ce[0],Qt[1]-ce[1])*t.width,Qe=Array.from({length:101},(rn,Ge)=>tn(t,Qt[0]+Ge/100*(ce[0]-Qt[0]),Qt[1]+Ge/100*(ce[1]-Qt[1])));e.profile({dist:De,z:Qe})}}let $t=0;m.onpointermove=J=>{J.timeStamp-$t>75&&($t=J.timeStamp,Rt(J))},m.onpointerleave=()=>e.hover(),m.addEventListener("pointerdown",J=>{Bt=[J.clientX,J.clientY]}),m.onclick=J=>Rt(J,!!Bt&&Math.hypot(J.clientX-Bt[0],J.clientY-Bt[1])<6);function Yt(J){Nt=[],jt=J,m.classList.toggle("tracing",J),fe(),e.profile(J?"Choose two points on the surface.":null)}async function Ct(J){if(y=J,J==="satellite"){wt&&(wt=!1,Pt.retry()),St();return}if(fe(),V[J]){e.legend(J,r,o,wt?"Imagery unavailable. Showing elevation.":null),wt=!1;return}e.legend("loading",r,o);try{J==="cover"&&(V[J]=await r1("data:image/png;base64,"+t.cover)),!D&&y===J&&(fe(),e.legend(y,r,o))}catch{!D&&y===J&&(y="height",fe(),e.legend(y,r,o,"Imagery unavailable. Showing elevation."))}}return E(),Gt(305),le(T),ut(),Ct("satellite"),{reset:ut,frameSites:xt,showPlan(J,I=-1){C=J,Z=I,W(),fe()},grade:(J,I)=>tn(t,J,I,a),inspectVenue(){if(!C?.items?.length)return;let J=C.items[Math.max(0,Z)],I=J.x/t.width,rt=J.y/t.width;b.target.set(I-.5,(tn(t,I,rt)-d)*T/t.width,rt-.5),p.position.set(.65,1.25,2.6).add(b.target),p.zoom=Ai(2*Math.min(p.right,p.top)*t.width/135,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),ct(),St()},preset:et,contours(J){j=J,fe()},buildings(J){F.mesh.visible=J,fe()},measure:Yt,rotate:Zt,zoom:Tt,exaggerate:le,lighting:Gt,changeLayer:Ct,select(J){g=J,F.tint(g),fe()},dispose(){D=!0,B(),cancelAnimationFrame(ht),clearTimeout(mt),Pt.dispose(),F.mesh.geometry.dispose(),F.mesh.material.dispose(),cancelAnimationFrame(R),Wt.disconnect(),b.dispose();for(let J of[G,X,M,k,nt.material,_])J?.dispose();de.forEach(J=>J.remove()),m.remove()}}}function c1(n,t,e,r,o,a,c,u,d){let h=n.getContext("2d"),p=n.width,m=n.height,x=h.createImageData(p,m),_=new Float32Array(p*m).fill(1/0),b=o.position.clone().normalize(),T=new ze().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements;function y(g,D){let R=g.attributes.position.array,S=g.attributes.normal.array,O=g.attributes.uv?.array,U=g.index?.array,k=new Float32Array(R.length),G=new Float32Array(R.length/3);for(let w=0;w<R.length;w+=3){let C=R[w],z=R[w+1],Z=R[w+2];k[w]=(T[0]*C+T[4]*z+T[8]*Z+T[12]+1)*.5*p,k[w+1]=(1-T[1]*C-T[5]*z-T[9]*Z-T[13])*.5*m,k[w+2]=T[2]*C+T[6]*z+T[10]*Z+T[14],G[w/3]=.7+.42*Math.max(0,S[w]*b.x+S[w+1]*b.y+S[w+2]*b.z)}let M=U?U.length:R.length/3;for(let w=0;w<M;w+=3){let C=U?U[w]:w,z=U?U[w+1]:w+1,Z=U?U[w+2]:w+2,B=k[3*C],W=k[3*C+1],F=k[3*z],j=k[3*z+1],H=k[3*Z],Q=k[3*Z+1],mt=(j-Q)*(B-H)+(H-F)*(W-Q);if(Math.abs(mt)<1e-4)continue;let wt=Math.min(p-1,Math.ceil(Math.max(B,F,H))),Pt=Math.min(m-1,Math.ceil(Math.max(W,j,Q))),Dt=Math.max(0,Math.floor(Math.min(B,F,H)));for(let St=Math.max(0,Math.floor(Math.min(W,j,Q)));St<=Pt;St++)for(let ct=Dt;ct<=wt;ct++){let X=((j-Q)*(ct-H)+(H-F)*(St-Q))/mt,nt=((Q-W)*(ct-H)+(B-H)*(St-Q))/mt,_t=1-X-nt;if(Math.min(X,nt,_t)<-1e-5)continue;let At=X*k[3*C+2]+nt*k[3*z+2]+_t*k[3*Z+2],Et=St*p+ct;if(At>_[Et])continue;_[Et]=At;let Jt=4*Et,de=X*G[C]+nt*G[z]+_t*G[Z];if(D){let V=Ai((X*O[C*2]+nt*O[z*2]+_t*O[Z*2]-c.u)/c.w*a.width|0,0,a.width-1),Nt=4*(Ai((1-X*O[C*2+1]-nt*O[z*2+1]-_t*O[Z*2+1]-c.v)/c.w*a.height|0,0,a.height-1)*a.width+V);x.data[Jt]=a.data[Nt]*de,x.data[Jt+1]=a.data[Nt+1]*de,x.data[Jt+2]=a.data[Nt+2]*de}else{let V=g.attributes.color.array;for(let se=0;se<3;se++)x.data[Jt+se]=Math.sqrt(X*V[C*3+se]+nt*V[z*3+se]+_t*V[Z*3+se])*255*de}x.data[Jt+3]=255}}}y(e,!1),y(t,!0),u.visible&&y(u.geometry,!1),d&&y(d.geometry,!1),h.putImageData(x,0,0)}var pe=n=>document.getElementById(n),He=(n,t=0)=>n.toLocaleString("en-US",{maximumFractionDigits:t}),dh=(n,t,e)=>'<button data-model="'+n+'" title="'+t+'" aria-label="'+t+'"><i data-lucide="'+e+'"></i></button>',lr=(n,t)=>'<div class="telem"><span>'+n+"</span><b>"+t+"</b></div>",Es=(n,t)=>'<span><i style="background:'+n+'"></i>'+t+"</span>",Ql="produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";function Om({studio:n,changed:t,state:e,selected:r,api:o,ink:a,onSelect:c,leave:u}){let d=pe("twin"),h,p=r==="B"?1:0,m,x,_=!1,b=[],T=!1;d.hidden=!1,d.classList.toggle("studio",n),d.innerHTML=`<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><button class="float toMap" data-model="leave"><i data-lucide="arrow-left"></i> 2D planner</button>
 <button class="float transectStart" data-model="measure"><i data-lucide="route"></i><span>Elevation profile</span></button><button class="float expandTw" data-model="expand" title="Expand scene" aria-label="Expand scene"><i data-lucide="maximize-2"></i></button><div class="float orientation"><span id="north">\u2191</span>N</div></div>
 <div class="float presets" aria-label="Camera views"><button data-model="focus"><i data-lucide="focus"></i>Site</button><button data-model="top"><i data-lucide="view"></i>Top</button><button data-model="low"><i data-lucide="mountain"></i>Low</button><button data-model="wide"><i data-lucide="globe-2"></i>Wide</button></div>
 <div id="groundScale"></div>
 <div id="eventWidget" class="float" hidden></div><div id="eventMessage" hidden></div>
 <div id="readout" class="float" hidden></div>
 <div id="twinZoom" class="float">${dh("reset","Reset camera","scan")}${dh("zoomin","Zoom in","plus")}${dh("zoomout","Zoom out","minus")}</div>
 <div class="bottomTw"><div id="twLayer" class="float"><button data-model="satellite" class="chosen">Satellite</button><button data-model="height">Elevation</button><button data-model="slope">Slope</button><button data-model="cover">Land cover</button></div>
 <div id="twKey"></div></div>
 <div id="transect" hidden></div><div id="spin" role="status">Building the surface\u2026</div>
 <div class="credit"><span id="tilesCredit"></span><span id="buildingCredit"></span>Copernicus GLO-30 \xB7 <button data-act="sources">Credits</button></div>
 </div>
 <aside class="modelPanel"><div id="twinHeading"><div class="row"><span class="eyebrow">3D terrain twin</span><div id="pinSwitch"></div></div><h1 id="planTitle"></h1>
 <div id="sizeInfo"></div></div>
 <div id="twScroll"><div id="eventPanel" hidden></div>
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
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`,pe("planTitle").textContent=e.name;let y=pe("twinAction").querySelector("button");y.innerHTML=e.B?'Compare plans in 2D <i data-lucide="arrow-right"></i>':'Find an alternative in 2D <i data-lucide="arrow-right"></i>',n&&(pe("twinHeading").querySelector(".eyebrow").textContent="3D Event studio",pe("eventPanel").hidden=!1,pe("twinAction").innerHTML='<button id="eventGenerate" class="green wide" data-studio="generate" disabled>Preparing site\u2026</button>');function g(){if(x)if(n)h?.dispose(),pe("twScroll").scrollTop=0,h=Rf(d,m,x,e,p,a,t);else{let C=e[p?"B":"A"].layout;C?.items?.length&&C.width===m.width&&C.merc.every((z,Z)=>Math.abs(m.merc[Z]-z)<1e-10)?x.showPlan(C):x.showPlan(null)}}function D(){let C=b[p];pe("conditions").innerHTML='<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" '+(T?"disabled":"")+">"+(T?"Loading\u2026":C?"Refresh":"Load weather")+"</button></div>"+(C&&!C.error?'<div class="weather">'+lr("Temperature",He(C.temperature_2m,1)+" \xB0C")+lr("Humidity",He(C.relative_humidity_2m)+"%")+lr("Wind",He(C.wind_speed_10m,1)+" km/h")+lr("From",He(C.wind_direction_10m)+"\xB0")+'</div><div class="hint3">'+C.time.slice(0,16).replace("T"," \xB7 ")+' GST \xB7 Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>':'<div class="hint3">'+(C?.error?"Weather unavailable. Retry later.":"Load the latest weather model for site "+(p?"B":"A")+". This shares its center rounded to 0.01\xB0 with Open-Meteo.")+"</div>")}async function R(){let C=p;T=!0,D();try{let z=await o({center:e[C?"B":"A"].center},"weather");if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(z.time))throw Error();b[C]=z}catch{b[C]={error:!0}}finally{T=!1,_||D()}}function S(){let C=p?"B":"A",z=e[C],Z=e.checks[C]?.counts;pe("pinSwitch").innerHTML=e.B?'<div class="switch"><button data-model="A" class="'+(p?"":"on")+'">Site A</button><button data-model="B" class="'+(p?"on":"")+'">Site B</button></div>':'<span class="ready">'+(e.origin?"Selected site":"Site A")+"</span>",pe("sizeInfo").textContent=He(z.area/1e4,2)+" ha footprint"+(m?" \xB7 "+He(m.width/1e3,2)+" km scene":"");let B=m?.sites[p].metrics,W='<div class="hint3">Loading elevation samples\u2026</div>';if(B){let F=B.maximum-B.minimum;if(W='<div class="elevNumbers"><div>Mean surface height<b>'+He(B.mean)+" <em>m</em></b></div><div>Mean slope<b>"+He(B.slope,1)+'\xB0</b></div></div><div class="miniTable">'+lr("Elevation range",He(B.minimum)+" \u2013 "+He(B.maximum)+" m")+lr("Vegetation overlap",(z.cover[1]>0&&z.cover[1]<50?"&lt;0.01":He(z.cover[1]/1e4,2))+" ha")+(m.width<=16e3?lr("Building overlaps",'<span class="hitKey"></span>'+He(m.sites[p].hits.length)+(m.cropped?" shown":" detected")):"")+lr("EAD layers",Z?Z.some(j=>j>0)?"Review matches":Z.some(j=>j===null)?"Incomplete":"No matches":"Unchecked")+'</div><div class="hint3">EGM2008 heights \xB7 '+B.step+" m sampling grid"+(B.small?" \xB7 Smaller than one sample cell. Use caution.":"")+"</div>",m.sites.length===2&&m.sites.every(j=>j.metrics)){let j=m.sites[1-p].metrics,H=B.slope-j.slope;W+='<div class="relation">Site '+C+" has "+(Math.abs(H)<.05?"a similar mean slope to":He(Math.abs(H),1)+"\xB0 "+(H>0?"higher":"lower")+" mean slope than")+" site "+(p?"A":"B")+".</div>"}}else m&&(W='<div class="hint3">Insufficient elevation coverage for site '+C+".</div>");pe("terrainStats").innerHTML=W,D(),a()}function O(C){p=C,c(C?"B":"A"),x?.select(p),S(),g()}let U=["satellite","height","slope","cover"];function k(C,z,Z,B,W){if(_)return;let F=B?"<div>"+B+"</div>":"",j="";if(C==="loading"?j="Loading satellite imagery\u2026":C==="satellite"?j=W?.loading?"Refining satellite imagery\u2026":"Satellite \xB7 30 m terrain":C==="cover"?j=Es("#efce97","Bare")+Es("#4d9158","Green")+Es("#439db8","Water")+Es("#ae7867","Built")+Es("#b1ba57","Crops")+Es("#979aab","Unknown"):C==="height"?j=He(z)+' m <i class="ramp"></i> '+He(Z)+" m":j='0\xB0 <i class="ramp grade"></i> 25\xB0+',pe("twKey").innerHTML=F+j,pe("tilesCredit").textContent=C==="satellite"?"Imagery \xA9 Esri, Maxar, Earthstar Geographics, GIS User Community \xB7 ":C==="cover"?"ESA WorldCover 2021 + Sentinel-2 \xB7 ":"",C!=="loading")for(let H of pe("twLayer").children)H.classList.toggle("chosen",H.dataset.model===C)}function G(C){let z=pe("transect"),Z=d.querySelector("[data-model=measure]");if(z.hidden=!C,Z.querySelector("span").textContent=C?"Clear profile":"Elevation profile",Z.classList.toggle("tracing",!!C),!C)return;if(typeof C=="string"){z.textContent=C;return}let B=Math.min(...C.z),W=Math.max(...C.z),F=C.z.at(-1)-C.z[0],j=C.z.map((H,Q)=>(Q?"L":"M")+Q*3+" "+(47-(H-B)*40/Math.max(W-B,1))).join(" ");z.innerHTML='<div class="row"><b>'+He(C.dist)+" m across</b><span>"+He(Math.abs(F),1)+" m "+(F<0?"drop":"rise")+'</span></div><svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="'+j+' L300 51 L0 51Z" fill="#d7efc4"/><path d="'+j+'" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min '+He(B)+" m</span><span>Max "+He(W)+" m</span></div>"}function M(C,z,Z,B){let W=pe("readout");W.hidden=C===void 0,W.hidden||(W.textContent=B.toFixed(5)+"\xB0 N  "+Z.toFixed(5)+"\xB0 E   \xB7   "+He(C)+" m   \xB7   "+He(z,1)+"\xB0 slope")}d.onclick=C=>{let z=C.target.closest("button[data-model]");if(!z)return;let Z=z.dataset.model;if(Z==="leave"||Z==="compare"){u(Z==="compare");return}if(Z==="weather"){R();return}if(Z==="A"||Z==="B"){O(Z==="B"?1:0);return}if(Z==="expand"){let B=d.classList.toggle("expanded"),W=B?"Restore panel":"Expand scene";z.innerHTML='<i data-lucide="'+(B?"minimize-2":"maximize-2")+'"></i>',z.setAttribute("aria-label",W),z.title=W,a(),window.scrollTo(0,0);return}if(x){if(["wide","top","low","focus"].includes(Z))return x.preset(Z);Z==="measure"?x.measure(pe("transect").hidden):Z==="reset"?x.reset():Z==="zoomin"||Z==="zoomout"?x.zoom(Z==="zoomin"?1.3:1/1.3):U.includes(Z)&&x.changeLayer(Z)}},pe("showBuildings").onchange=C=>{x?.buildings(C.target.checked),pe("buildingCredit").textContent=C.target.checked?"Microsoft footprints \xB7 ":""},pe("showLines").onchange=C=>x?.contours(C.target.checked),pe("relief").oninput=C=>{pe("reliefVal").textContent=C.target.value+"\xD7",x?.exaggerate(+C.target.value)},pe("light").oninput=C=>{pe("lightVal").textContent=C.target.value+"\xB0",x?.lighting(+C.target.value)};function w(C){let z=pe("spin");z.hidden=!1,z.textContent=C.message||"3D view unavailable. Return to the planner.",pe("terrainStats").textContent="3D data unavailable for this extent.",d.querySelector("[data-model=measure]").hidden=!0,pe("settings3d").hidden=!0,pe("lighting3d").hidden=!0,d.querySelector(".presets").hidden=!0,pe("twinZoom").hidden=!0,pe("twLayer").hidden=!0}return S(),o({sites:[e.A,e.B].filter(Boolean).map(C=>C.coords),exclude:e.exclude},"terrain").then(C=>{if(_)return;m=C,C.sites.forEach((Z,B)=>{e[B?"B":"A"].terrain=Z.metrics});let z=C.buildings.length;pe("buildingStatus").textContent=z?He(z)+(C.cropped?" nearest":" detected")+" footprints \xB7 4 m illustrative height":C.width>16e3?"Unavailable for scenes wider than 16 km.":"No footprints in this extract.",pe("showBuildings").checked=!!z,pe("showBuildings").disabled=!z,pe("buildingCredit").textContent=z?"Microsoft footprints \xB7 ":"",x=$l(pe("mesh"),C,{select:O,active:p,edit:(...Z)=>h?.edit(...Z),hover:M,profile:G,legend:k,scale:Z=>{let B=Z*105,W=10**Math.floor(Math.log10(B)),F=[5,2,1].find(j=>j*W<=B)*W;pe("groundScale").textContent=F>=1e3?He(F/1e3,1)+" km":He(F)+" m",pe("groundScale").style.width=F/Z+"px"},bearing:Z=>pe("north").style.transform="rotate("+Z+"deg)"}),pe("spin").hidden=!0,S(),x.exaggerate(+pe("relief").value),x.lighting(+pe("light").value),g()}).catch(C=>{_||w(C)}),()=>{_=!0,h?.dispose(),x?.dispose(),d.onclick=null,d.classList.remove("expanded"),d.hidden=!0,d.replaceChildren()}}var Be=nx(Fm());var Nm=(n,t,e=[])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(o=>{r.setAttribute(o,String(t[o]))}),e.length&&e.forEach(o=>{let a=Nm(...o);r.appendChild(a)}),r},Po=([n,t,e])=>Nm(n,t,e);var u1=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),h1=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",d1=n=>n.flatMap(h1).map(e=>e.trim()).filter(Boolean).filter((e,r,o)=>o.indexOf(e)===r).join(" "),f1=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,r)=>e.toUpperCase()+r.toLowerCase()),fh=(n,{nameAttr:t,icons:e,attrs:r})=>{let o=n.getAttribute(t);if(o==null)return;let a=f1(o),c=e[a];if(!c)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);let u=u1(n),[d,h,p]=c,m={...h,"data-lucide":o,...r,...u},x=d1(["lucide",`lucide-${o}`,u,r]);x&&Object.assign(m,{class:x});let _=Po([d,m,p]);return n.parentNode?.replaceChild(_,n)};var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var ph=["svg",$,[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]]];var Ro=["svg",$,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Lo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var Io=["svg",$,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var mh=["svg",$,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var gh=["svg",$,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var xh=["svg",$,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var _h=["svg",$,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var vh=["svg",$,[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]]];var yh=["svg",$,[["path",{d:"M20 6 9 17l-5-5"}]]];var bh=["svg",$,[["path",{d:"m6 9 6 6 6-6"}]]];var wh=["svg",$,[["path",{d:"m15 18-6-6 6-6"}]]];var Mh=["svg",$,[["path",{d:"m9 18 6-6-6-6"}]]];var ec=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var Sh=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]]];var ic=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]]];var Th=["svg",$,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Ah=["svg",$,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];var Do=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var Eh=["svg",$,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var nc=["svg",$,[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Ch=["svg",$,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Ph=["svg",$,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Rh=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];var Lh=["svg",$,[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M3 15h6"}],["path",{d:"M6 12v6"}]]];var Ih=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];var Uo=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Dh=["svg",$,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];var Uh=["svg",$,[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]]];var Oh=["svg",$,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var kh=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];var Fh=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]]];var Nh=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var Cs=["svg",$,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Bh=["svg",$,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];var rc=["svg",$,[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]]];var zh=["svg",$,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Hh=["svg",$,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var Vh=["svg",$,[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]]];var Oo=["svg",$,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Gh=["svg",$,[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]]];var Wh=["svg",$,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var qh=["svg",$,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var Zh=["svg",$,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var Xh=["svg",$,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var ko=["svg",$,[["path",{d:"M5 12h14"}]]];var Yh=["svg",$,[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]]];var Jh=["svg",$,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];var sc=["svg",$,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];var Kh=["svg",$,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var jh=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var $h=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var Qh=["svg",$,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var td=["svg",$,[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]]];var ed=["svg",$,[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]]];var id=["svg",$,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var Fo=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var nd=["svg",$,[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]]];var rd=["svg",$,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var No=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var sd=["svg",$,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var od=["svg",$,[["path",{d:"M13 7 9 3 5 7l4 4"}],["path",{d:"m17 11 4 4-4 4-4-4"}],["path",{d:"m8 12 4 4 6-6-4-4Z"}],["path",{d:"m16 8 3-3"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}]]];var ad=["svg",$,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var Bo=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var ld=["svg",$,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var cd=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]]];var ud=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]];var hd=["svg",$,[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]]];var dd=["svg",$,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var oc=["svg",$,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var ac=["svg",$,[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]]];var lc=["svg",$,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];var fd=["svg",$,[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]]];var pd=["svg",$,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var md=["svg",$,[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]]];var Ps=["svg",$,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];var gd=["svg",$,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var xd=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var cc=["svg",$,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];var _d=["svg",$,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]]];var vd=["svg",$,[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];var zo=["svg",$,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Bm=({icons:n={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let r=document.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(o=>fh(o,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){let o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>fh(a,{nameAttr:"icon-name",icons:n,attrs:e})))}};var uc={ArrowRight:Lo,ArrowUpRight:Io,MapPin:Oo,BookOpen:mh,Scan:Bo,Plus:Fo,Minus:ko,Download:Do,TriangleAlert:Ps,X:zo,RotateCcw:No,ArrowLeft:Ro,Focus:Uo};function zm(n,t,e,r){let o=n.attachShadow({mode:"open"});o.innerHTML=`<style>*{box-sizing:border-box}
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
<div class="top spread"><span class="tag float"><i data-lucide="map-pin"></i> Liwa Oasis &nbsp; / &nbsp; UAE</span><button id="north" title="North up" class="float" data-action="north">\u2191</button></div><div id="camera" class="float" hidden></div>
<div class="bottom spread"><div><div id="legend" class="float">Loading the Liwa scene\u2026</div><div class="float" id="layers"><button data-layer="satellite" class="on">Satellite</button><button data-layer="cover">Land cover</button><button data-layer="height">Elevation</button></div></div><div class="float" id="controls"><button data-action="fit" title="Fit all sites" aria-label="Fit all sites"><i data-lucide="scan"></i></button><button data-action="plus" title="Zoom in" aria-label="Zoom in"><i data-lucide="plus"></i></button><button data-action="minus" title="Zoom out" aria-label="Zoom out"><i data-lucide="minus"></i></button></div></div>
<div id="credit">Esri, Maxar, Earthstar Geographics &amp; GIS User Community \xB7 Copernicus GLO-30 \xB7 Microsoft footprints \xB7 ESA WorldCover</div></section>
</main><dialog id="sources"></dialog>
`;function a(){o.querySelectorAll("[data-lucide]").forEach(M=>{let w=M.dataset.lucide.split("-").map(C=>C[0].toUpperCase()+C.slice(1)).join("");if(uc[w]){let C=Po(uc[w]);C.classList.add("lucide"),M.replaceWith(C)}})}let c=o,u=M=>c.getElementById(M),d=M=>'<i data-lucide="'+M+'"></i>',h=M=>M.toLocaleString("en-US",{maximumFractionDigits:1}),p=M=>"ABC"[M],{step:m,active:x,choice:_}=r;t.count=m===2?3:2,t.checked=m>0;let b=$l(u("mesh"),t,{active:x,select:T,scale(){},profile(){},bearing(M){u("north").style.transform="rotate("+M+"deg)"},hover(M,w){u("camera").hidden=M==null,M!=null&&(u("camera").textContent=h(M)+" m elevation  \xB7  "+h(w)+"\xB0 slope")},legend(M,w,C,z,Z){u("legend").textContent=z||{height:Math.round(w)+"\u2013"+Math.round(C)+" m \xB7 Green low, sand high",satellite:Z?.loading?"Refining imagery\u2026":"Drag to orbit \xB7 Scroll or pinch to zoom",cover:"Green \xB7 Vegetation     Sand \xB7 Bare or sparse",loading:"Loading map layer\u2026"}[M],M!=="loading"&&c.querySelectorAll("[data-layer]").forEach(B=>B.classList.toggle("on",B.dataset.layer===M))}});function T(M){M>=t.count||(x=M,m===0&&(_=M),Object.assign(r,{step:m,active:x,choice:_}),b.select(x),c.querySelectorAll("[data-site]").forEach(w=>{w.classList.toggle("chosen",+w.dataset.site===M),w.setAttribute("aria-pressed",+w.dataset.site===M)}),m===0&&(u("primary").innerHTML="Check site "+p(M)+' against habitat records <span aria-hidden="true">\u2192</span>'),u("useLabel")&&(u("useLabel").textContent="Design an event at "+p(x)),u("focusName")&&(u("focusName").textContent="Inspect "+p(M)))}let y=["a","b","c"];function g(){let M=(w,C)=>"<tr><td>"+w+"</td>"+C.map(z=>"<td>"+z+"</td>").join("")+"</tr>";return"<table><thead><tr><th>Site</th>"+y.map((w,C)=>'<th><button data-site="'+C+'" class="'+w+'">'+p(C)+"</button></th>").join("")+"</tr></thead><tbody>"+M("Move from A",["\u2014","592 m","973 m"])+M("Vegetation",["7.78 ha","~4 m\xB2","0 m\xB2"])+M("Mean slope",t.facts.map(w=>h(w.terrain.slope)+"\xB0"))+M("Buildings\xB9",t.facts.map(w=>w.buildings))+M("Habitat hits",t.facts.map(w=>w.counts.reduce((C,z)=>C+z,0)))+"</tbody></table>"}function D(){t.count=m===2?3:2,t.checked=m>0,o.querySelector("main").classList.toggle("review",m>0),u("chapter").innerHTML=[0,1,2].map(C=>'<i class="'+(C<=m?"lit":"")+'"></i>').join("");let M='<div class="meta">0'+(m+1)+" / 03 &nbsp; \xB7 &nbsp; "+["Your decision","The habitat check","A wider search"][m]+"</div>",w="";m===0?w='<h1>Where would you put a festival?</h1><p>Two sites near Liwa. Same 12.41-hectare footprint. Pick the one you\u2019d investigate first, based on how much vegetation it overlaps.</p><div id="options">'+["Original site","Nearby alternative"].map((C,z)=>'<button class="option" data-site="'+z+'"><span class="badge '+y[z]+'">'+p(z)+'</span><span class="desc">'+C+"<small>"+(z?"592 m from A":"Proposed location")+'</small></span><span class="val">'+(z?"~4 m\xB2":"7.78 ha")+"</span></button>").join("")+'</div><button class="cta" id="primary" data-action="check"></button><div class="note">Mapped vegetation overlap from the Liwa example. Choose either pin to inspect the site.</div>':m===1?w="<h1>"+(_?"The desert looked empty.":"A has no habitat hit. Is that enough?")+"</h1><p>"+(_?"You chose B. It has almost no mapped vegetation, yet an agency record tells a different story.":"You chose A. None of the six agency layers matched, but its boundary covers 7.78 ha of mapped vegetation. Moving to B creates another concern.")+'</p><div class="report"><strong>'+d("triangle-alert")+' Site B \xB7 1 habitat match</strong><p>The footprint touches mapped sandsheets or dunes with perennial herbs and grasses. It needs further review.</p></div><p>What if we exclude B, keep the same footprint and widen the search from 600 m to 1 km?</p><button class="cta" id="primary" data-action="more">Reveal the 1 km search '+d("arrow-right")+'</button><div class="note">Replay of a real search and six EAD layer checks from 14 December 2026.</div>':w="<h1>A third option, 973&nbsp;m away.</h1><p>Site C has the lowest mean slope of the three. Its footprint has zero mapped vegetation overlap and no matches in the six agency layers checked.</p>"+g()+'<div class="note">\xB9 Detected building footprints touching the site. Zero means none detected in these datasets.</div><p style="margin:13px 0 5px"><b>Next step</b> &nbsp;Zoom in on C. What might the map have missed? Inspect habitat, access and land use on site before seeking permits.</p><button class="cta handoff" id="primary" data-action="use"><span id="useLabel"></span> '+d("arrow-right")+'</button><button class="download" data-action="export">Download all three sites '+d("download")+"</button>",u("story").innerHTML="<div>"+M+w+"</div>",u("ctaFooter").innerHTML='<button data-action="focus">'+d("focus")+'<span id="focusName">Inspect A</span></button>'+(m?'<button data-action="back">'+d("arrow-left")+" Back</button>":"")+(m===2?'<button data-action="replay">'+d("rotate-ccw")+" Replay</button>":'<button data-action="evidence">View evidence '+d("book-open")+"</button>"),a({icons:uc}),T(x),c.querySelector("aside").scrollTop=0}function R(M){m=M,x=m===2?2:m===1?1:_,D(),b.frameSites(),innerWidth<791&&window.scrollTo({top:0,behavior:"instant"})}let S=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs and grasses","Mangroves","Coastal sabkha","Seagrass"];function O(){u("sources").innerHTML='<div class="spread"><h2>Behind the challenge</h2><button class="close" aria-label="Close" data-action="close">'+d("x")+"</button></div><h3>Same outline, different ground</h3><p>The illustrative event covers 12.41 ha. The first search tested 11,288 translations in 10 m steps within 600 m of A. The second excluded B and tested 31,416 positions within 1 km of A. These are search positions, not feasible venues.</p><p>The search excludes developed land, water, wetland, crops and unknown cells, then minimizes vegetation overlap and distance. It does not rank by habitat or slope. We checked those separately.</p><h3>Agency records \xB7 14 December 2026</h3><p>Counts of features intersecting each polygon from Environment Agency \u2013 Abu Dhabi. Select a layer to inspect its source. No match cannot establish absence of habitat or legal clearance.</p><table><tr><th>EAD layer</th>"+["A","B","C"].slice(0,t.count).map(M=>"<th>"+M+"</th>").join("")+"</tr>"+S.map((M,w)=>'<tr><td><a target="_blank" rel="noopener" href="'+t.sources[w]+'">'+M+"</a></td>"+t.facts.slice(0,t.count).map(C=>"<td>"+C.counts[w]+"</td>").join("")+"</tr>").join("")+'</table><h3>Data limits</h3><p><a rel="noopener" href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover 2021</a> plus a Sentinel-2 scene mask from 6 December 2026. Vegetation overlap is weighted by partial cell area. The ~4 m\xB2 value is a fraction of a 10 m grid cell. Treat tiny differences as uncertain.</p><p><a rel="noopener" href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus GLO-30</a> surface heights with 1.6\xD7 display relief. Slopes use 30 m sampling. <a rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Microsoft ML footprints</a> have illustrative 4 m heights. Satellite images are display context.</p><p class="note">\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>',a({icons:uc}),u("sources").showModal(),u("sources").scrollTop=0}function U(){let M={type:"FeatureCollection",features:t.facts.map((C,z)=>{let{coords:Z,terrain:B,buildings:W,counts:F,cover:j,time:H,area:Q,distance:mt,tested:wt}=C,Pt=Z.slice().reverse();return{type:"Feature",properties:{site:p(z),area_m2:Q,move_m:mt,vegetation_m2:j[1],mean_slope_degrees:B.slope,building_detections:W,screened_at:H,positions_tested:wt,habitat_checks:S.map((Dt,St)=>({layer:Dt,count:F[St],url:t.sources[St]})),sources:"ESA WorldCover 2021 CC BY 4.0 + modified Copernicus Sentinel data 2026, Copernicus GLO-30, Microsoft Global ML Footprints, Environment Agency Abu Dhabi",status:"Illustrative screening only. Field verification and permits required."},geometry:{type:"Polygon",coordinates:[[...Pt,Pt[0]]]}}})},w=window.document.createElement("a");w.href=URL.createObjectURL(new Blob([JSON.stringify(M,null,2)],{type:"application/geo+json"})),w.download="Liwa-three-sites.geojson",w.click(),setTimeout(()=>URL.revokeObjectURL(w.href),5e3)}c.addEventListener("click",M=>{let w=M.target.closest("button");if(!w)return;let{action:C,site:z,layer:Z}=w.dataset;if(z!==void 0)return T(+z);if(Z)return b.changeLayer(Z);switch(C){case"check":R(1);break;case"more":R(2);break;case"replay":_=0,R(0);break;case"back":R(m-1);break;case"fit":b.frameSites();break;case"north":b.preset("top");break;case"focus":b.frameSites(!0,!0),innerWidth<791&&scrollTo(0,0);break;case"plus":b.zoom(1.4);break;case"minus":b.zoom(1/1.4);break;case"evidence":O();break;case"close":u("sources").close();break;case"use":e(t.facts[x],p(x));break;case"export":U();break}}),D(),b.exaggerate(1.6);let k,G=()=>{clearTimeout(k),k=setTimeout(()=>b.frameSites(!1),160)};return window.addEventListener("resize",G),()=>{clearTimeout(k),window.removeEventListener("resize",G),b.dispose(),n.remove()}}function Hm([n,t],[e,r,o,a]){let c=6378137*n*Math.PI/180,u=6378137*Math.asinh(Math.tan(t*Math.PI/180));return[(c-e)/(o-e),(a-u)/(a-r)]}var yd=n=>new Date(n.date+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),Vm=n=>new Promise((t,e)=>{let r=new Image;r.onload=()=>t(r),r.onerror=e,r.src=n}),Rs=n=>'<i data-lucide="'+n+'"></i>';function Gm(n,t,e,r){let o=ct=>e.coords.map(X=>Hm(X,ct.bbox)).every(X=>X.every(nt=>nt>=0&&nt<=1)),a=t.find(o)||t[0],c=0,u=a.frames.length-1,d=!1,h=0,p=!1,m=50,x=1,_=.5,b=.5,T=0,y=!1,g,D,R=new Map;n.innerHTML=`<section id="archive"><div class="timeBar"><div><div class="eyebrow">SENTINEL-2 &nbsp; / &nbsp; 2018\u20132026</div><h1>Satellite time machine</h1></div>
 <div class="timeSettings"><label>${Rs("map-pin")}<select id="region" aria-label="Satellite location">${t.map((ct,X)=>'<option value="'+X+'" '+(ct===a?"selected":"")+">"+ct.name+(o(ct)?" \xB7 Your site":"")+"</option>").join("")}</select></label>
 <div class="segmented"><button data-tm="rgb" class="chosen">True colour</button><button data-tm="green">${Rs("leaf")}Vegetation</button></div></div></div>
 <div id="timeStage"><canvas aria-label="Satellite comparison. Drag to pan, use plus or minus to zoom."></canvas>
 <div class="timeStamp left"></div><div class="timeStamp right"></div>
 <div id="separator" tabindex="0" role="slider" aria-label="Comparison divider" aria-valuemin="3" aria-valuemax="97"><b>${Rs("arrow-left-right")}</b></div>
 <div id="timeTools" class="float"><button data-tm="center" aria-label="Fit scene" title="Fit scene">${Rs("scan")}</button><button data-tm="in" aria-label="Zoom in">+</button><button data-tm="out" aria-label="Zoom out">\u2212</button></div>
 <div id="timeInfo"></div><span id="timeCredits">Modified Copernicus Sentinel data \xB7 <button data-tm="info">Scene details</button></span>
 <span id="timeWait" role="status">Loading archive\u2026</span></div>
 <div id="timeStrip"><div class="timeControl"><button data-tm="play" aria-label="Play timeline"></button><div><button data-tm="mode"></button><small id="timeHelp"></small></div></div>
 <div id="frames"></div></div><dialog id="timeSources"></dialog></section>`;let S=ct=>n.querySelector("#"+ct),O=ct=>n.querySelector('[data-tm="'+ct+'"]'),U=S("timeStage"),k=U.querySelector("canvas"),G=k.getContext("2d"),M=S("separator"),w=(ct,X,nt)=>Math.max(X,Math.min(nt,ct));function C(){let ct=e.coords.map(X=>Hm(X,a.bbox));g=o(a)?ct:null,_=b=.5,x=1,g&&(_=ct.reduce((X,nt)=>X+nt[0],0)/ct.length,b=ct.reduce((X,nt)=>X+nt[1],0)/ct.length)}function z(ct){if(!R.has(ct.key)){let X="/archive/"+ct.key;R.set(ct.key,Promise.all([Vm(X+".webp"),Vm(X+".png")]).then(([nt,_t])=>{let At=document.createElement("canvas");At.width=At.height=320;let Et=At.getContext("2d");Et.drawImage(_t,0,0);let Jt=Et.getImageData(0,0,320,320),de=Jt.data,V=new Uint8Array(de.length/4);for(let se=0;se<de.length;se+=4){let Nt=de[se];V[se/4]=Nt,de[se]=Nt===4?164:15,de[se+1]=Nt===4?252:35,de[se+2]=Nt===4?77:52,de[se+3]=Nt===4?215:[5,6].includes(Nt)?65:145}return Et.putImageData(Jt,0,0),{rgb:nt,mask:At,classes:V}}).catch(nt=>{throw R.delete(ct.key),nt}))}return R.get(ct.key)}let Z,B=null;function W(){if(!Z)return;let ct=k.width,X=k.height,nt=Math.max(ct,X)*x;_=w(_,ct/(nt*2),1-ct/(2*nt)),b=w(b,X/(nt*2),1-X/(2*nt));let _t=ct/2-_*nt,At=X/2-b*nt;function Et(Jt){G.imageSmoothingEnabled=!0,G.drawImage(Jt.rgb,_t,At,nt,nt),d&&(G.imageSmoothingEnabled=!1,G.drawImage(Jt.mask,_t,At,nt,nt))}Et(Z[1]),p||(G.save(),G.beginPath(),G.rect(0,0,ct*m/100,X),G.clip(),Et(Z[0]),G.restore()),g&&(G.beginPath(),g.forEach(([Jt,de],V)=>V?G.lineTo(_t+Jt*nt,At+de*nt):G.moveTo(_t+Jt*nt,At+de*nt)),G.closePath(),G.lineWidth=5,G.strokeStyle="#112b29a8",G.stroke(),G.lineWidth=2.6,G.strokeStyle="#fff",G.stroke()),M.hidden=p,M.style.left=m+"%",M.setAttribute("aria-valuenow",Math.round(m))}function F(){let ct=a.frames;S("frames").innerHTML=ct.map((X,nt)=>'<button data-year="'+nt+'" class="'+(nt===u?"last":nt===c&&!p?"first":"")+'" style="background-image:linear-gradient(0deg,#051d1bec,transparent),url(/archive/'+X.key+'.webp)" title="'+yd(X)+'"><span>'+X.date.slice(0,4)+"</span></button>").join(""),O("play").innerHTML=Rs(h?"pause":"play"),O("play").setAttribute("aria-label",h?"Pause timeline":"Play timeline"),O("mode").innerHTML=Rs(p?"columns-2":"image")+(p?"Compare dates":"Single image"),S("timeHelp").textContent=p?"Pick a frame":B===null?"Pick two years":"Compare "+ct[B].date.slice(0,4)+" with\u2026",O("green").classList.toggle("chosen",d),O("rgb").classList.toggle("chosen",!d),r()}function j(){if(p||!d)return"";let[ct,X]=Z.map(At=>At.classes),nt=0;for(let At=0;At<ct.length;At++)ct[At]<4||ct[At]>6||X[At]<4||X[At]>6||(nt+=+(X[At]===4)-+(ct[At]===4));let _t=nt*.04;return'<strong class="vegDelta">'+(_t>0?"+":"")+_t.toFixed(2)+" ha \xB7 Scene vegetation change</strong>"}async function H(){F();let ct=++T,X=a.frames,nt=X[c],_t=X[u];S("timeWait").hidden=!1,S("timeWait").textContent="Loading archive\u2026";try{let At=await Promise.all([z(p?_t:nt),z(_t)]);if(ct!==T||y)return;Z=At;for(let[Et,Jt]of[["left",nt],["right",_t]]){let de=n.querySelector(".timeStamp."+Et);de.hidden=Et==="left"&&p,de.innerHTML=yd(Jt)+(d?"<small>"+Jt.vegetation+"% of valid scene pixels</small>":"")}S("timeInfo").innerHTML=j()+(d?'<span class="leafMark"></span> ':"")+(g?"White outline \xB7 Selected site":"6.4 km archive \xB7 "+a.name)+"<span> \xB7 Drag to pan</span>",S("timeWait").hidden=!0,W()}catch{!y&&ct===T&&(Q(),F(),S("timeWait").textContent="Frame unavailable. Select another date.")}}function Q(){clearInterval(h),h=0}function mt(ct){Q(),p?u=ct:B===null?(B=ct,ct!==c&&ct!==u&&(Math.abs(ct-c)<=Math.abs(ct-u)?c=ct:u=ct)):(B!==ct&&(c=Math.min(B,ct),u=Math.max(B,ct)),B=null),H()}function wt(){Q(),B=null,p=!p,p||(c=0,u===0&&(u=a.frames.length-1),m=50),H()}function Pt(){Q(),F(),S("timeSources").innerHTML='<div class="row"><h2>Scene details</h2><button data-tm="close" class="subtle">Close</button></div><p>Each image covers the same 6.4 km square at '+a.name+". The viewport crops the square to fill your screen. Drag to see the edges.</p><p>10 m true colour (a fixed display stretch across all dates) and 20 m scene classification from Sentinel-2 Level 2A. Green shows the vegetation class. Percentages refer to the whole archive square, among pixels classified as vegetation, bare ground or water. The net change compares only pixels valid on both dates across the entire 6.4 km square. Each 20 m pixel represents about 0.04 ha. This is a change in classification, independent of your outline or zoom. Seasonal conditions and processing changes affect the results. A colour difference alone cannot establish habitat loss.</p>"+a.frames.map(ct=>"<p><b>"+yd(ct)+"</b> \xB7 "+ct.valid+'% valid<br><a target="_blank" rel="noopener" href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'+ct.scene+'">'+ct.scene+"</a></p>").join("")+"<small>Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026) via Earth Search and AWS.</small>",S("timeSources").showModal()}function Dt(ct){x=w(x*ct,1,6),W()}n.onclick=ct=>{let X=ct.target.closest("button")?.dataset;if(X){if(X.year!==void 0)return mt(+X.year);switch(X.tm){case"in":Dt(1.4);break;case"out":Dt(1/1.4);break;case"center":C(),W();break;case"info":Pt();break;case"close":S("timeSources").close();break;case"rgb":case"green":d=X.tm==="green",H();break;case"mode":wt();break;case"play":if(h){Q(),F();break}B=null,p=!0,u=0,h=setInterval(()=>{if(u===a.frames.length-1){Q(),F();return}u++,H()},1600),H();break}}},S("region").onchange=ct=>{Q(),B=null,a=t[+ct.target.value],R.clear(),c=0,u=a.frames.length-1,p=!1,m=50,C(),H()},M.onkeydown=ct=>{["ArrowRight","ArrowLeft"].includes(ct.key)&&(m=w(m+(ct.key==="ArrowRight"?3:-3),3,97),W(),ct.preventDefault())};for(let ct of[M,k])ct.onpointerdown=X=>{ct.setPointerCapture(X.pointerId),D={x:_,y:b,l:X.clientX,t:X.clientY}},ct.onpointermove=X=>{if(!ct.hasPointerCapture(X.pointerId)||!D)return;let nt=k.getBoundingClientRect(),_t=Math.max(nt.width,nt.height)*x;ct===M?m=w(100*(X.clientX-nt.left)/nt.width,3,97):(_=D.x-(X.clientX-D.l)/_t,b=D.y-(X.clientY-D.t)/_t),W()};k.onwheel=ct=>{ct.preventDefault(),Dt(ct.deltaY>0?.87:1.15)};let St=new ResizeObserver(()=>{k.width=U.clientWidth*1.5,k.height=U.clientHeight*1.5,W()});return St.observe(U),C(),H(),()=>{y=!0,Q(),St.disconnect(),R.clear(),n.remove()}}var p1={Box:xh,Map:Wh,Folder:Uh,Layers3:Cs,Bookmark:gh,Download:Do,ChevronDown:bh,Menu:Zh,Search:ld,Hand:Oh,Pentagon:ed,SquareDashedMousePointer:ac,Upload:xd,Globe2:nc,Scan:Bo,Plus:Fo,Minus:ko,Satellite:od,Layers:Cs,MapPin:Oo,Pencil:td,Check:yh,TriangleAlert:Ps,SlidersHorizontal:dd,ArrowRight:Lo,ArrowUpRight:Io,ArrowLeft:Ro,Compass:Th,Copy:Ah,Undo2:gd,Trash2:pd,FileJson:Rh,Printer:nd,Save:ad,X:zo,Leaf:Bh,ShieldCheck:ud,Info:Nh,LocateFixed:zh,Route:sd,Move:Kh,CheckCircle2:ec,LoaderCircle:rc,FilePlus2:Lh,ArrowLeftRight:ph,Droplets:Eh,Clock:Sh,MousePointer2:Jh,SquareDashed:lc,ChevronRight:Mh,RefreshCw:rd,FileText:Ih,FolderOpen:Dh,ShieldAlert:cd,Maximize2:qh,Minimize2:Xh,Mountain:Yh,Building2:_h,View:vd,Focus:Uo,Orbit:jh,UserRound:cc,LogOut:Vh,LockKeyhole:Hh,PanelRight:$h,History:kh,Tent:fd,Sparkles:oc,Play:id,Pause:Qh,Columns2:ic,Image:Fh,Shuffle:hd,Car:vh,Users:_d,ChevronLeft:wh,Eye:Ph,EyeOff:Ch,Move3d:sc,TreePine:md,MapPinned:Gh,RotateCcw:No},Ft=n=>document.getElementById(n),Ce=n=>'<i data-lucide="'+n+'"></i>',Bn=()=>Bm({icons:p1}),zn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),li=(n,t=2)=>Number(n).toLocaleString("en-US",{maximumFractionDigits:t}),en=n=>n>0&&n<50?"<0.01":li(n/1e4),Td=["#ddae67","#438c5f","#539fc2","#bb7959","#9fb956","#9394b5"],qo=["Bare or sparse","Vegetation","Water & wetland","Built-up land","Cropland","Unknown"],Rd=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs","Mangroves","Coastal sabkha","Seagrass"],m1=["ProtectedArea/MapServer/2","Critical_Habitats/MapServer/10","EnvironmentallySensitiveHabitats/MapServer/6","Critical_Habitats/MapServer/2","EnvironmentallySensitiveHabitats/MapServer/1","Critical_Habitats/MapServer/1"],g1="https://edp.ead.ae/server/rest/services/Enviroportal/",x1='<a href="https://esa-worldcover.org/en/data-access">\xA9 ESA WorldCover 2021</a> \xB7 Modified Copernicus Sentinel (2021, 2026)',Ld=[["Al Dhafra",23.94,52.88,8],["Liwa Oasis",23.1403,53.7771,15],["Al Mirfa",24.095,53.49,14],["Madinat Zayed",23.652,53.704,13],["Moreeb Dune",22.971,53.786,14],["Ghayathi",23.84,52.81,13],["Ruwais",24.112,52.729,13],["Sir Bani Yas Island",24.32,52.59,12],["Dalma Island",24.49,52.29,12],["Sila",24.06,51.75,13],["Al Dhannah",24.11,52.73,13],["Marawah Island",24.3,53.25,12]],Te=Be.default.map("map",{minZoom:7,maxZoom:19,zoomControl:!1,attributionControl:!1,zoomSnap:.25,maxBounds:[[21.5,49],[26.3,56.5]],maxBoundsViscosity:.85,preferCanvas:!1}).setView([23.1403,53.7771],16);Be.default.control.attribution({prefix:!1}).addTo(Te);Be.default.control.scale({imperial:!1,position:"bottomright",maxWidth:100}).addTo(Te);var bd={maxZoom:19,keepBuffer:1,updateWhenIdle:!0},Ad={sat:Be.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{...bd,attribution:'Imagery \xA9 <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community'}),street:Be.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{...bd,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}),cover:Be.default.tileLayer("/tiles/{z}/{x}/{y}.png",{...bd,maxNativeZoom:16,attribution:x1})},Vo,Wm,Ym=0,Ed=0;function Ei(n,t=4600){clearTimeout(Wm),(document.body.classList.contains("in3d")?Ft("world"):Ft("stage")).append(Ft("toast")),Ft("toast").textContent=n,Ft("toast").hidden=!1,Wm=setTimeout(()=>Ft("toast").hidden=!0,t)}function Id(n){Vo&&Te.removeLayer(Ad[Vo]),Vo=n,Ym=Ed=0,Ad[n].addTo(Te);for(let t of Ft("layers").children)t.classList.toggle("on",t.dataset.act===n);Ft("legend").hidden=n!=="cover",Ft("legend").innerHTML=qo.map((t,e)=>'<span><i class="dot" style="background:'+Td[e]+'"></i>'+t+"</span>").join("")}for(let n of["sat","street"])Ad[n].on("tileload",()=>{Vo===n&&Ed++}).on("tileerror",()=>{Vo===n&&++Ym>=4&&!Ed&&(Id("cover"),Ei("Online tiles unavailable. Showing local land cover."))});var _1=[[53.77536,23.14125],[53.77696,23.14193],[53.77933,23.14097],[53.77965,23.13972],[53.77774,23.13849],[53.77517,23.1391]],xn=n=>n.map(([t,e])=>[e,t]),Jm=n=>[n.latlng.lng,n.latlng.lat],pc=()=>crypto.randomUUID(),pt={id:pc(),name:"Liwa Oasis",A:null,B:null,exclude:[],radius:600,inputs:[1e3,1.5,60],checks:{},example:!0},Ie="A",ai="overview",Me="pan",Ne=[],Di=!1,cr=[],gi=!1,Ls=Be.default.layerGroup().addTo(Te),hc=Be.default.layerGroup().addTo(Te),qm=Be.default.layerGroup().addTo(Te);function v1(){if(qm.clearLayers(),Ft("stage").classList.toggle("far",Te.getZoom()<=12),!(Te.getZoom()>12))for(let[n,t,e]of Ld.slice(1,-2))Be.default.marker([t,e],{icon:Be.default.divIcon({className:"locality",html:n,iconSize:[120,20]}),interactive:!1}).addTo(qm)}Te.on("zoomend",v1);function _n(){let n=[pt.A,pt.B].filter(Boolean).flatMap(t=>t.coords);n.length?Te.fitBounds(xn(n),{paddingTopLeft:[75,110],paddingBottomRight:[75,100],maxZoom:17.5,animate:!1}):Cd()}function Cd(){Te.fitBounds([[22.55,51.47],[24.78,54.25]],{padding:[12,25]})}var y1=(n,t)=>'<div class="badge '+n+'"><b>'+n+"</b>"+en(t.area)+" ha</div>";function Os(){Ls.clearLayers();for(let n of pt.exclude)Be.default.polygon(xn(n),{color:"#f8c6c5",dashArray:"5 5",weight:2,fillColor:"#c33644",fillOpacity:.45,interactive:!1}).addTo(Ls);for(let n of["A","B"]){let t=pt[n];if(!t||Me==="draw"||(Me==="edit"||Me==="move")&&n===Ie)continue;let e=xn(t.coords),r=Ie===n,o=n==="A"?"#e1ff70":"#74ebfa";Be.default.polygon(e,{color:"#152d2b",weight:5,opacity:.5,fill:!1,interactive:!1}).addTo(Ls);let a=Be.default.polygon(e,{color:o,weight:r?3:2.5,fillOpacity:r?.24:.16,dashArray:r?null:"9,5",interactive:Me==="pan",bubblingMouseEvents:!1}).addTo(Ls);if(a.on("click",()=>Go(n)),r&&Me==="pan"&&e.length<40)for(let c of e)Be.default.circleMarker(c,{radius:4.8,fillColor:"#fff",color:"#1a4539",weight:1.8,fillOpacity:1,interactive:!1}).addTo(Ls);if(Me==="pan"){let c=a.getCenter();Be.default.marker(c,{icon:Be.default.divIcon({className:"siteBadge",html:y1(n,t),iconSize:[106,32]}),interactive:!0}).on("click",()=>Go(n)).addTo(Ls)}}}function Go(n){Me!=="pan"||!pt[n]||Di||(Ie=n,Os(),yn())}function ur(n){zr&&(Te.removeLayer(zr),zr=null),Me=n,Ne=[],cr=[],hc.clearLayers(),n!=="pan"&&Ft("stage").scrollIntoView({block:"nearest"}),(n==="edit"||n==="move")&&(_n(),Ne=structuredClone(pt[Ie].coords)),n==="pan"?(Te.doubleClickZoom.enable(),Te.getContainer().classList.remove("drawing")):(Te.doubleClickZoom.disable(),Te.getContainer().classList.add("drawing")),Ft("tools").hidden=n==="pan",Ft("toolbar").hidden=n!=="pan",Os(),Br(),yn()}function Br(){if(hc.clearLayers(),Me==="pan")return;let n=Me==="edit"||Me==="move";Ft("tools").innerHTML='<div class="toolText">'+(Me==="move"?"Drag the center handle to move":n?"Drag points \u2022 tap an edge to add \u2022 right-click to remove":(Me==="exclude"?"Exclude area":"New site")+" \xB7 "+Ne.length+" points \xB7 "+(Ne.length<3?"Tap map to add points":"Tap first point to close"))+'</div><div class="toolButtons"><button data-act="back" '+((n?!cr.length:!Ne.length)?"disabled":"")+">"+Ce("undo-2")+'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" '+(Ne.length<3||Di?"disabled":"")+">"+Ce("check")+(n?"Apply":"Finish")+"</button></div>",Bn();let t=Me==="exclude"?"#ff9a88":"#e2ff89",e=xn(Ne),r=(e.length>=3?Be.default.polygon:Be.default.polyline)(e,{color:t,weight:3,dashArray:"7 4",fillOpacity:.25,interactive:Me==="edit",bubblingMouseEvents:!1}).addTo(hc);Me==="edit"&&r.on("click",a=>{let c=Te.latLngToLayerPoint(a.latlng),u=-1,d=14;e.forEach((h,p)=>{let m=Be.default.LineUtil.pointToSegmentDistance(c,Te.latLngToLayerPoint(h),Te.latLngToLayerPoint(e[(p+1)%e.length]));m<d&&(d=m,u=p)}),u!==-1&&Ne.length<200&&(cr.push(structuredClone(Ne)),Ne.splice(u+1,0,Jm(a)),Br())}),(Me==="move"?[r.getCenter()]:e).forEach((a,c)=>{let u=Be.default.marker(a,{icon:Be.default.divIcon({className:"node "+(c?"":"first")+(Me==="move"?" moving":""),html:Me==="move"?Ce("move"):"",iconSize:Me==="move"?[38,38]:[14,14]}),draggable:n,keyboard:!0,autoPan:!0}).addTo(hc);u.on("click",()=>{!n&&c===0&&e.length>=3&&Dd()}),u.on("contextmenu",()=>{Me==="edit"&&Ne.length>3&&(cr.push(structuredClone(Ne)),Ne.splice(c,1),Br())}),u.on("dragstart",()=>cr.push(structuredClone(Ne))),u.on("drag",()=>{let d=u.getLatLng();Me==="move"?Ne=cr.at(-1).map(([h,p])=>[h+d.lng-a.lng,p+d.lat-a.lat]):Ne[c]=[d.lng,d.lat],r.setLatLngs(xn(Ne))}),u.on("dragend",Br)}),Bn()}Te.on("click",n=>{if(Ft("suggest").hidden=!0,!(!["draw","exclude"].includes(Me)||Di)){if(Ne.length>=200)return Ei("Limit of 200 points reached.");Ne.length&&n.latlng.distanceTo(xn([Ne.at(-1)])[0])<1||(Ne.push(Jm(n)),Br())}});async function vn(n,t="analyze"){let e=await fetch("/api/"+t,{method:n===void 0?"GET":"POST",signal:AbortSignal.timeout(45e3),headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),r=await e.json();if(!e.ok)throw Object.assign(Error(r.error||"Unable to process request."),{status:e.status});return r}function b1(n){let t=Be.default.latLng(n[1],n[0]),e=Ld.slice(1).map(([r,o,a])=>[t.distanceTo([o,a]),r]).sort((r,o)=>r[0]-o[0]);return e[0][0]<2e4?e[0][1]:"Al Dhafra"}async function Ds(n){if(!Di){Di=!0,yn();try{await n()}catch(t){Ei(t.message||"Unable to complete action.",7e3)}finally{Di=!1,yn(),Me!=="pan"&&Br()}}}async function Dd(){Ne.length<3||await Ds(async()=>{let n=Me,t=await vn({coords:Ne,exclude:pt.exclude});if(n==="exclude"){if(pt.exclude.length>=25)throw Error("Maximum of 25 exclusions reached.");let e=[...pt.exclude,t.coords],r=await vn({coords:pt.A.coords,exclude:e});pt.exclude=e,pt.A=r,pt.B=null,delete pt.checks.B,Ie="A",ai="overview"}else n==="draw"?mc(t):(Ie==="B"&&(t.distance=Te.distance(xn([pt.A.center])[0],xn([t.center])[0]),pt.total=null),pt[Ie]=t,delete pt.checks[Ie],pt.example=!1,Ie==="A"&&delete pt.origin,Ie==="A"&&(pt.B=null,delete pt.checks.B),ai="overview");gi=!0,ur("pan"),_n(),Ei(n==="exclude"?"Exclusion added. Run a new search.":"Footprint analyzed.")})}function mc(n,t){pt={...pt,revision:void 0,updated:void 0,total:null,id:pc(),A:n,B:null,exclude:[],name:t||b1(n.center),example:!1,origin:void 0,checks:{}},Ie="A",ai="overview"}async function dc(){await Ds(async()=>{let n=await vn({coords:pt.A.coords,radius:pt.radius,exclude:pt.exclude});pt.total=n.total,pt.B=n.best,delete pt.checks.B,Ie=pt.B?"B":"A",ai=pt.B?"compare":"overview",gi=!0,Os(),_n(),pt.B||Ei("No better location passed these filters. Try a wider radius or a different footprint.",7200)})}var Zm="";function yn(){ai!==Zm&&(Ft("insight").scrollTop=0,Zm=ai);let n=pt[Ie];if(!n){Ft("siteTop").innerHTML='<div class="empty">Reading environmental data\u2026</div>',Bn();return}let t=Ie;Ft("siteTop").innerHTML='<div class="row"><span class="eyebrow">'+(pt.example?"Example plan":"Site plan")+"</span>"+(pt.B?'<div class="switch"><button data-act="A" class="'+(t==="A"?"on":"")+'">Site A</button><button data-act="B" class="'+(t==="B"?"on":"")+'">Site B</button></div>':'<span class="ready">'+Ce("check-circle-2")+"Analyzed</span>")+'</div><div class="heading"><h1>'+zn(pt.name)+'</h1><button data-act="rename" aria-label="Rename site">'+Ce("pencil")+'</button></div><button class="copy" data-act="copy">'+Ce("map-pin")+n.center[1].toFixed(5)+"\xB0 N, "+n.center[0].toFixed(5)+"\xB0 E "+Ce("copy")+"</button>",Ft("tabs").innerHTML=[["overview","Overview"],["checks","Habitats"],["water","Refills"],...pt.B?[["compare","Compare"]]:[]].map(([r,o])=>'<button data-act="'+r+'" class="'+(ai===r?"on":"")+'">'+o+"</button>").join("");let e=pt.checks[t];Ft("insight").innerHTML=ai==="overview"?M1(n,e):ai==="checks"?S1(e):ai==="water"?A1():T1(),Ft("foot").innerHTML=Me!=="pan"?'<div class="muted">Finish drawing or cancel to return to your plan.</div>':Di?'<button class="green wide" disabled>'+Ce("loader-circle")+"Processing\u2026</button>":ai==="compare"?'<button class="green wide" data-act="reject">'+Ce("refresh-cw")+'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>':'<div class="split"><button class="green" data-act="find">'+Ce("route")+(pt.B?"Search again":"Find alternative")+Ce("arrow-right")+'</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">'+Ce("sliders-horizontal")+'</button></div><div class="fine">Same shape \xB7 '+li(pt.radius)+" m radius \xB7 Land cover only</div>",ai==="water"&&Km(),Bn()}function w1(n,t){return'<div class="stats">'+[n,t].map(([e,r,o])=>"<div><span>"+e+"</span><b>"+r+" <em>"+o+"</em></b></div>").join("")+"</div>"}function M1(n,t){let e=n.cover.map((c,u)=>({n:c,i:u,p:c/n.area*100})).sort((c,u)=>u.n-c.n),r=c=>c>0&&c<.05?"&lt;0.1":li(c,1),o=t?.counts.some(c=>c>0),a="ESA WorldCover 2021"+(n.sentinel?" + Sentinel-2, Dec 2026"+(n.sentinel<.999?" ("+li(n.sentinel*100,1)+"% coverage)":""):"");return w1(["Site area",en(n.area),"ha"],["Perimeter",n.perimeter<1e3?li(n.perimeter,0):li(n.perimeter/1e3),n.perimeter<1e3?"m":"km"])+(pt.example&&!pt.origin&&!pt.B?'<button class="tryChallenge" data-act="challenge">'+Ce("sparkles")+"Take the Liwa Challenge"+Ce("arrow-right")+"</button>":"")+'<div class="row"><h2>Land cover</h2><button data-act="sources" class="subtle" aria-label="Land cover method">'+Ce("info")+'</button></div><div class="stack">'+e.map(({p:c,i:u})=>'<div style="background:'+Td[u]+";width:"+c+'%"></div>').join("")+"</div>"+e.filter(({n:c},u)=>c>.01||u<3).map(({i:c,n:u,p:d})=>'<div class="metric"><span><i class="dot" style="background:'+Td[c]+'"></i>'+qo[c]+"</span><small>"+en(u)+" ha</small><b>"+r(d)+"%</b></div>").join("")+'<div class="sourceLine">'+a+" \xB7 "+n.resolution+" m grid</div>"+(n.excluded||n.cover[2]+n.cover[3]+n.cover[4]+n.cover[5]>.001?'<div class="warn">'+Ce("triangle-alert")+(n.excluded?"Overlaps a drawn exclusion.":"Overlaps land classes excluded from alternatives.")+"</div>":"")+'<button class="callout" data-act="checks">'+Ce("shield-alert")+"<span><b>"+(o?"Habitat overlap flagged":t?"Habitat review":"Check sensitive habitats")+"</b><small>"+(o?"Review official matches before planning.":t?"View the last screening result.":"Sparse desert may be sensitive habitat.")+"</small></span>"+Ce("chevron-right")+'</button><div class="miniActions"><button data-act="move">'+Ce("move")+'Move site</button><button data-act="exclude">'+Ce("square-dashed")+"Add exclusion</button></div>"+(pt.exclude.length?'<button class="text" data-act="undoEx">Undo last exclusion ('+pt.exclude.length+")</button>":"")}function S1(n){return"<h2>Habitat screening</h2><p>Query Environment Agency \u2013 Abu Dhabi (EAD) for intersections with site "+Ie+". Each result counts mapped features, not hectares.</p>"+Rd.map((t,e)=>{let r=n?.counts[e];return'<div class="check"><a target="_blank" rel="noopener" href="'+g1+m1[e]+'">'+t+" "+Ce("arrow-up-right")+'</a><b class="'+(r>0?"amber":"")+'">'+(n?r==null?"Unknown":r===0?"No match":r+" found":"\u2014")+"</b></div>"}).join("")+(n?'<p class="muted">'+zn(new Date(n.time).toLocaleString())+"</p>":"")+'<p class="warn">'+Ce("triangle-alert")+'A match requires review. A zero count or missing layer cannot establish clearance.</p><button class="rim wide" data-act="runChecks" '+(Di?"disabled":"")+">"+Ce("shield-check")+(n?"Refresh":"Check")+" site "+Ie+' with EAD</button><small class="note">This sends the selected polygon to EAD. Use only locations you may share. Protected areas include proposed sites. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'}function T1(){let{A:n,B:t}=pt,e=n.cover[1]-t.cover[1];return"<h2>Site comparison</h2><p>"+li(t.distance,0)+" m between centers \xB7 "+(pt.total===null?"Manual comparison":li(pt.total)+" positions tested")+"</p>"+(Math.abs(n.area-t.area)>5?'<p class="warn">Footprints differ in size. A: '+en(n.area)+" ha \xB7 B: "+en(t.area)+" ha</p>":"")+'<div class="result"><b>'+en(Math.abs(e))+" ha</b><div>"+(Math.abs(e)<.01?"No change in":e>0?"Less":"More")+' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>'+qo.map((r,o)=>'<div class="metric"><span>'+r+"</span><b>"+en(n.cover[o])+"</b><b>"+en(t.cover[o])+"</b></div>").join("")+'<p>Search excludes water, developed land, crops, unknown cells and your exclusions. It favors lower vegetation overlap, then shorter moves.</p><button class="rim wide" data-act="reviewB">Review site B habitats '+Ce("arrow-right")+'</button><small class="note">Local permissions and access remain unverified. Check official layers for both sites.</small>'}function A1(){return"<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>"+["Visitor-days","Beverage litres per visitor-day","Share supplied by refills (%)"].map((n,t)=>"<label>"+n+'<input id="water'+t+'" data-water="'+t+'" type="number" min="0" step="'+(t===1?"0.1":"1")+'" max="'+[1e7,100,100][t]+'" value="'+pt.inputs[t]+'"></label>').join("")+'<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'}function Km(){let n=[0,1,2].map(a=>Ft("water"+a));if(n.some(a=>!a.value||!a.validity.valid)){Ft("waterResult").textContent="Enter valid nonnegative values and 0\u2013100%.";return}pt.inputs=n.map(a=>+a.value);let[t,e,r]=pt.inputs,o=t*e*r/100;Ft("waterResult").innerHTML='<div class="result"><b>'+li(o)+" L</b>via refills out of "+li(t*e)+" L<br>"+li(o*2)+" half-litre bottle equivalents</div>"}function nn(n,t){Ft("modal").innerHTML='<div class="row"><h2>'+n+'</h2><button class="subtle" data-act="close" aria-label="Close">'+Ce("x")+"</button></div>"+t,Ft("dialog").open||Ft("dialog").showModal(),Bn()}var mn=()=>Ft("dialog").close(),$e=(n,t,e,r="")=>'<button class="option" data-act="'+n+'">'+Ce(t)+"<span>"+e+(r?"<small>"+r+"</small>":"")+"</span>"+Ce("chevron-right")+"</button>",Ud="darb.earth.v2",fc=[],wd=!1;function E1(){nn("Explore Darb Earth","<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. Compare the two sites and see how much vegetation each covers.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to check agency records. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Twin</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Agency checks share the selected boundary with EAD on request.</small>"+$e("challenge","sparkles","Take the Liwa Challenge","Pick a site and uncover a habitat conflict")+$e("event","tent","Plan in 3D","Place tents, parking and refill points")+$e("time","history","Satellite time machine","Compare six dates across Al Dhafra")+$e("sample","map-pin","Open Liwa example")+$e("close","arrow-right","Continue exploring"))}function Od(){let n=JSON.parse(localStorage.getItem(Ud)||"[]");if(!Array.isArray(n))throw Error("Browser storage is unavailable.");return n}async function Xm(n=!1){if(wd)return;wd=!0;let t=pt,e=structuredClone(pt),r=JSON.stringify(pt);n&&(e.id=pc(),delete e.revision,e.name=e.name.slice(0,44)+" copy");let o=document.querySelector("header [data-act=save]");o.disabled=!0;try{{let a=Od().filter(c=>c.id!==e.id);e.updated=Date.now(),localStorage.setItem(Ud,JSON.stringify([e,...a]))}pt===t&&(JSON.stringify(pt)===r&&(gi=!1),Object.assign(pt,{id:e.id,name:e.name,updated:e.updated,revision:e.revision}),gn&&Ft("planTitle")?Ft("planTitle").textContent=pt.name:yn()),Ei("Saved in My plans on this browser.")}catch(a){nn("Save interrupted","<p>"+zn(a.message)+"</p>"+(a.status===409?$e("saveCopy","copy","Save as a new plan")+$e("plans","folder","My plans"):"")+$e("download","download","Export GeoJSON"))}finally{o.disabled=!1,wd=!1}}async function jm(){fc=Od();let n=fc;nn("My plans","<p>Saved in this browser. Export GeoJSON for a portable copy.</p>"+(n.length?'<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>':"")+'<div id="savedRows">'+n.map((t,e)=>'<div class="flex">'+$e("load"+e,"folder-open",zn(t.name),en(t.area??t.A.area)+" ha \xB7 "+new Date(t.updated).toLocaleDateString()+(t.revision?" \xB7 v"+t.revision:""))+'<button class="subtle" aria-label="Delete plan" data-act="delete'+e+'">'+Ce("trash-2")+"</button></div>").join("")+'<p class="empty" '+(n.length?"hidden":"")+">No plans found.</p></div>"+$e("new","file-plus-2","Draw a new site")+$e("import","upload","Import GeoJSON")+$e("sample","map-pin","Open Liwa example")),n.length&&(Ft("filterPlans").oninput=t=>{let e=0;Ft("savedRows").querySelectorAll(".flex").forEach((r,o)=>{r.hidden=!n[o].name.toLowerCase().includes(t.target.value.trim().toLowerCase()),r.hidden||e++}),Ft("savedRows").querySelector(".empty").hidden=!!e})}async function C1(n){let t=fc[n];confirm("Delete this saved plan?")&&(localStorage.setItem(Ud,JSON.stringify(Od().filter(e=>e.id!==t.id))),t.id===pt.id&&(pt.id=pc(),delete pt.revision,gi=!0),await jm())}async function P1(n){if(!Wo())return;let e=fc[n];Us("planner"),pt=e,Ie="A",ai="overview",gi=!1,mn(),ur("pan"),_n()}async function Md(n){try{await n()}catch(t){nn("Workspace unavailable","<p>"+zn(t.message)+"</p>"+$e("plans","refresh-cw","Retry"))}}async function R1(){if(Id("sat"),await Qm(),!pt.A)throw Error("Unable to read environmental data.");eg()}async function $m(){try{await R1()}catch(n){nn("Darb Earth is unavailable","<p>"+zn(n.message)+"</p>"+$e("retryStart","refresh-cw","Reconnect"))}}function L1(){nn("Data sources",'<h3>Satellite time machine</h3><p>36 Sentinel-2 Level 2A scenes across six 6.4 km windows. Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026). See Scene details for acquisition IDs, dates and classification limits.</p><h3>3D surface \xB7 Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011\u20132015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>'+Ql+'</small><h3>Buildings \xB7 Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover \xB7 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 \xB7 6 December 2026</h3><p>Two 4.2 \xD7 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site '+Ie+": "+li(pt[Ie].sentinel*100,1)+'%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>Live counts from <a href="https://edp.ead.ae/" target="_blank">EAD</a> are requested only when you run a habitat check. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search translates your shape in 10 m steps. Always verify roads, ownership and protected boundaries locally.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles \xA9 Esri and contributors. Street tiles \xA9 OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>')}function I1(){return{type:"FeatureCollection",features:[pt.A,pt.B,...pt.exclude.map(n=>({coords:n}))].map((n,t)=>{if(!n)return null;let e=n.coords.slice();e.reduce((a,[c,u],d)=>{let[h,p]=e[(d+1)%e.length];return a+c*p-u*h},0)<0&&e.reverse();let o=["A","B"][t]||"exclusion";return{type:"Feature",geometry:{type:"Polygon",coordinates:[[...e,e[0]]]},properties:{name:pt.name,event_layout:n.layout||void 0,role:o,area_m2:n.area,perimeter_m:n.perimeter,land_cover_m2:n.cover&&Object.fromEntries(qo.map((a,c)=>[a,n.cover[c]])),grid_m:n.resolution,terrain_summary:n.terrain??null,terrain_credit:n.terrain?Ql:void 0,projection:n.epsg,sentinel_fraction:n.sentinel,radius_m:pt.radius,refill_inputs:pt.inputs,checks:pt.checks[o],layer_order:Rd,source:"ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 \xB7 \xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",review:"Preliminary. Verify all boundaries locally."}}}).filter(Boolean)}}function D1(){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(I1(),null,2)],{type:"application/geo+json"})),n.download=pt.name.replace(/[^\p{L}\p{N} -]/gu,"")+" - Darb Earth.geojson",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e3)}function U1(){let[n,t,e]=pt.inputs;Ft("print").innerHTML="<h1>Darb Earth \xB7 "+zn(pt.name)+"</h1><p>Al Dhafra \u2022 "+new Date().toLocaleString()+" \xB7 Preliminary site screening</p>"+["A","B"].filter(r=>pt[r]).map(r=>{let o=pt[r],a=pt.checks[r];return"<h2>Site "+r+" \xB7 "+en(o.area)+" ha</h2><p>"+o.center.slice().reverse().map(c=>c.toFixed(6)).join(", ")+" \xB7 Perimeter "+li(o.perimeter)+" m \xB7 Grid "+o.resolution+" m</p><p>"+qo.map((c,u)=>c+" "+en(o.cover[u])+" ha").join(" \xB7 ")+(o.terrain?"</p><p>Surface elevation "+li(o.terrain.minimum,0)+" to "+li(o.terrain.maximum,0)+" m \xB7 Mean surface slope "+li(o.terrain.slope,1)+"\xB0":"")+"</p><p>Official checks: "+(a?Rd.map((c,u)=>c+" "+(a.counts[u]??"unknown")).join(" \xB7 ")+" ("+new Date(a.time).toLocaleString()+")":"not requested")+"</p>"}).join("")+"<h2>Refill scenario</h2><p>"+n+" visitor-days \xD7 "+t+" L \xD7 "+e+"% = "+li(n*t*e/100)+" L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. "+(pt.A.terrain?Ql:"")+"</small>",window.print()}function Wo(){return!gi||confirm("Replace your current plan? Unsaved changes will be lost.")}function Sd(n){let t=n.type==="Feature"?n.geometry:n;if(t.type!=="Polygon"||t.coordinates.length!==1)throw Error("Use a single-ring GeoJSON Polygon without holes.");let e=t.coordinates[0].map(r=>r.slice(0,2));return JSON.stringify(e.at(-1))===JSON.stringify(e[0])&&e.pop(),e}Ft("geo").onchange=async n=>{let t=n.target.files[0];n.target.value="",!(!t||!Wo())&&await Ds(async()=>{if(t.size>1e6)throw Error("Use a GeoJSON file smaller than 1 MB.");let e=JSON.parse(await t.text()),r=e.type==="FeatureCollection"?e.features:[e];if(!r.length||r.length>27||r.slice(1).some(p=>!["B","exclusion"].includes(p.properties?.role)))throw Error("Choose a single Polygon or a Darb Earth export.");let o=r[0],a=r.filter(p=>p.properties?.role==="exclusion").map(Sd),c=await vn({coords:Sd(o),exclude:a}),u=r.find(p=>p.properties?.role==="B"),d=u?await vn({coords:Sd(u),exclude:a}):null;d&&(d.distance=Te.distance(xn([c.center])[0],xn([d.center])[0])),mc(c,String(o.properties?.name||t.name.replace(/\.[^.]*$/,"")).slice(0,50)),pt.exclude=a,pt.B=d,pt.total=null,[300,600,1e3,2e3].includes(o.properties?.radius_m)&&(pt.radius=o.properties.radius_m);let h=o.properties?.refill_inputs;Array.isArray(h)&&h.length===3&&h.every((p,m)=>Number.isFinite(p)&&p>=0&&p<=[1e7,100,100][m])&&(pt.inputs=h),gi=!0,ur("pan"),_n(),Ei("Imported and reanalyzed. Recheck habitats for this plan.")})};var Is=[],zr=null;function kd(){let n=Ft("search").value.trim().toLowerCase(),t=n.split(/[,\s]+/).map(Number);Is=Ld.filter(([e])=>e.toLowerCase().includes(n)),t.length===2&&t[0]>=22.5&&t[0]<=25.35&&t[1]>=51&&t[1]<=54.65&&Is.unshift(["Coordinates",...t,16]),Ft("suggest").hidden=!1,Ft("suggest").innerHTML='<span class="eyebrow">'+(n?"Search results":"Explore Al Dhafra")+"</span>"+Is.map(([e,r,o],a)=>'<button data-act="loc'+a+'">'+Ce("map-pin")+e+"<small>"+r.toFixed(3)+", "+o.toFixed(3)+"</small></button>").join("")+(Is.length?"":"<p>Search a listed place or enter latitude, longitude within the region.</p>"),Bn()}Ft("search").onfocus=kd;Ft("search").oninput=kd;Ft("search").onkeydown=n=>{n.key==="Enter"&&Is.length&&xc("loc0")};async function Qm(){await Ds(async()=>{let n=await vn({coords:_1});mc(n,"Liwa Oasis"),pt.example=!0,pt.radius=600,gi=!1,ur("pan"),_n()})}var gn=null,Pd=null,Fd="planner",Ho=0,O1={step:0,choice:0,active:0},tg=["planner","twin","event","time","challenge"];function eg(){let n=location.hash.slice(1);Us(tg.includes(n)?n:"planner")}function Nd(n){Fd=n,document.body.dataset.view=n,document.querySelectorAll("nav [data-act],#mobileViews [data-act]").forEach(e=>{e.classList.toggle("selected",e.dataset.act===n),e.dataset.act===n?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")});let t=n==="planner"?"":"#"+n;location.hash!==t&&history.replaceState(null,"",location.pathname+location.search+t)}function k1(){++Ho,Pd?.(),Pd=null,Ft("feature").hidden=!0,Ft("feature").replaceChildren(),document.body.classList.remove("featureOpen")}async function Us(n){if(Di||!pt.A)return;if(Me!=="pan")return Ei("Finish drawing or cancel before changing views.");if(mn(),gn&&gc(),k1(),Nd(n),window.scrollTo(0,0),n==="planner"){Te.invalidateSize(),zr==null&&_n();return}if(n==="twin"||n==="event")return F1(n==="event");let t=Ho;document.body.classList.add("featureOpen"),Ft("feature").hidden=!1,Ft("feature").innerHTML='<div id="featureBusy" role="status">Opening '+(n==="time"?"satellite archive":"Liwa Challenge")+"\u2026</div>";try{let e=await fetch(n==="time"?"/archive/index.json":"/liwa.json",{signal:AbortSignal.timeout(3e4)});if(!e.ok)throw Error();let r=await e.json();if(t!==Ho)return;let o=document.createElement("div");Ft("feature").replaceChildren(o),Pd=n==="time"?Gm(o,r,pt[Ie],Bn):zm(o,r,async(a,c)=>{if(Wo())try{let u=await vn({coords:a.coords});if(t!==Ho)return;mc(u,"Liwa \xB7 Site "+c),pt.example=!0,pt.origin=c,gi=!1,pt.checks.A={counts:a.counts,time:Date.parse(a.time)},Os(),yn(),Us("event")}catch(u){nn("Unable to open site","<p>"+zn(u.message)+"</p>")}},O1)}catch(e){if(Ho!==t)return;console.error(e),Ft("feature").innerHTML='<div id="featureBusy"><button class="green" data-act="'+n+'">Could not load view \xB7 Retry</button></div>'}}window.addEventListener("hashchange",eg);function F1(n=!1){if(!(gn||Di||!pt.A)){if(Me!=="pan")return Ei("Finish your outline before opening the 3D twin.");mn(),document.body.classList.add("in3d"),document.querySelector('nav [data-act="planner"]').classList.remove("selected"),Nd(n?"event":"twin"),gn=Om({studio:n,changed:()=>{gi=!0},state:pt,selected:Ie,api:vn,ink:Bn,onSelect:t=>{Ie=t},leave:gc}),window.scrollTo(0,0)}}function gc(n=!1){gn&&(Ft("stage").append(Ft("toast")),gn(),gn=null,Nd("planner"),document.body.classList.remove("in3d"),document.querySelector('nav [data-act="planner"]').classList.add("selected"),document.querySelector('nav [data-act="twin"]').classList.remove("selected"),Te.invalidateSize(),Os(),yn(),window.scrollTo(0,0),n&&(pt.B?(ai="compare",yn(),_n()):dc()))}function xc(n){if(n==="retryStart")return mn(),$m();if(n==="guide")return E1();if(n==="saveCopy")return mn(),Xm(!0);if(tg.includes(n))return Us(n);if(n==="layoutFile"){mn();let t=pt[Ie].layout;if(!t)return;let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(Pf(t),null,2)],{type:"application/geo+json"})),e.download="Darb-Earth-layout.geojson",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e3);return}if(Fd!=="planner"&&["new","sample","import"].includes(n)&&Us("planner"),gn&&["planner","import","new","sample"].includes(n)&&gc(),!(Di&&!["close","plus","minus","fit","sat","cover","street"].includes(n))){if(n==="close"){mn();return}if(n.startsWith("loc")){let[t,e,r,o]=Is[+n.slice(3)];Ft("suggest").hidden=!0,Ft("search").blur(),Ft("search").value="",zr&&Te.removeLayer(zr),t==="Al Dhafra"?Cd():(Te.setView([e,r],o,{animate:!1}),zr=Be.default.circleMarker([e,r],{color:"white",weight:3,fillColor:"#136ac3",fillOpacity:1,radius:7,interactive:!1}).addTo(Te)),Ei("Viewing "+t+". Draw a site to analyze this location.");return}if(n==="search"){Ft("suggest").hidden?kd():Ft("suggest").hidden=!0;return}if(["sat","street","cover"].includes(n)){Id(n);return}if(n==="extent")return Cd();if(n==="fit"||n==="planner")return _n();if(n==="plus")return Te.zoomIn();if(n==="minus")return Te.zoomOut();if(n==="cancel"||n==="pan")return ur("pan");if(n==="back"){["draw","exclude"].includes(Me)?Ne.pop():cr.length&&(Ne=cr.pop()),Br();return}if(n==="finish")return Dd();if(Me!=="pan")return Ei("Finish the outline or cancel drawing first.");if(pt.A){if(["overview","checks","water","compare"].includes(n)){ai=n,yn(),Ft("insight").scrollTop=0;return}if(["A","B"].includes(n))return Go(n);if(n==="reviewB"){ai="checks",Go("B");return}if(n==="find")return Ft("stage").scrollIntoView({block:"nearest"}),dc();if(n==="runChecks")return Ds(async()=>{let t=Ie,e=await vn({coords:pt[t].coords},"ead");pt.checks[t]={counts:e.counts,time:Date.now()},gi=!0,Ei(e.counts.some(r=>r===null)?"Some official checks are unavailable. Retry later.":"Official counts updated for site "+t)});if(n==="reject"||n==="undoEx")return Ds(async()=>{let t=pt.exclude.slice();n==="reject"?t.push(pt.B.coords):t.pop();let e=await vn({coords:pt.A.coords,exclude:t});pt.A=e,pt.exclude=t,pt.B=null,delete pt.checks.B,Ie="A",ai="overview",gi=!0,Os()}).then(()=>{n==="reject"&&!pt.B&&dc()});if(n==="clearB"){pt.B=null,delete pt.checks.B,ai="overview",gi=!0,Go("A"),_n();return}if(n==="settings")return nn("Alternative search",'<p>Translate site A without rotating or resizing it. Positions are 10 m apart. The search skips drawn exclusions, built-up areas, cropland, water, wetlands and unknown cells.</p><label>Maximum move from A<select id="radius">'+[300,600,1e3,2e3].map(t=>'<option value="'+t+'" '+(t===pt.radius?"selected":"")+">"+li(t)+" m</option>").join("")+'</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>');if(n==="applyRadius")return pt.radius=+Ft("radius").value,mn(),dc();if(n==="rename"){nn("Site name",'<label>Plan name<input id="rename" maxlength="50" value="'+zn(pt.name)+'"></label><button class="green wide" data-act="update">Update name</button>'),Ft("rename").select();return}if(n==="update"){if(!Ft("rename").value.trim())return;pt.name=Ft("rename").value.trim(),gi=!0,mn(),yn();return}if(n==="exports")return nn("Export plan",(pt[Ie].layout?$e("layoutFile","tent","3D event layout","Individual structures and guide links \xB7 GeoJSON"):"")+$e("download","file-json","GeoJSON","Footprints, exclusions and assessment results")+$e("print","printer","Print site brief","Print or save as PDF in your browser"));if(n==="plans")return Md(jm);if(n==="sources")return L1();if(n==="menu")return nn("Darb Earth",$e("plans","folder","My plans")+$e("sources","layers","Data sources")+$e("import","upload","Import GeoJSON"));if(n.startsWith("delete"))return Md(()=>C1(+n.slice(6)));if(n.startsWith("load"))return Md(()=>P1(+n.slice(4)));if(n==="save")return Xm();if(n==="copy")return navigator.clipboard.writeText(pt[Ie].center.slice().reverse().map(t=>t.toFixed(6)).join(", ")).then(()=>Ei("Coordinates copied.")).catch(()=>Ei("Clipboard unavailable."));if(mn(),n==="download")return D1();if(n==="print")return U1();if(n==="sample"&&Wo())return Qm();if(n==="import")return Ft("geo").click();if(n==="draw"||n==="new"){Wo()&&(ur("draw"),Ft("stage").scrollIntoView({block:"nearest"}));return}if(["exclude","edit","move"].includes(n))return ur(n)}}}document.addEventListener("exportlayout",()=>xc("layoutFile"));document.addEventListener("click",n=>{n.target.closest("#searchBox")||(Ft("suggest").hidden=!0);let t=n.target.closest("button[data-act]");t&&!t.disabled&&xc(t.dataset.act)});document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!Ft("dialog").open&&!document.querySelector("#timeSources[open]")&&!Ft("feature").firstElementChild?.shadowRoot?.querySelector("dialog[open]")){if(gn&&Ft("twin").classList.contains("expanded"))return Ft("twin").querySelector("[data-model=expand]").click();if(gn)return gc();if(Fd!=="planner")return Us("planner");Ft("suggest").hidden=!0,Me!=="pan"&&!Di&&ur("pan")}n.key==="Enter"&&n.target.id==="rename"&&xc("update"),n.key==="Enter"&&Me!=="pan"&&!Di&&n.target.tagName!=="BUTTON"&&n.target.tagName!=="INPUT"&&Dd()});document.addEventListener("input",n=>{n.target.dataset.water!=null&&(gi=!0,Km())});window.addEventListener("beforeunload",n=>{(gi||Me!=="pan")&&(n.preventDefault(),n.returnValue=!0)});new ResizeObserver(()=>Te.invalidateSize()).observe(Ft("stage"));Bn();$m();})();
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
