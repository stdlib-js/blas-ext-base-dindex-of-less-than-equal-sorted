"use strict";var f=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var x=f(function(F,L){
var l=require('@stdlib/math-base-assert-is-nan/dist'),R=require('@stdlib/math-base-special-floor/dist'),p=require('@stdlib/blas-ext-base-dindex-of-less-than-equal/dist').ndarray;function _(e,r,i,u,n){var v,t,O,a,d,q,s,o;if(e<=0)return-1;if(q=i[n],s=i[n+(e-1)*u],l(q)||l(s))return p(e,r,i,u,n);if(q<=s)return q<=r?0:-1;for(a=0,d=e;a<d;){if(t=a+R((d-a)/2),o=i[n+t*u],l(o))return O=n+a*u,v=p(e-a,r,i,u,O),v<0?v:v+a;o<=r?d=t:a=t+1}return a===e?-1:a}L.exports=_
});var h=f(function(G,T){
var m=require('@stdlib/strided-base-stride2offset/dist'),w=x();function b(e,r,i,u){return w(e,r,i,u,m(e,u))}T.exports=b
});var j=f(function(H,c){
var g=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),S=h(),k=x();g(S,"ndarray",k);c.exports=S
});var z=require("path").join,A=require('@stdlib/utils-try-require/dist'),B=require('@stdlib/assert-is-error/dist'),C=j(),y,E=A(z(__dirname,"./native.js"));B(E)?y=C:y=E;module.exports=y;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
