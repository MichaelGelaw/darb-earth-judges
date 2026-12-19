(()=>{var sx=Object.create;var Pf=Object.defineProperty;var ax=Object.getOwnPropertyDescriptor;var lx=Object.getOwnPropertyNames;var cx=Object.getPrototypeOf,ux=Object.prototype.hasOwnProperty;var hx=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var dx=(n,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of lx(t))!ux.call(n,s)&&s!==e&&Pf(n,s,{get:()=>t[s],enumerable:!(r=ax(t,s))||r.enumerable});return n};var fx=(n,t,e)=>(e=n!=null?sx(cx(n)):{},dx(t||!n||!n.__esModule?Pf(e,"default",{value:n,enumerable:!0}):e,n));var Xm=hx((nc,qm)=>{(function(n,t){typeof nc=="object"&&typeof qm<"u"?t(nc):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(nc,(function(n){"use strict";var t="1.9.4";function e(i){var o,l,f,v;for(l=1,f=arguments.length;l<f;l++){v=arguments[l];for(o in v)i[o]=v[o]}return i}var r=Object.create||(function(){function i(){}return function(o){return i.prototype=o,new i}})();function s(i,o){var l=Array.prototype.slice;if(i.bind)return i.bind.apply(i,l.call(arguments,1));var f=l.call(arguments,2);return function(){return i.apply(o,f.length?f.concat(l.call(arguments)):arguments)}}var a=0;function c(i){return"_leaflet_id"in i||(i._leaflet_id=++a),i._leaflet_id}function u(i,o,l){var f,v,A,q;return q=function(){f=!1,v&&(A.apply(l,v),v=!1)},A=function(){f?v=arguments:(i.apply(l,arguments),setTimeout(q,o),f=!0)},A}function h(i,o,l){var f=o[1],v=o[0],A=f-v;return i===f&&l?i:((i-v)%A+A)%A+v}function d(){return!1}function p(i,o){if(o===!1)return i;var l=Math.pow(10,o===void 0?6:o);return Math.round(i*l)/l}function m(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function x(i){return m(i).split(/\s+/)}function _(i,o){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?r(i.options):{});for(var l in o)i.options[l]=o[l];return i.options}function b(i,o,l){var f=[];for(var v in i)f.push(encodeURIComponent(l?v.toUpperCase():v)+"="+encodeURIComponent(i[v]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var T=/\{ *([\w_ -]+) *\}/g;function y(i,o){return i.replace(T,function(l,f){var v=o[f];if(v===void 0)throw new Error("No value provided for variable "+l);return typeof v=="function"&&(v=v(o)),v})}var g=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function I(i,o){for(var l=0;l<i.length;l++)if(i[l]===o)return l;return-1}var P="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function w(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var O=0;function k(i){var o=+new Date,l=Math.max(0,16-(o-O));return O=o+l,window.setTimeout(i,l)}var U=window.requestAnimationFrame||w("RequestAnimationFrame")||k,V=window.cancelAnimationFrame||w("CancelAnimationFrame")||w("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function S(i,o,l){if(l&&U===k)i.call(o);else return U.call(window,s(i,o))}function M(i){i&&V.call(window,i)}var C={__proto__:null,extend:e,create:r,bind:s,get lastId(){return a},stamp:c,throttle:u,wrapNum:h,falseFn:d,formatNum:p,trim:m,splitWords:x,setOptions:_,getParamString:b,template:y,isArray:g,indexOf:I,emptyImageUrl:P,requestFn:U,cancelFn:V,requestAnimFrame:S,cancelAnimFrame:M};function z(){}z.extend=function(i){var o=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=o.__super__=this.prototype,f=r(l);f.constructor=o,o.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(o[v]=this[v]);return i.statics&&e(o,i.statics),i.includes&&(Z(i.includes),e.apply(null,[f].concat(i.includes))),e(f,i),delete f.statics,delete f.includes,f.options&&(f.options=l.options?r(l.options):{},e(f.options,i.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,q=f._initHooks.length;A<q;A++)f._initHooks[A].call(this)}},o},z.include=function(i){var o=this.prototype.options;return e(this.prototype,i),i.options&&(this.prototype.options=o,this.mergeOptions(i.options)),this},z.mergeOptions=function(i){return e(this.prototype.options,i),this},z.addInitHook=function(i){var o=Array.prototype.slice.call(arguments,1),l=typeof i=="function"?i:function(){this[i].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function Z(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=g(i)?i:[i];for(var o=0;o<i.length;o++)i[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var F={on:function(i,o,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],o);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],o,l)}return this},off:function(i,o,l){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var f in i)this._off(f,i[f],o);else{i=x(i);for(var v=arguments.length===1,A=0,q=i.length;A<q;A++)v?this._off(i[A]):this._off(i[A],o,l)}return this},_on:function(i,o,l,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(i,o,l)===!1){l===this&&(l=void 0);var v={fn:o,ctx:l};f&&(v.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(v)}},_off:function(i,o,l){var f,v,A;if(this._events&&(f=this._events[i],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,A=f.length;v<A;v++)f[v].fn=d;delete this._events[i];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var q=this._listens(i,o,l);if(q!==!1){var Q=f[q];this._firingCount&&(Q.fn=d,this._events[i]=f=f.slice()),f.splice(q,1)}}},fire:function(i,o,l){if(!this.listens(i,l))return this;var f=e({},o,{type:i,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var v=this._events[i];if(v){this._firingCount=this._firingCount+1||1;for(var A=0,q=v.length;A<q;A++){var Q=v[A],st=Q.fn;Q.once&&this.off(i,st,Q.ctx),st.call(Q.ctx||this,f)}this._firingCount--}}return l&&this._propagateEvent(f),this},listens:function(i,o,l,f){typeof i!="string"&&console.warn('"string" type argument expected');var v=o;typeof o!="function"&&(f=!!o,v=void 0,l=void 0);var A=this._events&&this._events[i];if(A&&A.length&&this._listens(i,v,l)!==!1)return!0;if(f){for(var q in this._eventParents)if(this._eventParents[q].listens(i,o,l,f))return!0}return!1},_listens:function(i,o,l){if(!this._events)return!1;var f=this._events[i]||[];if(!o)return!!f.length;l===this&&(l=void 0);for(var v=0,A=f.length;v<A;v++)if(f[v].fn===o&&f[v].ctx===l)return v;return!1},once:function(i,o,l){if(typeof i=="object")for(var f in i)this._on(f,i[f],o,!0);else{i=x(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],o,l,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[c(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[c(i)],this},_propagateEvent:function(i){for(var o in this._eventParents)this._eventParents[o].fire(i.type,e({layer:i.target,propagatedFrom:i.target},i),!0)}};F.addEventListener=F.on,F.removeEventListener=F.clearAllEventListeners=F.off,F.addOneTimeEventListener=F.once,F.fireEvent=F.fire,F.hasEventListeners=F.listens;var W=z.extend(F);function N(i,o,l){this.x=l?Math.round(i):i,this.y=l?Math.round(o):o}var j=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};N.prototype={clone:function(){return new N(this.x,this.y)},add:function(i){return this.clone()._add(G(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(G(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new N(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new N(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=j(this.x),this.y=j(this.y),this},distanceTo:function(i){i=G(i);var o=i.x-this.x,l=i.y-this.y;return Math.sqrt(o*o+l*l)},equals:function(i){return i=G(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=G(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function G(i,o,l){return i instanceof N?i:g(i)?new N(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new N(i.x,i.y):new N(i,o,l)}function tt(i,o){if(i)for(var l=o?[i,o]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}tt.prototype={extend:function(i){var o,l;if(!i)return this;if(i instanceof N||typeof i[0]=="number"||"x"in i)o=l=G(i);else if(i=mt(i),o=i.min,l=i.max,!o||!l)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=l.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(i){return G((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return G(this.min.x,this.max.y)},getTopRight:function(){return G(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var o,l;return typeof i[0]=="number"||i instanceof N?i=G(i):i=mt(i),i instanceof tt?(o=i.min,l=i.max):o=l=i,o.x>=this.min.x&&l.x<=this.max.x&&o.y>=this.min.y&&l.y<=this.max.y},intersects:function(i){i=mt(i);var o=this.min,l=this.max,f=i.min,v=i.max,A=v.x>=o.x&&f.x<=l.x,q=v.y>=o.y&&f.y<=l.y;return A&&q},overlaps:function(i){i=mt(i);var o=this.min,l=this.max,f=i.min,v=i.max,A=v.x>o.x&&f.x<l.x,q=v.y>o.y&&f.y<l.y;return A&&q},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var o=this.min,l=this.max,f=Math.abs(o.x-l.x)*i,v=Math.abs(o.y-l.y)*i;return mt(G(o.x-f,o.y-v),G(l.x+f,l.y+v))},equals:function(i){return i?(i=mt(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function mt(i,o){return!i||i instanceof tt?i:new tt(i,o)}function wt(i,o){if(i)for(var l=o?[i,o]:i,f=0,v=l.length;f<v;f++)this.extend(l[f])}wt.prototype={extend:function(i){var o=this._southWest,l=this._northEast,f,v;if(i instanceof Dt)f=i,v=i;else if(i instanceof wt){if(f=i._southWest,v=i._northEast,!f||!v)return this}else return i?this.extend(St(i)||Ct(i)):this;return!o&&!l?(this._southWest=new Dt(f.lat,f.lng),this._northEast=new Dt(v.lat,v.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),l.lat=Math.max(v.lat,l.lat),l.lng=Math.max(v.lng,l.lng)),this},pad:function(i){var o=this._southWest,l=this._northEast,f=Math.abs(o.lat-l.lat)*i,v=Math.abs(o.lng-l.lng)*i;return new wt(new Dt(o.lat-f,o.lng-v),new Dt(l.lat+f,l.lng+v))},getCenter:function(){return new Dt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Dt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Dt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof Dt||"lat"in i?i=St(i):i=Ct(i);var o=this._southWest,l=this._northEast,f,v;return i instanceof wt?(f=i.getSouthWest(),v=i.getNorthEast()):f=v=i,f.lat>=o.lat&&v.lat<=l.lat&&f.lng>=o.lng&&v.lng<=l.lng},intersects:function(i){i=Ct(i);var o=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>=o.lat&&f.lat<=l.lat,q=v.lng>=o.lng&&f.lng<=l.lng;return A&&q},overlaps:function(i){i=Ct(i);var o=this._southWest,l=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>o.lat&&f.lat<l.lat,q=v.lng>o.lng&&f.lng<l.lng;return A&&q},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,o){return i?(i=Ct(i),this._southWest.equals(i.getSouthWest(),o)&&this._northEast.equals(i.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Ct(i,o){return i instanceof wt?i:new wt(i,o)}function Dt(i,o,l){if(isNaN(i)||isNaN(o))throw new Error("Invalid LatLng object: ("+i+", "+o+")");this.lat=+i,this.lng=+o,l!==void 0&&(this.alt=+l)}Dt.prototype={equals:function(i,o){if(!i)return!1;i=St(i);var l=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return l<=(o===void 0?1e-9:o)},toString:function(i){return"LatLng("+p(this.lat,i)+", "+p(this.lng,i)+")"},distanceTo:function(i){return X.distance(this,St(i))},wrap:function(){return X.wrapLatLng(this)},toBounds:function(i){var o=180*i/40075017,l=o/Math.cos(Math.PI/180*this.lat);return Ct([this.lat-o,this.lng-l],[this.lat+o,this.lng+l])},clone:function(){return new Dt(this.lat,this.lng,this.alt)}};function St(i,o,l){return i instanceof Dt?i:g(i)&&typeof i[0]!="object"?i.length===3?new Dt(i[0],i[1],i[2]):i.length===2?new Dt(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new Dt(i.lat,"lng"in i?i.lng:i.lon,i.alt):o===void 0?null:new Dt(i,o,l)}var Xt={latLngToPoint:function(i,o){var l=this.projection.project(i),f=this.scale(o);return this.transformation._transform(l,f)},pointToLatLng:function(i,o){var l=this.scale(o),f=this.transformation.untransform(i,l);return this.projection.unproject(f)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var o=this.projection.bounds,l=this.scale(i),f=this.transformation.transform(o.min,l),v=this.transformation.transform(o.max,l);return new tt(f,v)},infinite:!1,wrapLatLng:function(i){var o=this.wrapLng?h(i.lng,this.wrapLng,!0):i.lng,l=this.wrapLat?h(i.lat,this.wrapLat,!0):i.lat,f=i.alt;return new Dt(l,o,f)},wrapLatLngBounds:function(i){var o=i.getCenter(),l=this.wrapLatLng(o),f=o.lat-l.lat,v=o.lng-l.lng;if(f===0&&v===0)return i;var A=i.getSouthWest(),q=i.getNorthEast(),Q=new Dt(A.lat-f,A.lng-v),st=new Dt(q.lat-f,q.lng-v);return new wt(Q,st)}},X=e({},Xt,{wrapLng:[-180,180],R:6371e3,distance:function(i,o){var l=Math.PI/180,f=i.lat*l,v=o.lat*l,A=Math.sin((o.lat-i.lat)*l/2),q=Math.sin((o.lng-i.lng)*l/2),Q=A*A+Math.cos(f)*Math.cos(v)*q*q,st=2*Math.atan2(Math.sqrt(Q),Math.sqrt(1-Q));return this.R*st}}),it=6378137,ht={R:it,MAX_LATITUDE:85.0511287798,project:function(i){var o=Math.PI/180,l=this.MAX_LATITUDE,f=Math.max(Math.min(l,i.lat),-l),v=Math.sin(f*o);return new N(this.R*i.lng*o,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(i){var o=180/Math.PI;return new Dt((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*o,i.x*o/this.R)},bounds:(function(){var i=it*Math.PI;return new tt([-i,-i],[i,i])})()};function Mt(i,o,l,f){if(g(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=o,this._c=l,this._d=f}Mt.prototype={transform:function(i,o){return this._transform(i.clone(),o)},_transform:function(i,o){return o=o||1,i.x=o*(this._a*i.x+this._b),i.y=o*(this._c*i.y+this._d),i},untransform:function(i,o){return o=o||1,new N((i.x/o-this._b)/this._a,(i.y/o-this._d)/this._c)}};function At(i,o,l,f){return new Mt(i,o,l,f)}var jt=e({},X,{code:"EPSG:3857",projection:ht,transformation:(function(){var i=.5/(Math.PI*ht.R);return At(i,.5,-i,.5)})()}),me=e({},jt,{code:"EPSG:900913"});function H(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function se(i,o){var l="",f,v,A,q,Q,st;for(f=0,A=i.length;f<A;f++){for(Q=i[f],v=0,q=Q.length;v<q;v++)st=Q[v],l+=(v?"L":"M")+st.x+" "+st.y;l+=o?Yt.svg?"z":"x":""}return l||"M0 0"}var Ot=document.documentElement.style,Vt="ActiveXObject"in window,Ft=Vt&&!document.addEventListener,fe="msLaunchUri"in navigator&&!("documentMode"in document),Bt=We("webkit"),le=We("android"),Ge=We("android 2")||We("android 3"),Ue=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),B=le&&We("Google")&&Ue<537&&!("AudioNode"in window),E=!!window.opera,et=!fe&&We("chrome"),ut=We("gecko")&&!Bt&&!E&&!Vt,xt=!et&&We("safari"),ct=We("phantom"),Zt="OTransition"in Ot,Tt=navigator.platform.indexOf("Win")===0,Gt=Vt&&"transition"in Ot,Wt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Ge,yt="MozPerspective"in Ot,Pt=!window.L_DISABLE_3D&&(Gt||Wt||yt)&&!Zt&&!ct,$t=typeof orientation<"u"||We("mobile"),Jt=$t&&Bt,Et=$t&&Wt,J=!window.PointerEvent&&window.MSPointerEvent,D=!!(window.PointerEvent||J),rt="ontouchstart"in window||!!window.TouchEvent,dt=!window.L_NO_TOUCH&&(rt||D),_t=$t&&E,ft=$t&&ut,ot=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,vt=(function(){var i=!1;try{var o=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",d,o),window.removeEventListener("testPassiveEventSupport",d,o)}catch{}return i})(),zt=(function(){return!!document.createElement("canvas").getContext})(),Qt=!!(document.createElementNS&&H("svg").createSVGRect),ce=!!Qt&&(function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Ie=!Qt&&(function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var o=i.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}})(),ti=navigator.platform.indexOf("Mac")===0,on=navigator.platform.indexOf("Linux")===0;function We(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var Yt={ie:Vt,ielt9:Ft,edge:fe,webkit:Bt,android:le,android23:Ge,androidStock:B,opera:E,chrome:et,gecko:ut,safari:xt,phantom:ct,opera12:Zt,win:Tt,ie3d:Gt,webkit3d:Wt,gecko3d:yt,any3d:Pt,mobile:$t,mobileWebkit:Jt,mobileWebkit3d:Et,msPointer:J,pointer:D,touch:dt,touchNative:rt,mobileOpera:_t,mobileGecko:ft,retina:ot,passiveEvents:vt,canvas:zt,svg:Qt,vml:Ie,inlineSvg:ce,mac:ti,linux:on},pr=Yt.msPointer?"MSPointerDown":"pointerdown",Gn=Yt.msPointer?"MSPointerMove":"pointermove",sn=Yt.msPointer?"MSPointerUp":"pointerup",Wn=Yt.msPointer?"MSPointerCancel":"pointercancel",Je={touchstart:pr,touchmove:Gn,touchend:sn,touchcancel:Wn},an={touchstart:at,touchmove:Y,touchend:Y,touchcancel:Y},Ci={},Js=!1;function yc(i,o,l){return o==="touchstart"&&R(),an[o]?(l=an[o].bind(this,l),i.addEventListener(Je[o],l,!1),l):(console.warn("wrong event specified:",o),d)}function bc(i,o,l){if(!Je[o]){console.warn("wrong event specified:",o);return}i.removeEventListener(Je[o],l,!1)}function wc(i){Ci[i.pointerId]=i}function Mc(i){Ci[i.pointerId]&&(Ci[i.pointerId]=i)}function Ks(i){delete Ci[i.pointerId]}function R(){Js||(document.addEventListener(pr,wc,!0),document.addEventListener(Gn,Mc,!0),document.addEventListener(sn,Ks,!0),document.addEventListener(Wn,Ks,!0),Js=!0)}function Y(i,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var l in Ci)o.touches.push(Ci[l]);o.changedTouches=[o],i(o)}}function at(i,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&ui(o),Y(i,o)}function lt(i){var o={},l,f;for(f in i)l=i[f],o[f]=l&&l.bind?l.bind(i):l;return i=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var K=200;function bt(i,o){i.addEventListener("dblclick",o);var l=0,f;function v(A){if(A.detail!==1){f=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var q=Wd(A);if(!(q.some(function(st){return st instanceof HTMLLabelElement&&st.attributes.for})&&!q.some(function(st){return st instanceof HTMLInputElement||st instanceof HTMLSelectElement}))){var Q=Date.now();Q-l<=K?(f++,f===2&&o(lt(A))):f=1,l=Q}}}return i.addEventListener("click",v),{dblclick:o,simDblclick:v}}function It(i,o){i.removeEventListener("dblclick",o.dblclick),i.removeEventListener("click",o.simDblclick)}var Ht=Ce(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),kt=Ce(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),ie=kt==="webkitTransition"||kt==="OTransition"?kt+"End":"transitionend";function re(i){return typeof i=="string"?document.getElementById(i):i}function Kt(i,o){var l=i.style[o]||i.currentStyle&&i.currentStyle[o];if((!l||l==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(i,null);l=f?f[o]:null}return l==="auto"?null:l}function Nt(i,o,l){var f=document.createElement(i);return f.className=o||"",l&&l.appendChild(f),f}function ne(i){var o=i.parentNode;o&&o.removeChild(i)}function Le(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function Se(i){var o=i.parentNode;o&&o.lastChild!==i&&o.appendChild(i)}function ve(i){var o=i.parentNode;o&&o.firstChild!==i&&o.insertBefore(i,o.firstChild)}function te(i,o){if(i.classList!==void 0)return i.classList.contains(o);var l=Wi(i);return l.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(l)}function qt(i,o){if(i.classList!==void 0)for(var l=x(o),f=0,v=l.length;f<v;f++)i.classList.add(l[f]);else if(!te(i,o)){var A=Wi(i);ci(i,(A?A+" ":"")+o)}}function ee(i,o){i.classList!==void 0?i.classList.remove(o):ci(i,m((" "+Wi(i)+" ").replace(" "+o+" "," ")))}function ci(i,o){i.className.baseVal===void 0?i.className=o:i.className.baseVal=o}function Wi(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function De(i,o){"opacity"in i.style?i.style.opacity=o:"filter"in i.style&&mr(i,o)}function mr(i,o){var l=!1,f="DXImageTransform.Microsoft.Alpha";try{l=i.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),l?(l.Enabled=o!==100,l.Opacity=o):i.style.filter+=" progid:"+f+"(opacity="+o+")"}function Ce(i){for(var o=document.documentElement.style,l=0;l<i.length;l++)if(i[l]in o)return i[l];return!1}function Ke(i,o,l){var f=o||new N(0,0);i.style[Ht]=(Yt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(l?" scale("+l+")":"")}function we(i,o){i._leaflet_pos=o,Yt.any3d?Ke(i,o):(i.style.left=o.x+"px",i.style.top=o.y+"px")}function qe(i){return i._leaflet_pos||new N(0,0)}var je,wn,qi;if("onselectstart"in document)je=function(){he(window,"selectstart",ui)},wn=function(){ke(window,"selectstart",ui)};else{var Bo=Ce(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);je=function(){if(Bo){var i=document.documentElement.style;qi=i[Bo],i[Bo]="none"}},wn=function(){Bo&&(document.documentElement.style[Bo]=qi,qi=void 0)}}function Sc(){he(window,"dragstart",ui)}function Tc(){ke(window,"dragstart",ui)}var js,Ac;function Ec(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&($s(),js=i,Ac=i.style.outlineStyle,i.style.outlineStyle="none",he(window,"keydown",$s))}function $s(){js&&(js.style.outlineStyle=Ac,js=void 0,Ac=void 0,ke(window,"keydown",$s))}function Vd(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function Cc(i){var o=i.getBoundingClientRect();return{x:o.width/i.offsetWidth||1,y:o.height/i.offsetHeight||1,boundingClientRect:o}}var dg={__proto__:null,TRANSFORM:Ht,TRANSITION:kt,TRANSITION_END:ie,get:re,getStyle:Kt,create:Nt,remove:ne,empty:Le,toFront:Se,toBack:ve,hasClass:te,addClass:qt,removeClass:ee,setClass:ci,getClass:Wi,setOpacity:De,testProp:Ce,setTransform:Ke,setPosition:we,getPosition:qe,get disableTextSelection(){return je},get enableTextSelection(){return wn},disableImageDrag:Sc,enableImageDrag:Tc,preventOutline:Ec,restoreOutline:$s,getSizedParentNode:Vd,getScale:Cc};function he(i,o,l,f){if(o&&typeof o=="object")for(var v in o)Rc(i,v,o[v],l);else{o=x(o);for(var A=0,q=o.length;A<q;A++)Rc(i,o[A],l,f)}return this}var ln="_leaflet_events";function ke(i,o,l,f){if(arguments.length===1)Gd(i),delete i[ln];else if(o&&typeof o=="object")for(var v in o)Lc(i,v,o[v],l);else if(o=x(o),arguments.length===2)Gd(i,function(Q){return I(o,Q)!==-1});else for(var A=0,q=o.length;A<q;A++)Lc(i,o[A],l,f);return this}function Gd(i,o){for(var l in i[ln]){var f=l.split(/\d/)[0];(!o||o(f))&&Lc(i,f,null,null,l)}}var Pc={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Rc(i,o,l,f){var v=o+c(l)+(f?"_"+c(f):"");if(i[ln]&&i[ln][v])return this;var A=function(Q){return l.call(f||i,Q||window.event)},q=A;!Yt.touchNative&&Yt.pointer&&o.indexOf("touch")===0?A=yc(i,o,A):Yt.touch&&o==="dblclick"?A=bt(i,A):"addEventListener"in i?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?i.addEventListener(Pc[o]||o,A,Yt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(A=function(Q){Q=Q||window.event,Dc(i,Q)&&q(Q)},i.addEventListener(Pc[o],A,!1)):i.addEventListener(o,q,!1):i.attachEvent("on"+o,A),i[ln]=i[ln]||{},i[ln][v]=A}function Lc(i,o,l,f,v){v=v||o+c(l)+(f?"_"+c(f):"");var A=i[ln]&&i[ln][v];if(!A)return this;!Yt.touchNative&&Yt.pointer&&o.indexOf("touch")===0?bc(i,o,A):Yt.touch&&o==="dblclick"?It(i,A):"removeEventListener"in i?i.removeEventListener(Pc[o]||o,A,!1):i.detachEvent("on"+o,A),i[ln][v]=null}function gr(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function Ic(i){return Rc(i,"wheel",gr),this}function zo(i){return he(i,"mousedown touchstart dblclick contextmenu",gr),i._leaflet_disable_click=!0,this}function ui(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function xr(i){return ui(i),gr(i),this}function Wd(i){if(i.composedPath)return i.composedPath();for(var o=[],l=i.target;l;)o.push(l),l=l.parentNode;return o}function qd(i,o){if(!o)return new N(i.clientX,i.clientY);var l=Cc(o),f=l.boundingClientRect;return new N((i.clientX-f.left)/l.x-o.clientLeft,(i.clientY-f.top)/l.y-o.clientTop)}var fg=Yt.linux&&Yt.chrome?window.devicePixelRatio:Yt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Xd(i){return Yt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/fg:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function Dc(i,o){var l=o.relatedTarget;if(!l)return!0;try{for(;l&&l!==i;)l=l.parentNode}catch{return!1}return l!==i}var pg={__proto__:null,on:he,off:ke,stopPropagation:gr,disableScrollPropagation:Ic,disableClickPropagation:zo,preventDefault:ui,stop:xr,getPropagationPath:Wd,getMousePosition:qd,getWheelDelta:Xd,isExternalTarget:Dc,addListener:he,removeListener:ke},Zd=W.extend({run:function(i,o,l,f){this.stop(),this._el=i,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=qe(i),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=S(this._animate,this),this._step()},_step:function(i){var o=+new Date-this._startTime,l=this._duration*1e3;o<l?this._runFrame(this._easeOut(o/l),i):(this._runFrame(1),this._complete())},_runFrame:function(i,o){var l=this._startPos.add(this._offset.multiplyBy(i));o&&l._round(),we(this._el,l),this.fire("step")},_complete:function(){M(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),ye=W.extend({options:{crs:jt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,o){o=_(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=s(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(St(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=kt&&Yt.any3d&&!Yt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),he(this._proxy,ie,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,o,l){if(o=o===void 0?this._zoom:this._limitZoom(o),i=this._limitCenter(St(i),o,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,o,l.zoom):this._tryAnimatedPan(i,l.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(i,o,l.pan&&l.pan.noMoveStart),this},setZoom:function(i,o){return this._loaded?this.setView(this.getCenter(),i,{zoom:o}):(this._zoom=i,this)},zoomIn:function(i,o){return i=i||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,o)},zoomOut:function(i,o){return i=i||(Yt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,o)},setZoomAround:function(i,o,l){var f=this.getZoomScale(o),v=this.getSize().divideBy(2),A=i instanceof N?i:this.latLngToContainerPoint(i),q=A.subtract(v).multiplyBy(1-1/f),Q=this.containerPointToLatLng(v.add(q));return this.setView(Q,o,{zoom:l})},_getBoundsCenterZoom:function(i,o){o=o||{},i=i.getBounds?i.getBounds():Ct(i);var l=G(o.paddingTopLeft||o.padding||[0,0]),f=G(o.paddingBottomRight||o.padding||[0,0]),v=this.getBoundsZoom(i,!1,l.add(f));if(v=typeof o.maxZoom=="number"?Math.min(o.maxZoom,v):v,v===1/0)return{center:i.getCenter(),zoom:v};var A=f.subtract(l).divideBy(2),q=this.project(i.getSouthWest(),v),Q=this.project(i.getNorthEast(),v),st=this.unproject(q.add(Q).divideBy(2).add(A),v);return{center:st,zoom:v}},fitBounds:function(i,o){if(i=Ct(i),!i.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(i,o);return this.setView(l.center,l.zoom,o)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,o){return this.setView(i,this._zoom,{pan:o})},panBy:function(i,o){if(i=G(i).round(),o=o||{},!i.x&&!i.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Zd,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){qt(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,l,o.duration||.25,o.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,o,l){if(l=l||{},l.animate===!1||!Yt.any3d)return this.setView(i,o,l);this._stop();var f=this.project(this.getCenter()),v=this.project(i),A=this.getSize(),q=this._zoom;i=St(i),o=o===void 0?q:o;var Q=Math.max(A.x,A.y),st=Q*this.getZoomScale(q,o),gt=v.distanceTo(f)||1,Ut=1.42,oe=Ut*Ut;function xe($e){var ua=$e?-1:1,ix=$e?st:Q,nx=st*st-Q*Q+ua*oe*oe*gt*gt,rx=2*ix*oe*gt,Wc=nx/rx,Cf=Math.sqrt(Wc*Wc+1)-Wc,ox=Cf<1e-9?-18:Math.log(Cf);return ox}function _i($e){return(Math.exp($e)-Math.exp(-$e))/2}function si($e){return(Math.exp($e)+Math.exp(-$e))/2}function Oi($e){return _i($e)/si($e)}var wi=xe(0);function Kr($e){return Q*(si(wi)/si(wi+Ut*$e))}function $g($e){return Q*(si(wi)*Oi(wi+Ut*$e)-_i(wi))/oe}function Qg($e){return 1-Math.pow(1-$e,1.5)}var tx=Date.now(),Af=(xe(1)-wi)/Ut,ex=l.duration?1e3*l.duration:1e3*Af*.8;function Ef(){var $e=(Date.now()-tx)/ex,ua=Qg($e)*Af;$e<=1?(this._flyToFrame=S(Ef,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy($g(ua)/gt)),q),this.getScaleZoom(Q/Kr(ua),q),{flyTo:!0})):this._move(i,o)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),Ef.call(this),this},flyToBounds:function(i,o){var l=this._getBoundsCenterZoom(i,o);return this.flyTo(l.center,l.zoom,o)},setMaxBounds:function(i){return i=Ct(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var o=this.options.minZoom;return this.options.minZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var o=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,o){this._enforcingBounds=!0;var l=this.getCenter(),f=this._limitCenter(l,this._zoom,Ct(i));return l.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(i,o){o=o||{};var l=G(o.paddingTopLeft||o.padding||[0,0]),f=G(o.paddingBottomRight||o.padding||[0,0]),v=this.project(this.getCenter()),A=this.project(i),q=this.getPixelBounds(),Q=mt([q.min.add(l),q.max.subtract(f)]),st=Q.getSize();if(!Q.contains(A)){this._enforcingBounds=!0;var gt=A.subtract(Q.getCenter()),Ut=Q.extend(A).getSize().subtract(st);v.x+=gt.x<0?-Ut.x:Ut.x,v.y+=gt.y<0?-Ut.y:Ut.y,this.panTo(this.unproject(v),o),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=e({animate:!1,pan:!0},i===!0?{animate:!0}:i);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),f=o.divideBy(2).round(),v=l.divideBy(2).round(),A=f.subtract(v);return!A.x&&!A.y?this:(i.animate&&i.pan?this.panBy(A):(i.pan&&this._rawPanBy(A),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(s(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=e({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=s(this._handleGeolocationResponse,this),l=s(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,l,i):navigator.geolocation.getCurrentPosition(o,l,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var o=i.code,l=i.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var o=i.coords.latitude,l=i.coords.longitude,f=new Dt(o,l),v=f.toBounds(i.coords.accuracy*2),A=this._locateOptions;if(A.setView){var q=this.getBoundsZoom(v);this.setView(f,A.maxZoom?Math.min(q,A.maxZoom):q)}var Q={latlng:f,bounds:v,timestamp:i.timestamp};for(var st in i.coords)typeof i.coords[st]=="number"&&(Q[st]=i.coords[st]);this.fire("locationfound",Q)}},addHandler:function(i,o){if(!o)return this;var l=this[i]=new o(this);return this._handlers.push(l),this.options[i]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),ne(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(M(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)ne(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,o){var l="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),f=Nt("div",l,o||this._mapPane);return i&&(this._panes[i]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),o=this.unproject(i.getBottomLeft()),l=this.unproject(i.getTopRight());return new wt(o,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,o,l){i=Ct(i),l=G(l||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),A=this.getMaxZoom(),q=i.getNorthWest(),Q=i.getSouthEast(),st=this.getSize().subtract(l),gt=mt(this.project(Q,f),this.project(q,f)).getSize(),Ut=Yt.any3d?this.options.zoomSnap:1,oe=st.x/gt.x,xe=st.y/gt.y,_i=o?Math.max(oe,xe):Math.min(oe,xe);return f=this.getScaleZoom(_i,f),Ut&&(f=Math.round(f/(Ut/100))*(Ut/100),f=o?Math.ceil(f/Ut)*Ut:Math.floor(f/Ut)*Ut),Math.max(v,Math.min(A,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new N(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,o){var l=this._getTopLeftPoint(i,o);return new tt(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,o){var l=this.options.crs;return o=o===void 0?this._zoom:o,l.scale(i)/l.scale(o)},getScaleZoom:function(i,o){var l=this.options.crs;o=o===void 0?this._zoom:o;var f=l.zoom(i*l.scale(o));return isNaN(f)?1/0:f},project:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(St(i),o)},unproject:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(G(i),o)},layerPointToLatLng:function(i){var o=G(i).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(i){var o=this.project(St(i))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(St(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(Ct(i))},distance:function(i,o){return this.options.crs.distance(St(i),St(o))},containerPointToLayerPoint:function(i){return G(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return G(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var o=this.containerPointToLayerPoint(G(i));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(St(i)))},mouseEventToContainerPoint:function(i){return qd(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var o=this._container=re(i);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");he(o,"scroll",this._onScroll,this),this._containerId=c(o)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&Yt.any3d,qt(i,"leaflet-container"+(Yt.touch?" leaflet-touch":"")+(Yt.retina?" leaflet-retina":"")+(Yt.ielt9?" leaflet-oldie":"")+(Yt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Kt(i,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),we(this._mapPane,new N(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(qt(i.markerPane,"leaflet-zoom-hide"),qt(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,o,l){we(this._mapPane,new N(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var v=this._zoom!==o;this._moveStart(v,l)._move(i,o)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(i,o){return i&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(i,o,l,f){o===void 0&&(o=this._zoom);var v=this._zoom!==o;return this._zoom=o,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),f?l&&l.pinch&&this.fire("zoom",l):((v||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return M(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){we(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[c(this._container)]=this;var o=i?ke:he;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Yt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){M(this._resizeRequest),this._resizeRequest=S(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,o){for(var l=[],f,v=o==="mouseout"||o==="mouseover",A=i.target||i.srcElement,q=!1;A;){if(f=this._targets[c(A)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){q=!0;break}if(f&&f.listens(o,!0)&&(v&&!Dc(A,i)||(l.push(f),v))||A===this._container)break;A=A.parentNode}return!l.length&&!q&&!v&&this.listens(o,!0)&&(l=[this]),l},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var o=i.target||i.srcElement;if(!(!this._loaded||o._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(o))){var l=i.type;l==="mousedown"&&Ec(o),this._fireDOMEvent(i,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,o,l){if(i.type==="click"){var f=e({},i);f.type="preclick",this._fireDOMEvent(f,f.type,l)}var v=this._findEventTargets(i,o);if(l){for(var A=[],q=0;q<l.length;q++)l[q].listens(o,!0)&&A.push(l[q]);v=A.concat(v)}if(v.length){o==="contextmenu"&&ui(i);var Q=v[0],st={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var gt=Q.getLatLng&&(!Q._radius||Q._radius<=10);st.containerPoint=gt?this.latLngToContainerPoint(Q.getLatLng()):this.mouseEventToContainerPoint(i),st.layerPoint=this.containerPointToLayerPoint(st.containerPoint),st.latlng=gt?Q.getLatLng():this.layerPointToLatLng(st.layerPoint)}for(q=0;q<v.length;q++)if(v[q].fire(o,st,!0),st.originalEvent._stopped||v[q].options.bubblingMouseEvents===!1&&I(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,o=this._handlers.length;i<o;i++)this._handlers[i].disable()},whenReady:function(i,o){return this._loaded?i.call(o||this,{target:this}):this.on("load",i,o),this},_getMapPanePos:function(){return qe(this._mapPane)||new N(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,o){var l=i&&o!==void 0?this._getNewPixelOrigin(i,o):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,o){var l=this.getSize()._divideBy(2);return this.project(i,o)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,o,l){var f=this._getNewPixelOrigin(l,o);return this.project(i,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(i,o,l){var f=this._getNewPixelOrigin(l,o);return mt([this.project(i.getSouthWest(),o)._subtract(f),this.project(i.getNorthWest(),o)._subtract(f),this.project(i.getSouthEast(),o)._subtract(f),this.project(i.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,o,l){if(!l)return i;var f=this.project(i,o),v=this.getSize().divideBy(2),A=new tt(f.subtract(v),f.add(v)),q=this._getBoundsOffset(A,l,o);return Math.abs(q.x)<=1&&Math.abs(q.y)<=1?i:this.unproject(f.add(q),o)},_limitOffset:function(i,o){if(!o)return i;var l=this.getPixelBounds(),f=new tt(l.min.add(i),l.max.add(i));return i.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(i,o,l){var f=mt(this.project(o.getNorthEast(),l),this.project(o.getSouthWest(),l)),v=f.min.subtract(i.min),A=f.max.subtract(i.max),q=this._rebound(v.x,-A.x),Q=this._rebound(v.y,-A.y);return new N(q,Q)},_rebound:function(i,o){return i+o>0?Math.round(i-o)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(o))},_limitZoom:function(i){var o=this.getMinZoom(),l=this.getMaxZoom(),f=Yt.any3d?this.options.zoomSnap:1;return f&&(i=Math.round(i/f)*f),Math.max(o,Math.min(l,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ee(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,o){var l=this._getCenterOffset(i)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,o),!0)},_createAnimProxy:function(){var i=this._proxy=Nt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(o){var l=Ht,f=this._proxy.style[l];Ke(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){ne(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),o=this.getZoom();Ke(this._proxy,this.project(i,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,o,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),v=this._getCenterOffset(i)._divideBy(1-1/f);return l.animate!==!0&&!this.getSize().contains(v)?!1:(S(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(i,o,!0)},this),!0)},_animateZoom:function(i,o,l,f){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=o,qt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(s(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ee(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function mg(i,o){return new ye(i,o)}var Xi=z.extend({options:{position:"topright"},initialize:function(i){_(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var o=this._map;return o&&o.removeControl(this),this.options.position=i,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var o=this._container=this.onAdd(i),l=this.getPosition(),f=i._controlCorners[l];return qt(o,"leaflet-control"),l.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(ne(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),Ho=function(i){return new Xi(i)};ye.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},o="leaflet-",l=this._controlContainer=Nt("div",o+"control-container",this._container);function f(v,A){var q=o+v+" "+o+A;i[v+A]=Nt("div",q,l)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)ne(this._controlCorners[i]);ne(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Yd=Xi.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,o,l,f){return l<f?-1:f<l?1:0}},initialize:function(i,o,l){_(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in i)this._addLayer(i[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return Xi.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,o){return this._addLayer(i,o),this._map?this._update():this},addOverlay:function(i,o){return this._addLayer(i,o,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var o=this._getLayer(c(i));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){qt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(qt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):ee(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ee(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",o=this._container=Nt("div",i),l=this.options.collapsed;o.setAttribute("aria-haspopup",!0),zo(o),Ic(o);var f=this._section=Nt("section",i+"-list");l&&(this._map.on("click",this.collapse,this),he(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=Nt("a",i+"-toggle",o);v.href="#",v.title="Layers",v.setAttribute("role","button"),he(v,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){ui(A),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Nt("div",i+"-base",f),this._separator=Nt("div",i+"-separator",f),this._overlaysList=Nt("div",i+"-overlays",f),o.appendChild(f)},_getLayer:function(i){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&c(this._layers[o].layer)===i)return this._layers[o]},_addLayer:function(i,o,l){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:o,overlay:l}),this.options.sortLayers&&this._layers.sort(s(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Le(this._baseLayersList),Le(this._overlaysList),this._layerControlInputs=[];var i,o,l,f,v=0;for(l=0;l<this._layers.length;l++)f=this._layers[l],this._addItem(f),o=o||f.overlay,i=i||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(i=i&&v>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=o&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var o=this._getLayer(c(i.target)),l=o.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;l&&this._map.fire(l,o)},_createRadioElement:function(i,o){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=l,f.firstChild},_addItem:function(i){var o=document.createElement("label"),l=this._map.hasLayer(i.layer),f;i.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=l):f=this._createRadioElement("leaflet-base-layers_"+c(this),l),this._layerControlInputs.push(f),f.layerId=c(i.layer),he(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+i.name;var A=document.createElement("span");o.appendChild(A),A.appendChild(f),A.appendChild(v);var q=i.overlay?this._overlaysList:this._baseLayersList;return q.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,o,l,f=[],v=[];this._handlingClick=!0;for(var A=i.length-1;A>=0;A--)o=i[A],l=this._getLayer(o.layerId).layer,o.checked?f.push(l):o.checked||v.push(l);for(A=0;A<v.length;A++)this._map.hasLayer(v[A])&&this._map.removeLayer(v[A]);for(A=0;A<f.length;A++)this._map.hasLayer(f[A])||this._map.addLayer(f[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,o,l,f=this._map.getZoom(),v=i.length-1;v>=0;v--)o=i[v],l=this._getLayer(o.layerId).layer,o.disabled=l.options.minZoom!==void 0&&f<l.options.minZoom||l.options.maxZoom!==void 0&&f>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,he(i,"click",ui),this.expand();var o=this;setTimeout(function(){ke(i,"click",ui),o._preventClick=!1})}}),gg=function(i,o,l){return new Yd(i,o,l)},kc=Xi.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var o="leaflet-control-zoom",l=Nt("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",l,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,o,l,f,v){var A=Nt("a",l,f);return A.innerHTML=i,A.href="#",A.title=o,A.setAttribute("role","button"),A.setAttribute("aria-label",o),zo(A),he(A,"click",xr),he(A,"click",v,this),he(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var i=this._map,o="leaflet-disabled";ee(this._zoomInButton,o),ee(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(qt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(qt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});ye.mergeOptions({zoomControl:!0}),ye.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new kc,this.addControl(this.zoomControl))});var xg=function(i){return new kc(i)},Jd=Xi.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var o="leaflet-control-scale",l=Nt("div",o),f=this.options;return this._addScales(f,o+"-line",l),i.on(f.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),l},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,o,l){i.metric&&(this._mScale=Nt("div",o,l)),i.imperial&&(this._iScale=Nt("div",o,l))},_update:function(){var i=this._map,o=i.getSize().y/2,l=i.distance(i.containerPointToLatLng([0,o]),i.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(l)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var o=this._getRoundNum(i),l=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,l,o/i)},_updateImperial:function(i){var o=i*3.2808399,l,f,v;o>5280?(l=o/5280,f=this._getRoundNum(l),this._updateScale(this._iScale,f+" mi",f/l)):(v=this._getRoundNum(o),this._updateScale(this._iScale,v+" ft",v/o))},_updateScale:function(i,o,l){i.style.width=Math.round(this.options.maxWidth*l)+"px",i.innerHTML=o},_getRoundNum:function(i){var o=Math.pow(10,(Math.floor(i)+"").length-1),l=i/o;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,o*l}}),_g=function(i){return new Jd(i)},vg='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Oc=Xi.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Yt.inlineSvg?vg+" ":"")+"Leaflet</a>"},initialize:function(i){_(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=Nt("div","leaflet-control-attribution"),zo(this._container);for(var o in i._layers)i._layers[o].getAttribution&&this.addAttribution(i._layers[o].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var o in this._attributions)this._attributions[o]&&i.push(o);var l=[];this.options.prefix&&l.push(this.options.prefix),i.length&&l.push(i.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});ye.mergeOptions({attributionControl:!0}),ye.addInitHook(function(){this.options.attributionControl&&new Oc().addTo(this)});var yg=function(i){return new Oc(i)};Xi.Layers=Yd,Xi.Zoom=kc,Xi.Scale=Jd,Xi.Attribution=Oc,Ho.layers=gg,Ho.zoom=xg,Ho.scale=_g,Ho.attribution=yg;var cn=z.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});cn.addTo=function(i,o){return i.addHandler(o,this),this};var bg={Events:F},Kd=Yt.touch?"touchstart mousedown":"mousedown",qn=W.extend({options:{clickTolerance:3},initialize:function(i,o,l,f){_(this,f),this._element=i,this._dragStartTarget=o||i,this._preventOutline=l},enable:function(){this._enabled||(he(this._dragStartTarget,Kd,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(qn._dragging===this&&this.finishDrag(!0),ke(this._dragStartTarget,Kd,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!te(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){qn._dragging===this&&this.finishDrag();return}if(!(qn._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&(qn._dragging=this,this._preventOutline&&Ec(this._element),Sc(),je(),!this._moving)){this.fire("down");var o=i.touches?i.touches[0]:i,l=Vd(this._element);this._startPoint=new N(o.clientX,o.clientY),this._startPos=qe(this._element),this._parentScale=Cc(l);var f=i.type==="mousedown";he(document,f?"mousemove":"touchmove",this._onMove,this),he(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var o=i.touches&&i.touches.length===1?i.touches[0]:i,l=new N(o.clientX,o.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,ui(i),this._moved||(this.fire("dragstart"),this._moved=!0,qt(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),qt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),we(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){ee(document.body,"leaflet-dragging"),this._lastTarget&&(ee(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),ke(document,"mousemove touchmove",this._onMove,this),ke(document,"mouseup touchend touchcancel",this._onUp,this),Tc(),wn();var o=this._moved&&this._moving;this._moving=!1,qn._dragging=!1,o&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function jd(i,o,l){var f,v=[1,4,2,8],A,q,Q,st,gt,Ut,oe,xe;for(A=0,Ut=i.length;A<Ut;A++)i[A]._code=_r(i[A],o);for(Q=0;Q<4;Q++){for(oe=v[Q],f=[],A=0,Ut=i.length,q=Ut-1;A<Ut;q=A++)st=i[A],gt=i[q],st._code&oe?gt._code&oe||(xe=Qs(gt,st,oe,o,l),xe._code=_r(xe,o),f.push(xe)):(gt._code&oe&&(xe=Qs(gt,st,oe,o,l),xe._code=_r(xe,o),f.push(xe)),f.push(st));i=f}return i}function $d(i,o){var l,f,v,A,q,Q,st,gt,Ut;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var oe=St([0,0]),xe=Ct(i),_i=xe.getNorthWest().distanceTo(xe.getSouthWest())*xe.getNorthEast().distanceTo(xe.getNorthWest());_i<1700&&(oe=Uc(i));var si=i.length,Oi=[];for(l=0;l<si;l++){var wi=St(i[l]);Oi.push(o.project(St([wi.lat-oe.lat,wi.lng-oe.lng])))}for(Q=st=gt=0,l=0,f=si-1;l<si;f=l++)v=Oi[l],A=Oi[f],q=v.y*A.x-A.y*v.x,st+=(v.x+A.x)*q,gt+=(v.y+A.y)*q,Q+=q*3;Q===0?Ut=Oi[0]:Ut=[st/Q,gt/Q];var Kr=o.unproject(G(Ut));return St([Kr.lat+oe.lat,Kr.lng+oe.lng])}function Uc(i){for(var o=0,l=0,f=0,v=0;v<i.length;v++){var A=St(i[v]);o+=A.lat,l+=A.lng,f++}return St([o/f,l/f])}var wg={__proto__:null,clipPolygon:jd,polygonCenter:$d,centroid:Uc};function Qd(i,o){if(!o||!i.length)return i.slice();var l=o*o;return i=Tg(i,l),i=Sg(i,l),i}function tf(i,o,l){return Math.sqrt(Vo(i,o,l,!0))}function Mg(i,o,l){return Vo(i,o,l)}function Sg(i,o){var l=i.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(l);v[0]=v[l-1]=1,Nc(i,v,o,0,l-1);var A,q=[];for(A=0;A<l;A++)v[A]&&q.push(i[A]);return q}function Nc(i,o,l,f,v){var A=0,q,Q,st;for(Q=f+1;Q<=v-1;Q++)st=Vo(i[Q],i[f],i[v],!0),st>A&&(q=Q,A=st);A>l&&(o[q]=1,Nc(i,o,l,f,q),Nc(i,o,l,q,v))}function Tg(i,o){for(var l=[i[0]],f=1,v=0,A=i.length;f<A;f++)Ag(i[f],i[v])>o&&(l.push(i[f]),v=f);return v<A-1&&l.push(i[A-1]),l}var ef;function nf(i,o,l,f,v){var A=f?ef:_r(i,l),q=_r(o,l),Q,st,gt;for(ef=q;;){if(!(A|q))return[i,o];if(A&q)return!1;Q=A||q,st=Qs(i,o,Q,l,v),gt=_r(st,l),Q===A?(i=st,A=gt):(o=st,q=gt)}}function Qs(i,o,l,f,v){var A=o.x-i.x,q=o.y-i.y,Q=f.min,st=f.max,gt,Ut;return l&8?(gt=i.x+A*(st.y-i.y)/q,Ut=st.y):l&4?(gt=i.x+A*(Q.y-i.y)/q,Ut=Q.y):l&2?(gt=st.x,Ut=i.y+q*(st.x-i.x)/A):l&1&&(gt=Q.x,Ut=i.y+q*(Q.x-i.x)/A),new N(gt,Ut,v)}function _r(i,o){var l=0;return i.x<o.min.x?l|=1:i.x>o.max.x&&(l|=2),i.y<o.min.y?l|=4:i.y>o.max.y&&(l|=8),l}function Ag(i,o){var l=o.x-i.x,f=o.y-i.y;return l*l+f*f}function Vo(i,o,l,f){var v=o.x,A=o.y,q=l.x-v,Q=l.y-A,st=q*q+Q*Q,gt;return st>0&&(gt=((i.x-v)*q+(i.y-A)*Q)/st,gt>1?(v=l.x,A=l.y):gt>0&&(v+=q*gt,A+=Q*gt)),q=i.x-v,Q=i.y-A,f?q*q+Q*Q:new N(v,A)}function ki(i){return!g(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function rf(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ki(i)}function of(i,o){var l,f,v,A,q,Q,st,gt;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Ut=St([0,0]),oe=Ct(i),xe=oe.getNorthWest().distanceTo(oe.getSouthWest())*oe.getNorthEast().distanceTo(oe.getNorthWest());xe<1700&&(Ut=Uc(i));var _i=i.length,si=[];for(l=0;l<_i;l++){var Oi=St(i[l]);si.push(o.project(St([Oi.lat-Ut.lat,Oi.lng-Ut.lng])))}for(l=0,f=0;l<_i-1;l++)f+=si[l].distanceTo(si[l+1])/2;if(f===0)gt=si[0];else for(l=0,A=0;l<_i-1;l++)if(q=si[l],Q=si[l+1],v=q.distanceTo(Q),A+=v,A>f){st=(A-f)/v,gt=[Q.x-st*(Q.x-q.x),Q.y-st*(Q.y-q.y)];break}var wi=o.unproject(G(gt));return St([wi.lat+Ut.lat,wi.lng+Ut.lng])}var Eg={__proto__:null,simplify:Qd,pointToSegmentDistance:tf,closestPointOnSegment:Mg,clipSegment:nf,_getEdgeIntersection:Qs,_getBitCode:_r,_sqClosestPointOnSegment:Vo,isFlat:ki,_flat:rf,polylineCenter:of},Fc={project:function(i){return new N(i.lng,i.lat)},unproject:function(i){return new Dt(i.y,i.x)},bounds:new tt([-180,-90],[180,90])},Bc={R:6378137,R_MINOR:6356752314245179e-9,bounds:new tt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var o=Math.PI/180,l=this.R,f=i.lat*o,v=this.R_MINOR/l,A=Math.sqrt(1-v*v),q=A*Math.sin(f),Q=Math.tan(Math.PI/4-f/2)/Math.pow((1-q)/(1+q),A/2);return f=-l*Math.log(Math.max(Q,1e-10)),new N(i.lng*o*l,f)},unproject:function(i){for(var o=180/Math.PI,l=this.R,f=this.R_MINOR/l,v=Math.sqrt(1-f*f),A=Math.exp(-i.y/l),q=Math.PI/2-2*Math.atan(A),Q=0,st=.1,gt;Q<15&&Math.abs(st)>1e-7;Q++)gt=v*Math.sin(q),gt=Math.pow((1-gt)/(1+gt),v/2),st=Math.PI/2-2*Math.atan(A*gt)-q,q+=st;return new Dt(q*o,i.x*o/l)}},Cg={__proto__:null,LonLat:Fc,Mercator:Bc,SphericalMercator:ht},Pg=e({},X,{code:"EPSG:3395",projection:Bc,transformation:(function(){var i=.5/(Math.PI*Bc.R);return At(i,.5,-i,.5)})()}),sf=e({},X,{code:"EPSG:4326",projection:Fc,transformation:At(1/180,1,-1/180,.5)}),Rg=e({},Xt,{projection:Fc,transformation:At(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,o){var l=o.lng-i.lng,f=o.lat-i.lat;return Math.sqrt(l*l+f*f)},infinite:!0});Xt.Earth=X,Xt.EPSG3395=Pg,Xt.EPSG3857=jt,Xt.EPSG900913=me,Xt.EPSG4326=sf,Xt.Simple=Rg;var Zi=W.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[c(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[c(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var o=i.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var l=this.getEvents();o.on(l,this),this.once("remove",function(){o.off(l,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});ye.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var o=c(i);return this._layers[o]?this:(this._layers[o]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var o=c(i);return this._layers[o]?(this._loaded&&i.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return c(i)in this._layers},eachLayer:function(i,o){for(var l in this._layers)i.call(o,this._layers[l]);return this},_addLayers:function(i){i=i?g(i)?i:[i]:[];for(var o=0,l=i.length;o<l;o++)this.addLayer(i[o])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[c(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var o=c(i);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,o=-1/0,l=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;i=v.minZoom===void 0?i:Math.min(i,v.minZoom),o=v.maxZoom===void 0?o:Math.max(o,v.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=i===1/0?void 0:i,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var qr=Zi.extend({initialize:function(i,o){_(this,o),this._layers={};var l,f;if(i)for(l=0,f=i.length;l<f;l++)this.addLayer(i[l])},addLayer:function(i){var o=this.getLayerId(i);return this._layers[o]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var o=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(i){var o=typeof i=="number"?i:this.getLayerId(i);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var o=Array.prototype.slice.call(arguments,1),l,f;for(l in this._layers)f=this._layers[l],f[i]&&f[i].apply(f,o);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,o){for(var l in this._layers)i.call(o,this._layers[l]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return c(i)}}),Lg=function(i,o){return new qr(i,o)},Mn=qr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),qr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),qr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new wt;for(var o in this._layers){var l=this._layers[o];i.extend(l.getBounds?l.getBounds():l.getLatLng())}return i}}),Ig=function(i,o){return new Mn(i,o)},Xr=z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){_(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,o){var l=this._getIconUrl(i);if(!l){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(l,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(i,o){var l=this.options,f=l[o+"Size"];typeof f=="number"&&(f=[f,f]);var v=G(f),A=G(o==="shadow"&&l.shadowAnchor||l.iconAnchor||v&&v.divideBy(2,!0));i.className="leaflet-marker-"+o+" "+(l.className||""),A&&(i.style.marginLeft=-A.x+"px",i.style.marginTop=-A.y+"px"),v&&(i.style.width=v.x+"px",i.style.height=v.y+"px")},_createImg:function(i,o){return o=o||document.createElement("img"),o.src=i,o},_getIconUrl:function(i){return Yt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function Dg(i){return new Xr(i)}var Go=Xr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof Go.imagePath!="string"&&(Go.imagePath=this._detectIconPath()),(this.options.imagePath||Go.imagePath)+Xr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var o=function(l,f,v){var A=f.exec(l);return A&&A[v]};return i=o(i,/^url\((['"])?(.+)\1\)$/,2),i&&o(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=Nt("div","leaflet-default-icon-path",document.body),o=Kt(i,"background-image")||Kt(i,"backgroundImage");if(document.body.removeChild(i),o=this._stripUrl(o),o)return o;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),af=cn.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new qn(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),qt(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ee(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var o=this._marker,l=o._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,A=qe(o._icon),q=l.getPixelBounds(),Q=l.getPixelOrigin(),st=mt(q.min._subtract(Q).add(v),q.max._subtract(Q).subtract(v));if(!st.contains(A)){var gt=G((Math.max(st.max.x,A.x)-st.max.x)/(q.max.x-st.max.x)-(Math.min(st.min.x,A.x)-st.min.x)/(q.min.x-st.min.x),(Math.max(st.max.y,A.y)-st.max.y)/(q.max.y-st.max.y)-(Math.min(st.min.y,A.y)-st.min.y)/(q.min.y-st.min.y)).multiplyBy(f);l.panBy(gt,{animate:!1}),this._draggable._newPos._add(gt),this._draggable._startPos._add(gt),we(o._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=S(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(M(this._panRequest),this._panRequest=S(this._adjustPan.bind(this,i)))},_onDrag:function(i){var o=this._marker,l=o._shadow,f=qe(o._icon),v=o._map.layerPointToLatLng(f);l&&we(l,f),o._latlng=v,i.latlng=v,i.oldLatLng=this._oldLatLng,o.fire("move",i).fire("drag",i)},_onDragEnd:function(i){M(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),ta=Zi.extend({options:{icon:new Go,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,o){_(this,o),this._latlng=St(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var o=this._latlng;return this._latlng=St(i),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=i.icon.createIcon(this._icon),f=!1;l!==this._icon&&(this._icon&&this._removeIcon(),f=!0,i.title&&(l.title=i.title),l.tagName==="IMG"&&(l.alt=i.alt||"")),qt(l,o),i.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&he(l,"focus",this._panOnFocus,this);var v=i.icon.createShadow(this._shadow),A=!1;v!==this._shadow&&(this._removeShadow(),A=!0),v&&(qt(v,o),v.alt=""),this._shadow=v,i.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&A&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ke(this._icon,"focus",this._panOnFocus,this),ne(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&ne(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&we(this._icon,i),this._shadow&&we(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(qt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),af)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new af(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&De(this._icon,i),this._shadow&&De(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var o=this.options.icon.options,l=o.iconSize?G(o.iconSize):G(0,0),f=o.iconAnchor?G(o.iconAnchor):G(0,0);i.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:l.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function kg(i,o){return new ta(i,o)}var Xn=Zi.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return _(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),ea=Xn.extend({options:{fill:!0,radius:10},initialize:function(i,o){_(this,o),this._latlng=St(i),this._radius=this.options.radius},setLatLng:function(i){var o=this._latlng;return this._latlng=St(i),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var o=i&&i.radius||this._radius;return Xn.prototype.setStyle.call(this,i),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,o=this._radiusY||i,l=this._clickTolerance(),f=[i+l,o+l];this._pxBounds=new tt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Og(i,o){return new ea(i,o)}var zc=ea.extend({initialize:function(i,o,l){if(typeof o=="number"&&(o=e({},l,{radius:o})),_(this,o),this._latlng=St(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new wt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:Xn.prototype.setStyle,_project:function(){var i=this._latlng.lng,o=this._latlng.lat,l=this._map,f=l.options.crs;if(f.distance===X.distance){var v=Math.PI/180,A=this._mRadius/X.R/v,q=l.project([o+A,i]),Q=l.project([o-A,i]),st=q.add(Q).divideBy(2),gt=l.unproject(st).lat,Ut=Math.acos((Math.cos(A*v)-Math.sin(o*v)*Math.sin(gt*v))/(Math.cos(o*v)*Math.cos(gt*v)))/v;(isNaN(Ut)||Ut===0)&&(Ut=A/Math.cos(Math.PI/180*o)),this._point=st.subtract(l.getPixelOrigin()),this._radius=isNaN(Ut)?0:st.x-l.project([gt,i-Ut]).x,this._radiusY=st.y-q.y}else{var oe=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(oe).x}this._updateBounds()}});function Ug(i,o,l){return new zc(i,o,l)}var Sn=Xn.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,o){_(this,o),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var o=1/0,l=null,f=Vo,v,A,q=0,Q=this._parts.length;q<Q;q++)for(var st=this._parts[q],gt=1,Ut=st.length;gt<Ut;gt++){v=st[gt-1],A=st[gt];var oe=f(i,v,A,!0);oe<o&&(o=oe,l=f(i,v,A))}return l&&(l.distance=Math.sqrt(o)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return of(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,o){return o=o||this._defaultShape(),i=St(i),o.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new wt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return ki(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var o=[],l=ki(i),f=0,v=i.length;f<v;f++)l?(o[f]=St(i[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(i[f]);return o},_project:function(){var i=new tt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),o=new N(i,i);this._rawPxBounds&&(this._pxBounds=new tt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(i,o,l){var f=i[0]instanceof Dt,v=i.length,A,q;if(f){for(q=[],A=0;A<v;A++)q[A]=this._map.latLngToLayerPoint(i[A]),l.extend(q[A]);o.push(q)}else for(A=0;A<v;A++)this._projectLatlngs(i[A],o,l)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,l,f,v,A,q,Q,st;for(l=0,v=0,A=this._rings.length;l<A;l++)for(st=this._rings[l],f=0,q=st.length;f<q-1;f++)Q=nf(st[f],st[f+1],i,f,!0),Q&&(o[v]=o[v]||[],o[v].push(Q[0]),(Q[1]!==st[f+1]||f===q-2)&&(o[v].push(Q[1]),v++))}},_simplifyPoints:function(){for(var i=this._parts,o=this.options.smoothFactor,l=0,f=i.length;l<f;l++)i[l]=Qd(i[l],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,o){var l,f,v,A,q,Q,st=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(l=0,A=this._parts.length;l<A;l++)for(Q=this._parts[l],f=0,q=Q.length,v=q-1;f<q;v=f++)if(!(!o&&f===0)&&tf(i,Q[v],Q[f])<=st)return!0;return!1}});function Ng(i,o){return new Sn(i,o)}Sn._flat=rf;var Zr=Sn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return $d(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var o=Sn.prototype._convertLatLngs.call(this,i),l=o.length;return l>=2&&o[0]instanceof Dt&&o[0].equals(o[l-1])&&o.pop(),o},_setLatLngs:function(i){Sn.prototype._setLatLngs.call(this,i),ki(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ki(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,o=this.options.weight,l=new N(o,o);if(i=new tt(i.min.subtract(l),i.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,A;f<v;f++)A=jd(this._rings[f],i,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var o=!1,l,f,v,A,q,Q,st,gt;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(A=0,st=this._parts.length;A<st;A++)for(l=this._parts[A],q=0,gt=l.length,Q=gt-1;q<gt;Q=q++)f=l[q],v=l[Q],f.y>i.y!=v.y>i.y&&i.x<(v.x-f.x)*(i.y-f.y)/(v.y-f.y)+f.x&&(o=!o);return o||Sn.prototype._containsPoint.call(this,i,!0)}});function Fg(i,o){return new Zr(i,o)}var Tn=Mn.extend({initialize:function(i,o){_(this,o),this._layers={},i&&this.addData(i)},addData:function(i){var o=g(i)?i:i.features,l,f,v;if(o){for(l=0,f=o.length;l<f;l++)v=o[l],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var A=this.options;if(A.filter&&!A.filter(i))return this;var q=ia(i,A);return q?(q.feature=oa(i),q.defaultOptions=q.options,this.resetStyle(q),A.onEachFeature&&A.onEachFeature(i,q),this.addLayer(q)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=e({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(o){this._setLayerStyle(o,i)},this)},_setLayerStyle:function(i,o){i.setStyle&&(typeof o=="function"&&(o=o(i.feature)),i.setStyle(o))}});function ia(i,o){var l=i.type==="Feature"?i.geometry:i,f=l?l.coordinates:null,v=[],A=o&&o.pointToLayer,q=o&&o.coordsToLatLng||Hc,Q,st,gt,Ut;if(!f&&!l)return null;switch(l.type){case"Point":return Q=q(f),lf(A,i,Q,o);case"MultiPoint":for(gt=0,Ut=f.length;gt<Ut;gt++)Q=q(f[gt]),v.push(lf(A,i,Q,o));return new Mn(v);case"LineString":case"MultiLineString":return st=na(f,l.type==="LineString"?0:1,q),new Sn(st,o);case"Polygon":case"MultiPolygon":return st=na(f,l.type==="Polygon"?1:2,q),new Zr(st,o);case"GeometryCollection":for(gt=0,Ut=l.geometries.length;gt<Ut;gt++){var oe=ia({geometry:l.geometries[gt],type:"Feature",properties:i.properties},o);oe&&v.push(oe)}return new Mn(v);case"FeatureCollection":for(gt=0,Ut=l.features.length;gt<Ut;gt++){var xe=ia(l.features[gt],o);xe&&v.push(xe)}return new Mn(v);default:throw new Error("Invalid GeoJSON object.")}}function lf(i,o,l,f){return i?i(o,l):new ta(l,f&&f.markersInheritOptions&&f)}function Hc(i){return new Dt(i[1],i[0],i[2])}function na(i,o,l){for(var f=[],v=0,A=i.length,q;v<A;v++)q=o?na(i[v],o-1,l):(l||Hc)(i[v]),f.push(q);return f}function Vc(i,o){return i=St(i),i.alt!==void 0?[p(i.lng,o),p(i.lat,o),p(i.alt,o)]:[p(i.lng,o),p(i.lat,o)]}function ra(i,o,l,f){for(var v=[],A=0,q=i.length;A<q;A++)v.push(o?ra(i[A],ki(i[A])?0:o-1,l,f):Vc(i[A],f));return!o&&l&&v.length>0&&v.push(v[0].slice()),v}function Yr(i,o){return i.feature?e({},i.feature,{geometry:o}):oa(o)}function oa(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var Gc={toGeoJSON:function(i){return Yr(this,{type:"Point",coordinates:Vc(this.getLatLng(),i)})}};ta.include(Gc),zc.include(Gc),ea.include(Gc),Sn.include({toGeoJSON:function(i){var o=!ki(this._latlngs),l=ra(this._latlngs,o?1:0,!1,i);return Yr(this,{type:(o?"Multi":"")+"LineString",coordinates:l})}}),Zr.include({toGeoJSON:function(i){var o=!ki(this._latlngs),l=o&&!ki(this._latlngs[0]),f=ra(this._latlngs,l?2:o?1:0,!0,i);return o||(f=[f]),Yr(this,{type:(l?"Multi":"")+"Polygon",coordinates:f})}}),qr.include({toMultiPoint:function(i){var o=[];return this.eachLayer(function(l){o.push(l.toGeoJSON(i).geometry.coordinates)}),Yr(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(i){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(i);var l=o==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var A=v.toGeoJSON(i);if(l)f.push(A.geometry);else{var q=oa(A);q.type==="FeatureCollection"?f.push.apply(f,q.features):f.push(q)}}}),l?Yr(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function cf(i,o){return new Tn(i,o)}var Bg=cf,sa=Zi.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,o,l){this._url=i,this._bounds=Ct(o),_(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(qt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){ne(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&Se(this._image),this},bringToBack:function(){return this._map&&ve(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=Ct(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",o=this._image=i?this._url:Nt("img");if(qt(o,"leaflet-image-layer"),this._zoomAnimated&&qt(o,"leaflet-zoom-animated"),this.options.className&&qt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onload=s(this.fire,this,"load"),o.onerror=s(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(i){var o=this._map.getZoomScale(i.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;Ke(this._image,l,o)},_reset:function(){var i=this._image,o=new tt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=o.getSize();we(i,o.min),i.style.width=l.x+"px",i.style.height=l.y+"px"},_updateOpacity:function(){De(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),zg=function(i,o,l){return new sa(i,o,l)},uf=sa.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",o=this._image=i?this._url:Nt("video");if(qt(o,"leaflet-image-layer"),this._zoomAnimated&&qt(o,"leaflet-zoom-animated"),this.options.className&&qt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onloadeddata=s(this.fire,this,"load"),i){for(var l=o.getElementsByTagName("source"),f=[],v=0;v<l.length;v++)f.push(l[v].src);this._url=l.length>0?f:[o.src];return}g(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var q=Nt("source");q.src=this._url[A],o.appendChild(q)}}});function Hg(i,o,l){return new uf(i,o,l)}var hf=sa.extend({_initImage:function(){var i=this._image=this._url;qt(i,"leaflet-image-layer"),this._zoomAnimated&&qt(i,"leaflet-zoom-animated"),this.options.className&&qt(i,this.options.className),i.onselectstart=d,i.onmousemove=d}});function Vg(i,o,l){return new hf(i,o,l)}var un=Zi.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,o){i&&(i instanceof Dt||g(i))?(this._latlng=St(i),_(this,o)):(_(this,i),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&De(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&De(this._container,1),this.bringToFront(),this.options.interactive&&(qt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(De(this._container,0),this._removeTimeout=setTimeout(s(ne,void 0,this._container),200)):ne(this._container),this.options.interactive&&(ee(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=St(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Se(this._container),this},bringToBack:function(){return this._map&&ve(this._container),this},_prepareOpen:function(i){var o=this._source;if(!o._map)return!1;if(o instanceof Mn){o=null;var l=this._source._layers;for(var f in l)if(l[f]._map){o=l[f];break}if(!o)return!1;this._source=o}if(!i)if(o.getCenter)i=o.getCenter();else if(o.getLatLng)i=o.getLatLng();else if(o.getBounds)i=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")i.innerHTML=o;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),o=G(this.options.offset),l=this._getAnchor();this._zoomAnimated?we(this._container,i.add(l)):o=o.add(i).add(l);var f=this._containerBottom=-o.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});ye.include({_initOverlay:function(i,o,l,f){var v=o;return v instanceof i||(v=new i(f).setContent(o)),l&&v.setLatLng(l),v}}),Zi.include({_initOverlay:function(i,o,l,f){var v=l;return v instanceof i?(_(v,f),v._source=this):(v=o&&!f?o:new i(f,this),v.setContent(l)),v}});var aa=un.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,un.prototype.openOn.call(this,i)},onAdd:function(i){un.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Xn||this._source.on("preclick",gr))},onRemove:function(i){un.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Xn||this._source.off("preclick",gr))},getEvents:function(){var i=un.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",o=this._container=Nt("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Nt("div",i+"-content-wrapper",o);if(this._contentNode=Nt("div",i+"-content",l),zo(o),Ic(this._contentNode),he(o,"contextmenu",gr),this._tipContainer=Nt("div",i+"-tip-container",o),this._tip=Nt("div",i+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Nt("a",i+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',he(f,"click",function(v){ui(v),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,o=i.style;o.width="",o.whiteSpace="nowrap";var l=i.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),o.width=l+1+"px",o.whiteSpace="",o.height="";var f=i.offsetHeight,v=this.options.maxHeight,A="leaflet-popup-scrolled";v&&f>v?(o.height=v+"px",qt(i,A)):ee(i,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),l=this._getAnchor();we(this._container,o.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,o=parseInt(Kt(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+o,f=this._containerWidth,v=new N(this._containerLeft,-l-this._containerBottom);v._add(qe(this._container));var A=i.layerPointToContainerPoint(v),q=G(this.options.autoPanPadding),Q=G(this.options.autoPanPaddingTopLeft||q),st=G(this.options.autoPanPaddingBottomRight||q),gt=i.getSize(),Ut=0,oe=0;A.x+f+st.x>gt.x&&(Ut=A.x+f-gt.x+st.x),A.x-Ut-Q.x<0&&(Ut=A.x-Q.x),A.y+l+st.y>gt.y&&(oe=A.y+l-gt.y+st.y),A.y-oe-Q.y<0&&(oe=A.y-Q.y),(Ut||oe)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Ut,oe]))}},_getAnchor:function(){return G(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Gg=function(i,o){return new aa(i,o)};ye.mergeOptions({closePopupOnClick:!0}),ye.include({openPopup:function(i,o,l){return this._initOverlay(aa,i,o,l).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Zi.include({bindPopup:function(i,o){return this._popup=this._initOverlay(aa,this._popup,i,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof Mn||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){xr(i);var o=i.layer||i.target;if(this._popup._source===o&&!(o instanceof Xn)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=o,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var la=un.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){un.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){un.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=un.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",o=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Nt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var o,l,f=this._map,v=this._container,A=f.latLngToContainerPoint(f.getCenter()),q=f.layerPointToContainerPoint(i),Q=this.options.direction,st=v.offsetWidth,gt=v.offsetHeight,Ut=G(this.options.offset),oe=this._getAnchor();Q==="top"?(o=st/2,l=gt):Q==="bottom"?(o=st/2,l=0):Q==="center"?(o=st/2,l=gt/2):Q==="right"?(o=0,l=gt/2):Q==="left"?(o=st,l=gt/2):q.x<A.x?(Q="right",o=0,l=gt/2):(Q="left",o=st+(Ut.x+oe.x)*2,l=gt/2),i=i.subtract(G(o,l,!0)).add(Ut).add(oe),ee(v,"leaflet-tooltip-right"),ee(v,"leaflet-tooltip-left"),ee(v,"leaflet-tooltip-top"),ee(v,"leaflet-tooltip-bottom"),qt(v,"leaflet-tooltip-"+Q),we(v,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&De(this._container,i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(o)},_getAnchor:function(){return G(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Wg=function(i,o){return new la(i,o)};ye.include({openTooltip:function(i,o,l){return this._initOverlay(la,i,o,l).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Zi.include({bindTooltip:function(i,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(la,this._tooltip,i,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var o=i?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[o](l),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof Mn||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&(he(o,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),he(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var o=i.latlng,l,f;this._tooltip.options.sticky&&i.originalEvent&&(l=this._map.mouseEventToContainerPoint(i.originalEvent),f=this._map.containerPointToLayerPoint(l),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var df=Xr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var o=i&&i.tagName==="DIV"?i:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Le(o),o.appendChild(l.html)):o.innerHTML=l.html!==!1?l.html:"",l.bgPos){var f=G(l.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function qg(i){return new df(i)}Xr.Default=Go;var Wo=Zi.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Yt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){_(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),ne(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Se(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ve(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=u(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof N?i:new N(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var o=this.getPane().children,l=-i(-1/0,1/0),f=0,v=o.length,A;f<v;f++)A=o[f].style.zIndex,o[f]!==this._container&&A&&(l=i(l,+A));isFinite(l)&&(this.options.zIndex=l+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Yt.ielt9){De(this._container,this.options.opacity);var i=+new Date,o=!1,l=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var A=Math.min(1,(i-v.loaded)/200);De(v.el,A),A<1?o=!0:(v.active?l=!0:this._onOpaqueTile(v),v.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),o&&(M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=Nt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,o=this.options.maxZoom;if(i!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===i?(this._levels[l].el.style.zIndex=o-Math.abs(i-l),this._onUpdateLevel(l)):(ne(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var f=this._levels[i],v=this._map;return f||(f=this._levels[i]={},f.el=Nt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=v.project(v.unproject(v.getPixelOrigin()),i).round(),f.zoom=i,this._setZoomTransform(f,v.getCenter(),v.getZoom()),d(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var i,o,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)o=this._tiles[i],o.retain=o.current;for(i in this._tiles)if(o=this._tiles[i],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var o in this._tiles)this._tiles[o].coords.z===i&&this._removeTile(o)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)ne(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,o,l,f){var v=Math.floor(i/2),A=Math.floor(o/2),q=l-1,Q=new N(+v,+A);Q.z=+q;var st=this._tileCoordsToKey(Q),gt=this._tiles[st];return gt&&gt.active?(gt.retain=!0,!0):(gt&&gt.loaded&&(gt.retain=!0),q>f?this._retainParent(v,A,q,f):!1)},_retainChildren:function(i,o,l,f){for(var v=2*i;v<2*i+2;v++)for(var A=2*o;A<2*o+2;A++){var q=new N(v,A);q.z=l+1;var Q=this._tileCoordsToKey(q),st=this._tiles[Q];if(st&&st.active){st.retain=!0;continue}else st&&st.loaded&&(st.retain=!0);l+1<f&&this._retainChildren(v,A,l+1,f)}},_resetView:function(i){var o=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var o=this.options;return o.minNativeZoom!==void 0&&i<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<i?o.maxNativeZoom:i},_setView:function(i,o,l,f){var v=Math.round(o);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var A=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||A)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(i),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(i,o)},_setZoomTransforms:function(i,o){for(var l in this._levels)this._setZoomTransform(this._levels[l],i,o)},_setZoomTransform:function(i,o,l){var f=this._map.getZoomScale(l,i.zoom),v=i.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,l)).round();Yt.any3d?Ke(i.el,v,f):we(i.el,v)},_resetGrid:function(){var i=this._map,o=i.options.crs,l=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,o.wrapLng[0]],f).x/l.x),Math.ceil(i.project([0,o.wrapLng[1]],f).x/l.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([o.wrapLat[0],0],f).y/l.x),Math.ceil(i.project([o.wrapLat[1],0],f).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var o=this._map,l=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(l,this._tileZoom),v=o.project(i,this._tileZoom).floor(),A=o.getSize().divideBy(f*2);return new tt(v.subtract(A),v.add(A))},_update:function(i){var o=this._map;if(o){var l=this._clampZoom(o.getZoom());if(i===void 0&&(i=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(i),v=this._pxBoundsToTileRange(f),A=v.getCenter(),q=[],Q=this.options.keepBuffer,st=new tt(v.getBottomLeft().subtract([Q,-Q]),v.getTopRight().add([Q,-Q]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var gt in this._tiles){var Ut=this._tiles[gt].coords;(Ut.z!==this._tileZoom||!st.contains(new N(Ut.x,Ut.y)))&&(this._tiles[gt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(i,l);return}for(var oe=v.min.y;oe<=v.max.y;oe++)for(var xe=v.min.x;xe<=v.max.x;xe++){var _i=new N(xe,oe);if(_i.z=this._tileZoom,!!this._isValidTile(_i)){var si=this._tiles[this._tileCoordsToKey(_i)];si?si.current=!0:q.push(_i)}}if(q.sort(function(wi,Kr){return wi.distanceTo(A)-Kr.distanceTo(A)}),q.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Oi=document.createDocumentFragment();for(xe=0;xe<q.length;xe++)this._addTile(q[xe],Oi);this._level.el.appendChild(Oi)}}}},_isValidTile:function(i){var o=this._map.options.crs;if(!o.infinite){var l=this._globalTileRange;if(!o.wrapLng&&(i.x<l.min.x||i.x>l.max.x)||!o.wrapLat&&(i.y<l.min.y||i.y>l.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(i);return Ct(this.options.bounds).overlaps(f)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var o=this._map,l=this.getTileSize(),f=i.scaleBy(l),v=f.add(l),A=o.unproject(f,i.z),q=o.unproject(v,i.z);return[A,q]},_tileCoordsToBounds:function(i){var o=this._tileCoordsToNwSe(i),l=new wt(o[0],o[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var o=i.split(":"),l=new N(+o[0],+o[1]);return l.z=+o[2],l},_removeTile:function(i){var o=this._tiles[i];o&&(ne(o.el),delete this._tiles[i],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){qt(i,"leaflet-tile");var o=this.getTileSize();i.style.width=o.x+"px",i.style.height=o.y+"px",i.onselectstart=d,i.onmousemove=d,Yt.ielt9&&this.options.opacity<1&&De(i,this.options.opacity)},_addTile:function(i,o){var l=this._getTilePos(i),f=this._tileCoordsToKey(i),v=this.createTile(this._wrapCoords(i),s(this._tileReady,this,i));this._initTile(v),this.createTile.length<2&&S(s(this._tileReady,this,i,null,v)),we(v,l),this._tiles[f]={el:v,coords:i,current:!0},o.appendChild(v),this.fire("tileloadstart",{tile:v,coords:i})},_tileReady:function(i,o,l){o&&this.fire("tileerror",{error:o,tile:l,coords:i});var f=this._tileCoordsToKey(i);l=this._tiles[f],l&&(l.loaded=+new Date,this._map._fadeAnimated?(De(l.el,0),M(this._fadeFrame),this._fadeFrame=S(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),o||(qt(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Yt.ielt9||!this._map._fadeAnimated?S(this._pruneTiles,this):setTimeout(s(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var o=new N(this._wrapX?h(i.x,this._wrapX):i.x,this._wrapY?h(i.y,this._wrapY):i.y);return o.z=i.z,o},_pxBoundsToTileRange:function(i){var o=this.getTileSize();return new tt(i.min.unscaleBy(o).floor(),i.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function Xg(i){return new Wo(i)}var Jr=Wo.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,o){this._url=i,o=_(this,o),o.detectRetina&&Yt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,o){return this._url===i&&o===void 0&&(o=!0),this._url=i,o||this.redraw(),this},createTile:function(i,o){var l=document.createElement("img");return he(l,"load",s(this._tileOnLoad,this,o,l)),he(l,"error",s(this._tileOnError,this,o,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(i),l},getTileUrl:function(i){var o={r:Yt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-i.y;this.options.tms&&(o.y=l),o["-y"]=l}return y(this._url,e(o,this.options))},_tileOnLoad:function(i,o){Yt.ielt9?setTimeout(s(i,this,null,o),0):i(null,o)},_tileOnError:function(i,o,l){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),i(l,o)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,o=this.options.maxZoom,l=this.options.zoomReverse,f=this.options.zoomOffset;return l&&(i=o-i),i+f},_getSubdomain:function(i){var o=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var i,o;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(o=this._tiles[i].el,o.onload=d,o.onerror=d,!o.complete)){o.src=P;var l=this._tiles[i].coords;ne(o),delete this._tiles[i],this.fire("tileabort",{tile:o,coords:l})}},_removeTile:function(i){var o=this._tiles[i];if(o)return o.el.setAttribute("src",P),Wo.prototype._removeTile.call(this,i)},_tileReady:function(i,o,l){if(!(!this._map||l&&l.getAttribute("src")===P))return Wo.prototype._tileReady.call(this,i,o,l)}});function ff(i,o){return new Jr(i,o)}var pf=Jr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,o){this._url=i;var l=e({},this.defaultWmsParams);for(var f in o)f in this.options||(l[f]=o[f]);o=_(this,o);var v=o.detectRetina&&Yt.retina?2:1,A=this.getTileSize();l.width=A.x*v,l.height=A.y*v,this.wmsParams=l},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,Jr.prototype.onAdd.call(this,i)},getTileUrl:function(i){var o=this._tileCoordsToNwSe(i),l=this._crs,f=mt(l.project(o[0]),l.project(o[1])),v=f.min,A=f.max,q=(this._wmsVersion>=1.3&&this._crs===sf?[v.y,v.x,A.y,A.x]:[v.x,v.y,A.x,A.y]).join(","),Q=Jr.prototype.getTileUrl.call(this,i);return Q+b(this.wmsParams,Q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+q},setParams:function(i,o){return e(this.wmsParams,i),o||this.redraw(),this}});function Zg(i,o){return new pf(i,o)}Jr.WMS=pf,ff.wms=Zg;var An=Zi.extend({options:{padding:.1},initialize:function(i){_(this,i),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),qt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,o){var l=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,o),A=f.multiplyBy(-l).add(v).subtract(this._map._getNewPixelOrigin(i,o));Yt.any3d?Ke(this._container,A,l):we(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,o=this._map.getSize(),l=this._map.containerPointToLayerPoint(o.multiplyBy(-i)).round();this._bounds=new tt(l,l.add(o.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),mf=An.extend({options:{tolerance:0},getEvents:function(){var i=An.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){An.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");he(i,"mousemove",this._onMouseMove,this),he(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),he(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){M(this._redrawRequest),delete this._ctx,ne(this._container),ke(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var o in this._layers)i=this._layers[o],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){An.prototype._update.call(this);var i=this._bounds,o=this._container,l=i.getSize(),f=Yt.retina?2:1;we(o,i.min),o.width=f*l.x,o.height=f*l.y,o.style.width=l.x+"px",o.style.height=l.y+"px",Yt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){An.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[c(i)]=i;var o=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var o=i._order,l=o.next,f=o.prev;l?l.prev=f:this._drawLast=f,f?f.next=l:this._drawFirst=l,delete i._order,delete this._layers[c(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var o=i.options.dashArray.split(/[, ]+/),l=[],f,v;for(v=0;v<o.length;v++){if(f=Number(o[v]),isNaN(f))return;l.push(f)}i.options._dashArray=l}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||S(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var o=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new tt,this._redrawBounds.extend(i._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(i._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var o=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,o=this._redrawBounds;if(this._ctx.save(),o){var l=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)i=f.layer,(!o||i._pxBounds&&i._pxBounds.intersects(o))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,o){if(this._drawing){var l,f,v,A,q=i._parts,Q=q.length,st=this._ctx;if(Q){for(st.beginPath(),l=0;l<Q;l++){for(f=0,v=q[l].length;f<v;f++)A=q[l][f],st[f?"lineTo":"moveTo"](A.x,A.y);o&&st.closePath()}this._fillStroke(st,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var o=i._point,l=this._ctx,f=Math.max(Math.round(i._radius),1),v=(Math.max(Math.round(i._radiusY),1)||f)/f;v!==1&&(l.save(),l.scale(1,v)),l.beginPath(),l.arc(o.x,o.y/v,f,0,Math.PI*2,!1),v!==1&&l.restore(),this._fillStroke(l,i)}},_fillStroke:function(i,o){var l=o.options;l.fill&&(i.globalAlpha=l.fillOpacity,i.fillStyle=l.fillColor||l.color,i.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(i.setLineDash&&i.setLineDash(o.options&&o.options._dashArray||[]),i.globalAlpha=l.opacity,i.lineWidth=l.weight,i.strokeStyle=l.color,i.lineCap=l.lineCap,i.lineJoin=l.lineJoin,i.stroke())},_onClick:function(i){for(var o=this._map.mouseEventToLayerPoint(i),l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(o)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(l))&&(f=l);this._fireEvent(f?[f]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,o)}},_handleMouseOut:function(i){var o=this._hoveredLayer;o&&(ee(this._container,"leaflet-interactive"),this._fireEvent([o],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,o){if(!this._mouseHoverThrottled){for(var l,f,v=this._drawFirst;v;v=v.next)l=v.layer,l.options.interactive&&l._containsPoint(o)&&(f=l);f!==this._hoveredLayer&&(this._handleMouseOut(i),f&&(qt(this._container,"leaflet-interactive"),this._fireEvent([f],i,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(s(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,o,l){this._map._fireDOMEvent(o,l||o.type,i)},_bringToFront:function(i){var o=i._order;if(o){var l=o.next,f=o.prev;if(l)l.prev=f;else return;f?f.next=l:l&&(this._drawFirst=l),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(i)}},_bringToBack:function(i){var o=i._order;if(o){var l=o.next,f=o.prev;if(f)f.next=l;else return;l?l.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(i)}}});function gf(i){return Yt.canvas?new mf(i):null}var qo=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Yg={_initContainer:function(){this._container=Nt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(An.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var o=i._container=qo("shape");qt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",i._path=qo("path"),o.appendChild(i._path),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){var o=i._container;this._container.appendChild(o),i.options.interactive&&i.addInteractiveTarget(o)},_removePath:function(i){var o=i._container;ne(o),i.removeInteractiveTarget(o),delete this._layers[c(i)]},_updateStyle:function(i){var o=i._stroke,l=i._fill,f=i.options,v=i._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(o||(o=i._stroke=qo("stroke")),v.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=g(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(v.removeChild(o),i._stroke=null),f.fill?(l||(l=i._fill=qo("fill")),v.appendChild(l),l.color=f.fillColor||f.color,l.opacity=f.fillOpacity):l&&(v.removeChild(l),i._fill=null)},_updateCircle:function(i){var o=i._point.round(),l=Math.round(i._radius),f=Math.round(i._radiusY||l);this._setPath(i,i._empty()?"M0 0":"AL "+o.x+","+o.y+" "+l+","+f+" 0,"+65535*360)},_setPath:function(i,o){i._path.v=o},_bringToFront:function(i){Se(i._container)},_bringToBack:function(i){ve(i._container)}},ca=Yt.vml?qo:H,Xo=An.extend({_initContainer:function(){this._container=ca("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ca("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){ne(this._container),ke(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){An.prototype._update.call(this);var i=this._bounds,o=i.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,l.setAttribute("width",o.x),l.setAttribute("height",o.y)),we(l,i.min),l.setAttribute("viewBox",[i.min.x,i.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(i){var o=i._path=ca("path");i.options.className&&qt(o,i.options.className),i.options.interactive&&qt(o,"leaflet-interactive"),this._updateStyle(i),this._layers[c(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){ne(i._path),i.removeInteractiveTarget(i._path),delete this._layers[c(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var o=i._path,l=i.options;o&&(l.stroke?(o.setAttribute("stroke",l.color),o.setAttribute("stroke-opacity",l.opacity),o.setAttribute("stroke-width",l.weight),o.setAttribute("stroke-linecap",l.lineCap),o.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?o.setAttribute("stroke-dasharray",l.dashArray):o.removeAttribute("stroke-dasharray"),l.dashOffset?o.setAttribute("stroke-dashoffset",l.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),l.fill?(o.setAttribute("fill",l.fillColor||l.color),o.setAttribute("fill-opacity",l.fillOpacity),o.setAttribute("fill-rule",l.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(i,o){this._setPath(i,se(i._parts,o))},_updateCircle:function(i){var o=i._point,l=Math.max(Math.round(i._radius),1),f=Math.max(Math.round(i._radiusY),1)||l,v="a"+l+","+f+" 0 1,0 ",A=i._empty()?"M0 0":"M"+(o.x-l)+","+o.y+v+l*2+",0 "+v+-l*2+",0 ";this._setPath(i,A)},_setPath:function(i,o){i._path.setAttribute("d",o)},_bringToFront:function(i){Se(i._path)},_bringToBack:function(i){ve(i._path)}});Yt.vml&&Xo.include(Yg);function xf(i){return Yt.svg||Yt.vml?new Xo(i):null}ye.include({getRenderer:function(i){var o=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var o=this._paneRenderers[i];return o===void 0&&(o=this._createRenderer({pane:i}),this._paneRenderers[i]=o),o},_createRenderer:function(i){return this.options.preferCanvas&&gf(i)||xf(i)}});var _f=Zr.extend({initialize:function(i,o){Zr.prototype.initialize.call(this,this._boundsToLatLngs(i),o)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=Ct(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function Jg(i,o){return new _f(i,o)}Xo.create=ca,Xo.pointsToPath=se,Tn.geometryToLayer=ia,Tn.coordsToLatLng=Hc,Tn.coordsToLatLngs=na,Tn.latLngToCoords=Vc,Tn.latLngsToCoords=ra,Tn.getFeature=Yr,Tn.asFeature=oa,ye.mergeOptions({boxZoom:!0});var vf=cn.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){he(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){ke(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){ne(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),je(),Sc(),this._startPoint=this._map.mouseEventToContainerPoint(i),he(document,{contextmenu:xr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=Nt("div","leaflet-zoom-box",this._container),qt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var o=new tt(this._point,this._startPoint),l=o.getSize();we(this._box,o.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(ne(this._box),ee(this._container,"leaflet-crosshair")),wn(),Tc(),ke(document,{contextmenu:xr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(s(this._resetState,this),0);var o=new wt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ye.addInitHook("addHandler","boxZoom",vf),ye.mergeOptions({doubleClickZoom:!0});var yf=cn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var o=this._map,l=o.getZoom(),f=o.options.zoomDelta,v=i.originalEvent.shiftKey?l-f:l+f;o.options.doubleClickZoom==="center"?o.setZoom(v):o.setZoomAround(i.containerPoint,v)}});ye.addInitHook("addHandler","doubleClickZoom",yf),ye.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var bf=cn.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new qn(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}qt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ee(this._map._container,"leaflet-grab"),ee(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=Ct(this._map.options.maxBounds);this._offsetLimit=mt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var o=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(o),this._prunePositions(o)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,o){return i-(i-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;i.x<o.min.x&&(i.x=this._viscousLimit(i.x,o.min.x)),i.y<o.min.y&&(i.y=this._viscousLimit(i.y,o.min.y)),i.x>o.max.x&&(i.x=this._viscousLimit(i.x,o.max.x)),i.y>o.max.y&&(i.y=this._viscousLimit(i.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,o=Math.round(i/2),l=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-o+l)%i+o-l,A=(f+o+l)%i-o-l,q=Math.abs(v+l)<Math.abs(A+l)?v:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=q},_onDragEnd:function(i){var o=this._map,l=o.options,f=!l.inertia||i.noInertia||this._times.length<2;if(o.fire("dragend",i),f)o.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,q=l.easeLinearity,Q=v.multiplyBy(q/A),st=Q.distanceTo([0,0]),gt=Math.min(l.inertiaMaxSpeed,st),Ut=Q.multiplyBy(gt/st),oe=gt/(l.inertiaDeceleration*q),xe=Ut.multiplyBy(-oe/2).round();!xe.x&&!xe.y?o.fire("moveend"):(xe=o._limitOffset(xe,o.options.maxBounds),S(function(){o.panBy(xe,{duration:oe,easeLinearity:q,noMoveStart:!0,animate:!0})}))}}});ye.addInitHook("addHandler","dragging",bf),ye.mergeOptions({keyboard:!0,keyboardPanDelta:80});var wf=cn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),he(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),ke(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,o=document.documentElement,l=i.scrollTop||o.scrollTop,f=i.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var o=this._panKeys={},l=this.keyCodes,f,v;for(f=0,v=l.left.length;f<v;f++)o[l.left[f]]=[-1*i,0];for(f=0,v=l.right.length;f<v;f++)o[l.right[f]]=[i,0];for(f=0,v=l.down.length;f<v;f++)o[l.down[f]]=[0,i];for(f=0,v=l.up.length;f<v;f++)o[l.up[f]]=[0,-1*i]},_setZoomDelta:function(i){var o=this._zoomKeys={},l=this.keyCodes,f,v;for(f=0,v=l.zoomIn.length;f<v;f++)o[l.zoomIn[f]]=i;for(f=0,v=l.zoomOut.length;f<v;f++)o[l.zoomOut[f]]=-i},_addHooks:function(){he(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){ke(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var o=i.keyCode,l=this._map,f;if(o in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(f=this._panKeys[o],i.shiftKey&&(f=G(f).multiplyBy(3)),l.options.maxBounds&&(f=l._limitOffset(G(f),l.options.maxBounds)),l.options.worldCopyJump){var v=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(f)));l.panTo(v)}else l.panBy(f)}else if(o in this._zoomKeys)l.setZoom(l.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;xr(i)}}});ye.addInitHook("addHandler","keyboard",wf),ye.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Mf=cn.extend({addHooks:function(){he(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){ke(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var o=Xd(i),l=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var f=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(s(this._performZoom,this),f),xr(i)},_performZoom:function(){var i=this._map,o=i.getZoom(),l=this._map.options.zoomSnap||0;i._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,A=l?Math.ceil(v/l)*l:v,q=i._limitZoom(o+(this._delta>0?A:-A))-o;this._delta=0,this._startTime=null,q&&(i.options.scrollWheelZoom==="center"?i.setZoom(o+q):i.setZoomAround(this._lastMousePos,o+q))}});ye.addInitHook("addHandler","scrollWheelZoom",Mf);var Kg=600;ye.mergeOptions({tapHold:Yt.touchNative&&Yt.safari&&Yt.mobile,tapTolerance:15});var Sf=cn.extend({addHooks:function(){he(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){ke(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var o=i.touches[0];this._startPos=this._newPos=new N(o.clientX,o.clientY),this._holdTimeout=setTimeout(s(function(){this._cancel(),this._isTapValid()&&(he(document,"touchend",ui),he(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),Kg),he(document,"touchend touchcancel contextmenu",this._cancel,this),he(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){ke(document,"touchend",ui),ke(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),ke(document,"touchend touchcancel contextmenu",this._cancel,this),ke(document,"touchmove",this._onMove,this)},_onMove:function(i){var o=i.touches[0];this._newPos=new N(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,o){var l=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});l._simulated=!0,o.target.dispatchEvent(l)}});ye.addInitHook("addHandler","tapHold",Sf),ye.mergeOptions({touchZoom:Yt.touch,bounceAtZoomLimits:!0});var Tf=cn.extend({addHooks:function(){qt(this._map._container,"leaflet-touch-zoom"),he(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ee(this._map._container,"leaflet-touch-zoom"),ke(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var o=this._map;if(!(!i.touches||i.touches.length!==2||o._animatingZoom||this._zooming)){var l=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(l.add(f)._divideBy(2))),this._startDist=l.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),he(document,"touchmove",this._onTouchMove,this),he(document,"touchend touchcancel",this._onTouchEnd,this),ui(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var o=this._map,l=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]),v=l.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(v,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&v<1||this._zoom>o.getMaxZoom()&&v>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var A=l._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&A.x===0&&A.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),M(this._animRequest);var q=s(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=S(q,this,!0),ui(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,M(this._animRequest),ke(document,"touchmove",this._onTouchMove,this),ke(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ye.addInitHook("addHandler","touchZoom",Tf),ye.BoxZoom=vf,ye.DoubleClickZoom=yf,ye.Drag=bf,ye.Keyboard=wf,ye.ScrollWheelZoom=Mf,ye.TapHold=Sf,ye.TouchZoom=Tf,n.Bounds=tt,n.Browser=Yt,n.CRS=Xt,n.Canvas=mf,n.Circle=zc,n.CircleMarker=ea,n.Class=z,n.Control=Xi,n.DivIcon=df,n.DivOverlay=un,n.DomEvent=pg,n.DomUtil=dg,n.Draggable=qn,n.Evented=W,n.FeatureGroup=Mn,n.GeoJSON=Tn,n.GridLayer=Wo,n.Handler=cn,n.Icon=Xr,n.ImageOverlay=sa,n.LatLng=Dt,n.LatLngBounds=wt,n.Layer=Zi,n.LayerGroup=qr,n.LineUtil=Eg,n.Map=ye,n.Marker=ta,n.Mixin=bg,n.Path=Xn,n.Point=N,n.PolyUtil=wg,n.Polygon=Zr,n.Polyline=Sn,n.Popup=aa,n.PosAnimation=Zd,n.Projection=Cg,n.Rectangle=_f,n.Renderer=An,n.SVG=Xo,n.SVGOverlay=hf,n.TileLayer=Jr,n.Tooltip=la,n.Transformation=Mt,n.Util=C,n.VideoOverlay=uf,n.bind=s,n.bounds=mt,n.canvas=gf,n.circle=Ug,n.circleMarker=Og,n.control=Ho,n.divIcon=qg,n.extend=e,n.featureGroup=Ig,n.geoJSON=cf,n.geoJson=Bg,n.gridLayer=Xg,n.icon=Dg,n.imageOverlay=zg,n.latLng=St,n.latLngBounds=Ct,n.layerGroup=Lg,n.map=mg,n.marker=kg,n.point=G,n.polygon=Fg,n.polyline=Ng,n.popup=Gg,n.rectangle=Jg,n.setOptions=_,n.stamp=c,n.svg=xf,n.svgOverlay=Vg,n.tileLayer=ff,n.tooltip=Wg,n.transformation=At,n.version=t,n.videoOverlay=Hg;var jg=window.L;n.noConflict=function(){return window.L=jg,this},window.L=n}))});var Ui={stage:{name:"Pavilion",w:30,h:22,color:"#fa9354"},tent:{name:"Tent",w:10,h:9,color:"#fff0bd"},water:{name:"Refill",w:6,h:6,color:"#22ded4"},park:{name:"Parking",w:14,h:12,color:"#b6c1d4"}},px=(n,t)=>({x:n,y:t});async function Rf(n,t,e){let r=n.width,s=n.sites[t].points,a=s.map(w=>w[0]*r),c=s.map(w=>w[1]*r),u=Math.floor(Math.min(...a))-2,h=Math.floor(Math.min(...c))-2,d=Math.ceil(Math.max(...a))-u+3,p=Math.ceil(Math.max(...c))-h+3;if(Math.max(d,p)>2006||r>12800||n.cropped)throw Error(n.cropped?"This dense scene omits some buildings. Try a less developed area.":"Choose a site up to 2 km across with a nearby alternative or remove site B.");let m=new Image;m.src="data:image/png;base64,"+n.cover,await m.decode();let x=document.createElement("canvas");x.width=d,x.height=p;let _=x.getContext("2d",{willReadFrequently:!0});function b(w){_.beginPath(),w.forEach(([O,k],U)=>U?_.lineTo(O*r-u,k*r-h):_.moveTo(O*r-u,k*r-h)),_.closePath()}b(s),_.save(),_.clip(),_.imageSmoothingEnabled=!1,_.drawImage(m,-u,-h,r,r),_.restore(),_.fillStyle="#000",_.strokeStyle="#000",_.lineWidth=2,_.lineJoin="round",_.stroke();for(let w of[...n.buildings,...n.exclude])b(w),_.fill(),_.stroke();let T=_.getImageData(0,0,d,p).data,y=new Uint32Array((d+1)*(p+1)),g=d+1;for(let w=0;w<p;w++){let O=0;for(let k=0;k<d;k++){let U=(k+w*d)*4;(T[U]!==239||T[U+1]!==206||T[U+2]!==151||T[U+3]!==255)&&O++,y[(w+1)*g+k+1]=y[w*g+k+1]+O}}function I(w,O,k,U){let V=Math.floor(w-u-k/2),S=Math.floor(O-h-U/2),M=Math.ceil(w-u+k/2),C=Math.ceil(O-h+U/2);return V<0||S<0||M>d||C>p?!1:y[C*g+M]-y[S*g+M]-y[C*g+V]+y[S*g+V]===0}function P(w,O,k=[]){let U=Ui[w.kind],{x:V,y:S}=w;if(!U||!Number.isFinite(V+S)||!I(V,S,U.w+3,U.h+3))return!1;for(let M of[-.5,0,.5])for(let C of[-.5,0,.5])if(e((V+U.w*M)/r,(S+U.h*C)/r)>O)return!1;return!k.some(M=>Math.abs(M.x-V)<(U.w+Ui[M.kind].w)/2+3&&Math.abs(M.y-S)<(U.h+Ui[M.kind].h)/2+3)}return{left:u,top:h,nx:d,ny:p,clear:I,eligible:P,grade:e,w:r}}function qc(n,t,e=0){let{nx:r,ny:s,left:a,top:c,w:u,eligible:h,grade:d}=n,{tents:p,parking:m,water:x,cut:_}=t,b=e%4,T=a+r*.5,y=c+s*.5,g=[],I=17,P=Math.floor(r/I),w=Math.floor(s/I);for(let z=0;z<w;z++)for(let Z=0;Z<P;Z++){let F=T+(Z-(P-1)/2)*I+[0,4,-4,2][b],W=y+(z-(w-1)/2)*I+[0,-3,4,2][b],N=d(F/u,W/u);N>_||!n.clear(F,W,9,9)||g.push({x:F,y:W,s:N,dist:Math.hypot(F-T,W-y)})}let O=[],k=(z,Z,F)=>{if(!Z)return;let W=g.map(N=>({...N,order:F(N)})).sort((N,j)=>N.order-j.order);for(let N of W){let j={kind:z,x:N.x,y:N.y};if(h(j,_,O)&&(z==="park"&&(j.spaces=Math.min(5,m-O.filter(G=>G.kind==="park").length*5)),O.push(j),--Z===0))break}};k("stage",1,z=>z.dist+z.s*5);let U=O[0]||px(T,y),V=[Math.PI/2,0,-Math.PI/2,Math.PI][b],S=z=>(z.x-T)*Math.cos(V)+(z.y-y)*Math.sin(V),M=z=>Math.hypot(z.x-U.x,z.y-U.y),C=Math.min(x,g.length);for(let z=0;z<C;z++){let Z=z*2*Math.PI/C+V,F=Math.min(r,s)*.28,W=O.length;if(k("water",1,N=>Math.hypot(N.x-T-F*Math.cos(Z),N.y-y-F*Math.sin(Z))+N.s),W===O.length)break}return k("tent",p,z=>M(z)+S(z)*.37+z.s*1.35),k("park",Math.ceil(m/5),z=>-S(z)+z.dist*.36+z.s*1.4),O}function Lf(n,t){let e=[];for(let r of t)for(let s of[0,17]){let a=17-s;if(!t.some(h=>h.x===r.x+s&&h.y===r.y+a))continue;let c=r.x+s/2,u=r.y+a/2;n.clear(c,u,s+2,a+2)&&e.push([r.x,r.y,r.x+s,r.y+a])}return e}function If(n){let{merc:[t,e,r],width:s,items:a,settings:c,paths:u}=n,h=(p,m)=>[(t+p/s*r)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(e+m/s*r))))*180/Math.PI],d=a.map(({kind:p,x:m,y:x,spaces:_},b)=>{let{w:T,h:y}=Ui[p];return{type:"Feature",properties:{kind:p,spaces:_,unit:b+1,concept:!0},geometry:{type:"Polygon",coordinates:[[[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([g,I])=>h(m+g*T/2,x+I*y/2))]}}});return u.forEach(([p,m,x,_])=>d.push({type:"Feature",properties:{kind:"guide_link"},geometry:{type:"LineString",coordinates:[h(p,m),h(x,_)]}})),{type:"FeatureCollection",settings:c,notice:"Illustrative placement study. No access or habitat approval. Links indicate adjacency only.",features:d}}var ha=[{label:"Oasis camp",guests:240,days:2,tents:32,water:4,parking:50,cut:8},{label:"Festival",guests:1200,days:3,tents:100,water:10,parking:250,cut:8},{label:"Market",guests:550,days:1,tents:48,water:6,parking:120,cut:6}],vr={guests:[1,1e5,"Daily visitors"],days:[1,30,"Event days"],tents:[0,400,"Tents"],water:[0,40,"Refill points"],parking:[0,1500,"Parking spaces"],cut:[1,20,"Slope limit (\xB0)"]},Ae=n=>document.getElementById(n),yr=n=>'<i data-lucide="'+n+'"></i>',En=(n,t,e)=>'<button type="button" data-studio="'+n+'">'+yr(e)+t+"</button>",mx={tent:"Tents",park:"Spaces",water:"Refills",stage:"Pavilion"};function Df(n,t,e,r,s,a,c){let u=r[s?"B":"A"],h=!1,d,p,m=-1,x=!0,_=0,b=[],T=!1,y=Ae("eventPanel"),g=Ae("eventWidget"),I=u.layout,P=I&&I.width===t.width&&I.merc.every((F,W)=>Math.abs(t.merc[W]-F)<1e-10),w=I?.settings||ha[r.origin==="C"?1:0];y.innerHTML='<div class="sceneLoading" role="status">Checking ground cover and slope\u2026</div>',g.hidden=!0,e.showPlan(null),Ae("eventGenerate").disabled=!0;function O(){y.innerHTML=`<div id="studioTotals"></div>
 <div class="studioHead row"><h2>Event brief</h2><button type="button" data-studio="prompt" class="text">${yr("pencil")} Write brief</button></div>
 <form id="eventForm">
 <div id="briefBox" hidden><label for="brief">Describe your event</label>
 <textarea id="brief" rows="3" maxlength="280" placeholder="3 days, 1,200 visitors, 100 tents, 250 parking spaces and 10 refill points"></textarea>
 <small>Use numbers and the labels above. Recognized fields update below.</small>
 ${En("parse","Apply numbers","check")}<div id="briefResult" role="status"></div></div>
 <div id="templates">${ha.map((N,j)=>'<button type="button" data-studio="type'+j+'">'+N.label+"</button>").join("")}</div>
 <div id="eventFields">${Object.entries(vr).map(([N,[j,G,tt]])=>"<label>"+tt+'<input name="'+N+'" type="number" step="1" required min="'+j+'" max="'+G+'" value="'+w[N]+'"></label>').join("")}</div>
 </form><div id="fitNotice"></div>
 <details class="eventAssumptions"><summary>How placements work</summary><p>Only bare or sparse cells in the displayed cover grid can host units. Placement avoids drawn exclusions and displayed building detections. Each rectangle gets a 1.5 m margin and nine terrain slope samples. Units have at least 3 m separation. A pavilion is 30 \xD7 22 m, tents 10 \xD7 9 m, refill points 6 \xD7 6 m and parking blocks 14 \xD7 12 m for up to five spaces.</p><p>Light lines show adjacent units, not approved routes. Grade, heights and ground classifications are approximate. The generator does not check legal access, capacity or sensitive habitat boundaries. Review Habitats and visit the site before selecting a location.</p></details>
 <div class="eventLinks">${En("export","Export layout","download")}${En("remove","Clear","trash-2")}</div>`;let F=Ae("eventForm");F.onsubmit=N=>{N.preventDefault(),V()},F.oninput=N=>{N.target.name&&W()};function W(){T=!0,Ae("eventGenerate").innerHTML=yr("sparkles")+" Generate layout",Ae("fitNotice").textContent="Settings changed. Generate to update the scene.";for(let[N,j]of[...Ae("templates").children].entries())j.classList.toggle("chosen",Object.keys(vr).every(G=>+F.elements[G].value===ha[N][G]));a()}W()}function k(){if(h)return;let F={stage:0,tent:0,water:0,park:0};for(let tt of p.items)F[tt.kind]+=tt.spaces||1;let W=p.settings,N={tent:W.tents,water:W.water,park:W.parking,stage:1},j=Object.keys(F).filter(tt=>F[tt]<N[tt]);Ae("studioTotals").innerHTML='<div class="row"><div class="eyebrow">Placed / requested</div><span class="ready '+(j.length?"partial":"")+'">'+(j.length?"Partial layout":"All placed")+'</span></div><div class="unitGrid">'+Object.keys(N).map(tt=>'<div><i style="background:'+Ui[tt].color+'"></i>'+mx[tt]+"<strong>"+F[tt]+" <small>/ "+N[tt]+"</small></strong></div>").join("")+'</div><div class="studioHint">'+(j.length?"Some units did not fit. Try fewer units or a different site. ":"")+(W.guests*W.days).toLocaleString("en-US")+" visitor-days \xB7 "+(F.water?Math.ceil(W.guests/F.water).toLocaleString("en-US")+" visitors per refill point per day":"No refill points placed")+".</div>",Ae("fitNotice").innerHTML=T?"Settings changed. Generate to update the scene.":r.checks[s?"B":"A"]?.counts?.some(tt=>tt>0)?"<strong>Habitat match recorded.</strong> Review site before use.":"Concept only \xB7 Verify habitats, capacity and access.",Ae("eventGenerate").disabled=!1,Ae("eventGenerate").innerHTML=T?yr("sparkles")+" Generate layout":yr("shuffle")+" Generate variant",Ae("eventGenerate").title="Replaces the current layout",g.hidden=!1;let G=p.items[m];g.innerHTML=G?"<b>"+Ui[G.kind].name+" \xB7 "+(m+1)+"</b><span>Tap clear ground to move</span>"+En("done","Done","check")+En("delete","Remove","trash-2"):En("detail","Close-up","focus")+En("orbit",_?"Pause":"Orbit",_?"pause":"orbit")+En("visibility",x?"Hide":"Show",x?"eye-off":"eye")+(b.length?En("undo","Undo","undo-2"):""),Ae("eventMessage").textContent=x?G?"Move within a clear area or select Done.":p.items.length?"Select a structure to move or remove it.":"No units fit this footprint.":"Event overlay hidden.",Ae("eventMessage").hidden=!1,y.querySelector("[data-studio=export]").disabled=!p.items.length,e.showPlan(x?p:null,m),a()}function U(F=!0){p.paths=Lf(d,p.items),u.layout=p,F&&c(),k()}function V(){if(!d||!Ae("eventForm").reportValidity())return;let F=Object.fromEntries(Object.keys(vr).map(j=>[j,+Ae("eventForm").elements[j].value])),W=(p?.seed??-1)+1,N=qc(d,F,W);p&&S(),p={settings:F,seed:W,items:N,width:t.width,merc:t.merc,paths:[]},m=-1,x=!0,T=!1,U(),e.preset("focus")}function S(){b.push(structuredClone(p)),b.length>15&&b.shift()}function M(F,W,N){if(!p||!x)return;if(m<0){N<0&&(N=p.items.findIndex(G=>Math.abs(F-G.x)<=Ui[G.kind].w*.5&&Math.abs(W-G.y)<=Ui[G.kind].h*.5)),N>=0&&(m=N,k());return}let j={...p.items[m],x:F,y:W};if(!d.eligible(j,p.settings.cut,p.items.filter((G,tt)=>tt!==m))){Ae("eventMessage").textContent="Blocked by a boundary, object, surface class or slope. Try another spot.";return}S(),p.items[m]=j,m=-1,U()}function C(F){if(!_||F?.target?.closest?.("[data-studio=orbit]"))return;cancelAnimationFrame(_),_=0;let W=g.querySelector("[data-studio=orbit]");W&&(W.innerHTML=yr("orbit")+"Orbit",a())}function z(){if(_)return C();let F=performance.now();function W(j){j-F>=32&&(e.rotate(Math.min(j-F,80)*18e-5),F=j),_=requestAnimationFrame(W)}_=requestAnimationFrame(W);let N=g.querySelector("[data-studio=orbit]");N.innerHTML=yr("pause")+"Pause",a()}n.addEventListener("pointerdown",C,!0),n.addEventListener("wheel",C,!0);function Z(F){let W=F.target.closest("[data-studio]")?.dataset.studio;if(!(!W||h||!d)){if(W.startsWith("type")){let N=ha[Number(W.slice(4))];for(let j of Object.keys(vr))Ae("eventForm").elements[j].value=N[j];Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="prompt"){Ae("briefBox").hidden=!Ae("briefBox").hidden,Ae("briefBox").hidden||Ae("brief").focus();return}if(W==="parse"){let N=[];for(let[j,G]of Object.entries(Xc(Ae("brief").value)))Ae("eventForm").elements[j].value=G,N.push(vr[j][2]);Ae("briefResult").textContent=N.length?"Updated "+N.join(", ")+". Review before generating.":"Use digits followed by visitors, days, tents, parking spaces or refill points.",N.length&&Ae("eventForm").elements.tents.dispatchEvent(new Event("input",{bubbles:!0}));return}if(W==="generate")return V();if(p){if(W==="orbit")return z();if(C(),W==="detail"){x=!0,k(),e.inspectVenue();return}if(W==="visibility"){x=!x,m=-1,k();return}if(W==="done"){m=-1,k();return}if(W==="delete"&&m>=0){S(),p.items.splice(m,1),m=-1,U();return}if(W==="remove"){S(),p.items=[],m=-1,U();return}if(W==="undo"&&b.length){p=b.pop(),m=-1,x=!0;for(let N of Object.keys(vr))Ae("eventForm").elements[N].value=p.settings[N];T=!1,U();return}W==="export"&&n.dispatchEvent(new CustomEvent("exportlayout",{bubbles:!0}))}}}return n.addEventListener("click",Z),Rf(t,s,e.grade).then(F=>{if(!h){if(d=F,O(),T=!1,P)p=I,k();else{let W=Object.fromEntries(Object.keys(vr).map(N=>[N,w[N]]));p={settings:W,items:qc(d,W),width:t.width,merc:t.merc,seed:0},U(!1)}e.preset("focus")}}).catch(F=>{h||(y.textContent=F.message,y.classList.add("sceneLoading"))}),{edit:M,dispose(){h=!0,cancelAnimationFrame(_),n.removeEventListener("pointerdown",C,!0),n.removeEventListener("wheel",C,!0),n.removeEventListener("click",Z),g.hidden=!0,Ae("eventMessage").hidden=!0}}}function Xc(n){let t=n.toLowerCase().replace(/(\d),(?=\d{3}\b)/g,"$1"),e={guests:/([\d]+)[ -]*(?:daily )?(?:visitors?|people|guests?|attendees?)/,days:/(\d+)[ -]*days?/,tents:/(\d+)[ -]*tents?/,parking:/(\d+)[ -]*(?:parking|cars?|vehicles?)/,water:/(\d+)[ -]*(?:water |drinking )?(?:refill|water stations?)/},r={};for(let[s,a]of Object.entries(e)){let c=t.match(a);c&&(r[s]=Number(c[1]))}return r}var Cn=n=>document.getElementById(n),kf={planner:"Map planner",twin:"Terrain",event:"Event studio",time:"Satellite history",challenge:"Liwa Challenge"},Of={planner:["What does Darb Earth do?","Explain the selected site","How do I find a lower-impact site?"],time:["What changed between these dates?","How do I read the vegetation layer?","What does Darb Earth do?"],challenge:["What should I look for here?","Why can bare dunes be sensitive?","What does Darb Earth do?"],event:["Does everything fit?","Plan 2 days for 300 visitors, 40 tents and 6 refill points","What does Darb Earth do?"],twin:["Explain this terrain","How do I plan an event here?","What does Darb Earth do?"]},Uf={planner:"Open map",twin:"Inspect terrain",event:"Open event studio",time:"Explore satellite history",challenge:"Take the Liwa Challenge",checks:"Review habitats",water:"Estimate refills",sources:"See sources",find:"Find an alternative",brief:"Review in studio"},Nf={guests:"Daily visitors",tents:"Tents",days:"Days",water:"Refill points",cut:"Slope limit (\xB0)",parking:"Parking spaces"};function Ff({view:n,progress:t,state:e,selected:r,tab:s}){if(n==="challenge")return{view:n,...t};if(n==="time")return{view:n,...JSON.parse(Cn("timeStage")?.dataset.archive||"{}")};let a={view:n,selected:r,radius:e.radius};n==="planner"&&s==="water"&&(a.refills=e.inputs);for(let c of["A","B"]){let u=e[c];if(!u)continue;let[,h,d,p,m]=u.cover,x={area_ha:u.area/1e4,vegetation_ha:h/1e4,water_wetland_ha:d/1e4,built_ha:p/1e4,cropland_ha:m/1e4,slope_deg:u.terrain?.slope,distance_m:u.distance,archived:e.checks[c]?.archived===!0,counts:e.checks[c]?.counts};if(c==="A"&&e.example&&(x.example=e.origin||"A"),u.layout){x.requested=u.layout.settings,x.placed={tent:0,water:0,park:0,stage:0};for(let _ of u.layout.items)x.placed[_.kind]+=_.spaces||1}a[c]=x}return a}function Bf({snapshot:n,navigate:t,ink:e}){let r=document.createElement("dialog");r.id="darbChat",r.setAttribute("aria-labelledby","chatName"),r.innerHTML=`
 <div class="chatHead"><img src="/mark.svg" alt="" width="32"><div><b id="chatName">Ask Darb</b><small id="chatScope"></small></div>
 <button id="resetChat" aria-label="New chat" title="New chat"><i data-lucide="file-plus-2"></i></button><button id="closeChat" aria-label="Close chat"><i data-lucide="x"></i></button></div>
 <div id="thread" role="log" aria-label="Conversation" aria-live="polite"></div>
 <div class="chatFoot"><form id="composer"><textarea rows="1" maxlength="650" id="question" dir="auto" aria-label="Message Darb" placeholder="Ask about Al Dhafra\u2026"></textarea>
 <button id="sendQuestion" class="green" aria-label="Send question" disabled><i data-lucide="arrow-right"></i></button></form>
 <div class="privacy">Gemini AI can make mistakes. Your chat and a summary of this view go to Google. Leave out personal details.</div></div>`,document.body.append(r);let s=Cn("thread"),a=Cn("question"),c=Cn("sendQuestion"),u=[],h,d="",p=(I,P,w,O)=>{let k=document.createElement(P);return k.className=w,k.textContent=O,I.append(k),k};function m(I,P){let w=p(s,"div",I,P);return w.dir="auto",w}function x(){s.replaceChildren();let I=p(s,"div","chatIntro","");I.innerHTML='<div class="orb"><i data-lucide="sparkles"></i></div><h2>Explore Al Dhafra</h2><p>I\u2019m Darb, your AI guide. I can explain this project, compare sites or prepare a brief for your event.</p>';let P=n(),w=P.view==="planner"?{water:["Explain my refill estimate","How can I reduce bottle waste?"],checks:["What do these habitat results mean?","Which habitats does Darb check?"],compare:["Compare these two sites","Which checks are still missing?"]}[P.tab]:null;for(let O of w||Of[P.view]||Of.planner){let k=p(I,"button","suggestion",O);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-up-right"></i>'),k.onclick=()=>g(O)}e()}function _(){a.style.height="auto",a.style.height=Math.min(126,a.scrollHeight)+"px",c.disabled=!h&&!a.value.trim()}function b(I){c.disabled=!I&&!a.value.trim(),c.setAttribute("aria-label",I?"Stop answering":"Send question"),c.innerHTML='<i data-lucide="'+(I?"x":"arrow-right")+'"></i>',e()}function T(){h&&(h.controller.abort(),h.dots.remove(),m("chatInfo","Stopped."),h=null,b(!1))}function y({action:I,brief:P},w,O){if(!Object.hasOwn(Uf,I)||I===w.view)return;if(I==="brief"){let U=Xc(O);P={...P,...U};for(let S of Object.keys(P))(!Object.hasOwn(Nf,S)||P[S]===0&&U[S]!==0&&!/\b(no|zero|0)\b/i.test(O))&&delete P[S];if(!Object.keys(P).length)return;let V=p(s,"div","chatBrief","");for(let[S,M]of Object.entries(P))p(V,"span","",Nf[S]+" \xB7 "+M)}if(I==="find"&&(w.B||!w.A))return;let k=p(s,"button","nextStep",Uf[I]);k.insertAdjacentHTML("beforeend",'<i data-lucide="arrow-right"></i>'),k.onclick=()=>{if(["brief","find"].includes(I)&&JSON.stringify(w)!==JSON.stringify(Ff(n()))){m("chatInfo","The site or view changed. Ask again to use the current selection."),s.scrollTop=s.scrollHeight;return}r.close(),t(I,P)}}async function g(I){if(h||!I.trim())return;let P=Ff(n());s.querySelector(".chatIntro")?.remove(),d!==P.view&&(d=P.view,m("chatInfo","Al Dhafra \xB7 "+kf[d])),m("mine",I);let w=new AbortController,O=m("reply thinking","Darb is thinking\u2026");h={controller:w,dots:O},a.value="",_(),b(!0),s.scrollTop=s.scrollHeight;try{let k=await fetch("/api/guide",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:P,messages:[...u.slice(-10),I]}),signal:AbortSignal.any([w.signal,AbortSignal.timeout(27e3)])}),U=await k.json();if(w.signal.aborted)return;if(!k.ok||!U.answer)throw new Error(U.error||"");O.remove(),u.push(I,U.answer),m("reply",U.answer),y(U,P,I)}catch(k){if(w.signal.aborted)return;O.remove(),m("chatError",k.message&&k.name==="Error"?k.message:"Connection interrupted. Please retry.");let U=p(s,"button","nextStep","Try again");U.onclick=()=>{h||(U.remove(),g(I))}}finally{w.signal.aborted||(h=null,b(!1),s.scrollTop=s.scrollHeight)}}Cn("ask").onclick=()=>{Cn("chatScope").textContent="Al Dhafra \xB7 "+(kf[n().view]||"Map"),(!s.children.length||s.querySelector(".chatIntro"))&&x(),r.showModal(),s.scrollTop=s.scrollHeight,innerWidth>700&&a.focus(),_()},Cn("closeChat").onclick=()=>r.close(),r.onclick=I=>{I.target===r&&I.clientX<r.getBoundingClientRect().left&&r.close()},Cn("resetChat").onclick=()=>{T(),u=[],d="",a.value="",x(),_(),a.focus()},a.oninput=_,a.onkeydown=I=>{I.key==="Enter"&&!I.shiftKey&&!I.isComposing&&(I.preventDefault(),h||g(a.value.trim()))},Cn("composer").onsubmit=I=>{I.preventDefault(),h?T():g(a.value.trim())},e()}var sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hp=0,Eu=1,dp=2;var Cu=1,fp=2,fn=3,On=0,bi=1,hi=2,Fn=0,Er=1,Pu=2,Ru=3,Lu=4,pp=5,er=100,mp=101,gp=102,xp=103,_p=104,vp=200,yp=201,bp=202,wp=203,Da=204,ka=205,Mp=206,Sp=207,Tp=208,Ap=209,Ep=210,Cp=211,Pp=212,Rp=213,Lp=214,el=0,il=1,nl=2,Cr=3,rl=4,ol=5,sl=6,al=7,ll=0,Ip=1,Dp=2,Bn=0,kp=1,Op=2,Up=3,Np=4,Fp=5,Bp=6,zp=7;var Iu=300,Or=301,Ur=302,cl=303,ul=304,Ss=306,Oa=1e3,tr=1001,Ua=1002,Bi=1003,Hp=1004;var Ts=1005;var $i=1006,hl=1007;var lr=1008;var tn=1009,Du=1010,ku=1011,Mo=1012,dl=1013,cr=1014,pn=1015,So=1016,fl=1017,pl=1018,To=1020,Ou=35902,Uu=35899,Nu=1021,Fu=1022,Vi=1023,ho=1026,Ao=1027,Bu=1028,ml=1029,zu=1030,gl=1031;var xl=1033,As=33776,Es=33777,Cs=33778,Ps=33779,_l=35840,vl=35841,yl=35842,bl=35843,wl=36196,Ml=37492,Sl=37496,Tl=37808,Al=37809,El=37810,Cl=37811,Pl=37812,Rl=37813,Ll=37814,Il=37815,Dl=37816,kl=37817,Ol=37818,Ul=37819,Nl=37820,Fl=37821,Bl=36492,zl=36494,Hl=36495,Vl=36283,Gl=36284,Wl=36285,ql=36286;var ts=2300,Na=2301,Ia=2302,mu=2400,gu=2401,xu=2402;var Vp=3200,Gp=3201;var Xl=0,Wp=1,zn="",yi="srgb",Pr="srgb-linear",es="linear",Ee="srgb";var Tr=7680;var _u=519,qp=512,Xp=513,Zp=514,Hu=515,Yp=516,Jp=517,Kp=518,jp=519,vu=35044;var Vu="300 es",ji=2e3,is=2001;var hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let s=r[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let s=r.slice(0);for(let a=0,c=s.length;a<c;a++)s[a].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,$o=Math.PI/180,fo=180/Math.PI;function Eo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Gu(n,t){return(n%t+t)%t}function gx(n,t,e,r,s){return r+(n-t)*(s-r)/(e-t)}function xx(n,t,e){return n!==t?(e-n)/(t-n):0}function Qo(n,t,e){return(1-e)*n+e*t}function _x(n,t,e,r){return Qo(n,t,1-Math.exp(-e*r))}function vx(n,t=1){return t-Math.abs(Gu(n,t*2)-t)}function yx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mx(n,t){return n+Math.random()*(t-n)}function Sx(n){return n*(.5-Math.random())}function Tx(n){n!==void 0&&(zf=n);let t=zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ax(n){return n*$o}function Ex(n){return n*fo}function Cx(n){return(n&n-1)===0&&n!==0}function Px(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lx(n,t,e,r,s){let a=Math.cos,c=Math.sin,u=a(e/2),h=c(e/2),d=a((t+r)/2),p=c((t+r)/2),m=a((t-r)/2),x=c((t-r)/2),_=a((r-t)/2),b=c((r-t)/2);switch(s){case"XYX":n.set(u*p,h*m,h*x,u*d);break;case"YZY":n.set(h*x,u*p,h*m,u*d);break;case"ZXZ":n.set(h*m,h*x,u*p,u*d);break;case"XZX":n.set(u*p,h*b,h*_,u*d);break;case"YXY":n.set(h*_,u*p,h*b,u*d);break;case"ZYZ":n.set(h*b,h*_,u*p,u*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function co(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wu={DEG2RAD:$o,RAD2DEG:fo,generateUUID:Eo,clamp:_e,euclideanModulo:Gu,mapLinear:gx,inverseLerp:xx,lerp:Qo,damp:_x,pingpong:vx,smoothstep:yx,smootherstep:bx,randInt:wx,randFloat:Mx,randFloatSpread:Sx,seededRandom:Tx,degToRad:Ax,radToDeg:Ex,isPowerOfTwo:Cx,ceilPowerOfTwo:Px,floorPowerOfTwo:Rx,setQuaternionFromProperEuler:Lx,normalize:vi,denormalize:co},ae=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6],this.y=s[1]*e+s[4]*r+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),s=Math.sin(e),a=this.x-t.x,c=this.y-t.y;return this.x=a*r-c*s+t.x,this.y=a*s+c*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zi=class{constructor(t=0,e=0,r=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=s}static slerpFlat(t,e,r,s,a,c,u){let h=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3],x=a[c+0],_=a[c+1],b=a[c+2],T=a[c+3];if(u===0){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u===1){t[e+0]=x,t[e+1]=_,t[e+2]=b,t[e+3]=T;return}if(m!==T||h!==x||d!==_||p!==b){let y=1-u,g=h*x+d*_+p*b+m*T,I=g>=0?1:-1,P=1-g*g;if(P>Number.EPSILON){let O=Math.sqrt(P),k=Math.atan2(O,g*I);y=Math.sin(y*k)/O,u=Math.sin(u*k)/O}let w=u*I;if(h=h*y+x*w,d=d*y+_*w,p=p*y+b*w,m=m*y+T*w,y===1-u){let O=1/Math.sqrt(h*h+d*d+p*p+m*m);h*=O,d*=O,p*=O,m*=O}}t[e]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,s,a,c){let u=r[s],h=r[s+1],d=r[s+2],p=r[s+3],m=a[c],x=a[c+1],_=a[c+2],b=a[c+3];return t[e]=u*b+p*m+h*_-d*x,t[e+1]=h*b+p*x+d*m-u*_,t[e+2]=d*b+p*_+u*x-h*m,t[e+3]=p*b-u*m-h*x-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,s){return this._x=t,this._y=e,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,s=t._y,a=t._z,c=t._order,u=Math.cos,h=Math.sin,d=u(r/2),p=u(s/2),m=u(a/2),x=h(r/2),_=h(s/2),b=h(a/2);switch(c){case"XYZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"YXZ":this._x=x*p*m+d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"ZXY":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m-x*_*b;break;case"ZYX":this._x=x*p*m-d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m+x*_*b;break;case"YZX":this._x=x*p*m+d*_*b,this._y=d*_*m+x*p*b,this._z=d*p*b-x*_*m,this._w=d*p*m-x*_*b;break;case"XZY":this._x=x*p*m-d*_*b,this._y=d*_*m-x*p*b,this._z=d*p*b+x*_*m,this._w=d*p*m+x*_*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,s=Math.sin(r);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],s=e[4],a=e[8],c=e[1],u=e[5],h=e[9],d=e[2],p=e[6],m=e[10],x=r+u+m;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(p-h)*_,this._y=(a-d)*_,this._z=(c-s)*_}else if(r>u&&r>m){let _=2*Math.sqrt(1+r-u-m);this._w=(p-h)/_,this._x=.25*_,this._y=(s+c)/_,this._z=(a+d)/_}else if(u>m){let _=2*Math.sqrt(1+u-r-m);this._w=(a-d)/_,this._x=(s+c)/_,this._y=.25*_,this._z=(h+p)/_}else{let _=2*Math.sqrt(1+m-r-u);this._w=(c-s)/_,this._x=(a+d)/_,this._y=(h+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let s=Math.min(1,e/r);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,s=t._y,a=t._z,c=t._w,u=e._x,h=e._y,d=e._z,p=e._w;return this._x=r*p+c*u+s*d-a*h,this._y=s*p+c*h+a*u-r*d,this._z=a*p+c*d+r*h-s*u,this._w=c*p-r*u-s*h-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,s=this._y,a=this._z,c=this._w,u=c*t._w+r*t._x+s*t._y+a*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=c,this._x=r,this._y=s,this._z=a,this;let h=1-u*u;if(h<=Number.EPSILON){let _=1-e;return this._w=_*c+e*this._w,this._x=_*r+e*this._x,this._y=_*s+e*this._y,this._z=_*a+e*this._z,this.normalize(),this}let d=Math.sqrt(h),p=Math.atan2(d,u),m=Math.sin((1-e)*p)/d,x=Math.sin(e*p)/d;return this._w=c*m+this._w*x,this._x=r*m+this._x*x,this._y=s*m+this._y*x,this._z=a*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{constructor(t=0,e=0,r=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*s,this.y=a[1]*e+a[4]*r+a[7]*s,this.z=a[2]*e+a[5]*r+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,a=t.elements,c=1/(a[3]*e+a[7]*r+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*s+a[12])*c,this.y=(a[1]*e+a[5]*r+a[9]*s+a[13])*c,this.z=(a[2]*e+a[6]*r+a[10]*s+a[14])*c,this}applyQuaternion(t){let e=this.x,r=this.y,s=this.z,a=t.x,c=t.y,u=t.z,h=t.w,d=2*(c*s-u*r),p=2*(u*e-a*s),m=2*(a*r-c*e);return this.x=e+h*d+c*m-u*p,this.y=r+h*p+u*d-a*m,this.z=s+h*m+a*p-c*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*s,this.y=a[1]*e+a[5]*r+a[9]*s,this.z=a[2]*e+a[6]*r+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,s=t.y,a=t.z,c=e.x,u=e.y,h=e.z;return this.x=s*h-a*u,this.y=a*c-r*h,this.z=r*u-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(_e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,s=this.z-t.z;return e*e+r*r+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let s=Math.sin(e)*t;return this.x=s*Math.sin(r),this.y=Math.cos(e)*t,this.z=s*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new nt,Hf=new zi,de=class n{constructor(t,e,r,s,a,c,u,h,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,c,u,h,d)}set(t,e,r,s,a,c,u,h,d){let p=this.elements;return p[0]=t,p[1]=s,p[2]=u,p[3]=e,p[4]=a,p[5]=h,p[6]=r,p[7]=c,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,s=e.elements,a=this.elements,c=r[0],u=r[3],h=r[6],d=r[1],p=r[4],m=r[7],x=r[2],_=r[5],b=r[8],T=s[0],y=s[3],g=s[6],I=s[1],P=s[4],w=s[7],O=s[2],k=s[5],U=s[8];return a[0]=c*T+u*I+h*O,a[3]=c*y+u*P+h*k,a[6]=c*g+u*w+h*U,a[1]=d*T+p*I+m*O,a[4]=d*y+p*P+m*k,a[7]=d*g+p*w+m*U,a[2]=x*T+_*I+b*O,a[5]=x*y+_*P+b*k,a[8]=x*g+_*w+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],c=t[4],u=t[5],h=t[6],d=t[7],p=t[8];return e*c*p-e*u*d-r*a*p+r*u*h+s*a*d-s*c*h}invert(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],c=t[4],u=t[5],h=t[6],d=t[7],p=t[8],m=p*c-u*d,x=u*h-p*a,_=d*a-c*h,b=e*m+r*x+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=m*T,t[1]=(s*d-p*r)*T,t[2]=(u*r-s*c)*T,t[3]=x*T,t[4]=(p*e-s*h)*T,t[5]=(s*a-u*e)*T,t[6]=_*T,t[7]=(r*h-d*e)*T,t[8]=(c*e-r*a)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,s,a,c,u){let h=Math.cos(a),d=Math.sin(a);return this.set(r*h,r*d,-r*(h*c+d*u)+c+t,-s*d,s*h,-s*(-d*c+h*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let s=0;s<9;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new de;function qu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $p(){let n=ns("canvas");return n.style.display="block",n}var Vf={};function po(n){n in Vf||(Vf[n]=!0,console.warn(n))}function Qp(n,t,e){return new Promise(function(r,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var Gf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Ee&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ee&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,c){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:r,transfer:es,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:r,transfer:Ee,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),n}var Me=Ix();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jr,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{jr===void 0&&(jr=ns("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),r=jr}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ns("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let s=r.getImageData(0,0,t.width,t.height),a=s.data;for(let c=0;c<a.length;c++)a[c]=kn(a[c]/255)*255;return r.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(kn(e[r]/255)*255):e[r]=kn(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dx=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?a.push(Jc(s[c].image)):a.push(Jc(s[c]))}else a=Jc(s);r.url=a}return e||(t.images[this.uuid]=r),r}};function Jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kx=0,Kc=new nt,Si=class n extends hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,r=tr,s=tr,a=$i,c=lr,u=Vi,h=tn,d=n.DEFAULT_ANISOTROPY,p=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Eo(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=a,this.minFilter=c,this.anisotropy=d,this.format=u,this.internalFormat=null,this.type=h,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=Iu;Si.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(t=0,e=0,r=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,s){return this.x=t,this.y=e,this.z=r,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,a=this.w,c=t.elements;return this.x=c[0]*e+c[4]*r+c[8]*s+c[12]*a,this.y=c[1]*e+c[5]*r+c[9]*s+c[13]*a,this.z=c[2]*e+c[6]*r+c[10]*s+c[14]*a,this.w=c[3]*e+c[7]*r+c[11]*s+c[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,s,a,h=t.elements,d=h[0],p=h[4],m=h[8],x=h[1],_=h[5],b=h[9],T=h[2],y=h[6],g=h[10];if(Math.abs(p-x)<.01&&Math.abs(m-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+x)<.1&&Math.abs(m+T)<.1&&Math.abs(b+y)<.1&&Math.abs(d+_+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(d+1)/2,w=(_+1)/2,O=(g+1)/2,k=(p+x)/4,U=(m+T)/4,V=(b+y)/4;return P>w&&P>O?P<.01?(r=0,s=.707106781,a=.707106781):(r=Math.sqrt(P),s=k/r,a=U/r):w>O?w<.01?(r=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),r=k/s,a=V/s):O<.01?(r=.707106781,s=.707106781,a=0):(a=Math.sqrt(O),r=U/a,s=V/a),this.set(r,s,a,e),this}let I=Math.sqrt((y-b)*(y-b)+(m-T)*(m-T)+(x-p)*(x-p));return Math.abs(I)<.001&&(I=1),this.x=(y-b)/I,this.y=(m-T)/I,this.z=(x-p)/I,this.w=Math.acos((d+_+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends hn{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:r.depth},a=new Si(s);this.textures=[];let c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:$i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=r,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ba{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},rs=class extends Si{constructor(t=null,e=1,r=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Si{constructor(t=null,e=1,r=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)t.isMesh===!0?t.getVertexPosition(c,Yi):Yi.fromBufferAttribute(a,c),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),da.copy(r.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let a=0,c=s.length;a<c;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),fa.subVectors(this.max,Zo),$r.subVectors(t.a,Zo),Qr.subVectors(t.b,Zo),to.subVectors(t.c,Zo),Zn.subVectors(Qr,$r),Yn.subVectors(to,Qr),br.subVectors($r,to);let e=[0,-Zn.z,Zn.y,0,-Yn.z,Yn.y,0,-br.z,br.y,Zn.z,0,-Zn.x,Yn.z,0,-Yn.x,br.z,0,-br.x,-Zn.y,Zn.x,0,-Yn.y,Yn.x,0,-br.y,br.x,0];return!jc(e,$r,Qr,to,fa)||(e=[1,0,0,0,1,0,0,0,1],!jc(e,$r,Qr,to,fa))?!1:(pa.crossVectors(Zn,Yn),e=[pa.x,pa.y,pa.z],jc(e,$r,Qr,to,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Yi=new nt,da=new ir,$r=new nt,Qr=new nt,to=new nt,Zn=new nt,Yn=new nt,br=new nt,Zo=new nt,fa=new nt,pa=new nt,wr=new nt;function jc(n,t,e,r,s){for(let a=0,c=n.length-3;a<=c;a+=3){wr.fromArray(n,a);let u=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),h=t.dot(wr),d=e.dot(wr),p=r.dot(wr);if(Math.max(-Math.max(h,d,p),Math.min(h,d,p))>u)return!1}return!0}var Ox=new ir,Yo=new nt,$c=new nt,go=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):Ox.setFromPoints(t).getCenter(r);let s=0;for(let a=0,c=t.length;a<c;a++)s=Math.max(s,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),s=(r-this.radius)*.5;this.center.addScaledVector(Yo,s/r),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add($c)),this.expandByPoint(Yo.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rn=new nt,Qc=new nt,ma=new nt,Jn=new nt,tu=new nt,ga=new nt,eu=new nt,Rr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,r,s){Qc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Qc);let a=t.distanceTo(e)*.5,c=-this.direction.dot(ma),u=Jn.dot(this.direction),h=-Jn.dot(ma),d=Jn.lengthSq(),p=Math.abs(1-c*c),m,x,_,b;if(p>0)if(m=c*h-u,x=c*u-h,b=a*p,m>=0)if(x>=-b)if(x<=b){let T=1/p;m*=T,x*=T,_=m*(m+c*x+2*u)+x*(c*m+x+2*h)+d}else x=a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*h)+d;else x=-a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*h)+d;else x<=-b?(m=Math.max(0,-(-c*a+u)),x=m>0?-a:Math.min(Math.max(-a,-h),a),_=-m*m+x*(x+2*h)+d):x<=b?(m=0,x=Math.min(Math.max(-a,-h),a),_=x*(x+2*h)+d):(m=Math.max(0,-(c*a+u)),x=m>0?a:Math.min(Math.max(-a,-h),a),_=-m*m+x*(x+2*h)+d);else x=c>0?-a:a,m=Math.max(0,-(c*x+u)),_=-m*m+x*(x+2*h)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Qc).addScaledVector(ma,x),_}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);let r=Rn.dot(this.direction),s=Rn.dot(Rn)-r*r,a=t.radius*t.radius;if(s>a)return null;let c=Math.sqrt(a-s),u=r-c,h=r+c;return h<0?null:u<0?this.at(h,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,s,a,c,u,h,d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,x=this.origin;return d>=0?(r=(t.min.x-x.x)*d,s=(t.max.x-x.x)*d):(r=(t.max.x-x.x)*d,s=(t.min.x-x.x)*d),p>=0?(a=(t.min.y-x.y)*p,c=(t.max.y-x.y)*p):(a=(t.max.y-x.y)*p,c=(t.min.y-x.y)*p),r>c||a>s||((a>r||isNaN(r))&&(r=a),(c<s||isNaN(s))&&(s=c),m>=0?(u=(t.min.z-x.z)*m,h=(t.max.z-x.z)*m):(u=(t.max.z-x.z)*m,h=(t.min.z-x.z)*m),r>h||u>s)||((u>r||r!==r)&&(r=u),(h<s||s!==s)&&(s=h),s<0)?null:this.at(r>=0?r:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,r,s,a){tu.subVectors(e,t),ga.subVectors(r,t),eu.crossVectors(tu,ga);let c=this.direction.dot(eu),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Jn.subVectors(this.origin,t);let h=u*this.direction.dot(ga.crossVectors(Jn,ga));if(h<0)return null;let d=u*this.direction.dot(tu.cross(Jn));if(d<0||h+d>c)return null;let p=-u*Jn.dot(eu);return p<0?null:this.at(p/c,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(t,e,r,s,a,c,u,h,d,p,m,x,_,b,T,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,c,u,h,d,p,m,x,_,b,T,y)}set(t,e,r,s,a,c,u,h,d,p,m,x,_,b,T,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=r,g[12]=s,g[1]=a,g[5]=c,g[9]=u,g[13]=h,g[2]=d,g[6]=p,g[10]=m,g[14]=x,g[3]=_,g[7]=b,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,s=1/eo.setFromMatrixColumn(t,0).length(),a=1/eo.setFromMatrixColumn(t,1).length(),c=1/eo.setFromMatrixColumn(t,2).length();return e[0]=r[0]*s,e[1]=r[1]*s,e[2]=r[2]*s,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*c,e[9]=r[9]*c,e[10]=r[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,s=t.y,a=t.z,c=Math.cos(r),u=Math.sin(r),h=Math.cos(s),d=Math.sin(s),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){let x=c*p,_=c*m,b=u*p,T=u*m;e[0]=h*p,e[4]=-h*m,e[8]=d,e[1]=_+b*d,e[5]=x-T*d,e[9]=-u*h,e[2]=T-x*d,e[6]=b+_*d,e[10]=c*h}else if(t.order==="YXZ"){let x=h*p,_=h*m,b=d*p,T=d*m;e[0]=x+T*u,e[4]=b*u-_,e[8]=c*d,e[1]=c*m,e[5]=c*p,e[9]=-u,e[2]=_*u-b,e[6]=T+x*u,e[10]=c*h}else if(t.order==="ZXY"){let x=h*p,_=h*m,b=d*p,T=d*m;e[0]=x-T*u,e[4]=-c*m,e[8]=b+_*u,e[1]=_+b*u,e[5]=c*p,e[9]=T-x*u,e[2]=-c*d,e[6]=u,e[10]=c*h}else if(t.order==="ZYX"){let x=c*p,_=c*m,b=u*p,T=u*m;e[0]=h*p,e[4]=b*d-_,e[8]=x*d+T,e[1]=h*m,e[5]=T*d+x,e[9]=_*d-b,e[2]=-d,e[6]=u*h,e[10]=c*h}else if(t.order==="YZX"){let x=c*h,_=c*d,b=u*h,T=u*d;e[0]=h*p,e[4]=T-x*m,e[8]=b*m+_,e[1]=m,e[5]=c*p,e[9]=-u*p,e[2]=-d*p,e[6]=_*m+b,e[10]=x-T*m}else if(t.order==="XZY"){let x=c*h,_=c*d,b=u*h,T=u*d;e[0]=h*p,e[4]=-m,e[8]=d*p,e[1]=x*m+T,e[5]=c*p,e[9]=_*m-b,e[2]=b*m-_,e[6]=u*p,e[10]=T*m+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Nx)}lookAt(t,e,r){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Kn.crossVectors(r,Pi),Kn.lengthSq()===0&&(Math.abs(r.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Kn.crossVectors(r,Pi)),Kn.normalize(),xa.crossVectors(Pi,Kn),s[0]=Kn.x,s[4]=xa.x,s[8]=Pi.x,s[1]=Kn.y,s[5]=xa.y,s[9]=Pi.y,s[2]=Kn.z,s[6]=xa.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,s=e.elements,a=this.elements,c=r[0],u=r[4],h=r[8],d=r[12],p=r[1],m=r[5],x=r[9],_=r[13],b=r[2],T=r[6],y=r[10],g=r[14],I=r[3],P=r[7],w=r[11],O=r[15],k=s[0],U=s[4],V=s[8],S=s[12],M=s[1],C=s[5],z=s[9],Z=s[13],F=s[2],W=s[6],N=s[10],j=s[14],G=s[3],tt=s[7],mt=s[11],wt=s[15];return a[0]=c*k+u*M+h*F+d*G,a[4]=c*U+u*C+h*W+d*tt,a[8]=c*V+u*z+h*N+d*mt,a[12]=c*S+u*Z+h*j+d*wt,a[1]=p*k+m*M+x*F+_*G,a[5]=p*U+m*C+x*W+_*tt,a[9]=p*V+m*z+x*N+_*mt,a[13]=p*S+m*Z+x*j+_*wt,a[2]=b*k+T*M+y*F+g*G,a[6]=b*U+T*C+y*W+g*tt,a[10]=b*V+T*z+y*N+g*mt,a[14]=b*S+T*Z+y*j+g*wt,a[3]=I*k+P*M+w*F+O*G,a[7]=I*U+P*C+w*W+O*tt,a[11]=I*V+P*z+w*N+O*mt,a[15]=I*S+P*Z+w*j+O*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],s=t[8],a=t[12],c=t[1],u=t[5],h=t[9],d=t[13],p=t[2],m=t[6],x=t[10],_=t[14],b=t[3],T=t[7],y=t[11],g=t[15];return b*(+a*h*m-s*d*m-a*u*x+r*d*x+s*u*_-r*h*_)+T*(+e*h*_-e*d*x+a*c*x-s*c*_+s*d*p-a*h*p)+y*(+e*d*m-e*u*_-a*c*m+r*c*_+a*u*p-r*d*p)+g*(-s*u*p-e*h*m+e*u*x+s*c*m-r*c*x+r*h*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],c=t[4],u=t[5],h=t[6],d=t[7],p=t[8],m=t[9],x=t[10],_=t[11],b=t[12],T=t[13],y=t[14],g=t[15],I=m*y*d-T*x*d+T*h*_-u*y*_-m*h*g+u*x*g,P=b*x*d-p*y*d-b*h*_+c*y*_+p*h*g-c*x*g,w=p*T*d-b*m*d+b*u*_-c*T*_-p*u*g+c*m*g,O=b*m*h-p*T*h-b*u*x+c*T*x+p*u*y-c*m*y,k=e*I+r*P+s*w+a*O;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/k;return t[0]=I*U,t[1]=(T*x*a-m*y*a-T*s*_+r*y*_+m*s*g-r*x*g)*U,t[2]=(u*y*a-T*h*a+T*s*d-r*y*d-u*s*g+r*h*g)*U,t[3]=(m*h*a-u*x*a-m*s*d+r*x*d+u*s*_-r*h*_)*U,t[4]=P*U,t[5]=(p*y*a-b*x*a+b*s*_-e*y*_-p*s*g+e*x*g)*U,t[6]=(b*h*a-c*y*a-b*s*d+e*y*d+c*s*g-e*h*g)*U,t[7]=(c*x*a-p*h*a+p*s*d-e*x*d-c*s*_+e*h*_)*U,t[8]=w*U,t[9]=(b*m*a-p*T*a-b*r*_+e*T*_+p*r*g-e*m*g)*U,t[10]=(c*T*a-b*u*a+b*r*d-e*T*d-c*r*g+e*u*g)*U,t[11]=(p*u*a-c*m*a-p*r*d+e*m*d+c*r*_-e*u*_)*U,t[12]=O*U,t[13]=(p*T*s-b*m*s+b*r*x-e*T*x-p*r*y+e*m*y)*U,t[14]=(b*u*s-c*T*s-b*r*h+e*T*h+c*r*y-e*u*y)*U,t[15]=(c*m*s-p*u*s+p*r*h-e*m*h-c*r*x+e*u*x)*U,this}scale(t){let e=this.elements,r=t.x,s=t.y,a=t.z;return e[0]*=r,e[4]*=s,e[8]*=a,e[1]*=r,e[5]*=s,e[9]*=a,e[2]*=r,e[6]*=s,e[10]*=a,e[3]*=r,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,s))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),s=Math.sin(e),a=1-r,c=t.x,u=t.y,h=t.z,d=a*c,p=a*u;return this.set(d*c+r,d*u-s*h,d*h+s*u,0,d*u+s*h,p*u+r,p*h-s*c,0,d*h-s*u,p*h+s*c,a*h*h+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,s,a,c){return this.set(1,r,a,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,r){let s=this.elements,a=e._x,c=e._y,u=e._z,h=e._w,d=a+a,p=c+c,m=u+u,x=a*d,_=a*p,b=a*m,T=c*p,y=c*m,g=u*m,I=h*d,P=h*p,w=h*m,O=r.x,k=r.y,U=r.z;return s[0]=(1-(T+g))*O,s[1]=(_+w)*O,s[2]=(b-P)*O,s[3]=0,s[4]=(_-w)*k,s[5]=(1-(x+g))*k,s[6]=(y+I)*k,s[7]=0,s[8]=(b+P)*U,s[9]=(y-I)*U,s[10]=(1-(x+T))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,r){let s=this.elements,a=eo.set(s[0],s[1],s[2]).length(),c=eo.set(s[4],s[5],s[6]).length(),u=eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Ji.copy(this);let d=1/a,p=1/c,m=1/u;return Ji.elements[0]*=d,Ji.elements[1]*=d,Ji.elements[2]*=d,Ji.elements[4]*=p,Ji.elements[5]*=p,Ji.elements[6]*=p,Ji.elements[8]*=m,Ji.elements[9]*=m,Ji.elements[10]*=m,e.setFromRotationMatrix(Ji),r.x=a,r.y=c,r.z=u,this}makePerspective(t,e,r,s,a,c,u=ji,h=!1){let d=this.elements,p=2*a/(e-t),m=2*a/(r-s),x=(e+t)/(e-t),_=(r+s)/(r-s),b,T;if(h)b=a/(c-a),T=c*a/(c-a);else if(u===ji)b=-(c+a)/(c-a),T=-2*c*a/(c-a);else if(u===is)b=-c/(c-a),T=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=p,d[4]=0,d[8]=x,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,r,s,a,c,u=ji,h=!1){let d=this.elements,p=2/(e-t),m=2/(r-s),x=-(e+t)/(e-t),_=-(r+s)/(r-s),b,T;if(h)b=1/(c-a),T=c/(c-a);else if(u===ji)b=-2/(c-a),T=-(c+a)/(c-a);else if(u===is)b=-1/(c-a),T=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=p,d[4]=0,d[8]=0,d[12]=x,d[1]=0,d[5]=m,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let s=0;s<16;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},eo=new nt,Ji=new Be,Ux=new nt(0,0,0),Nx=new nt(1,1,1),Kn=new nt,xa=new nt,Pi=new nt,qf=new Be,Xf=new zi,Hi=class n{constructor(t=0,e=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,s=this._order){return this._x=t,this._y=e,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let s=t.elements,a=s[0],c=s[4],u=s[8],h=s[1],d=s[5],p=s[9],m=s[2],x=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(_e(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-_e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fx=0,Zf=new nt,io=new zi,Ln=new Be,_a=new nt,Jo=new nt,Bx=new nt,zx=new zi,Yf=new nt(1,0,0),Jf=new nt(0,1,0),Kf=new nt(0,0,1),jf={type:"added"},Hx={type:"removed"},no={type:"childadded",child:null},iu={type:"childremoved",child:null},pi=class n extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Hi,r=new zi,s=new nt(1,1,1);function a(){r.setFromEuler(e,!1)}function c(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new de}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?_a.copy(t):_a.set(t,e,r);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Jo,_a,this.up):Ln.lookAt(_a,Jo,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),io.setFromRotationMatrix(Ln),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jf),no.child=t,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hx),iu.child=t,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jf),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,s=this.children.length;r<s;r++){let c=this.children[r].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,Bx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(u=>({...u})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let h=u.shapes;if(Array.isArray(h))for(let d=0,p=h.length;d<p;d++){let m=h[d];a(t.shapes,m)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let h=0,d=this.material.length;h<d;h++)u.push(a(t.materials,this.material[h]));s.material=u}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){let h=this.animations[u];s.animations.push(a(t.animations,h))}}if(e){let u=c(t.geometries),h=c(t.materials),d=c(t.textures),p=c(t.images),m=c(t.shapes),x=c(t.skeletons),_=c(t.animations),b=c(t.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),_.length>0&&(r.animations=_),b.length>0&&(r.nodes=b)}return r.object=s,r;function c(u){let h=[];for(let d in u){let p=u[d];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}};pi.DEFAULT_UP=new nt(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new nt,In=new nt,nu=new nt,Dn=new nt,ro=new nt,oo=new nt,$f=new nt,ru=new nt,ou=new nt,su=new nt,au=new Ze,lu=new Ze,cu=new Ze,Qn=class n{constructor(t=new nt,e=new nt,r=new nt){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,s){s.subVectors(r,e),Ki.subVectors(t,e),s.cross(Ki);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,r,s,a){Ki.subVectors(s,e),In.subVectors(r,e),nu.subVectors(t,e);let c=Ki.dot(Ki),u=Ki.dot(In),h=Ki.dot(nu),d=In.dot(In),p=In.dot(nu),m=c*d-u*u;if(m===0)return a.set(0,0,0),null;let x=1/m,_=(d*h-u*p)*x,b=(c*p-u*h)*x;return a.set(1-_-b,b,_)}static containsPoint(t,e,r,s){return this.getBarycoord(t,e,r,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,r,s,a,c,u,h){return this.getBarycoord(t,e,r,s,Dn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Dn.x),h.addScaledVector(c,Dn.y),h.addScaledVector(u,Dn.z),h)}static getInterpolatedAttribute(t,e,r,s,a,c){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(t,e),lu.fromBufferAttribute(t,r),cu.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(au,a.x),c.addScaledVector(lu,a.y),c.addScaledVector(cu,a.z),c}static isFrontFacing(t,e,r,s){return Ki.subVectors(r,e),In.subVectors(t,e),Ki.cross(In).dot(s)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,s){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,r,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Ki.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,s,a){return n.getInterpolation(t,this.a,this.b,this.c,e,r,s,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,s=this.b,a=this.c,c,u;ro.subVectors(s,r),oo.subVectors(a,r),ru.subVectors(t,r);let h=ro.dot(ru),d=oo.dot(ru);if(h<=0&&d<=0)return e.copy(r);ou.subVectors(t,s);let p=ro.dot(ou),m=oo.dot(ou);if(p>=0&&m<=p)return e.copy(s);let x=h*m-p*d;if(x<=0&&h>=0&&p<=0)return c=h/(h-p),e.copy(r).addScaledVector(ro,c);su.subVectors(t,a);let _=ro.dot(su),b=oo.dot(su);if(b>=0&&_<=b)return e.copy(a);let T=_*d-h*b;if(T<=0&&d>=0&&b<=0)return u=d/(d-b),e.copy(r).addScaledVector(oo,u);let y=p*b-_*m;if(y<=0&&m-p>=0&&_-b>=0)return $f.subVectors(a,s),u=(m-p)/(m-p+(_-b)),e.copy(s).addScaledVector($f,u);let g=1/(y+T+x);return c=T*g,u=x*g,e.copy(r).addScaledVector(ro,c).addScaledVector(oo,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},va={h:0,s:0,l:0};function uu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,r,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=r,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,r,s=Me.workingColorSpace){if(t=Gu(t,1),e=_e(e,0,1),r=_e(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,c=2*r-a;this.r=uu(c,a,t+1/3),this.g=uu(c,a,t),this.b=uu(c,a,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=yi){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let r=tm[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return Me.workingToColorSpace(fi.copy(this),t),Math.round(_e(fi.r*255,0,255))*65536+Math.round(_e(fi.g*255,0,255))*256+Math.round(_e(fi.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(fi.copy(this),e);let r=fi.r,s=fi.g,a=fi.b,c=Math.max(r,s,a),u=Math.min(r,s,a),h,d,p=(u+c)/2;if(u===c)h=0,d=0;else{let m=c-u;switch(d=p<=.5?m/(c+u):m/(2-c-u),c){case r:h=(s-a)/m+(s<a?6:0);break;case s:h=(a-r)/m+2;break;case a:h=(r-s)/m+4;break}h/=6}return t.h=h,t.s=d,t.l=p,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=yi){Me.workingToColorSpace(fi.copy(this),t);let e=fi.r,r=fi.g,s=fi.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(t,e,r){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(va);let r=Qo(jn.h,va.h,e),s=Qo(jn.s,va.s,e),a=Qo(jn.l,va.l,e);return this.setHSL(r,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*s,this.g=a[1]*e+a[4]*r+a[7]*s,this.b=a[2]*e+a[5]*r+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new ge;ge.NAMES=tm;var Vx=0,Un=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=Er,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=ka,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(r):s&&s.isVector3&&r&&r.isVector3?s.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(r.blending=this.blending),this.side!==On&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Da&&(r.blendSrc=this.blendSrc),this.blendDst!==ka&&(r.blendDst=this.blendDst),this.blendEquation!==er&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function s(a){let c=[];for(let u in a){let h=a[u];delete h.metadata,c.push(h)}return c}if(e){let a=s(t.textures),c=s(t.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let s=e.length;r=new Array(s);for(let a=0;a!==s;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new nt,ya=new ae,Gx=0,Li=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=vu,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[r+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=co(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=vi(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=co(e,this.array)),e}setX(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=co(e,this.array)),e}setY(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=co(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=co(e,this.array)),e}setW(t,e){return this.normalized&&(e=vi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,s){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array),s=vi(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this}setXYZW(t,e,r,s,a){return t*=this.itemSize,this.normalized&&(e=vi(e,this.array),r=vi(r,this.array),s=vi(s,this.array),a=vi(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vu&&(t.usage=this.usage),t}};var ss=class extends Li{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var as=class extends Li{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var ei=class extends Li{constructor(t,e,r){super(new Float32Array(t),e,r)}},Wx=0,Ni=new Be,hu=new pi,so=new nt,Ri=new ir,Ko=new ir,ai=new nt,Ti=class n extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?as:ss)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new de().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,r){return Ni.makeTranslation(t,e,r),this.applyMatrix4(Ni),this}scale(t,e,r){return Ni.makeScale(t,e,r),this.applyMatrix4(Ni),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let s=0,a=t.length;s<a;s++){let c=t[s];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ei(r,3))}else{let r=Math.min(t.length,e.count);for(let s=0;s<r;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];Ri.setFromBufferAttribute(a),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let r=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let u=e[a];Ko.setFromBufferAttribute(u),this.morphTargetsRelative?(ai.addVectors(Ri.min,Ko.min),Ri.expandByPoint(ai),ai.addVectors(Ri.max,Ko.max),Ri.expandByPoint(ai)):(Ri.expandByPoint(Ko.min),Ri.expandByPoint(Ko.max))}Ri.getCenter(r);let s=0;for(let a=0,c=t.count;a<c;a++)ai.fromBufferAttribute(t,a),s=Math.max(s,r.distanceToSquared(ai));if(e)for(let a=0,c=e.length;a<c;a++){let u=e[a],h=this.morphTargetsRelative;for(let d=0,p=u.count;d<p;d++)ai.fromBufferAttribute(u,d),h&&(so.fromBufferAttribute(t,d),ai.add(so)),s=Math.max(s,r.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));let c=this.getAttribute("tangent"),u=[],h=[];for(let V=0;V<r.count;V++)u[V]=new nt,h[V]=new nt;let d=new nt,p=new nt,m=new nt,x=new ae,_=new ae,b=new ae,T=new nt,y=new nt;function g(V,S,M){d.fromBufferAttribute(r,V),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),x.fromBufferAttribute(a,V),_.fromBufferAttribute(a,S),b.fromBufferAttribute(a,M),p.sub(d),m.sub(d),_.sub(x),b.sub(x);let C=1/(_.x*b.y-b.x*_.y);isFinite(C)&&(T.copy(p).multiplyScalar(b.y).addScaledVector(m,-_.y).multiplyScalar(C),y.copy(m).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(C),u[V].add(T),u[S].add(T),u[M].add(T),h[V].add(y),h[S].add(y),h[M].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)g(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let P=new nt,w=new nt,O=new nt,k=new nt;function U(V){O.fromBufferAttribute(s,V),k.copy(O);let S=u[V];P.copy(S),P.sub(O.multiplyScalar(O.dot(S))).normalize(),w.crossVectors(k,S);let C=w.dot(h[V])<0?-1:1;c.setXYZW(V,P.x,P.y,P.z,C)}for(let V=0,S=I.length;V<S;++V){let M=I[V],C=M.start,z=M.count;for(let Z=C,F=C+z;Z<F;Z+=3)U(t.getX(Z+0)),U(t.getX(Z+1)),U(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let x=0,_=r.count;x<_;x++)r.setXYZ(x,0,0,0);let s=new nt,a=new nt,c=new nt,u=new nt,h=new nt,d=new nt,p=new nt,m=new nt;if(t)for(let x=0,_=t.count;x<_;x+=3){let b=t.getX(x+0),T=t.getX(x+1),y=t.getX(x+2);s.fromBufferAttribute(e,b),a.fromBufferAttribute(e,T),c.fromBufferAttribute(e,y),p.subVectors(c,a),m.subVectors(s,a),p.cross(m),u.fromBufferAttribute(r,b),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),u.add(p),h.add(p),d.add(p),r.setXYZ(b,u.x,u.y,u.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(y,d.x,d.y,d.z)}else for(let x=0,_=e.count;x<_;x+=3)s.fromBufferAttribute(e,x+0),a.fromBufferAttribute(e,x+1),c.fromBufferAttribute(e,x+2),p.subVectors(c,a),m.subVectors(s,a),p.cross(m),r.setXYZ(x+0,p.x,p.y,p.z),r.setXYZ(x+1,p.x,p.y,p.z),r.setXYZ(x+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(u,h){let d=u.array,p=u.itemSize,m=u.normalized,x=new d.constructor(h.length*p),_=0,b=0;for(let T=0,y=h.length;T<y;T++){u.isInterleavedBufferAttribute?_=h[T]*u.data.stride+u.offset:_=h[T]*p;for(let g=0;g<p;g++)x[b++]=d[_++]}return new Li(x,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,r=this.index.array,s=this.attributes;for(let u in s){let h=s[u],d=t(h,r);e.setAttribute(u,d)}let a=this.morphAttributes;for(let u in a){let h=[],d=a[u];for(let p=0,m=d.length;p<m;p++){let x=d[p],_=t(x,r);h.push(_)}e.morphAttributes[u]=h}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let u=0,h=c.length;u<h;u++){let d=c[u];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let d in h)h[d]!==void 0&&(t[d]=h[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let h in r){let d=r[h];t.data.attributes[h]=d.toJSON(t.data)}let s={},a=!1;for(let h in this.morphAttributes){let d=this.morphAttributes[h],p=[];for(let m=0,x=d.length;m<x;m++){let _=d[m];p.push(_.toJSON(t.data))}p.length>0&&(s[h]=p,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let s=t.attributes;for(let d in s){let p=s[d];this.setAttribute(d,p.clone(e))}let a=t.morphAttributes;for(let d in a){let p=[],m=a[d];for(let x=0,_=m.length;x<_;x++)p.push(m[x].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let d=0,p=c.length;d<p;d++){let m=c[d];this.addGroup(m.start,m.count,m.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new Be,Mr=new Rr,ba=new go,tp=new nt,wa=new nt,Ma=new nt,Sa=new nt,du=new nt,Ta=new nt,ep=new nt,Aa=new nt,ii=class extends pi{constructor(t=new Ti,e=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let s=e[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){let u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(t,e){let r=this.geometry,s=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;e.fromBufferAttribute(s,t);let u=this.morphTargetInfluences;if(a&&u){Ta.set(0,0,0);for(let h=0,d=a.length;h<d;h++){let p=u[h],m=a[h];p!==0&&(du.fromBufferAttribute(m,t),c?Ta.addScaledVector(du,p):Ta.addScaledVector(du.sub(e),p))}e.add(Ta)}return e}raycast(t,e){let r=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ba.copy(r.boundingSphere),ba.applyMatrix4(a),Mr.copy(t.ray).recast(t.near),!(ba.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ba,tp)===null||Mr.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&(Qf.copy(a).invert(),Mr.copy(t.ray).applyMatrix4(Qf),!(r.boundingBox!==null&&Mr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,r){let s,a=this.geometry,c=this.material,u=a.index,h=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,x=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=u.getX(w),U=u.getX(w+1),V=u.getX(w+2);s=Ea(this,g,t,r,d,p,m,k,U,V),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let b=Math.max(0,_.start),T=Math.min(u.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=u.getX(y),P=u.getX(y+1),w=u.getX(y+2);s=Ea(this,c,t,r,d,p,m,I,P,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(c))for(let b=0,T=x.length;b<T;b++){let y=x[b],g=c[y.materialIndex],I=Math.max(y.start,_.start),P=Math.min(h.count,Math.min(y.start+y.count,_.start+_.count));for(let w=I,O=P;w<O;w+=3){let k=w,U=w+1,V=w+2;s=Ea(this,g,t,r,d,p,m,k,U,V),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let b=Math.max(0,_.start),T=Math.min(h.count,_.start+_.count);for(let y=b,g=T;y<g;y+=3){let I=y,P=y+1,w=y+2;s=Ea(this,c,t,r,d,p,m,I,P,w),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function qx(n,t,e,r,s,a,c,u){let h;if(t.side===bi?h=r.intersectTriangle(c,a,s,!0,u):h=r.intersectTriangle(s,a,c,t.side===On,u),h===null)return null;Aa.copy(u),Aa.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Aa);return d<e.near||d>e.far?null:{distance:d,point:Aa.clone(),object:n}}function Ea(n,t,e,r,s,a,c,u,h,d){n.getVertexPosition(u,wa),n.getVertexPosition(h,Ma),n.getVertexPosition(d,Sa);let p=qx(n,t,e,r,wa,Ma,Sa,ep);if(p){let m=new nt;Qn.getBarycoord(ep,wa,Ma,Sa,m),s&&(p.uv=Qn.getInterpolatedAttribute(s,u,h,d,m,new ae)),a&&(p.uv1=Qn.getInterpolatedAttribute(a,u,h,d,m,new ae)),c&&(p.normal=Qn.getInterpolatedAttribute(c,u,h,d,m,new nt),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let x={a:u,b:h,c:d,normal:new nt,materialIndex:0};Qn.getNormal(wa,Ma,Sa,x.normal),p.face=x,p.barycoord=m}return p}var _o=class n extends Ti{constructor(t=1,e=1,r=1,s=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:s,heightSegments:a,depthSegments:c};let u=this;s=Math.floor(s),a=Math.floor(a),c=Math.floor(c);let h=[],d=[],p=[],m=[],x=0,_=0;b("z","y","x",-1,-1,r,e,t,c,a,0),b("z","y","x",1,-1,r,e,-t,c,a,1),b("x","z","y",1,1,t,r,e,s,c,2),b("x","z","y",1,-1,t,r,-e,s,c,3),b("x","y","z",1,-1,t,e,r,s,a,4),b("x","y","z",-1,-1,t,e,-r,s,a,5),this.setIndex(h),this.setAttribute("position",new ei(d,3)),this.setAttribute("normal",new ei(p,3)),this.setAttribute("uv",new ei(m,2));function b(T,y,g,I,P,w,O,k,U,V,S){let M=w/U,C=O/V,z=w/2,Z=O/2,F=k/2,W=U+1,N=V+1,j=0,G=0,tt=new nt;for(let mt=0;mt<N;mt++){let wt=mt*C-Z;for(let Ct=0;Ct<W;Ct++){let Dt=Ct*M-z;tt[T]=Dt*I,tt[y]=wt*P,tt[g]=F,d.push(tt.x,tt.y,tt.z),tt[T]=0,tt[y]=0,tt[g]=k>0?1:-1,p.push(tt.x,tt.y,tt.z),m.push(Ct/U),m.push(1-mt/V),j+=1}}for(let mt=0;mt<V;mt++)for(let wt=0;wt<U;wt++){let Ct=x+wt+W*mt,Dt=x+wt+W*(mt+1),St=x+(wt+1)+W*(mt+1),Xt=x+(wt+1)+W*mt;h.push(Ct,Dt,Xt),h.push(Dt,St,Xt),G+=6}u.addGroup(_,G,S),_+=G,x+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nr(n){let t={};for(let e in n){t[e]={};for(let r in n[e]){let s=n[e][r];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=s.clone():Array.isArray(s)?t[e][r]=s.slice():t[e][r]=s}}return t}function mi(n){let t={};for(let e=0;e<n.length;e++){let r=Nr(n[e]);for(let s in r)t[s]=r[s]}return t}function Xx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var em={clone:Nr,merge:mi},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qi=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=Xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let s in this.extensions)this.extensions[s]===!0&&(r[s]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},ls=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new nt,ip=new ae,np=new ae,Mi=class extends ls{constructor(t=50,e=1,r=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,ip,np),e.subVectors(np,ip)}setViewOffset(t,e,r,s,a,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,r=2*e,s=this.aspect*r,a=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let h=c.fullWidth,d=c.fullHeight;a+=c.offsetX*s/h,e-=c.offsetY*r/d,s*=c.width/h,r*=c.height/d}let u=this.filmOffset;u!==0&&(a+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ao=-90,lo=1,Ha=class extends pi{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mi(ao,lo,t,e);s.layers=this.layers,this.add(s);let a=new Mi(ao,lo,t,e);a.layers=this.layers,this.add(a);let c=new Mi(ao,lo,t,e);c.layers=this.layers,this.add(c);let u=new Mi(ao,lo,t,e);u.layers=this.layers,this.add(u);let h=new Mi(ao,lo,t,e);h.layers=this.layers,this.add(h);let d=new Mi(ao,lo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,s,a,c,u,h]=e;for(let d of e)this.remove(d);if(t===ji)r.up.set(0,1,0),r.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===is)r.up.set(0,-1,0),r.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,c,u,h,d,p]=this.children,m=t.getRenderTarget(),x=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,s),t.render(e,a),t.setRenderTarget(r,1,s),t.render(e,c),t.setRenderTarget(r,2,s),t.render(e,u),t.setRenderTarget(r,3,s),t.render(e,h),t.setRenderTarget(r,4,s),t.render(e,d),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,s),t.render(e,p),t.setRenderTarget(m,x,_),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}},cs=class extends Si{constructor(t=[],e=Or,r,s,a,c,u,h,d,p){super(t,e,r,s,a,c,u,h,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},s=[r,r,r,r,r,r];this.texture=new cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _o(5,5,5),a=new Qi({name:"CubemapFromEquirect",uniforms:Nr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:bi,blending:Fn});a.uniforms.tEquirect.value=e;let c=new ii(s,a),u=e.minFilter;return e.minFilter===lr&&(e.minFilter=$i),new Ha(1,10,this).update(t,c),e.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,r=!0,s=!0){let a=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,r,s);t.setRenderTarget(a)}},Ar=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let s=null,a=null,c=null,u=this._targetRay,h=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){c=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,r),g=this._getHandJoint(d,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],x=p.position.distanceTo(m.position),_=.02,b=.005;d.inputState.pinching&&x>_+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&x<=_-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(s=e.getPose(t.targetRaySpace,r),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new Ar;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}};var us=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fu=new nt,Kx=new nt,jx=new de,Fi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,s){return this.normal.set(t,e,r),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let s=fu.subVectors(r,e).cross(Kx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(fu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||jx.getNormalMatrix(t),s=this.coplanarPoint(fu).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new go,$x=new ae(.5,.5),Ca=new nt,yo=class{constructor(t=new Fi,e=new Fi,r=new Fi,s=new Fi,a=new Fi,c=new Fi){this.planes=[t,e,r,s,a,c]}set(t,e,r,s,a,c){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(r),u[3].copy(s),u[4].copy(a),u[5].copy(c),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=ji,r=!1){let s=this.planes,a=t.elements,c=a[0],u=a[1],h=a[2],d=a[3],p=a[4],m=a[5],x=a[6],_=a[7],b=a[8],T=a[9],y=a[10],g=a[11],I=a[12],P=a[13],w=a[14],O=a[15];if(s[0].setComponents(d-c,_-p,g-b,O-I).normalize(),s[1].setComponents(d+c,_+p,g+b,O+I).normalize(),s[2].setComponents(d+u,_+m,g+T,O+P).normalize(),s[3].setComponents(d-u,_-m,g-T,O-P).normalize(),r)s[4].setComponents(h,x,y,w).normalize(),s[5].setComponents(d-h,_-x,g-y,O-w).normalize();else if(s[4].setComponents(d-h,_-x,g-y,O-w).normalize(),e===ji)s[5].setComponents(d+h,_+x,g+y,O+w).normalize();else if(e===is)s[5].setComponents(h,x,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){Sr.center.set(0,0,0);let e=$x.distanceTo(t.center);return Sr.radius=.7071067811865476+e,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){let e=this.planes,r=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let s=e[r];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends Si{constructor(t,e,r,s,a,c,u,h,d){super(t,e,r,s,a,c,u,h,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Si{constructor(t,e,r=cr,s,a,c,u=Bi,h=Bi,d,p=ho,m=1){if(p!==ho&&p!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:m};super(x,s,a,c,u,h,p,r,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fs=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function Qx(n,t,e=2){let r=t&&t.length,s=r?t[0]*e:n.length,a=im(n,0,s,e,!0),c=[];if(!a||a.next===a.prev)return c;let u,h,d;if(r&&(a=r_(n,t,a,e)),n.length>80*e){u=1/0,h=1/0;let p=-1/0,m=-1/0;for(let x=e;x<s;x+=e){let _=n[x],b=n[x+1];_<u&&(u=_),b<h&&(h=b),_>p&&(p=_),b>m&&(m=b)}d=Math.max(p-u,m-h),d=d!==0?32767/d:0}return ps(a,c,e,u,h,d,0),c}function im(n,t,e,r,s){let a;if(s===m_(n,t,e,r)>0)for(let c=t;c<e;c+=r)a=rp(c/r|0,n[c],n[c+1],a);else for(let c=e-r;c>=t;c-=r)a=rp(c/r|0,n[c],n[c+1],a);return a&&bo(a,a.next)&&(gs(a),a=a.next),a}function Lr(n,t){if(!n)return n;t||(t=n);let e=n,r;do if(r=!1,!e.steiner&&(bo(e,e.next)||Xe(e.prev,e,e.next)===0)){if(gs(e),e=t=e.prev,e===e.next)break;r=!0}else e=e.next;while(r||e!==t);return t}function ps(n,t,e,r,s,a,c){if(!n)return;!c&&a&&c_(n,r,s,a);let u=n;for(;n.prev!==n.next;){let h=n.prev,d=n.next;if(a?e_(n,r,s,a):t_(n)){t.push(h.i,n.i,d.i),gs(n),n=d.next,u=d.next;continue}if(n=d,n===u){c?c===1?(n=i_(Lr(n),t),ps(n,t,e,r,s,a,2)):c===2&&n_(n,t,e,r,s,a):ps(Lr(n),t,e,r,s,a,1);break}}}function t_(n){let t=n.prev,e=n,r=n.next;if(Xe(t,e,r)>=0)return!1;let s=t.x,a=e.x,c=r.x,u=t.y,h=e.y,d=r.y,p=Math.min(s,a,c),m=Math.min(u,h,d),x=Math.max(s,a,c),_=Math.max(u,h,d),b=r.next;for(;b!==t;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=_&&jo(s,u,a,h,c,d,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function e_(n,t,e,r){let s=n.prev,a=n,c=n.next;if(Xe(s,a,c)>=0)return!1;let u=s.x,h=a.x,d=c.x,p=s.y,m=a.y,x=c.y,_=Math.min(u,h,d),b=Math.min(p,m,x),T=Math.max(u,h,d),y=Math.max(p,m,x),g=yu(_,b,t,e,r),I=yu(T,y,t,e,r),P=n.prevZ,w=n.nextZ;for(;P&&P.z>=g&&w&&w.z<=I;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==s&&P!==c&&jo(u,p,h,m,d,x,P.x,P.y)&&Xe(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==s&&w!==c&&jo(u,p,h,m,d,x,w.x,w.y)&&Xe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=g;){if(P.x>=_&&P.x<=T&&P.y>=b&&P.y<=y&&P!==s&&P!==c&&jo(u,p,h,m,d,x,P.x,P.y)&&Xe(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=I;){if(w.x>=_&&w.x<=T&&w.y>=b&&w.y<=y&&w!==s&&w!==c&&jo(u,p,h,m,d,x,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function i_(n,t){let e=n;do{let r=e.prev,s=e.next.next;!bo(r,s)&&rm(r,e,e.next,s)&&ms(r,s)&&ms(s,r)&&(t.push(r.i,e.i,s.i),gs(e),gs(e.next),e=n=s),e=e.next}while(e!==n);return Lr(e)}function n_(n,t,e,r,s,a){let c=n;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&d_(c,u)){let h=om(c,u);c=Lr(c,c.next),h=Lr(h,h.next),ps(c,t,e,r,s,a,0),ps(h,t,e,r,s,a,0);return}u=u.next}c=c.next}while(c!==n)}function r_(n,t,e,r){let s=[];for(let a=0,c=t.length;a<c;a++){let u=t[a]*r,h=a<c-1?t[a+1]*r:n.length,d=im(n,u,h,r,!1);d===d.next&&(d.steiner=!0),s.push(h_(d))}s.sort(o_);for(let a=0;a<s.length;a++)e=s_(s[a],e);return e}function o_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let r=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=r-s}return e}function s_(n,t){let e=a_(n,t);if(!e)return t;let r=om(e,n);return Lr(r,r.next),Lr(e,e.next)}function a_(n,t){let e=t,r=n.x,s=n.y,a=-1/0,c;if(bo(n,e))return e;do{if(bo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>a&&(a=m,c=e.x<e.next.x?e:e.next,m===r))return c}e=e.next}while(e!==t);if(!c)return null;let u=c,h=c.x,d=c.y,p=1/0;e=c;do{if(r>=e.x&&e.x>=h&&r!==e.x&&nm(s<d?r:a,s,h,d,s<d?a:r,s,e.x,e.y)){let m=Math.abs(s-e.y)/(r-e.x);ms(e,n)&&(m<p||m===p&&(e.x>c.x||e.x===c.x&&l_(c,e)))&&(c=e,p=m)}e=e.next}while(e!==u);return c}function l_(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function c_(n,t,e,r){let s=n;do s.z===0&&(s.z=yu(s.x,s.y,t,e,r)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u_(s)}function u_(n){let t,e=1;do{let r=n,s;n=null;let a=null;for(t=0;r;){t++;let c=r,u=0;for(let d=0;d<e&&(u++,c=c.nextZ,!!c);d++);let h=e;for(;u>0||h>0&&c;)u!==0&&(h===0||!c||r.z<=c.z)?(s=r,r=r.nextZ,u--):(s=c,c=c.nextZ,h--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;r=c}a.nextZ=null,e*=2}while(t>1);return n}function yu(n,t,e,r,s){return n=(n-e)*s|0,t=(t-r)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function h_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function nm(n,t,e,r,s,a,c,u){return(s-c)*(t-u)>=(n-c)*(a-u)&&(n-c)*(r-u)>=(e-c)*(t-u)&&(e-c)*(a-u)>=(s-c)*(r-u)}function jo(n,t,e,r,s,a,c,u){return!(n===c&&t===u)&&nm(n,t,e,r,s,a,c,u)}function d_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!f_(n,t)&&(ms(n,t)&&ms(t,n)&&p_(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||bo(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function bo(n,t){return n.x===t.x&&n.y===t.y}function rm(n,t,e,r){let s=Ra(Xe(n,t,e)),a=Ra(Xe(n,t,r)),c=Ra(Xe(e,r,n)),u=Ra(Xe(e,r,t));return!!(s!==a&&c!==u||s===0&&Pa(n,e,t)||a===0&&Pa(n,r,t)||c===0&&Pa(e,n,r)||u===0&&Pa(e,t,r))}function Pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ra(n){return n>0?1:n<0?-1:0}function f_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ms(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function p_(n,t){let e=n,r=!1,s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(r=!r),e=e.next;while(e!==n);return r}function om(n,t){let e=bu(n.i,n.x,n.y),r=bu(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,r.next=e,e.prev=r,a.next=r,r.prev=a,r}function rp(n,t,e,r){let s=bu(n,t,e);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function gs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m_(n,t,e,r){let s=0;for(let a=t,c=e-r;a<e;a+=r)s+=(n[c]-n[a])*(n[a+1]+n[c+1]),c=a;return s}var wu=class{static triangulate(t,e,r=2){return Qx(t,e,r)}},wo=class n{static area(t){let e=t.length,r=0;for(let s=e-1,a=0;a<e;s=a++)r+=t[s].x*t[a].y-t[a].x*t[s].y;return r*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let r=[],s=[],a=[];op(t),sp(r,t);let c=t.length;e.forEach(op);for(let h=0;h<e.length;h++)s.push(c),c+=e[h].length,sp(r,e[h]);let u=wu.triangulate(r,s);for(let h=0;h<u.length;h+=3)a.push(u.slice(h,h+3));return a}};function op(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ir=class n extends Ti{constructor(t=1,e=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:s};let a=t/2,c=e/2,u=Math.floor(r),h=Math.floor(s),d=u+1,p=h+1,m=t/u,x=e/h,_=[],b=[],T=[],y=[];for(let g=0;g<p;g++){let I=g*x-c;for(let P=0;P<d;P++){let w=P*m-a;b.push(w,-I,0),T.push(0,0,1),y.push(P/u),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let I=0;I<u;I++){let P=I+d*g,w=I+d*(g+1),O=I+1+d*(g+1),k=I+1+d*g;_.push(P,w,k),_.push(w,O,k)}this.setIndex(_),this.setAttribute("position",new ei(b,3)),this.setAttribute("normal",new ei(T,3)),this.setAttribute("uv",new ei(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xs=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nn=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function La(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function g_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Dr=class{constructor(t,e,r,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,s=e[r],a=e[r-1];i:{t:{let c;e:{n:if(!(t<s)){for(let u=r+2;;){if(s===void 0){if(t<a)break n;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===u)break;if(a=s,s=e[++r],t<s)break t}c=e.length;break e}if(!(t>=a)){let u=e[1];t<u&&(r=2,a=u);for(let h=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===h)break;if(s=a,a=e[--r-1],t>=a)break t}c=r,r=0;break e}break i}for(;r<c;){let u=r+c>>>1;t<e[u]?c=u:r=u+1}if(s=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,s)}return this.interpolate_(r,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,s=this.valueSize,a=t*s;for(let c=0;c!==s;++c)e[c]=r[a+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends Dr{constructor(t,e,r,s){super(t,e,r,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,r){let s=this.parameterPositions,a=t-2,c=t+1,u=s[a],h=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case gu:a=t,u=2*e-r;break;case xu:a=s.length-2,u=e+s[a]-s[a+1];break;default:a=t,u=r}if(h===void 0)switch(this.getSettings_().endingEnd){case gu:c=t,h=2*r-e;break;case xu:c=1,h=r+s[1]-s[0];break;default:c=t-1,h=e}let d=(r-e)*.5,p=this.valueSize;this._weightPrev=d/(e-u),this._weightNext=d/(h-r),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(t,e,r,s){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=t*u,d=h-u,p=this._offsetPrev,m=this._offsetNext,x=this._weightPrev,_=this._weightNext,b=(r-e)/(s-e),T=b*b,y=T*b,g=-x*y+2*x*T-x*b,I=(1+x)*y+(-1.5-2*x)*T+(-.5+x)*b+1,P=(-1-_)*y+(1.5+_)*T+.5*b,w=_*y-_*T;for(let O=0;O!==u;++O)a[O]=g*c[p+O]+I*c[d+O]+P*c[h+O]+w*c[m+O];return a}},Xa=class extends Dr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t,e,r,s){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=t*u,d=h-u,p=(r-e)/(s-e),m=1-p;for(let x=0;x!==u;++x)a[x]=c[d+x]*m+c[h+x]*p;return a}},Za=class extends Dr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,r,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=La(e,this.TimeBufferType),this.values=La(r,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:La(t.times,Array),values:La(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(r.interpolation=s)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ts:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,s=e.length;r!==s;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,s=e.length;r!==s;++r)e[r]*=t}return this}trim(t,e){let r=this.times,s=r.length,a=0,c=s-1;for(;a!==s&&r[a]<t;)++a;for(;c!==-1&&r[c]>e;)--c;if(++c,a!==0||c!==s){a>=c&&(c=Math.max(c,1),a=c-1);let u=this.getValueSize();this.times=r.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,s=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let u=0;u!==a;u++){let h=r[u];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,h),t=!1;break}if(c!==null&&c>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,h,c),t=!1;break}c=h}if(s!==void 0&&g_(s))for(let u=0,h=s.length;u!==h;++u){let d=s[u];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),s=this.getInterpolation()===Ia,a=t.length-1,c=1;for(let u=1;u<a;++u){let h=!1,d=t[u],p=t[u+1];if(d!==p&&(u!==1||d!==t[0]))if(s)h=!0;else{let m=u*r,x=m-r,_=m+r;for(let b=0;b!==r;++b){let T=e[m+b];if(T!==e[x+b]||T!==e[_+b]){h=!0;break}}}if(h){if(u!==c){t[c]=t[u];let m=u*r,x=c*r;for(let _=0;_!==r;++_)e[x+_]=e[m+_]}++c}}if(a>0){t[c]=t[a];for(let u=a*r,h=c*r,d=0;d!==r;++d)e[h+d]=e[u+d];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,s=new r(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Na;var nr=class extends Ii{constructor(t,e,r){super(t,e,r)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ts;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Ii{constructor(t,e,r,s){super(t,e,r,s)}};Ya.prototype.ValueTypeName="color";var Ja=class extends Ii{constructor(t,e,r,s){super(t,e,r,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Dr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t,e,r,s){let a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=(r-e)/(s-e),d=t*u;for(let p=d+u;d!==p;d+=4)zi.slerpFlat(a,0,c,d-u,c,d,h);return a}},_s=class extends Ii{constructor(t,e,r,s){super(t,e,r,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};_s.prototype.ValueTypeName="quaternion";_s.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Ii{constructor(t,e,r){super(t,e,r)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=ts;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Ii{constructor(t,e,r,s){super(t,e,r,s)}};ja.prototype.ValueTypeName="vector";var $a=class{constructor(t,e,r){let s=this,a=!1,c=0,u=0,h,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){u++,a===!1&&s.onStart!==void 0&&s.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,s.onProgress!==void 0&&s.onProgress(p,c,u),c===u&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,m){return d.push(p,m),this},this.removeHandler=function(p){let m=d.indexOf(p);return m!==-1&&d.splice(m,2),this},this.getHandler=function(p){for(let m=0,x=d.length;m<x;m+=2){let _=d[m],b=d[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sm=new $a,Qa=class{constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(s,a){r.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends pi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ys=class extends vs{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pu=new Be,ap=new nt,lp=new nt,Mu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kr=class extends ls{constructor(t=-1,e=1,r=1,s=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=s,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,s,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=r-t,c=r+t,u=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,c=a+d*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends Mu{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tl=class extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zu="\\[\\]\\.:\\/",x_=new RegExp("["+Zu+"]","g"),Yu="[^"+Zu+"]",__="[^"+Zu.replace("\\.","")+"]",v_=/((?:WC+[\/:])*)/.source.replace("WC",Yu),y_=/(WCOD+)?/.source.replace("WCOD",__),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),M_=new RegExp("^"+v_+y_+b_+w_+"$"),S_=["material","materials","bones","map"],Tu=class{constructor(t,e,r){let s=r||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,s=this._bindings[r];s!==void 0&&s.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=r.length;s!==a;++s)r[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Ne=class n{constructor(t,e,r){this.path=e,this.parsedPath=r||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,r):new n(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x_,"")}static parseTrackName(t){let e=M_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=r.nodeName.substring(s+1);S_.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let c=0;c<a.length;c++){let u=a[c];if(u.name===e||u.uuid===e)return u;let h=r(u.children);if(h)return h}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)t[e++]=r[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let d=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let c=t[s];if(c===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(h=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Tu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $1=new Float32Array(1);var cp=new Be,ws=class{constructor(t,e,r=0,s=1/0){this.ray=new Rr(t,e),this.near=r,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(t,e=!0,r=[]){return Au(t,this,r,e),r.sort(up),r}intersectObjects(t,e=!0,r=[]){for(let s=0,a=t.length;s<a;s++)Au(t[s],this,r,e);return r.sort(up),r}};function up(n,t){return n.distance-t.distance}function Au(n,t,e,r){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&r===!0){let a=n.children;for(let c=0,u=a.length;c<u;c++)Au(a[c],t,e,!0)}}var or=class{constructor(t=1,e=0,r=0){this.radius=t,this.phi=e,this.theta=r}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ms=class extends hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ju(n,t,e,r){let s=T_(r);switch(e){case Nu:return n*t;case Bu:return n*t/s.components*s.byteLength;case ml:return n*t/s.components*s.byteLength;case zu:return n*t*2/s.components*s.byteLength;case gl:return n*t*2/s.components*s.byteLength;case Fu:return n*t*3/s.components*s.byteLength;case Vi:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case As:case Es:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cs:case Ps:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:case bl:return Math.max(n,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(n,8)*Math.max(t,8)/2;case wl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(n){switch(n){case tn:case Du:return{byteLength:1,components:1};case Mo:case ku:case So:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case cr:case dl:case pn:return{byteLength:4,components:1};case Ou:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rm(){let n=null,t=!1,e=null,r=null;function s(a,c){e(a,c),r=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function E_(n){let t=new WeakMap;function e(u,h){let d=u.array,p=u.usage,m=d.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,d,p),u.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=n.HALF_FLOAT;else if(d instanceof Uint16Array)u.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,h,d){let p=h.array,m=h.updateRanges;if(n.bindBuffer(d,u),m.length===0)n.bufferSubData(d,0,p);else{m.sort((_,b)=>_.start-b.start);let x=0;for(let _=1;_<m.length;_++){let b=m[x],T=m[_];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,m[x]=T)}m.length=x+1;for(let _=0,b=m.length;_<b;_++){let T=m[_];n.bufferSubData(d,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=t.get(u);h&&(n.deleteBuffer(h.buffer),t.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let p=t.get(u);(!p||p.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let d=t.get(u);if(d===void 0)t.set(u,e(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,u,h),d.version=u.version}}return{get:s,remove:a,update:c}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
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
#endif`,O_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U_=`#ifdef USE_BATCHING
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
#endif`,N_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,ty=`#define TOON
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
}`,ey=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:C_,alphahash_pars_fragment:P_,alphamap_fragment:R_,alphamap_pars_fragment:L_,alphatest_fragment:I_,alphatest_pars_fragment:D_,aomap_fragment:k_,aomap_pars_fragment:O_,batching_pars_vertex:U_,batching_vertex:N_,begin_vertex:F_,beginnormal_vertex:B_,bsdfs:z_,iridescence_fragment:H_,bumpmap_pars_fragment:V_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:X_,color_fragment:Z_,color_pars_fragment:Y_,color_pars_vertex:J_,color_vertex:K_,common:j_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:i0,emissivemap_pars_fragment:n0,colorspace_fragment:r0,colorspace_pars_fragment:o0,envmap_fragment:s0,envmap_common_pars_fragment:a0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:y0,envmap_vertex:u0,fog_vertex:h0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:b0,lights_toon_pars_fragment:w0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:E0,lights_fragment_maps:C0,lights_fragment_end:P0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:D0,map_fragment:k0,map_pars_fragment:O0,map_particle_fragment:U0,map_particle_pars_fragment:N0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:H0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:W0,normal_fragment_begin:q0,normal_fragment_maps:X0,normal_pars_fragment:Z0,normal_pars_vertex:Y0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tv,opaque_fragment:ev,packing:iv,premultiplied_alpha_fragment:nv,project_vertex:rv,dithering_fragment:ov,dithering_pars_fragment:sv,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:uv,shadowmap_vertex:hv,shadowmask_pars_fragment:dv,skinbase_vertex:fv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:_v,tonemapping_fragment:vv,tonemapping_pars_fragment:yv,transmission_fragment:bv,transmission_pars_fragment:wv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:Tv,worldpos_vertex:Av,background_vert:Ev,background_frag:Cv,backgroundCube_vert:Pv,backgroundCube_frag:Rv,cube_vert:Lv,cube_frag:Iv,depth_vert:Dv,depth_frag:kv,distanceRGBA_vert:Ov,distanceRGBA_frag:Uv,equirect_vert:Nv,equirect_frag:Fv,linedashed_vert:Bv,linedashed_frag:zv,meshbasic_vert:Hv,meshbasic_frag:Vv,meshlambert_vert:Gv,meshlambert_frag:Wv,meshmatcap_vert:qv,meshmatcap_frag:Xv,meshnormal_vert:Zv,meshnormal_frag:Yv,meshphong_vert:Jv,meshphong_frag:Kv,meshphysical_vert:jv,meshphysical_frag:$v,meshtoon_vert:Qv,meshtoon_frag:ty,points_vert:ey,points_frag:iy,shadow_vert:ny,shadow_frag:ry,sprite_vert:oy,sprite_frag:sy},Lt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},mn={basic:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:mi([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:mi([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:mi([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ge(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:mi([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:mi([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:mi([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:mi([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:mi([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:mi([Lt.common,Lt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:mi([Lt.lights,Lt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};mn.physical={uniforms:mi([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Zl={r:0,b:0,g:0},Fr=new Hi,ay=new Be;function ly(n,t,e,r,s,a,c){let u=new ge(0),h=a===!0?0:1,d,p,m=null,x=0,_=null;function b(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?e:t).get(w)),w}function T(P){let w=!1,O=b(P);O===null?g(u,h):O&&O.isColor&&(g(O,1),w=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,c):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(n.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(P,w){let O=b(w);O&&(O.isCubeTexture||O.mapping===Ss)?(p===void 0&&(p=new ii(new _o(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Nr(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(k,U,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Fr.copy(w.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),p.material.uniforms.envMap.value=O,p.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(Fr)),p.material.toneMapped=Me.getTransfer(O.colorSpace)!==Ee,(m!==O||x!==O.version||_!==n.toneMapping)&&(p.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new ii(new Ir(2,2),new Qi({name:"BackgroundMaterial",uniforms:Nr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Me.getTransfer(O.colorSpace)!==Ee,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||_!==n.toneMapping)&&(d.material.needsUpdate=!0,m=O,x=O.version,_=n.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null))}function g(P,w){P.getRGB(Zl,Xu(n)),r.buffers.color.setClear(Zl.r,Zl.g,Zl.b,w,c)}function I(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(P,w=1){u.set(P),h=w,g(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,g(u,h)},render:T,addToRenderList:y,dispose:I}}function cy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},s=x(null),a=s,c=!1;function u(M,C,z,Z,F){let W=!1,N=m(Z,z,C);a!==N&&(a=N,d(a.object)),W=_(M,Z,z,F),W&&b(M,Z,z,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,w(M,C,z,Z),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function h(){return n.createVertexArray()}function d(M){return n.bindVertexArray(M)}function p(M){return n.deleteVertexArray(M)}function m(M,C,z){let Z=z.wireframe===!0,F=r[M.id];F===void 0&&(F={},r[M.id]=F);let W=F[C.id];W===void 0&&(W={},F[C.id]=W);let N=W[Z];return N===void 0&&(N=x(h()),W[Z]=N),N}function x(M){let C=[],z=[],Z=[];for(let F=0;F<e;F++)C[F]=0,z[F]=0,Z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:Z,object:M,attributes:{},index:null}}function _(M,C,z,Z){let F=a.attributes,W=C.attributes,N=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=F[G],wt=W[G];if(wt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;N++}return a.attributesNum!==N||a.index!==Z}function b(M,C,z,Z){let F={},W=C.attributes,N=0,j=z.getAttributes();for(let G in j)if(j[G].location>=0){let mt=W[G];mt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),F[G]=wt,N++}a.attributes=F,a.attributesNum=N,a.index=Z}function T(){let M=a.newAttributes;for(let C=0,z=M.length;C<z;C++)M[C]=0}function y(M){g(M,0)}function g(M,C){let z=a.newAttributes,Z=a.enabledAttributes,F=a.attributeDivisors;z[M]=1,Z[M]===0&&(n.enableVertexAttribArray(M),Z[M]=1),F[M]!==C&&(n.vertexAttribDivisor(M,C),F[M]=C)}function I(){let M=a.newAttributes,C=a.enabledAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]!==M[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function P(M,C,z,Z,F,W,N){N===!0?n.vertexAttribIPointer(M,C,z,F,W):n.vertexAttribPointer(M,C,z,Z,F,W)}function w(M,C,z,Z){T();let F=Z.attributes,W=z.getAttributes(),N=C.defaultAttributeValues;for(let j in W){let G=W[j];if(G.location>=0){let tt=F[j];if(tt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){let mt=tt.normalized,wt=tt.itemSize,Ct=t.get(tt);if(Ct===void 0)continue;let Dt=Ct.buffer,St=Ct.type,Xt=Ct.bytesPerElement,X=St===n.INT||St===n.UNSIGNED_INT||tt.gpuType===dl;if(tt.isInterleavedBufferAttribute){let it=tt.data,ht=it.stride,Mt=tt.offset;if(it.isInstancedInterleavedBuffer){for(let At=0;At<G.locationSize;At++)g(G.location+At,it.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<G.locationSize;At++)y(G.location+At);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let At=0;At<G.locationSize;At++)P(G.location+At,wt/G.locationSize,St,mt,ht*Xt,(Mt+wt/G.locationSize*At)*Xt,X)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)g(G.location+it,tt.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<G.locationSize;it++)y(G.location+it);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let it=0;it<G.locationSize;it++)P(G.location+it,wt/G.locationSize,St,mt,wt*Xt,wt/G.locationSize*it*Xt,X)}}else if(N!==void 0){let mt=N[j];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(G.location,mt);break;case 3:n.vertexAttrib3fv(G.location,mt);break;case 4:n.vertexAttrib4fv(G.location,mt);break;default:n.vertexAttrib1fv(G.location,mt)}}}}I()}function O(){V();for(let M in r){let C=r[M];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M]}}function k(M){if(r[M.id]===void 0)return;let C=r[M.id];for(let z in C){let Z=C[z];for(let F in Z)p(Z[F].object),delete Z[F];delete C[z]}delete r[M.id]}function U(M){for(let C in r){let z=r[C];if(z[M.id]===void 0)continue;let Z=z[M.id];for(let F in Z)p(Z[F].object),delete Z[F];delete z[M.id]}}function V(){S(),c=!0,a!==s&&(a=s,d(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:V,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:k,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:y,disableUnusedAttributes:I}}function uy(n,t,e){let r;function s(d){r=d}function a(d,p){n.drawArrays(r,d,p),e.update(p,r,1)}function c(d,p,m){m!==0&&(n.drawArraysInstanced(r,d,p,m),e.update(p,r,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,p,0,m);let _=0;for(let b=0;b<m;b++)_+=p[b];e.update(_,r,1)}function h(d,p,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<d.length;b++)c(d[b],p[b],x[b]);else{_.multiDrawArraysInstancedWEBGL(r,d,0,p,0,x,0,m);let b=0;for(let T=0;T<m;T++)b+=p[T]*x[T];e.update(b,r,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function hy(n,t,e,r){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(U){return!(U!==Vi&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){let V=U===So&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==tn&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==pn&&!V)}function h(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=h(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let m=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=b>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:O,maxSamples:k}}function dy(n){let t=this,e=null,r=0,s=!1,a=!1,c=new Fi,u=new de,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){let _=m.length!==0||x||r!==0||s;return s=x,r=m.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,x){e=p(m,x,0)},this.setState=function(m,x,_){let b=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,g=n.get(m);if(!s||b===null||b.length===0||a&&!y)a?p(null):d();else{let I=a?0:r,P=I*4,w=g.clippingState||null;h.value=w,w=p(b,x,P,_);for(let O=0;O!==P;++O)w[O]=e[O];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function d(){h.value!==e&&(h.value=e,h.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,x,_,b){let T=m!==null?m.length:0,y=null;if(T!==0){if(y=h.value,b!==!0||y===null){let g=_+T*4,I=x.matrixWorldInverse;u.getNormalMatrix(I),(y===null||y.length<g)&&(y=new Float32Array(g));for(let P=0,w=_;P!==T;++P,w+=4)c.copy(m[P]).applyMatrix4(I,u),c.normal.toArray(y,w),y[w+3]=c.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function fy(n){let t=new WeakMap;function e(c,u){return u===cl?c.mapping=Or:u===ul&&(c.mapping=Ur),c}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===cl||u===ul)if(t.has(c)){let h=t.get(c).texture;return e(h,c.mapping)}else{let h=c.image;if(h&&h.height>0){let d=new Va(h.height);return d.fromEquirectangularTexture(n,c),t.set(c,d),c.addEventListener("dispose",s),e(d.texture,c.mapping)}else return null}}return c}function s(c){let u=c.target;u.removeEventListener("dispose",s);let h=t.get(u);h!==void 0&&(t.delete(u),h.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Po=4,am=[.125,.215,.35,.446,.526,.582],Hr=20,Ku=new kr,lm=new ge,ju=null,$u=0,Qu=0,th=!1,zr=(1+Math.sqrt(5))/2,Co=1/zr,cm=[new nt(-zr,Co,0),new nt(zr,Co,0),new nt(-Co,0,zr),new nt(Co,0,zr),new nt(0,zr,-Co),new nt(0,zr,Co),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],py=new nt,Kl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,s=100,a={}){let{size:c=256,position:u=py}=a;ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,r,s,h,u),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ju,$u,Qu),this._renderer.xr.enabled=th,t.scissorTest=!1,Yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:So,format:Vi,colorSpace:Pr,depthBuffer:!1},s=um(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(t,e,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=my(a)),this._blurMaterial=gy(a,t,e)}return s}_compileMaterial(t){let e=new ii(this._lodPlanes[0],t);this._renderer.compile(e,Ku)}_sceneToCubeUV(t,e,r,s,a){let h=new Mi(90,1,e,r),d=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(lm),m.toneMapping=Bn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));let T=new os({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),y=new ii(new _o,T),g=!1,I=t.background;I?I.isColor&&(T.color.copy(I),t.background=null,g=!0):(T.color.copy(lm),g=!0);for(let P=0;P<6;P++){let w=P%3;w===0?(h.up.set(0,d[P],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x+p[P],a.y,a.z)):w===1?(h.up.set(0,0,d[P]),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y+p[P],a.z)):(h.up.set(0,d[P],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y,a.z+p[P]));let O=this._cubeSize;Yl(s,w*O,P>2?O:0,O,O),m.setRenderTarget(s),g&&m.render(y,h),m.render(t,h)}y.geometry.dispose(),y.material.dispose(),m.toneMapping=_,m.autoClear=x,t.background=I}_textureToCubeUV(t,e){let r=this._renderer,s=t.mapping===Or||t.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let a=s?this._cubemapMaterial:this._equirectMaterial,c=new ii(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=t;let h=this._cubeSize;Yl(e,0,0,3*h,2*h),r.setRenderTarget(e),r.render(c,Ku)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=cm[(s-a-1)%cm.length];this._blur(t,a-1,a,c,u)}e.autoClear=r}_blur(t,e,r,s,a){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,r,s,"latitudinal",a),this._halfBlur(c,t,r,r,s,"longitudinal",a)}_halfBlur(t,e,r,s,a,c,u){let h=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new ii(this._lodPlanes[s],d),x=d.uniforms,_=this._sizeLods[r]-1,b=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*Hr-1),T=a/b,y=isFinite(a)?1+Math.floor(p*T):Hr;y>Hr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hr}`);let g=[],I=0;for(let U=0;U<Hr;++U){let V=U/T,S=Math.exp(-V*V/2);g.push(S),U===0?I+=S:U<y&&(I+=2*S)}for(let U=0;U<g.length;U++)g[U]=g[U]/I;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=c==="latitudinal",u&&(x.poleAxis.value=u);let{_lodMax:P}=this;x.dTheta.value=b,x.mipInt.value=P-r;let w=this._sizeLods[s],O=3*w*(s>P-Po?s-P+Po:0),k=4*(this._cubeSize-w);Yl(e,O,k,3*w,2*w),h.setRenderTarget(e),h.render(m,Ku)}};function my(n){let t=[],e=[],r=[],s=n,a=n-Po+1+am.length;for(let c=0;c<a;c++){let u=Math.pow(2,s);e.push(u);let h=1/u;c>n-Po?h=am[c-n+Po-1]:c===0&&(h=0),r.push(h);let d=1/(u-2),p=-d,m=1+d,x=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,b=6,T=3,y=2,g=1,I=new Float32Array(T*b*_),P=new Float32Array(y*b*_),w=new Float32Array(g*b*_);for(let k=0;k<_;k++){let U=k%3*2/3-1,V=k>2?0:-1,S=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];I.set(S,T*b*k),P.set(x,y*b*k);let M=[k,k,k,k,k,k];w.set(M,g*b*k)}let O=new Ti;O.setAttribute("position",new Li(I,T)),O.setAttribute("uv",new Li(P,y)),O.setAttribute("faceIndex",new Li(w,g)),t.push(O),s>Po&&s--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function um(n,t,e){let r=new dn(n,t,e);return r.texture.mapping=Ss,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Yl(n,t,e,r,s){n.viewport.set(t,e,r,s),n.scissor.set(t,e,r,s)}function gy(n,t,e){let r=new Float32Array(Hr),s=new nt(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function hm(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function dm(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function xy(n){let t=new WeakMap,e=null;function r(u){if(u&&u.isTexture){let h=u.mapping,d=h===cl||h===ul,p=h===Or||h===Ur;if(d||p){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return e===null&&(e=new Kl(n)),m=d?e.fromEquirectangular(u,m):e.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return d&&_&&_.height>0||p&&_&&s(_)?(e===null&&(e=new Kl(n)),m=d?e.fromEquirectangular(u):e.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",a),m.texture):null}}}return u}function s(u){let h=0,d=6;for(let p=0;p<d;p++)u[p]!==void 0&&h++;return h===d}function a(u){let h=u.target;h.removeEventListener("dispose",a);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:c}}function _y(n){let t={};function e(r){if(t[r]!==void 0)return t[r];let s;switch(r){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(r)}return t[r]=s,s}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let s=e(r);return s===null&&po("THREE.WebGLRenderer: "+r+" extension not supported."),s}}}function vy(n,t,e,r){let s={},a=new WeakMap;function c(m){let x=m.target;x.index!==null&&t.remove(x.index);for(let b in x.attributes)t.remove(x.attributes[b]);x.removeEventListener("dispose",c),delete s[x.id];let _=a.get(x);_&&(t.remove(_),a.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function u(m,x){return s[x.id]===!0||(x.addEventListener("dispose",c),s[x.id]=!0,e.memory.geometries++),x}function h(m){let x=m.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function d(m){let x=[],_=m.index,b=m.attributes.position,T=0;if(_!==null){let I=_.array;T=_.version;for(let P=0,w=I.length;P<w;P+=3){let O=I[P+0],k=I[P+1],U=I[P+2];x.push(O,k,k,U,U,O)}}else if(b!==void 0){let I=b.array;T=b.version;for(let P=0,w=I.length/3-1;P<w;P+=3){let O=P+0,k=P+1,U=P+2;x.push(O,k,k,U,U,O)}}else return;let y=new(qu(x)?as:ss)(x,1);y.version=T;let g=a.get(m);g&&t.remove(g),a.set(m,y)}function p(m){let x=a.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&d(m)}else d(m);return a.get(m)}return{get:u,update:h,getWireframeAttribute:p}}function yy(n,t,e){let r;function s(x){r=x}let a,c;function u(x){a=x.type,c=x.bytesPerElement}function h(x,_){n.drawElements(r,_,a,x*c),e.update(_,r,1)}function d(x,_,b){b!==0&&(n.drawElementsInstanced(r,_,a,x*c,b),e.update(_,r,b))}function p(x,_,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,a,x,0,b);let y=0;for(let g=0;g<b;g++)y+=_[g];e.update(y,r,1)}function m(x,_,b,T){if(b===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)d(x[g]/c,_[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,_,0,a,x,0,T,0,b);let g=0;for(let I=0;I<b;I++)g+=_[I]*T[I];e.update(g,r,1)}}this.setMode=s,this.setIndex=u,this.render=h,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function by(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=u*(a/3);break;case n.LINES:e.lines+=u*(a/2);break;case n.LINE_STRIP:e.lines+=u*(a-1);break;case n.LINE_LOOP:e.lines+=u*a;break;case n.POINTS:e.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:r}}function wy(n,t,e){let r=new WeakMap,s=new Ze;function a(c,u,h){let d=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==m){let S=function(){U.dispose(),r.delete(u),u.removeEventListener("dispose",S)};x!==void 0&&x.texture.dispose();let _=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],g=u.morphAttributes.normal||[],I=u.morphAttributes.color||[],P=0;_===!0&&(P=1),b===!0&&(P=2),T===!0&&(P=3);let w=u.attributes.position.count*P,O=1;w>t.maxTextureSize&&(O=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let k=new Float32Array(w*O*4*m),U=new rs(k,w,O,m);U.type=pn,U.needsUpdate=!0;let V=P*4;for(let M=0;M<m;M++){let C=y[M],z=g[M],Z=I[M],F=w*O*4*M;for(let W=0;W<C.count;W++){let N=W*V;_===!0&&(s.fromBufferAttribute(C,W),k[F+N+0]=s.x,k[F+N+1]=s.y,k[F+N+2]=s.z,k[F+N+3]=0),b===!0&&(s.fromBufferAttribute(z,W),k[F+N+4]=s.x,k[F+N+5]=s.y,k[F+N+6]=s.z,k[F+N+7]=0),T===!0&&(s.fromBufferAttribute(Z,W),k[F+N+8]=s.x,k[F+N+9]=s.y,k[F+N+10]=s.z,k[F+N+11]=Z.itemSize===4?s.w:1)}}x={count:m,texture:U,size:new ae(w,O)},r.set(u,x),u.addEventListener("dispose",S)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let _=0;for(let T=0;T<d.length;T++)_+=d[T];let b=u.morphTargetsRelative?1:1-_;h.getUniforms().setValue(n,"morphTargetBaseInfluence",b),h.getUniforms().setValue(n,"morphTargetInfluences",d)}h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:a}}function My(n,t,e,r){let s=new WeakMap;function a(h){let d=r.render.frame,p=h.geometry,m=t.get(h,p);if(s.get(m)!==d&&(t.update(m),s.set(m,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==d&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,d))),h.isSkinnedMesh){let x=h.skeleton;s.get(x)!==d&&(x.update(),s.set(x,d))}return m}function c(){s=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:c}}var Lm=new Si,fm=new ds(1,1),Im=new rs,Dm=new za,km=new cs,pm=[],mm=[],gm=new Float32Array(16),xm=new Float32Array(9),_m=new Float32Array(4);function Lo(n,t,e){let r=n[0];if(r<=0||r>0)return n;let s=t*e,a=pm[s];if(a===void 0&&(a=new Float32Array(s),pm[s]=a),t!==0){r.toArray(a,0);for(let c=1,u=0;c!==t;++c)u+=e,n[c].toArray(a,u)}return a}function ni(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function ri(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function $l(n,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function Sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2fv(this.addr,t),ri(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;n.uniform3fv(this.addr,t),ri(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4fv(this.addr,t),ri(e,t)}}function Cy(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;_m.set(r),n.uniformMatrix2fv(this.addr,!1,_m),ri(e,r)}}function Py(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;xm.set(r),n.uniformMatrix3fv(this.addr,!1,xm),ri(e,r)}}function Ry(n,t){let e=this.cache,r=t.elements;if(r===void 0){if(ni(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(ni(e,r))return;gm.set(r),n.uniformMatrix4fv(this.addr,!1,gm),ri(e,r)}}function Ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2iv(this.addr,t),ri(e,t)}}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;n.uniform3iv(this.addr,t),ri(e,t)}}function ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4iv(this.addr,t),ri(e,t)}}function Oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;n.uniform2uiv(this.addr,t),ri(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;n.uniform3uiv(this.addr,t),ri(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;n.uniform4uiv(this.addr,t),ri(e,t)}}function By(n,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(fm.compareFunction=Hu,a=fm):a=Lm,e.setTexture2D(t||a,s)}function zy(n,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTexture3D(t||Dm,s)}function Hy(n,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTextureCube(t||km,s)}function Vy(n,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTexture2DArray(t||Im,s)}function Gy(n){switch(n){case 5126:return Sy;case 35664:return Ty;case 35665:return Ay;case 35666:return Ey;case 35674:return Cy;case 35675:return Py;case 35676:return Ry;case 5124:case 35670:return Ly;case 35667:case 35671:return Iy;case 35668:case 35672:return Dy;case 35669:case 35673:return ky;case 5125:return Oy;case 36294:return Uy;case 36295:return Ny;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Wy(n,t){n.uniform1fv(this.addr,t)}function qy(n,t){let e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function Xy(n,t){let e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function Zy(n,t){let e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function Yy(n,t){let e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jy(n,t){let e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ky(n,t){let e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jy(n,t){n.uniform1iv(this.addr,t)}function $y(n,t){n.uniform2iv(this.addr,t)}function Qy(n,t){n.uniform3iv(this.addr,t)}function tb(n,t){n.uniform4iv(this.addr,t)}function eb(n,t){n.uniform1uiv(this.addr,t)}function ib(n,t){n.uniform2uiv(this.addr,t)}function nb(n,t){n.uniform3uiv(this.addr,t)}function rb(n,t){n.uniform4uiv(this.addr,t)}function ob(n,t,e){let r=this.cache,s=t.length,a=$l(e,s);ni(r,a)||(n.uniform1iv(this.addr,a),ri(r,a));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||Lm,a[c])}function sb(n,t,e){let r=this.cache,s=t.length,a=$l(e,s);ni(r,a)||(n.uniform1iv(this.addr,a),ri(r,a));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Dm,a[c])}function ab(n,t,e){let r=this.cache,s=t.length,a=$l(e,s);ni(r,a)||(n.uniform1iv(this.addr,a),ri(r,a));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||km,a[c])}function lb(n,t,e){let r=this.cache,s=t.length,a=$l(e,s);ni(r,a)||(n.uniform1iv(this.addr,a),ri(r,a));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Im,a[c])}function cb(n){switch(n){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Zy;case 35674:return Yy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return $y;case 35668:case 35672:return Qy;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return ib;case 36295:return nb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}var ih=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=Gy(e.type)}},nh=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let s=this.seq;for(let a=0,c=s.length;a!==c;++a){let u=s[a];u.setValue(t,e[u.id],r)}}},eh=/(\w+)(\])?(\[|\.)?/g;function vm(n,t){n.seq.push(t),n.map[t.id]=t}function ub(n,t,e){let r=n.name,s=r.length;for(eh.lastIndex=0;;){let a=eh.exec(r),c=eh.lastIndex,u=a[1],h=a[2]==="]",d=a[3];if(h&&(u=u|0),d===void 0||d==="["&&c+2===s){vm(e,d===void 0?new ih(u,n,t):new nh(u,n,t));break}else{let m=e.map[u];m===void 0&&(m=new rh(u),vm(e,m)),e=m}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let a=t.getActiveUniform(e,s),c=t.getUniformLocation(e,a.name);ub(a,c,this)}}setValue(t,e,r,s){let a=this.map[e];a!==void 0&&a.setValue(t,r,s)}setOptional(t,e,r){let s=e[r];s!==void 0&&this.setValue(t,r,s)}static upload(t,e,r,s){for(let a=0,c=e.length;a!==c;++a){let u=e[a],h=r[u.id];h.needsUpdate!==!1&&u.setValue(t,h.value,s)}}static seqWithValue(t,e){let r=[];for(let s=0,a=t.length;s!==a;++s){let c=t[s];c.id in e&&r.push(c)}return r}};function ym(n,t,e){let r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}var hb=37297,db=0;function fb(n,t){let e=n.split(`
`),r=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let c=s;c<a;c++){let u=c+1;r.push(`${u===t?">":" "} ${u}: ${e[c]}`)}return r.join(`
`)}var bm=new de;function pb(n){Me._getMatrix(bm,Me.workingColorSpace,n);let t=`mat3( ${bm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case es:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wm(n,t,e){let r=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let c=/ERROR: 0:(\d+)/.exec(a);if(c){let u=parseInt(c[1]);return e.toUpperCase()+`

`+a+`

`+fb(n.getShaderSource(t),u)}else return a}function mb(n,t){let e=pb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gb(n,t){let e;switch(t){case kp:e="Linear";break;case Op:e="Reinhard";break;case Up:e="Cineon";break;case Np:e="ACESFilmic";break;case Bp:e="AgX";break;case zp:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new nt;function xb(){Me.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function vb(n){let t=[];for(let e in n){let r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function yb(n,t){let e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<r;s++){let a=n.getActiveAttrib(t,s),c=a.name,u=1;a.type===n.FLOAT_MAT2&&(u=2),a.type===n.FLOAT_MAT3&&(u=3),a.type===n.FLOAT_MAT4&&(u=4),e[c]={type:a.type,location:n.getAttribLocation(t,c),locationSize:u}}return e}function Rs(n){return n!==""}function Mm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(bb,Mb)}var wb=new Map;function Mb(n,t){let e=pe[t];if(e===void 0){let r=wb.get(t);if(r!==void 0)e=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var Sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tm(n){return n.replace(Sb,Tb)}function Tb(n,t,e,r){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Am(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ab(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Eb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Ur:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ur&&(t="ENVMAP_MODE_REFRACTION"),t}function Pb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Dp:t="ENVMAP_BLENDING_ADD";break}return t}function Rb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Lb(n,t,e,r){let s=n.getContext(),a=e.defines,c=e.vertexShader,u=e.fragmentShader,h=Ab(e),d=Eb(e),p=Cb(e),m=Pb(e),x=Rb(e),_=_b(e),b=vb(a),T=s.createProgram(),y,g,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Rs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(y=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Bn?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,mb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),c=oh(c),c=Mm(c,e),c=Sm(c,e),u=oh(u),u=Mm(u,e),u=Sm(u,e),c=Tm(c),u=Tm(u),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let P=I+y+c,w=I+g+u,O=ym(s,s.VERTEX_SHADER,P),k=ym(s,s.FRAGMENT_SHADER,w);s.attachShader(T,O),s.attachShader(T,k),e.index0AttributeName!==void 0?s.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function U(C){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(T)||"",Z=s.getShaderInfoLog(O)||"",F=s.getShaderInfoLog(k)||"",W=z.trim(),N=Z.trim(),j=F.trim(),G=!0,tt=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,T,O,k);else{let mt=wm(s,O,"vertex"),wt=wm(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+mt+`
`+wt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||j==="")&&(tt=!1);tt&&(C.diagnostics={runnable:G,programLog:W,vertexShader:{log:N,prefix:y},fragmentShader:{log:j,prefix:g}})}s.deleteShader(O),s.deleteShader(k),V=new Ro(s,T),S=yb(s,T)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let S;this.getAttributes=function(){return S===void 0&&U(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(T,hb)),M},this.destroy=function(){r.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=db++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=k,this}var Ib=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new ah(t),e.set(t,r)),r}},ah=class{constructor(t){this.id=Ib++,this.code=t,this.usedTimes=0}};function Db(n,t,e,r,s,a,c){let u=new xo,h=new sh,d=new Set,p=[],m=s.logarithmicDepthBuffer,x=s.vertexTextures,_=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(S){return d.add(S),S===0?"uv":`uv${S}`}function y(S,M,C,z,Z){let F=z.fog,W=Z.geometry,N=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),G=j&&j.mapping===Ss?j.image.height:null,tt=b[S.type];S.precision!==null&&(_=s.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,wt=mt!==void 0?mt.length:0,Ct=0;W.morphAttributes.position!==void 0&&(Ct=1),W.morphAttributes.normal!==void 0&&(Ct=2),W.morphAttributes.color!==void 0&&(Ct=3);let Dt,St,Xt,X;if(tt){let ce=mn[tt];Dt=ce.vertexShader,St=ce.fragmentShader}else Dt=S.vertexShader,St=S.fragmentShader,h.update(S),Xt=h.getVertexShaderID(S),X=h.getFragmentShaderID(S);let it=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Mt=Z.isInstancedMesh===!0,At=Z.isBatchedMesh===!0,jt=!!S.map,me=!!S.matcap,H=!!j,se=!!S.aoMap,Ot=!!S.lightMap,Vt=!!S.bumpMap,Ft=!!S.normalMap,fe=!!S.displacementMap,Bt=!!S.emissiveMap,le=!!S.metalnessMap,Ge=!!S.roughnessMap,Ue=S.anisotropy>0,B=S.clearcoat>0,E=S.dispersion>0,et=S.iridescence>0,ut=S.sheen>0,xt=S.transmission>0,ct=Ue&&!!S.anisotropyMap,Zt=B&&!!S.clearcoatMap,Tt=B&&!!S.clearcoatNormalMap,Gt=B&&!!S.clearcoatRoughnessMap,Wt=et&&!!S.iridescenceMap,yt=et&&!!S.iridescenceThicknessMap,Pt=ut&&!!S.sheenColorMap,$t=ut&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Et=!!S.specularColorMap,J=!!S.specularIntensityMap,D=xt&&!!S.transmissionMap,rt=xt&&!!S.thicknessMap,dt=!!S.gradientMap,_t=!!S.alphaMap,ft=S.alphaTest>0,ot=!!S.alphaHash,vt=!!S.extensions,zt=Bn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Qt={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:St,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:At,batchingColor:At&&Z._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&Z.instanceColor!==null,instancingMorph:Mt&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Pr,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:me,envMap:H,envMapMode:H&&j.mapping,envMapCubeUVHeight:G,aoMap:se,lightMap:Ot,bumpMap:Vt,normalMap:Ft,displacementMap:x&&fe,emissiveMap:Bt,normalMapObjectSpace:Ft&&S.normalMapType===Wp,normalMapTangentSpace:Ft&&S.normalMapType===Xl,metalnessMap:le,roughnessMap:Ge,anisotropy:Ue,anisotropyMap:ct,clearcoat:B,clearcoatMap:Zt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:et,iridescenceMap:Wt,iridescenceThicknessMap:yt,sheen:ut,sheenColorMap:Pt,sheenRoughnessMap:$t,specularMap:Jt,specularColorMap:Et,specularIntensityMap:J,transmission:xt,transmissionMap:D,thicknessMap:rt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Er&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:ft,alphaHash:ot,combine:S.combine,mapUv:jt&&T(S.map.channel),aoMapUv:se&&T(S.aoMap.channel),lightMapUv:Ot&&T(S.lightMap.channel),bumpMapUv:Vt&&T(S.bumpMap.channel),normalMapUv:Ft&&T(S.normalMap.channel),displacementMapUv:fe&&T(S.displacementMap.channel),emissiveMapUv:Bt&&T(S.emissiveMap.channel),metalnessMapUv:le&&T(S.metalnessMap.channel),roughnessMapUv:Ge&&T(S.roughnessMap.channel),anisotropyMapUv:ct&&T(S.anisotropyMap.channel),clearcoatMapUv:Zt&&T(S.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&T(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&T(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&T(S.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&T(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&T(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&T(S.sheenRoughnessMap.channel),specularMapUv:Jt&&T(S.specularMap.channel),specularColorMapUv:Et&&T(S.specularColorMap.channel),specularIntensityMapUv:J&&T(S.specularIntensityMap.channel),transmissionMapUv:D&&T(S.transmissionMap.channel),thicknessMapUv:rt&&T(S.thicknessMap.channel),alphaMapUv:_t&&T(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ft||Ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(jt||_t),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ht,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&Me.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hi,flipSided:S.side===bi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qt.vertexUv1s=d.has(1),Qt.vertexUv2s=d.has(2),Qt.vertexUv3s=d.has(3),d.clear(),Qt}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(I(M,S),P(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function I(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function P(S,M){u.disableAll(),M.supportsVertexTextures&&u.enable(0),M.instancing&&u.enable(1),M.instancingColor&&u.enable(2),M.instancingMorph&&u.enable(3),M.matcap&&u.enable(4),M.envMap&&u.enable(5),M.normalMapObjectSpace&&u.enable(6),M.normalMapTangentSpace&&u.enable(7),M.clearcoat&&u.enable(8),M.iridescence&&u.enable(9),M.alphaTest&&u.enable(10),M.vertexColors&&u.enable(11),M.vertexAlphas&&u.enable(12),M.vertexUv1s&&u.enable(13),M.vertexUv2s&&u.enable(14),M.vertexUv3s&&u.enable(15),M.vertexTangents&&u.enable(16),M.anisotropy&&u.enable(17),M.alphaHash&&u.enable(18),M.batching&&u.enable(19),M.dispersion&&u.enable(20),M.batchingColor&&u.enable(21),M.gradientMap&&u.enable(22),S.push(u.mask),u.disableAll(),M.fog&&u.enable(0),M.useFog&&u.enable(1),M.flatShading&&u.enable(2),M.logarithmicDepthBuffer&&u.enable(3),M.reversedDepthBuffer&&u.enable(4),M.skinning&&u.enable(5),M.morphTargets&&u.enable(6),M.morphNormals&&u.enable(7),M.morphColors&&u.enable(8),M.premultipliedAlpha&&u.enable(9),M.shadowMapEnabled&&u.enable(10),M.doubleSided&&u.enable(11),M.flipSided&&u.enable(12),M.useDepthPacking&&u.enable(13),M.dithering&&u.enable(14),M.transmission&&u.enable(15),M.sheen&&u.enable(16),M.opaque&&u.enable(17),M.pointsUvs&&u.enable(18),M.decodeVideoTexture&&u.enable(19),M.decodeVideoTextureEmissive&&u.enable(20),M.alphaToCoverage&&u.enable(21),S.push(u.mask)}function w(S){let M=b[S.type],C;if(M){let z=mn[M];C=em.clone(z.uniforms)}else C=S.uniforms;return C}function O(S,M){let C;for(let z=0,Z=p.length;z<Z;z++){let F=p[z];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Lb(n,M,S,a),p.push(C)),C}function k(S){if(--S.usedTimes===0){let M=p.indexOf(S);p[M]=p[p.length-1],p.pop(),S.destroy()}}function U(S){h.remove(S)}function V(){h.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:O,releaseProgram:k,releaseShaderCache:U,programs:p,dispose:V}}function kb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let u=n.get(c);return u===void 0&&(u={},n.set(c,u)),u}function r(c){n.delete(c)}function s(c,u,h){n.get(c)[u]=h}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:s,dispose:a}}function Ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Em(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cm(){let n=[],t=0,e=[],r=[],s=[];function a(){t=0,e.length=0,r.length=0,s.length=0}function c(m,x,_,b,T,y){let g=n[t];return g===void 0?(g={id:m.id,object:m,geometry:x,material:_,groupOrder:b,renderOrder:m.renderOrder,z:T,group:y},n[t]=g):(g.id=m.id,g.object=m,g.geometry=x,g.material=_,g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=T,g.group=y),t++,g}function u(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.push(g):_.transparent===!0?s.push(g):e.push(g)}function h(m,x,_,b,T,y){let g=c(m,x,_,b,T,y);_.transmission>0?r.unshift(g):_.transparent===!0?s.unshift(g):e.unshift(g)}function d(m,x){e.length>1&&e.sort(m||Ob),r.length>1&&r.sort(x||Em),s.length>1&&s.sort(x||Em)}function p(){for(let m=t,x=n.length;m<x;m++){let _=n[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:r,transparent:s,init:a,push:u,unshift:h,finish:p,sort:d}}function Ub(){let n=new WeakMap;function t(r,s){let a=n.get(r),c;return a===void 0?(c=new Cm,n.set(r,[c])):s>=a.length?(c=new Cm,a.push(c)):c=a[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new ge};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function Fb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Bb=0;function zb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hb(n){let t=new Nb,e=Fb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new nt);let s=new nt,a=new Be,c=new Be;function u(d){let p=0,m=0,x=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let _=0,b=0,T=0,y=0,g=0,I=0,P=0,w=0,O=0,k=0,U=0;d.sort(zb);for(let S=0,M=d.length;S<M;S++){let C=d[S],z=C.color,Z=C.intensity,F=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)p+=z.r*Z,m+=z.g*Z,x+=z.b*Z;else if(C.isLightProbe){for(let N=0;N<9;N++)r.probe[N].addScaledVector(C.sh.coefficients[N],Z);U++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.directionalShadow[_]=G,r.directionalShadowMap[_]=W,r.directionalShadowMatrix[_]=C.shadow.matrix,I++}r.directional[_]=N,_++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(z).multiplyScalar(Z),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,r.spot[T]=N;let j=C.shadow;if(C.map&&(r.spotLightMap[O]=C.map,O++,j.updateMatrices(C),C.castShadow&&k++),r.spotLightMatrix[T]=j.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,r.spotShadow[T]=G,r.spotShadowMap[T]=W,w++}T++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(z).multiplyScalar(Z),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),r.rectArea[y]=N,y++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let j=C.shadow,G=e.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,r.pointShadow[b]=G,r.pointShadowMap[b]=W,r.pointShadowMatrix[b]=C.shadow.matrix,P++}r.point[b]=N,b++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(Z),N.groundColor.copy(C.groundColor).multiplyScalar(Z),r.hemi[g]=N,g++}}y>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=x;let V=r.hash;(V.directionalLength!==_||V.pointLength!==b||V.spotLength!==T||V.rectAreaLength!==y||V.hemiLength!==g||V.numDirectionalShadows!==I||V.numPointShadows!==P||V.numSpotShadows!==w||V.numSpotMaps!==O||V.numLightProbes!==U)&&(r.directional.length=_,r.spot.length=T,r.rectArea.length=y,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=w+O-k,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=U,V.directionalLength=_,V.pointLength=b,V.spotLength=T,V.rectAreaLength=y,V.hemiLength=g,V.numDirectionalShadows=I,V.numPointShadows=P,V.numSpotShadows=w,V.numSpotMaps=O,V.numLightProbes=U,r.version=Bb++)}function h(d,p){let m=0,x=0,_=0,b=0,T=0,y=p.matrixWorldInverse;for(let g=0,I=d.length;g<I;g++){let P=d[g];if(P.isDirectionalLight){let w=r.directional[m];w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),m++}else if(P.isSpotLight){let w=r.spot[_];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),_++}else if(P.isRectAreaLight){let w=r.rectArea[b];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),c.identity(),a.copy(P.matrixWorld),a.premultiply(y),c.extractRotation(a),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),b++}else if(P.isPointLight){let w=r.point[x];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){let w=r.hemi[T];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(y),T++}}}return{setup:u,setupView:h,state:r}}function Pm(n){let t=new Hb(n),e=[],r=[];function s(p){d.camera=p,e.length=0,r.length=0}function a(p){e.push(p)}function c(p){r.push(p)}function u(){t.setup(e)}function h(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:c}}function Vb(n){let t=new WeakMap;function e(s,a=0){let c=t.get(s),u;return c===void 0?(u=new Pm(n),t.set(s,[u])):a>=c.length?(u=new Pm(n),c.push(u)):u=c[a],u}function r(){t=new WeakMap}return{get:e,dispose:r}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`;function qb(n,t,e){let r=new yo,s=new ae,a=new ae,c=new Ze,u=new Ga({depthPacking:Gp}),h=new Wa,d={},p=e.maxTextureSize,m={[On]:bi,[bi]:On,[hi]:hi},x=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Gb,fragmentShader:Wb}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let b=new Ti;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ii(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let g=this.type;this.render=function(k,U,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Fn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=g!==fn&&this.type===fn,F=g===fn&&this.type!==fn;for(let W=0,N=k.length;W<N;W++){let j=k[W],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();if(s.multiply(tt),a.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/tt.x),s.x=a.x*tt.x,G.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/tt.y),s.y=a.y*tt.y,G.mapSize.y=a.y)),G.map===null||Z===!0||F===!0){let wt=this.type!==fn?{minFilter:Bi,magFilter:Bi}:{};G.map!==null&&G.map.dispose(),G.map=new dn(s.x,s.y,wt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let mt=G.getViewportCount();for(let wt=0;wt<mt;wt++){let Ct=G.getViewport(wt);c.set(a.x*Ct.x,a.y*Ct.y,a.x*Ct.z,a.y*Ct.w),z.viewport(c),G.updateMatrices(j,wt),r=G.getFrustum(),w(U,V,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===fn&&I(G,V),G.needsUpdate=!1}g=this.type,y.needsUpdate=!1,n.setRenderTarget(S,M,C)};function I(k,U){let V=t.update(T);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,_.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new dn(s.x,s.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(U,null,V,x,T,null),_.uniforms.shadow_pass.value=k.mapPass.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(U,null,V,_,T,null)}function P(k,U,V,S){let M=null,C=V.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(C!==void 0)M=C;else if(M=V.isPointLight===!0?h:u,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let z=M.uuid,Z=U.uuid,F=d[z];F===void 0&&(F={},d[z]=F);let W=F[Z];W===void 0&&(W=M.clone(),F[Z]=W,U.addEventListener("dispose",O)),M=W}if(M.visible=U.visible,M.wireframe=U.wireframe,S===fn?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:m[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=V}return M}function w(k,U,V,S,M){if(k.visible===!1)return;if(k.layers.test(U.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===fn)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,k.matrixWorld);let Z=t.update(k),F=k.material;if(Array.isArray(F)){let W=Z.groups;for(let N=0,j=W.length;N<j;N++){let G=W[N],tt=F[G.materialIndex];if(tt&&tt.visible){let mt=P(k,tt,S,M);k.onBeforeShadow(n,k,U,V,Z,mt,G),n.renderBufferDirect(V,null,Z,mt,k,G),k.onAfterShadow(n,k,U,V,Z,mt,G)}}}else if(F.visible){let W=P(k,F,S,M);k.onBeforeShadow(n,k,U,V,Z,W,null),n.renderBufferDirect(V,null,Z,W,k,null),k.onAfterShadow(n,k,U,V,Z,W,null)}}let z=k.children;for(let Z=0,F=z.length;Z<F;Z++)w(z[Z],U,V,S,M)}function O(k){k.target.removeEventListener("dispose",O);for(let V in d){let S=d[V],M=k.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Xb={[el]:il,[nl]:sl,[rl]:al,[Cr]:ol,[il]:el,[sl]:nl,[al]:rl,[ol]:Cr};function Zb(n,t){function e(){let D=!1,rt=new Ze,dt=null,_t=new Ze(0,0,0,0);return{setMask:function(ft){dt!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),dt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ot,vt,zt,Qt){Qt===!0&&(ft*=zt,ot*=zt,vt*=zt),rt.set(ft,ot,vt,zt),_t.equals(rt)===!1&&(n.clearColor(ft,ot,vt,zt),_t.copy(rt))},reset:function(){D=!1,dt=null,_t.set(-1,0,0,0)}}}function r(){let D=!1,rt=!1,dt=null,_t=null,ft=null;return{setReversed:function(ot){if(rt!==ot){let vt=t.get("EXT_clip_control");ot?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),rt=ot;let zt=ft;ft=null,this.setClear(zt)}},getReversed:function(){return rt},setTest:function(ot){ot?it(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){dt!==ot&&!D&&(n.depthMask(ot),dt=ot)},setFunc:function(ot){if(rt&&(ot=Xb[ot]),_t!==ot){switch(ot){case el:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=ot}},setLocked:function(ot){D=ot},setClear:function(ot){ft!==ot&&(rt&&(ot=1-ot),n.clearDepth(ot),ft=ot)},reset:function(){D=!1,dt=null,_t=null,ft=null,rt=!1}}}function s(){let D=!1,rt=null,dt=null,_t=null,ft=null,ot=null,vt=null,zt=null,Qt=null;return{setTest:function(ce){D||(ce?it(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(ce){rt!==ce&&!D&&(n.stencilMask(ce),rt=ce)},setFunc:function(ce,Ie,ti){(dt!==ce||_t!==Ie||ft!==ti)&&(n.stencilFunc(ce,Ie,ti),dt=ce,_t=Ie,ft=ti)},setOp:function(ce,Ie,ti){(ot!==ce||vt!==Ie||zt!==ti)&&(n.stencilOp(ce,Ie,ti),ot=ce,vt=Ie,zt=ti)},setLocked:function(ce){D=ce},setClear:function(ce){Qt!==ce&&(n.clearStencil(ce),Qt=ce)},reset:function(){D=!1,rt=null,dt=null,_t=null,ft=null,ot=null,vt=null,zt=null,Qt=null}}}let a=new e,c=new r,u=new s,h=new WeakMap,d=new WeakMap,p={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,U=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,j=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=j>=2);let tt=null,mt={},wt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),Dt=new Ze().fromArray(wt),St=new Ze().fromArray(Ct);function Xt(D,rt,dt,_t){let ft=new Uint8Array(4),ot=n.createTexture();n.bindTexture(D,ot),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<dt;vt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(rt+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ot}let X={};X[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),it(n.DEPTH_TEST),c.setFunc(Cr),Vt(!1),Ft(Eu),it(n.CULL_FACE),se(Fn);function it(D){p[D]!==!0&&(n.enable(D),p[D]=!0)}function ht(D){p[D]!==!1&&(n.disable(D),p[D]=!1)}function Mt(D,rt){return m[D]!==rt?(n.bindFramebuffer(D,rt),m[D]=rt,D===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function At(D,rt){let dt=_,_t=!1;if(D){dt=x.get(rt),dt===void 0&&(dt=[],x.set(rt,dt));let ft=D.textures;if(dt.length!==ft.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,vt=ft.length;ot<vt;ot++)dt[ot]=n.COLOR_ATTACHMENT0+ot;dt.length=ft.length,_t=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,_t=!0);_t&&n.drawBuffers(dt)}function jt(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let me={[er]:n.FUNC_ADD,[mp]:n.FUNC_SUBTRACT,[gp]:n.FUNC_REVERSE_SUBTRACT};me[xp]=n.MIN,me[_p]=n.MAX;let H={[vp]:n.ZERO,[yp]:n.ONE,[bp]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[wp]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[Ap]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Rp]:n.CONSTANT_ALPHA,[Lp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,rt,dt,_t,ft,ot,vt,zt,Qt,ce){if(D===Fn){T===!0&&(ht(n.BLEND),T=!1);return}if(T===!1&&(it(n.BLEND),T=!0),D!==pp){if(D!==y||ce!==S){if((g!==er||w!==er)&&(n.blendEquation(n.FUNC_ADD),g=er,w=er),ce)switch(D){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}I=null,P=null,O=null,k=null,U.set(0,0,0),V=0,y=D,S=ce}return}ft=ft||rt,ot=ot||dt,vt=vt||_t,(rt!==g||ft!==w)&&(n.blendEquationSeparate(me[rt],me[ft]),g=rt,w=ft),(dt!==I||_t!==P||ot!==O||vt!==k)&&(n.blendFuncSeparate(H[dt],H[_t],H[ot],H[vt]),I=dt,P=_t,O=ot,k=vt),(zt.equals(U)===!1||Qt!==V)&&(n.blendColor(zt.r,zt.g,zt.b,Qt),U.copy(zt),V=Qt),y=D,S=!1}function Ot(D,rt){D.side===hi?ht(n.CULL_FACE):it(n.CULL_FACE);let dt=D.side===bi;rt&&(dt=!dt),Vt(dt),D.blending===Er&&D.transparent===!1?se(Fn):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);let _t=D.stencilWrite;u.setTest(_t),_t&&(u.setMask(D.stencilWriteMask),u.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),u.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Ft(D){D!==hp?(it(n.CULL_FACE),D!==C&&(D===Eu?n.cullFace(n.BACK):D===dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),C=D}function fe(D){D!==z&&(N&&n.lineWidth(D),z=D)}function Bt(D,rt,dt){D?(it(n.POLYGON_OFFSET_FILL),(Z!==rt||F!==dt)&&(n.polygonOffset(rt,dt),Z=rt,F=dt)):ht(n.POLYGON_OFFSET_FILL)}function le(D){D?it(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Ge(D){D===void 0&&(D=n.TEXTURE0+W-1),tt!==D&&(n.activeTexture(D),tt=D)}function Ue(D,rt,dt){dt===void 0&&(tt===null?dt=n.TEXTURE0+W-1:dt=tt);let _t=mt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},mt[dt]=_t),(_t.type!==D||_t.texture!==rt)&&(tt!==dt&&(n.activeTexture(dt),tt=dt),n.bindTexture(D,rt||X[D]),_t.type=D,_t.texture=rt)}function B(){let D=mt[tt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){Dt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Dt.copy(D))}function $t(D){St.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function Jt(D,rt){let dt=d.get(rt);dt===void 0&&(dt=new WeakMap,d.set(rt,dt));let _t=dt.get(D);_t===void 0&&(_t=n.getUniformBlockIndex(rt,D.name),dt.set(D,_t))}function Et(D,rt){let _t=d.get(rt).get(D);h.get(rt)!==_t&&(n.uniformBlockBinding(rt,_t,D.__bindingPointIndex),h.set(rt,_t))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},tt=null,mt={},m={},x=new WeakMap,_=[],b=null,T=!1,y=null,g=null,I=null,P=null,w=null,O=null,k=null,U=new ge(0,0,0),V=0,S=!1,M=null,C=null,z=null,Z=null,F=null,Dt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:it,disable:ht,bindFramebuffer:Mt,drawBuffers:At,useProgram:jt,setBlending:se,setMaterial:Ot,setFlipSided:Vt,setCullFace:Ft,setLineWidth:fe,setPolygonOffset:Bt,setScissorTest:le,activeTexture:Ge,bindTexture:Ue,unbindTexture:B,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:Wt,texImage3D:yt,updateUBOMapping:Jt,uniformBlockBinding:Et,texStorage2D:Tt,texStorage3D:Gt,texSubImage2D:ut,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Zt,scissor:Pt,viewport:$t,reset:J}}function Yb(n,t,e,r,s,a,c){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ae,p=new WeakMap,m,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(B,E){return _?new OffscreenCanvas(B,E):ns("canvas")}function T(B,E,et){let ut=1,xt=Ue(B);if((xt.width>et||xt.height>et)&&(ut=et/Math.max(xt.width,xt.height)),ut<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ct=Math.floor(ut*xt.width),Zt=Math.floor(ut*xt.height);m===void 0&&(m=b(ct,Zt));let Tt=E?b(ct,Zt):m;return Tt.width=ct,Tt.height=Zt,Tt.getContext("2d").drawImage(B,0,0,ct,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ct+"x"+Zt+")."),Tt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),B;return B}function y(B){return B.generateMipmaps}function g(B){n.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(B,E,et,ut,xt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ct=E;if(E===n.RED&&(et===n.FLOAT&&(ct=n.R32F),et===n.HALF_FLOAT&&(ct=n.R16F),et===n.UNSIGNED_BYTE&&(ct=n.R8)),E===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.R8UI),et===n.UNSIGNED_SHORT&&(ct=n.R16UI),et===n.UNSIGNED_INT&&(ct=n.R32UI),et===n.BYTE&&(ct=n.R8I),et===n.SHORT&&(ct=n.R16I),et===n.INT&&(ct=n.R32I)),E===n.RG&&(et===n.FLOAT&&(ct=n.RG32F),et===n.HALF_FLOAT&&(ct=n.RG16F),et===n.UNSIGNED_BYTE&&(ct=n.RG8)),E===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RG8UI),et===n.UNSIGNED_SHORT&&(ct=n.RG16UI),et===n.UNSIGNED_INT&&(ct=n.RG32UI),et===n.BYTE&&(ct=n.RG8I),et===n.SHORT&&(ct=n.RG16I),et===n.INT&&(ct=n.RG32I)),E===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),et===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),et===n.UNSIGNED_INT&&(ct=n.RGB32UI),et===n.BYTE&&(ct=n.RGB8I),et===n.SHORT&&(ct=n.RGB16I),et===n.INT&&(ct=n.RGB32I)),E===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),et===n.UNSIGNED_INT&&(ct=n.RGBA32UI),et===n.BYTE&&(ct=n.RGBA8I),et===n.SHORT&&(ct=n.RGBA16I),et===n.INT&&(ct=n.RGBA32I)),E===n.RGB&&(et===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),E===n.RGBA){let Zt=xt?es:Me.getTransfer(ut);et===n.FLOAT&&(ct=n.RGBA32F),et===n.HALF_FLOAT&&(ct=n.RGBA16F),et===n.UNSIGNED_BYTE&&(ct=Zt===Ee?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(B,E){let et;return B?E===null||E===cr||E===To?et=n.DEPTH24_STENCIL8:E===pn?et=n.DEPTH32F_STENCIL8:E===Mo&&(et=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cr||E===To?et=n.DEPTH_COMPONENT24:E===pn?et=n.DEPTH_COMPONENT32F:E===Mo&&(et=n.DEPTH_COMPONENT16),et}function O(B,E){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==Bi&&B.minFilter!==$i?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function k(B){let E=B.target;E.removeEventListener("dispose",k),V(E),E.isVideoTexture&&p.delete(E)}function U(B){let E=B.target;E.removeEventListener("dispose",U),M(E)}function V(B){let E=r.get(B);if(E.__webglInit===void 0)return;let et=B.source,ut=x.get(et);if(ut){let xt=ut[E.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&S(B),Object.keys(ut).length===0&&x.delete(et)}r.remove(B)}function S(B){let E=r.get(B);n.deleteTexture(E.__webglTexture);let et=B.source,ut=x.get(et);delete ut[E.__cacheKey],c.memory.textures--}function M(B){let E=r.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),r.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let xt=0;xt<E.__webglFramebuffer[ut].length;xt++)n.deleteFramebuffer(E.__webglFramebuffer[ut][xt]);else n.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[ut]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=B.textures;for(let ut=0,xt=et.length;ut<xt;ut++){let ct=r.get(et[ut]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),c.memory.textures--),r.remove(et[ut])}r.remove(B)}let C=0;function z(){C=0}function Z(){let B=C;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),C+=1,B}function F(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function W(B,E){let et=r.get(B);if(B.isVideoTexture&&le(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let ut=B.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(et,B,E);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+E)}function N(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+E)}function j(B,E){let et=r.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){X(et,B,E);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+E)}function G(B,E){let et=r.get(B);if(B.version>0&&et.__version!==B.version){it(et,B,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+E)}let tt={[Oa]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},mt={[Bi]:n.NEAREST,[Hp]:n.NEAREST_MIPMAP_NEAREST,[Ts]:n.NEAREST_MIPMAP_LINEAR,[$i]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},wt={[qp]:n.NEVER,[jp]:n.ALWAYS,[Xp]:n.LESS,[Hu]:n.LEQUAL,[Zp]:n.EQUAL,[Kp]:n.GEQUAL,[Yp]:n.GREATER,[Jp]:n.NOTEQUAL};function Ct(B,E){if(E.type===pn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===$i||E.magFilter===hl||E.magFilter===Ts||E.magFilter===lr||E.minFilter===$i||E.minFilter===hl||E.minFilter===Ts||E.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,tt[E.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,tt[E.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,tt[E.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,mt[E.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,mt[E.minFilter]),E.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bi||E.minFilter!==Ts&&E.minFilter!==lr||E.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(B,E){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",k));let ut=E.source,xt=x.get(ut);xt===void 0&&(xt={},x.set(ut,xt));let ct=F(E);if(ct!==B.__cacheKey){xt[ct]===void 0&&(xt[ct]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,et=!0),xt[ct].usedTimes++;let Zt=xt[B.__cacheKey];Zt!==void 0&&(xt[B.__cacheKey].usedTimes--,Zt.usedTimes===0&&S(E)),B.__cacheKey=ct,B.__webglTexture=xt[ct].texture}return et}function St(B,E,et){return Math.floor(Math.floor(B/et)/E)}function Xt(B,E,et,ut){let ct=B.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,et,ut,E.data);else{ct.sort((yt,Pt)=>yt.start-Pt.start);let Zt=0;for(let yt=1;yt<ct.length;yt++){let Pt=ct[Zt],$t=ct[yt],Jt=Pt.start+Pt.count,Et=St($t.start,E.width,4),J=St(Pt.start,E.width,4);$t.start<=Jt+1&&Et===J&&St($t.start+$t.count-1,E.width,4)===Et?Pt.count=Math.max(Pt.count,$t.start+$t.count-Pt.start):(++Zt,ct[Zt]=$t)}ct.length=Zt+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let yt=0,Pt=ct.length;yt<Pt;yt++){let $t=ct[yt],Jt=Math.floor($t.start/4),Et=Math.ceil($t.count/4),J=Jt%E.width,D=Math.floor(Jt/E.width),rt=Et,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,J,D,rt,dt,et,ut,E.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Wt)}}function X(B,E,et){let ut=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=n.TEXTURE_3D);let xt=Dt(B,E),ct=E.source;e.bindTexture(ut,B.__webglTexture,n.TEXTURE0+et);let Zt=r.get(ct);if(ct.version!==Zt.__version||xt===!0){e.activeTexture(n.TEXTURE0+et);let Tt=Me.getPrimaries(Me.workingColorSpace),Gt=E.colorSpace===zn?null:Me.getPrimaries(E.colorSpace),Wt=E.colorSpace===zn||Tt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let yt=T(E.image,!1,s.maxTextureSize);yt=Ge(E,yt);let Pt=a.convert(E.format,E.colorSpace),$t=a.convert(E.type),Jt=P(E.internalFormat,Pt,$t,E.colorSpace,E.isVideoTexture);Ct(ut,E);let Et,J=E.mipmaps,D=E.isVideoTexture!==!0,rt=Zt.__version===void 0||xt===!0,dt=ct.dataReady,_t=O(E,yt);if(E.isDepthTexture)Jt=w(E.format===Ao,E.type),rt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Jt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Pt,$t,null));else if(E.isDataTexture)if(J.length>0){D&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let ft=0,ot=J.length;ft<ot;ft++)Et=J[ft],D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Pt,$t,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Jt,Et.width,Et.height,0,Pt,$t,Et.data);E.generateMipmaps=!1}else D?(rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,yt.width,yt.height),dt&&Xt(E,yt,Pt,$t)):e.texImage2D(n.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Pt,$t,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Jt,J[0].width,J[0].height,yt.depth);for(let ft=0,ot=J.length;ft<ot;ft++)if(Et=J[ft],E.format!==Vi)if(Pt!==null)if(D){if(dt)if(E.layerUpdates.size>0){let vt=Ju(Et.width,Et.height,E.format,E.type);for(let zt of E.layerUpdates){let Qt=Et.data.subarray(zt*vt/Et.data.BYTES_PER_ELEMENT,(zt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,zt,Et.width,Et.height,1,Pt,Qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,yt.depth,Pt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Jt,Et.width,Et.height,yt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,yt.depth,Pt,$t,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Jt,Et.width,Et.height,yt.depth,0,Pt,$t,Et.data)}else{D&&rt&&e.texStorage2D(n.TEXTURE_2D,_t,Jt,J[0].width,J[0].height);for(let ft=0,ot=J.length;ft<ot;ft++)Et=J[ft],E.format!==Vi?Pt!==null?D?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Pt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Jt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,Pt,$t,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Jt,Et.width,Et.height,0,Pt,$t,Et.data)}else if(E.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Jt,yt.width,yt.height,yt.depth),dt)if(E.layerUpdates.size>0){let ft=Ju(yt.width,yt.height,E.format,E.type);for(let ot of E.layerUpdates){let vt=yt.data.subarray(ot*ft/yt.data.BYTES_PER_ELEMENT,(ot+1)*ft/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,yt.width,yt.height,1,Pt,$t,vt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(E.isData3DTexture)D?(rt&&e.texStorage3D(n.TEXTURE_3D,_t,Jt,yt.width,yt.height,yt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(E.isFramebufferTexture){if(rt)if(D)e.texStorage2D(n.TEXTURE_2D,_t,Jt,yt.width,yt.height);else{let ft=yt.width,ot=yt.height;for(let vt=0;vt<_t;vt++)e.texImage2D(n.TEXTURE_2D,vt,Jt,ft,ot,0,Pt,$t,null),ft>>=1,ot>>=1}}else if(J.length>0){if(D&&rt){let ft=Ue(J[0]);e.texStorage2D(n.TEXTURE_2D,_t,Jt,ft.width,ft.height)}for(let ft=0,ot=J.length;ft<ot;ft++)Et=J[ft],D?dt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Pt,$t,Et):e.texImage2D(n.TEXTURE_2D,ft,Jt,Pt,$t,Et);E.generateMipmaps=!1}else if(D){if(rt){let ft=Ue(yt);e.texStorage2D(n.TEXTURE_2D,_t,Jt,ft.width,ft.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,$t,yt)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Pt,$t,yt);y(E)&&g(ut),Zt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function it(B,E,et){if(E.image.length!==6)return;let ut=Dt(B,E),xt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+et);let ct=r.get(xt);if(xt.version!==ct.__version||ut===!0){e.activeTexture(n.TEXTURE0+et);let Zt=Me.getPrimaries(Me.workingColorSpace),Tt=E.colorSpace===zn?null:Me.getPrimaries(E.colorSpace),Gt=E.colorSpace===zn||Zt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let ot=0;ot<6;ot++)!Wt&&!yt?Pt[ot]=T(E.image[ot],!0,s.maxCubemapSize):Pt[ot]=yt?E.image[ot].image:E.image[ot],Pt[ot]=Ge(E,Pt[ot]);let $t=Pt[0],Jt=a.convert(E.format,E.colorSpace),Et=a.convert(E.type),J=P(E.internalFormat,Jt,Et,E.colorSpace),D=E.isVideoTexture!==!0,rt=ct.__version===void 0||ut===!0,dt=xt.dataReady,_t=O(E,$t);Ct(n.TEXTURE_CUBE_MAP,E);let ft;if(Wt){D&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,J,$t.width,$t.height);for(let ot=0;ot<6;ot++){ft=Pt[ot].mipmaps;for(let vt=0;vt<ft.length;vt++){let zt=ft[vt];E.format!==Vi?Jt!==null?D?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,zt.width,zt.height,Jt,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,J,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,zt.width,zt.height,Jt,Et,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,J,zt.width,zt.height,0,Jt,Et,zt.data)}}}else{if(ft=E.mipmaps,D&&rt){ft.length>0&&_t++;let ot=Ue(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,J,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(yt){D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Pt[ot].width,Pt[ot].height,Jt,Et,Pt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,J,Pt[ot].width,Pt[ot].height,0,Jt,Et,Pt[ot].data);for(let vt=0;vt<ft.length;vt++){let Qt=ft[vt].image[ot].image;D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Qt.width,Qt.height,Jt,Et,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,J,Qt.width,Qt.height,0,Jt,Et,Qt.data)}}else{D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Jt,Et,Pt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,J,Jt,Et,Pt[ot]);for(let vt=0;vt<ft.length;vt++){let zt=ft[vt];D?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Jt,Et,zt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,J,Jt,Et,zt.image[ot])}}}y(E)&&g(n.TEXTURE_CUBE_MAP),ct.__version=xt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function ht(B,E,et,ut,xt,ct){let Zt=a.convert(et.format,et.colorSpace),Tt=a.convert(et.type),Gt=P(et.internalFormat,Zt,Tt,et.colorSpace),Wt=r.get(E),yt=r.get(et);if(yt.__renderTarget=E,!Wt.__hasExternalTextures){let Pt=Math.max(1,E.width>>ct),$t=Math.max(1,E.height>>ct);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,ct,Gt,Pt,$t,E.depth,0,Zt,Tt,null):e.texImage2D(xt,ct,Gt,Pt,$t,0,Zt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Bt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,xt,yt.__webglTexture,0,fe(E)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,xt,yt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(B,E,et){if(n.bindRenderbuffer(n.RENDERBUFFER,B),E.depthBuffer){let ut=E.depthTexture,xt=ut&&ut.isDepthTexture?ut.type:null,ct=w(E.stencilBuffer,xt),Zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=fe(E);Bt(E)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ct,E.width,E.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ct,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ct,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,B)}else{let ut=E.textures;for(let xt=0;xt<ut.length;xt++){let ct=ut[xt],Zt=a.convert(ct.format,ct.colorSpace),Tt=a.convert(ct.type),Gt=P(ct.internalFormat,Zt,Tt,ct.colorSpace),Wt=fe(E);et&&Bt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Gt,E.width,E.height):Bt(E)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,Gt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=r.get(E.depthTexture);ut.__renderTarget=E,(!ut.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let xt=ut.__webglTexture,ct=fe(E);if(E.depthTexture.format===ho)Bt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xt,0);else if(E.depthTexture.format===Ao)Bt(E)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function jt(B){let E=r.get(B),et=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let ut=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let xt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",xt)};ut.addEventListener("dispose",xt),E.__depthDisposeCallback=xt}E.__boundDepthTexture=ut}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let ut=B.texture.mipmaps;ut&&ut.length>0?At(E.__webglFramebuffer[0],B):At(E.__webglFramebuffer,B)}else if(et){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=n.createRenderbuffer(),Mt(E.__webglDepthbuffer[ut],B,!1);else{let xt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ct)}}else{let ut=B.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Mt(E.__webglDepthbuffer,B,!1);else{let xt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(B,E,et){let ut=r.get(B);E!==void 0&&ht(ut.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&jt(B)}function H(B){let E=B.texture,et=r.get(B),ut=r.get(E);B.addEventListener("dispose",U);let xt=B.textures,ct=B.isWebGLCubeRenderTarget===!0,Zt=xt.length>1;if(Zt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=E.version,c.memory.textures++),ct){et.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Tt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)et.__webglFramebuffer[Tt][Gt]=n.createFramebuffer()}else et.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)et.__webglFramebuffer[Tt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=r.get(xt[Tt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),c.memory.textures++)}if(B.samples>0&&Bt(B)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Tt=0;Tt<xt.length;Tt++){let Gt=xt[Tt];et.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt]);let Wt=a.convert(Gt.format,Gt.colorSpace),yt=a.convert(Gt.type),Pt=P(Gt.internalFormat,Wt,yt,Gt.colorSpace,B.isXRRenderTarget===!0),$t=fe(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Pt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,et.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ht(et.__webglFramebuffer[Tt][Gt],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Gt);else ht(et.__webglFramebuffer[Tt],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);y(E)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Tt=0,Gt=xt.length;Tt<Gt;Tt++){let Wt=xt[Tt],yt=r.get(Wt),Pt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Pt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,yt.__webglTexture),Ct(Pt,Wt),ht(et.__webglFramebuffer,B,Wt,n.COLOR_ATTACHMENT0+Tt,Pt,0),y(Wt)&&g(Pt)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ut.__webglTexture),Ct(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)ht(et.__webglFramebuffer[Gt],B,E,n.COLOR_ATTACHMENT0,Tt,Gt);else ht(et.__webglFramebuffer,B,E,n.COLOR_ATTACHMENT0,Tt,0);y(E)&&g(Tt),e.unbindTexture()}B.depthBuffer&&jt(B)}function se(B){let E=B.textures;for(let et=0,ut=E.length;et<ut;et++){let xt=E[et];if(y(xt)){let ct=I(B),Zt=r.get(xt).__webglTexture;e.bindTexture(ct,Zt),g(ct),e.unbindTexture()}}}let Ot=[],Vt=[];function Ft(B){if(B.samples>0){if(Bt(B)===!1){let E=B.textures,et=B.width,ut=B.height,xt=n.COLOR_BUFFER_BIT,ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=r.get(B),Tt=E.length>1;if(Tt)for(let Wt=0;Wt<E.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Gt=B.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,et,ut,0,0,et,ut,xt,n.NEAREST),h===!0&&(Ot.length=0,Vt.length=0,Ot.push(n.COLOR_ATTACHMENT0+Wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ot.push(ct),Vt.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Wt=0;Wt<E.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let yt=r.get(E[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&h){let E=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function fe(B){return Math.min(s.maxSamples,B.samples)}function Bt(B){let E=r.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(B){let E=c.render.frame;p.get(B)!==E&&(p.set(B,E),B.update())}function Ge(B,E){let et=B.colorSpace,ut=B.format,xt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Pr&&et!==zn&&(Me.getTransfer(et)===Ee?(ut!==Vi||xt!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function Ue(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(d.width=B.naturalWidth||B.width,d.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(d.width=B.displayWidth,d.height=B.displayHeight):(d.width=B.width,d.height=B.height),d}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=me,this.setupRenderTarget=H,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Bt}function Jb(n,t){function e(r,s=zn){let a,c=Me.getTransfer(s);if(r===tn)return n.UNSIGNED_BYTE;if(r===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Du)return n.BYTE;if(r===ku)return n.SHORT;if(r===Mo)return n.UNSIGNED_SHORT;if(r===dl)return n.INT;if(r===cr)return n.UNSIGNED_INT;if(r===pn)return n.FLOAT;if(r===So)return n.HALF_FLOAT;if(r===Nu)return n.ALPHA;if(r===Fu)return n.RGB;if(r===Vi)return n.RGBA;if(r===ho)return n.DEPTH_COMPONENT;if(r===Ao)return n.DEPTH_STENCIL;if(r===Bu)return n.RED;if(r===ml)return n.RED_INTEGER;if(r===zu)return n.RG;if(r===gl)return n.RG_INTEGER;if(r===xl)return n.RGBA_INTEGER;if(r===As||r===Es||r===Cs||r===Ps)if(c===Ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===As)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Es)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ps)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===As)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Es)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ps)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_l||r===vl||r===yl||r===bl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===_l)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wl||r===Ml||r===Sl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===wl||r===Ml)return c===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Sl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tl||r===Al||r===El||r===Cl||r===Pl||r===Rl||r===Ll||r===Il||r===Dl||r===kl||r===Ol||r===Ul||r===Nl||r===Fl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Tl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Al)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===El)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ll)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Il)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ol)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ul)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fl)return c===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bl||r===zl||r===Hl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Bl)return c===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vl||r===Gl||r===Wl||r===ql)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Vl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ql)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===To?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}var Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jb=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new Qi({vertexShader:Kb,fragmentShader:jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new Ir(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends hn{constructor(t,e){super();let r=this,s=null,a=1,c=null,u="local-floor",h=1,d=null,p=null,m=null,x=null,_=null,b=null,T=typeof XRWebGLBinding<"u",y=new lh,g={},I=e.getContextAttributes(),P=null,w=null,O=[],k=[],U=new ae,V=null,S=new Mi;S.viewport=new Ze;let M=new Mi;M.viewport=new Ze;let C=[S,M],z=new tl,Z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=O[X];return it===void 0&&(it=new vo,O[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=O[X];return it===void 0&&(it=new vo,O[X]=it),it.getGripSpace()},this.getHand=function(X){let it=O[X];return it===void 0&&(it=new vo,O[X]=it),it.getHandSpace()};function W(X){let it=k.indexOf(X.inputSource);if(it===-1)return;let ht=O[it];ht!==void 0&&(ht.update(X.inputSource,X.frame,d||c),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",j);for(let X=0;X<O.length;X++){let it=k[X];it!==null&&(k[X]=null,O[X].disconnect(it))}Z=null,F=null,y.reset();for(let X in g)delete g[X];t.setRenderTarget(P),_=null,x=null,m=null,s=null,w=null,Xt.stop(),r.isPresenting=!1,t.setPixelRatio(V),t.setSize(U.width,U.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",N),s.addEventListener("inputsourceschange",j),I.xrCompatible!==!0&&await e.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(U),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Mt=null,At=null;I.depth&&(At=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=I.stencil?Ao:ho,Mt=I.stencil?To:cr);let jt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:a};m=this.getBinding(),x=m.createProjectionLayer(jt),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),w=new dn(x.textureWidth,x.textureHeight,{format:Vi,type:tn,depthTexture:new ds(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{let ht={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new dn(_.framebufferWidth,_.framebufferHeight,{format:Vi,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(h),d=null,c=await s.requestReferenceSpace(u),Xt.setContext(s),Xt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(X){for(let it=0;it<X.removed.length;it++){let ht=X.removed[it],Mt=k.indexOf(ht);Mt>=0&&(k[Mt]=null,O[Mt].disconnect(ht))}for(let it=0;it<X.added.length;it++){let ht=X.added[it],Mt=k.indexOf(ht);if(Mt===-1){for(let jt=0;jt<O.length;jt++)if(jt>=k.length){k.push(ht),Mt=jt;break}else if(k[jt]===null){k[jt]=ht,Mt=jt;break}if(Mt===-1)break}let At=O[Mt];At&&At.connect(ht)}}let G=new nt,tt=new nt;function mt(X,it,ht){G.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);let Mt=G.distanceTo(tt),At=it.projectionMatrix.elements,jt=ht.projectionMatrix.elements,me=At[14]/(At[10]-1),H=At[14]/(At[10]+1),se=(At[9]+1)/At[5],Ot=(At[9]-1)/At[5],Vt=(At[8]-1)/At[0],Ft=(jt[8]+1)/jt[0],fe=me*Vt,Bt=me*Ft,le=Mt/(-Vt+Ft),Ge=le*-Vt;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ge),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),At[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ue=me+le,B=H+le,E=fe-Ge,et=Bt+(Mt-Ge),ut=se*H/B*Ue,xt=Ot*H/B*Ue;X.projectionMatrix.makePerspective(E,et,ut,xt,Ue,B),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,ht=X.far;y.texture!==null&&(y.depthNear>0&&(it=y.depthNear),y.depthFar>0&&(ht=y.depthFar)),z.near=M.near=S.near=it,z.far=M.far=S.far=ht,(Z!==z.near||F!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),Z=z.near,F=z.far),z.layers.mask=X.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let Mt=X.parent,At=z.cameras;wt(z,Mt);for(let jt=0;jt<At.length;jt++)wt(At[jt],Mt);At.length===2?mt(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Ct(X,z,Mt)};function Ct(X,it,ht){ht===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=fo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(x===null&&_===null))return h},this.setFoveation=function(X){h=X,x!==null&&(x.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(X){return g[X]};let Dt=null;function St(X,it){if(p=it.getViewerPose(d||c),b=it,p!==null){let ht=p.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let Mt=!1;ht.length!==z.cameras.length&&(z.cameras.length=0,Mt=!0);for(let H=0;H<ht.length;H++){let se=ht[H],Ot=null;if(_!==null)Ot=_.getViewport(se);else{let Ft=m.getViewSubImage(x,se);Ot=Ft.viewport,H===0&&(t.setRenderTargetTextures(w,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(w))}let Vt=C[H];Vt===void 0&&(Vt=new Mi,Vt.layers.enable(H),Vt.viewport=new Ze,C[H]=Vt),Vt.matrix.fromArray(se.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(se.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),H===0&&(z.matrix.copy(Vt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Mt===!0&&z.cameras.push(Vt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=r.getBinding();let H=m.getDepthInformation(ht[0]);H&&H.isValid&&H.texture&&y.init(H,s.renderState)}if(At&&At.includes("camera-access")&&T){t.state.unbindTexture(),m=r.getBinding();for(let H=0;H<ht.length;H++){let se=ht[H].camera;if(se){let Ot=g[se];Ot||(Ot=new fs,g[se]=Ot);let Vt=m.getCameraImage(se);Ot.sourceTexture=Vt}}}}for(let ht=0;ht<O.length;ht++){let Mt=k[ht],At=O[ht];Mt!==null&&At!==void 0&&At.update(Mt,it,d||c)}Dt&&Dt(X,it),it.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:it}),b=null}let Xt=new Rm;Xt.setAnimationLoop(St),this.setAnimationLoop=function(X){Dt=X},this.dispose=function(){}}},Br=new Hi,$b=new Be;function Qb(n,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,Xu(n)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,I,P,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(y,g):g.isMeshToonMaterial?(a(y,g),m(y,g)):g.isMeshPhongMaterial?(a(y,g),p(y,g)):g.isMeshStandardMaterial?(a(y,g),x(y,g),g.isMeshPhysicalMaterial&&_(y,g,w)):g.isMeshMatcapMaterial?(a(y,g),b(y,g)):g.isMeshDepthMaterial?a(y,g):g.isMeshDistanceMaterial?(a(y,g),T(y,g)):g.isMeshNormalMaterial?a(y,g):g.isLineBasicMaterial?(c(y,g),g.isLineDashedMaterial&&u(y,g)):g.isPointsMaterial?h(y,g,I,P):g.isSpriteMaterial?d(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===bi&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===bi&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let I=t.get(g),P=I.envMap,w=I.envMapRotation;P&&(y.envMap.value=P,Br.copy(w),Br.x*=-1,Br.y*=-1,Br.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),y.envMapRotation.value.setFromMatrix4($b.makeRotationFromEuler(Br)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function u(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function h(y,g,I,P){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*I,y.scale.value=P*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,I){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){let I=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:s}}function t1(n,t,e,r){let s={},a={},c=[],u=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,P){let w=P.program;r.uniformBlockBinding(I,w)}function d(I,P){let w=s[I.id];w===void 0&&(b(I),w=p(I),s[I.id]=w,I.addEventListener("dispose",y));let O=P.program;r.updateUBOMapping(I,O);let k=t.render.frame;a[I.id]!==k&&(x(I),a[I.id]=k)}function p(I){let P=m();I.__bindingPointIndex=P;let w=n.createBuffer(),O=I.__size,k=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,O,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,w),w}function m(){for(let I=0;I<u;I++)if(c.indexOf(I)===-1)return c.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){let P=s[I.id],w=I.uniforms,O=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let k=0,U=w.length;k<U;k++){let V=Array.isArray(w[k])?w[k]:[w[k]];for(let S=0,M=V.length;S<M;S++){let C=V[S];if(_(C,k,S,O)===!0){let z=C.__offset,Z=Array.isArray(C.value)?C.value:[C.value],F=0;for(let W=0;W<Z.length;W++){let N=Z[W],j=T(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,z+F,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(I,P,w,O){let k=I.value,U=P+"_"+w;if(O[U]===void 0)return typeof k=="number"||typeof k=="boolean"?O[U]=k:O[U]=k.clone(),!0;{let V=O[U];if(typeof k=="number"||typeof k=="boolean"){if(V!==k)return O[U]=k,!0}else if(V.equals(k)===!1)return V.copy(k),!0}return!1}function b(I){let P=I.uniforms,w=0,O=16;for(let U=0,V=P.length;U<V;U++){let S=Array.isArray(P[U])?P[U]:[P[U]];for(let M=0,C=S.length;M<C;M++){let z=S[M],Z=Array.isArray(z.value)?z.value:[z.value];for(let F=0,W=Z.length;F<W;F++){let N=Z[F],j=T(N),G=w%O,tt=G%j.boundary,mt=G+tt;w+=tt,mt!==0&&O-mt<j.storage&&(w+=O-mt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=j.storage}}}let k=w%O;return k>0&&(w+=O-k),I.__size=w,I.__cache={},this}function T(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function y(I){let P=I.target;P.removeEventListener("dispose",y);let w=c.indexOf(P.__bindingPointIndex);c.splice(w,1),n.deleteBuffer(s[P.id]),delete s[P.id],delete a[P.id]}function g(){for(let I in s)n.deleteBuffer(s[I]);c=[],s={},a={}}return{bind:h,update:d,dispose:g}}var jl=class{constructor(t={}){let{canvas:e=$p(),context:r=null,depth:s=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=c;let b=new Uint32Array(4),T=new Int32Array(4),y=null,g=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1;this._outputColorSpace=yi;let k=0,U=0,V=null,S=-1,M=null,C=new Ze,z=new Ze,Z=null,F=new ge(0),W=0,N=e.width,j=e.height,G=1,tt=null,mt=null,wt=new Ze(0,0,N,j),Ct=new Ze(0,0,N,j),Dt=!1,St=new yo,Xt=!1,X=!1,it=new Be,ht=new nt,Mt=new Ze,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function me(){return V===null?G:1}let H=r;function se(R,Y){return e.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ft,!1),H===null){let Y="webgl2";if(H=se(Y,R),H===null)throw se(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ot,Vt,Ft,fe,Bt,le,Ge,Ue,B,E,et,ut,xt,ct,Zt,Tt,Gt,Wt,yt,Pt,$t,Jt,Et,J;function D(){Ot=new _y(H),Ot.init(),Jt=new Jb(H,Ot),Vt=new hy(H,Ot,t,Jt),Ft=new Zb(H,Ot),Vt.reversedDepthBuffer&&x&&Ft.buffers.depth.setReversed(!0),fe=new by(H),Bt=new kb,le=new Yb(H,Ot,Ft,Bt,Vt,Jt,fe),Ge=new fy(w),Ue=new xy(w),B=new E_(H),Et=new cy(H,B),E=new vy(H,B,fe,Et),et=new My(H,E,B,fe),yt=new wy(H,Vt,le),Tt=new dy(Bt),ut=new Db(w,Ge,Ue,Ot,Vt,Et,Tt),xt=new Qb(w,Bt),ct=new Ub,Zt=new Vb(Ot),Wt=new ly(w,Ge,Ue,Ft,et,_,h),Gt=new qb(w,et,Vt),J=new t1(H,fe,Vt,Ft),Pt=new uy(H,Ot,fe),$t=new yy(H,Ot,fe),fe.programs=ut.programs,w.capabilities=Vt,w.extensions=Ot,w.properties=Bt,w.renderLists=ct,w.shadowMap=Gt,w.state=Ft,w.info=fe}D();let rt=new ch(w,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(N,j,!1))},this.getSize=function(R){return R.set(N,j)},this.setSize=function(R,Y,at=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,j=Y,e.width=Math.floor(R*G),e.height=Math.floor(Y*G),at===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(N*G,j*G).floor()},this.setDrawingBufferSize=function(R,Y,at){N=R,j=Y,G=at,e.width=Math.floor(R*at),e.height=Math.floor(Y*at),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(wt)},this.setViewport=function(R,Y,at,lt){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,Y,at,lt),Ft.viewport(C.copy(wt).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,Y,at,lt){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,Y,at,lt),Ft.scissor(z.copy(Ct).multiplyScalar(G).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){Ft.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){mt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,at=!0){let lt=0;if(R){let K=!1;if(V!==null){let bt=V.texture.format;K=bt===xl||bt===gl||bt===ml}if(K){let bt=V.texture.type,It=bt===tn||bt===cr||bt===Mo||bt===To||bt===fl||bt===pl,Ht=Wt.getClearColor(),kt=Wt.getClearAlpha(),ie=Ht.r,re=Ht.g,Kt=Ht.b;It?(b[0]=ie,b[1]=re,b[2]=Kt,b[3]=kt,H.clearBufferuiv(H.COLOR,0,b)):(T[0]=ie,T[1]=re,T[2]=Kt,T[3]=kt,H.clearBufferiv(H.COLOR,0,T))}else lt|=H.COLOR_BUFFER_BIT}Y&&(lt|=H.DEPTH_BUFFER_BIT),at&&(lt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Wt.dispose(),ct.dispose(),Zt.dispose(),Bt.dispose(),Ge.dispose(),Ue.dispose(),et.dispose(),Et.dispose(),J.dispose(),ut.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ti),rt.removeEventListener("sessionend",on),We.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let R=fe.autoReset,Y=Gt.enabled,at=Gt.autoUpdate,lt=Gt.needsUpdate,K=Gt.type;D(),fe.autoReset=R,Gt.enabled=Y,Gt.autoUpdate=at,Gt.needsUpdate=lt,Gt.type=K}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){let Y=R.target;Y.removeEventListener("dispose",ot),vt(Y)}function vt(R){zt(R),Bt.remove(R)}function zt(R){let Y=Bt.get(R).programs;Y!==void 0&&(Y.forEach(function(at){ut.releaseProgram(at)}),R.isShaderMaterial&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,at,lt,K,bt){Y===null&&(Y=At);let It=K.isMesh&&K.matrixWorld.determinant()<0,Ht=Js(R,Y,at,lt,K);Ft.setMaterial(lt,It);let kt=at.index,ie=1;if(lt.wireframe===!0){if(kt=E.getWireframeAttribute(at),kt===void 0)return;ie=2}let re=at.drawRange,Kt=at.attributes.position,Nt=re.start*ie,ne=(re.start+re.count)*ie;bt!==null&&(Nt=Math.max(Nt,bt.start*ie),ne=Math.min(ne,(bt.start+bt.count)*ie)),kt!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,kt.count)):Kt!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,Kt.count));let Le=ne-Nt;if(Le<0||Le===1/0)return;Et.setup(K,lt,Ht,at,kt);let Se,ve=Pt;if(kt!==null&&(Se=B.get(kt),ve=$t,ve.setIndex(Se)),K.isMesh)lt.wireframe===!0?(Ft.setLineWidth(lt.wireframeLinewidth*me()),ve.setMode(H.LINES)):ve.setMode(H.TRIANGLES);else if(K.isLine){let te=lt.linewidth;te===void 0&&(te=1),Ft.setLineWidth(te*me()),K.isLineSegments?ve.setMode(H.LINES):K.isLineLoop?ve.setMode(H.LINE_LOOP):ve.setMode(H.LINE_STRIP)}else K.isPoints?ve.setMode(H.POINTS):K.isSprite&&ve.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let te=K._multiDrawStarts,qt=K._multiDrawCounts,ee=K._multiDrawCount,ci=kt?B.get(kt).bytesPerElement:1,Wi=Bt.get(lt).currentProgram.getUniforms();for(let De=0;De<ee;De++)Wi.setValue(H,"_gl_DrawID",De),ve.render(te[De]/ci,qt[De])}else if(K.isInstancedMesh)ve.renderInstances(Nt,Le,K.count);else if(at.isInstancedBufferGeometry){let te=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,qt=Math.min(at.instanceCount,te);ve.renderInstances(Nt,Le,qt)}else ve.render(Nt,Le)};function Qt(R,Y,at){R.transparent===!0&&R.side===hi&&R.forceSinglePass===!1?(R.side=bi,R.needsUpdate=!0,Je(R,Y,at),R.side=On,R.needsUpdate=!0,Je(R,Y,at),R.side=hi):Je(R,Y,at)}this.compile=function(R,Y,at=null){at===null&&(at=R),g=Zt.get(at),g.init(Y),P.push(g),at.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),R!==at&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let lt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let Ht=bt[It];Qt(Ht,at,K),lt.add(Ht)}else Qt(bt,at,K),lt.add(bt)}),g=P.pop(),lt},this.compileAsync=function(R,Y,at=null){let lt=this.compile(R,Y,at);return new Promise(K=>{function bt(){if(lt.forEach(function(It){Bt.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){K(R);return}setTimeout(bt,10)}Ot.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ce=null;function Ie(R){ce&&ce(R)}function ti(){We.stop()}function on(){We.start()}let We=new Rm;We.setAnimationLoop(Ie),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(R){ce=R,rt.setAnimationLoop(R),R===null?We.stop():We.start()},rt.addEventListener("sessionstart",ti),rt.addEventListener("sessionend",on),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Y,V),g=Zt.get(R,P.length),g.init(Y),P.push(g),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),St.setFromProjectionMatrix(it,ji,Y.reversedDepth),X=this.localClippingEnabled,Xt=Tt.init(this.clippingPlanes,X),y=ct.get(R,I.length),y.init(),I.push(y),rt.enabled===!0&&rt.isPresenting===!0){let bt=w.xr.getDepthSensingMesh();bt!==null&&Yt(bt,Y,-1/0,w.sortObjects)}Yt(R,Y,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(tt,mt),jt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,jt&&Wt.addToRenderList(y,R),this.info.render.frame++,Xt===!0&&Tt.beginShadows();let at=g.state.shadowsArray;Gt.render(at,R,Y),Xt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=y.opaque,K=y.transmissive;if(g.setupLights(),Y.isArrayCamera){let bt=Y.cameras;if(K.length>0)for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];Gn(lt,K,R,kt)}jt&&Wt.render(R);for(let It=0,Ht=bt.length;It<Ht;It++){let kt=bt[It];pr(y,R,kt,kt.viewport)}}else K.length>0&&Gn(lt,K,R,Y),jt&&Wt.render(R),pr(y,R,Y);V!==null&&U===0&&(le.updateMultisampleRenderTarget(V),le.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(w,R,Y),Et.resetDefaultState(),S=-1,M=null,P.pop(),P.length>0?(g=P[P.length-1],Xt===!0&&Tt.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function Yt(R,Y,at,lt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||St.intersectsSprite(R)){lt&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let It=et.update(R),Ht=R.material;Ht.visible&&y.push(R,It,Ht,at,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||St.intersectsObject(R))){let It=et.update(R),Ht=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Mt.copy(It.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Ht)){let kt=It.groups;for(let ie=0,re=kt.length;ie<re;ie++){let Kt=kt[ie],Nt=Ht[Kt.materialIndex];Nt&&Nt.visible&&y.push(R,It,Nt,at,Mt.z,Kt)}}else Ht.visible&&y.push(R,It,Ht,at,Mt.z,null)}}let bt=R.children;for(let It=0,Ht=bt.length;It<Ht;It++)Yt(bt[It],Y,at,lt)}function pr(R,Y,at,lt){let K=R.opaque,bt=R.transmissive,It=R.transparent;g.setupLightsView(at),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,at),lt&&Ft.viewport(C.copy(lt)),K.length>0&&sn(K,Y,at),bt.length>0&&sn(bt,Y,at),It.length>0&&sn(It,Y,at),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Gn(R,Y,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[lt.id]===void 0&&(g.state.transmissionRenderTarget[lt.id]=new dn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?So:tn,minFilter:lr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let bt=g.state.transmissionRenderTarget[lt.id],It=lt.viewport||C;bt.setSize(It.z*w.transmissionResolutionScale,It.w*w.transmissionResolutionScale);let Ht=w.getRenderTarget(),kt=w.getActiveCubeFace(),ie=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(F),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),jt&&Wt.render(at);let re=w.toneMapping;w.toneMapping=Bn;let Kt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),g.setupLightsView(lt),Xt===!0&&Tt.setGlobalState(w.clippingPlanes,lt),sn(R,at,lt),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ne=0,Le=Y.length;ne<Le;ne++){let Se=Y[ne],ve=Se.object,te=Se.geometry,qt=Se.material,ee=Se.group;if(qt.side===hi&&ve.layers.test(lt.layers)){let ci=qt.side;qt.side=bi,qt.needsUpdate=!0,Wn(ve,at,lt,te,qt,ee),qt.side=ci,qt.needsUpdate=!0,Nt=!0}}Nt===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}w.setRenderTarget(Ht,kt,ie),w.setClearColor(F,W),Kt!==void 0&&(lt.viewport=Kt),w.toneMapping=re}function sn(R,Y,at){let lt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,bt=R.length;K<bt;K++){let It=R[K],Ht=It.object,kt=It.geometry,ie=It.group,re=It.material;re.allowOverride===!0&&lt!==null&&(re=lt),Ht.layers.test(at.layers)&&Wn(Ht,Y,at,kt,re,ie)}}function Wn(R,Y,at,lt,K,bt){R.onBeforeRender(w,Y,at,lt,K,bt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(w,Y,at,lt,R,bt),K.transparent===!0&&K.side===hi&&K.forceSinglePass===!1?(K.side=bi,K.needsUpdate=!0,w.renderBufferDirect(at,Y,lt,K,R,bt),K.side=On,K.needsUpdate=!0,w.renderBufferDirect(at,Y,lt,K,R,bt),K.side=hi):w.renderBufferDirect(at,Y,lt,K,R,bt),R.onAfterRender(w,Y,at,lt,K,bt)}function Je(R,Y,at){Y.isScene!==!0&&(Y=At);let lt=Bt.get(R),K=g.state.lights,bt=g.state.shadowsArray,It=K.state.version,Ht=ut.getParameters(R,K.state,bt,Y,at),kt=ut.getProgramCacheKey(Ht),ie=lt.programs;lt.environment=R.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(R.isMeshStandardMaterial?Ue:Ge).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",ot),ie=new Map,lt.programs=ie);let re=ie.get(kt);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===It)return Ci(R,Ht),re}else Ht.uniforms=ut.getUniforms(R),R.onBeforeCompile(Ht,w),re=ut.acquireProgram(Ht,kt),ie.set(kt,re),lt.uniforms=Ht.uniforms;let Kt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=Tt.uniform),Ci(R,Ht),lt.needsLights=bc(R),lt.lightsStateVersion=It,lt.needsLights&&(Kt.ambientLightColor.value=K.state.ambient,Kt.lightProbe.value=K.state.probe,Kt.directionalLights.value=K.state.directional,Kt.directionalLightShadows.value=K.state.directionalShadow,Kt.spotLights.value=K.state.spot,Kt.spotLightShadows.value=K.state.spotShadow,Kt.rectAreaLights.value=K.state.rectArea,Kt.ltc_1.value=K.state.rectAreaLTC1,Kt.ltc_2.value=K.state.rectAreaLTC2,Kt.pointLights.value=K.state.point,Kt.pointLightShadows.value=K.state.pointShadow,Kt.hemisphereLights.value=K.state.hemi,Kt.directionalShadowMap.value=K.state.directionalShadowMap,Kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Kt.spotShadowMap.value=K.state.spotShadowMap,Kt.spotLightMatrix.value=K.state.spotLightMatrix,Kt.spotLightMap.value=K.state.spotLightMap,Kt.pointShadowMap.value=K.state.pointShadowMap,Kt.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=re,lt.uniformsList=null,re}function an(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Ro.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Ci(R,Y){let at=Bt.get(R);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function Js(R,Y,at,lt,K){Y.isScene!==!0&&(Y=At),le.resetTextureUnits();let bt=Y.fog,It=lt.isMeshStandardMaterial?Y.environment:null,Ht=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Pr,kt=(lt.isMeshStandardMaterial?Ue:Ge).get(lt.envMap||It),ie=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,re=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!at.morphAttributes.position,Nt=!!at.morphAttributes.normal,ne=!!at.morphAttributes.color,Le=Bn;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Le=w.toneMapping);let Se=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ve=Se!==void 0?Se.length:0,te=Bt.get(lt),qt=g.state.lights;if(Xt===!0&&(X===!0||R!==M)){let qe=R===M&&lt.id===S;Tt.setState(lt,R,qe)}let ee=!1;lt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==qt.state.version||te.outputColorSpace!==Ht||K.isBatchedMesh&&te.batching===!1||!K.isBatchedMesh&&te.batching===!0||K.isBatchedMesh&&te.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&te.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&te.instancing===!1||!K.isInstancedMesh&&te.instancing===!0||K.isSkinnedMesh&&te.skinning===!1||!K.isSkinnedMesh&&te.skinning===!0||K.isInstancedMesh&&te.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&te.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&te.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&te.instancingMorph===!1&&K.morphTexture!==null||te.envMap!==kt||lt.fog===!0&&te.fog!==bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Tt.numPlanes||te.numIntersection!==Tt.numIntersection)||te.vertexAlphas!==ie||te.vertexTangents!==re||te.morphTargets!==Kt||te.morphNormals!==Nt||te.morphColors!==ne||te.toneMapping!==Le||te.morphTargetsCount!==ve)&&(ee=!0):(ee=!0,te.__version=lt.version);let ci=te.currentProgram;ee===!0&&(ci=Je(lt,Y,K));let Wi=!1,De=!1,mr=!1,Ce=ci.getUniforms(),Ke=te.uniforms;if(Ft.useProgram(ci.program)&&(Wi=!0,De=!0,mr=!0),lt.id!==S&&(S=lt.id,De=!0),Wi||M!==R){Ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(H,"projectionMatrix",R.projectionMatrix),Ce.setValue(H,"viewMatrix",R.matrixWorldInverse);let je=Ce.map.cameraPosition;je!==void 0&&je.setValue(H,ht.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&Ce.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ce.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,De=!0,mr=!0)}if(K.isSkinnedMesh){Ce.setOptional(H,K,"bindMatrix"),Ce.setOptional(H,K,"bindMatrixInverse");let qe=K.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ce.setValue(H,"boneTexture",qe.boneTexture,le))}K.isBatchedMesh&&(Ce.setOptional(H,K,"batchingTexture"),Ce.setValue(H,"batchingTexture",K._matricesTexture,le),Ce.setOptional(H,K,"batchingIdTexture"),Ce.setValue(H,"batchingIdTexture",K._indirectTexture,le),Ce.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Ce.setValue(H,"batchingColorTexture",K._colorsTexture,le));let we=at.morphAttributes;if((we.position!==void 0||we.normal!==void 0||we.color!==void 0)&&yt.update(K,at,ci),(De||te.receiveShadow!==K.receiveShadow)&&(te.receiveShadow=K.receiveShadow,Ce.setValue(H,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ke.envMap.value=kt,Ke.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Y.environment!==null&&(Ke.envMapIntensity.value=Y.environmentIntensity),De&&(Ce.setValue(H,"toneMappingExposure",w.toneMappingExposure),te.needsLights&&yc(Ke,mr),bt&&lt.fog===!0&&xt.refreshFogUniforms(Ke,bt),xt.refreshMaterialUniforms(Ke,lt,G,j,g.state.transmissionRenderTarget[R.id]),Ro.upload(H,an(te),Ke,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ro.upload(H,an(te),Ke,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ce.setValue(H,"center",K.center),Ce.setValue(H,"modelViewMatrix",K.modelViewMatrix),Ce.setValue(H,"normalMatrix",K.normalMatrix),Ce.setValue(H,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let qe=lt.uniformsGroups;for(let je=0,wn=qe.length;je<wn;je++){let qi=qe[je];J.update(qi,ci),J.bind(qi,ci)}}return ci}function yc(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function bc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,Y,at){let lt=Bt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Y,Bt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let at=Bt.get(R);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0};let wc=H.createFramebuffer();this.setRenderTarget=function(R,Y=0,at=0){V=R,k=Y,U=at;let lt=!0,K=null,bt=!1,It=!1;if(R){let kt=Bt.get(R);if(kt.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(H.FRAMEBUFFER,null),lt=!1;else if(kt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(kt.__hasExternalTextures)le.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(kt.__boundDepthTexture!==Kt){if(Kt!==null&&Bt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(It=!0);let re=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[Y])?K=re[Y][at]:K=re[Y],bt=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?K=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[at]:K=re,C.copy(R.viewport),z.copy(R.scissor),Z=R.scissorTest}else C.copy(wt).multiplyScalar(G).floor(),z.copy(Ct).multiplyScalar(G).floor(),Z=Dt;if(at!==0&&(K=wc),Ft.bindFramebuffer(H.FRAMEBUFFER,K)&&lt&&Ft.drawBuffers(R,K),Ft.viewport(C),Ft.scissor(z),Ft.setScissorTest(Z),bt){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,at)}else if(It){let kt=Y;for(let ie=0;ie<R.textures.length;ie++){let re=Bt.get(R.textures[ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ie,re.__webglTexture,at,kt)}}else if(R!==null&&at!==0){let kt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,at)}S=-1},this.readRenderTargetPixels=function(R,Y,at,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);try{let ie=R.textures[Ht],re=ie.format,Kt=ie.type;if(!Vt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-lt&&at>=0&&at<=R.height-K&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,at,lt,K,Jt.convert(re),Jt.convert(Kt),bt))}finally{let ie=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(R,Y,at,lt,K,bt,It,Ht=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(Y>=0&&Y<=R.width-lt&&at>=0&&at<=R.height-K){Ft.bindFramebuffer(H.FRAMEBUFFER,kt);let ie=R.textures[Ht],re=ie.format,Kt=ie.type;if(!Vt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels(Y,at,lt,K,Jt.convert(re),Jt.convert(Kt),0);let ne=V!==null?Bt.get(V).__webglFramebuffer:null;Ft.bindFramebuffer(H.FRAMEBUFFER,ne);let Le=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qp(H,Le,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.deleteBuffer(Nt),H.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,at=0){let lt=Math.pow(2,-at),K=Math.floor(R.image.width*lt),bt=Math.floor(R.image.height*lt),It=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;le.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,It,Ht,K,bt),Ft.unbindTexture()};let Mc=H.createFramebuffer(),Ks=H.createFramebuffer();this.copyTextureToTexture=function(R,Y,at=null,lt=null,K=0,bt=null){bt===null&&(K!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let It,Ht,kt,ie,re,Kt,Nt,ne,Le,Se=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(at!==null)It=at.max.x-at.min.x,Ht=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,ie=at.min.x,re=at.min.y,Kt=at.isBox3?at.min.z:0;else{let we=Math.pow(2,-K);It=Math.floor(Se.width*we),Ht=Math.floor(Se.height*we),R.isDataArrayTexture?kt=Se.depth:R.isData3DTexture?kt=Math.floor(Se.depth*we):kt=1,ie=0,re=0,Kt=0}lt!==null?(Nt=lt.x,ne=lt.y,Le=lt.z):(Nt=0,ne=0,Le=0);let ve=Jt.convert(Y.format),te=Jt.convert(Y.type),qt;Y.isData3DTexture?(le.setTexture3D(Y,0),qt=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(le.setTexture2DArray(Y,0),qt=H.TEXTURE_2D_ARRAY):(le.setTexture2D(Y,0),qt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let ee=H.getParameter(H.UNPACK_ROW_LENGTH),ci=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Wi=H.getParameter(H.UNPACK_SKIP_PIXELS),De=H.getParameter(H.UNPACK_SKIP_ROWS),mr=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Se.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ie),H.pixelStorei(H.UNPACK_SKIP_ROWS,re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Kt);let Ce=R.isDataArrayTexture||R.isData3DTexture,Ke=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let we=Bt.get(R),qe=Bt.get(Y),je=Bt.get(we.__renderTarget),wn=Bt.get(qe.__renderTarget);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,je.__webglFramebuffer),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let qi=0;qi<kt;qi++)Ce&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,K,Kt+qi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(Y).__webglTexture,bt,Le+qi)),H.blitFramebuffer(ie,re,It,Ht,Nt,ne,It,Ht,H.DEPTH_BUFFER_BIT,H.NEAREST);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Bt.has(R)){let we=Bt.get(R),qe=Bt.get(Y);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,Mc),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ks);for(let je=0;je<kt;je++)Ce?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,we.__webglTexture,K,Kt+je):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,K),Ke?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.__webglTexture,bt,Le+je):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qe.__webglTexture,bt),K!==0?H.blitFramebuffer(ie,re,It,Ht,Nt,ne,It,Ht,H.COLOR_BUFFER_BIT,H.NEAREST):Ke?H.copyTexSubImage3D(qt,bt,Nt,ne,Le+je,ie,re,It,Ht):H.copyTexSubImage2D(qt,bt,Nt,ne,ie,re,It,Ht);Ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ke?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ve,te,Se.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ve,Se.data):H.texSubImage3D(qt,bt,Nt,ne,Le,It,Ht,kt,ve,te,Se):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Nt,ne,It,Ht,ve,te,Se.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Nt,ne,Se.width,Se.height,ve,Se.data):H.texSubImage2D(H.TEXTURE_2D,bt,Nt,ne,It,Ht,ve,te,Se);H.pixelStorei(H.UNPACK_ROW_LENGTH,ee),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ci),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wi),H.pixelStorei(H.UNPACK_SKIP_ROWS,De),H.pixelStorei(H.UNPACK_SKIP_IMAGES,mr),bt===0&&Y.generateMipmaps&&H.generateMipmap(qt),Ft.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ft.unbindTexture()},this.resetState=function(){k=0,U=0,V=null,Ft.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function Om(n,t,e){let r=[],s=[],a=[],c=new Map,u=n.width;function h(m,x,_,b,T){c.has(b)||c.set(b,new ge(b).toArray());for(let y of[m,x,_])r.push(...y),s.push(...c.get(b));a.push(T)}n.items.forEach(({kind:m,x,y:_,spaces:b},T)=>{let y=t(x,_);function g(F,W,N){return[(x+F)/u-.5,y+N/u,(_+W)/u-.5]}function I(F,W,N,j){h(F,W,N,j,T)}function P(F,W,N,j,G){I(F,N,W,G),I(F,j,N,G)}function w(F,W,N,j,G){return[g(F-j/2,W-G/2,N),g(F+j/2,W-G/2,N),g(F+j/2,W+G/2,N),g(F-j/2,W+G/2,N)]}function O(F,W,N,j,G,tt,mt,wt=mt){let Ct=w(F,W,N,j,G),Dt=w(F,W,N+tt,j,G);for(let St=0;St<4;St++){let Xt=(St+1)%4;P(Ct[St],Ct[Xt],Dt[Xt],Dt[St],mt)}P(...Dt,wt)}let{w:k,h:U}=Ui[m];if(O(0,0,-1.35,k,U,1.6,"#74604e",e===T?"#fbdd45":m==="park"?"#566568":"#d4b594"),m==="park"){for(let F=0;F<b;F++){let W=(F-2)*2.7;O(W,-2.7,.3,2,4.6,1.05,"#3b4140",["#f2f1e7","#a0b4c7","#d07954","#263d54","#fbf8ef"][(T+F)%5]),O(W,-2.7,1.36,1.86,2.4,.54,"#213c42","#c3d1ce")}for(let F=0;F<6;F++)P(...w((F-2.5)*2.7,-2.7,.3,.1,5.9),"#fff8cc");return}let V=m==="water",S=m==="stage",M=V?3.3:S?6:3.1,C=e===T?"#fff06e":V?"#25e3ce":S?"#ff9560":"#fff1d5",z=V?"#126e73":S?"#bb4727":"#c88b5e";!S&&!V&&O(0,0,.24,7.5,6.7,2.65,"#ddc19b"),V&&O(0,0,.24,3,2.4,1.5,"#007f85","#acffff"),S&&O(0,0,.24,24,15,1.2,"#593a2b","#a87045");let Z=S?3:1;for(let F=0;F<Z;F++){let W=k/Z,N=(F+.5)*W-k/2,j=w(N,0,M,W,U),G=g(N,0,M+(S?5:V?1.3:3.3));if(j.forEach((tt,mt)=>{let wt=j[(mt+1)%4],Ct=tt.map((Xt,X)=>(Xt+wt[X])*.5);mt===0||mt===2?(I(tt,G,Ct,C),I(Ct,G,wt,C)):I(tt,G,wt,S?"#ffe5b8":C);let Dt=tt.slice(),St=wt.slice();Dt[1]-=.44/u,St[1]-=.44/u,P(tt,wt,St,Dt,z)}),V||S)for(let tt of[-1,1])for(let mt of[-1,1])O(N+tt*(W/2-.35),mt*(U/2-.35),.25,.32,.32,M,"#3e554f")}if(m==="tent"&&O(0,3.4,.26,2.5,.18,2.45,"#583d31"),S||V){let F=M+(V?3:8);O(0,0,M,.24,.24,F-M,"#293633"),I(g(0,0,F),g(0,0,F-1.4),g(3,0,F-.5),V?"#47faff":"#ff502c")}});let d=new Ti;d.setAttribute("position",new ei(r,3)),d.setAttribute("color",new ei(s,3)),d.computeVertexNormals(),d.computeBoundingSphere();let p=new ii(d,new Nn({vertexColors:!0,side:hi,flatShading:!0}));return p.userData.items=a,p}function Um(n,t,e,r){let s=t.width;n.save(),n.scale(1/s,1/s),n.lineCap="round",n.lineWidth=2,n.strokeStyle="#fff5d3d9",n.beginPath();for(let[a,c,u,h]of t.paths)n.moveTo(a,c),n.lineTo(u,h);n.stroke();for(let[a,{kind:c,x:u,y:h}]of t.items.entries()){let d=Ui[c],p=(c==="stage"?10:c==="park"?1:5)/e.y;n.fillStyle="#1d100b68",n.fillRect(u-d.w/2-p*e.x,h-d.h/2-p*e.z,d.w,d.h),n.fillStyle=d.color,n.fillRect(u-d.w/2,h-d.h/2,d.w,d.h),r===a&&(n.strokeStyle="#feff7d",n.strokeRect(u-d.w/2-1,h-d.h/2-1,d.w+2,d.h+2))}n.restore()}function Nm(n,t){let e=new Map,[r,s,a]=n.merc,c=0,u=[],h=0,d=!1,p=0,m="",x=0,_=0;function b(){if(!d)for(;h<8&&u.length;){let w=function(O){g.done||(g.done=!0,clearTimeout(P),h--,g.ok=O,g.error=!O,!d&&(O?_++:x++,p||(p=setTimeout(()=>{p=0,d||t(!_&&!h&&!u.length&&x>0)},120)),b()))},g=u.shift();if(g.img||g.error)continue;h++;let I=g.img=new Image;I.crossOrigin="anonymous";let P=setTimeout(()=>w(!1),12500);I.onload=()=>w(!0),I.onerror=()=>w(!1),I.src="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/"+g.key}}function T({u:g,v:I,w:P},w){let O=Math.max(7,Math.min(19,Math.floor(Math.log2(Math.min(9.7,w/256)/(P*a))))),k=2**O,U=1/(k*a),V=(r+g*a)*k,S=(s+I*a)*k,M=P/U,C=[O,Math.floor(V),Math.floor(S),Math.ceil(V+M),Math.ceil(S+M)].join();if(m===C)return;m=C,c=O;let z=[];for(let Z=Math.floor(S);Z<S+M;Z++)for(let F=Math.floor(V);F<V+M;F++){let W=O+"/"+Z+"/"+F,N=e.get(W)||{key:W,z:O,u:(F/k-r)/a,v:(Z/k-s)/a,w:U};e.delete(W),e.set(W,N),N.img||z.push(N)}for(z.sort((Z,F)=>Math.hypot(Z.u+U/2-g-P/2,Z.v+U/2-I-P/2)-Math.hypot(F.u+U/2-g-P/2,F.v+U/2-I-P/2)),u=z;e.size>235;)e.delete(e.keys().next().value);b()}function y(g,I,P){let w=P/I.w,O=0;for(let k of Array.from(e.values()).filter(U=>U.ok).sort((U,V)=>U.z-V.z)){let U=Math.round((k.u-I.u)*w),V=Math.round((k.v-I.v)*w),S=Math.round((k.u+k.w-I.u)*w),M=Math.round((k.v+k.w-I.v)*w);U>=P||V>=P||S<=0||M<=0||(g.drawImage(k.img,U,V,S-U,M-V),k.z===c&&O++)}return{visible:O,zoom:c,loading:h+u.length,missing:[...e.values()].some(k=>k.z===c&&k.error&&k.u<I.u+I.w&&k.v<I.v+I.w&&k.u+k.w>I.u&&k.v+k.w>I.v)}}return{view:T,paint:y,retry(){m="",x=0,_=0,e.clear()},dispose(){d=!0,e.clear(),u=[],clearTimeout(p)}}}function Fm(n){let t=new Path2D,e=n.n,r=n.z;function s(a,c,u){let h=Math.min(r[a],r[c],r[u]),d=Math.max(r[a],r[c],r[u]);for(let p=Math.floor(h/10)*10+10;p<=d;p+=10){let x=function(_,b){if(r[_]<p==r[b]<p)return;let T=(p-r[_])/(r[b]-r[_]),y=(_%e*(1-T)+b%e*T)/(e-1),g=(Math.floor(_/e)*(1-T)+Math.floor(b/e)*T)/(e-1);m?t.moveTo(y,g):t.lineTo(y,g),m=!1},m=!0;x(a,c),x(c,u),x(u,a)}}for(let a=0;a<e-1;a++)for(let c=0;c<e-1;c++){let u=a*e+c;s(u,u+e,u+1),s(u+e,u+e+1,u+1)}return t}function Bm(n,t,e){let r=[],s=[],a=[],c=[],u=new Path2D;function h(_,b){r.push(_.x-.5,0,_.y-.5),a.push((_.altitude-e)/n.width,b?4/n.width:-2/n.width),s.push(...b?[.91,.83,.66]:[.41,.32,.21])}for(let[_,b]of n.buildings.entries()){let T=r.length/3,y=Math.abs(b.reduce((w,[O,k],U)=>{let[V,S]=b[(U+1)%b.length];return w+O*S-V*k},0))*n.width**2/2,g=b[0];u.moveTo(...g);for(let w of b.slice(1))u.lineTo(...w);u.closePath();let I=b.map(([w,O])=>{let k=new ae(w,O);return k.altitude=t(n,w,O),k}),P=wo.triangulateShape(I,[]);if(P.length){for(let[w,O,k]of P)h(I[w],!0),h(I[k],!0),h(I[O],!0);wo.isClockWise(I)||I.reverse(),I.forEach((w,O)=>{let k=I[(O+1)%I.length];h(w,!0),h(k,!0),h(k,!1),h(w,!0),h(k,!1),h(w,!1)}),c.push({start:T,end:r.length/3,area:y,id:_})}}let d=new Ti;d.setAttribute("position",new ei(r,3)),d.setAttribute("color",new ei(s,3));let p=new ii(d,new Nn({vertexColors:!0,side:hi,flatShading:!0}));function m(_){let b=d.attributes.position;for(let T=0;T<b.count;T++)b.setY(T,a[2*T]*_+a[2*T+1]);b.needsUpdate=!0,d.computeVertexNormals(),d.computeBoundingSphere()}function x(_){let b=new Set(n.sites[_].hits),T=d.attributes.color;for(let{id:y,start:g,end:I}of c){let P=b.has(y);for(let w=g;w<I;w++)a[2*w+1]>0?T.setXYZ(w,...P?[1,.47,.105]:[.9,.82,.69]):T.setXYZ(w,...P?[.38,.13,.036]:[.36,.28,.2])}T.needsUpdate=!0}return{mesh:p,scale:m,tint:x,shade:u}}var zm={type:"change"},fh={type:"start"},Vm={type:"end"},Ql=new Rr,Hm=new Fi,e1=Math.cos(70*Wu.DEG2RAD),oi=new nt,Ai=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6,tc=class extends Ms{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:sr.ROTATE,MIDDLE:sr.DOLLY,RIGHT:sr.PAN},this.touches={ONE:ar.ROTATE,TWO:ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new zi,this._lastTargetPosition=new nt,this._quat=new zi().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new or,this._sphericalDelta=new or,this._scale=1,this._panOffset=new nt,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new nt,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n1.bind(this),this._onPointerDown=i1.bind(this),this._onPointerUp=r1.bind(this),this._onContextMenu=h1.bind(this),this._onMouseWheel=a1.bind(this),this._onKeyDown=l1.bind(this),this._onTouchStart=c1.bind(this),this._onTouchMove=u1.bind(this),this._onMouseDown=o1.bind(this),this._onMouseMove=s1.bind(this),this._interceptControlDown=d1.bind(this),this._interceptControlUp=f1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zm),this.update(),this.state=Pe.NONE}update(t=null){let e=this.object.position;oi.copy(e).sub(this.target),oi.applyQuaternion(this._quat),this._spherical.setFromVector3(oi),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(r)&&isFinite(s)&&(r<-Math.PI?r+=Ai:r>Math.PI&&(r-=Ai),s<-Math.PI?s+=Ai:s>Math.PI&&(s-=Ai),r<=s?this._spherical.theta=Math.max(r,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+s)/2?Math.max(r,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(oi.setFromSpherical(this._spherical),oi.applyQuaternion(this._quatInverse),e.copy(this.target).add(oi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let u=oi.length();c=this._clampDistance(u*this._scale);let h=u-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){let u=new nt(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;let d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(u),this.object.updateMatrixWorld(),c=oi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<e1?this.object.lookAt(this.target):(Hm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(Hm,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(zm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ai/60*this.autoRotateSpeed*t:Ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){oi.setFromMatrixColumn(e,0),oi.multiplyScalar(-t),this._panOffset.add(oi)}_panUp(t,e){this.screenSpacePanning===!0?oi.setFromMatrixColumn(e,1):(oi.setFromMatrixColumn(e,0),oi.crossVectors(this.object.up,oi)),oi.multiplyScalar(t),this._panOffset.add(oi)}_pan(t,e){let r=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;oi.copy(s).sub(this.target);let a=oi.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/r.clientHeight,this.object.matrix),this._panUp(2*e*a/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),s=t-r.left,a=e-r.top,c=r.width,u=r.height;this._mouse.x=s/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(r,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(r,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(r*r+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let r=this._getSecondPointerPosition(t),s=.5*(t.pageX+r.x),a=.5*(t.pageY+r.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(r,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),r=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(r*r+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ae,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function i1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function n1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function r1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vm),this.state=Pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function o1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pe.DOLLY;break;case sr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}break;case sr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(fh)}function s1(n){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function a1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(n.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Vm))}function l1(n){this.enabled!==!1&&this._handleKeyDown(n)}function c1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ar.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Pe.TOUCH_ROTATE;break;case ar.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pe.TOUCH_DOLLY_PAN;break;case ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(fh)}function u1(n){switch(this._trackPointer(n),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pe.NONE}}function h1(n){this.enabled!==!1&&n.preventDefault()}function d1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function f1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ei=(n,t,e)=>Math.min(e,Math.max(t,n));function p1(n){return new Promise((t,e)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>t(r),r.onerror=e,r.src=n})}function ph(n){let t=document.createElement("canvas");return t.width=n,t.height=n,t}function en(n,t,e,r=n.z){let s=n.n-1,a=Ei(t,0,1)*s,c=Ei(e,0,1)*s,u=Math.min(Math.floor(a),s-1),h=Math.min(Math.floor(c),s-1),d=a-u,p=c-h,m=h*n.n+u;return(r[m]*(1-d)+r[m+1]*d)*(1-p)+(r[m+n.n]*(1-d)+r[m+n.n+1]*d)*p}function m1(n){let t=n.n,e=n.width/(t-1),r=n.z;return r.map((s,a)=>{let c=a%t,u=Math.floor(a/t),h=c===0?0:1,d=c===t-1?0:1,p=u===0?0:1,m=u===t-1?0:1;return Math.atan(Math.hypot((r[a+d]-r[a-h])/(h+d),(r[a+t*m]-r[a-t*p])/(p+m))/e)*180/Math.PI})}var g1=["#124c56","#478673","#aebd84","#e6ce92","#df9b60","#b76144","#fff1d7"],x1=["#296657","#85ac82","#efdf99","#e8a662","#cf6247","#983c3a"];function _1(n){let t=ph(256),e=t.getContext("2d"),r=e.createLinearGradient(0,0,256,0);return n.forEach((s,a)=>r.addColorStop(a/(n.length-1),s)),e.fillStyle=r,e.fillRect(0,0,256,1),e.getImageData(0,0,256,1).data}function Gm(n,t,e,r,s){let c=ph(1024),u=c.getContext("2d"),h=u.createImageData(1024,1024),d=_1(s);for(let p=0;p<1024;p++)for(let m=0;m<1024;m++){let x=4*(m+1024*p),_=en(n,m/1024,p/1024,t),b=4*Ei(Math.round((_-e)*255/(r-e||1)),0,255);h.data[x]=d[b],h.data[x+1]=d[b+1],h.data[x+2]=d[b+2],h.data[x+3]=255}return u.putImageData(h,0,0),c}function ec(n,t,e){let r=t.z.reduce((J,D)=>Math.min(J,D),1/0),s=t.z.reduce((J,D)=>Math.max(J,D),-1/0),a=m1(t),c=t.n,u=s-r,h=(r+s)/2,d=new us,p=new kr(-1,1,1,-1,.001,30),m=document.createElement("canvas");m.className="model",m.tabIndex=0,m.setAttribute("aria-label","3D surface. Drag to orbit, scroll to zoom. Arrow keys rotate."),n.append(m);let x=m.getContext("webgl2",{alpha:!0,antialias:!0}),_=x?new jl({alpha:!0,antialias:!0,canvas:m,context:x}):null;_&&_.setPixelRatio(Math.min(window.devicePixelRatio,2));let b=new tc(p,m);b.enableDamping=!1,b.minZoom=1,b.zoomToCursor=!0,b.maxZoom=Math.min(160,t.width/95),b.maxPolarAngle=Math.PI*.38,b.minPolarAngle=.03,b.screenSpacePanning=!1,b.zoomSpeed=.85,b.panSpeed=.72;let T=1.45,y="satellite",g=e.active,I=!1,P=0,w=!1,O=ph(x&&n.clientWidth>700?2560:1792),k=O.getContext("2d",{willReadFrequently:!x}),U=new hs(O);U.colorSpace=yi,U.anisotropy=x?Math.min(8,_.capabilities.getMaxAnisotropy()):1;let V=new Ir(1,1,c-1,c-1);V.rotateX(-Math.PI/2);let S=new xs({map:U,roughness:1,side:hi}),M=new ii(V,S);d.add(M);let C=null,z=null,Z=-1;function F(){z&&(d.remove(z),z.geometry.dispose(),z.material.dispose(),z=null)}function W(){F(),C?.items?.length&&(z=Om(C,(J,D)=>(en(t,J/t.width,D/t.width)-h)*T/t.width,Z),d.add(z))}let N=Bm(t,en,h);d.add(N.mesh),N.tint(g);let j=!1,G,tt={u:0,v:0,w:1},mt,wt=!1,Ct=Nm(t,J=>{if(!(y!=="satellite"||I)){if(J){wt=!0,Et("height");return}fe()}});function Dt(){let J=n.clientWidth,D=n.clientHeight,rt=2*p.right/p.zoom,dt=2*p.top/p.zoom,_t=b.getAzimuthalAngle(),ft=b.getPolarAngle(),ot=Math.abs(Math.cos(_t)),vt=Math.abs(Math.sin(_t)),zt=dt/Math.cos(ft)+Math.tan(ft)*u*T/t.width,Qt=Math.min(1,Math.max(rt*ot+zt*vt,rt*vt+zt*ot)*1.08),ce=Ei(.5+b.target.x-Qt/2,0,1-Qt),Ie=Ei(.5+b.target.z-Qt/2,0,1-Qt);return{u:ce,v:Ie,w:Qt}}function St(){I||(tt=Dt(),y==="satellite"&&Ct.view(tt,O.width),fe())}function Xt(){let J=b.target,D=Ei(J.x,-.48,.48),rt=Ei(J.z,-.48,.48),dt=(en(t,D+.5,rt+.5)-h)*T/t.width;p.position.x+=D-J.x,p.position.z+=rt-J.z,p.position.y+=dt-J.y,J.set(D,dt,rt),B(),clearTimeout(mt),mt=setTimeout(St,150)}let X=new Ti,it=new ii(X,new Nn({vertexColors:!0,side:hi,flatShading:!0}));d.add(it);let ht=new bs(16774364,2.05);d.add(ht,new ys(16186623,16767933,1.7));let Mt=[];for(let J=0;J<c-1;J++)Mt.push(J);for(let J=0;J<c-1;J++)Mt.push(J*c+c-1);for(let J=c-1;J>0;J--)Mt.push((c-1)*c+J);for(let J=c-1;J>0;J--)Mt.push(J*c);let At=new ei(new Float32Array(Mt.length*6*3),3),jt=new ei(new Float32Array(Mt.length*6*3),3);X.setAttribute("position",At),X.setAttribute("color",jt);let me=t.sites.map((J,D)=>{let rt=document.createElement("button");return rt.className="flagPin flag"+D,rt.textContent=String.fromCharCode(65+D),rt.title="Select site "+rt.textContent,rt.onclick=()=>e.select(D),n.append(rt),rt}),H={height:Gm(t,t.z,r,s,g1),slope:Gm(t,a,0,25,x1)},se=null,Ot=[],Vt=!1,Ft=null;function fe(){let J=O.width,D=k;D.clearRect(0,0,J,J);let rt=tt,dt=J/rt.w;if(U.repeat.set(1/rt.w,1/rt.w),U.offset.set(-rt.u/rt.w,1-(1-rt.v)/rt.w),D.imageSmoothingEnabled=y!=="cover",D.drawImage(H[y]||H.height,-rt.u*dt,-rt.v*dt,dt,dt),y==="satellite"){let ot=Ct.paint(D,rt,J);e.legend(ot.visible||!ot.loading?"satellite":"loading",r,s,ot.missing?"Partial imagery \xB7 elevation fills gaps":null,ot)}if(D.save(),D.scale(dt,dt),D.translate(-rt.u,-rt.v),N.mesh.visible){let ot=4/(ht.position.y*t.width);D.save(),D.translate(-ht.position.x*ot,-ht.position.z*ot),D.fillStyle="#1b140e75",D.fill(N.shade),D.restore()}j&&(G||=Fm(t),D.lineWidth=2/dt,D.strokeStyle=y==="satellite"?"#fff7d5a0":"#16392886",D.stroke(G)),C&&Um(D,C,ht.position,Z),D.scale(1/J,1/J);let _t=rt.w*1.35;function ft(ot,vt,zt,Qt,ce){D.save(),D.beginPath(),ot.forEach(([Ie,ti],on)=>on===0?D.moveTo(Ie*J,ti*J):D.lineTo(Ie*J,ti*J)),D.closePath(),D.lineJoin="round",D.fillStyle=vt+zt,D.fill(),D.setLineDash(ce.map(Ie=>Ie*_t)),D.strokeStyle="#102925cc",D.lineWidth=(Qt+5)*_t,D.stroke(),D.lineWidth=Qt*_t,D.strokeStyle=vt,D.stroke(),D.restore()}for(let ot of t.exclude)ft(ot,"#ff9691","83",5,[14,10]);if(t.sites.slice(0,t.count??t.sites.length).forEach((ot,vt)=>ft(ot.points,t.count?["#c8edff",t.checked?"#ff9965":"#fff193","#c7ff67"][vt]:vt?"#7eefff":"#e2ff71",g===vt?"32":"17",vt===g?5.5:4,vt===g?[]:[22,14])),Ot.length){D.save(),D.beginPath(),Ot.forEach(([vt,zt],Qt)=>Qt?D.lineTo(vt*J,zt*J):D.moveTo(vt*J,zt*J)),D.strokeStyle="#173c38",D.lineWidth=10*_t,D.stroke(),D.strokeStyle="#ffffff",D.lineWidth=4*_t,D.stroke();for(let[vt,zt]of Ot)D.beginPath(),D.arc(vt*J,zt*J,11*_t,0,Math.PI*2),D.fillStyle="#fff",D.fill(),D.strokeStyle="#15392d",D.lineWidth=4*_t,D.stroke();D.restore()}D.restore(),U.needsUpdate=!0,se=null,me.forEach((ot,vt)=>ot.classList.toggle("active",vt===g)),B()}function Bt(J){return(t.z[J]-h)*T/t.width}function le(J){T=J,N.scale(T),W();let D=V.attributes.position;for(let dt=0;dt<t.z.length;dt++)D.setY(dt,Bt(dt));D.needsUpdate=!0,V.computeVertexNormals(),V.computeBoundingSphere();let rt=(r-h)*T/t.width-.047;Mt.forEach((dt,_t)=>{let ft=Mt[(_t+1)%Mt.length];[dt,ft,dt,ft,ft,dt].forEach((ot,vt)=>{let zt=vt===2||vt===4||vt===5;At.setXYZ(_t*6+vt,D.getX(ot),zt?rt:D.getY(ot),D.getZ(ot)),jt.setXYZ(_t*6+vt,...zt?[.115,.072,.044]:[.48,.328,.188])})}),At.needsUpdate=!0,jt.needsUpdate=!0,X.computeVertexNormals(),X.computeBoundingSphere(),Xt(),B()}function Ge(J,D){let rt=(en(t,J,D)-h)*T/t.width;return new nt(J-.5,rt,D-.5).project(p)}function Ue(){if(I)return;P=0,p.updateMatrixWorld();let J=Dt();(J.u<tt.u-.001||J.v<tt.v-.001||J.u+J.w>tt.u+tt.w+.001||J.v+J.w>tt.v+tt.w+.001)&&(tt={u:0,v:0,w:1},fe()),e.scale(t.width*p.right*2/p.zoom/n.clientWidth),_?_.render(d,p):(se||(se=k.getImageData(0,0,O.width,O.height)),v1(m,V,X,p,ht,se,tt,N.mesh,z)),me.forEach((dt,_t)=>{if(dt.hidden=!!C||_t>=(t.count??t.sites.length),dt.hidden)return;let ft=Ge(...t.sites[_t].center);dt.style.left=(ft.x+1)*50+"%",dt.style.top=(1-ft.y)*50+"%"});let D=new nt(0,0,-1).project(p),rt=new nt().project(p);e.bearing(Math.atan2((D.x-rt.x)*n.clientWidth,(D.y-rt.y)*n.clientHeight)*180/Math.PI)}function B(){!P&&!I&&(P=requestAnimationFrame(Ue))}function E(){let J=n.clientWidth,D=n.clientHeight;if(!J||!D)return;if(_)_.setSize(J,D,!1);else{let dt=Math.min(1,1580/Math.max(J,D));m.width=Math.round(J*dt),m.height=Math.round(D*dt)}let rt=Math.max(.43,.53*D/J);p.top=rt,p.bottom=-rt,p.right=rt*J/D,p.left=-p.right,p.updateProjectionMatrix(),Xt()}function et(J){let D=t.sites[g],rt=J==="focus",dt=J==="top",[_t,ft]=rt?D.center:[.5,.5],ot=D.points.map(Ie=>Ie[0]),vt=D.points.map(Ie=>Ie[1]),zt=rt?Math.max(Math.max(...ot)-Math.min(...ot),Math.max(...vt)-Math.min(...vt))*t.width:t.footprint,Qt=Math.min(2*p.right,2*p.top),ce=Math.max(rt?210:540,zt*(rt?1.42:1.83));b.target.set(_t-.5,(en(t,_t,ft)-h)*T/t.width,ft-.5),p.position.set(...dt?[0,3,.092]:J==="low"?[1.3,1.34,2.65]:[1.08,2.04,2.7]).add(b.target),p.zoom=J==="wide"?1.35:Ei(Qt*t.width/ce,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()}let ut=0;function xt(J=!0,D=!1){cancelAnimationFrame(ut);let dt=(D?[t.sites[g]]:t.sites.slice(0,t.count)).flatMap(Je=>Je.points),_t=Math.min(...dt.map(Je=>Je[0])),ft=Math.max(...dt.map(Je=>Je[0])),ot=Math.min(...dt.map(Je=>Je[1])),vt=Math.max(...dt.map(Je=>Je[1])),zt=(_t+ft)/2-.5,Qt=(ot+vt)/2-.5,ce=b.target.clone(),Ie=p.position.clone().sub(ce),ti=new nt(-.69,2.42,2.7),on=p.zoom,We=(ft-_t)*.99+(vt-ot)*.25,Yt=((ft-_t)*.25+(vt-ot)*.99)*.67+.012,pr=Math.min(2*p.right/(We*1.27),2*p.top/(Yt*1.52),b.maxZoom),Gn=performance.now(),sn=J&&!matchMedia("(prefers-reduced-motion: reduce)").matches?960:0;function Wn(Je){let an=sn?Ei((Je-Gn)/sn,0,1):1,Ci=an*an*(3-2*an);b.target.copy(ce).lerp(new nt(zt,0,Qt),Ci),p.position.copy(Ie).lerp(ti,Ci).add(b.target),p.zoom=on+(pr-on)*Ci,p.updateProjectionMatrix(),b.update(),Xt(),an<1?ut=requestAnimationFrame(Wn):St()}Wn(Gn)}b.addEventListener("start",()=>cancelAnimationFrame(ut));function ct(){t.count?xt(!1):et("home")}function Zt(J,D=0){let rt=new or().setFromVector3(p.position.clone().sub(b.target));rt.theta+=J,rt.phi=Ei(rt.phi+D,b.minPolarAngle,b.maxPolarAngle),p.position.setFromSpherical(rt).add(b.target),b.update(),B()}function Tt(J){p.zoom=Ei(p.zoom*J,b.minZoom,b.maxZoom),p.updateProjectionMatrix(),Xt()}function Gt(J){let D=J*Math.PI/180;ht.position.set(Math.sin(D),.87,-Math.cos(D)),fe()}let Wt=new ResizeObserver(E);Wt.observe(n),b.addEventListener("change",Xt),b.addEventListener("start",()=>w=!0),b.addEventListener("end",()=>w=!1),m.onkeydown=J=>{let D={ArrowUp:[0,-.12],ArrowDown:[0,.12],ArrowLeft:[-.16],ArrowRight:[.16]}[J.key];D&&(J.preventDefault(),Zt(...D))};let yt=new ws;function Pt(J,D=!1){if(w||J.buttons||I)return;let rt=m.getBoundingClientRect();yt.setFromCamera({x:(J.clientX-rt.left)/rt.width*2-1,y:1-(J.clientY-rt.top)/rt.height*2},p);let dt=yt.intersectObject(M)[0];if(!dt)return e.hover();let{x:_t,y:ft}=dt.uv,[ot,vt,zt]=t.merc;if(e.hover(en(t,_t,1-ft),en(t,_t,1-ft,a),(ot+_t*zt)*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(vt+(1-ft)*zt))))*180/Math.PI),D&&!Vt&&C){let Qt=z&&yt.intersectObject(z)[0];e.edit(_t*t.width,(1-ft)*t.width,Qt?z.userData.items[Qt.faceIndex]:-1);return}if(D&&Vt){if(Ot.length===1&&Math.hypot(Ot[0][0]-_t,Ot[0][1]-(1-ft))*t.width<30){e.profile("Choose a point at least 30 m from the first.");return}if(Ot.push([_t,1-ft]),fe(),Ot.length===1){e.profile("Choose the second point.");return}Vt=!1,m.classList.remove("tracing");let[Qt,ce]=Ot,Ie=Math.hypot(Qt[0]-ce[0],Qt[1]-ce[1])*t.width,ti=Array.from({length:101},(on,We)=>en(t,Qt[0]+We/100*(ce[0]-Qt[0]),Qt[1]+We/100*(ce[1]-Qt[1])));e.profile({dist:Ie,z:ti})}}let $t=0;m.onpointermove=J=>{J.timeStamp-$t>75&&($t=J.timeStamp,Pt(J))},m.onpointerleave=()=>e.hover(),m.addEventListener("pointerdown",J=>{Ft=[J.clientX,J.clientY]}),m.onclick=J=>Pt(J,!!Ft&&Math.hypot(J.clientX-Ft[0],J.clientY-Ft[1])<6);function Jt(J){Ot=[],Vt=J,m.classList.toggle("tracing",J),fe(),e.profile(J?"Choose two points on the surface.":null)}async function Et(J){if(y=J,J==="satellite"){wt&&(wt=!1,Ct.retry()),St();return}if(fe(),H[J]){e.legend(J,r,s,wt?"Imagery unavailable. Showing elevation.":null),wt=!1;return}e.legend("loading",r,s);try{J==="cover"&&(H[J]=await p1("data:image/png;base64,"+t.cover)),!I&&y===J&&(fe(),e.legend(y,r,s))}catch{!I&&y===J&&(y="height",fe(),e.legend(y,r,s,"Imagery unavailable. Showing elevation."))}}return E(),Gt(305),le(T),ct(),Et("satellite"),{reset:ct,frameSites:xt,showPlan(J,D=-1){C=J,Z=D,W(),fe()},grade:(J,D)=>en(t,J,D,a),inspectVenue(){if(!C?.items?.length)return;let J=C.items[Math.max(0,Z)],D=J.x/t.width,rt=J.y/t.width;b.target.set(D-.5,(en(t,D,rt)-h)*T/t.width,rt-.5),p.position.set(.65,1.25,2.6).add(b.target),p.zoom=Ei(2*Math.min(p.right,p.top)*t.width/135,1,b.maxZoom),p.updateProjectionMatrix(),b.update(),Xt(),St()},preset:et,contours(J){j=J,fe()},buildings(J){N.mesh.visible=J,fe()},measure:Jt,rotate:Zt,zoom:Tt,exaggerate:le,lighting:Gt,changeLayer:Et,select(J){g=J,N.tint(g),fe()},dispose(){I=!0,F(),cancelAnimationFrame(ut),clearTimeout(mt),Ct.dispose(),N.mesh.geometry.dispose(),N.mesh.material.dispose(),cancelAnimationFrame(P),Wt.disconnect(),b.dispose();for(let J of[V,X,S,U,it.material,_])J?.dispose();me.forEach(J=>J.remove()),m.remove()}}}function v1(n,t,e,r,s,a,c,u,h){let d=n.getContext("2d"),p=n.width,m=n.height,x=d.createImageData(p,m),_=new Float32Array(p*m).fill(1/0),b=s.position.clone().normalize(),T=new Be().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).elements;function y(g,I){let P=g.attributes.position.array,w=g.attributes.normal.array,O=g.attributes.uv?.array,k=g.index?.array,U=new Float32Array(P.length),V=new Float32Array(P.length/3);for(let M=0;M<P.length;M+=3){let C=P[M],z=P[M+1],Z=P[M+2];U[M]=(T[0]*C+T[4]*z+T[8]*Z+T[12]+1)*.5*p,U[M+1]=(1-T[1]*C-T[5]*z-T[9]*Z-T[13])*.5*m,U[M+2]=T[2]*C+T[6]*z+T[10]*Z+T[14],V[M/3]=.7+.42*Math.max(0,w[M]*b.x+w[M+1]*b.y+w[M+2]*b.z)}let S=k?k.length:P.length/3;for(let M=0;M<S;M+=3){let C=k?k[M]:M,z=k?k[M+1]:M+1,Z=k?k[M+2]:M+2,F=U[3*C],W=U[3*C+1],N=U[3*z],j=U[3*z+1],G=U[3*Z],tt=U[3*Z+1],mt=(j-tt)*(F-G)+(G-N)*(W-tt);if(Math.abs(mt)<1e-4)continue;let wt=Math.min(p-1,Math.ceil(Math.max(F,N,G))),Ct=Math.min(m-1,Math.ceil(Math.max(W,j,tt))),Dt=Math.max(0,Math.floor(Math.min(F,N,G)));for(let St=Math.max(0,Math.floor(Math.min(W,j,tt)));St<=Ct;St++)for(let Xt=Dt;Xt<=wt;Xt++){let X=((j-tt)*(Xt-G)+(G-N)*(St-tt))/mt,it=((tt-W)*(Xt-G)+(F-G)*(St-tt))/mt,ht=1-X-it;if(Math.min(X,it,ht)<-1e-5)continue;let Mt=X*U[3*C+2]+it*U[3*z+2]+ht*U[3*Z+2],At=St*p+Xt;if(Mt>_[At])continue;_[At]=Mt;let jt=4*At,me=X*V[C]+it*V[z]+ht*V[Z];if(I){let H=Ei((X*O[C*2]+it*O[z*2]+ht*O[Z*2]-c.u)/c.w*a.width|0,0,a.width-1),Ot=4*(Ei((1-X*O[C*2+1]-it*O[z*2+1]-ht*O[Z*2+1]-c.v)/c.w*a.height|0,0,a.height-1)*a.width+H);x.data[jt]=a.data[Ot]*me,x.data[jt+1]=a.data[Ot+1]*me,x.data[jt+2]=a.data[Ot+2]*me}else{let H=g.attributes.color.array;for(let se=0;se<3;se++)x.data[jt+se]=Math.sqrt(X*H[C*3+se]+it*H[z*3+se]+ht*H[Z*3+se])*255*me}x.data[jt+3]=255}}}y(e,!1),y(t,!0),u.visible&&y(u.geometry,!1),h&&y(h.geometry,!1),d.putImageData(x,0,0)}var ue=n=>document.getElementById(n),ze=(n,t=0)=>n.toLocaleString("en-US",{maximumFractionDigits:t}),mh=(n,t,e)=>'<button data-model="'+n+'" title="'+t+'" aria-label="'+t+'"><i data-lucide="'+e+'"></i></button>',ur=(n,t)=>'<div class="telem"><span>'+n+"</span><b>"+t+"</b></div>",Io=(n,t)=>'<span><i style="background:'+n+'"></i>'+t+"</span>",ic="produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.";function Wm({studio:n,changed:t,state:e,selected:r,api:s,ink:a,onSelect:c,leave:u}){let h=ue("twin"),d,p=r==="B"?1:0,m,x,_=!1,b=[],T=!1;h.hidden=!1,h.classList.toggle("studio",n),h.innerHTML=`<div id="world">
 <div id="mesh"></div>
 <div class="twTop"><div class="float modeSwitch" aria-label="3D Studio mode"><button data-act="twin" class="${n?"":"active"}">Terrain</button><button data-act="event" class="${n?"active":""}">Event</button></div>
 <button class="float transectStart" data-model="measure"><i data-lucide="route"></i><span>Elevation profile</span></button><button class="float expandTw" data-model="expand" title="Expand scene" aria-label="Expand scene"><i data-lucide="maximize-2"></i></button><div class="float orientation"><span id="north">\u2191</span>N</div></div>
 <details class="floating cameras"><summary class="float"><i data-lucide="view"></i>Camera<i data-lucide="chevron-down"></i></summary><div class="float presets" aria-label="Camera views"><button data-model="focus"><i data-lucide="focus"></i>Site</button><button data-model="top"><i data-lucide="view"></i>Top</button><button data-model="low"><i data-lucide="mountain"></i>Low</button><button data-model="wide"><i data-lucide="globe-2"></i>Wide</button></div></details>
 <div id="groundScale"></div>
 <div id="eventWidget" class="float" hidden></div><div id="eventMessage" hidden></div>
 <div id="readout" class="float" hidden></div>
 <div id="twinZoom" class="float">${mh("reset","Reset camera","scan")}${mh("zoomin","Zoom in","plus")}${mh("zoomout","Zoom out","minus")}</div>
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
 <div id="twinAction"><button class="green wide" data-model="compare"></button></div></aside>`,ue("planTitle").textContent=e.name;let y=ue("twinAction").querySelector("button");y.innerHTML=e.B?'Compare plans in 2D <i data-lucide="arrow-right"></i>':'Find an alternative in 2D <i data-lucide="arrow-right"></i>',n&&(ue("twinHeading").querySelector(".eyebrow").textContent="Al Dhafra \xB7 Event",ue("eventPanel").hidden=!1,ue("twinAction").innerHTML='<button id="eventGenerate" class="green wide" data-studio="generate" disabled>Preparing site\u2026</button>');function g(){if(x)if(n)d?.dispose(),ue("twScroll").scrollTop=0,d=Df(h,m,x,e,p,a,t);else{let C=e[p?"B":"A"].layout;C?.items?.length&&C.width===m.width&&C.merc.every((z,Z)=>Math.abs(m.merc[Z]-z)<1e-10)?x.showPlan(C):x.showPlan(null)}}function I(){let C=b[p];ue("conditions").innerHTML='<div class="row"><h2>Local conditions</h2><button class="text" data-model="weather" '+(T?"disabled":"")+">"+(T?"Loading\u2026":C?"Refresh":"Load weather")+"</button></div>"+(C&&!C.error?'<div class="weather">'+ur("Temperature",ze(C.temperature_2m,1)+" \xB0C")+ur("Humidity",ze(C.relative_humidity_2m)+"%")+ur("Wind",ze(C.wind_speed_10m,1)+" km/h")+ur("From",ze(C.wind_direction_10m)+"\xB0")+'</div><div class="hint3">'+C.time.slice(0,16).replace("T"," \xB7 ")+' GST \xB7 Model estimate from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></div>':'<div class="hint3">'+(C?.error?"Weather unavailable. Retry later.":"Load the latest weather model for site "+(p?"B":"A")+". This shares its center rounded to 0.01\xB0 with Open-Meteo.")+"</div>")}async function P(){let C=p;T=!0,I();try{let z=await s({center:e[C?"B":"A"].center},"weather");if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(z.time))throw Error();b[C]=z}catch{b[C]={error:!0}}finally{T=!1,_||I()}}function w(){let C=p?"B":"A",z=e[C],Z=e.checks[C]?.counts;ue("pinSwitch").innerHTML=e.B?'<div class="switch"><button data-model="A" class="'+(p?"":"on")+'">Site A</button><button data-model="B" class="'+(p?"on":"")+'">Site B</button></div>':"",ue("sizeInfo").textContent=ze(z.area/1e4,2)+" ha footprint"+(m?" \xB7 "+ze(m.width/1e3,2)+" km scene":"");let F=m?.sites[p].metrics,W='<div class="hint3">Loading elevation samples\u2026</div>';if(F){let N=F.maximum-F.minimum;if(W='<div class="elevNumbers"><div>Mean surface height<b>'+ze(F.mean)+" <em>m</em></b></div><div>Mean slope<b>"+ze(F.slope,1)+'\xB0</b></div></div><div class="miniTable">'+ur("Elevation range",ze(F.minimum)+" \u2013 "+ze(F.maximum)+" m")+ur("Vegetation overlap",(z.cover[1]>0&&z.cover[1]<50?"&lt;0.01":ze(z.cover[1]/1e4,2))+" ha")+(m.width<=16e3?ur("Building overlaps",'<span class="hitKey"></span>'+ze(m.sites[p].hits.length)+(m.cropped?" shown":" detected")):"")+ur("EAD layers",Z?Z.some(j=>j>0)?"Review matches":Z.some(j=>j===null)?"Incomplete":"No matches":"Unchecked")+'</div><div class="hint3">EGM2008 heights \xB7 '+F.step+" m sampling grid"+(F.small?" \xB7 Smaller than one sample cell. Use caution.":"")+"</div>",m.sites.length===2&&m.sites.every(j=>j.metrics)){let j=m.sites[1-p].metrics,G=F.slope-j.slope;W+='<div class="relation">Site '+C+" has "+(Math.abs(G)<.05?"a similar mean slope to":ze(Math.abs(G),1)+"\xB0 "+(G>0?"higher":"lower")+" mean slope than")+" site "+(p?"A":"B")+".</div>"}}else m&&(W='<div class="hint3">Insufficient elevation coverage for site '+C+".</div>");ue("terrainStats").innerHTML=W,I(),a()}function O(C){p=C,c(C?"B":"A"),x?.select(p),w(),g()}let k=["satellite","height","slope","cover"];function U(C,z,Z,F,W){if(_)return;let N=F?"<div>"+F+"</div>":"",j="";C==="loading"?j="Loading satellite imagery\u2026":C==="satellite"?j=W?.loading?"Refining satellite imagery\u2026":"Satellite \xB7 30 m terrain":C==="cover"?j=Io("#efce97","Bare")+Io("#4d9158","Green")+Io("#439db8","Water")+Io("#ae7867","Built")+Io("#b1ba57","Crops")+Io("#979aab","Unknown"):C==="height"?j=ze(z)+' m <i class="ramp"></i> '+ze(Z)+" m":j='0\xB0 <i class="ramp grade"></i> 25\xB0+',ue("twKey").innerHTML=N+j,ue("twKey").hidden=C==="satellite"&&!F;let G={satellite:"Satellite",cover:"Land cover",height:"Elevation",slope:"Slope"}[C];if(G&&(ue("surfaceName").textContent=G),ue("tilesCredit").textContent=C==="satellite"?"Imagery \xA9 Esri, Maxar, Earthstar Geographics, GIS User Community \xB7 ":C==="cover"?"ESA WorldCover 2021 + Sentinel-2 \xB7 ":"",C!=="loading")for(let tt of ue("twLayer").children)tt.classList.toggle("chosen",tt.dataset.model===C)}function V(C){let z=ue("transect"),Z=h.querySelector("[data-model=measure]");if(z.hidden=!C,Z.querySelector("span").textContent=C?"Clear profile":"Elevation profile",Z.classList.toggle("tracing",!!C),!C)return;if(typeof C=="string"){z.textContent=C;return}let F=Math.min(...C.z),W=Math.max(...C.z),N=C.z.at(-1)-C.z[0],j=C.z.map((G,tt)=>(tt?"L":"M")+tt*3+" "+(47-(G-F)*40/Math.max(W-F,1))).join(" ");z.innerHTML='<div class="row"><b>'+ze(C.dist)+" m across</b><span>"+ze(Math.abs(N),1)+" m "+(N<0?"drop":"rise")+'</span></div><svg width="100%" height="51" viewBox="0 0 300 51" preserveAspectRatio="none" aria-label="Interpolated elevation profile"><path d="'+j+' L300 51 L0 51Z" fill="#d7efc4"/><path d="'+j+'" stroke="#236847" stroke-width="2" fill="none"/></svg><div class="row"><span>Min '+ze(F)+" m</span><span>Max "+ze(W)+" m</span></div>"}function S(C,z,Z,F){let W=ue("readout");W.hidden=C===void 0,W.hidden||(W.textContent=F.toFixed(5)+"\xB0 N  "+Z.toFixed(5)+"\xB0 E   \xB7   "+ze(C)+" m   \xB7   "+ze(z,1)+"\xB0 slope")}h.onclick=C=>{let z=C.target.closest("button[data-model]");if(!z)return;let Z=z.dataset.model;if(Z==="leave"||Z==="compare"){u(Z==="compare");return}if(Z==="weather"){P();return}if(Z==="A"||Z==="B"){O(Z==="B"?1:0);return}if(Z==="expand"){let F=h.classList.toggle("expanded"),W=F?"Restore panel":"Expand scene";z.innerHTML='<i data-lucide="'+(F?"minimize-2":"maximize-2")+'"></i>',z.setAttribute("aria-label",W),z.title=W,a(),window.scrollTo(0,0);return}if(x){if(["wide","top","low","focus"].includes(Z))return x.preset(Z);Z==="measure"?x.measure(ue("transect").hidden):Z==="reset"?x.reset():Z==="zoomin"||Z==="zoomout"?x.zoom(Z==="zoomin"?1.3:1/1.3):k.includes(Z)&&x.changeLayer(Z)}},ue("showBuildings").onchange=C=>{x?.buildings(C.target.checked),ue("buildingCredit").textContent=C.target.checked?"Microsoft footprints \xB7 ":""},ue("showLines").onchange=C=>x?.contours(C.target.checked),ue("relief").oninput=C=>{ue("reliefVal").textContent=C.target.value+"\xD7",x?.exaggerate(+C.target.value)},ue("light").oninput=C=>{ue("lightVal").textContent=C.target.value+"\xB0",x?.lighting(+C.target.value)};function M(C){let z=ue("spin");z.hidden=!1,z.textContent=C.message||"3D view unavailable. Return to the planner.",ue("terrainStats").textContent="3D data unavailable for this extent.",h.querySelector("[data-model=measure]").hidden=!0,ue("settings3d").hidden=!0,ue("lighting3d").hidden=!0,h.querySelector(".cameras").hidden=!0,ue("twinZoom").hidden=!0,ue("twLayer").hidden=!0}return w(),s({sites:[e.A,e.B].filter(Boolean).map(C=>C.coords),exclude:e.exclude},"terrain").then(C=>{if(_)return;m=C,C.sites.forEach((Z,F)=>{e[F?"B":"A"].terrain=Z.metrics});let z=C.buildings.length;ue("buildingStatus").textContent=z?ze(z)+(C.cropped?" nearest":" detected")+" footprints \xB7 4 m illustrative height":C.width>16e3?"Unavailable for scenes wider than 16 km.":"No footprints in this extract.",ue("showBuildings").checked=!!z,ue("showBuildings").disabled=!z,ue("buildingCredit").textContent=z?"Microsoft footprints \xB7 ":"",x=ec(ue("mesh"),C,{select:O,active:p,edit:(...Z)=>d?.edit(...Z),hover:S,profile:V,legend:U,scale:Z=>{let F=Z*105,W=10**Math.floor(Math.log10(F)),N=[5,2,1].find(j=>j*W<=F)*W;ue("groundScale").textContent=N>=1e3?ze(N/1e3,1)+" km":ze(N)+" m",ue("groundScale").style.width=N/Z+"px"},bearing:Z=>ue("north").style.transform="rotate("+Z+"deg)"}),ue("spin").hidden=!0,w(),x.exaggerate(+ue("relief").value),x.lighting(+ue("light").value),g()}).catch(C=>{_||M(C)}),()=>{_=!0,d?.dispose(),x?.dispose(),h.onclick=null,h.classList.remove("expanded"),h.hidden=!0,h.replaceChildren()}}var Ve=fx(Xm());var Zm=(n,t,e=[])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{r.setAttribute(s,String(t[s]))}),e.length&&e.forEach(s=>{let a=Zm(...s);r.appendChild(a)}),r},Ls=([n,t,e])=>Zm(n,t,e);var y1=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),b1=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",w1=n=>n.flatMap(b1).map(e=>e.trim()).filter(Boolean).filter((e,r,s)=>s.indexOf(e)===r).join(" "),M1=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,r)=>e.toUpperCase()+r.toLowerCase()),gh=(n,{nameAttr:t,icons:e,attrs:r})=>{let s=n.getAttribute(t);if(s==null)return;let a=M1(s),c=e[a];if(!c)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);let u=y1(n),[h,d,p]=c,m={...d,"data-lucide":s,...r,...u},x=w1(["lucide",`lucide-${s}`,u,r]);x&&Object.assign(m,{class:x});let _=Ls([h,m,p]);return n.parentNode?.replaceChild(_,n)};var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var xh=["svg",$,[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]]];var Is=["svg",$,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Ds=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var ks=["svg",$,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var _h=["svg",$,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var vh=["svg",$,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var yh=["svg",$,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var bh=["svg",$,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var wh=["svg",$,[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]]];var Mh=["svg",$,[["path",{d:"M20 6 9 17l-5-5"}]]];var Sh=["svg",$,[["path",{d:"m6 9 6 6 6-6"}]]];var Th=["svg",$,[["path",{d:"m15 18-6-6 6-6"}]]];var Ah=["svg",$,[["path",{d:"m9 18 6-6-6-6"}]]];var rc=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var Eh=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]]];var oc=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]]];var Ch=["svg",$,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Ph=["svg",$,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];var Os=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var Rh=["svg",$,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var sc=["svg",$,[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]];var Lh=["svg",$,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Ih=["svg",$,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Dh=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]]];var kh=["svg",$,[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M3 15h6"}],["path",{d:"M6 12v6"}]]];var Oh=["svg",$,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];var Us=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Uh=["svg",$,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];var Nh=["svg",$,[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]]];var Fh=["svg",$,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var Bh=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];var zh=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]]];var Hh=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var Do=["svg",$,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Vh=["svg",$,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];var ac=["svg",$,[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]]];var Gh=["svg",$,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Wh=["svg",$,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var qh=["svg",$,[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]]];var Ns=["svg",$,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Xh=["svg",$,[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]]];var Zh=["svg",$,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var Yh=["svg",$,[["polyline",{points:"15 3 21 3 21 9"}],["polyline",{points:"9 21 3 21 3 15"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var Jh=["svg",$,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var Kh=["svg",$,[["polyline",{points:"4 14 10 14 10 20"}],["polyline",{points:"20 10 14 10 14 4"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14"}]]];var Fs=["svg",$,[["path",{d:"M5 12h14"}]]];var jh=["svg",$,[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]]];var $h=["svg",$,[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]]];var lc=["svg",$,[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]]];var Qh=["svg",$,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var td=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var ed=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]]];var id=["svg",$,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var nd=["svg",$,[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]]];var rd=["svg",$,[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]]];var od=["svg",$,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var Bs=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var sd=["svg",$,[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]]];var ad=["svg",$,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var zs=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var ld=["svg",$,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var cd=["svg",$,[["path",{d:"M13 7 9 3 5 7l4 4"}],["path",{d:"m17 11 4 4-4 4-4-4"}],["path",{d:"m8 12 4 4 6-6-4-4Z"}],["path",{d:"m16 8 3-3"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}]]];var ud=["svg",$,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var Hs=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var hd=["svg",$,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var dd=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]]];var fd=["svg",$,[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]]];var pd=["svg",$,[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]]];var md=["svg",$,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var cc=["svg",$,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var uc=["svg",$,[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]]];var hc=["svg",$,[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]]];var gd=["svg",$,[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]]];var xd=["svg",$,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var _d=["svg",$,[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]]];var ko=["svg",$,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];var vd=["svg",$,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var yd=["svg",$,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var dc=["svg",$,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];var bd=["svg",$,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]]];var wd=["svg",$,[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]];var Vs=["svg",$,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Ym=({icons:n={},nameAttr:t="data-lucide",attrs:e={}}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let r=document.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(s=>gh(s,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){let s=document.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(a=>gh(a,{nameAttr:"icon-name",icons:n,attrs:e})))}};var fc={ArrowRight:Ds,ArrowUpRight:ks,MapPin:Ns,BookOpen:_h,Scan:Hs,Plus:Bs,Minus:Fs,Download:Os,TriangleAlert:ko,X:Vs,RotateCcw:zs,ArrowLeft:Is,Focus:Us};function Jm(n,t,e,r){let s=n.attachShadow({mode:"open"});s.innerHTML=`<style>*{box-sizing:border-box}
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
`;function a(){s.querySelectorAll("[data-lucide]").forEach(S=>{let M=S.dataset.lucide.split("-").map(C=>C[0].toUpperCase()+C.slice(1)).join("");if(fc[M]){let C=Ls(fc[M]);C.classList.add("lucide"),S.replaceWith(C)}})}let c=s,u=S=>c.getElementById(S),h=S=>'<i data-lucide="'+S+'"></i>',d=S=>S.toLocaleString("en-US",{maximumFractionDigits:1}),p=S=>"ABC"[S],{step:m,active:x,choice:_}=r;t.count=m===2?3:2,t.checked=m>0;let b=ec(u("mesh"),t,{active:x,select:T,scale(){},profile(){},bearing(S){u("north").style.transform="rotate("+S+"deg)"},hover(S,M){u("camera").hidden=S==null,S!=null&&(u("camera").textContent=d(S)+" m elevation  \xB7  "+d(M)+"\xB0 slope")},legend(S,M,C,z,Z){u("legend").textContent=z||{height:Math.round(M)+"\u2013"+Math.round(C)+" m \xB7 Green low, sand high",satellite:Z?.loading?"Refining imagery\u2026":"Drag to orbit \xB7 Scroll or pinch to zoom",cover:"Green \xB7 Vegetation     Sand \xB7 Bare or sparse",loading:"Loading map layer\u2026"}[S],S!=="loading"&&c.querySelectorAll("[data-layer]").forEach(F=>F.classList.toggle("on",F.dataset.layer===S))}});function T(S){S>=t.count||(x=S,m===0&&(_=S),Object.assign(r,{step:m,active:x,choice:_}),b.select(x),c.querySelectorAll("[data-site]").forEach(M=>{M.classList.toggle("chosen",+M.dataset.site===S),M.setAttribute("aria-pressed",+M.dataset.site===S)}),m===0&&(u("primary").innerHTML="Check site "+p(S)+' against habitat records <span aria-hidden="true">\u2192</span>'),u("useLabel")&&(u("useLabel").textContent="Design an event at "+p(x)),u("focusName")&&(u("focusName").textContent="Inspect "+p(S)))}let y=["a","b","c"];function g(){let S=(M,C)=>"<tr><td>"+M+"</td>"+C.map(z=>"<td>"+z+"</td>").join("")+"</tr>";return"<table><thead><tr><th>Site</th>"+y.map((M,C)=>'<th><button data-site="'+C+'" class="'+M+'">'+p(C)+"</button></th>").join("")+"</tr></thead><tbody>"+S("Move from A",["\u2014","592 m","973 m"])+S("Vegetation",["7.78 ha","~4 m\xB2","0 m\xB2"])+S("Mean slope",t.facts.map(M=>d(M.terrain.slope)+"\xB0"))+S("Buildings\xB9",t.facts.map(M=>M.buildings))+S("Habitat hits",t.facts.map(M=>M.counts.reduce((C,z)=>C+z,0)))+"</tbody></table>"}function I(){t.count=m===2?3:2,t.checked=m>0,s.querySelector("main").classList.toggle("review",m>0),u("chapter").innerHTML=[0,1,2].map(C=>'<i class="'+(C<=m?"lit":"")+'"></i>').join("");let S='<div class="meta">0'+(m+1)+" / 03 &nbsp; \xB7 &nbsp; "+["Your decision","The habitat check","A wider search"][m]+"</div>",M="";m===0?M='<h1>Where would you put a festival?</h1><p>Two sites in Al Dhafra. Both cover 12.41 hectares. Which would you investigate first?</p><div id="options">'+["Original site","Nearby alternative"].map((C,z)=>'<button class="option" data-site="'+z+'"><span class="badge '+y[z]+'">'+p(z)+'</span><span class="desc">'+C+"<small>"+(z?"592 m from A":"Proposed location")+'</small></span><span class="val">'+(z?"~4 m\xB2":"7.78 ha")+"</span></button>").join("")+'</div><button class="cta" id="primary" data-action="check"></button><div class="note">Areas show mapped vegetation inside each site.</div>':m===1?M="<h1>"+(_?"The desert looked empty.":"A has no habitat hit. Is that enough?")+"</h1><p>"+(_?"You chose B. It has almost no mapped vegetation, yet an agency record tells a different story.":"You chose A. None of the six agency layers matched, but its boundary covers 7.78 ha of mapped vegetation. Moving to B creates another concern.")+'</p><div class="report"><strong>'+h("triangle-alert")+' Site B \xB7 1 habitat match</strong><p>The footprint touches mapped sandsheets or dunes with perennial herbs and grasses. It needs further review.</p></div><p>What if we exclude B, keep the same footprint and widen the search from 600 m to 1 km?</p><button class="cta" id="primary" data-action="more">Reveal the 1 km search '+h("arrow-right")+'</button><div class="note">Replay of a real search and six EAD layer checks from 14 December 2026.</div>':M="<h1>A third option, 973&nbsp;m away.</h1><p>Site C has the lowest mean slope of the three. Its footprint has zero mapped vegetation overlap and no matches in the six agency layers checked.</p>"+g()+'<div class="note">\xB9 Detected building footprints touching the site. Zero means none detected in these datasets.</div><p style="margin:13px 0 5px"><b>Next step</b> &nbsp;Check habitat, access and land use in person.</p><button class="cta handoff" id="primary" data-action="use"><span id="useLabel"></span> '+h("arrow-right")+'</button><button class="download" data-action="export">Download all three sites '+h("download")+"</button>",u("story").innerHTML="<div>"+S+M+"</div>",u("ctaFooter").innerHTML='<button data-action="focus">'+h("focus")+'<span id="focusName">Inspect A</span></button>'+(m?'<button data-action="back">'+h("arrow-left")+" Back</button>":"")+(m===2?'<button data-action="replay">'+h("rotate-ccw")+" Replay</button>":'<button data-action="evidence">View evidence '+h("book-open")+"</button>"),a({icons:fc}),T(x),c.querySelector("aside").scrollTop=0}function P(S){m=S,x=m===2?2:m===1?1:_,I(),b.frameSites(),innerWidth<791&&window.scrollTo({top:0,behavior:"instant"})}let w=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs and grasses","Mangroves","Coastal sabkha","Seagrass"];function O(){u("sources").innerHTML='<div class="spread"><h2>Behind the challenge</h2><button class="close" aria-label="Close" data-action="close">'+h("x")+"</button></div><h3>Same outline, different ground</h3><p>The illustrative event covers 12.41 ha. The first search tested 11,288 translations in 10 m steps within 600 m of A. The second excluded B and tested 31,416 positions within 1 km of A. These are search positions, not feasible venues.</p><p>The search excludes developed land, water, wetland, crops and unknown cells, then minimizes vegetation overlap and distance. It does not rank by habitat or slope. We checked those separately.</p><h3>Agency records \xB7 14 December 2026</h3><p>Counts of features intersecting each polygon from Environment Agency \u2013 Abu Dhabi. Select a layer to inspect its source. No match cannot establish absence of habitat or legal clearance.</p><table><tr><th>EAD layer</th>"+["A","B","C"].slice(0,t.count).map(S=>"<th>"+S+"</th>").join("")+"</tr>"+w.map((S,M)=>'<tr><td><a target="_blank" rel="noopener" href="'+t.sources[M]+'">'+S+"</a></td>"+t.facts.slice(0,t.count).map(C=>"<td>"+C.counts[M]+"</td>").join("")+"</tr>").join("")+'</table><h3>Data limits</h3><p><a rel="noopener" href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover 2021</a> plus a Sentinel-2 scene mask from 6 December 2026. Vegetation overlap is weighted by partial cell area. The ~4 m\xB2 value is a fraction of a 10 m grid cell. Treat tiny differences as uncertain.</p><p><a rel="noopener" href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus GLO-30</a> surface heights with 1.6\xD7 display relief. Slopes use 30 m sampling. <a rel="noopener" href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Microsoft ML footprints</a> have illustrative 4 m heights. Satellite images are display context.</p><p class="note">\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Produced using Copernicus WorldDEM-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>',a({icons:fc}),u("sources").showModal(),u("sources").scrollTop=0}function k(){let S={type:"FeatureCollection",features:t.facts.map((C,z)=>{let{coords:Z,terrain:F,buildings:W,counts:N,cover:j,time:G,area:tt,distance:mt,tested:wt}=C,Ct=Z.slice().reverse();return{type:"Feature",properties:{site:p(z),area_m2:tt,move_m:mt,vegetation_m2:j[1],mean_slope_degrees:F.slope,building_detections:W,screened_at:G,positions_tested:wt,habitat_checks:w.map((Dt,St)=>({layer:Dt,count:N[St],url:t.sources[St]})),sources:"ESA WorldCover 2021 CC BY 4.0 + modified Copernicus Sentinel data 2026, Copernicus GLO-30, Microsoft Global ML Footprints, Environment Agency Abu Dhabi",status:"Illustrative screening only. Field verification and permits required."},geometry:{type:"Polygon",coordinates:[[...Ct,Ct[0]]]}}})},M=window.document.createElement("a");M.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/geo+json"})),M.download="Liwa-three-sites.geojson",M.click(),setTimeout(()=>URL.revokeObjectURL(M.href),5e3)}c.addEventListener("click",S=>{let M=S.target.closest("button");if(!M)return;let{action:C,site:z,layer:Z}=M.dataset;if(z!==void 0)return T(+z);if(Z)return b.changeLayer(Z);switch(C){case"check":P(1);break;case"more":P(2);break;case"replay":_=0,P(0);break;case"back":P(m-1);break;case"fit":b.frameSites();break;case"north":b.preset("top");break;case"focus":b.frameSites(!0,!0),innerWidth<791&&scrollTo(0,0);break;case"plus":b.zoom(1.4);break;case"minus":b.zoom(1/1.4);break;case"evidence":O();break;case"close":u("sources").close();break;case"use":e(t.facts[x],p(x));break;case"export":k();break}}),I(),b.exaggerate(1.6);let U,V=()=>{clearTimeout(U),U=setTimeout(()=>b.frameSites(!1),160)};return window.addEventListener("resize",V),()=>{clearTimeout(U),window.removeEventListener("resize",V),b.dispose(),n.remove()}}function Km([n,t],[e,r,s,a]){let c=6378137*n*Math.PI/180,u=6378137*Math.asinh(Math.tan(t*Math.PI/180));return[(c-e)/(s-e),(a-u)/(a-r)]}var Md=n=>new Date(n.date+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),jm=n=>new Promise((t,e)=>{let r=new Image;r.onload=()=>t(r),r.onerror=e,r.src=n}),Oo=n=>'<i data-lucide="'+n+'"></i>';function $m(n,t,e,r){let s=X=>e.coords.map(it=>Km(it,X.bbox)).every(it=>it.every(ht=>ht>=0&&ht<=1)),a=t.find(s)||t[0],c=0,u=a.frames.length-1,h=!1,d=0,p=!1,m=36,x=1,_=.5,b=.5,T=0,y=!1,g,I,P=new Map;n.innerHTML=`<section id="archive"><div class="timeBar"><div><div class="eyebrow">SENTINEL-2 &nbsp; / &nbsp; 2018\u20132026</div><h1>Al Dhafra from space</h1></div>
 <div class="timeSettings"><label>${Oo("map-pin")}<select id="region" aria-label="Satellite location">${t.map((X,it)=>'<option value="'+it+'" '+(X===a?"selected":"")+">"+X.name+(s(X)?" \xB7 Your site":"")+"</option>").join("")}</select></label>
 <div class="segmented"><button data-tm="rgb" class="chosen">True colour</button><button data-tm="green">${Oo("leaf")}Vegetation</button></div></div></div>
 <div id="timeStage"><canvas aria-label="Satellite comparison. Drag to pan, use plus or minus to zoom."></canvas>
 <div class="timeStamp left"></div><div class="timeStamp right"></div>
 <div id="separator" tabindex="0" role="slider" aria-label="Comparison divider" aria-valuemin="3" aria-valuemax="97"><b>${Oo("arrow-left-right")}</b></div>
 <div id="timeTools" class="float"><button data-tm="center" aria-label="Fit scene" title="Fit scene">${Oo("scan")}</button><button data-tm="in" aria-label="Zoom in">+</button><button data-tm="out" aria-label="Zoom out">\u2212</button></div>
 <div id="timeInfo"></div><span id="timeCredits">Modified Copernicus Sentinel data \xB7 <button data-tm="info">Scene details</button></span>
 <span id="timeWait" role="status">Loading archive\u2026</span></div>
 <div id="timeStrip"><div class="timeControl"><button data-tm="play" aria-label="Play timeline"></button><div><button data-tm="mode"></button><small id="timeHelp"></small></div></div>
 <div id="frames"></div></div><dialog id="timeSources"></dialog></section>`;let w=X=>n.querySelector("#"+X),O=X=>n.querySelector('[data-tm="'+X+'"]'),k=w("timeStage"),U=k.querySelector("canvas"),V=U.getContext("2d"),S=w("separator"),M=(X,it,ht)=>Math.max(it,Math.min(ht,X));function C(){let X=e.coords.map(it=>Km(it,a.bbox));g=s(a)?X:null,_=b=.5,x=1,g&&(_=X.reduce((it,ht)=>it+ht[0],0)/X.length,b=X.reduce((it,ht)=>it+ht[1],0)/X.length)}function z(X){if(!P.has(X.key)){let it="/archive/"+X.key;P.set(X.key,Promise.all([jm(it+".webp"),jm(it+".png")]).then(([ht,Mt])=>{let At=document.createElement("canvas");At.width=At.height=320;let jt=At.getContext("2d");jt.drawImage(Mt,0,0);let me=jt.getImageData(0,0,320,320),H=me.data,se=new Uint8Array(H.length/4);for(let Ot=0;Ot<H.length;Ot+=4){let Vt=H[Ot];se[Ot/4]=Vt,H[Ot]=Vt===4?164:15,H[Ot+1]=Vt===4?252:35,H[Ot+2]=Vt===4?77:52,H[Ot+3]=Vt===4?215:[5,6].includes(Vt)?65:145}return jt.putImageData(me,0,0),{rgb:ht,mask:At,classes:se}}).catch(ht=>{throw P.delete(X.key),ht}))}return P.get(X.key)}let Z,F=null;function W(){if(!Z)return;let X=U.width,it=U.height,ht=Math.max(X,it)*x;_=M(_,X/(ht*2),1-X/(2*ht)),b=M(b,it/(ht*2),1-it/(2*ht));let Mt=X/2-_*ht,At=it/2-b*ht;function jt(me){V.imageSmoothingEnabled=!0,V.drawImage(me.rgb,Mt,At,ht,ht),h&&(V.imageSmoothingEnabled=!1,V.drawImage(me.mask,Mt,At,ht,ht))}jt(Z[1]),p||(V.save(),V.beginPath(),V.rect(0,0,X*m/100,it),V.clip(),jt(Z[0]),V.restore()),g&&(V.beginPath(),g.forEach(([me,H],se)=>se?V.lineTo(Mt+me*ht,At+H*ht):V.moveTo(Mt+me*ht,At+H*ht)),V.closePath(),V.lineWidth=5,V.strokeStyle="#112b29a8",V.stroke(),V.lineWidth=2.6,V.strokeStyle="#fff",V.stroke()),S.hidden=p,S.style.left=m+"%",S.setAttribute("aria-valuenow",Math.round(m))}function N(){let X=a.frames;w("frames").innerHTML=X.map((it,ht)=>'<button data-year="'+ht+'" class="'+(ht===u?"last":ht===c&&!p?"first":"")+'" style="background-image:linear-gradient(0deg,#051d1bec,transparent),url(/archive/'+it.key+'.webp)" title="'+Md(it)+'"><span>'+it.date.slice(0,4)+"</span></button>").join(""),O("play").innerHTML=Oo(d?"pause":"play"),O("play").setAttribute("aria-label",d?"Pause timeline":"Play timeline"),O("mode").innerHTML=Oo(p?"columns-2":"image")+(p?"Compare dates":"Single image"),w("timeHelp").textContent=p?"Pick a frame":F===null?"Pick two years":"Compare "+X[F].date.slice(0,4)+" with\u2026",O("green").classList.toggle("chosen",h),O("rgb").classList.toggle("chosen",!h),r()}function j(){if(p)return null;let[X,it]=Z.map(Mt=>Mt.classes),ht=0;for(let Mt=0;Mt<X.length;Mt++)X[Mt]<4||X[Mt]>6||it[Mt]<4||it[Mt]>6||(ht+=+(it[Mt]===4)-+(X[Mt]===4));return ht*.04}function G(X){return X===null||!h?"":'<strong class="vegDelta">'+(X>0?"+":"")+X.toFixed(2)+" ha \xB7 Scene vegetation change</strong>"}async function tt(){N();let X=++T,it=a.frames,ht=it[c],Mt=it[u];delete k.dataset.archive,w("timeWait").hidden=!1,w("timeWait").textContent="Loading archive\u2026";try{let At=await Promise.all([z(p?Mt:ht),z(Mt)]);if(X!==T||y)return;Z=At;let jt=j();k.dataset.archive=JSON.stringify({region:t.indexOf(a),dates:p?[Mt.date]:[ht.date,Mt.date],delta:jt});for(let[me,H]of[["left",ht],["right",Mt]]){let se=n.querySelector(".timeStamp."+me);se.hidden=me==="left"&&p,se.innerHTML=Md(H)+(h?"<small>"+H.vegetation+"% of valid scene pixels</small>":"")}w("timeInfo").innerHTML=G(jt)+(h?'<span class="leafMark"></span> ':"")+(g?"White outline \xB7 Selected site":"6.4 km archive \xB7 "+a.name)+"<span> \xB7 Drag to pan</span>",w("timeWait").hidden=!0,W()}catch{!y&&X===T&&(mt(),N(),w("timeWait").textContent="Frame unavailable. Select another date.")}}function mt(){clearInterval(d),d=0}function wt(X){mt(),p?u=X:F===null?(F=X,X!==c&&X!==u&&(Math.abs(X-c)<=Math.abs(X-u)?c=X:u=X)):(F!==X&&(c=Math.min(F,X),u=Math.max(F,X)),F=null),tt()}function Ct(){mt(),F=null,p=!p,p||(c=0,u===0&&(u=a.frames.length-1),m=50),tt()}function Dt(){mt(),N(),w("timeSources").innerHTML='<div class="row"><h2>Scene details</h2><button data-tm="close" class="subtle">Close</button></div><p>Each image covers the same 6.4 km square at '+a.name+". The viewport crops the square to fill your screen. Drag to see the edges.</p><p>10 m true colour (a fixed display stretch across all dates) and 20 m scene classification from Sentinel-2 Level 2A. Green shows the vegetation class. Percentages refer to the whole archive square, among pixels classified as vegetation, bare ground or water. The net change compares only pixels valid on both dates across the entire 6.4 km square. Each 20 m pixel represents about 0.04 ha. This is a change in classification, independent of your outline or zoom. Seasonal conditions and processing changes affect the results. A colour difference alone cannot establish habitat loss.</p>"+a.frames.map(X=>"<p><b>"+Md(X)+"</b> \xB7 "+X.valid+'% valid<br><a target="_blank" rel="noopener" href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'+X.scene+'">'+X.scene+"</a></p>").join("")+"<small>Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026) via Earth Search and AWS.</small>",w("timeSources").showModal()}function St(X){x=M(x*X,1,6),W()}n.onclick=X=>{let it=X.target.closest("button")?.dataset;if(it){if(it.year!==void 0)return wt(+it.year);switch(it.tm){case"in":St(1.4);break;case"out":St(1/1.4);break;case"center":C(),W();break;case"info":Dt();break;case"close":w("timeSources").close();break;case"rgb":case"green":h=it.tm==="green",tt();break;case"mode":Ct();break;case"play":if(d){mt(),N();break}F=null,p=!0,u=0,d=setInterval(()=>{if(u===a.frames.length-1){mt(),N();return}u++,tt()},1600),tt();break}}},w("region").onchange=X=>{mt(),F=null,a=t[+X.target.value],P.clear(),c=0,u=a.frames.length-1,p=!1,m=50,C(),tt()},S.onkeydown=X=>{["ArrowRight","ArrowLeft"].includes(X.key)&&(m=M(m+(X.key==="ArrowRight"?3:-3),3,97),W(),X.preventDefault())};for(let X of[S,U])X.onpointerdown=it=>{X.setPointerCapture(it.pointerId),I={x:_,y:b,l:it.clientX,t:it.clientY}},X.onpointermove=it=>{if(!X.hasPointerCapture(it.pointerId)||!I)return;let ht=U.getBoundingClientRect(),Mt=Math.max(ht.width,ht.height)*x;X===S?m=M(100*(it.clientX-ht.left)/ht.width,3,97):(_=I.x-(it.clientX-I.l)/Mt,b=I.y-(it.clientY-I.t)/Mt),W()};U.onwheel=X=>{X.preventDefault(),St(X.deltaY>0?.87:1.15)};let Xt=new ResizeObserver(()=>{U.width=k.clientWidth*1.5,U.height=k.clientHeight*1.5,W()});return Xt.observe(k),C(),tt(),()=>{y=!0,mt(),Xt.disconnect(),P.clear(),n.remove()}}var S1={Box:yh,Map:Zh,Folder:Nh,Layers3:Do,Bookmark:vh,Download:Os,ChevronDown:Sh,Menu:Jh,Search:hd,Hand:Fh,Pentagon:rd,SquareDashedMousePointer:uc,Upload:yd,Globe2:sc,Scan:Hs,Plus:Bs,Minus:Fs,Satellite:cd,Layers:Do,MapPin:Ns,Pencil:nd,Check:Mh,TriangleAlert:ko,SlidersHorizontal:md,ArrowRight:Ds,ArrowUpRight:ks,ArrowLeft:Is,Compass:Ch,Copy:Ph,Undo2:vd,Trash2:xd,FileJson:Dh,Printer:sd,Save:ud,X:Vs,Leaf:Vh,ShieldCheck:fd,Info:Hh,LocateFixed:Gh,Route:ld,Move:Qh,CheckCircle2:rc,LoaderCircle:ac,FilePlus2:kh,ArrowLeftRight:xh,Droplets:Rh,Clock:Eh,MousePointer2:$h,SquareDashed:hc,ChevronRight:Ah,RefreshCw:ad,FileText:Oh,FolderOpen:Uh,ShieldAlert:dd,Maximize2:Yh,Minimize2:Kh,Mountain:jh,Building2:bh,View:wd,Focus:Us,Orbit:td,UserRound:dc,LogOut:qh,LockKeyhole:Wh,PanelRight:ed,History:Bh,Tent:gd,Sparkles:cc,Play:od,Pause:id,Columns2:oc,Image:zh,Shuffle:pd,Car:wh,Users:bd,ChevronLeft:Th,Eye:Ih,EyeOff:Lh,Move3d:lc,TreePine:_d,MapPinned:Xh,RotateCcw:zs},Rt=n=>document.getElementById(n),He=n=>'<i data-lucide="'+n+'"></i>',xn=()=>Ym({icons:S1}),Vn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),li=(n,t=2)=>Number(n).toLocaleString("en-US",{maximumFractionDigits:t}),rn=n=>n>0&&n<50?"<0.01":li(n/1e4),Cd=["#ddae67","#438c5f","#539fc2","#bb7959","#9fb956","#9394b5"],Zs=["Bare or sparse","Vegetation","Water & wetland","Built-up land","Cropland","Unknown"],Dd=["Protected areas","Shrub-covered dunes","Dunes with perennial herbs","Mangroves","Coastal sabkha","Seagrass"],T1=["ProtectedArea/MapServer/2","Critical_Habitats/MapServer/10","EnvironmentallySensitiveHabitats/MapServer/6","Critical_Habitats/MapServer/2","EnvironmentallySensitiveHabitats/MapServer/1","Critical_Habitats/MapServer/1"],A1="https://edp.ead.ae/server/rest/services/Enviroportal/",E1='<a href="https://esa-worldcover.org/en/data-access">\xA9 ESA WorldCover 2021</a> \xB7 Modified Copernicus Sentinel (2021, 2026)',kd=[["Al Dhafra",23.94,52.88,8],["Liwa Oasis",23.1403,53.7771,15],["Al Mirfa",24.095,53.49,14],["Madinat Zayed",23.652,53.704,13],["Moreeb Dune",22.971,53.786,14],["Ghayathi",23.84,52.81,13],["Ruwais",24.112,52.729,13],["Sir Bani Yas Island",24.32,52.59,12],["Dalma Island",24.49,52.29,12],["Sila",24.06,51.75,13],["Al Dhannah",24.11,52.73,13],["Marawah Island",24.3,53.25,12]],Te=Ve.default.map("map",{minZoom:7,maxZoom:19,zoomControl:!1,attributionControl:!1,zoomSnap:.25,maxBounds:[[21.5,49],[26.3,56.5]],maxBoundsViscosity:.85,preferCanvas:!1}).setView([23.1403,53.7771],16);Ve.default.control.attribution({prefix:!1}).addTo(Te);Ve.default.control.scale({imperial:!1,position:"bottomright",maxWidth:100}).addTo(Te);var Sd={maxZoom:19,keepBuffer:1,updateWhenIdle:!0},Pd={sat:Ve.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{...Sd,attribution:'Imagery \xA9 <a href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Esri</a>, Maxar, Earthstar Geographics, GIS User Community'}),street:Ve.default.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{...Sd,attribution:'\xA9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}),cover:Ve.default.tileLayer("/tiles/{z}/{x}/{y}.png",{...Sd,maxNativeZoom:16,attribution:E1})},Ws,Qm,ng=0,Rd=0;function gi(n,t=4600){clearTimeout(Qm),(document.body.classList.contains("in3d")?Rt("world"):Rt("stage")).append(Rt("toast")),Rt("toast").textContent=n,Rt("toast").hidden=!1,Qm=setTimeout(()=>Rt("toast").hidden=!0,t)}function Od(n){Ws&&Te.removeLayer(Pd[Ws]),Ws=n,Rt("layerLabel").textContent={sat:"Satellite",cover:"Land cover",street:"Streets"}[n],ng=Rd=0,Pd[n].addTo(Te);for(let t of Rt("layers").children)t.classList.toggle("on",t.dataset.act===n);Rt("legend").hidden=n!=="cover",Rt("legend").innerHTML=Zs.map((t,e)=>'<span><i class="dot" style="background:'+Cd[e]+'"></i>'+t+"</span>").join("")}for(let n of["sat","street"])Pd[n].on("tileload",()=>{Ws===n&&Rd++}).on("tileerror",()=>{Ws===n&&++ng>=4&&!Rd&&(Od("cover"),gi("Online tiles unavailable. Showing local land cover."))});var C1=[[53.77536,23.14125],[53.77696,23.14193],[53.77933,23.14097],[53.77965,23.13972],[53.77774,23.13849],[53.77517,23.1391]],_n=n=>n.map(([t,e])=>[e,t]),rg=n=>[n.latlng.lng,n.latlng.lat],xc=()=>crypto.randomUUID(),pt={id:xc(),name:"Liwa Oasis",A:null,B:null,exclude:[],radius:600,inputs:[1e3,1.5,60],checks:{},example:!0},Re="A",Ye="overview",be="pan",Fe=[],Di=!1,hr=[],xi=!1,Gs=Ve.default.layerGroup().addTo(Te),pc=Ve.default.layerGroup().addTo(Te),tg=Ve.default.layerGroup().addTo(Te);function P1(){if(tg.clearLayers(),Rt("stage").classList.toggle("far",Te.getZoom()<=12),!(Te.getZoom()>12))for(let[n,t,e]of kd.slice(1,-2))Ve.default.marker([t,e],{icon:Ve.default.divIcon({className:"locality",html:n,iconSize:[120,20]}),interactive:!1}).addTo(tg)}Te.on("zoomend",P1);function vn(){let n=[pt.A,pt.B].filter(Boolean).flatMap(t=>t.coords);n.length?Te.fitBounds(_n(n),{paddingTopLeft:[75,110],paddingBottomRight:[75,100],maxZoom:17.5,animate:!1}):Ld()}function Ld(){Te.fitBounds([[22.55,51.47],[24.78,54.25]],{padding:[12,25]})}var R1=(n,t)=>'<div class="badge '+n+'"><b>'+n+"</b>"+rn(t.area)+" ha</div>";function Fo(){Gs.clearLayers();for(let n of pt.exclude)Ve.default.polygon(_n(n),{color:"#f8c6c5",dashArray:"5 5",weight:2,fillColor:"#c33644",fillOpacity:.45,interactive:!1}).addTo(Gs);for(let n of["A","B"]){let t=pt[n];if(!t||be==="draw"||(be==="edit"||be==="move")&&n===Re)continue;let e=_n(t.coords),r=Re===n,s=n==="A"?"#e1ff70":"#74ebfa";Ve.default.polygon(e,{color:"#152d2b",weight:5,opacity:.5,fill:!1,interactive:!1}).addTo(Gs);let a=Ve.default.polygon(e,{color:s,weight:r?3:2.5,fillOpacity:r?.24:.16,dashArray:r?null:"9,5",interactive:be==="pan",bubblingMouseEvents:!1}).addTo(Gs);if(a.on("click",()=>qs(n)),be==="pan"){let c=a.getCenter();Ve.default.marker(c,{icon:Ve.default.divIcon({className:"siteBadge",html:R1(n,t),iconSize:[106,32]}),interactive:!0}).on("click",()=>qs(n)).addTo(Gs)}}}function qs(n){be!=="pan"||!pt[n]||Di||(Re=n,Fo(),bn())}function fr(n){Wr&&(Te.removeLayer(Wr),Wr=null),be=n,Fe=[],hr=[],pc.clearLayers(),n!=="pan"&&Rt("stage").scrollIntoView({block:"nearest"}),(n==="edit"||n==="move")&&(vn(),Fe=structuredClone(pt[Re].coords)),n==="pan"?(Te.doubleClickZoom.enable(),Te.getContainer().classList.remove("drawing")):(Te.doubleClickZoom.disable(),Te.getContainer().classList.add("drawing")),Rt("tools").hidden=n==="pan",Rt("toolbar").hidden=n!=="pan",Fo(),Gr(),bn()}function Gr(){if(pc.clearLayers(),be==="pan")return;let n=be==="edit"||be==="move";Rt("tools").innerHTML='<div class="toolText">'+(be==="move"?"Drag the center handle to move":n?"Drag points \u2022 tap an edge to add \u2022 right-click to remove":(be==="exclude"?"Exclude area":"New site")+" \xB7 "+Fe.length+" points \xB7 "+(Fe.length<3?"Tap map to add points":"Tap first point to close"))+'</div><div class="toolButtons"><button data-act="back" '+((n?!hr.length:!Fe.length)?"disabled":"")+">"+He("undo-2")+'Undo</button><button data-act="cancel">Cancel</button><button class="green" data-act="finish" '+(Fe.length<3||Di?"disabled":"")+">"+He("check")+(n?"Apply":"Finish")+"</button></div>",xn();let t=be==="exclude"?"#ff9a88":"#e2ff89",e=_n(Fe),r=(e.length>=3?Ve.default.polygon:Ve.default.polyline)(e,{color:t,weight:3,dashArray:"7 4",fillOpacity:.25,interactive:be==="edit",bubblingMouseEvents:!1}).addTo(pc);be==="edit"&&r.on("click",a=>{let c=Te.latLngToLayerPoint(a.latlng),u=-1,h=14;e.forEach((d,p)=>{let m=Ve.default.LineUtil.pointToSegmentDistance(c,Te.latLngToLayerPoint(d),Te.latLngToLayerPoint(e[(p+1)%e.length]));m<h&&(h=m,u=p)}),u!==-1&&Fe.length<200&&(hr.push(structuredClone(Fe)),Fe.splice(u+1,0,rg(a)),Gr())}),(be==="move"?[r.getCenter()]:e).forEach((a,c)=>{let u=Ve.default.marker(a,{icon:Ve.default.divIcon({className:"node "+(c?"":"first")+(be==="move"?" moving":""),html:be==="move"?He("move"):"",iconSize:be==="move"?[38,38]:[14,14]}),draggable:n,keyboard:!0,autoPan:!0}).addTo(pc);u.on("click",()=>{!n&&c===0&&e.length>=3&&Ud()}),u.on("contextmenu",()=>{be==="edit"&&Fe.length>3&&(hr.push(structuredClone(Fe)),Fe.splice(c,1),Gr())}),u.on("dragstart",()=>hr.push(structuredClone(Fe))),u.on("drag",()=>{let h=u.getLatLng();be==="move"?Fe=hr.at(-1).map(([d,p])=>[d+h.lng-a.lng,p+h.lat-a.lat]):Fe[c]=[h.lng,h.lat],r.setLatLngs(_n(Fe))}),u.on("dragend",Gr)}),xn()}Te.on("click",n=>{if(Rt("suggest").hidden=!0,!(!["draw","exclude"].includes(be)||Di)){if(Fe.length>=200)return gi("Limit of 200 points reached.");Fe.length&&n.latlng.distanceTo(_n([Fe.at(-1)])[0])<1||(Fe.push(rg(n)),Gr())}});async function yn(n,t="analyze"){let e=await fetch("/api/"+t,{method:n===void 0?"GET":"POST",signal:AbortSignal.timeout(45e3),headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),r=await e.json();if(!e.ok)throw Object.assign(Error(r.error||"Unable to process request."),{status:e.status});return r}function L1(n){let t=Ve.default.latLng(n[1],n[0]),e=kd.slice(1).map(([r,s,a])=>[t.distanceTo([s,a]),r]).sort((r,s)=>r[0]-s[0]);return e[0][0]<2e4?e[0][1]:"Al Dhafra"}async function No(n){if(!Di){Di=!0,bn();try{await n()}catch(t){gi(t.message||"Unable to complete action.",7e3)}finally{Di=!1,bn(),be!=="pan"&&Gr()}}}async function Ud(){Fe.length<3||await No(async()=>{let n=be,t=await yn({coords:Fe,exclude:pt.exclude});if(n==="exclude"){if(pt.exclude.length>=25)throw Error("Maximum of 25 exclusions reached.");let e=[...pt.exclude,t.coords],r=await yn({coords:pt.A.coords,exclude:e});pt.exclude=e,pt.A=r,pt.B=null,delete pt.checks.B,Re="A",Ye="overview"}else n==="draw"?_c(t):(Re==="B"&&(t.distance=Te.distance(_n([pt.A.center])[0],_n([t.center])[0]),pt.total=null),pt[Re]=t,delete pt.checks[Re],pt.example=!1,Re==="A"&&delete pt.origin,Re==="A"&&(pt.B=null,delete pt.checks.B),Ye="overview");xi=!0,fr("pan"),vn(),gi(n==="exclude"?"Exclusion added. Run a new search.":"Footprint analyzed.")})}function _c(n,t){pt={...pt,revision:void 0,updated:void 0,total:null,id:xc(),A:n,B:null,exclude:[],name:t||L1(n.center),example:!1,origin:void 0,checks:{}},Re="A",Ye="overview"}async function mc(){await No(async()=>{let n=await yn({coords:pt.A.coords,radius:pt.radius,exclude:pt.exclude});pt.total=n.total,pt.B=n.best,delete pt.checks.B,Re=pt.B?"B":"A",Ye=pt.B?"compare":"overview",xi=!0,Fo(),vn(),pt.B||gi("No better location passed these filters. Try a wider radius or a different footprint.",7200)})}var eg="";function bn(){Ye!==eg&&(Rt("insight").scrollTop=0,eg=Ye);let n=pt[Re];if(!n){Rt("siteTop").innerHTML='<div class="empty">Reading environmental data\u2026</div>',xn();return}let t=Re;Rt("siteTop").innerHTML='<div class="row"><span class="eyebrow">'+(pt.example?"Al Dhafra \xB7 Example":"Al Dhafra \xB7 Site plan")+"</span>"+(pt.B?'<div class="switch"><button data-act="A" class="'+(t==="A"?"on":"")+'">Site A</button><button data-act="B" class="'+(t==="B"?"on":"")+'">Site B</button></div>':"")+'</div><div class="heading"><h1>'+Vn(pt.name)+'</h1><button data-act="rename" aria-label="Rename site">'+He("pencil")+'</button></div><button class="copy" data-act="copy">'+He("map-pin")+n.center[1].toFixed(5)+"\xB0 N, "+n.center[0].toFixed(5)+"\xB0 E "+He("copy")+"</button>",Rt("tabs").innerHTML=[["overview","Overview"],["checks","Habitats"],["water","Refills"],...pt.B?[["compare","Compare"]]:[]].map(([r,s])=>'<button data-act="'+r+'" class="'+(Ye===r?"on":"")+'">'+s+"</button>").join("");let e=pt.checks[t];Rt("insight").innerHTML=Ye==="overview"?D1(n,e):Ye==="checks"?k1(e):Ye==="water"?U1():O1(),Rt("foot").innerHTML=be!=="pan"?'<div class="muted">Finish drawing or cancel to return to your plan.</div>':Di?'<button class="green wide" disabled>'+He("loader-circle")+"Processing\u2026</button>":Ye==="water"?'<button class="green wide" data-act="event">'+He("tent")+" Plan event in 3D</button>":Ye==="checks"?'<button class="green wide" data-act="runChecks">'+He("shield-check")+(e?"Refresh":"Check")+" site "+Re+' with EAD</button><div class="fine">Sends this outline to EAD. Only use sites you may share.</div>':Ye==="compare"?'<button class="green wide" data-act="reject">'+He("refresh-cw")+'Exclude B and search again</button><button class="text wide" data-act="clearB">Remove alternative</button>':'<div class="split"><button class="green" data-act="find">'+He("route")+(pt.B?"Search again":"Find alternative")+He("arrow-right")+'</button><button class="rim" title="Search settings" aria-label="Search settings" data-act="settings">'+He("sliders-horizontal")+'</button></div><div class="fine">Same shape \xB7 '+li(pt.radius)+" m radius \xB7 Land cover only</div>",Ye==="water"&&og(),xn()}function I1(n,t){return'<div class="stats">'+[n,t].map(([e,r,s])=>"<div><span>"+e+"</span><b>"+r+" <em>"+s+"</em></b></div>").join("")+"</div>"}function D1(n,t){let e=n.cover.map((c,u)=>({n:c,i:u,p:c/n.area*100})).sort((c,u)=>u.n-c.n),r=c=>c>0&&c<.05?"&lt;0.1":li(c,1),s=t?.counts.some(c=>c>0),a="ESA WorldCover 2021"+(n.sentinel?" + Sentinel-2, Dec 2026"+(n.sentinel<.999?" ("+li(n.sentinel*100,1)+"% coverage)":""):"");return I1(["Site area",rn(n.area),"ha"],["Perimeter",n.perimeter<1e3?li(n.perimeter,0):li(n.perimeter/1e3),n.perimeter<1e3?"m":"km"])+'<h2>Land cover</h2><div class="stack">'+e.map(({p:c,i:u})=>'<div style="background:'+Cd[u]+";width:"+c+'%"></div>').join("")+"</div>"+e.filter(({n:c},u)=>c>.01||u<3).map(({i:c,n:u,p:h})=>'<div class="metric"><span><i class="dot" style="background:'+Cd[c]+'"></i>'+Zs[c]+"</span><small>"+rn(u)+" ha</small><b>"+r(h)+"%</b></div>").join("")+'<details class="dataNote"><summary>How we measured this</summary><p>'+a+" \xB7 "+n.resolution+' m grid. Areas show overlap with mapped land classes. Check conditions on site.</p><button class="text" data-act="sources">See all sources</button></details>'+(n.excluded||n.cover[2]+n.cover[3]+n.cover[4]+n.cover[5]>.001?'<div class="warn">'+He("triangle-alert")+(n.excluded?"Overlaps a drawn exclusion.":"The search avoids built areas, water, crops and unmapped land.")+"</div>":"")+(t?'<button class="callout" data-act="checks">'+He("shield-alert")+"<span><b>"+(s?"Habitat overlap flagged":t.counts.includes(null)?"Incomplete habitat check":"Habitat review")+"</b><small>"+(s?"Review official matches before planning.":"View the last screening result.")+"</small></span>"+He("chevron-right")+"</button>":"")+(pt.exclude.length?'<button class="text" data-act="undoEx">Undo last exclusion ('+pt.exclude.length+")</button>":"")}function k1(n){return"<h2>Habitat screening</h2><p>Environment Agency \u2013 Abu Dhabi (EAD) records overlapping site "+Re+". Each figure counts mapped features.</p>"+Dd.map((t,e)=>{let r=n?.counts[e];return'<div class="check"><a target="_blank" rel="noopener" href="'+A1+T1[e]+'">'+t+" "+He("arrow-up-right")+'</a><b class="'+(r>0?"amber":"")+'">'+(n?r==null?"Unknown":r===0?"No match":r+" found":"\u2014")+"</b></div>"}).join("")+(n?'<p class="muted">'+(n.archived?"Challenge snapshot \xB7 ":"Checked \xB7 ")+Vn(new Date(n.time).toLocaleString())+"</p>"+(n.counts.some(t=>t===null)?'<p class="partialCheck" role="status">Only '+n.counts.filter(t=>t!==null).length+" of 6 layers responded. Unknown layers still need review.</p>":""):"")+'<p class="warn">'+He("triangle-alert")+'Review any matches. Missing data or a zero count cannot establish clearance.</p><small class="note">Protected areas include proposed sites. <a href="https://edp.ead.ae/home/TermsCondition" target="_blank">Terms</a></small>'}function O1(){let{A:n,B:t}=pt,e=n.cover[1]-t.cover[1];return"<h2>Site comparison</h2><p>"+li(t.distance,0)+" m between centers \xB7 "+(pt.total===null?"Manual comparison":li(pt.total)+" positions tested")+"</p>"+(Math.abs(n.area-t.area)>5?'<p class="warn">Footprints differ in size. A: '+rn(n.area)+" ha \xB7 B: "+rn(t.area)+" ha</p>":"")+'<div class="result"><b>'+rn(Math.abs(e))+" ha</b><div>"+(Math.abs(e)<.01?"No change in":e>0?"Less":"More")+' mapped vegetation overlap at B</div></div><div class="metric"><span>Cover in hectares</span><b>Site A</b><b>Site B</b></div>'+Zs.map((r,s)=>n.cover[s]===0&&t.cover[s]===0?"":'<div class="metric"><span>'+r+"</span><b>"+rn(n.cover[s])+"</b><b>"+rn(t.cover[s])+"</b></div>").join("")+'<p>We prioritise lower vegetation overlap, then shorter moves.</p><button class="rim wide" data-act="reviewB">Review site B habitats '+He("arrow-right")+'</button><small class="note">Local permissions and access remain unverified. Check official layers for both sites.</small>'}function U1(){return"<h2>Refill planning</h2><p>Explore a water refill scenario for the event. Change any assumption to update the estimates.</p>"+["Visitor-days","Beverage litres per visitor-day","Share supplied by refills (%)"].map((n,t)=>"<label>"+n+'<input id="water'+t+'" data-water="'+t+'" type="number" min="0" step="'+(t===1?"0.1":"1")+'" max="'+[1e7,100,100][t]+'" value="'+pt.inputs[t]+'"></label>').join("")+'<div id="waterResult"></div><small class="note">These are packaging equivalents under full substitution. Actual uptake and station capacity need verification. Volume is a scenario input, not a hydration recommendation.</small>'}function og(){let n=[0,1,2].map(a=>Rt("water"+a));if(n.some(a=>!a.value||!a.validity.valid)){Rt("waterResult").textContent="Enter valid nonnegative values and 0\u2013100%.";return}pt.inputs=n.map(a=>+a.value);let[t,e,r]=pt.inputs,s=t*e*r/100;Rt("waterResult").innerHTML='<div class="result"><b>'+li(s)+" L</b>via refills out of "+li(t*e)+" L<br>"+li(s*2)+" half-litre bottle equivalents</div>"}function Gi(n,t){Rt("modal").innerHTML='<div class="row"><h2>'+n+'</h2><button class="subtle" data-act="close" aria-label="Close">'+He("x")+"</button></div>"+t,Rt("dialog").open||Rt("dialog").showModal(),xn()}var nn=()=>Rt("dialog").close(),Oe=(n,t,e,r="")=>'<button class="option" data-act="'+n+'">'+He(t)+"<span>"+e+(r?"<small>"+r+"</small>":"")+"</span>"+He("chevron-right")+"</button>",Nd="darb.earth.v2",gc=[],Td=!1;function N1(){Gi("Plan in Al Dhafra","<p>Find a place for an event in Al Dhafra with less disturbance to mapped vegetation.</p><h3>1. Compare locations</h3><p>Start with the Liwa example and choose <b>Find an alternative</b>. Compare the two sites and see how much vegetation each covers.</p><h3>2. Check for sensitive habitats</h3><p>Open <b>Habitats</b> to check agency records. Even a site with little mapped vegetation can overlap a sensitive dune habitat.</p><h3>3. Inspect the terrain</h3><p>Open <b>3D Studio</b> to compare slopes, turn on contours or draw an elevation profile.</p><small>Sites are illustrative. Your plans are saved in this browser. Use public locations only. Analysis sends outlines to this server. Agency checks share the selected boundary with EAD on request.</small>"+Oe("challenge","sparkles","Take the Liwa Challenge","Pick a site and uncover a habitat conflict")+Oe("event","tent","Plan in 3D","Place tents, parking and refill points")+Oe("time","history","Satellite time machine","Compare six dates across Al Dhafra")+Oe("sample","map-pin","Open Liwa example")+Oe("close","arrow-right","Continue exploring"))}function Fd(){let n=JSON.parse(localStorage.getItem(Nd)||"[]");if(!Array.isArray(n))throw Error("Browser storage is unavailable.");return n}async function ig(n=!1){if(Td)return;Td=!0;let t=pt,e=structuredClone(pt),r=JSON.stringify(pt);n&&(e.id=xc(),delete e.revision,e.name=e.name.slice(0,44)+" copy");let s=document.querySelector("header [data-act=save]");s.disabled=!0;try{{let a=Fd().filter(c=>c.id!==e.id);e.updated=Date.now(),localStorage.setItem(Nd,JSON.stringify([e,...a]))}pt===t&&(JSON.stringify(pt)===r&&(xi=!1),Object.assign(pt,{id:e.id,name:e.name,updated:e.updated,revision:e.revision}),gn&&Rt("planTitle")?Rt("planTitle").textContent=pt.name:bn()),gi("Saved in My plans on this browser.")}catch(a){Gi("Save interrupted","<p>"+Vn(a.message)+"</p>"+(a.status===409?Oe("saveCopy","copy","Save as a new plan")+Oe("plans","folder","My plans"):"")+Oe("download","download","Export GeoJSON"))}finally{s.disabled=!1,Td=!1}}async function sg(){gc=Fd();let n=gc;Gi("My plans","<p>Saved in this browser. Export GeoJSON for a portable copy.</p>"+(n.length?'<input id="filterPlans" type="search" placeholder="Find a saved plan" aria-label="Find a saved plan"/>':"")+'<div id="savedRows">'+n.map((t,e)=>'<div class="flex">'+Oe("load"+e,"folder-open",Vn(t.name),rn(t.area??t.A.area)+" ha \xB7 "+new Date(t.updated).toLocaleDateString()+(t.revision?" \xB7 v"+t.revision:""))+'<button class="subtle" aria-label="Delete plan" data-act="delete'+e+'">'+He("trash-2")+"</button></div>").join("")+'<p class="empty" '+(n.length?"hidden":"")+">No plans found.</p></div>"+Oe("new","file-plus-2","Draw a new site")+Oe("import","upload","Import GeoJSON")+Oe("sample","map-pin","Open Liwa example")),n.length&&(Rt("filterPlans").oninput=t=>{let e=0;Rt("savedRows").querySelectorAll(".flex").forEach((r,s)=>{r.hidden=!n[s].name.toLowerCase().includes(t.target.value.trim().toLowerCase()),r.hidden||e++}),Rt("savedRows").querySelector(".empty").hidden=!!e})}async function F1(n){let t=gc[n];confirm("Delete this saved plan?")&&(localStorage.setItem(Nd,JSON.stringify(Fd().filter(e=>e.id!==t.id))),t.id===pt.id&&(pt.id=xc(),delete pt.revision,xi=!0),await sg())}async function B1(n){if(!Xs())return;let e=gc[n];Hn("planner"),pt=e,Re="A",Ye="overview",xi=!1,nn(),fr("pan"),vn()}async function Ad(n){try{await n()}catch(t){Gi("Workspace unavailable","<p>"+Vn(t.message)+"</p>"+Oe("plans","refresh-cw","Retry"))}}async function z1(){if(Od("sat"),await cg(),!pt.A)throw Error("Unable to read environmental data.");hg()}async function ag(){try{await z1()}catch(n){Gi("Darb Earth is unavailable","<p>"+Vn(n.message)+"</p>"+Oe("retryStart","refresh-cw","Reconnect"))}}function lg(){Gi("Data sources",'<h3>Satellite time machine</h3><p>36 Sentinel-2 Level 2A scenes across six 6.4 km windows. Contains modified Copernicus Sentinel data (2018, 2020, 2022, 2024, 2025, 2026). See Scene details for acquisition IDs, dates and classification limits.</p><h3>3D surface \xB7 Copernicus GLO-30</h3><p><a href="https://registry.opendata.aws/copernicus-dem/" target="_blank">Copernicus DEM 2021 release</a>, mainly 2011\u20132015 observations. The nominal 30 m surface model includes trees and structures, with heights relative to EGM2008. Resampled for display. Solar lighting and vertical exaggeration are illustrative. Weather comes from <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> (CC BY 4.0) when requested.</p><small>'+ic+'</small><h3>Buildings \xB7 Microsoft</h3><p><a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank">Global ML Building Footprints</a> from the UAE extract, under <a href="https://cdla.dev/permissive-2-0/">CDLA Permissive 2.0</a>. Outlines are machine detections and may be incomplete or outdated. The twin uses a uniform 4 m display height. Terrain measurements exclude these extrusions.</p><h3>Land cover \xB7 2021</h3><p><a href="https://esa-worldcover.org/en/data-access" target="_blank">ESA WorldCover v200</a> at nominal 10 m resolution. Four local tiles cover the regional study window, which is not an administrative boundary. Data were reprojected to a metric grid and grouped into six classes. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>.</p><h3>Sentinel-2 \xB7 6 December 2026</h3><p>Two 4.2 \xD7 2.8 km windows around Liwa and Al Mirfa add a 20 m <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/" target="_blank">scene mask</a>. It flags extra vegetation, water and uncertain pixels. Current coverage of site '+Re+": "+li(pt[Re].sentinel*100,1)+'%. The satellite background is independent of these measurements.</p><h3>Official habitat checks</h3><p>Live counts from <a href="https://edp.ead.ae/" target="_blank">EAD</a> are requested only when you run a habitat check. No official polygons are bundled. Results are preliminary and do not establish land availability, ecological suitability or approval.</p><h3>Area and alternatives</h3><p>Areas use UTM 39N or 40N. Partial cells contribute by area. Sites over 10 km across use coarser data and cannot be optimized. Search translates your shape in 10 m steps. Always verify roads, ownership and protected boundaries locally.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026). Satellite tiles \xA9 Esri and contributors. Street tiles \xA9 OpenStreetMap contributors. Online basemaps request visible tiles from their providers.</small>')}function H1(){return{type:"FeatureCollection",features:[pt.A,pt.B,...pt.exclude.map(n=>({coords:n}))].map((n,t)=>{if(!n)return null;let e=n.coords.slice();e.reduce((a,[c,u],h)=>{let[d,p]=e[(h+1)%e.length];return a+c*p-u*d},0)<0&&e.reverse();let s=["A","B"][t]||"exclusion";return{type:"Feature",geometry:{type:"Polygon",coordinates:[[...e,e[0]]]},properties:{name:pt.name,event_layout:n.layout||void 0,role:s,area_m2:n.area,perimeter_m:n.perimeter,land_cover_m2:n.cover&&Object.fromEntries(Zs.map((a,c)=>[a,n.cover[c]])),grid_m:n.resolution,terrain_summary:n.terrain??null,terrain_credit:n.terrain?ic:void 0,projection:n.epsg,sentinel_fraction:n.sentinel,radius_m:pt.radius,refill_inputs:pt.inputs,checks:pt.checks[s],layer_order:Dd,source:"ESA WorldCover v200 CC BY 4.0 https://doi.org/10.5281/zenodo.7254221 \xB7 \xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026).",review:"Preliminary. Verify all boundaries locally."}}}).filter(Boolean)}}function V1(){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(H1(),null,2)],{type:"application/geo+json"})),n.download=pt.name.replace(/[^\p{L}\p{N} -]/gu,"")+" - Darb Earth.geojson",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e3)}function G1(){let[n,t,e]=pt.inputs;Rt("print").innerHTML="<h1>Darb Earth \xB7 "+Vn(pt.name)+"</h1><p>Al Dhafra \u2022 "+new Date().toLocaleString()+" \xB7 Preliminary site screening</p>"+["A","B"].filter(r=>pt[r]).map(r=>{let s=pt[r],a=pt.checks[r];return"<h2>Site "+r+" \xB7 "+rn(s.area)+" ha</h2><p>"+s.center.slice().reverse().map(c=>c.toFixed(6)).join(", ")+" \xB7 Perimeter "+li(s.perimeter)+" m \xB7 Grid "+s.resolution+" m</p><p>"+Zs.map((c,u)=>c+" "+rn(s.cover[u])+" ha").join(" \xB7 ")+(s.terrain?"</p><p>Surface elevation "+li(s.terrain.minimum,0)+" to "+li(s.terrain.maximum,0)+" m \xB7 Mean surface slope "+li(s.terrain.slope,1)+"\xB0":"")+"</p><p>Official checks: "+(a?Dd.map((c,u)=>c+" "+(a.counts[u]??"unknown")).join(" \xB7 ")+" ("+new Date(a.time).toLocaleString()+")":"not requested")+"</p>"}).join("")+"<h2>Refill scenario</h2><p>"+n+" visitor-days \xD7 "+t+" L \xD7 "+e+"% = "+li(n*t*e/100)+" L via refills. No measured savings.</p><p>Review access, land availability and official boundaries. Zero results cannot establish clearance. GeoJSON is available separately.</p><small>\xA9 ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. Contains modified Copernicus Sentinel data (2026) in the two sample windows. Official layers available through EAD. "+(pt.A.terrain?ic:"")+"</small>",window.print()}function Xs(){return!xi||confirm("Replace your current plan? Unsaved changes will be lost.")}function Ed(n){let t=n.type==="Feature"?n.geometry:n;if(t.type!=="Polygon"||t.coordinates.length!==1)throw Error("Use a single-ring GeoJSON Polygon without holes.");let e=t.coordinates[0].map(r=>r.slice(0,2));return JSON.stringify(e.at(-1))===JSON.stringify(e[0])&&e.pop(),e}Rt("geo").onchange=async n=>{let t=n.target.files[0];n.target.value="",!(!t||!Xs())&&await No(async()=>{if(t.size>1e6)throw Error("Use a GeoJSON file smaller than 1 MB.");let e=JSON.parse(await t.text()),r=e.type==="FeatureCollection"?e.features:[e];if(!r.length||r.length>27||r.slice(1).some(p=>!["B","exclusion"].includes(p.properties?.role)))throw Error("Choose a single Polygon or a Darb Earth export.");let s=r[0],a=r.filter(p=>p.properties?.role==="exclusion").map(Ed),c=await yn({coords:Ed(s),exclude:a}),u=r.find(p=>p.properties?.role==="B"),h=u?await yn({coords:Ed(u),exclude:a}):null;h&&(h.distance=Te.distance(_n([c.center])[0],_n([h.center])[0])),_c(c,String(s.properties?.name||t.name.replace(/\.[^.]*$/,"")).slice(0,50)),pt.exclude=a,pt.B=h,pt.total=null,[300,600,1e3,2e3].includes(s.properties?.radius_m)&&(pt.radius=s.properties.radius_m);let d=s.properties?.refill_inputs;Array.isArray(d)&&d.length===3&&d.every((p,m)=>Number.isFinite(p)&&p>=0&&p<=[1e7,100,100][m])&&(pt.inputs=d),xi=!0,fr("pan"),vn(),gi("Imported and reanalyzed. Recheck habitats for this plan.")})};var Uo=[],Wr=null;function Bd(){let n=Rt("search").value.trim().toLowerCase(),t=n.split(/[,\s]+/).map(Number);Uo=kd.filter(([e])=>e.toLowerCase().includes(n)),t.length===2&&t[0]>=22.5&&t[0]<=25.35&&t[1]>=51&&t[1]<=54.65&&Uo.unshift(["Coordinates",...t,16]),Rt("suggest").hidden=!1,Rt("suggest").innerHTML='<span class="eyebrow">'+(n?"Search results":"Explore Al Dhafra")+"</span>"+Uo.map(([e,r,s],a)=>'<button data-act="loc'+a+'">'+He("map-pin")+e+"<small>"+r.toFixed(3)+", "+s.toFixed(3)+"</small></button>").join("")+(Uo.length?"":"<p>Search a listed place or enter latitude, longitude within the region.</p>"),xn()}Rt("search").onfocus=Bd;Rt("search").oninput=Bd;Rt("search").onkeydown=n=>{n.key==="Enter"&&Uo.length&&Ys("loc0")};async function cg(){await No(async()=>{let n=await yn({coords:C1});_c(n,"Liwa Oasis"),pt.example=!0,pt.radius=600,xi=!1,fr("pan"),vn()})}var gn=null,Id=null,dr="planner",Vr=0,ug={step:0,choice:0,active:0},zd=["planner","twin","event","time","challenge"];function hg(){let n=location.hash.slice(1);Hn(zd.includes(n)?n:"planner")}function Hd(n){dr=n,document.body.dataset.view=n,document.querySelectorAll("nav [data-act],#mobileViews [data-act]").forEach(e=>{let r=e.dataset.act===(n==="event"?"twin":n);e.classList.toggle("selected",r),r?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")});let t=n==="planner"?"":"#"+n;location.hash!==t&&history.replaceState(null,"",location.pathname+location.search+t)}function W1(){++Vr,Id?.(),Id=null,Rt("feature").hidden=!0,Rt("feature").replaceChildren(),document.body.classList.remove("featureOpen")}async function Hn(n){if(Di||!pt.A)return;if(be!=="pan")return gi("Finish drawing or cancel before changing views.");if(nn(),gn&&vc(),W1(),Hd(n),window.scrollTo(0,0),n==="planner"){Te.invalidateSize(),Wr==null&&vn();return}if(n==="twin"||n==="event")return q1(n==="event");let t=Vr;document.body.classList.add("featureOpen"),Rt("feature").hidden=!1,Rt("feature").innerHTML='<div id="featureBusy" role="status">Opening '+(n==="time"?"satellite archive":"Liwa Challenge")+"\u2026</div>";try{let e=await fetch(n==="time"?"/archive/index.json":"/liwa.json",{signal:AbortSignal.timeout(3e4)});if(!e.ok)throw Error();let r=await e.json();if(t!==Vr)return;let s=document.createElement("div");Rt("feature").replaceChildren(s),Id=n==="time"?$m(s,r,pt[Re],xn):Jm(s,r,async(a,c)=>{if(Xs())try{let u=await yn({coords:a.coords});if(t!==Vr)return;_c(u,"Liwa \xB7 Site "+c),pt.example=!0,pt.origin=c,xi=!1,pt.checks.A={counts:a.counts,archived:!0,time:Date.parse(a.time)},Fo(),bn(),Hn("event")}catch(u){Gi("Unable to open site","<p>"+Vn(u.message)+"</p>")}},ug)}catch(e){if(Vr!==t)return;console.error(e),Rt("feature").innerHTML='<div id="featureBusy"><button class="green" data-act="'+n+'">Could not load view \xB7 Retry</button></div>'}}window.addEventListener("hashchange",hg);function q1(n=!1){if(!(gn||Di||!pt.A)){if(be!=="pan")return gi("Finish your outline before opening the 3D twin.");nn(),document.body.classList.add("in3d"),document.querySelector('nav [data-act="planner"]').classList.remove("selected"),Hd(n?"event":"twin"),gn=Wm({studio:n,changed:()=>{xi=!0},state:pt,selected:Re,api:yn,ink:xn,onSelect:t=>{Re=t},leave:vc}),window.scrollTo(0,0)}}function vc(n=!1){gn&&(Rt("stage").append(Rt("toast")),gn(),gn=null,Hd("planner"),document.body.classList.remove("in3d"),document.querySelector('nav [data-act="planner"]').classList.add("selected"),document.querySelector('nav [data-act="twin"]').classList.remove("selected"),Te.invalidateSize(),Fo(),bn(),window.scrollTo(0,0),n&&(pt.B?(Ye="compare",bn(),vn()):mc()))}function Ys(n){if(!(n==="editTools"&&be!=="pan")){if(["edit","move","exclude"].includes(n)&&nn(),n==="retryStart")return nn(),ag();if(n==="guide")return N1();if(n==="saveCopy")return nn(),ig(!0);if(zd.includes(n))return Hn(n);if(n==="layoutFile"){nn();let t=pt[Re].layout;if(!t)return;let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(If(t),null,2)],{type:"application/geo+json"})),e.download="Darb-Earth-layout.geojson",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e3);return}if(dr!=="planner"&&["new","sample","import"].includes(n)&&Hn("planner"),gn&&["planner","import","new","sample"].includes(n)&&vc(),!(Di&&!["close","plus","minus","fit","sat","cover","street"].includes(n))){if(n==="close"){nn();return}if(n.startsWith("loc")){let[t,e,r,s]=Uo[+n.slice(3)];Rt("suggest").hidden=!0,Rt("search").blur(),Rt("search").value="",Wr&&Te.removeLayer(Wr),t==="Al Dhafra"?Ld():(Te.setView([e,r],s,{animate:!1}),Wr=Ve.default.circleMarker([e,r],{color:"white",weight:3,fillColor:"#136ac3",fillOpacity:1,radius:7,interactive:!1}).addTo(Te)),gi("Viewing "+t+". Draw a site to analyze this location.");return}if(n==="search"){Rt("suggest").hidden?Bd():Rt("suggest").hidden=!0;return}if(["sat","street","cover"].includes(n)){Od(n);return}if(n==="extent")return Ld();if(n==="fit"||n==="planner")return vn();if(n==="plus")return Te.zoomIn();if(n==="minus")return Te.zoomOut();if(n==="cancel"||n==="pan")return fr("pan");if(n==="back"){["draw","exclude"].includes(be)?Fe.pop():hr.length&&(Fe=hr.pop()),Gr();return}if(n==="finish")return Ud();if(be!=="pan")return gi("Finish the outline or cancel drawing first.");if(pt.A){if(["overview","checks","water","compare"].includes(n)){Ye=n,bn(),Rt("insight").scrollTop=0;return}if(["A","B"].includes(n))return qs(n);if(n==="reviewB"){Ye="checks",qs("B");return}if(n==="find")return Rt("stage").scrollIntoView({block:"nearest"}),mc();if(n==="runChecks")return No(async()=>{let t=Re,e=await yn({coords:pt[t].coords},"ead");pt.checks[t]={counts:e.counts,time:Date.now()},xi=!0,gi(e.counts.some(r=>r===null)?"Some official checks are unavailable. Retry later.":"Official counts updated for site "+t)});if(n==="reject"||n==="undoEx")return No(async()=>{let t=pt.exclude.slice();n==="reject"?t.push(pt.B.coords):t.pop();let e=await yn({coords:pt.A.coords,exclude:t});pt.A=e,pt.exclude=t,pt.B=null,delete pt.checks.B,Re="A",Ye="overview",xi=!0,Fo()}).then(()=>{n==="reject"&&!pt.B&&mc()});if(n==="clearB"){pt.B=null,delete pt.checks.B,Ye="overview",xi=!0,qs("A"),vn();return}if(n==="settings")return Gi("Alternative search",'<p>Translate site A without rotating or resizing it. Positions are 10 m apart. The search skips drawn exclusions, built-up areas, cropland, water, wetlands and unknown cells.</p><label>Maximum move from A<select id="radius">'+[300,600,1e3,2e3].map(t=>'<option value="'+t+'" '+(t===pt.radius?"selected":"")+">"+li(t)+" m</option>").join("")+'</select></label><button class="green wide" data-act="applyRadius">Apply and search</button>');if(n==="applyRadius")return pt.radius=+Rt("radius").value,nn(),mc();if(n==="rename"){Gi("Site name",'<label>Plan name<input id="rename" maxlength="50" value="'+Vn(pt.name)+'"></label><button class="green wide" data-act="update">Update name</button>'),Rt("rename").select();return}if(n==="update"){if(!Rt("rename").value.trim())return;pt.name=Rt("rename").value.trim(),xi=!0,nn(),bn();return}if(n==="exports")return Gi("Export plan",(pt[Re].layout?Oe("layoutFile","tent","3D event layout","Individual structures and guide links \xB7 GeoJSON"):"")+Oe("download","file-json","GeoJSON","Footprints, exclusions and assessment results")+Oe("print","printer","Print site brief","Print or save as PDF in your browser"));if(n==="plans")return Ad(sg);if(n==="sources")return lg();if(n==="editTools")return Gi("Edit site",Oe("edit","square-dashed-mouse-pointer","Edit boundary","Adjust the outline point by point")+Oe("move","move","Move site","Keep the shape and move the whole footprint")+Oe("exclude","square-dashed","Add exclusion","Keep an area out of the alternative search")+Oe("rename","pencil","Rename plan"));if(n==="menu")return Gi("Plans & tools",Oe("plans","folder","My plans")+Oe("exports","download","Export or print plan")+Oe("import","upload","Import GeoJSON")+Oe("sources","layers","Data sources")+Oe("guide","info","Explore Darb Earth"));if(n.startsWith("delete"))return Ad(()=>F1(+n.slice(6)));if(n.startsWith("load"))return Ad(()=>B1(+n.slice(4)));if(n==="save")return ig();if(n==="copy")return navigator.clipboard.writeText(pt[Re].center.slice().reverse().map(t=>t.toFixed(6)).join(", ")).then(()=>gi("Coordinates copied.")).catch(()=>gi("Clipboard unavailable."));if(nn(),n==="download")return V1();if(n==="print")return G1();if(n==="sample"&&Xs())return cg();if(n==="import")return Rt("geo").click();if(n==="draw"||n==="new"){Xs()&&(fr("draw"),Rt("stage").scrollIntoView({block:"nearest"}));return}if(["exclude","edit","move"].includes(n))return fr(n)}}}}document.addEventListener("exportlayout",()=>Ys("layoutFile"));document.addEventListener("click",n=>{for(let e of document.querySelectorAll("details.floating[open]"))(!e.contains(n.target)||n.target.closest("button"))&&(e.open=!1);n.target.closest("#searchBox")||(Rt("suggest").hidden=!0);let t=n.target.closest("button[data-act]");t&&!t.disabled&&Ys(t.dataset.act)});document.addEventListener("keydown",n=>{if(!Rt("darbChat")?.open){if(n.key==="Escape"&&document.querySelector("details.floating[open]")){document.querySelector("details.floating[open]").open=!1;return}if(n.key==="Escape"&&!Rt("dialog").open&&!document.querySelector("#timeSources[open]")&&!Rt("feature").firstElementChild?.shadowRoot?.querySelector("dialog[open]")){if(gn&&Rt("twin").classList.contains("expanded"))return Rt("twin").querySelector("[data-model=expand]").click();if(gn)return vc();if(dr!=="planner")return Hn("planner");Rt("suggest").hidden=!0,be!=="pan"&&!Di&&fr("pan")}n.key==="Enter"&&n.target.id==="rename"&&Ys("update"),n.key==="Enter"&&be!=="pan"&&!Di&&n.target.tagName!=="BUTTON"&&n.target.tagName!=="INPUT"&&Ud()}});document.addEventListener("input",n=>{n.target.dataset.water!=null&&(xi=!0,og())});window.addEventListener("beforeunload",n=>{(xi||be!=="pan")&&(n.preventDefault(),n.returnValue=!0)});new ResizeObserver(()=>Te.invalidateSize()).observe(Rt("stage"));xn();ag();Bf({ink:xn,snapshot(){return{view:dr,progress:ug,state:pt,selected:Re,tab:Ye}},async navigate(n,t){if(be!=="pan"||Di)return gi("Finish your current task first.");if(n==="sources")return lg();if(["checks","water","find"].includes(n)){dr!=="planner"&&await Hn("planner"),n==="find"&&pt.B&&(n="compare"),await Ys(n),n!=="find"&&innerWidth<=850&&Rt("siteTop").scrollIntoView();return}if(n==="brief"){dr!=="event"&&await Hn("event");let e=Vr;for(let r=0;r<160;r++){if(dr!=="event"||Vr!==e)return;let s=Rt("eventForm");if(s){for(let[a,c]of Object.entries(t))s.elements[a]&&(s.elements[a].value=c);s.elements.tents.dispatchEvent(new Event("input",{bubbles:!0})),Rt("fitNotice").textContent="Darb filled your brief. Review the fields, then generate.",s.scrollIntoView({block:"nearest"});return}if(Rt("spin")?.hidden&&Rt("eventPanel")?.classList.contains("sceneLoading"))break;await new Promise(a=>setTimeout(a,100))}return gi("Could not fill this brief. Check the site or try again.")}if(zd.includes(n)&&n!==dr)return Hn(n)}});})();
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
