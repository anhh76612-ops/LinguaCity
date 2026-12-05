(()=>{var zg=Object.create;var Iu=Object.defineProperty;var Og=Object.getOwnPropertyDescriptor;var Fg=Object.getOwnPropertyNames;var Bg=Object.getPrototypeOf,kg=Object.prototype.hasOwnProperty;var ve=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Hg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fg(t))!kg.call(n,s)&&s!==e&&Iu(n,s,{get:()=>t[s],enumerable:!(i=Og(t,s))||i.enumerable});return n};var Vg=(n,t,e)=>(e=n!=null?zg(Bg(n)):{},Hg(t||!n||!n.__esModule?Iu(e,"default",{value:n,enumerable:!0}):e,n));var vm=ve((ym,So)=>{(function(){var n,t,e,i,s,r,o,a,c,l,h,u,d,p,x;e=Math.floor,l=Math.min,t=function(g,m){return g<m?-1:g>m?1:0},c=function(g,m,f,y,_){var M;if(f==null&&(f=0),_==null&&(_=t),f<0)throw new Error("lo must be non-negative");for(y==null&&(y=g.length);f<y;)M=e((f+y)/2),_(m,g[M])<0?y=M:f=M+1;return[].splice.apply(g,[f,f-f].concat(m)),m},r=function(g,m,f){return f==null&&(f=t),g.push(m),p(g,0,g.length-1,f)},s=function(g,m){var f,y;return m==null&&(m=t),f=g.pop(),g.length?(y=g[0],g[0]=f,x(g,0,m)):y=f,y},a=function(g,m,f){var y;return f==null&&(f=t),y=g[0],g[0]=m,x(g,0,f),y},o=function(g,m,f){var y;return f==null&&(f=t),g.length&&f(g[0],m)<0&&(y=[g[0],m],m=y[0],g[0]=y[1],x(g,0,f)),m},i=function(g,m){var f,y,_,M,b,S,A,P;for(m==null&&(m=t),S=function(){P=[];for(var E=0,v=e(g.length/2);0<=v?E<v:E>v;0<=v?E++:E--)P.push(E);return P}.apply(this).reverse(),A=[],y=0,M=S.length;y<M;y++)f=S[y],A.push(x(g,f,m));return A},d=function(g,m,f){var y;if(f==null&&(f=t),y=g.indexOf(m),y!==-1)return p(g,0,y,f),x(g,y,f)},h=function(g,m,f){var y,_,M,b,S;if(f==null&&(f=t),_=g.slice(0,m),!_.length)return _;for(i(_,f),S=g.slice(m),M=0,b=S.length;M<b;M++)y=S[M],o(_,y,f);return _.sort(f).reverse()},u=function(g,m,f){var y,_,M,b,S,A,P,E,v,w;if(f==null&&(f=t),m*10<=g.length){if(b=g.slice(0,m).sort(f),!b.length)return b;for(M=b[b.length-1],E=g.slice(m),S=0,P=E.length;S<P;S++)y=E[S],f(y,M)<0&&(c(b,y,0,null,f),b.pop(),M=b[b.length-1]);return b}for(i(g,f),w=[],_=A=0,v=l(m,g.length);0<=v?A<v:A>v;_=0<=v?++A:--A)w.push(s(g,f));return w},p=function(g,m,f,y){var _,M,b;for(y==null&&(y=t),_=g[f];f>m;){if(b=f-1>>1,M=g[b],y(_,M)<0){g[f]=M,f=b;continue}break}return g[f]=_},x=function(g,m,f){var y,_,M,b,S;for(f==null&&(f=t),_=g.length,S=m,M=g[m],y=2*m+1;y<_;)b=y+1,b<_&&!(f(g[y],g[b])<0)&&(y=b),g[m]=g[y],m=y,y=2*m+1;return g[m]=M,p(g,S,m,f)},n=function(){g.push=r,g.pop=s,g.replace=a,g.pushpop=o,g.heapify=i,g.updateItem=d,g.nlargest=h,g.nsmallest=u;function g(m){this.cmp=m??t,this.nodes=[]}return g.prototype.push=function(m){return r(this.nodes,m,this.cmp)},g.prototype.pop=function(){return s(this.nodes,this.cmp)},g.prototype.peek=function(){return this.nodes[0]},g.prototype.contains=function(m){return this.nodes.indexOf(m)!==-1},g.prototype.replace=function(m){return a(this.nodes,m,this.cmp)},g.prototype.pushpop=function(m){return o(this.nodes,m,this.cmp)},g.prototype.heapify=function(){return i(this.nodes,this.cmp)},g.prototype.updateItem=function(m){return d(this.nodes,m,this.cmp)},g.prototype.clear=function(){return this.nodes=[]},g.prototype.empty=function(){return this.nodes.length===0},g.prototype.size=function(){return this.nodes.length},g.prototype.clone=function(){var m;return m=new g,m.nodes=this.nodes.slice(0),m},g.prototype.toArray=function(){return this.nodes.slice(0)},g.prototype.insert=g.prototype.push,g.prototype.top=g.prototype.peek,g.prototype.front=g.prototype.peek,g.prototype.has=g.prototype.contains,g.prototype.copy=g.prototype.clone,g}(),typeof So<"u"&&So!==null&&So.exports?So.exports=n:window.Heap=n}).call(ym)});var wo=ve((wT,Mm)=>{Mm.exports=vm()});var Ac=ve((TT,bm)=>{function yE(n,t,e){this.x=n,this.y=t,this.walkable=e===void 0?!0:e}bm.exports=yE});var _n=ve((AT,Em)=>{var vE={Always:1,Never:2,IfAtMostOneObstacle:3,OnlyWhenNoObstacles:4};Em.exports=vE});var Tm=ve((RT,wm)=>{var Sm=Ac(),Rc=_n();function gi(n,t,e){var i;typeof n!="object"?i=n:(t=n.length,i=n[0].length,e=n),this.width=i,this.height=t,this.nodes=this._buildNodes(i,t,e)}gi.prototype._buildNodes=function(n,t,e){var i,s,r=new Array(t);for(i=0;i<t;++i)for(r[i]=new Array(n),s=0;s<n;++s)r[i][s]=new Sm(s,i);if(e===void 0)return r;if(e.length!==t||e[0].length!==n)throw new Error("Matrix size does not fit");for(i=0;i<t;++i)for(s=0;s<n;++s)e[i][s]&&(r[i][s].walkable=!1);return r};gi.prototype.getNodeAt=function(n,t){return this.nodes[t][n]};gi.prototype.isWalkableAt=function(n,t){return this.isInside(n,t)&&this.nodes[t][n].walkable};gi.prototype.isInside=function(n,t){return n>=0&&n<this.width&&t>=0&&t<this.height};gi.prototype.setWalkableAt=function(n,t,e){this.nodes[t][n].walkable=e};gi.prototype.getNeighbors=function(n,t){var e=n.x,i=n.y,s=[],r=!1,o=!1,a=!1,c=!1,l=!1,h=!1,u=!1,d=!1,p=this.nodes;if(this.isWalkableAt(e,i-1)&&(s.push(p[i-1][e]),r=!0),this.isWalkableAt(e+1,i)&&(s.push(p[i][e+1]),a=!0),this.isWalkableAt(e,i+1)&&(s.push(p[i+1][e]),l=!0),this.isWalkableAt(e-1,i)&&(s.push(p[i][e-1]),u=!0),t===Rc.Never)return s;if(t===Rc.OnlyWhenNoObstacles)o=u&&r,c=r&&a,h=a&&l,d=l&&u;else if(t===Rc.IfAtMostOneObstacle)o=u||r,c=r||a,h=a||l,d=l||u;else if(t===Rc.Always)o=!0,c=!0,h=!0,d=!0;else throw new Error("Incorrect value of diagonalMovement");return o&&this.isWalkableAt(e-1,i-1)&&s.push(p[i-1][e-1]),c&&this.isWalkableAt(e+1,i-1)&&s.push(p[i-1][e+1]),h&&this.isWalkableAt(e+1,i+1)&&s.push(p[i+1][e+1]),d&&this.isWalkableAt(e-1,i+1)&&s.push(p[i+1][e-1]),s};gi.prototype.clone=function(){var n,t,e=this.width,i=this.height,s=this.nodes,r=new gi(e,i),o=new Array(i);for(n=0;n<i;++n)for(o[n]=new Array(e),t=0;t<e;++t)o[n][t]=new Sm(t,n,s[n][t].walkable);return r.nodes=o,r};wm.exports=gi});var ki=ve(Bi=>{function mu(n){for(var t=[[n.x,n.y]];n.parent;)n=n.parent,t.push([n.x,n.y]);return t.reverse()}Bi.backtrace=mu;function ME(n,t){var e=mu(n),i=mu(t);return e.concat(i.reverse())}Bi.biBacktrace=ME;function bE(n){var t,e=0,i,s,r,o;for(t=1;t<n.length;++t)i=n[t-1],s=n[t],r=i[0]-s[0],o=i[1]-s[1],e+=Math.sqrt(r*r+o*o);return e}Bi.pathLength=bE;function gu(n,t,e,i){var s=Math.abs,r=[],o,a,c,l,h,u;for(c=s(e-n),l=s(i-t),o=n<e?1:-1,a=t<i?1:-1,h=c-l;r.push([n,t]),!(n===e&&t===i);)u=2*h,u>-l&&(h=h-l,n=n+o),u<c&&(h=h+c,t=t+a);return r}Bi.interpolate=gu;function EE(n){var t=[],e=n.length,i,s,r,o,a,c;if(e<2)return t;for(a=0;a<e-1;++a)for(i=n[a],s=n[a+1],r=gu(i[0],i[1],s[0],s[1]),o=r.length,c=0;c<o-1;++c)t.push(r[c]);return t.push(n[e-1]),t}Bi.expandPath=EE;function SE(n,t){var e=t.length,i=t[0][0],s=t[0][1],r=t[e-1][0],o=t[e-1][1],a,c,l,h,u,d,p,x,g,m,f;for(a=i,c=s,u=[[a,c]],d=2;d<e;++d){for(x=t[d],l=x[0],h=x[1],g=gu(a,c,l,h),f=!1,p=1;p<g.length;++p)if(m=g[p],!n.isWalkableAt(m[0],m[1])){f=!0;break}f&&(lastValidCoord=t[d-1],u.push(lastValidCoord),a=lastValidCoord[0],c=lastValidCoord[1])}return u.push([r,o]),u}Bi.smoothenPath=SE;function wE(n){if(n.length<3)return n;var t=[],e=n[0][0],i=n[0][1],s=n[1][0],r=n[1][1],o=s-e,a=r-i,c,l,h,u,d,p;for(d=Math.sqrt(o*o+a*a),o/=d,a/=d,t.push([e,i]),p=2;p<n.length;p++)c=s,l=r,h=o,u=a,s=n[p][0],r=n[p][1],o=s-c,a=r-l,d=Math.sqrt(o*o+a*a),o/=d,a/=d,(o!==h||a!==u)&&t.push([c,l]);return t.push([s,r]),t}Bi.compressPath=wE});var vr=ve((PT,Am)=>{Am.exports={manhattan:function(n,t){return n+t},euclidean:function(n,t){return Math.sqrt(n*n+t*t)},octile:function(n,t){var e=Math.SQRT2-1;return n<t?e*n+t:e*t+n},chebyshev:function(n,t){return Math.max(n,t)}}});var Pc=ve((IT,Cm)=>{var TE=wo(),AE=ki(),xu=vr(),Cc=_n();function Rm(n){n=n||{},this.allowDiagonal=n.allowDiagonal,this.dontCrossCorners=n.dontCrossCorners,this.heuristic=n.heuristic||xu.manhattan,this.weight=n.weight||1,this.diagonalMovement=n.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Cc.OnlyWhenNoObstacles:this.diagonalMovement=Cc.IfAtMostOneObstacle:this.diagonalMovement=Cc.Never),this.diagonalMovement===Cc.Never?this.heuristic=n.heuristic||xu.manhattan:this.heuristic=n.heuristic||xu.octile}Rm.prototype.findPath=function(n,t,e,i,s){var r=new TE(function(b,S){return b.f-S.f}),o=s.getNodeAt(n,t),a=s.getNodeAt(e,i),c=this.heuristic,l=this.diagonalMovement,h=this.weight,u=Math.abs,d=Math.SQRT2,p,x,g,m,f,y,_,M;for(o.g=0,o.f=0,r.push(o),o.opened=!0;!r.empty();){if(p=r.pop(),p.closed=!0,p===a)return AE.backtrace(a);for(x=s.getNeighbors(p,l),m=0,f=x.length;m<f;++m)g=x[m],!g.closed&&(y=g.x,_=g.y,M=p.g+(y-p.x===0||_-p.y===0?1:d),(!g.opened||M<g.g)&&(g.g=M,g.h=g.h||h*c(u(y-e),u(_-i)),g.f=g.g+g.h,g.parent=p,g.opened?r.updateItem(g):(r.push(g),g.opened=!0)))}return[]};Cm.exports=Rm});var Lm=ve((LT,Im)=>{var Pm=Pc();function Ic(n){Pm.call(this,n);var t=this.heuristic;this.heuristic=function(e,i){return t(e,i)*1e6}}Ic.prototype=new Pm;Ic.prototype.constructor=Ic;Im.exports=Ic});var Nm=ve((DT,Um)=>{var RE=ki(),_u=_n();function Dm(n){n=n||{},this.allowDiagonal=n.allowDiagonal,this.dontCrossCorners=n.dontCrossCorners,this.diagonalMovement=n.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=_u.OnlyWhenNoObstacles:this.diagonalMovement=_u.IfAtMostOneObstacle:this.diagonalMovement=_u.Never)}Dm.prototype.findPath=function(n,t,e,i,s){var r=[],o=this.diagonalMovement,a=s.getNodeAt(n,t),c=s.getNodeAt(e,i),l,h,u,d,p;for(r.push(a),a.opened=!0;r.length;){if(u=r.shift(),u.closed=!0,u===c)return RE.backtrace(c);for(l=s.getNeighbors(u,o),d=0,p=l.length;d<p;++d)h=l[d],!(h.closed||h.opened)&&(r.push(h),h.opened=!0,h.parent=u)}return[]};Um.exports=Dm});var Fm=ve((UT,Om)=>{var zm=Pc();function Lc(n){zm.call(this,n),this.heuristic=function(t,e){return 0}}Lc.prototype=new zm;Lc.prototype.constructor=Lc;Om.exports=Lc});var Uc=ve((NT,Vm)=>{var Bm=wo(),km=ki(),yu=vr(),Dc=_n();function Hm(n){n=n||{},this.allowDiagonal=n.allowDiagonal,this.dontCrossCorners=n.dontCrossCorners,this.diagonalMovement=n.diagonalMovement,this.heuristic=n.heuristic||yu.manhattan,this.weight=n.weight||1,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Dc.OnlyWhenNoObstacles:this.diagonalMovement=Dc.IfAtMostOneObstacle:this.diagonalMovement=Dc.Never),this.diagonalMovement===Dc.Never?this.heuristic=n.heuristic||yu.manhattan:this.heuristic=n.heuristic||yu.octile}Hm.prototype.findPath=function(n,t,e,i,s){var r=function(E,v){return E.f-v.f},o=new Bm(r),a=new Bm(r),c=s.getNodeAt(n,t),l=s.getNodeAt(e,i),h=this.heuristic,u=this.diagonalMovement,d=this.weight,p=Math.abs,x=Math.SQRT2,g,m,f,y,_,M,b,S,A=1,P=2;for(c.g=0,c.f=0,o.push(c),c.opened=A,l.g=0,l.f=0,a.push(l),l.opened=P;!o.empty()&&!a.empty();){for(g=o.pop(),g.closed=!0,m=s.getNeighbors(g,u),y=0,_=m.length;y<_;++y)if(f=m[y],!f.closed){if(f.opened===P)return km.biBacktrace(g,f);M=f.x,b=f.y,S=g.g+(M-g.x===0||b-g.y===0?1:x),(!f.opened||S<f.g)&&(f.g=S,f.h=f.h||d*h(p(M-e),p(b-i)),f.f=f.g+f.h,f.parent=g,f.opened?o.updateItem(f):(o.push(f),f.opened=A))}for(g=a.pop(),g.closed=!0,m=s.getNeighbors(g,u),y=0,_=m.length;y<_;++y)if(f=m[y],!f.closed){if(f.opened===A)return km.biBacktrace(f,g);M=f.x,b=f.y,S=g.g+(M-g.x===0||b-g.y===0?1:x),(!f.opened||S<f.g)&&(f.g=S,f.h=f.h||d*h(p(M-n),p(b-t)),f.f=f.g+f.h,f.parent=g,f.opened?a.updateItem(f):(a.push(f),f.opened=P))}}return[]};Vm.exports=Hm});var Xm=ve((zT,Wm)=>{var Gm=Uc();function Nc(n){Gm.call(this,n);var t=this.heuristic;this.heuristic=function(e,i){return t(e,i)*1e6}}Nc.prototype=new Gm;Nc.prototype.constructor=Nc;Wm.exports=Nc});var Zm=ve((OT,$m)=>{var qm=ki(),vu=_n();function Ym(n){n=n||{},this.allowDiagonal=n.allowDiagonal,this.dontCrossCorners=n.dontCrossCorners,this.diagonalMovement=n.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=vu.OnlyWhenNoObstacles:this.diagonalMovement=vu.IfAtMostOneObstacle:this.diagonalMovement=vu.Never)}Ym.prototype.findPath=function(n,t,e,i,s){var r=s.getNodeAt(n,t),o=s.getNodeAt(e,i),a=[],c=[],l,h,u,d=this.diagonalMovement,p=0,x=1,g,m;for(a.push(r),r.opened=!0,r.by=p,c.push(o),o.opened=!0,o.by=x;a.length&&c.length;){for(u=a.shift(),u.closed=!0,l=s.getNeighbors(u,d),g=0,m=l.length;g<m;++g)if(h=l[g],!h.closed){if(h.opened){if(h.by===x)return qm.biBacktrace(u,h);continue}a.push(h),h.parent=u,h.opened=!0,h.by=p}for(u=c.shift(),u.closed=!0,l=s.getNeighbors(u,d),g=0,m=l.length;g<m;++g)if(h=l[g],!h.closed){if(h.opened){if(h.by===p)return qm.biBacktrace(h,u);continue}c.push(h),h.parent=u,h.opened=!0,h.by=x}}return[]};$m.exports=Ym});var jm=ve((FT,Km)=>{var Jm=Uc();function zc(n){Jm.call(this,n),this.heuristic=function(t,e){return 0}}zc.prototype=new Jm;zc.prototype.constructor=zc;Km.exports=zc});var ng=ve((kT,eg)=>{var BT=ki(),Mu=vr(),Qm=Ac(),Oc=_n();function tg(n){n=n||{},this.allowDiagonal=n.allowDiagonal,this.dontCrossCorners=n.dontCrossCorners,this.diagonalMovement=n.diagonalMovement,this.heuristic=n.heuristic||Mu.manhattan,this.weight=n.weight||1,this.trackRecursion=n.trackRecursion||!1,this.timeLimit=n.timeLimit||1/0,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Oc.OnlyWhenNoObstacles:this.diagonalMovement=Oc.IfAtMostOneObstacle:this.diagonalMovement=Oc.Never),this.diagonalMovement===Oc.Never?this.heuristic=n.heuristic||Mu.manhattan:this.heuristic=n.heuristic||Mu.octile}tg.prototype.findPath=function(n,t,e,i,s){var r=0,o=new Date().getTime(),a=function(m,f){return this.heuristic(Math.abs(f.x-m.x),Math.abs(f.y-m.y))}.bind(this),c=function(m,f){return m.x===f.x||m.y===f.y?1:Math.SQRT2},l=function(m,f,y,_,M){if(r++,this.timeLimit>0&&new Date().getTime()-o>this.timeLimit*1e3)return 1/0;var b=f+a(m,u)*this.weight;if(b>y)return b;if(m==u)return _[M]=[m.x,m.y],m;var S,A,P,E,v=s.getNeighbors(m,this.diagonalMovement);for(P=0,S=1/0;E=v[P];++P){if(this.trackRecursion&&(E.retainCount=E.retainCount+1||1,E.tested!==!0&&(E.tested=!0)),A=l(E,f+c(m,E),y,_,M+1),A instanceof Qm)return _[M]=[m.x,m.y],A;this.trackRecursion&&--E.retainCount===0&&(E.tested=!1),A<S&&(S=A)}return S}.bind(this),h=s.getNodeAt(n,t),u=s.getNodeAt(e,i),d=a(h,u),p,x,g;for(p=0;;++p){if(x=[],g=l(h,0,d,x,0),g===1/0)return[];if(g instanceof Qm)return x;d=g}return[]};eg.exports=tg});var To=ve((VT,rg)=>{var CE=wo(),ig=ki(),sg=vr(),HT=_n();function bu(n){n=n||{},this.heuristic=n.heuristic||sg.manhattan,this.trackJumpRecursion=n.trackJumpRecursion||!1}bu.prototype.findPath=function(n,t,e,i,s){var r=this.openList=new CE(function(l,h){return l.f-h.f}),o=this.startNode=s.getNodeAt(n,t),a=this.endNode=s.getNodeAt(e,i),c;for(this.grid=s,o.g=0,o.f=0,r.push(o),o.opened=!0;!r.empty();){if(c=r.pop(),c.closed=!0,c===a)return ig.expandPath(ig.backtrace(a));this._identifySuccessors(c)}return[]};bu.prototype._identifySuccessors=function(n){var t=this.grid,e=this.heuristic,i=this.openList,s=this.endNode.x,r=this.endNode.y,o,a,c,l,h,u=n.x,d=n.y,p,x,g,m,f,y,_,M=Math.abs,b=Math.max;for(o=this._findNeighbors(n),l=0,h=o.length;l<h;++l)if(a=o[l],c=this._jump(a[0],a[1],u,d),c){if(p=c[0],x=c[1],_=t.getNodeAt(p,x),_.closed)continue;f=sg.octile(M(p-u),M(x-d)),y=n.g+f,(!_.opened||y<_.g)&&(_.g=y,_.h=_.h||e(M(p-s),M(x-r)),_.f=_.g+_.h,_.parent=n,_.opened?i.updateItem(_):(i.push(_),_.opened=!0))}};rg.exports=bu});var cg=ve((GT,ag)=>{var og=To(),PE=_n();function Mr(n){og.call(this,n)}Mr.prototype=new og;Mr.prototype.constructor=Mr;Mr.prototype._jump=function(n,t,e,i){var s=this.grid,r=n-e,o=t-i;if(!s.isWalkableAt(n,t))return null;if(this.trackJumpRecursion===!0&&(s.getNodeAt(n,t).tested=!0),s.getNodeAt(n,t)===this.endNode)return[n,t];if(r!==0){if(s.isWalkableAt(n,t-1)&&!s.isWalkableAt(n-r,t-1)||s.isWalkableAt(n,t+1)&&!s.isWalkableAt(n-r,t+1))return[n,t]}else if(o!==0){if(s.isWalkableAt(n-1,t)&&!s.isWalkableAt(n-1,t-o)||s.isWalkableAt(n+1,t)&&!s.isWalkableAt(n+1,t-o))return[n,t];if(this._jump(n+1,t,n,t)||this._jump(n-1,t,n,t))return[n,t]}else throw new Error("Only horizontal and vertical movements are allowed");return this._jump(n+r,t+o,n,t)};Mr.prototype._findNeighbors=function(n){var t=n.parent,e=n.x,i=n.y,s=this.grid,r,o,a,c,l,h,u=[],d,p,x,g;if(t)r=t.x,o=t.y,l=(e-r)/Math.max(Math.abs(e-r),1),h=(i-o)/Math.max(Math.abs(i-o),1),l!==0?(s.isWalkableAt(e,i-1)&&u.push([e,i-1]),s.isWalkableAt(e,i+1)&&u.push([e,i+1]),s.isWalkableAt(e+l,i)&&u.push([e+l,i])):h!==0&&(s.isWalkableAt(e-1,i)&&u.push([e-1,i]),s.isWalkableAt(e+1,i)&&u.push([e+1,i]),s.isWalkableAt(e,i+h)&&u.push([e,i+h]));else for(d=s.getNeighbors(n,PE.Never),x=0,g=d.length;x<g;++x)p=d[x],u.push([p.x,p.y]);return u};ag.exports=Mr});var ug=ve((WT,hg)=>{var lg=To(),IE=_n();function br(n){lg.call(this,n)}br.prototype=new lg;br.prototype.constructor=br;br.prototype._jump=function(n,t,e,i){var s=this.grid,r=n-e,o=t-i;if(!s.isWalkableAt(n,t))return null;if(this.trackJumpRecursion===!0&&(s.getNodeAt(n,t).tested=!0),s.getNodeAt(n,t)===this.endNode)return[n,t];if(r!==0&&o!==0){if(s.isWalkableAt(n-r,t+o)&&!s.isWalkableAt(n-r,t)||s.isWalkableAt(n+r,t-o)&&!s.isWalkableAt(n,t-o))return[n,t];if(this._jump(n+r,t,n,t)||this._jump(n,t+o,n,t))return[n,t]}else if(r!==0){if(s.isWalkableAt(n+r,t+1)&&!s.isWalkableAt(n,t+1)||s.isWalkableAt(n+r,t-1)&&!s.isWalkableAt(n,t-1))return[n,t]}else if(s.isWalkableAt(n+1,t+o)&&!s.isWalkableAt(n+1,t)||s.isWalkableAt(n-1,t+o)&&!s.isWalkableAt(n-1,t))return[n,t];return this._jump(n+r,t+o,n,t)};br.prototype._findNeighbors=function(n){var t=n.parent,e=n.x,i=n.y,s=this.grid,r,o,a,c,l,h,u=[],d,p,x,g;if(t)r=t.x,o=t.y,l=(e-r)/Math.max(Math.abs(e-r),1),h=(i-o)/Math.max(Math.abs(i-o),1),l!==0&&h!==0?(s.isWalkableAt(e,i+h)&&u.push([e,i+h]),s.isWalkableAt(e+l,i)&&u.push([e+l,i]),s.isWalkableAt(e+l,i+h)&&u.push([e+l,i+h]),s.isWalkableAt(e-l,i)||u.push([e-l,i+h]),s.isWalkableAt(e,i-h)||u.push([e+l,i-h])):l===0?(s.isWalkableAt(e,i+h)&&u.push([e,i+h]),s.isWalkableAt(e+1,i)||u.push([e+1,i+h]),s.isWalkableAt(e-1,i)||u.push([e-1,i+h])):(s.isWalkableAt(e+l,i)&&u.push([e+l,i]),s.isWalkableAt(e,i+1)||u.push([e+l,i+1]),s.isWalkableAt(e,i-1)||u.push([e+l,i-1]));else for(d=s.getNeighbors(n,IE.Always),x=0,g=d.length;x<g;++x)p=d[x],u.push([p.x,p.y]);return u};hg.exports=br});var pg=ve((XT,dg)=>{var fg=To(),LE=_n();function Er(n){fg.call(this,n)}Er.prototype=new fg;Er.prototype.constructor=Er;Er.prototype._jump=function(n,t,e,i){var s=this.grid,r=n-e,o=t-i;if(!s.isWalkableAt(n,t))return null;if(this.trackJumpRecursion===!0&&(s.getNodeAt(n,t).tested=!0),s.getNodeAt(n,t)===this.endNode)return[n,t];if(r!==0&&o!==0){if(this._jump(n+r,t,n,t)||this._jump(n,t+o,n,t))return[n,t]}else if(r!==0){if(s.isWalkableAt(n,t-1)&&!s.isWalkableAt(n-r,t-1)||s.isWalkableAt(n,t+1)&&!s.isWalkableAt(n-r,t+1))return[n,t]}else if(o!==0&&(s.isWalkableAt(n-1,t)&&!s.isWalkableAt(n-1,t-o)||s.isWalkableAt(n+1,t)&&!s.isWalkableAt(n+1,t-o)))return[n,t];return s.isWalkableAt(n+r,t)&&s.isWalkableAt(n,t+o)?this._jump(n+r,t+o,n,t):null};Er.prototype._findNeighbors=function(n){var t=n.parent,e=n.x,i=n.y,s=this.grid,r,o,a,c,l,h,u=[],d,p,x,g;if(t)if(r=t.x,o=t.y,l=(e-r)/Math.max(Math.abs(e-r),1),h=(i-o)/Math.max(Math.abs(i-o),1),l!==0&&h!==0)s.isWalkableAt(e,i+h)&&u.push([e,i+h]),s.isWalkableAt(e+l,i)&&u.push([e+l,i]),s.isWalkableAt(e,i+h)&&s.isWalkableAt(e+l,i)&&u.push([e+l,i+h]);else{var m;if(l!==0){m=s.isWalkableAt(e+l,i);var f=s.isWalkableAt(e,i+1),y=s.isWalkableAt(e,i-1);m&&(u.push([e+l,i]),f&&u.push([e+l,i+1]),y&&u.push([e+l,i-1])),f&&u.push([e,i+1]),y&&u.push([e,i-1])}else if(h!==0){m=s.isWalkableAt(e,i+h);var _=s.isWalkableAt(e+1,i),M=s.isWalkableAt(e-1,i);m&&(u.push([e,i+h]),_&&u.push([e+1,i+h]),M&&u.push([e-1,i+h])),_&&u.push([e+1,i]),M&&u.push([e-1,i])}}else for(d=s.getNeighbors(n,LE.OnlyWhenNoObstacles),x=0,g=d.length;x<g;++x)p=d[x],u.push([p.x,p.y]);return u};dg.exports=Er});var xg=ve((qT,gg)=>{var mg=To(),DE=_n();function Sr(n){mg.call(this,n)}Sr.prototype=new mg;Sr.prototype.constructor=Sr;Sr.prototype._jump=function(n,t,e,i){var s=this.grid,r=n-e,o=t-i;if(!s.isWalkableAt(n,t))return null;if(this.trackJumpRecursion===!0&&(s.getNodeAt(n,t).tested=!0),s.getNodeAt(n,t)===this.endNode)return[n,t];if(r!==0&&o!==0){if(s.isWalkableAt(n-r,t+o)&&!s.isWalkableAt(n-r,t)||s.isWalkableAt(n+r,t-o)&&!s.isWalkableAt(n,t-o))return[n,t];if(this._jump(n+r,t,n,t)||this._jump(n,t+o,n,t))return[n,t]}else if(r!==0){if(s.isWalkableAt(n+r,t+1)&&!s.isWalkableAt(n,t+1)||s.isWalkableAt(n+r,t-1)&&!s.isWalkableAt(n,t-1))return[n,t]}else if(s.isWalkableAt(n+1,t+o)&&!s.isWalkableAt(n+1,t)||s.isWalkableAt(n-1,t+o)&&!s.isWalkableAt(n-1,t))return[n,t];return s.isWalkableAt(n+r,t)||s.isWalkableAt(n,t+o)?this._jump(n+r,t+o,n,t):null};Sr.prototype._findNeighbors=function(n){var t=n.parent,e=n.x,i=n.y,s=this.grid,r,o,a,c,l,h,u=[],d,p,x,g;if(t)r=t.x,o=t.y,l=(e-r)/Math.max(Math.abs(e-r),1),h=(i-o)/Math.max(Math.abs(i-o),1),l!==0&&h!==0?(s.isWalkableAt(e,i+h)&&u.push([e,i+h]),s.isWalkableAt(e+l,i)&&u.push([e+l,i]),(s.isWalkableAt(e,i+h)||s.isWalkableAt(e+l,i))&&u.push([e+l,i+h]),!s.isWalkableAt(e-l,i)&&s.isWalkableAt(e,i+h)&&u.push([e-l,i+h]),!s.isWalkableAt(e,i-h)&&s.isWalkableAt(e+l,i)&&u.push([e+l,i-h])):l===0?s.isWalkableAt(e,i+h)&&(u.push([e,i+h]),s.isWalkableAt(e+1,i)||u.push([e+1,i+h]),s.isWalkableAt(e-1,i)||u.push([e-1,i+h])):s.isWalkableAt(e+l,i)&&(u.push([e+l,i]),s.isWalkableAt(e,i+1)||u.push([e+l,i+1]),s.isWalkableAt(e,i-1)||u.push([e+l,i-1]));else for(d=s.getNeighbors(n,DE.IfAtMostOneObstacle),x=0,g=d.length;x<g;++x)p=d[x],u.push([p.x,p.y]);return u};gg.exports=Sr});var yg=ve((YT,_g)=>{var Eu=_n(),UE=cg(),NE=ug(),zE=pg(),OE=xg();function FE(n){return n=n||{},n.diagonalMovement===Eu.Never?new UE(n):n.diagonalMovement===Eu.Always?new NE(n):n.diagonalMovement===Eu.OnlyWhenNoObstacles?new zE(n):new OE(n)}_g.exports=FE});var Mg=ve(($T,vg)=>{vg.exports={Heap:wo(),Node:Ac(),Grid:Tm(),Util:ki(),DiagonalMovement:_n(),Heuristic:vr(),AStarFinder:Pc(),BestFirstFinder:Lm(),BreadthFirstFinder:Nm(),DijkstraFinder:Fm(),BiAStarFinder:Uc(),BiBestFirstFinder:Xm(),BiBreadthFirstFinder:Zm(),BiDijkstraFinder:jm(),IDAStarFinder:ng(),JumpPointFinder:yg()}});var Eg=ve((ZT,bg)=>{bg.exports=Mg()});/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yh="160";var Gg=0,Lu=1,Wg=2;var md=1,vh=2,si=3,Ci=0,un=1,Pe=2;var wi=0,$s=1,Du=2,Uu=3,Nu=4,Xg=5,ji=100,qg=101,Yg=102,zu=103,Ou=104,$g=200,Zg=201,Jg=202,Kg=203,Tl=204,Al=205,jg=206,Qg=207,t0=208,e0=209,n0=210,i0=211,s0=212,r0=213,o0=214,a0=0,c0=1,l0=2,Ks=3,h0=4,u0=5,Mh=6,f0=7,gd=0,d0=1,p0=2,Ti=0,m0=1,g0=2,x0=3,bh=4,_0=5,y0=6;var xd=300,js=301,Qs=302,Rl=303,Cl=304,Ga=306,Pl=1e3,Gn=1001,Il=1002,Ze=1003,Fu=1004;var qc=1005;var hn=1006,v0=1007;var Hr=1008;var Ai=1009,M0=1010,b0=1011,Eh=1012,_d=1013,Ei=1014,Si=1015,Vr=1016,yd=1017,vd=1018,ts=1020,E0=1021,Wn=1023,S0=1024,w0=1025,es=1026,tr=1027,T0=1028,Md=1029,A0=1030,bd=1031,Ed=1033,Yc=33776,$c=33777,Zc=33778,Jc=33779,Bu=35840,ku=35841,Hu=35842,Vu=35843,Sd=36196,Gu=37492,Wu=37496,Xu=37808,qu=37809,Yu=37810,$u=37811,Zu=37812,Ju=37813,Ku=37814,ju=37815,Qu=37816,tf=37817,ef=37818,nf=37819,sf=37820,rf=37821,Kc=36492,of=36494,af=36495,R0=36283,cf=36284,lf=36285,hf=36286;var fa=2300,da=2301,jc=2302,uf=2400,ff=2401,df=2402;var wd=3e3,ns=3001,C0=3200,P0=3201,Td=0,I0=1,Pn="",Je="srgb",ai="srgb-linear",Sh="display-p3",Wa="display-p3-linear",pa="linear",_e="srgb",ma="rec709",ga="p3";var Ts=7680;var pf=519,L0=512,D0=513,U0=514,Ad=515,N0=516,z0=517,O0=518,F0=519,mf=35044,cs=35048;var gf="300 es",Ll=1035,oi=2e3,xa=2001,Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,Nr=Math.PI/180,Gr=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function wh(n,t){return(n%t+t)%t}function B0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function k0(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function H0(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function V0(n,t=1){return t-Math.abs(wh(n,t*2)-t)}function G0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function W0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function X0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function q0(n,t){return n+Math.random()*(t-n)}function Y0(n){return n*(.5-Math.random())}function $0(n){n!==void 0&&(xf=n);let t=xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Z0(n){return n*Nr}function J0(n){return n*Gr}function Dl(n){return(n&n-1)===0&&n!==0}function K0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _a(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:Nr,RAD2DEG:Gr,generateUUID:ls,clamp:Xe,euclideanModulo:wh,mapLinear:B0,inverseLerp:k0,lerp:zr,damp:H0,pingpong:V0,smoothstep:G0,smootherstep:W0,randInt:X0,randFloat:q0,randFloatSpread:Y0,seededRandom:$0,degToRad:Z0,radToDeg:J0,isPowerOfTwo:Dl,ceilPowerOfTwo:K0,floorPowerOfTwo:_a,setQuaternionFromProperEuler:j0,normalize:rn,denormalize:Gs},Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=s[0],m=s[3],f=s[6],y=s[1],_=s[4],M=s[7],b=s[2],S=s[5],A=s[8];return r[0]=o*g+a*y+c*b,r[3]=o*m+a*_+c*S,r[6]=o*f+a*M+c*A,r[1]=l*g+h*y+u*b,r[4]=l*m+h*_+u*S,r[7]=l*f+h*M+u*A,r[2]=d*g+p*y+x*b,r[5]=d*m+p*_+x*S,r[8]=d*f+p*M+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,x=e*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new oe;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q0(){let n=ya("canvas");return n.style.display="block",n}var _f={};function Or(n){n in _f||(_f[n]=!0,console.warn(n))}var yf=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vf=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fo={[ai]:{transfer:pa,primaries:ma,toReference:n=>n,fromReference:n=>n},[Je]:{transfer:_e,primaries:ma,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Wa]:{transfer:pa,primaries:ga,toReference:n=>n.applyMatrix3(vf),fromReference:n=>n.applyMatrix3(yf)},[Sh]:{transfer:_e,primaries:ga,toReference:n=>n.convertSRGBToLinear().applyMatrix3(vf),fromReference:n=>n.applyMatrix3(yf).convertLinearToSRGB()}},tx=new Set([ai,Wa]),fe={enabled:!0,_workingColorSpace:ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!tx.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Fo[t].toReference,s=Fo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Fo[n].primaries},getTransfer:function(n){return n===Pn?pa:Fo[n].transfer}};function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,va=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=ya("canvas")),As.width=t.width,As.height=t.height;let i=As.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zs(e[i]/255)*255):e[i]=Zs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ex=0,Ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=ls(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nx=0,In=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gn,s=Gn,r=hn,o=Hr,a=Wn,c=Ai,l=n.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=ls(),this.name="",this.source=new Ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?Je:Pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pl:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pl:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Je?ns:wd}set encoding(t){Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ns?Je:Pn}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=xd;In.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(p+1)/2,b=(f+1)/2,S=(h+d)/4,A=(u+g)/4,P=(x+m)/4;return _>M&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=A/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=P/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ns?Je:Pn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ba=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==x){let m=1-a,f=c*d+l*p+h*x+u*g,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,f*y);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let M=a*y;if(c=c*m+d*M,l=l*m+p*M,h=h*m+x*M,u=u*m+g*M,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*p-l*d,t[e+1]=c*x+h*d+l*u-a*p,t[e+2]=l*x+h*p+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new V,Mf=new Ii,li=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),ko.subVectors(this.max,Cr),Rs.subVectors(t.a,Cr),Cs.subVectors(t.b,Cr),Ps.subVectors(t.c,Cr),_i.subVectors(Cs,Rs),yi.subVectors(Ps,Cs),Yi.subVectors(Rs,Ps);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Yi.z,Yi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Yi.z,0,-Yi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Yi.y,Yi.x,0];return!il(e,Rs,Cs,Ps,ko)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Rs,Cs,Ps,ko))?!1:(Ho.crossVectors(_i,yi),e=[Ho.x,Ho.y,Ho.z],il(e,Rs,Cs,Ps,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new V,new V,new V,new V,new V,new V,new V,new V],kn=new V,Bo=new li,Rs=new V,Cs=new V,Ps=new V,_i=new V,yi=new V,Yi=new V,Cr=new V,ko=new V,Ho=new V,$i=new V;function il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$i.fromArray(n,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ix=new li,Pr=new V,sl=new V,Li=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ix.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(sl)),this.expandByPoint(Pr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new V,rl=new V,Vo=new V,vi=new V,ol=new V,Go=new V,al=new V,Wr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=vi.dot(this.direction),c=-vi.dot(Vo),l=vi.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(Vo,d),p}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){ol.subVectors(e,t),Go.subVectors(i,t),al.crossVectors(ol,Go);let o=this.direction.dot(al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let c=a*this.direction.dot(Go.crossVectors(vi,Go));if(c<0)return null;let l=a*this.direction.dot(ol.cross(vi));if(l<0||c+l>o)return null;let h=-a*vi.dot(al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,p,x,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d+g*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,x=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,p=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sx,t,rx)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Mi.crossVectors(i,yn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Mi.crossVectors(i,yn)),Mi.normalize(),Wo.crossVectors(yn,Mi),s[0]=Mi.x,s[4]=Wo.x,s[8]=yn.x,s[1]=Mi.y,s[5]=Wo.y,s[9]=yn.y,s[2]=Mi.z,s[6]=Wo.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],y=i[3],_=i[7],M=i[11],b=i[15],S=s[0],A=s[4],P=s[8],E=s[12],v=s[1],w=s[5],I=s[9],N=s[13],R=s[2],D=s[6],z=s[10],H=s[14],k=s[3],F=s[7],O=s[11],G=s[15];return r[0]=o*S+a*v+c*R+l*k,r[4]=o*A+a*w+c*D+l*F,r[8]=o*P+a*I+c*z+l*O,r[12]=o*E+a*N+c*H+l*G,r[1]=h*S+u*v+d*R+p*k,r[5]=h*A+u*w+d*D+p*F,r[9]=h*P+u*I+d*z+p*O,r[13]=h*E+u*N+d*H+p*G,r[2]=x*S+g*v+m*R+f*k,r[6]=x*A+g*w+m*D+f*F,r[10]=x*P+g*I+m*z+f*O,r[14]=x*E+g*N+m*H+f*G,r[3]=y*S+_*v+M*R+b*k,r[7]=y*A+_*w+M*D+b*F,r[11]=y*P+_*I+M*z+b*O,r[15]=y*E+_*N+M*H+b*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+g*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],y=u*m*l-g*d*l+g*c*p-a*m*p-u*c*f+a*d*f,_=x*d*l-h*m*l-x*c*p+o*m*p+h*c*f-o*d*f,M=h*g*l-x*u*l+x*a*p-o*g*p-h*a*f+o*u*f,b=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,S=e*y+i*_+s*M+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=y*A,t[1]=(g*d*r-u*m*r-g*s*p+i*m*p+u*s*f-i*d*f)*A,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*f+i*c*f)*A,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*A,t[4]=_*A,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*A,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*f-e*c*f)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*A,t[8]=M*A,t[9]=(x*u*r-h*g*r-x*i*p+e*g*p+h*i*f-e*u*f)*A,t[10]=(o*g*r-x*a*r+x*i*l-e*g*l-o*i*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*A,t[12]=b*A,t[13]=(h*g*s-x*u*s+x*i*d-e*g*d-h*i*m+e*u*m)*A,t[14]=(x*a*s-o*g*s-x*i*c+e*g*c+o*i*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,x=r*u,g=o*h,m=o*u,f=a*u,y=c*l,_=c*h,M=c*u,b=i.x,S=i.y,A=i.z;return s[0]=(1-(g+f))*b,s[1]=(p+M)*b,s[2]=(x-_)*b,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(d+f))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(x+_)*A,s[9]=(m-y)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=oi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,p=(i+s)*h,x,g;if(a===oi)x=(o+r)*u,g=-2*u;else if(a===xa)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new V,Hn=new me,sx=new V(0,0,0),rx=new V(1,1,1),Mi=new V,Wo=new V,yn=new V,bf=new me,Ef=new Ii,Ea=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ea.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ox=0,Sf=new V,Ls=new Ii,ei=new me,Xo=new V,Ir=new V,ax=new V,cx=new Ii,wf=new V(1,0,0),Tf=new V(0,1,0),Af=new V(0,0,1),lx={type:"added"},hx={type:"removed"},Be=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Ea,i=new Ii,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new oe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Tf,t)}rotateZ(t){return this.rotateOnAxis(Af,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Tf,t)}translateZ(t){return this.translateOnAxis(Af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Ir,Xo,this.up):ei.lookAt(Xo,Ir,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(ei),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(lx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,ax),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Be.DEFAULT_UP=new V(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new V,ni=new V,cl=new V,ii=new V,Ds=new V,Us=new V,Rf=new V,ll=new V,hl=new V,ul=new V,qo=!1,Ws=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),ni.subVectors(i,e),cl.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(ni),c=Vn.dot(cl),l=ni.dot(ni),h=ni.dot(cl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(t,e,i,s,r,o,a,c){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),ni.subVectors(t,e),Vn.cross(ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Vn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,i),Us.subVectors(r,i),ll.subVectors(t,i);let c=Ds.dot(ll),l=Us.dot(ll);if(c<=0&&l<=0)return e.copy(i);hl.subVectors(t,s);let h=Ds.dot(hl),u=Us.dot(hl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ds,o);ul.subVectors(t,r);let p=Ds.dot(ul),x=Us.dot(ul);if(x>=0&&p<=x)return e.copy(r);let g=p*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Us,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Rf.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Rf,a);let f=1/(m+g+d);return o=g*f,a=d*f,e.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=wh(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=tl(t.r),this.g=tl(t.g),this.b=tl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return fe.fromWorkingColorSpace(en.copy(this),t),Math.round(Xe(en.r*255,0,255))*65536+Math.round(Xe(en.g*255,0,255))*256+Math.round(Xe(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){fe.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Yo);let i=zr(bi.h,Yo.h,e),s=zr(bi.s,Yo.s,e),r=zr(bi.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new _t;_t.NAMES=Cd;var ux=0,Di=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=$s,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tl&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new V,$o=new Rt,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mf&&(t.usage=this.usage),t}};var Sa=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Gt=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}};var fx=0,Cn=new me,dl=new Be,Ns=new V,vn=new li,Lr=new li,We=new V,ae=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?wa:Sa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Gt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(vn.min,Lr.min),vn.expandByPoint(We),We.addVectors(vn.max,Lr.max),vn.expandByPoint(We)):(vn.expandByPoint(Lr.min),vn.expandByPoint(Lr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),We.add(Ns)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let v=0;v<a;v++)l[v]=new V,h[v]=new V;let u=new V,d=new V,p=new V,x=new Rt,g=new Rt,m=new Rt,f=new V,y=new V;function _(v,w,I){u.fromArray(s,v*3),d.fromArray(s,w*3),p.fromArray(s,I*3),x.fromArray(o,v*2),g.fromArray(o,w*2),m.fromArray(o,I*2),d.sub(u),p.sub(u),g.sub(x),m.sub(x);let N=1/(g.x*m.y-m.x*g.y);isFinite(N)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(N),y.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(N),l[v].add(f),l[w].add(f),l[I].add(f),h[v].add(y),h[w].add(y),h[I].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let v=0,w=M.length;v<w;++v){let I=M[v],N=I.start,R=I.count;for(let D=N,z=N+R;D<z;D+=3)_(i[D+0],i[D+1],i[D+2])}let b=new V,S=new V,A=new V,P=new V;function E(v){A.fromArray(r,v*3),P.copy(A);let w=l[v];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),S.crossVectors(P,w);let N=S.dot(h[v])<0?-1:1;c[v*4]=b.x,c[v*4+1]=b.y,c[v*4+2]=b.z,c[v*4+3]=N}for(let v=0,w=M.length;v<w;++v){let I=M[v],N=I.start,R=I.count;for(let D=N,z=N+R;D<z;D+=3)E(i[D+0]),E(i[D+1]),E(i[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let f=0;f<h;f++)d[x++]=l[p++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new me,Zi=new Wr,Zo=new Li,Pf=new V,zs=new V,Os=new V,Fs=new V,pl=new V,Jo=new V,Ko=new Rt,jo=new Rt,Qo=new Rt,If=new V,Lf=new V,Df=new V,ta=new V,ea=new V,Xt=class extends Be{constructor(t=new ae,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(pl.fromBufferAttribute(u,t),o?Jo.addScaledVector(pl,h):Jo.addScaledVector(pl.sub(e),h))}e.add(Jo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Zo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Zo,Pf)===null||Zi.origin.distanceToSquared(Pf)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,b=_;M<b;M+=3){let S=a.getX(M),A=a.getX(M+1),P=a.getX(M+2);s=na(this,f,t,i,l,h,u,S,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=na(this,o,t,i,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,b=_;M<b;M+=3){let S=M,A=M+1,P=M+2;s=na(this,f,t,i,l,h,u,S,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let y=m,_=m+1,M=m+2;s=na(this,o,t,i,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dx(n,t,e,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;ea.copy(a),ea.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ea);return l<e.near||l>e.far?null:{distance:l,point:ea.clone(),object:n}}function na(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,zs),n.getVertexPosition(c,Os),n.getVertexPosition(l,Fs);let h=dx(n,t,e,i,zs,Os,Fs,ta);if(h){s&&(Ko.fromBufferAttribute(s,a),jo.fromBufferAttribute(s,c),Qo.fromBufferAttribute(s,l),h.uv=Ws.getInterpolation(ta,zs,Os,Fs,Ko,jo,Qo,new Rt)),r&&(Ko.fromBufferAttribute(r,a),jo.fromBufferAttribute(r,c),Qo.fromBufferAttribute(r,l),h.uv1=Ws.getInterpolation(ta,zs,Os,Fs,Ko,jo,Qo,new Rt),h.uv2=h.uv1),o&&(If.fromBufferAttribute(o,a),Lf.fromBufferAttribute(o,c),Df.fromBufferAttribute(o,l),h.normal=Ws.getInterpolation(ta,zs,Os,Fs,If,Lf,Df,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};Ws.getNormal(zs,Os,Fs,u.normal),h.face=u}return h}var an=class n extends ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function x(g,m,f,y,_,M,b,S,A,P,E){let v=M/A,w=b/P,I=M/2,N=b/2,R=S/2,D=A+1,z=P+1,H=0,k=0,F=new V;for(let O=0;O<z;O++){let G=O*w-N;for(let Q=0;Q<D;Q++){let X=Q*v-I;F[g]=X*y,F[m]=G*_,F[f]=R,l.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[f]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(Q/A),u.push(1-O/P),H+=1}}for(let O=0;O<P;O++)for(let G=0;G<A;G++){let Q=d+G+D*O,X=d+G+D*(O+1),j=d+(G+1)+D*(O+1),at=d+(G+1)+D*O;c.push(Q,X,at),c.push(X,j,at),k+=6}a.addGroup(p,k,E),p+=k,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function px(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pd(n){return n.getRenderTarget()===null?n.outputColorSpace:fe.workingColorSpace}var mx={clone:er,merge:on},gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ta=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends Ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,ks=1,zl=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Bs,ks,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Bs,ks,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Bs,ks,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Bs,ks,t,e);a.layers=this.layers,this.add(a);let c=new Mn(Bs,ks,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Bs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Aa=class extends In{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ol=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ns?Je:Pn),this.texture=new Aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:wi});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Hr&&(e.minFilter=hn),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ml=new V,_x=new V,yx=new oe,ri=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ml.subVectors(i,e).cross(_x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yx.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Li,ia=new V,qr=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],g=s[10],m=s[11],f=s[12],y=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-r,d-l,m-p,M-f).normalize(),i[1].setComponents(c+r,d+l,m+p,M+f).normalize(),i[2].setComponents(c+o,d+h,m+x,M+y).normalize(),i[3].setComponents(c-o,d-h,m-x,M-y).normalize(),i[4].setComponents(c-a,d-u,m-g,M-_).normalize(),e===oi)i[5].setComponents(c+a,d+u,m+g,M+_).normalize();else if(e===xa)i[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Id(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vx(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,l),p.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let f=x[g];e?n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var nr=class n extends ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let y=f*d-o;for(let _=0;_<l;_++){let M=_*u-r;x.push(M,-y,0),g.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let _=y+l*f,M=y+l*(f+1),b=y+1+l*(f+1),S=y+1+l*f;p.push(_,M,S),p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Wx=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Xx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qx=`vec3 transformedNormal = objectNormal;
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
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Qx=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,p_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,v_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,M_=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,z_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,my=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fy=`#define MATCAP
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
}`,By=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ky=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vy=`#define PHONG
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
}`,Gy=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$y=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Ky=`uniform vec3 color;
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
}`,jy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Qy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,se={alphahash_fragment:Mx,alphahash_pars_fragment:bx,alphamap_fragment:Ex,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Px,begin_vertex:Ix,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Ux,bumpmap_pars_fragment:Nx,clipping_planes_fragment:zx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:Hx,color_pars_vertex:Vx,color_vertex:Gx,common:Wx,cube_uv_reflection_fragment:Xx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:$x,emissivemap_fragment:Zx,emissivemap_pars_fragment:Jx,colorspace_fragment:Kx,colorspace_pars_fragment:jx,envmap_fragment:Qx,envmap_common_pars_fragment:t_,envmap_pars_fragment:e_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:p_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:r_,fog_fragment:o_,fog_pars_fragment:a_,gradientmap_pars_fragment:c_,lightmap_fragment:l_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:f_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:x_,lights_phong_pars_fragment:__,lights_physical_fragment:y_,lights_physical_pars_fragment:v_,lights_fragment_begin:M_,lights_fragment_maps:b_,lights_fragment_end:E_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphcolor_vertex:U_,morphnormal_vertex:N_,morphtarget_pars_vertex:z_,morphtarget_vertex:O_,normal_fragment_begin:F_,normal_fragment_maps:B_,normal_pars_fragment:k_,normal_pars_vertex:H_,normal_vertex:V_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:$_,packing:Z_,premultiplied_alpha_fragment:J_,project_vertex:K_,dithering_fragment:j_,dithering_pars_fragment:Q_,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:cy,skinnormal_vertex:ly,specularmap_fragment:hy,specularmap_pars_fragment:uy,tonemapping_fragment:fy,tonemapping_pars_fragment:dy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:xy,uv_vertex:_y,worldpos_vertex:yy,background_vert:vy,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:Ey,cube_vert:Sy,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distanceRGBA_vert:Ry,distanceRGBA_frag:Cy,equirect_vert:Py,equirect_frag:Iy,linedashed_vert:Ly,linedashed_frag:Dy,meshbasic_vert:Uy,meshbasic_frag:Ny,meshlambert_vert:zy,meshlambert_frag:Oy,meshmatcap_vert:Fy,meshmatcap_frag:By,meshnormal_vert:ky,meshnormal_frag:Hy,meshphong_vert:Vy,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:$y,points_frag:Zy,shadow_vert:Jy,shadow_frag:Ky,sprite_vert:jy,sprite_frag:Qy},Lt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Kn={basic:{uniforms:on([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:on([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new _t(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:on([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:on([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:on([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new _t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:on([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:on([Lt.points,Lt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:on([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:on([Lt.common,Lt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:on([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:on([Lt.sprite,Lt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:on([Lt.common,Lt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:on([Lt.lights,Lt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Kn.physical={uniforms:on([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var sa={r:0,b:0,g:0};function tv(n,t,e,i,s,r,o){let a=new _t(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(m,f){let y=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?g(a,c):_&&_.isColor&&(g(_,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ga)?(h===void 0&&(h=new Xt(new an(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:er(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xt(new nr(2,2),new hi({name:"BackgroundMaterial",uniforms:er(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,f){m.getRGB(sa,Pd(n)),i.buffers.color.setClear(sa.r,sa.g,sa.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),c=f,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:x}}function ev(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(R,D,z,H,k){let F=!1;if(o){let O=g(H,z,D);l!==O&&(l=O,p(l.object)),F=f(R,H,z,k),F&&y(R,H,z,k)}else{let O=D.wireframe===!0;(l.geometry!==H.id||l.program!==z.id||l.wireframe!==O)&&(l.geometry=H.id,l.program=z.id,l.wireframe=O,F=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(F||h)&&(h=!1,P(R,D,z,H),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function g(R,D,z){let H=z.wireframe===!0,k=a[R.id];k===void 0&&(k={},a[R.id]=k);let F=k[D.id];F===void 0&&(F={},k[D.id]=F);let O=F[H];return O===void 0&&(O=m(d()),F[H]=O),O}function m(R){let D=[],z=[],H=[];for(let k=0;k<s;k++)D[k]=0,z[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:H,object:R,attributes:{},index:null}}function f(R,D,z,H){let k=l.attributes,F=D.attributes,O=0,G=z.getAttributes();for(let Q in G)if(G[Q].location>=0){let j=k[Q],at=F[Q];if(at===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),j===void 0||j.attribute!==at||at&&j.data!==at.data)return!0;O++}return l.attributesNum!==O||l.index!==H}function y(R,D,z,H){let k={},F=D.attributes,O=0,G=z.getAttributes();for(let Q in G)if(G[Q].location>=0){let j=F[Q];j===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let at={};at.attribute=j,j&&j.data&&(at.data=j.data),k[Q]=at,O++}l.attributes=k,l.attributesNum=O,l.index=H}function _(){let R=l.newAttributes;for(let D=0,z=R.length;D<z;D++)R[D]=0}function M(R){b(R,0)}function b(R,D){let z=l.newAttributes,H=l.enabledAttributes,k=l.attributeDivisors;z[R]=1,H[R]===0&&(n.enableVertexAttribArray(R),H[R]=1),k[R]!==D&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,D),k[R]=D)}function S(){let R=l.newAttributes,D=l.enabledAttributes;for(let z=0,H=D.length;z<H;z++)D[z]!==R[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function A(R,D,z,H,k,F,O){O===!0?n.vertexAttribIPointer(R,D,z,k,F):n.vertexAttribPointer(R,D,z,H,k,F)}function P(R,D,z,H){if(i.isWebGL2===!1&&(R.isInstancedMesh||H.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let k=H.attributes,F=z.getAttributes(),O=D.defaultAttributeValues;for(let G in F){let Q=F[G];if(Q.location>=0){let X=k[G];if(X===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let j=X.normalized,at=X.itemSize,$=e.get(X);if($===void 0)continue;let st=$.buffer,rt=$.type,lt=$.bytesPerElement,pt=i.isWebGL2===!0&&(rt===n.INT||rt===n.UNSIGNED_INT||X.gpuType===_d);if(X.isInterleavedBufferAttribute){let Et=X.data,B=Et.stride,xt=X.offset;if(Et.isInstancedInterleavedBuffer){for(let nt=0;nt<Q.locationSize;nt++)b(Q.location+nt,Et.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let nt=0;nt<Q.locationSize;nt++)M(Q.location+nt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let nt=0;nt<Q.locationSize;nt++)A(Q.location+nt,at/Q.locationSize,rt,j,B*lt,(xt+at/Q.locationSize*nt)*lt,pt)}else{if(X.isInstancedBufferAttribute){for(let Et=0;Et<Q.locationSize;Et++)b(Q.location+Et,X.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Et=0;Et<Q.locationSize;Et++)M(Q.location+Et);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Et=0;Et<Q.locationSize;Et++)A(Q.location+Et,at/Q.locationSize,rt,j,at*lt,at/Q.locationSize*Et*lt,pt)}}else if(O!==void 0){let j=O[G];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(Q.location,j);break;case 3:n.vertexAttrib3fv(Q.location,j);break;case 4:n.vertexAttrib4fv(Q.location,j);break;default:n.vertexAttrib1fv(Q.location,j)}}}}S()}function E(){I();for(let R in a){let D=a[R];for(let z in D){let H=D[z];for(let k in H)x(H[k].object),delete H[k];delete D[z]}delete a[R]}}function v(R){if(a[R.id]===void 0)return;let D=a[R.id];for(let z in D){let H=D[z];for(let k in H)x(H[k].object),delete H[k];delete D[z]}delete a[R.id]}function w(R){for(let D in a){let z=a[D];if(z[R.id]===void 0)continue;let H=z[R.id];for(let k in H)x(H[k].object),delete H[k];delete z[R.id]}}function I(){N(),h=!0,l!==c&&(l=c,p(l.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:I,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:M,disableUnusedAttributes:S}}function nv(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function iv(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,M=o||t.has("OES_texture_float"),b=_&&M,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:b,maxSamples:S}}function sv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ri,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,_=y*4,M=f.clippingState||null;c.value=M,M=h(x,d,_,p);for(let b=0;b!==_;++b)M[b]=e[b];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let f=p+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,M=p;_!==g;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function rv(n){let t=new WeakMap;function e(o,a){return a===Rl?o.mapping=js:a===Cl&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rl||a===Cl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ol(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ir=class extends Ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xs=4,Uf=[.125,.215,.35,.446,.526,.582],Qi=20,gl=new ir,Nf=new _t,xl=null,_l=0,yl=0,Ki=(1+Math.sqrt(5))/2,Hs=1/Ki,zf=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Ki,Hs),new V(0,Ki,-Hs),new V(Hs,0,Ki),new V(-Hs,0,Ki),new V(Ki,Hs,0),new V(-Ki,Hs,0)],Ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,_l,yl),t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Vr,format:Wn,colorSpace:ai,depthBuffer:!1},s=Of(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=av(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,i,s){let a=new Mn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nf),h.toneMapping=Ti,h.autoClear=!1;let p=new nn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Xt(new an,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Nf),g=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;ra(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===js||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ra(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,gl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zf[(s-1)%zf.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let f=[],y=0;for(let A=0;A<Qi;++A){let P=A/g,E=Math.exp(-P*P/2);f.push(E),A===0?y+=E:A<m&&(y+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-i;let M=this._sizeLods[s],b=3*M*(s>_-Xs?s-_+Xs:0),S=4*(this._cubeSize-M);ra(e,b,S,3*M,2*M),c.setRenderTarget(e),c.render(u,gl)}};function ov(n){let t=[],e=[],i=[],s=n,r=n-Xs+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Xs?c=Uf[o-n+Xs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,y=new Float32Array(g*x*p),_=new Float32Array(m*x*p),M=new Float32Array(f*x*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,P=S>2?0:-1,E=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(E,g*x*S),_.set(d,m*x*S);let v=[S,S,S,S,S,S];M.set(v,f*x*S)}let b=new ae;b.setAttribute("position",new Ae(y,g)),b.setAttribute("uv",new Ae(_,m)),b.setAttribute("faceIndex",new Ae(M,f)),t.push(b),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Of(n,t,e){let i=new ci(n,t,e);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function av(n,t,e){let i=new Float32Array(Qi),s=new V(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ff(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Bf(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function cv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Rl||c===Cl,h=c===js||c===Qs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ra(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ra(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,f=g.length;m<f;m++)t.update(g[m],n.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let _=0,M=y.length;_<M;_+=3){let b=y[_+0],S=y[_+1],A=y[_+2];d.push(b,S,S,A,A,b)}}else if(x!==void 0){let y=x.array;g=x.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let b=_+0,S=_+1,A=_+2;d.push(b,S,S,A,A,b)}}else return;let m=new(Rd(d)?wa:Sa)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function uv(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,x){n.drawElements(r,x,a,p*c),e.update(x,r,1)}function u(p,x,g){if(g===0)return;let m,f;if(s)m=n,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,x,a,p*c,g),e.update(x,r,g)}function d(p,x,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/c,x[f]);else{m.multiDrawElementsWEBGL(r,x,0,a,p,0,g);let f=0;for(let y=0;y<g;y++)f+=x[y];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function fv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dv(n,t){return n[0]-t[0]}function pv(n,t){return Math.abs(t[1])-Math.abs(n[1])}function mv(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new qe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,g=r.get(h);if(g===void 0||g.count!==x){let R=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",R)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],P=0;y===!0&&(P=1),_===!0&&(P=2),M===!0&&(P=3);let E=h.attributes.position.count*P,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*v*4*x),I=new ba(w,E,v,x);I.type=Si,I.needsUpdate=!0;let N=P*4;for(let D=0;D<x;D++){let z=b[D],H=S[D],k=A[D],F=E*v*4*D;for(let O=0;O<z.count;O++){let G=O*N;y===!0&&(o.fromBufferAttribute(z,O),w[F+G+0]=o.x,w[F+G+1]=o.y,w[F+G+2]=o.z,w[F+G+3]=0),_===!0&&(o.fromBufferAttribute(H,O),w[F+G+4]=o.x,w[F+G+5]=o.y,w[F+G+6]=o.z,w[F+G+7]=0),M===!0&&(o.fromBufferAttribute(k,O),w[F+G+8]=o.x,w[F+G+9]=o.y,w[F+G+10]=o.z,w[F+G+11]=k.itemSize===4?o.w:1)}}g={count:x,texture:I,size:new Rt(E,v)},r.set(h,g),h.addEventListener("dispose",R)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];i[h.id]=x}for(let _=0;_<p;_++){let M=x[_];M[0]=_,M[1]=d[_]}x.sort(pv);for(let _=0;_<8;_++)_<p&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(dv);let g=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let M=a[_],b=M[0],S=M[1];b!==Number.MAX_SAFE_INTEGER&&S?(g&&h.getAttribute("morphTarget"+_)!==g[b]&&h.setAttribute("morphTarget"+_,g[b]),m&&h.getAttribute("morphNormal"+_)!==m[b]&&h.setAttribute("morphNormal"+_,m[b]),s[_]=S,f+=S):(g&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let y=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function gv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ca=class extends In{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:es,h!==es&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===es&&(i=Ei),i===void 0&&h===tr&&(i=ts),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ld=new In,Dd=new Ca(1,1);Dd.compareFunction=Ad;var Ud=new ba,Nd=new Nl,zd=new Aa,kf=[],Hf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xa(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),He(e,i)}}function bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),He(e,i)}}function Ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),He(e,i)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Dd:Ld;e.setTexture2D(t||r,s)}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nd,s)}function Uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zd,s)}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ud,s)}function zv(n){switch(n){case 5126:return xv;case 35664:return _v;case 35665:return yv;case 35666:return vv;case 35674:return Mv;case 35675:return bv;case 35676:return Ev;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(n,t){n.uniform1fv(this.addr,t)}function Fv(n,t){let e=rr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bv(n,t){let e=rr(t,this.size,3);n.uniform3fv(this.addr,e)}function kv(n,t){let e=rr(t,this.size,4);n.uniform4fv(this.addr,e)}function Hv(n,t){let e=rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vv(n,t){let e=rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gv(n,t){let e=rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wv(n,t){n.uniform1iv(this.addr,t)}function Xv(n,t){n.uniform2iv(this.addr,t)}function qv(n,t){n.uniform3iv(this.addr,t)}function Yv(n,t){n.uniform4iv(this.addr,t)}function $v(n,t){n.uniform1uiv(this.addr,t)}function Zv(n,t){n.uniform2uiv(this.addr,t)}function Jv(n,t){n.uniform3uiv(this.addr,t)}function Kv(n,t){n.uniform4uiv(this.addr,t)}function jv(n,t,e){let i=this.cache,s=t.length,r=Xa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ld,r[o])}function Qv(n,t,e){let i=this.cache,s=t.length,r=Xa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nd,r[o])}function t1(n,t,e){let i=this.cache,s=t.length,r=Xa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zd,r[o])}function e1(n,t,e){let i=this.cache,s=t.length,r=Xa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ud,r[o])}function n1(n){switch(n){case 5126:return Ov;case 35664:return Fv;case 35665:return Bv;case 35666:return kv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}var Fl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}},Bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n1(e.type)}},kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Xf(n,t){n.seq.push(t),n.map[t.id]=t}function i1(n,t,e){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),o=vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xf(e,l===void 0?new Fl(a,n,t):new Bl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new kl(a),Xf(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function qf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var s1=37297,r1=0;function o1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function a1(n){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(n),i;switch(t===e?i="":t===ga&&e===ma?i="LinearDisplayP3ToLinearSRGB":t===ma&&e===ga&&(i="LinearSRGBToLinearDisplayP3"),n){case ai:case Wa:return[i,"LinearTransferOETF"];case Je:case Sh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+o1(n.getShaderSource(t),o)}else return s}function c1(n,t){let e=a1(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function l1(n,t){let e;switch(t){case m0:e="Linear";break;case g0:e="Reinhard";break;case x0:e="OptimizedCineon";break;case bh:e="ACESFilmic";break;case y0:e="AgX";break;case _0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function h1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qs).join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qs).join(`
`)}function f1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qs(n){return n!==""}function $f(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(n){return n.replace(p1,g1)}var m1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function g1(n,t){let e=se[t];if(e===void 0){let i=m1.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(n){return n.replace(x1,_1)}function _1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function y1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===md?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function v1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Qs:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function b1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case d0:t="ENVMAP_BLENDING_MIX";break;case p0:t="ENVMAP_BLENDING_ADD";break}return t}function E1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function S1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=y1(e),l=v1(e),h=M1(e),u=b1(e),d=E1(e),p=e.isWebGL2?"":h1(e),x=u1(e),g=f1(r),m=s.createProgram(),f,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),y.length>0&&(y+=`
`)):(f=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),y=[p,Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?se.tonemapping_pars_fragment:"",e.toneMapping!==Ti?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,c1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=Hl(o),o=$f(o,e),o=Zf(o,e),a=Hl(a),a=$f(a,e),a=Zf(a,e),o=Jf(o),a=Jf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=_+f+o,b=_+y+a,S=qf(s,s.VERTEX_SHADER,M),A=qf(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(I){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m).trim(),R=s.getShaderInfoLog(S).trim(),D=s.getShaderInfoLog(A).trim(),z=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,A);else{let k=Yf(s,S,"vertex"),F=Yf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+k+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(R===""||D==="")&&(H=!1);H&&(I.diagnostics={runnable:z,programLog:N,vertexShader:{log:R,prefix:f},fragmentShader:{log:D,prefix:y}})}s.deleteShader(S),s.deleteShader(A),E=new Js(s,m),v=d1(s,m)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,s1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var w1=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gl(t),e.set(t,i)),i}},Gl=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function T1(n,t,e,i,s,r,o){let a=new Xr,c=new Vl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return E===0?"uv":`uv${E}`}function m(E,v,w,I,N){let R=I.fog,D=N.geometry,z=E.isMeshStandardMaterial?I.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||z),k=H&&H.mapping===Ga?H.image.height:null,F=x[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=O!==void 0?O.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let X,j,at,$;if(F){let Ne=Kn[F];X=Ne.vertexShader,j=Ne.fragmentShader}else X=E.vertexShader,j=E.fragmentShader,c.update(E),at=c.getVertexShaderID(E),$=c.getFragmentShaderID(E);let st=n.getRenderTarget(),rt=N.isInstancedMesh===!0,lt=N.isBatchedMesh===!0,pt=!!E.map,Et=!!E.matcap,B=!!H,xt=!!E.aoMap,nt=!!E.lightMap,tt=!!E.bumpMap,it=!!E.normalMap,Mt=!!E.displacementMap,et=!!E.emissiveMap,L=!!E.metalnessMap,C=!!E.roughnessMap,K=E.anisotropy>0,yt=E.clearcoat>0,gt=E.iridescence>0,vt=E.sheen>0,Ut=E.transmission>0,It=K&&!!E.anisotropyMap,Ot=yt&&!!E.clearcoatMap,Ht=yt&&!!E.clearcoatNormalMap,te=yt&&!!E.clearcoatRoughnessMap,bt=gt&&!!E.iridescenceMap,ce=gt&&!!E.iridescenceThicknessMap,ne=vt&&!!E.sheenColorMap,$t=vt&&!!E.sheenRoughnessMap,qt=!!E.specularMap,Bt=!!E.specularColorMap,Yt=!!E.specularIntensityMap,re=Ut&&!!E.transmissionMap,pe=Ut&&!!E.thicknessMap,ie=!!E.gradientMap,Ct=!!E.alphaMap,Z=E.alphaTest>0,Pt=!!E.alphaHash,Dt=!!E.extensions,Qt=!!D.attributes.uv1,Kt=!!D.attributes.uv2,le=!!D.attributes.uv3,he=Ti;return E.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=n.toneMapping),{isWebGL2:h,shaderID:F,shaderType:E.type,shaderName:E.name,vertexShader:X,fragmentShader:j,defines:E.defines,customVertexShaderID:at,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:lt,instancing:rt,instancingColor:rt&&N.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ai,map:pt,matcap:Et,envMap:B,envMapMode:B&&H.mapping,envMapCubeUVHeight:k,aoMap:xt,lightMap:nt,bumpMap:tt,normalMap:it,displacementMap:d&&Mt,emissiveMap:et,normalMapObjectSpace:it&&E.normalMapType===I0,normalMapTangentSpace:it&&E.normalMapType===Td,metalnessMap:L,roughnessMap:C,anisotropy:K,anisotropyMap:It,clearcoat:yt,clearcoatMap:Ot,clearcoatNormalMap:Ht,clearcoatRoughnessMap:te,iridescence:gt,iridescenceMap:bt,iridescenceThicknessMap:ce,sheen:vt,sheenColorMap:ne,sheenRoughnessMap:$t,specularMap:qt,specularColorMap:Bt,specularIntensityMap:Yt,transmission:Ut,transmissionMap:re,thicknessMap:pe,gradientMap:ie,opaque:E.transparent===!1&&E.blending===$s,alphaMap:Ct,alphaTest:Z,alphaHash:Pt,combine:E.combine,mapUv:pt&&g(E.map.channel),aoMapUv:xt&&g(E.aoMap.channel),lightMapUv:nt&&g(E.lightMap.channel),bumpMapUv:tt&&g(E.bumpMap.channel),normalMapUv:it&&g(E.normalMap.channel),displacementMapUv:Mt&&g(E.displacementMap.channel),emissiveMapUv:et&&g(E.emissiveMap.channel),metalnessMapUv:L&&g(E.metalnessMap.channel),roughnessMapUv:C&&g(E.roughnessMap.channel),anisotropyMapUv:It&&g(E.anisotropyMap.channel),clearcoatMapUv:Ot&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:$t&&g(E.sheenRoughnessMap.channel),specularMapUv:qt&&g(E.specularMap.channel),specularColorMapUv:Bt&&g(E.specularColorMap.channel),specularIntensityMapUv:Yt&&g(E.specularIntensityMap.channel),transmissionMapUv:re&&g(E.transmissionMap.channel),thicknessMapUv:pe&&g(E.thicknessMap.channel),alphaMapUv:Ct&&g(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(it||K),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Qt,vertexUv2s:Kt,vertexUv3s:le,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(pt||Ct),fog:!!R,useFog:E.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,useLegacyLights:n._useLegacyLights,decodeVideoTexture:pt&&E.map.isVideoTexture===!0&&fe.getTransfer(E.map.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pe,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Dt&&E.extensions.derivatives===!0,extensionFragDepth:Dt&&E.extensions.fragDepth===!0,extensionDrawBuffers:Dt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Dt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function f(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let w in E.defines)v.push(w),v.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(y(v,E),_(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function y(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function _(E,v){a.disableAll(),v.isWebGL2&&a.enable(0),v.supportsVertexTextures&&a.enable(1),v.instancing&&a.enable(2),v.instancingColor&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.skinning&&a.enable(4),v.morphTargets&&a.enable(5),v.morphNormals&&a.enable(6),v.morphColors&&a.enable(7),v.premultipliedAlpha&&a.enable(8),v.shadowMapEnabled&&a.enable(9),v.useLegacyLights&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function M(E){let v=x[E.type],w;if(v){let I=Kn[v];w=mx.clone(I.uniforms)}else w=E.uniforms;return w}function b(E,v){let w;for(let I=0,N=l.length;I<N;I++){let R=l[I];if(R.cacheKey===v){w=R,++w.usedTimes;break}}return w===void 0&&(w=new S1(n,v,E,r),l.push(w)),w}function S(E){if(--E.usedTimes===0){let v=l.indexOf(E);l[v]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:P}}function A1(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function jf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,x,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,d,p,x,g,m){let f=o(u,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,x,g,m){let f=o(u,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||R1),i.length>1&&i.sort(d||jf),s.length>1&&s.sort(d||jf)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function C1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qf,n.set(i,[o])):s>=r.length?(o=new Qf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new _t};break;case"SpotLight":e={position:new V,direction:new V,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function I1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var L1=0;function D1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U1(n,t){let e=new P1,i=I1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new V);let r=new V,o=new me,a=new me;function c(h,u){let d=0,p=0,x=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let g=0,m=0,f=0,y=0,_=0,M=0,b=0,S=0,A=0,P=0,E=0;h.sort(D1);let v=u===!0?Math.PI:1;for(let I=0,N=h.length;I<N;I++){let R=h[I],D=R.color,z=R.intensity,H=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*z*v,p+=D.g*z*v,x+=D.b*z*v;else if(R.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(R.sh.coefficients[F],z);E++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*v),R.castShadow){let O=R.shadow,G=i.get(R);G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,s.directionalShadow[g]=G,s.directionalShadowMap[g]=k,s.directionalShadowMatrix[g]=R.shadow.matrix,M++}s.directional[g]=F,g++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(z*v),F.distance=H,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,s.spot[f]=F;let O=R.shadow;if(R.map&&(s.spotLightMap[A]=R.map,A++,O.updateMatrices(R),R.castShadow&&P++),s.spotLightMatrix[f]=O.matrix,R.castShadow){let G=i.get(R);G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,s.spotShadow[f]=G,s.spotShadowMap[f]=k,S++}f++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(D).multiplyScalar(z),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),s.rectArea[y]=F,y++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity*v),F.distance=R.distance,F.decay=R.decay,R.castShadow){let O=R.shadow,G=i.get(R);G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,s.pointShadow[m]=G,s.pointShadowMap[m]=k,s.pointShadowMatrix[m]=R.shadow.matrix,b++}s.point[m]=F,m++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(z*v),F.groundColor.copy(R.groundColor).multiplyScalar(z*v),s.hemi[_]=F,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let w=s.hash;(w.directionalLength!==g||w.pointLength!==m||w.spotLength!==f||w.rectAreaLength!==y||w.hemiLength!==_||w.numDirectionalShadows!==M||w.numPointShadows!==b||w.numSpotShadows!==S||w.numSpotMaps!==A||w.numLightProbes!==E)&&(s.directional.length=g,s.spot.length=f,s.rectArea.length=y,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+A-P,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=E,w.directionalLength=g,w.pointLength=m,w.spotLength=f,w.rectAreaLength=y,w.hemiLength=_,w.numDirectionalShadows=M,w.numPointShadows=b,w.numSpotShadows=S,w.numSpotMaps=A,w.numLightProbes=E,s.version=L1++)}function l(h,u){let d=0,p=0,x=0,g=0,m=0,f=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let M=h[y];if(M.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),d++}else if(M.isSpotLight){let b=s.spot[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),x++}else if(M.isRectAreaLight){let b=s.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),a.identity(),o.copy(M.matrixWorld),o.premultiply(f),a.extractRotation(o),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=s.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function td(n,t){let e=new U1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function N1(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new td(n,t),e.set(r,[c])):o>=a.length?(c=new td(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Wl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function F1(n,t,e){let i=new qr,s=new Rt,r=new Rt,o=new qe,a=new Wl({depthPacking:P0}),c=new Xl,l={},h=e.maxTextureSize,u={[Ci]:un,[un]:Ci,[Pe]:Pe},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:z1,fragmentShader:O1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ae;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let f=this.type;this.render=function(S,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let E=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(wi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=f!==si&&this.type===si,R=f===si&&this.type!==si;for(let D=0,z=S.length;D<z;D++){let H=S[D],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let F=k.getFrameExtents();if(s.multiply(F),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,k.mapSize.y=r.y)),k.map===null||N===!0||R===!0){let G=this.type!==si?{minFilter:Ze,magFilter:Ze}:{};k.map!==null&&k.map.dispose(),k.map=new ci(s.x,s.y,G),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let O=k.getViewportCount();for(let G=0;G<O;G++){let Q=k.getViewport(G);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(o),k.updateMatrices(H,G),i=k.getFrustum(),M(A,P,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===si&&y(k,P),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(E,v,w)};function y(S,A){let P=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,P,p,g,null)}function _(S,A,P,E){let v=null,w=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=v.uuid,N=A.uuid,R=l[I];R===void 0&&(R={},l[I]=R);let D=R[N];D===void 0&&(D=v.clone(),R[N]=D,A.addEventListener("dispose",b)),v=D}if(v.visible=A.visible,v.wireframe=A.wireframe,E===si?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=n.properties.get(v);I.light=P}return v}function M(S,A,P,E,v){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===si)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let N=t.update(S),R=S.material;if(Array.isArray(R)){let D=N.groups;for(let z=0,H=D.length;z<H;z++){let k=D[z],F=R[k.materialIndex];if(F&&F.visible){let O=_(S,F,E,v);S.onBeforeShadow(n,S,A,P,N,O,k),n.renderBufferDirect(P,null,N,O,S,k),S.onAfterShadow(n,S,A,P,N,O,k)}}}else if(R.visible){let D=_(S,R,E,v);S.onBeforeShadow(n,S,A,P,N,D,null),n.renderBufferDirect(P,null,N,D,S,null),S.onAfterShadow(n,S,A,P,N,D,null)}}let I=S.children;for(let N=0,R=I.length;N<R;N++)M(I[N],A,P,E,v)}function b(S){S.target.removeEventListener("dispose",b);for(let P in l){let E=l[P],v=S.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}function B1(n,t,e){let i=e.isWebGL2;function s(){let Z=!1,Pt=new qe,Dt=null,Qt=new qe(0,0,0,0);return{setMask:function(Kt){Dt!==Kt&&!Z&&(n.colorMask(Kt,Kt,Kt,Kt),Dt=Kt)},setLocked:function(Kt){Z=Kt},setClear:function(Kt,le,he,we,Ne){Ne===!0&&(Kt*=we,le*=we,he*=we),Pt.set(Kt,le,he,we),Qt.equals(Pt)===!1&&(n.clearColor(Kt,le,he,we),Qt.copy(Pt))},reset:function(){Z=!1,Dt=null,Qt.set(-1,0,0,0)}}}function r(){let Z=!1,Pt=null,Dt=null,Qt=null;return{setTest:function(Kt){Kt?lt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(Kt){Pt!==Kt&&!Z&&(n.depthMask(Kt),Pt=Kt)},setFunc:function(Kt){if(Dt!==Kt){switch(Kt){case a0:n.depthFunc(n.NEVER);break;case c0:n.depthFunc(n.ALWAYS);break;case l0:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case h0:n.depthFunc(n.EQUAL);break;case u0:n.depthFunc(n.GEQUAL);break;case Mh:n.depthFunc(n.GREATER);break;case f0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=Kt}},setLocked:function(Kt){Z=Kt},setClear:function(Kt){Qt!==Kt&&(n.clearDepth(Kt),Qt=Kt)},reset:function(){Z=!1,Pt=null,Dt=null,Qt=null}}}function o(){let Z=!1,Pt=null,Dt=null,Qt=null,Kt=null,le=null,he=null,we=null,Ne=null;return{setTest:function(ue){Z||(ue?lt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(ue){Pt!==ue&&!Z&&(n.stencilMask(ue),Pt=ue)},setFunc:function(ue,Ue,Ge){(Dt!==ue||Qt!==Ue||Kt!==Ge)&&(n.stencilFunc(ue,Ue,Ge),Dt=ue,Qt=Ue,Kt=Ge)},setOp:function(ue,Ue,Ge){(le!==ue||he!==Ue||we!==Ge)&&(n.stencilOp(ue,Ue,Ge),le=ue,he=Ue,we=Ge)},setLocked:function(ue){Z=ue},setClear:function(ue){Ne!==ue&&(n.clearStencil(ue),Ne=ue)},reset:function(){Z=!1,Pt=null,Dt=null,Qt=null,Kt=null,le=null,he=null,we=null,Ne=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},p={},x=new WeakMap,g=[],m=null,f=!1,y=null,_=null,M=null,b=null,S=null,A=null,P=null,E=new _t(0,0,0),v=0,w=!1,I=null,N=null,R=null,D=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,F=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=F>=2);let G=null,Q={},X=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),at=new qe().fromArray(X),$=new qe().fromArray(j);function st(Z,Pt,Dt,Qt){let Kt=new Uint8Array(4),le=n.createTexture();n.bindTexture(Z,le),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<Dt;he++)i&&(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)?n.texImage3D(Pt,0,n.RGBA,1,1,Qt,0,n.RGBA,n.UNSIGNED_BYTE,Kt):n.texImage2D(Pt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Kt);return le}let rt={};rt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(rt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),lt(n.DEPTH_TEST),c.setFunc(Ks),et(!1),L(Lu),lt(n.CULL_FACE),it(wi);function lt(Z){d[Z]!==!0&&(n.enable(Z),d[Z]=!0)}function pt(Z){d[Z]!==!1&&(n.disable(Z),d[Z]=!1)}function Et(Z,Pt){return p[Z]!==Pt?(n.bindFramebuffer(Z,Pt),p[Z]=Pt,i&&(Z===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Pt),Z===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function B(Z,Pt){let Dt=g,Qt=!1;if(Z)if(Dt=x.get(Pt),Dt===void 0&&(Dt=[],x.set(Pt,Dt)),Z.isWebGLMultipleRenderTargets){let Kt=Z.texture;if(Dt.length!==Kt.length||Dt[0]!==n.COLOR_ATTACHMENT0){for(let le=0,he=Kt.length;le<he;le++)Dt[le]=n.COLOR_ATTACHMENT0+le;Dt.length=Kt.length,Qt=!0}}else Dt[0]!==n.COLOR_ATTACHMENT0&&(Dt[0]=n.COLOR_ATTACHMENT0,Qt=!0);else Dt[0]!==n.BACK&&(Dt[0]=n.BACK,Qt=!0);Qt&&(e.isWebGL2?n.drawBuffers(Dt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Dt))}function xt(Z){return m!==Z?(n.useProgram(Z),m=Z,!0):!1}let nt={[ji]:n.FUNC_ADD,[qg]:n.FUNC_SUBTRACT,[Yg]:n.FUNC_REVERSE_SUBTRACT};if(i)nt[zu]=n.MIN,nt[Ou]=n.MAX;else{let Z=t.get("EXT_blend_minmax");Z!==null&&(nt[zu]=Z.MIN_EXT,nt[Ou]=Z.MAX_EXT)}let tt={[$g]:n.ZERO,[Zg]:n.ONE,[Jg]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[n0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[jg]:n.DST_ALPHA,[Kg]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[e0]:n.ONE_MINUS_DST_COLOR,[Qg]:n.ONE_MINUS_DST_ALPHA,[i0]:n.CONSTANT_COLOR,[s0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[o0]:n.ONE_MINUS_CONSTANT_ALPHA};function it(Z,Pt,Dt,Qt,Kt,le,he,we,Ne,ue){if(Z===wi){f===!0&&(pt(n.BLEND),f=!1);return}if(f===!1&&(lt(n.BLEND),f=!0),Z!==Xg){if(Z!==y||ue!==w){if((_!==ji||S!==ji)&&(n.blendEquation(n.FUNC_ADD),_=ji,S=ji),ue)switch(Z){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Du:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Du:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,b=null,A=null,P=null,E.set(0,0,0),v=0,y=Z,w=ue}return}Kt=Kt||Pt,le=le||Dt,he=he||Qt,(Pt!==_||Kt!==S)&&(n.blendEquationSeparate(nt[Pt],nt[Kt]),_=Pt,S=Kt),(Dt!==M||Qt!==b||le!==A||he!==P)&&(n.blendFuncSeparate(tt[Dt],tt[Qt],tt[le],tt[he]),M=Dt,b=Qt,A=le,P=he),(we.equals(E)===!1||Ne!==v)&&(n.blendColor(we.r,we.g,we.b,Ne),E.copy(we),v=Ne),y=Z,w=!1}function Mt(Z,Pt){Z.side===Pe?pt(n.CULL_FACE):lt(n.CULL_FACE);let Dt=Z.side===un;Pt&&(Dt=!Dt),et(Dt),Z.blending===$s&&Z.transparent===!1?it(wi):it(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),c.setFunc(Z.depthFunc),c.setTest(Z.depthTest),c.setMask(Z.depthWrite),a.setMask(Z.colorWrite);let Qt=Z.stencilWrite;l.setTest(Qt),Qt&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),K(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(Z){I!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),I=Z)}function L(Z){Z!==Gg?(lt(n.CULL_FACE),Z!==N&&(Z===Lu?n.cullFace(n.BACK):Z===Wg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),N=Z}function C(Z){Z!==R&&(k&&n.lineWidth(Z),R=Z)}function K(Z,Pt,Dt){Z?(lt(n.POLYGON_OFFSET_FILL),(D!==Pt||z!==Dt)&&(n.polygonOffset(Pt,Dt),D=Pt,z=Dt)):pt(n.POLYGON_OFFSET_FILL)}function yt(Z){Z?lt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function gt(Z){Z===void 0&&(Z=n.TEXTURE0+H-1),G!==Z&&(n.activeTexture(Z),G=Z)}function vt(Z,Pt,Dt){Dt===void 0&&(G===null?Dt=n.TEXTURE0+H-1:Dt=G);let Qt=Q[Dt];Qt===void 0&&(Qt={type:void 0,texture:void 0},Q[Dt]=Qt),(Qt.type!==Z||Qt.texture!==Pt)&&(G!==Dt&&(n.activeTexture(Dt),G=Dt),n.bindTexture(Z,Pt||rt[Z]),Qt.type=Z,Qt.texture=Pt)}function Ut(){let Z=Q[G];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function It(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ht(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function te(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $t(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qt(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Yt(Z){at.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),at.copy(Z))}function re(Z){$.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),$.copy(Z))}function pe(Z,Pt){let Dt=u.get(Pt);Dt===void 0&&(Dt=new WeakMap,u.set(Pt,Dt));let Qt=Dt.get(Z);Qt===void 0&&(Qt=n.getUniformBlockIndex(Pt,Z.name),Dt.set(Z,Qt))}function ie(Z,Pt){let Qt=u.get(Pt).get(Z);h.get(Pt)!==Qt&&(n.uniformBlockBinding(Pt,Qt,Z.__bindingPointIndex),h.set(Pt,Qt))}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},G=null,Q={},p={},x=new WeakMap,g=[],m=null,f=!1,y=null,_=null,M=null,b=null,S=null,A=null,P=null,E=new _t(0,0,0),v=0,w=!1,I=null,N=null,R=null,D=null,z=null,at.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:lt,disable:pt,bindFramebuffer:Et,drawBuffers:B,useProgram:xt,setBlending:it,setMaterial:Mt,setFlipSided:et,setCullFace:L,setLineWidth:C,setPolygonOffset:K,setScissorTest:yt,activeTexture:gt,bindTexture:vt,unbindTexture:Ut,compressedTexImage2D:It,compressedTexImage3D:Ot,texImage2D:qt,texImage3D:Bt,updateUBOMapping:pe,uniformBlockBinding:ie,texStorage2D:ne,texStorage3D:$t,texSubImage2D:Ht,texSubImage3D:te,compressedTexSubImage2D:bt,compressedTexSubImage3D:ce,scissor:Yt,viewport:re,reset:Ct}}function k1(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,C){return p?new OffscreenCanvas(L,C):ya("canvas")}function g(L,C,K,yt){let gt=1;if((L.width>yt||L.height>yt)&&(gt=yt/Math.max(L.width,L.height)),gt<1||C===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let vt=C?_a:Math.floor,Ut=vt(gt*L.width),It=vt(gt*L.height);u===void 0&&(u=x(Ut,It));let Ot=K?x(Ut,It):u;return Ot.width=Ut,Ot.height=It,Ot.getContext("2d").drawImage(L,0,0,Ut,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Ut+"x"+It+")."),Ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return Dl(L.width)&&Dl(L.height)}function f(L){return a?!1:L.wrapS!==Gn||L.wrapT!==Gn||L.minFilter!==Ze&&L.minFilter!==hn}function y(L,C){return L.generateMipmaps&&C&&L.minFilter!==Ze&&L.minFilter!==hn}function _(L){n.generateMipmap(L)}function M(L,C,K,yt,gt=!1){if(a===!1)return C;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt=C;if(C===n.RED&&(K===n.FLOAT&&(vt=n.R32F),K===n.HALF_FLOAT&&(vt=n.R16F),K===n.UNSIGNED_BYTE&&(vt=n.R8)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(vt=n.R8UI),K===n.UNSIGNED_SHORT&&(vt=n.R16UI),K===n.UNSIGNED_INT&&(vt=n.R32UI),K===n.BYTE&&(vt=n.R8I),K===n.SHORT&&(vt=n.R16I),K===n.INT&&(vt=n.R32I)),C===n.RG&&(K===n.FLOAT&&(vt=n.RG32F),K===n.HALF_FLOAT&&(vt=n.RG16F),K===n.UNSIGNED_BYTE&&(vt=n.RG8)),C===n.RGBA){let Ut=gt?pa:fe.getTransfer(yt);K===n.FLOAT&&(vt=n.RGBA32F),K===n.HALF_FLOAT&&(vt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(vt=Ut===_e?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(vt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(vt=n.RGB5_A1)}return(vt===n.R16F||vt===n.R32F||vt===n.RG16F||vt===n.RG32F||vt===n.RGBA16F||vt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function b(L,C,K){return y(L,K)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==hn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function S(L){return L===Ze||L===Fu||L===qc?n.NEAREST:n.LINEAR}function A(L){let C=L.target;C.removeEventListener("dispose",A),E(C),C.isVideoTexture&&h.delete(C)}function P(L){let C=L.target;C.removeEventListener("dispose",P),w(C)}function E(L){let C=i.get(L);if(C.__webglInit===void 0)return;let K=L.source,yt=d.get(K);if(yt){let gt=yt[C.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&v(L),Object.keys(yt).length===0&&d.delete(K)}i.remove(L)}function v(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let K=L.source,yt=d.get(K);delete yt[C.__cacheKey],o.memory.textures--}function w(L){let C=L.texture,K=i.get(L),yt=i.get(C);if(yt.__webglTexture!==void 0&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(K.__webglFramebuffer[gt]))for(let vt=0;vt<K.__webglFramebuffer[gt].length;vt++)n.deleteFramebuffer(K.__webglFramebuffer[gt][vt]);else n.deleteFramebuffer(K.__webglFramebuffer[gt]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[gt])}else{if(Array.isArray(K.__webglFramebuffer))for(let gt=0;gt<K.__webglFramebuffer.length;gt++)n.deleteFramebuffer(K.__webglFramebuffer[gt]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let gt=0;gt<K.__webglColorRenderbuffer.length;gt++)K.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[gt]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let gt=0,vt=C.length;gt<vt;gt++){let Ut=i.get(C[gt]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),o.memory.textures--),i.remove(C[gt])}i.remove(C),i.remove(L)}let I=0;function N(){I=0}function R(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function D(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function z(L,C){let K=i.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){let yt=L.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(K,L,C);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function H(L,C){let K=i.get(L);if(L.version>0&&K.__version!==L.version){at(K,L,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function k(L,C){let K=i.get(L);if(L.version>0&&K.__version!==L.version){at(K,L,C);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function F(L,C){let K=i.get(L);if(L.version>0&&K.__version!==L.version){$(K,L,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let O={[Pl]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},G={[Ze]:n.NEAREST,[Fu]:n.NEAREST_MIPMAP_NEAREST,[qc]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[v0]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},Q={[L0]:n.NEVER,[F0]:n.ALWAYS,[D0]:n.LESS,[Ad]:n.LEQUAL,[U0]:n.EQUAL,[O0]:n.GEQUAL,[N0]:n.GREATER,[z0]:n.NOTEQUAL};function X(L,C,K){if(K?(n.texParameteri(L,n.TEXTURE_WRAP_S,O[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,O[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,O[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,G[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,G[C.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(C.wrapS!==Gn||C.wrapT!==Gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,S(C.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,S(C.minFilter)),C.minFilter!==Ze&&C.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let yt=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===Ze||C.minFilter!==qc&&C.minFilter!==Hr||C.type===Si&&t.has("OES_texture_float_linear")===!1||a===!1&&C.type===Vr&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||i.get(C).__currentAnisotropy)&&(n.texParameterf(L,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy)}}function j(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",A));let yt=C.source,gt=d.get(yt);gt===void 0&&(gt={},d.set(yt,gt));let vt=D(C);if(vt!==L.__cacheKey){gt[vt]===void 0&&(gt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),gt[vt].usedTimes++;let Ut=gt[L.__cacheKey];Ut!==void 0&&(gt[L.__cacheKey].usedTimes--,Ut.usedTimes===0&&v(C)),L.__cacheKey=vt,L.__webglTexture=gt[vt].texture}return K}function at(L,C,K){let yt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(yt=n.TEXTURE_3D);let gt=j(L,C),vt=C.source;e.bindTexture(yt,L.__webglTexture,n.TEXTURE0+K);let Ut=i.get(vt);if(vt.version!==Ut.__version||gt===!0){e.activeTexture(n.TEXTURE0+K);let It=fe.getPrimaries(fe.workingColorSpace),Ot=C.colorSpace===Pn?null:fe.getPrimaries(C.colorSpace),Ht=C.colorSpace===Pn||It===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let te=f(C)&&m(C.image)===!1,bt=g(C.image,te,!1,s.maxTextureSize);bt=et(C,bt);let ce=m(bt)||a,ne=r.convert(C.format,C.colorSpace),$t=r.convert(C.type),qt=M(C.internalFormat,ne,$t,C.colorSpace,C.isVideoTexture);X(yt,C,ce);let Bt,Yt=C.mipmaps,re=a&&C.isVideoTexture!==!0&&qt!==Sd,pe=Ut.__version===void 0||gt===!0,ie=b(C,bt,ce);if(C.isDepthTexture)qt=n.DEPTH_COMPONENT,a?C.type===Si?qt=n.DEPTH_COMPONENT32F:C.type===Ei?qt=n.DEPTH_COMPONENT24:C.type===ts?qt=n.DEPTH24_STENCIL8:qt=n.DEPTH_COMPONENT16:C.type===Si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===es&&qt===n.DEPTH_COMPONENT&&C.type!==Eh&&C.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Ei,$t=r.convert(C.type)),C.format===tr&&qt===n.DEPTH_COMPONENT&&(qt=n.DEPTH_STENCIL,C.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=ts,$t=r.convert(C.type))),pe&&(re?e.texStorage2D(n.TEXTURE_2D,1,qt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,qt,bt.width,bt.height,0,ne,$t,null));else if(C.isDataTexture)if(Yt.length>0&&ce){re&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,qt,Yt[0].width,Yt[0].height);for(let Ct=0,Z=Yt.length;Ct<Z;Ct++)Bt=Yt[Ct],re?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,Bt.width,Bt.height,ne,$t,Bt.data):e.texImage2D(n.TEXTURE_2D,Ct,qt,Bt.width,Bt.height,0,ne,$t,Bt.data);C.generateMipmaps=!1}else re?(pe&&e.texStorage2D(n.TEXTURE_2D,ie,qt,bt.width,bt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,ne,$t,bt.data)):e.texImage2D(n.TEXTURE_2D,0,qt,bt.width,bt.height,0,ne,$t,bt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){re&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,qt,Yt[0].width,Yt[0].height,bt.depth);for(let Ct=0,Z=Yt.length;Ct<Z;Ct++)Bt=Yt[Ct],C.format!==Wn?ne!==null?re?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,Bt.width,Bt.height,bt.depth,ne,Bt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,qt,Bt.width,Bt.height,bt.depth,0,Bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,Bt.width,Bt.height,bt.depth,ne,$t,Bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,qt,Bt.width,Bt.height,bt.depth,0,ne,$t,Bt.data)}else{re&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,qt,Yt[0].width,Yt[0].height);for(let Ct=0,Z=Yt.length;Ct<Z;Ct++)Bt=Yt[Ct],C.format!==Wn?ne!==null?re?e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,Bt.width,Bt.height,ne,Bt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,qt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,Bt.width,Bt.height,ne,$t,Bt.data):e.texImage2D(n.TEXTURE_2D,Ct,qt,Bt.width,Bt.height,0,ne,$t,Bt.data)}else if(C.isDataArrayTexture)re?(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,qt,bt.width,bt.height,bt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,ne,$t,bt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,bt.width,bt.height,bt.depth,0,ne,$t,bt.data);else if(C.isData3DTexture)re?(pe&&e.texStorage3D(n.TEXTURE_3D,ie,qt,bt.width,bt.height,bt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,ne,$t,bt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,bt.width,bt.height,bt.depth,0,ne,$t,bt.data);else if(C.isFramebufferTexture){if(pe)if(re)e.texStorage2D(n.TEXTURE_2D,ie,qt,bt.width,bt.height);else{let Ct=bt.width,Z=bt.height;for(let Pt=0;Pt<ie;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,qt,Ct,Z,0,ne,$t,null),Ct>>=1,Z>>=1}}else if(Yt.length>0&&ce){re&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,qt,Yt[0].width,Yt[0].height);for(let Ct=0,Z=Yt.length;Ct<Z;Ct++)Bt=Yt[Ct],re?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,ne,$t,Bt):e.texImage2D(n.TEXTURE_2D,Ct,qt,ne,$t,Bt);C.generateMipmaps=!1}else re?(pe&&e.texStorage2D(n.TEXTURE_2D,ie,qt,bt.width,bt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,$t,bt)):e.texImage2D(n.TEXTURE_2D,0,qt,ne,$t,bt);y(C,ce)&&_(yt),Ut.__version=vt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function $(L,C,K){if(C.image.length!==6)return;let yt=j(L,C),gt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);let vt=i.get(gt);if(gt.version!==vt.__version||yt===!0){e.activeTexture(n.TEXTURE0+K);let Ut=fe.getPrimaries(fe.workingColorSpace),It=C.colorSpace===Pn?null:fe.getPrimaries(C.colorSpace),Ot=C.colorSpace===Pn||Ut===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,bt=[];for(let Ct=0;Ct<6;Ct++)!Ht&&!te?bt[Ct]=g(C.image[Ct],!1,!0,s.maxCubemapSize):bt[Ct]=te?C.image[Ct].image:C.image[Ct],bt[Ct]=et(C,bt[Ct]);let ce=bt[0],ne=m(ce)||a,$t=r.convert(C.format,C.colorSpace),qt=r.convert(C.type),Bt=M(C.internalFormat,$t,qt,C.colorSpace),Yt=a&&C.isVideoTexture!==!0,re=vt.__version===void 0||yt===!0,pe=b(C,ce,ne);X(n.TEXTURE_CUBE_MAP,C,ne);let ie;if(Ht){Yt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Bt,ce.width,ce.height);for(let Ct=0;Ct<6;Ct++){ie=bt[Ct].mipmaps;for(let Z=0;Z<ie.length;Z++){let Pt=ie[Z];C.format!==Wn?$t!==null?Yt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z,0,0,Pt.width,Pt.height,$t,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z,Bt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z,0,0,Pt.width,Pt.height,$t,qt,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z,Bt,Pt.width,Pt.height,0,$t,qt,Pt.data)}}}else{ie=C.mipmaps,Yt&&re&&(ie.length>0&&pe++,e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Bt,bt[0].width,bt[0].height));for(let Ct=0;Ct<6;Ct++)if(te){Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt[Ct].width,bt[Ct].height,$t,qt,bt[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Bt,bt[Ct].width,bt[Ct].height,0,$t,qt,bt[Ct].data);for(let Z=0;Z<ie.length;Z++){let Dt=ie[Z].image[Ct].image;Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z+1,0,0,Dt.width,Dt.height,$t,qt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z+1,Bt,Dt.width,Dt.height,0,$t,qt,Dt.data)}}else{Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,$t,qt,bt[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Bt,$t,qt,bt[Ct]);for(let Z=0;Z<ie.length;Z++){let Pt=ie[Z];Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z+1,0,0,$t,qt,Pt.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Z+1,Bt,$t,qt,Pt.image[Ct])}}}y(C,ne)&&_(n.TEXTURE_CUBE_MAP),vt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function st(L,C,K,yt,gt,vt){let Ut=r.convert(K.format,K.colorSpace),It=r.convert(K.type),Ot=M(K.internalFormat,Ut,It,K.colorSpace);if(!i.get(C).__hasExternalTextures){let te=Math.max(1,C.width>>vt),bt=Math.max(1,C.height>>vt);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,vt,Ot,te,bt,C.depth,0,Ut,It,null):e.texImage2D(gt,vt,Ot,te,bt,0,Ut,It,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),it(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,gt,i.get(K).__webglTexture,0,tt(C)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,gt,i.get(K).__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(L,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer&&!C.stencilBuffer){let yt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||it(C)){let gt=C.depthTexture;gt&&gt.isDepthTexture&&(gt.type===Si?yt=n.DEPTH_COMPONENT32F:gt.type===Ei&&(yt=n.DEPTH_COMPONENT24));let vt=tt(C);it(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,yt,C.width,C.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,yt,C.width,C.height)}else n.renderbufferStorage(n.RENDERBUFFER,yt,C.width,C.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(C.depthBuffer&&C.stencilBuffer){let yt=tt(C);K&&it(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,n.DEPTH24_STENCIL8,C.width,C.height):it(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,n.DEPTH24_STENCIL8,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let yt=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let gt=0;gt<yt.length;gt++){let vt=yt[gt],Ut=r.convert(vt.format,vt.colorSpace),It=r.convert(vt.type),Ot=M(vt.internalFormat,Ut,It,vt.colorSpace),Ht=tt(C);K&&it(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Ot,C.width,C.height):it(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,Ot,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let yt=i.get(C.depthTexture).__webglTexture,gt=tt(C);if(C.depthTexture.format===es)it(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,yt,0);else if(C.depthTexture.format===tr)it(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function pt(L){let C=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");lt(C.__webglFramebuffer,L)}else if(K){C.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[yt]),C.__webglDepthbuffer[yt]=n.createRenderbuffer(),rt(C.__webglDepthbuffer[yt],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=n.createRenderbuffer(),rt(C.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(L,C,K){let yt=i.get(L);C!==void 0&&st(yt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&pt(L)}function B(L){let C=L.texture,K=i.get(L),yt=i.get(C);L.addEventListener("dispose",P),L.isWebGLMultipleRenderTargets!==!0&&(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=C.version,o.memory.textures++);let gt=L.isWebGLCubeRenderTarget===!0,vt=L.isWebGLMultipleRenderTargets===!0,Ut=m(L)||a;if(gt){K.__webglFramebuffer=[];for(let It=0;It<6;It++)if(a&&C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[It]=[];for(let Ot=0;Ot<C.mipmaps.length;Ot++)K.__webglFramebuffer[It][Ot]=n.createFramebuffer()}else K.__webglFramebuffer[It]=n.createFramebuffer()}else{if(a&&C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)K.__webglFramebuffer[It]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(vt)if(s.drawBuffers){let It=L.texture;for(let Ot=0,Ht=It.length;Ot<Ht;Ot++){let te=i.get(It[Ot]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&it(L)===!1){let It=vt?C:[C];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ot=0;Ot<It.length;Ot++){let Ht=It[Ot];K.__webglColorRenderbuffer[Ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Ot]);let te=r.convert(Ht.format,Ht.colorSpace),bt=r.convert(Ht.type),ce=M(Ht.internalFormat,te,bt,Ht.colorSpace,L.isXRRenderTarget===!0),ne=tt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ce,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,K.__webglColorRenderbuffer[Ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),X(n.TEXTURE_CUBE_MAP,C,Ut);for(let It=0;It<6;It++)if(a&&C.mipmaps&&C.mipmaps.length>0)for(let Ot=0;Ot<C.mipmaps.length;Ot++)st(K.__webglFramebuffer[It][Ot],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ot);else st(K.__webglFramebuffer[It],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);y(C,Ut)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){let It=L.texture;for(let Ot=0,Ht=It.length;Ot<Ht;Ot++){let te=It[Ot],bt=i.get(te);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),X(n.TEXTURE_2D,te,Ut),st(K.__webglFramebuffer,L,te,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,0),y(te,Ut)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let It=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?It=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(It,yt.__webglTexture),X(It,C,Ut),a&&C.mipmaps&&C.mipmaps.length>0)for(let Ot=0;Ot<C.mipmaps.length;Ot++)st(K.__webglFramebuffer[Ot],L,C,n.COLOR_ATTACHMENT0,It,Ot);else st(K.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,It,0);y(C,Ut)&&_(It),e.unbindTexture()}L.depthBuffer&&pt(L)}function xt(L){let C=m(L)||a,K=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let yt=0,gt=K.length;yt<gt;yt++){let vt=K[yt];if(y(vt,C)){let Ut=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,It=i.get(vt).__webglTexture;e.bindTexture(Ut,It),_(Ut),e.unbindTexture()}}}function nt(L){if(a&&L.samples>0&&it(L)===!1){let C=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],K=L.width,yt=L.height,gt=n.COLOR_BUFFER_BIT,vt=[],Ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(L),Ot=L.isWebGLMultipleRenderTargets===!0;if(Ot)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){vt.push(n.COLOR_ATTACHMENT0+Ht),L.depthBuffer&&vt.push(Ut);let te=It.__ignoreDepthValues!==void 0?It.__ignoreDepthValues:!1;if(te===!1&&(L.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),Ot&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ht]),te===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ut]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ut])),Ot){let bt=i.get(C[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,K,yt,0,0,K,yt,gt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ot)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ht]);let te=i.get(C[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}}function tt(L){return Math.min(s.maxSamples,L.samples)}function it(L){let C=i.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function et(L,C){let K=L.colorSpace,yt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Ll||K!==ai&&K!==Pn&&(fe.getTransfer(K)===_e?a===!1?t.has("EXT_sRGB")===!0&&yt===Wn?(L.format=Ll,L.minFilter=hn,L.generateMipmaps=!1):C=va.sRGBToLinear(C):(yt!==Wn||gt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}this.allocateTextureUnit=R,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=Et,this.setupRenderTarget=B,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=it}function H1(n,t,e){let i=e.isWebGL2;function s(r,o=Pn){let a,c=fe.getTransfer(o);if(r===Ai)return n.UNSIGNED_BYTE;if(r===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===M0)return n.BYTE;if(r===b0)return n.SHORT;if(r===Eh)return n.UNSIGNED_SHORT;if(r===_d)return n.INT;if(r===Ei)return n.UNSIGNED_INT;if(r===Si)return n.FLOAT;if(r===Vr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===E0)return n.ALPHA;if(r===Wn)return n.RGBA;if(r===S0)return n.LUMINANCE;if(r===w0)return n.LUMINANCE_ALPHA;if(r===es)return n.DEPTH_COMPONENT;if(r===tr)return n.DEPTH_STENCIL;if(r===Ll)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===T0)return n.RED;if(r===Md)return n.RED_INTEGER;if(r===A0)return n.RG;if(r===bd)return n.RG_INTEGER;if(r===Ed)return n.RGBA_INTEGER;if(r===Yc||r===$c||r===Zc||r===Jc)if(c===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$c)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bu||r===ku||r===Hu||r===Vu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Bu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ku)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Gu||r===Wu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Gu)return c===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Wu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xu||r===qu||r===Yu||r===$u||r===Zu||r===Ju||r===Ku||r===ju||r===Qu||r===tf||r===ef||r===nf||r===sf||r===rf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$u)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ju)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ku)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ju)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qu)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tf)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ef)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nf)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sf)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rf)return c===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Kc||r===of||r===af)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Kc)return c===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===of)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===R0||r===cf||r===lf||r===hf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Kc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===cf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===lf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ql=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jt=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yl=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,g=e.getContextAttributes(),m=null,f=null,y=[],_=[],M=new Rt,b=null,S=new Mn;S.layers.enable(1),S.viewport=new qe;let A=new Mn;A.layers.enable(2),A.viewport=new qe;let P=[S,A],E=new ql;E.layers.enable(1),E.layers.enable(2);let v=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=y[X];return j===void 0&&(j=new Fr,y[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=y[X];return j===void 0&&(j=new Fr,y[X]=j),j.getGripSpace()},this.getHand=function(X){let j=y[X];return j===void 0&&(j=new Fr,y[X]=j),j.getHandSpace()};function I(X){let j=_.indexOf(X.inputSource);if(j===-1)return;let at=y[j];at!==void 0&&(at.update(X.inputSource,X.frame,l||o),at.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",R);for(let X=0;X<y.length;X++){let j=_[X];j!==null&&(_[X]=null,y[X].disconnect(j))}v=null,w=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",R),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new ci(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,at=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?tr:es,at=g.stencil?ts:Ei);let st={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new ci(d.textureWidth,d.textureHeight,{format:Wn,type:Ai,depthTexture:new Ca(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let rt=t.properties.get(f);rt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(X){for(let j=0;j<X.removed.length;j++){let at=X.removed[j],$=_.indexOf(at);$>=0&&(_[$]=null,y[$].disconnect(at))}for(let j=0;j<X.added.length;j++){let at=X.added[j],$=_.indexOf(at);if($===-1){for(let rt=0;rt<y.length;rt++)if(rt>=_.length){_.push(at),$=rt;break}else if(_[rt]===null){_[rt]=at,$=rt;break}if($===-1)break}let st=y[$];st&&st.connect(at)}}let D=new V,z=new V;function H(X,j,at){D.setFromMatrixPosition(j.matrixWorld),z.setFromMatrixPosition(at.matrixWorld);let $=D.distanceTo(z),st=j.projectionMatrix.elements,rt=at.projectionMatrix.elements,lt=st[14]/(st[10]-1),pt=st[14]/(st[10]+1),Et=(st[9]+1)/st[5],B=(st[9]-1)/st[5],xt=(st[8]-1)/st[0],nt=(rt[8]+1)/rt[0],tt=lt*xt,it=lt*nt,Mt=$/(-xt+nt),et=Mt*-xt;j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(et),X.translateZ(Mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let L=lt+Mt,C=pt+Mt,K=tt-et,yt=it+($-et),gt=Et*pt/C*L,vt=B*pt/C*L;X.projectionMatrix.makePerspective(K,yt,gt,vt,L,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function k(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;E.near=A.near=S.near=X.near,E.far=A.far=S.far=X.far,(v!==E.near||w!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),v=E.near,w=E.far);let j=X.parent,at=E.cameras;k(E,j);for(let $=0;$<at.length;$++)k(at[$],j);at.length===2?H(E,S,A):E.projectionMatrix.copy(S.projectionMatrix),F(X,E,j)};function F(X,j,at){at===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)};let O=null;function G(X,j){if(h=j.getViewerPose(l||o),x=j,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let $=!1;at.length!==E.cameras.length&&(E.cameras.length=0,$=!0);for(let st=0;st<at.length;st++){let rt=at[st],lt=null;if(p!==null)lt=p.getViewport(rt);else{let Et=u.getViewSubImage(d,rt);lt=Et.viewport,st===0&&(t.setRenderTargetTextures(f,Et.colorTexture,d.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(f))}let pt=P[st];pt===void 0&&(pt=new Mn,pt.layers.enable(st),pt.viewport=new qe,P[st]=pt),pt.matrix.fromArray(rt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(rt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(lt.x,lt.y,lt.width,lt.height),st===0&&(E.matrix.copy(pt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),$===!0&&E.cameras.push(pt)}}for(let at=0;at<y.length;at++){let $=_[at],st=y[at];$!==null&&st!==void 0&&st.update($,j,l||o)}O&&O(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),x=null}let Q=new Id;Q.setAnimationLoop(G),this.setAnimationLoop=function(X){O=X},this.dispose=function(){}}};function G1(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Pd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,_,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===un&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===un&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===un&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W1(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let M=_.program;i.uniformBlockBinding(y,M)}function l(y,_){let M=s[y.id];M===void 0&&(x(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));let b=_.program;i.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let M=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],M=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,A=M.length;S<A;S++){let P=Array.isArray(M[S])?M[S]:[M[S]];for(let E=0,v=P.length;E<v;E++){let w=P[E];if(p(w,S,E,b)===!0){let I=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],R=0;for(let D=0;D<N.length;D++){let z=N[D],H=g(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,I+R,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,M,b){let S=y.value,A=_+"_"+M;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{let P=b[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return b[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function x(y){let _=y.uniforms,M=0,b=16;for(let A=0,P=_.length;A<P;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,w=E.length;v<w;v++){let I=E[v],N=Array.isArray(I.value)?I.value:[I.value];for(let R=0,D=N.length;R<D;R++){let z=N[R],H=g(z),k=M%b;k!==0&&b-k<H.boundary&&(M+=b-k),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=H.storage}}}let S=M%b;return S>0&&(M+=b-S),y.__size=M,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Yr=class{constructor(t={}){let{canvas:e=Q0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=Ti,this.toneMappingExposure=1;let _=this,M=!1,b=0,S=0,A=null,P=-1,E=null,v=new qe,w=new qe,I=null,N=new _t(0),R=0,D=e.width,z=e.height,H=1,k=null,F=null,O=new qe(0,0,D,z),G=new qe(0,0,D,z),Q=!1,X=new qr,j=!1,at=!1,$=null,st=new me,rt=new Rt,lt=new V,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Et(){return A===null?H:1}let B=i;function xt(U,ct){for(let ft=0;ft<U.length;ft++){let dt=U[ft],ut=e.getContext(dt,ct);if(ut!==null)return ut}return null}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yh}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),B===null){let ct=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ct.shift(),B=xt(ct,U),B===null)throw xt(ct)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let nt,tt,it,Mt,et,L,C,K,yt,gt,vt,Ut,It,Ot,Ht,te,bt,ce,ne,$t,qt,Bt,Yt,re;function pe(){nt=new lv(B),tt=new iv(B,nt,t),nt.init(tt),Bt=new H1(B,nt,tt),it=new B1(B,nt,tt),Mt=new fv(B),et=new A1,L=new k1(B,nt,it,et,tt,Bt,Mt),C=new rv(_),K=new cv(_),yt=new vx(B,tt),Yt=new ev(B,nt,yt,tt),gt=new hv(B,yt,Mt,Yt),vt=new gv(B,gt,yt,Mt),ne=new mv(B,tt,L),te=new sv(et),Ut=new T1(_,C,K,nt,tt,Yt,te),It=new G1(_,et),Ot=new C1,Ht=new N1(nt,tt),ce=new tv(_,C,K,it,vt,d,c),bt=new F1(_,vt,tt),re=new W1(B,Mt,tt,it),$t=new nv(B,nt,Mt,tt),qt=new uv(B,nt,Mt,tt),Mt.programs=Ut.programs,_.capabilities=tt,_.extensions=nt,_.properties=et,_.renderLists=Ot,_.shadowMap=bt,_.state=it,_.info=Mt}pe();let ie=new Yl(_,B);this.xr=ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let U=nt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=nt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(U){U!==void 0&&(H=U,this.setSize(D,z,!1))},this.getSize=function(U){return U.set(D,z)},this.setSize=function(U,ct,ft=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,z=ct,e.width=Math.floor(U*H),e.height=Math.floor(ct*H),ft===!0&&(e.style.width=U+"px",e.style.height=ct+"px"),this.setViewport(0,0,U,ct)},this.getDrawingBufferSize=function(U){return U.set(D*H,z*H).floor()},this.setDrawingBufferSize=function(U,ct,ft){D=U,z=ct,H=ft,e.width=Math.floor(U*ft),e.height=Math.floor(ct*ft),this.setViewport(0,0,U,ct)},this.getCurrentViewport=function(U){return U.copy(v)},this.getViewport=function(U){return U.copy(O)},this.setViewport=function(U,ct,ft,dt){U.isVector4?O.set(U.x,U.y,U.z,U.w):O.set(U,ct,ft,dt),it.viewport(v.copy(O).multiplyScalar(H).floor())},this.getScissor=function(U){return U.copy(G)},this.setScissor=function(U,ct,ft,dt){U.isVector4?G.set(U.x,U.y,U.z,U.w):G.set(U,ct,ft,dt),it.scissor(w.copy(G).multiplyScalar(H).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(U){it.setScissorTest(Q=U)},this.setOpaqueSort=function(U){k=U},this.setTransparentSort=function(U){F=U},this.getClearColor=function(U){return U.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(U=!0,ct=!0,ft=!0){let dt=0;if(U){let ut=!1;if(A!==null){let zt=A.texture.format;ut=zt===Ed||zt===bd||zt===Md}if(ut){let zt=A.texture.type,T=zt===Ai||zt===Ei||zt===Eh||zt===ts||zt===yd||zt===vd,W=ce.getClearColor(),Y=ce.getClearAlpha(),q=W.r,J=W.g,ot=W.b;T?(p[0]=q,p[1]=J,p[2]=ot,p[3]=Y,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=q,x[1]=J,x[2]=ot,x[3]=Y,B.clearBufferiv(B.COLOR,0,x))}else dt|=B.COLOR_BUFFER_BIT}ct&&(dt|=B.DEPTH_BUFFER_BIT),ft&&(dt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Ot.dispose(),Ht.dispose(),et.dispose(),C.dispose(),K.dispose(),vt.dispose(),Yt.dispose(),re.dispose(),Ut.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ne),ie.removeEventListener("sessionend",ue),$&&($.dispose(),$=null),Ue.stop()};function Ct(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=Mt.autoReset,ct=bt.enabled,ft=bt.autoUpdate,dt=bt.needsUpdate,ut=bt.type;pe(),Mt.autoReset=U,bt.enabled=ct,bt.autoUpdate=ft,bt.needsUpdate=dt,bt.type=ut}function Pt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Dt(U){let ct=U.target;ct.removeEventListener("dispose",Dt),Qt(ct)}function Qt(U){Kt(U),et.remove(U)}function Kt(U){let ct=et.get(U).programs;ct!==void 0&&(ct.forEach(function(ft){Ut.releaseProgram(ft)}),U.isShaderMaterial&&Ut.releaseShaderCache(U))}this.renderBufferDirect=function(U,ct,ft,dt,ut,zt){ct===null&&(ct=pt);let T=ut.isMesh&&ut.matrixWorld.determinant()<0,W=zo(U,ct,ft,dt,ut);it.setMaterial(dt,T);let Y=ft.index,q=1;if(dt.wireframe===!0){if(Y=gt.getWireframeAttribute(ft),Y===void 0)return;q=2}let J=ft.drawRange,ot=ft.attributes.position,mt=J.start*q,Nt=(J.start+J.count)*q;zt!==null&&(mt=Math.max(mt,zt.start*q),Nt=Math.min(Nt,(zt.start+zt.count)*q)),Y!==null?(mt=Math.max(mt,0),Nt=Math.min(Nt,Y.count)):ot!=null&&(mt=Math.max(mt,0),Nt=Math.min(Nt,ot.count));let St=Nt-mt;if(St<0||St===1/0)return;Yt.setup(ut,dt,W,ft,Y);let Wt,Vt=$t;if(Y!==null&&(Wt=yt.get(Y),Vt=qt,Vt.setIndex(Wt)),ut.isMesh)dt.wireframe===!0?(it.setLineWidth(dt.wireframeLinewidth*Et()),Vt.setMode(B.LINES)):Vt.setMode(B.TRIANGLES);else if(ut.isLine){let At=dt.linewidth;At===void 0&&(At=1),it.setLineWidth(At*Et()),ut.isLineSegments?Vt.setMode(B.LINES):ut.isLineLoop?Vt.setMode(B.LINE_LOOP):Vt.setMode(B.LINE_STRIP)}else ut.isPoints?Vt.setMode(B.POINTS):ut.isSprite&&Vt.setMode(B.TRIANGLES);if(ut.isBatchedMesh)Vt.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else if(ut.isInstancedMesh)Vt.renderInstances(mt,St,ut.count);else if(ft.isInstancedBufferGeometry){let At=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Ft=Math.min(ft.instanceCount,At);Vt.renderInstances(mt,St,Ft)}else Vt.render(mt,St)};function le(U,ct,ft){U.transparent===!0&&U.side===Pe&&U.forceSinglePass===!1?(U.side=un,U.needsUpdate=!0,Xi(U,ct,ft),U.side=Ci,U.needsUpdate=!0,Xi(U,ct,ft),U.side=Pe):Xi(U,ct,ft)}this.compile=function(U,ct,ft=null){ft===null&&(ft=U),m=Ht.get(ft),m.init(),y.push(m),ft.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ct.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),U!==ft&&U.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ct.layers)&&(m.pushLight(ut),ut.castShadow&&m.pushShadow(ut))}),m.setupLights(_._useLegacyLights);let dt=new Set;return U.traverse(function(ut){let zt=ut.material;if(zt)if(Array.isArray(zt))for(let T=0;T<zt.length;T++){let W=zt[T];le(W,ft,ut),dt.add(W)}else le(zt,ft,ut),dt.add(zt)}),y.pop(),m=null,dt},this.compileAsync=function(U,ct,ft=null){let dt=this.compile(U,ct,ft);return new Promise(ut=>{function zt(){if(dt.forEach(function(T){et.get(T).currentProgram.isReady()&&dt.delete(T)}),dt.size===0){ut(U);return}setTimeout(zt,10)}nt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let he=null;function we(U){he&&he(U)}function Ne(){Ue.stop()}function ue(){Ue.start()}let Ue=new Id;Ue.setAnimationLoop(we),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(U){he=U,ie.setAnimationLoop(U),U===null?Ue.stop():Ue.start()},ie.addEventListener("sessionstart",Ne),ie.addEventListener("sessionend",ue),this.render=function(U,ct){if(ct!==void 0&&ct.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.parent===null&&ct.matrixWorldAutoUpdate===!0&&ct.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(ct),ct=ie.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,ct,A),m=Ht.get(U,y.length),m.init(),y.push(m),st.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),X.setFromProjectionMatrix(st),at=this.localClippingEnabled,j=te.init(this.clippingPlanes,at),g=Ot.get(U,f.length),g.init(),f.push(g),Ge(U,ct,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(k,F),this.info.render.frame++,j===!0&&te.beginShadows();let ft=m.state.shadowsArray;if(bt.render(ft,U,ct),j===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(g,U),m.setupLights(_._useLegacyLights),ct.isArrayCamera){let dt=ct.cameras;for(let ut=0,zt=dt.length;ut<zt;ut++){let T=dt[ut];Ss(g,U,T,T.viewport)}}else Ss(g,U,ct);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(_,U,ct),Yt.resetDefaultState(),P=-1,E=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function Ge(U,ct,ft,dt){if(U.visible===!1)return;if(U.layers.test(ct.layers)){if(U.isGroup)ft=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ct);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||X.intersectsSprite(U)){dt&&lt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(st);let T=vt.update(U),W=U.material;W.visible&&g.push(U,T,W,ft,lt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||X.intersectsObject(U))){let T=vt.update(U),W=U.material;if(dt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),lt.copy(U.boundingSphere.center)):(T.boundingSphere===null&&T.computeBoundingSphere(),lt.copy(T.boundingSphere.center)),lt.applyMatrix4(U.matrixWorld).applyMatrix4(st)),Array.isArray(W)){let Y=T.groups;for(let q=0,J=Y.length;q<J;q++){let ot=Y[q],mt=W[ot.materialIndex];mt&&mt.visible&&g.push(U,T,mt,ft,lt.z,ot)}}else W.visible&&g.push(U,T,W,ft,lt.z,null)}}let zt=U.children;for(let T=0,W=zt.length;T<W;T++)Ge(zt[T],ct,ft,dt)}function Ss(U,ct,ft,dt){let ut=U.opaque,zt=U.transmissive,T=U.transparent;m.setupLightsView(ft),j===!0&&te.setGlobalState(_.clippingPlanes,ft),zt.length>0&&Uo(ut,zt,ct,ft),dt&&it.viewport(v.copy(dt)),ut.length>0&&Gi(ut,ct,ft),zt.length>0&&Gi(zt,ct,ft),T.length>0&&Gi(T,ct,ft),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Uo(U,ct,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;let zt=tt.isWebGL2;$===null&&($=new ci(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")?Vr:Ai,minFilter:Hr,samples:zt?4:0})),_.getDrawingBufferSize(rt),zt?$.setSize(rt.x,rt.y):$.setSize(_a(rt.x),_a(rt.y));let T=_.getRenderTarget();_.setRenderTarget($),_.getClearColor(N),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let W=_.toneMapping;_.toneMapping=Ti,Gi(U,ft,dt),L.updateMultisampleRenderTarget($),L.updateRenderTargetMipmap($);let Y=!1;for(let q=0,J=ct.length;q<J;q++){let ot=ct[q],mt=ot.object,Nt=ot.geometry,St=ot.material,Wt=ot.group;if(St.side===Pe&&mt.layers.test(dt.layers)){let Vt=St.side;St.side=un,St.needsUpdate=!0,Wi(mt,ft,dt,Nt,St,Wt),St.side=Vt,St.needsUpdate=!0,Y=!0}}Y===!0&&(L.updateMultisampleRenderTarget($),L.updateRenderTargetMipmap($)),_.setRenderTarget(T),_.setClearColor(N,R),_.toneMapping=W}function Gi(U,ct,ft){let dt=ct.isScene===!0?ct.overrideMaterial:null;for(let ut=0,zt=U.length;ut<zt;ut++){let T=U[ut],W=T.object,Y=T.geometry,q=dt===null?T.material:dt,J=T.group;W.layers.test(ft.layers)&&Wi(W,ct,ft,Y,q,J)}}function Wi(U,ct,ft,dt,ut,zt){U.onBeforeRender(_,ct,ft,dt,ut,zt),U.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ut.onBeforeRender(_,ct,ft,dt,U,zt),ut.transparent===!0&&ut.side===Pe&&ut.forceSinglePass===!1?(ut.side=un,ut.needsUpdate=!0,_.renderBufferDirect(ft,ct,dt,ut,U,zt),ut.side=Ci,ut.needsUpdate=!0,_.renderBufferDirect(ft,ct,dt,ut,U,zt),ut.side=Pe):_.renderBufferDirect(ft,ct,dt,ut,U,zt),U.onAfterRender(_,ct,ft,dt,ut,zt)}function Xi(U,ct,ft){ct.isScene!==!0&&(ct=pt);let dt=et.get(U),ut=m.state.lights,zt=m.state.shadowsArray,T=ut.state.version,W=Ut.getParameters(U,ut.state,zt,ct,ft),Y=Ut.getProgramCacheKey(W),q=dt.programs;dt.environment=U.isMeshStandardMaterial?ct.environment:null,dt.fog=ct.fog,dt.envMap=(U.isMeshStandardMaterial?K:C).get(U.envMap||dt.environment),q===void 0&&(U.addEventListener("dispose",Dt),q=new Map,dt.programs=q);let J=q.get(Y);if(J!==void 0){if(dt.currentProgram===J&&dt.lightsStateVersion===T)return Rr(U,W),J}else W.uniforms=Ut.getUniforms(U),U.onBuild(ft,W,_),U.onBeforeCompile(W,_),J=Ut.acquireProgram(W,Y),q.set(Y,J),dt.uniforms=W.uniforms;let ot=dt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(ot.clippingPlanes=te.uniform),Rr(U,W),dt.needsLights=Oo(U),dt.lightsStateVersion=T,dt.needsLights&&(ot.ambientLightColor.value=ut.state.ambient,ot.lightProbe.value=ut.state.probe,ot.directionalLights.value=ut.state.directional,ot.directionalLightShadows.value=ut.state.directionalShadow,ot.spotLights.value=ut.state.spot,ot.spotLightShadows.value=ut.state.spotShadow,ot.rectAreaLights.value=ut.state.rectArea,ot.ltc_1.value=ut.state.rectAreaLTC1,ot.ltc_2.value=ut.state.rectAreaLTC2,ot.pointLights.value=ut.state.point,ot.pointLightShadows.value=ut.state.pointShadow,ot.hemisphereLights.value=ut.state.hemi,ot.directionalShadowMap.value=ut.state.directionalShadowMap,ot.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,ot.spotShadowMap.value=ut.state.spotShadowMap,ot.spotLightMatrix.value=ut.state.spotLightMatrix,ot.spotLightMap.value=ut.state.spotLightMap,ot.pointShadowMap.value=ut.state.pointShadowMap,ot.pointShadowMatrix.value=ut.state.pointShadowMatrix),dt.currentProgram=J,dt.uniformsList=null,J}function No(U){if(U.uniformsList===null){let ct=U.currentProgram.getUniforms();U.uniformsList=Js.seqWithValue(ct.seq,U.uniforms)}return U.uniformsList}function Rr(U,ct){let ft=et.get(U);ft.outputColorSpace=ct.outputColorSpace,ft.batching=ct.batching,ft.instancing=ct.instancing,ft.instancingColor=ct.instancingColor,ft.skinning=ct.skinning,ft.morphTargets=ct.morphTargets,ft.morphNormals=ct.morphNormals,ft.morphColors=ct.morphColors,ft.morphTargetsCount=ct.morphTargetsCount,ft.numClippingPlanes=ct.numClippingPlanes,ft.numIntersection=ct.numClipIntersection,ft.vertexAlphas=ct.vertexAlphas,ft.vertexTangents=ct.vertexTangents,ft.toneMapping=ct.toneMapping}function zo(U,ct,ft,dt,ut){ct.isScene!==!0&&(ct=pt),L.resetTextureUnits();let zt=ct.fog,T=dt.isMeshStandardMaterial?ct.environment:null,W=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ai,Y=(dt.isMeshStandardMaterial?K:C).get(dt.envMap||T),q=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,J=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ot=!!ft.morphAttributes.position,mt=!!ft.morphAttributes.normal,Nt=!!ft.morphAttributes.color,St=Ti;dt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(St=_.toneMapping);let Wt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Vt=Wt!==void 0?Wt.length:0,At=et.get(dt),Ft=m.state.lights;if(j===!0&&(at===!0||U!==E)){let Rn=U===E&&dt.id===P;te.setState(dt,U,Rn)}let Tt=!1;dt.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ft.state.version||At.outputColorSpace!==W||ut.isBatchedMesh&&At.batching===!1||!ut.isBatchedMesh&&At.batching===!0||ut.isInstancedMesh&&At.instancing===!1||!ut.isInstancedMesh&&At.instancing===!0||ut.isSkinnedMesh&&At.skinning===!1||!ut.isSkinnedMesh&&At.skinning===!0||ut.isInstancedMesh&&At.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&At.instancingColor===!1&&ut.instanceColor!==null||At.envMap!==Y||dt.fog===!0&&At.fog!==zt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==te.numPlanes||At.numIntersection!==te.numIntersection)||At.vertexAlphas!==q||At.vertexTangents!==J||At.morphTargets!==ot||At.morphNormals!==mt||At.morphColors!==Nt||At.toneMapping!==St||tt.isWebGL2===!0&&At.morphTargetsCount!==Vt)&&(Tt=!0):(Tt=!0,At.__version=dt.version);let ee=At.currentProgram;Tt===!0&&(ee=Xi(dt,ct,ut));let ze=!1,je=!1,ws=!1,Qe=ee.getUniforms(),qi=At.uniforms;if(it.useProgram(ee.program)&&(ze=!0,je=!0,ws=!0),dt.id!==P&&(P=dt.id,je=!0),ze||E!==U){Qe.setValue(B,"projectionMatrix",U.projectionMatrix),Qe.setValue(B,"viewMatrix",U.matrixWorldInverse);let Rn=Qe.map.cameraPosition;Rn!==void 0&&Rn.setValue(B,lt.setFromMatrixPosition(U.matrixWorld)),tt.logarithmicDepthBuffer&&Qe.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Qe.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),E!==U&&(E=U,je=!0,ws=!0)}if(ut.isSkinnedMesh){Qe.setOptional(B,ut,"bindMatrix"),Qe.setOptional(B,ut,"bindMatrixInverse");let Rn=ut.skeleton;Rn&&(tt.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),Qe.setValue(B,"boneTexture",Rn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ut.isBatchedMesh&&(Qe.setOptional(B,ut,"batchingTexture"),Qe.setValue(B,"batchingTexture",ut._matricesTexture,L));let Wc=ft.morphAttributes;if((Wc.position!==void 0||Wc.normal!==void 0||Wc.color!==void 0&&tt.isWebGL2===!0)&&ne.update(ut,ft,ee),(je||At.receiveShadow!==ut.receiveShadow)&&(At.receiveShadow=ut.receiveShadow,Qe.setValue(B,"receiveShadow",ut.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(qi.envMap.value=Y,qi.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1),je&&(Qe.setValue(B,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&xi(qi,ws),zt&&dt.fog===!0&&It.refreshFogUniforms(qi,zt),It.refreshMaterialUniforms(qi,dt,H,z,$),Js.upload(B,No(At),qi,L)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Js.upload(B,No(At),qi,L),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Qe.setValue(B,"center",ut.center),Qe.setValue(B,"modelViewMatrix",ut.modelViewMatrix),Qe.setValue(B,"normalMatrix",ut.normalMatrix),Qe.setValue(B,"modelMatrix",ut.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Rn=dt.uniformsGroups;for(let Xc=0,Ng=Rn.length;Xc<Ng;Xc++)if(tt.isWebGL2){let Pu=Rn[Xc];re.update(Pu,ee),re.bind(Pu,ee)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ee}function xi(U,ct){U.ambientLightColor.needsUpdate=ct,U.lightProbe.needsUpdate=ct,U.directionalLights.needsUpdate=ct,U.directionalLightShadows.needsUpdate=ct,U.pointLights.needsUpdate=ct,U.pointLightShadows.needsUpdate=ct,U.spotLights.needsUpdate=ct,U.spotLightShadows.needsUpdate=ct,U.rectAreaLights.needsUpdate=ct,U.hemisphereLights.needsUpdate=ct}function Oo(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,ct,ft){et.get(U.texture).__webglTexture=ct,et.get(U.depthTexture).__webglTexture=ft;let dt=et.get(U);dt.__hasExternalTextures=!0,dt.__hasExternalTextures&&(dt.__autoAllocateDepthBuffer=ft===void 0,dt.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,ct){let ft=et.get(U);ft.__webglFramebuffer=ct,ft.__useDefaultFramebuffer=ct===void 0},this.setRenderTarget=function(U,ct=0,ft=0){A=U,b=ct,S=ft;let dt=!0,ut=null,zt=!1,T=!1;if(U){let Y=et.get(U);Y.__useDefaultFramebuffer!==void 0?(it.bindFramebuffer(B.FRAMEBUFFER,null),dt=!1):Y.__webglFramebuffer===void 0?L.setupRenderTarget(U):Y.__hasExternalTextures&&L.rebindTextures(U,et.get(U.texture).__webglTexture,et.get(U.depthTexture).__webglTexture);let q=U.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(T=!0);let J=et.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(J[ct])?ut=J[ct][ft]:ut=J[ct],zt=!0):tt.isWebGL2&&U.samples>0&&L.useMultisampledRTT(U)===!1?ut=et.get(U).__webglMultisampledFramebuffer:Array.isArray(J)?ut=J[ft]:ut=J,v.copy(U.viewport),w.copy(U.scissor),I=U.scissorTest}else v.copy(O).multiplyScalar(H).floor(),w.copy(G).multiplyScalar(H).floor(),I=Q;if(it.bindFramebuffer(B.FRAMEBUFFER,ut)&&tt.drawBuffers&&dt&&it.drawBuffers(U,ut),it.viewport(v),it.scissor(w),it.setScissorTest(I),zt){let Y=et.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Y.__webglTexture,ft)}else if(T){let Y=et.get(U.texture),q=ct||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.__webglTexture,ft||0,q)}P=-1},this.readRenderTargetPixels=function(U,ct,ft,dt,ut,zt,T){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=et.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&T!==void 0&&(W=W[T]),W){it.bindFramebuffer(B.FRAMEBUFFER,W);try{let Y=U.texture,q=Y.format,J=Y.type;if(q!==Wn&&Bt.convert(q)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ot=J===Vr&&(nt.has("EXT_color_buffer_half_float")||tt.isWebGL2&&nt.has("EXT_color_buffer_float"));if(J!==Ai&&Bt.convert(J)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(J===Si&&(tt.isWebGL2||nt.has("OES_texture_float")||nt.has("WEBGL_color_buffer_float")))&&!ot){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ct>=0&&ct<=U.width-dt&&ft>=0&&ft<=U.height-ut&&B.readPixels(ct,ft,dt,ut,Bt.convert(q),Bt.convert(J),zt)}finally{let Y=A!==null?et.get(A).__webglFramebuffer:null;it.bindFramebuffer(B.FRAMEBUFFER,Y)}}},this.copyFramebufferToTexture=function(U,ct,ft=0){let dt=Math.pow(2,-ft),ut=Math.floor(ct.image.width*dt),zt=Math.floor(ct.image.height*dt);L.setTexture2D(ct,0),B.copyTexSubImage2D(B.TEXTURE_2D,ft,0,0,U.x,U.y,ut,zt),it.unbindTexture()},this.copyTextureToTexture=function(U,ct,ft,dt=0){let ut=ct.image.width,zt=ct.image.height,T=Bt.convert(ft.format),W=Bt.convert(ft.type);L.setTexture2D(ft,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ft.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ft.unpackAlignment),ct.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,dt,U.x,U.y,ut,zt,T,W,ct.image.data):ct.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,dt,U.x,U.y,ct.mipmaps[0].width,ct.mipmaps[0].height,T,ct.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,dt,U.x,U.y,T,W,ct.image),dt===0&&ft.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),it.unbindTexture()},this.copyTextureToTexture3D=function(U,ct,ft,dt,ut=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let zt=U.max.x-U.min.x+1,T=U.max.y-U.min.y+1,W=U.max.z-U.min.z+1,Y=Bt.convert(dt.format),q=Bt.convert(dt.type),J;if(dt.isData3DTexture)L.setTexture3D(dt,0),J=B.TEXTURE_3D;else if(dt.isDataArrayTexture||dt.isCompressedArrayTexture)L.setTexture2DArray(dt,0),J=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,dt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,dt.unpackAlignment);let ot=B.getParameter(B.UNPACK_ROW_LENGTH),mt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Nt=B.getParameter(B.UNPACK_SKIP_PIXELS),St=B.getParameter(B.UNPACK_SKIP_ROWS),Wt=B.getParameter(B.UNPACK_SKIP_IMAGES),Vt=ft.isCompressedTexture?ft.mipmaps[ut]:ft.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,Vt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,U.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,U.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,U.min.z),ft.isDataTexture||ft.isData3DTexture?B.texSubImage3D(J,ut,ct.x,ct.y,ct.z,zt,T,W,Y,q,Vt.data):ft.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(J,ut,ct.x,ct.y,ct.z,zt,T,W,Y,Vt.data)):B.texSubImage3D(J,ut,ct.x,ct.y,ct.z,zt,T,W,Y,q,Vt),B.pixelStorei(B.UNPACK_ROW_LENGTH,ot),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Nt),B.pixelStorei(B.UNPACK_SKIP_ROWS,St),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt),ut===0&&dt.generateMipmaps&&B.generateMipmap(J),it.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?L.setTextureCube(U,0):U.isData3DTexture?L.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?L.setTexture2DArray(U,0):L.setTexture2D(U,0),it.unbindTexture()},this.resetState=function(){b=0,S=0,A=null,it.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Sh?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===Wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Je?ns:wd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ns?Je:ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$l=class extends Yr{};$l.prototype.isWebGL1Renderer=!0;var Pa=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ia=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Ze,h=Ze,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new me,ed=new me,oa=[],nd=new li,X1=new me,Dr=new Xt,Ur=new Li,Zr=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,X1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),nd.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Ur.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),ed.multiplyMatrices(i,Vs),Dr.matrixWorld=ed,Dr.raycast(t,oa);for(let o=0,a=oa.length;o<a;o++){let c=oa[o];c.instanceId=r,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ln=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},id=new V,sd=new V,rd=new me,Ml=new Wr,aa=new Li,Zl=class extends Be{constructor(t=new ae,e=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)id.fromBufferAttribute(e,s-1),sd.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=id.distanceTo(sd);t.setAttribute("lineDistance",new Gt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;rd.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new V,h=new V,u=new V,d=new V,p=this.isLineSegments?2:1,x=i.index,m=i.attributes.position;if(x!==null){let f=Math.max(0,o.start),y=Math.min(x.count,o.start+o.count);for(let _=f,M=y-1;_<M;_+=p){let b=x.getX(_),S=x.getX(_+1);if(l.fromBufferAttribute(m,b),h.fromBufferAttribute(m,S),Ml.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(d);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let _=f,M=y-1;_<M;_+=p){if(l.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),Ml.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},od=new V,ad=new V,Xn=class extends Zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)od.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+od.distanceTo(ad);t.setAttribute("lineDistance",new Gt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Rt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new V,s=[],r=[],o=[],a=new V,c=new me;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Xe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new Rt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jl=class extends Jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ca=new V,bl=new Ah,El=new Ah,Sl=new Ah,bn=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),bl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),El.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),Sl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),El.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Sl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(bl.calc(c),El.calc(c),Sl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function q1(n,t){let e=1-n;return e*e*t}function Y1(n,t){return 2*(1-n)*n*t}function $1(n,t){return n*n*t}function Br(n,t,e,i){return q1(n,t)+Y1(n,e)+$1(n,i)}function Z1(n,t){let e=1-n;return e*e*e*t}function J1(n,t){let e=1-n;return 3*e*e*n*t}function K1(n,t){return 3*(1-n)*n*n*t}function j1(n,t){return n*n*n*t}function kr(n,t,e,i,s){return Z1(n,t)+J1(n,e)+K1(n,i)+j1(n,s)}var La=class extends Dn{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends Dn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends Dn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Dn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Dn{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Dn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y),Br(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(cd(a,c.x,l.x,h.x,u.x),cd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},th=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:bn,CubicBezierCurve:La,CubicBezierCurve3:Kl,EllipseCurve:Jr,LineCurve:Da,LineCurve3:jl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Ql,SplineCurve:Na}),eh=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new th[s.type]().fromJSON(s))}return this}},Kr=class extends eh{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Da(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ua(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new La(this.currentPoint.clone(),new Rt(t,e),new Rt(i,s),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Na(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Jr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nh=class n extends ae{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new V,d=new Rt,p=new V,x=new V,g=new V,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(x)}for(let y=0;y<=e;y++){let _=i+y*h*s,M=Math.sin(_),b=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let A=c[3*S+0]*M,P=c[3*S+1],E=c[3*S+0]*b;l.push(A,P,E)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,b=M,S=M+t.length,A=M+t.length+1,P=M+1;r.push(b,S,P),r.push(A,P,S)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},jr=class n extends nh{constructor(t=1,e=1,i=4,s=8){let r=new Kr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},za=class n extends ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new V,h=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fn=class n extends ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=i/2,f=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function y(){let M=new V,b=new V,S=0,A=(e-t)/i;for(let P=0;P<=r;P++){let E=[],v=P/r,w=v*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,R=N*c+a,D=Math.sin(R),z=Math.cos(R);b.x=w*D,b.y=-v*i+m,b.z=w*z,u.push(b.x,b.y,b.z),M.set(D,A,z).normalize(),d.push(M.x,M.y,M.z),p.push(N,1-v),E.push(x++)}g.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let v=g[E][P],w=g[E+1][P],I=g[E+1][P+1],N=g[E][P+1];h.push(v,w,N),h.push(w,I,N),S+=6}l.addGroup(f,S,0),f+=S}function _(M){let b=x,S=new Rt,A=new V,P=0,E=M===!0?t:e,v=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),x++;let w=x;for(let I=0;I<=s;I++){let R=I/s*c+a,D=Math.cos(R),z=Math.sin(R);A.x=E*z,A.y=m*v,A.z=E*D,u.push(A.x,A.y,A.z),d.push(0,v,0),S.x=D*.5+.5,S.y=z*.5*v+.5,p.push(S.x,S.y),x++}for(let I=0;I<s;I++){let N=b+I,R=w+I;M===!0?h.push(R,R+1,N):h.push(R+1,R,N),P+=3}l.addGroup(f,P,M===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class n extends fn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ih=class n extends ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new V,M=new V,b=new V;for(let S=0;S<e.length;S+=3)p(e[S+0],_),p(e[S+1],M),p(e[S+2],b),c(_,M,b,y)}function c(y,_,M,b){let S=b+1,A=[];for(let P=0;P<=S;P++){A[P]=[];let E=y.clone().lerp(M,P/S),v=_.clone().lerp(M,P/S),w=S-P;for(let I=0;I<=w;I++)I===0&&P===S?A[P][I]=E:A[P][I]=E.clone().lerp(v,I/w)}for(let P=0;P<S;P++)for(let E=0;E<2*(S-P)-1;E++){let v=Math.floor(E/2);E%2===0?(d(A[P][v+1]),d(A[P+1][v]),d(A[P][v])):(d(A[P][v+1]),d(A[P+1][v+1]),d(A[P+1][v]))}}function l(y){let _=new V;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new V;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,b=f(y)/Math.PI+.5;o.push(M,1-b)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],b=o[y+4],S=Math.max(_,M,b),A=Math.min(_,M,b);S>.9&&A<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function x(){let y=new V,_=new V,M=new V,b=new V,S=new Rt,A=new Rt,P=new Rt;for(let E=0,v=0;E<r.length;E+=9,v+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),S.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),b.copy(y).add(_).add(M).divideScalar(3);let w=m(b);g(S,v+0,y,w),g(A,v+2,_,w),g(P,v+4,M,w)}}function g(y,_,M,b){b<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Un=class extends Kr{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}},Q1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Od(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(i&&(r=sM(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let x=e;x<s;x+=e)u=n[x],d=n[x+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Qr(r,o,e,a,c,p,0),o}};function Od(n,t,e,i,s){let r,o;if(s===mM(n,t,e,i)>0)for(r=t;r<e;r+=i)o=ld(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=ld(r,n[r],n[r+1],o);return o&&qa(o,o.next)&&(eo(o),o=o.next),o}function ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qa(e,e.next)||Te(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&lM(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?eM(n,i,s,r):tM(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),eo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=nM(ss(n),t,e),Qr(n,t,e,i,s,r,2)):o===2&&iM(n,t,e,i,s,r):Qr(ss(n),t,e,i,s,r,1);break}}}function tM(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&Ys(s,a,r,c,o,l,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function eM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,g=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=sh(p,x,t,e,i),y=sh(g,m,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=f&&M&&M.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Ys(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=g&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Ys(a,h,c,u,l,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Ys(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=g&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Ys(a,h,c,u,l,d,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nM(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!qa(s,r)&&Fd(s,i,i.next,r)&&to(s,r)&&to(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),eo(i),eo(i.next),i=n=r),i=i.next}while(i!==n);return ss(i)}function iM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fM(o,a)){let c=Bd(o,a);o=ss(o,o.next),c=ss(c,c.next),Qr(o,t,e,i,s,r,0),Qr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sM(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Od(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(uM(l));for(s.sort(rM),r=0;r<s.length;r++)e=oM(s[r],e);return e}function rM(n,t){return n.x-t.x}function oM(n,t){let e=aM(n,t);if(!e)return t;let i=Bd(e,n);return ss(i,i.next),ss(e,e.next)}function aM(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ys(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),to(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&cM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function cM(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function lM(n,t,e,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hM(s)}function hM(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ys(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function fM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!dM(n,t)&&(to(n,t)&&to(t,n)&&pM(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||qa(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qa(n,t){return n.x===t.x&&n.y===t.y}function Fd(n,t,e,i){let s=ha(Te(n,t,e)),r=ha(Te(n,t,i)),o=ha(Te(e,i,n)),a=ha(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&la(n,e,t)||r===0&&la(n,i,t)||o===0&&la(e,n,i)||a===0&&la(e,t,i))}function la(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ha(n){return n>0?1:n<0?-1:0}function dM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function to(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function pM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bd(n,t){let e=new rh(n.i,n.x,n.y),i=new rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ld(n,t,e,i){let s=new rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ri=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];hd(t),ud(i,t);let o=t.length;e.forEach(hd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ud(i,e[c]);let a=Q1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ud(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var rs=class n extends ae{constructor(t=new Un([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gM,_,M=!1,b,S,A,P;f&&(_=f.getSpacedPoints(h),M=!0,d=!1,b=f.computeFrenetFrames(h,!1),S=new V,A=new V,P=new V),d||(m=0,p=0,x=0,g=0);let E=a.extractPoints(l),v=E.shape,w=E.holes;if(!Ri.isClockWise(v)){v=v.reverse();for(let B=0,xt=w.length;B<xt;B++){let nt=w[B];Ri.isClockWise(nt)&&(w[B]=nt.reverse())}}let N=Ri.triangulateShape(v,w),R=v;for(let B=0,xt=w.length;B<xt;B++){let nt=w[B];v=v.concat(nt)}function D(B,xt,nt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(xt,nt)}let z=v.length,H=N.length;function k(B,xt,nt){let tt,it,Mt,et=B.x-xt.x,L=B.y-xt.y,C=nt.x-B.x,K=nt.y-B.y,yt=et*et+L*L,gt=et*K-L*C;if(Math.abs(gt)>Number.EPSILON){let vt=Math.sqrt(yt),Ut=Math.sqrt(C*C+K*K),It=xt.x-L/vt,Ot=xt.y+et/vt,Ht=nt.x-K/Ut,te=nt.y+C/Ut,bt=((Ht-It)*K-(te-Ot)*C)/(et*K-L*C);tt=It+et*bt-B.x,it=Ot+L*bt-B.y;let ce=tt*tt+it*it;if(ce<=2)return new Rt(tt,it);Mt=Math.sqrt(ce/2)}else{let vt=!1;et>Number.EPSILON?C>Number.EPSILON&&(vt=!0):et<-Number.EPSILON?C<-Number.EPSILON&&(vt=!0):Math.sign(L)===Math.sign(K)&&(vt=!0),vt?(tt=-L,it=et,Mt=Math.sqrt(yt)):(tt=et,it=L,Mt=Math.sqrt(yt/2))}return new Rt(tt/Mt,it/Mt)}let F=[];for(let B=0,xt=R.length,nt=xt-1,tt=B+1;B<xt;B++,nt++,tt++)nt===xt&&(nt=0),tt===xt&&(tt=0),F[B]=k(R[B],R[nt],R[tt]);let O=[],G,Q=F.concat();for(let B=0,xt=w.length;B<xt;B++){let nt=w[B];G=[];for(let tt=0,it=nt.length,Mt=it-1,et=tt+1;tt<it;tt++,Mt++,et++)Mt===it&&(Mt=0),et===it&&(et=0),G[tt]=k(nt[tt],nt[Mt],nt[et]);O.push(G),Q=Q.concat(G)}for(let B=0;B<m;B++){let xt=B/m,nt=p*Math.cos(xt*Math.PI/2),tt=x*Math.sin(xt*Math.PI/2)+g;for(let it=0,Mt=R.length;it<Mt;it++){let et=D(R[it],F[it],tt);st(et.x,et.y,-nt)}for(let it=0,Mt=w.length;it<Mt;it++){let et=w[it];G=O[it];for(let L=0,C=et.length;L<C;L++){let K=D(et[L],G[L],tt);st(K.x,K.y,-nt)}}}let X=x+g;for(let B=0;B<z;B++){let xt=d?D(v[B],Q[B],X):v[B];M?(A.copy(b.normals[0]).multiplyScalar(xt.x),S.copy(b.binormals[0]).multiplyScalar(xt.y),P.copy(_[0]).add(A).add(S),st(P.x,P.y,P.z)):st(xt.x,xt.y,0)}for(let B=1;B<=h;B++)for(let xt=0;xt<z;xt++){let nt=d?D(v[xt],Q[xt],X):v[xt];M?(A.copy(b.normals[B]).multiplyScalar(nt.x),S.copy(b.binormals[B]).multiplyScalar(nt.y),P.copy(_[B]).add(A).add(S),st(P.x,P.y,P.z)):st(nt.x,nt.y,u/h*B)}for(let B=m-1;B>=0;B--){let xt=B/m,nt=p*Math.cos(xt*Math.PI/2),tt=x*Math.sin(xt*Math.PI/2)+g;for(let it=0,Mt=R.length;it<Mt;it++){let et=D(R[it],F[it],tt);st(et.x,et.y,u+nt)}for(let it=0,Mt=w.length;it<Mt;it++){let et=w[it];G=O[it];for(let L=0,C=et.length;L<C;L++){let K=D(et[L],G[L],tt);M?st(K.x,K.y+_[h-1].y,_[h-1].x+nt):st(K.x,K.y,u+nt)}}}j(),at();function j(){let B=s.length/3;if(d){let xt=0,nt=z*xt;for(let tt=0;tt<H;tt++){let it=N[tt];rt(it[2]+nt,it[1]+nt,it[0]+nt)}xt=h+m*2,nt=z*xt;for(let tt=0;tt<H;tt++){let it=N[tt];rt(it[0]+nt,it[1]+nt,it[2]+nt)}}else{for(let xt=0;xt<H;xt++){let nt=N[xt];rt(nt[2],nt[1],nt[0])}for(let xt=0;xt<H;xt++){let nt=N[xt];rt(nt[0]+z*h,nt[1]+z*h,nt[2]+z*h)}}i.addGroup(B,s.length/3-B,0)}function at(){let B=s.length/3,xt=0;$(R,xt),xt+=R.length;for(let nt=0,tt=w.length;nt<tt;nt++){let it=w[nt];$(it,xt),xt+=it.length}i.addGroup(B,s.length/3-B,1)}function $(B,xt){let nt=B.length;for(;--nt>=0;){let tt=nt,it=nt-1;it<0&&(it=B.length-1);for(let Mt=0,et=h+m*2;Mt<et;Mt++){let L=z*Mt,C=z*(Mt+1),K=xt+tt+L,yt=xt+it+L,gt=xt+it+C,vt=xt+tt+C;lt(K,yt,gt,vt)}}}function st(B,xt,nt){c.push(B),c.push(xt),c.push(nt)}function rt(B,xt,nt){pt(B),pt(xt),pt(nt);let tt=s.length/3,it=y.generateTopUV(i,s,tt-3,tt-2,tt-1);Et(it[0]),Et(it[1]),Et(it[2])}function lt(B,xt,nt,tt){pt(B),pt(xt),pt(tt),pt(xt),pt(nt),pt(tt);let it=s.length/3,Mt=y.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);Et(Mt[0]),Et(Mt[1]),Et(Mt[3]),Et(Mt[1]),Et(Mt[2]),Et(Mt[3])}function pt(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function Et(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new th[s.type]().fromJSON(s)),new n(i,t.options)}},gM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Rt(r,o),new Rt(a,c),new Rt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Rt(o,1-c),new Rt(l,1-u),new Rt(d,1-x),new Rt(g,1-f)]:[new Rt(a,1-c),new Rt(h,1-u),new Rt(p,1-x),new Rt(m,1-f)]}};function xM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ui=class n extends ih{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var no=class n extends ae{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new V,x=new Rt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let y=f+m,_=y,M=y+i+1,b=y+i+2,S=y+1;a.push(_,M,S),a.push(M,b,S)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Oa=class n extends ae{constructor(t=new Un([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,x=d.holes;Ri.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=x.length;m<f;m++){let y=x[m];Ri.isClockWise(y)===!0&&(x[m]=y.reverse())}let g=Ri.triangulateShape(p,x);for(let m=0,f=x.length;m<f;m++){let y=x[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,f=g.length;m<f;m++){let y=g[m],_=y[0]+u,M=y[1]+u,b=y[2]+u;i.push(_,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _M(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function _M(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var dn=class n extends ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,d=new V,p=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){let y=[],_=f/i,M=0;f===0&&o===0?M=.5/e:f===i&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(S+M,1-_),y.push(l++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){let _=h[f][y+1],M=h[f][y],b=h[f+1][y],S=h[f+1][y+1];(f!==0||o>0)&&p.push(_,M,S),(f!==i-1||c<Math.PI)&&p.push(M,b,S)}this.setIndex(p),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fa=class n extends ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,d=new V;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,y=(s+1)*p+x;o.push(g,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Re=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Td,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ua(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var sr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends sr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:r=t,a=2*e-i;break;case df:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ff:o=t,c=2*i-e;break;case df:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-p)*m+(1.5+p)*g+.5*x,M=p*m-p*g;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+y*o[l+b]+_*o[c+b]+M*o[u+b];return r}},ah=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ch=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&yM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=da;var os=class extends qn{};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=fa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends qn{};lh.prototype.ValueTypeName="color";var hh=class extends qn{};hh.prototype.ValueTypeName="number";var uh=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},io=class extends qn{InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.DefaultInterpolation=da;io.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends qn{};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=fa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends qn{};fh.prototype.ValueTypeName="vector";var dh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},vM=new dh,ph=class{constructor(t){this.manager=t!==void 0?t:vM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ka=class extends Ba{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wl=new me,fd=new V,dd=new V,mh=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gh=class extends mh{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rh="\\[\\]\\.:\\/",MM=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",bM="[^"+Rh.replace("\\.","")+"]",EM=/((?:WC+[\/:])*)/.source.replace("WC",Ch),SM=/(WCOD+)?/.source.replace("WCOD",bM),wM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),TM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),AM=new RegExp("^"+EM+SM+wM+TM+"$"),RM=["material","materials","bones","map"],xh=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(MM,"")}static parseTrackName(t){let e=AM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);RM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=xh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $E=new Float32Array(1);var Va=class{constructor(t,e,i=0,s=1/0){this.ray=new Wr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return _h(t,this,i,e),i.sort(pd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,i,e);return i.sort(pd),i}};function pd(n,t){return n.distance-t.distance}function _h(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)_h(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);var so=new V;function Nn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;so.copy(t),so[i]=0,so.normalize();let l=.5*o/(o+a),h=1-so.angleTo(n)/c;return Math.sign(so[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ya=class extends an{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,c=new V,l=new V(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new V,g=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[f+0]=Nn(x,c,"z","y",r,i),d[f+1]=1-Nn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[f+0]=1-Nn(x,c,"z","y",r,i),d[f+1]=1-Nn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[f+0]=1-Nn(x,c,"x","z",r,t),d[f+1]=Nn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[f+0]=1-Nn(x,c,"x","z",r,t),d[f+1]=1-Nn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[f+0]=1-Nn(x,c,"x","y",r,t),d[f+1]=1-Nn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[f+0]=Nn(x,c,"x","y",r,t),d[f+1]=1-Nn(x,c,"y","x",r,e);break}}};function Ph(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ae,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=kd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][d]);let x=kd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function kd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new Ae(o,e,i);return s!==void 0&&(c.gpuType=s),c}function Hd(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){let M=a[y],b=n.attributes[M];c[M]=new Ae(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let S=n.morphAttributes[M];S&&(l[M]=new Ae(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized))}let p=t*.5,x=Math.log10(1/t),g=Math.pow(10,x),m=p*g;for(let y=0;y<r;y++){let _=i?i.getX(y):y,M="";for(let b=0,S=a.length;b<S;b++){let A=a[b],P=n.getAttribute(A),E=P.itemSize;for(let v=0;v<E;v++)M+=`${~~(P[u[v]](_)*g+m)},`}if(M in e)h.push(e[M]);else{for(let b=0,S=a.length;b<S;b++){let A=a[b],P=n.getAttribute(A),E=n.morphAttributes[A],v=P.itemSize,w=c[A],I=l[A];for(let N=0;N<v;N++){let R=u[N],D=d[N];if(w[D](o,P[R](_)),E)for(let z=0,H=E.length;z<H;z++)I[z][D](o,E[z][R](_))}}e[M]=o,h.push(o),o++}}let f=n.clone();for(let y in n.attributes){let _=c[y];if(f.setAttribute(y,new Ae(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in l)for(let M=0;M<l[y].length;M++){let b=l[y][M];f.morphAttributes[y][M]=new Ae(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return f.setIndex(h),f}var Vd=new Map;function Ie(n,t={}){let e=`${n}|${t.emissive??""}|${t.rough??""}`,i=Vd.get(e);return i||(i=new Re({color:n,roughness:t.rough??.85,metalness:0}),t.emissive&&(i.emissive.set(t.emissive),i.emissiveIntensity=.6),Vd.set(e,i)),i}function Ih(n,t,e,i,s,r){return t.position.set(e,i+r/2,s),t.castShadow=!0,t.receiveShadow=!0,n.add(t),t}function de(n,t,e,i,s,r=0,o=0,a=0){return Ih(n,new Xt(new an(t,e,i),Ie(s)),r,o,a,e)}function zn(n,t,e,i,s,r=0,o=0,a=0,c=.08){let l=new Ya(t,e,i,2,Math.min(c,t/2,e/2,i/2));return Ih(n,new Xt(l,Ie(s)),r,o,a,e)}function pn(n,t,e,i,s,r=0,o=0,a=0,c=12){return Ih(n,new Xt(new fn(t,e,i,c),Ie(s)),r,o,a,i)}function Ke(n){n.updateMatrixWorld(!0);let t=new me().copy(n.matrixWorld).invert(),e=new Map,i=[];n.traverse(r=>{if(r===n)return;let o=r;if(!o.isMesh||r.userData.dynamic||Array.isArray(o.material)||CM(r,n))return;let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.applyMatrix4(new me().multiplyMatrices(t,o.matrixWorld));let c=e.get(o.material)??[];c.push(a),e.set(o.material,c),i.push(r)});for(let r of i)r.removeFromParent(),r.geometry.dispose();for(let[r,o]of e){let a=Ph(o,!1);if(o.forEach(l=>l.dispose()),!a)continue;let c=new Xt(a,r);c.castShadow=!0,c.receiveShadow=!0,n.add(c)}let s=[];return n.traverse(r=>{r!==n&&!r.isMesh&&r.children.length===0&&!r.userData.dynamic&&s.push(r)}),s.forEach(r=>r.removeFromParent()),n}function CM(n,t){for(let e=n.parent;e&&e!==t;e=e.parent)if(e.userData.dynamic)return!0;return!1}var PM=new Re({vertexColors:!0,roughness:.85,metalness:0});function Gd(n,t=()=>!1){let e=n.children.filter(r=>r.isMesh&&!t(r));if(e.length<2)return;let i=e.map(r=>{r.updateMatrix();let o=(r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone()).applyMatrix4(r.matrix);for(let h of Object.keys(o.attributes))["position","normal"].includes(h)||o.deleteAttribute(h);let a=r.material.color,c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l.set([a.r,a.g,a.b],h*3);return o.setAttribute("color",new Ae(l,3)),o}),s=Ph(i,!1);i.forEach(r=>r.dispose()),s&&(e.forEach(r=>r.removeFromParent()),n.add(new Xt(s,PM)))}var IM=new za(1,20).rotateX(-Math.PI/2),LM=new nn({color:"#1e2a33",transparent:!0,opacity:.22,depthWrite:!1});function Lh(n,t=n){let e=new Xt(IM,LM);return e.scale.set(n,1,t),e.position.y=.012,e.renderOrder=1,e}function mn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ui(n,t,e,i=3){let s=new ae;return s.setAttribute("position",new Gt(n,3)),s.setAttribute("color",new Gt(t,i)),s.setIndex(e),s.computeVertexNormals(),s}var ht=({x:n,z:t})=>`${n},${t}`,or=n=>[...n],ro=n=>[...n];function Yn(n){return n.map(([t,e],i)=>{let s=n[Math.max(0,i-1)],r=n[Math.min(n.length-1,i+1)],o=Math.hypot(r[0]-s[0],r[1]-s[1])||1;return{x:t,z:e,dx:(r[0]-s[0])/o,dz:(r[1]-s[1])/o}})}function ar({points:n}){let t=(e,i)=>{let s=Math.hypot(i[0]-e[0],i[1]-e[1])||1;return[(i[0]-e[0])/s,(i[1]-e[1])/s]};return[[n[0],t(n[1],n[0])],[n.at(-1),t(n.at(-2),n.at(-1))]]}var fi=()=>new Map,Wd=n=>n;var wt=1,Jt=2,Ni=["dirt","stone","asphalt"],di=({x:n,z:t})=>({x:Math.floor(n),z:Math.floor(t)}),pi=(n,t)=>n&&t&&n.x===t.x&&n.z===t.z,DM=[wt,Jt],cr=(n,t)=>t===wt?n.x:n.z,oo=(n,t)=>t===wt?n.z:n.x,Nh=(n,t,e)=>n===wt?{x:t,z:e}:{x:e,z:t},ao=(n,t,e,i)=>n.get(ht(Nh(t,e,i)));function Ye(n,t,e){let i=cr(t,e),s=oo(t,e),r=s;for(;(ao(n,e,i,s-1)?.axes??0)&e;)s--;for(;(ao(n,e,i,r+1)?.axes??0)&e;)r++;let o=Array.from({length:r-s+1},(a,c)=>ao(n,e,i,s+c));return{id:`${e}:${i}:${s}`,axis:e,t:i,lo:s,hi:r,cells:o,width:o.length,material:o[Math.floor((o.length-1)/2)].material,junction:o.some(a=>a.axes===(wt|Jt))}}function $a(n,t,e,i,s,r=wt){let o=Math.abs(e.x-t.x),a=Math.abs(e.z-t.z),c=o+a?o>=a?wt:Jt:r,l=oo(t,c),h=cr(t,c),u=cr(e,c),d=Array.from({length:Math.abs(u-h)+1},(g,m)=>Nh(c,h+m*Math.sign(u-h),l)),p=new Map(n),x=1;for(let g of d){let m=ht(g);if(i==="erase"){p.delete(m);continue}let f=s(g);if(f)return{roads:n,cells:d,error:f};let y=n.get(m);p.set(m,{...g,material:y?.material??i,axes:(y?.axes??0)|c})}if(i!=="erase")for(let g of d){let m=Ye(p,g,c);if(x=Math.max(x,m.width),x>4)return{roads:n,cells:d,error:"\u0110\u01B0\u1EDDng r\u1ED9ng t\u1ED1i \u0111a 4 \xF4."}}return{roads:p,cells:d,width:x,error:""}}function hs(n){let t=new Map;for(let e of DM){let i=[...n.values()].filter(s=>s.axes&e).sort((s,r)=>cr(s,e)-cr(r,e)||oo(s,e)-oo(r,e));for(let s of i){if((ao(n,e,cr(s,e),oo(s,e)-1)?.axes??0)&e)continue;let r=Ye(n,s,e);t.set(r.id,r)}}return[...t.values()]}function Dh(n,t,e){let i=new Map,s=t.t+e;for(let r=t.lo;r<=t.hi;r++){let o=ao(n,t.axis,s,r);if(!(o?.axes&t.axis))continue;let a=Ye(n,o,t.axis);i.set(a.id,a)}return[...i.values()]}function zh(n,t){let e=n.get(ht(t));if(!e)return[];let i=e.roadCurveId&&fi(n).get(e.roadCurveId);if(i)return i.cells.map(o=>n.get(o));if(e.curveOnly)return[];if(e.axes===(wt|Jt))return[];let s=Ye(n,e,e.axes);if(s.junction)return s.cells.filter(o=>o.axes===s.axis);let r=[...s.cells];for(let o of[-1,1]){let a=s;for(;;){let c=Dh(n,a,o);if(c.length!==1||c[0].junction||c[0].material!==s.material)break;[a]=c,r.push(...a.cells)}}return r}function lr(n,t,e){let i=new Map(n);for(let s of t){let r=ht(s),o=i.get(r);o&&i.set(r,{...o,material:e})}return i}function Uh(n,t){if(t==="walk")return[n.width===1?.36:n.width/2-.16];if(t==="motorcycle"){if(n.width===1)return[.12];if(n.width===3)return[1]}return n.width===1?[]:n.width===4&&n.material==="asphalt"?[.32,.91]:[n.width===2?.29:.39]}function lo(n){let t=new Map([...n].filter(([,i])=>i.axes===(wt|Jt))),e=new Map;for(let[i,s]of t){let r=[s];t.delete(i);for(let o of r){e.set(ht(o),i);for(let[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=ht({x:o.x+a,z:o.z+c}),h=t.get(l);h&&(r.push(h),t.delete(l))}}}return e}function Oh(n,t=lo(n)){let e=new Map,i=[{x:1,z:0},{x:-1,z:0},{x:0,z:1},{x:0,z:-1}];for(let[s,r]of t){e.has(r)||e.set(r,{cells:[],directions:new Set});let o=e.get(r),a=n.get(s);o.cells.push(a);for(let c of i){let l=ht({x:a.x+c.x,z:a.z+c.z}),h=n.get(l),u=c.x?wt:Jt;t.get(l)!==r&&h?.axes&u&&o.directions.add(c)}}return[...e].map(([s,r])=>({id:s,cells:r.cells,directions:[...r.directions]}))}function co(n,t=lo(n),e=!1){let i=new Map;for(let{id:s,cells:r,directions:o}of Oh(n,t)){if(o.length<3||r.some(g=>g.bridgeId||g.approachBridgeId||g.roadCurveId||!e&&g.junctionStyle==="crossing"))continue;let a=Math.min(...r.map(g=>g.x)),c=Math.max(...r.map(g=>g.x))+1,l=Math.min(...r.map(g=>g.z)),h=Math.max(...r.map(g=>g.z))+1,u=c-a,d=h-l;if(Math.min(u,d)<2||r.length!==u*d||o.some(({x:g,z:m})=>r.some(f=>{let y=ht({x:f.x+g,z:f.z+m}),_=n.get(y),M=g?wt:Jt;return t.get(y)!==s&&_?.axes&M&&Ye(n,_,M).width<2})))continue;let x=Math.min(u,d)/2;i.set(s,{id:s,x:(a+c)/2,z:(l+h)/2,radius:x,material:r[0].material,width:Math.min(u,d),cells:r})}return i}function Xd(n,t,e){let i=new Set(e.map(ht)),s=co(n,void 0,!0),r=[...co(t,void 0,!0).values()].filter(o=>{if(!o.cells.some(c=>i.has(ht(c))))return!1;let a=s.get(o.id);return!a||o.cells.length!==a.cells.length||o.cells.some(c=>n.get(ht(c))?.axes!==c.axes)});return r.length?["roundabout","crossing"].map(o=>{let a=new Map(t);for(let{cells:c}of r)for(let l of c)a.set(ht(l),{...l,junctionStyle:o});return{style:o,roads:a}}):[]}function UM(n,t){for(let e of t.values()){let i=[...n.values()].filter(o=>o.junction===e.id);if(!i.length)continue;let s=Array.from({length:16},(o,a)=>{let c=a/16*Math.PI*2;return{...i[0],id:`roundabout:${e.id}:${a}`,signal:void 0,links:[],x:e.x+Math.cos(c)*e.radius*.68,z:e.z-Math.sin(c)*e.radius*.68}}),r=o=>s.reduce((a,c)=>Math.hypot(o.x-c.x,o.z-c.z)<Math.hypot(o.x-a.x,o.z-a.z)?c:a);for(let[o,a]of s.entries())a.links.push({id:s[(o+1)%s.length].id,crossing:!0});for(let o of n.values()){if(o.junction===e.id){for(let a of o.links){let c=n.get(a.id);if(c.junction===e.id)continue;let l=r(c);l.links.some(h=>h.id===c.id)||l.links.push({id:c.id,crossing:!0})}continue}o.links.some(a=>n.get(a.id)?.junction===e.id)&&(o.links=o.links.filter(a=>n.get(a.id)?.junction!==e.id),o.links.push({id:r(o).id,crossing:!0}),o.roundaboutEntry=!0)}for(let o of i)n.delete(o.id);for(let o of s)n.set(o.id,o)}}function NM(n,t,e,i){for(let s of fi(n).values()){let r=[...t.values()].filter(u=>u.section.cells.every(d=>d.roadCurveId===s.id));if(!r.length&&!s.continuous)continue;let o=new Set(r.map(u=>u.id)),a={...r[0]?.section,id:s.id,width:s.width,material:s.material,junction:!1,cells:s.cells.map(u=>n.get(u))},c=Yn(s.points),l=[];for(let u of[-1,1])for(let[d,p]of Uh(a,e).entries()){let x=(u===1?c:[...c].reverse()).map(({x:g,z:m,dx:f,dz:y},_)=>({id:`${s.id}:${u}:${d}:${_}`,section:a,index:d,direction:u,links:[],x:g-y*p*u,z:m+f*p*u}));for(let g=0;g<x.length-1;g++)x[g].links.push({id:x[g+1].id,crossing:!1});l.push(x)}if(!l.length)continue;let h=(u,d)=>l.map(x=>d?x.at(-1):x[0]).reduce((x,g)=>Math.hypot(u.x-g.x,u.z-g.z)<Math.hypot(u.x-x.x,u.z-x.z)?g:x);for(let u of t.values())if(o.has(u.id))for(let d of u.links){if(o.has(d.id))continue;let p=h(t.get(d.id),!0);p.links.some(x=>x.id===d.id)||p.links.push(d)}else u.links.some(d=>o.has(d.id))&&(u.links=u.links.filter(d=>!o.has(d.id)),u.links.push({id:h(u,!1).id,crossing:!1}));if(s.continuous){let u=new Set;for(let x of s.cells){let{x:g,z:m}=n.get(x);for(let[f,y]of[[1,0],[-1,0],[0,1],[0,-1]])u.add(ht({x:g+f,z:m+y}))}let d=[...t.values()].filter(x=>!o.has(x.id)&&!x.section.junction&&x.section.cells.some(g=>u.has(ht(g))&&!g.bridgeId&&!g.approachBridgeId)),p=ar(s);for(let x of l){let g=x[0],m=x.at(-1);for(let[f,y,_]of[[g,g.direction===1?0:1,!1],[m,g.direction===1?1:0,!0]]){let[[M,b],[S,A]]=p[y],P,E=1.85;for(let v of d){let w=Math.hypot(v.x-f.x,v.z-f.z),I=(v.x-M)*S+(v.z-b)*A,N=v.direction*(v.section.axis===wt?S:A),R=i?Math.abs(i(v.x,v.z)-i(f.x,f.z)):0;w>=E||I<-.05||R>w*.27+.05||(_?N<.65:N>-.65)||(P=v,E=w)}P&&_&&f.links.push({id:P.id,crossing:!1}),P&&!_&&P.links.push({id:f.id,crossing:!1})}}}for(let u of l){let d=u.at(-1);!d.links.length&&e==="walk"&&d.links.push({id:h(d,!1).id,crossing:!0});for(let p of u)t.set(p.id,p)}for(let u of o)t.delete(u)}}function Za(n,t,e){let i=hs(n),s=lo(n),r=new Map,o=new Map,a=new Map;for(let l of i){let h=[],u=l.cells.map(p=>s.get(ht(p))).find(Boolean),d=Uh(l,t);for(let p of[-1,1])for(let[x,g]of d.entries()){let m=l.cells[0].taper,y=(m?(m.startCenter+m.endCenter)/2:(l.lo+l.hi+1)/2)+g*p*(l.axis===wt?1:-1),_=`${l.id}:${p}:${x}`,M={...Nh(l.axis,l.t+.5,y),id:_,section:l,direction:p,index:x,junction:u,links:[]};a.set(_,M),h.push(M)}r.set(l.id,h);for(let p of l.cells)o.has(ht(p))||o.set(ht(p),[]),o.get(ht(p)).push(l)}function c(l,h,u=!1){!h||l.links.some(d=>d.id===h.id)||l.links.push({id:h.id,crossing:u})}for(let l of a.values()){let{section:h,direction:u,index:d}=l;for(let p of Dh(n,h,u)){let x=r.get(p.id)?.filter(g=>g.direction===u)??[];if(c(l,x[Math.min(d,x.length-1)]),d===0)for(let g of x.slice(Uh(h,t).length))c(l,g)}for(let p of h.cells)if(p.axes===(wt|Jt)){for(let x of o.get(ht(p)))if(x.axis!==h.axis)for(let g of r.get(x.id))g.index!==0||!Dh(n,x,g.direction).length||c(l,g,!0)}}return NM(n,a,t,e),(t==="car"||t==="motorcycle")&&UM(a,co(n,s)),a}var En={x:9,z:-13.2,height:4.7},us=([n,t])=>new V(En.x+(n+t)/Math.SQRT2,0,En.z+(t-n)/Math.SQRT2),qd=(n,t)=>(n-En.x-t+En.z)/Math.SQRT2,Yd=(n,t)=>(n-En.x+t-En.z)/Math.SQRT2,zM=new V(8,0,-5.85),Fh=new bn([zM,new V(8.01,0,-6.55),new V(8.44,0,-7.26),new V(9.2,0,-7.58),new V(10.24,0,-7.38),...[[-2.31,6.56],[-.82,7.97],[1.03,9.3],[3.34,9.5],[5.21,8.89],[5.89,7.77],[5.38,6.59],[4.12,6.18],[2.41,6.2],[.71,6.09],[-.29,5.57],[-.44,4.84],[-.06,3.56],[.04,2.09],[.09,.66]].map(us)]),OM=Fh.getLength(),$d=OM,Ja=1.94,FM=.37,BM=En.height,$n=Array.from({length:125},(n,t)=>{let e=t/124,i=Fh.getPointAt(e),s=Fh.getTangentAt(e),r=Math.min(1,(e-.032*Math.sin(Math.PI*2*e))/.997);return{x:i.x,z:i.z,y:kt.lerp(FM,BM,r),dx:s.x,dz:s.z}});function Sn(n,t,e=$n){if(n<5||n>23||t<-18||t>-3.9)return null;let i=5,s=0,r=0;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=c.x-a.x,h=c.z-a.z,u=kt.clamp(((n-a.x)*l+(t-a.z)*h)/(l*l+h*h),0,1),d=(n-a.x-u*l)**2+(t-a.z-u*h)**2;d>=i||(i=d,s=kt.lerp(a.y,c.y,u),r=(o-1+u)/(e.length-1))}return i<5?{distance:Math.sqrt(i),height:s,progress:r}:null}var ho=n=>{let t=n.get("7,-6"),e=n.get("8,-6");return t?.axes&Jt&&e?.axes&Jt?t.material:null};function Ka(n,t,e,i=$n){let s=ho(t);if(!s)return;let r=[...n.values()].filter(g=>g.section.axis===Jt&&g.section.t===-6&&g.section.width>=2&&g.section.cells.some(m=>ht(m)==="7,-6")&&g.index===0),o=r.find(g=>g.direction===-1),a=r.find(g=>g.direction===1);if(!o||!a)return;let c=e==="walk"?.74:.31,l=g=>i.filter((m,f)=>f%3===0||f===i.length-1).map((m,f)=>({x:m.x-m.dz*c*g,z:m.z+m.dx*c*g,id:`hill:${g}:${f}`,section:{id:`hill:${f}`,width:2,material:s,junction:!1},direction:g,index:0,links:[]})),h=l(1),u=l(-1).reverse(),d=i.at(-1),p={...h.at(-1),id:"hill:turn",links:[],x:d.x+d.dx*.37,z:d.z+d.dz*.37},x=[o,...h,p,...u,a];for(let g=1;g<x.length;g++)n.set(x[g].id,x[g]),x[g-1].links.push({id:x[g].id,crossing:!1})}var wn=kt.smoothstep;function Zd(n,t,e){let i=kt.lerp,s=(l,h,u)=>wn(l,h-.36,h)*(1-wn(l,u,u+.36));if(n<-7.36||n>-.64||t<-8.85||t>1.42)return e;let r=.41+.66*kt.clamp((-t-1)/5,0,1),o=i(e,r,s(n,-3,-1)*wn(t,-8.85,-7)*(1-wn(t,1,1.42))),a=1.07+.56*kt.clamp((-n-3)/4,0,1);o=i(o,a,s(n,-7,-1)*wn(t,-8.85,-7)*(1-wn(t,-5,-4.64)));let c=i(a,1.64,wn(t,-5,-4));return i(o,c,s(n,-7,-5)*wn(t,-6.45,-5.75)*(1-wn(t,-4,-3.64)))}function Jd(n,t){return wn(n,-6.85,-5.25)*(1-wn(n,-.9,.45))*wn(t,-10.82,-9.14)*(1-wn(t,-5.12,-4.02))}function Bh(n,t){let e=new bn(n.map(i=>new V(...i)));return Array.from({length:t},(i,s)=>{let r=s/(t-1),o=e.getPointAt(r),a=e.getTangentAt(r),c=Math.hypot(a.x,a.z);return{x:o.x,y:o.y,z:o.z,dx:a.x/c,dz:a.z/c}})}var ja=Bh([[-5.52,.47,-12.53],[-6.25,.48,-12.74],[-7.37,.54,-12.37],[-8.24,.56,-11.72],[-8.94,.47,-10.44],[-9.37,.33,-9.02],[-10.07,.12,-7.65],[-10.55,-.15,-6.58],[-11.15,-.4,-5.75]],54),hr=Bh([[-11.15,-.4,-5.75],[-12.6,-.31,-5.61],[-14,-.25,-5.49],[-15.4,-.31,-5.37],[-16.82,-.4,-5.24]],33),Qa=Bh([[-16.82,-.4,-5.24],[-17.39,-.31,-5.16],[-17.91,-.19,-4.86],[-18.34,-.07,-4.52]],15);function zi(n,t){if(n>-4||n<-20||t<-14.2||t>-3)return null;let e=4,i=0;for(let s of[ja,Qa])for(let r=1;r<s.length;r++){let o=s[r-1],a=s[r],c=a.x-o.x,l=a.z-o.z,h=kt.clamp(((n-o.x)*c+(t-o.z)*l)/(c*c+l*l),0,1),u=(n-o.x-c*h)**2+(t-o.z-l*h)**2;u<e&&(e=u,i=kt.lerp(o.y,a.y,h))}return e<4?{distance:Math.sqrt(e),height:i}:null}var uo=n=>!!((n.get("-6,-13")?.axes??0)&wt);function Kd(n,t){if(n<-16.9||n>-11.1||t<-6.35||t>-4.65)return null;let i=kt.clamp((-11.15-n)/(16.82-11.15),0,1)*(hr.length-1),s=hr[Math.floor(i)],r=hr[Math.ceil(i)],o=kt.lerp(s.z,r.z,i%1);return Math.abs(t-o)>.57?null:kt.lerp(s.y,r.y,i%1)+.024}function jd(n,t){if(!uo(t))return;let e=[...n.values()].filter(c=>c.section.axis===wt&&c.section.cells.some(l=>ht(l)==="-6,-13")),i=e.find(c=>c.direction===-1),s=e.find(c=>c.direction===1);if(!i||!s)return;let r=[...ja.filter((c,l)=>l%3===0),...hr.filter((c,l)=>l%3===0),...Qa.filter((c,l)=>l%2===0)],o=c=>r.map((l,h)=>({x:l.x-l.dz*.2*c,z:l.z+l.dx*.2*c,id:`bridge:${c}:${h}`,section:{id:`bridge:${h}`,width:1,material:"dirt",junction:!1},direction:c,index:0,links:[]})),a=[i,...o(1),...o(-1).reverse(),s];for(let c=1;c<a.length;c++)n.set(a[c].id,a[c]),a[c-1].links.push({id:a[c].id,crossing:!1})}var ge=kt.smoothstep,Qd=new _t("#7d9e60"),kM=new _t("#97a462"),HM=new _t("#a8ad72"),tp=new _t("#5a7b48"),VM=new _t("#b5a87a"),mS=new _t("#ab9a72"),ep=new _t("#8e7858"),np=new _t("#9a8868"),GM=new _t("#a49070"),WM=new _t("#697b83"),XM=new _t("#778a90"),qM=new _t("#a3afb0"),YM=new _t("#5e5e58"),$M=new _t("#6a8e50"),ZM=new _t("#7e6e50"),JM=new _t("#61757b"),KM=new _t("#667852"),jM=new _t("#586a50"),QM=new _t("#c8b888"),tb=new _t("#c4c0b4"),eb=new _t("#9e9c92");function ip(n,t,e){let{position:i,normal:s,color:r}=n.attributes,o=new _t,a=new _t;for(let c=0;c<i.count;c++){let l=i.getX(c),h=i.getY(c),u=i.getZ(c),d=t(l,u),p=e(l,u),x=s.getX(c),g=Math.max(.01,s.getY(c)),m=s.getZ(c),f=Math.hypot(x,m)/g,y=Math.sin(l*.23+u*.16)*Math.cos(u*.31-l*.11),_=Math.sin(l*.41+u*.29)*Math.sin(u*.19-l*.37),M=Math.cos(l*.34+u*.22),b=Math.sin(h*7.3+.8*Math.sin(l*.36+u*.21)),S=Math.sin(h*14.5+l*1.2+u*.9);o.copy(kM).lerp(HM,.3+.12*y);let A=ge(y,-.3,.5)*(1-ge(f,.12,.4));o.lerp(Qd,A*.5),o.lerp(VM,(.12+.08*_)*(1-ge(f,.15,.45)));let P=ge(f,.15,.45)*(1-ge(f,.45,.7));a.copy(GM).lerp(np,.35+.15*y),o.lerp(a,P*.55);let E=ge(f,.45,.8);a.copy(ep).lerp(np,.3+.15*_),o.lerp(a,E*.75);let v=ge(f,.8,1.2);if(v>.01){let R=h*4.2+y*.6,D=1-ge(R%3,0,.5),z=ge(R%3,.3,.8)*(1-ge(R%3,1.2,1.8)),H=ge(R%3,1.5,2.4);a.copy($M).lerp(tp,.15+.1*_),o.lerp(a,v*D*.65),a.copy(ZM).lerp(ep,.2+.12*b),o.lerp(a,v*z*.7),a.copy(JM).lerp(XM,.25+.2*ge(b,-.3,.6)+.06*S),o.lerp(a,v*H*.85);let k=ge(f,1.4,2.2)*(1-ge(b,-.1,.5));o.lerp(YM,k*.4)}let w=ge(f,1.2,2);a.copy(WM).lerp(qM,.25+.25*ge(b,-.2,.7)+.05*S),o.lerp(a,w*.9),o.lerp(eb,ge(h,5,9)*.4),o.lerp(tb,ge(h,8.5,12)*.5);let I=1-ge(d,.8,5.5);o.lerp(tp,I*.3*(1-ge(f,.3,.8)));let N=(1-ge(d,.4,2.8))*(1-ge(f,.25,.6));o.lerp(Qd,N*.35),o.multiplyScalar(1+.045*y+.02*M),o.lerp(KM,(1-ge(d,.02,.65))*.86),o.lerp(QM,1-ge(p,1.05,4)),o.lerp(jM,Math.max(1-ge(d,-.37,.02),1-ge(p,-.72,.1))),r.setXYZ(c,o.r,o.g,o.b)}}function kh(n){let t=new jt,e=new V(1,0,0);for(let[i,{x:s,y:r,z:o}]of n.entries()){if(zn(t,.144,.64,.144,i%2?"#8d6a46":"#98734e",s,r-.075,o,.018),zn(t,.161,.108,.161,"#795c41",s,r-.01,o,.012),zn(t,.175,.062,.175,"#b4986c",s,r+.553,o,.017),!i)continue;let a=n[i-1],c=new V(s-a.x,r-a.y,o-a.z),l=c.length();if(!(l<.001)){c.divideScalar(l);for(let[h,u]of[[.218,"#98764d"],[.444,"#b38d5b"]])zn(t,l,.085,.075,u,(a.x+s)/2,(a.y+r)/2+h-.0425,(a.z+o)/2,.013).quaternion.setFromUnitVectors(e,c)}}return Ke(t)}var fs=new V(0,1,0),Hh=new Map,nb=ob(),op="#755b42",sp={broadleaf:{palette:["#507741","#70984e","#9dbc66"],trunk:[.08,1.32,-.03],forks:[[-.51,1.23,.02],[.44,1.55,.16],[-.07,1.73,-.21]],crowns:[[-.55,1.42,.03,.39,.36,.35,25],[.46,1.6,.17,.39,.39,.36,27],[-.06,1.86,-.23,.45,.34,.4,36],[.27,1.3,-.37,.31,.28,.31,16]]},oak:{palette:["#45693d","#648b4b","#90ad60"],trunk:[.08,1.35,.01],forks:[[-.49,1.4,-.07],[.47,1.41,.24]],crowns:[[.02,1.56,.01,.82,.57,.66,115],[-.48,1.42,.24,.38,.31,.34,30],[.51,1.52,-.26,.33,.33,.34,29]]},umbrella:{palette:["#426f4a","#649653","#9dbd6a"],trunk:[.1,1.57,-.04],forks:[[-.71,1.59,.1],[.68,1.58,-.1],[-.14,1.52,.52]],crowns:[[0,1.74,-.03,.92,.3,.68,90],[.05,1.62,.47,.57,.2,.28,30]]},birch:{palette:["#5d8243","#82a351","#acc675"],pale:!0,trunk:[-.13,1.91,-.11],forks:[[-.44,1.47,.08],[.38,1.35,.19]],crowns:[[-.23,1.88,-.13,.35,.52,.35,54],[-.51,1.5,.08,.33,.31,.29,34],[.42,1.43,.2,.32,.33,.32,36]]},poplar:{palette:["#648543","#89a957","#b4c876"],trunk:[.07,1.64,0],forks:[[-.32,1.44,.12],[.31,1.66,-.12]],crowns:[[-.31,1.45,.11,.28,.4,.27,36],[.3,1.68,-.11,.32,.44,.31,38],[.03,1.98,0,.29,.4,.29,30]]},amber:{palette:["#a9562d","#cd7b3a","#edac57"],trunk:[.03,1.26,0],crowns:[[.02,1.48,0,.5,.83,.47,116]]},golden:{palette:["#94743c","#c2a34d","#efd47c"],trunk:[-.04,1,.01],forks:[[-.31,.99,-.13],[.37,1.13,.13]],crowns:[[.06,1.23,-.02,.61,.43,.54,77],[-.29,1.12,.28,.33,.32,.29,25]]},shrub:{palette:["#55763d","#76994d","#a7bd64"],crowns:[[.02,.22,.01,.55,.26,.43,58]]},bush:{palette:["#426c48","#659451","#9cbb6b"],crowns:[[-.23,.26,-.05,.33,.32,.31,39],[.21,.33,.03,.37,.39,.33,50]]}},rp={pine:{height:2.08,spread:.72,layers:5,count:9,lift:-.16,palette:["#2c5242","#3e6e50","#6b935b"]},spruce:{height:2.31,spread:.48,layers:8,count:7,lift:-.23,palette:["#294e49","#44766b","#74a28a"]},cypress:{height:1.94,spread:.31,layers:8,count:8,lift:.4,palette:["#3b593b","#587746","#89a063"]}};function ap(n,t,e=0){let i=new jt,s=mn(37+Math.round(Math.abs(e)*67));return Object.hasOwn(sp,n)?ib(i,sp[n],s):Object.hasOwn(rp,n)?sb(i,rp[n],s):rb(i,n),i.name=n,i.scale.setScalar(t),i.rotation.y=e,i}function ib(n,{palette:t,trunk:e,forks:i,pale:s,crowns:r},o){let a=s?"#b1a58b":op;if(e){tc(n,[0,0,0],[0,.56,0],s?.057:.106,.065,a),tc(n,[0,.54,0],e,.066,.029,a);for(let l of i??[])tc(n,[0,.67,0],l,.042,.014,a);if(s)for(let l of[.22,.43,.65,.87,1.08]){let h=pn(n,.064-l*.014,.067-l*.014,.025,"#77694f",-.046*l,l,-.058*l,7);h.rotation.z=.18}}let c=[[],[]];for(let[l,h,u,d,p,x,g]of r){let m=new Xt(nb.clone(),Ie(t[0]));m.name="canopy",m.position.set(l,h,u),m.scale.set(d,p,x),m.castShadow=m.receiveShadow=!0,n.add(m);for(let f=0;f<g;f++){let y=(f+.5)/g*1.68-.7,_=f*2.39996+o()*.28,M=Math.sqrt(1-y*y),b=Math.cos(_)*M,S=Math.sin(_)*M,A=cp(b,y,S),P=new V(b/d,y/p,S/x).normalize(),E=new V(l+b*d*A,h+y*p*A,u+S*x*A),v=new V().crossVectors(P,fs).normalize();v.applyAxisAngle(P,o()*Math.PI*2);let w=(.075+o()*.06)*Math.min(1,Math.max(.68,d+.35));E.addScaledVector(v,-w*.35).addScaledVector(P,.012);let I=E.clone().addScaledVector(v,w).addScaledVector(P,.016);ur(c[y>.15&&o()>.31?1:0],E,I,w*.38,.018,P)}}fr(n,c[0],t[1]),fr(n,c[1],t[2])}function sb(n,{height:t,spread:e,layers:i,count:s,lift:r,palette:o},a){pn(n,.026,e*.12,t*.97,op,0,0,0,7);let c=pn(n,.006,e*.47,t*.82,o[0],0,t*.17,0,8);c.name="canopy";let l=[[],[]];for(let h=0;h<i;h++){let u=h/i,d=t*(.24+.64*u),p=e*(r>0?Math.sin(Math.PI*(.28+u*.65)):1-u*.86);for(let x=0;x<s;x++){let g=(x/s+h*.33)*Math.PI*2+a()*.23,m=new V(Math.cos(g),0,Math.sin(g)),f=new V(-m.z,0,m.x),y=new V(0,d,0),_=y.clone().addScaledVector(m,p*(.76+a()*.24));_.y+=r*p,ur(l[0],y,_,p*.32,p*.18,fs);for(let M of[-1,1])for(let b of[.33,.62]){let S=y.clone().lerp(_,b);S.y+=p*.058;let A=S.clone().addScaledVector(m,p*.34).addScaledVector(f,p*.2*M);A.y+=p*(r>0?.55:-.2),ur(l[b>.5?1:0],S,A,p*.12,p*.045,fs)}}}fr(n,l[0],o[1]),fr(n,l[1],o[2])}function rb(n,t){let e=t==="palm",i=t==="fern";if(!e&&!i&&t!=="rosette")throw new Error(`Unknown plant kind: ${t}`);let s=new V(.04,e?.74:.055,0);e&&tc(n,[0,0,0],s.toArray(),.068,.042,"#89714e");let r=[[],[]],o=e||i?8:11;for(let a=0;a<o;a++){let c=a*2.39996,l=a%2===0,h=(e?.68:i?.6:.37)*(l?1:.76),u=new V(Math.cos(c),0,Math.sin(c)),d=s.clone().addScaledVector(u,h);if(d.y+=e?-.095:l?.2:.28,i){let p=new V(-u.z,0,u.x);ur(r[0],s,d,.013,.045,fs);for(let x=1;x<=5;x++){let g=x/6,m=s.clone().lerp(d,g);m.y+=.1*Math.sin(g*Math.PI);for(let f of[-1,1]){let y=m.clone().addScaledVector(u,.13).addScaledVector(p,(.17-g*.11)*f);y.y-=.045,ur(r[x%2],m,y,.033,.019,fs)}}}else ur(r[a%2],s,d,h*(e?.18:.27),e?.18:.09,fs)}fr(n,r[0],e?"#47774c":i?"#54894e":"#527e4d"),fr(n,r[1],e?"#77a458":i?"#96b966":"#8daa60")}function tc(n,t,e,i,s,r){let o=new V(...t),a=new V(...e),c=a.clone().sub(o),l=pn(n,s,i,c.length(),r,0,0,0,7);l.position.copy(o).lerp(a,.5),l.quaternion.setFromUnitVectors(fs,c.normalize())}function ur(n,t,e,i,s,r){let o=new V().crossVectors(e.clone().sub(t),r).normalize(),a=t.clone().lerp(e,.43),c=a.clone().addScaledVector(o,i),l=a.clone().addScaledVector(o,-i),h=a.addScaledVector(r,s);for(let u of[t,c,h,c,e,h,t,h,l,h,e,l])n.push(u.x,u.y,u.z)}function fr(n,t,e){if(!t.length)return;Hh.has(e)||Hh.set(e,new Re({color:e,side:Pe,roughness:.94}));let i=new ae;i.setAttribute("position",new Gt(t,3)),i.computeVertexNormals();let s=new Xt(i,Hh.get(e));s.castShadow=s.receiveShadow=!0,n.add(s)}function cp(n,t,e){return 1+.11*Math.sin(6*n+1.4*e)*Math.cos(5*t-e)+.07*Math.sin(7*e+4*t)}function ob(){let n=new ui(1,6);n.deleteAttribute("normal"),n.deleteAttribute("uv");let t=Hd(n);n.dispose();let e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i),o=e.getZ(i),a=cp(s,r,o);e.setXYZ(i,s*a,r*a,o*a)}return t.computeVertexNormals(),t}var ab=new ui(1,0),lp=["#b5a88b","#9e9d86","#c8b99e","#858f80"].map(n=>Ie(n)),cb=new Re({vertexColors:!0,flatShading:!0,roughness:.97});function hp(n,t){let e=new Xt(ab.clone(),lp[Math.floor(t()*lp.length)]);return e.scale.set(n*(1+t()*.45),n*(.46+t()*.34),n*(.74+t()*.28)),e.rotation.y=t()*Math.PI*2,e}function up(n,t,e,i){let s=mn(i),r=Array.from({length:7},(d,p)=>{let x=p/7*Math.PI*2+(s()-.5)*.24;return[Math.cos(x)*(.79+s()*.31),Math.sin(x)*(.79+s()*.31)]}),o=[[-.6,1.04,"#88856d"],[.19,1.03,"#a19b82"],[.32,.94,"#9c937b"],[.7,.85,"#b1a389"],[1,.61,"#c2b296"]],a=[],c=[],l=[];for(let[d,p,x]of o){let g=new _t(x);for(let[m,f]of r){a.push(m*n*p+d*.2,(d+(m-f)*.09)*e,f*t*p+d*.13);let y=.88+s()*.19;c.push(g.r*y,g.g*y,g.b*y)}}let h=(o.length-1)*r.length;for(let d=1;d<o.length;d++)for(let p=0;p<r.length;p++){let x=(p+1)%r.length,g=(d-1)*r.length,m=d*r.length;l.push(g+p,m+p,g+x,g+x,m+p,m+x)}for(let d=1;d<r.length-1;d++)l.push(h,h+d+1,h+d);let u=new Xt(Ui(a,c,l),cb);return u.castShadow=u.receiveShadow=!0,u}var dp=new fn(.018,.027,1,5),lb=new fn(.041,.034,.14,6),hb=new is(.077,.48,3),ub=new ui(1,0),fb=new is(.09,.28,3),pp=Ie("#788c57"),db=Ie("#8f9e5d"),pb=Ie("#a27a52"),mb=["#efe3b7","#dbb87c","#cfa5ac","#acacc7"].map(n=>Ie(n)),fp=["#839d58","#9caa63","#729054","#a3ac6b"].map(n=>Ie(n));function mp(n,t,e,i,s){let r=.43+s()*.31,o=new Xt(dp.clone(),db);o.scale.y=r,o.position.set(n,t+r/2,e);let a=[o];if(i){let l=new Xt(lb.clone(),pb);l.position.set(n,t+r+.026,e),a.push(l)}let c=new Xt(hb.clone(),pp);return c.position.set(n+.08,t+.2,e),c.rotation.set((s()-.5)*.66,s()*6,.34),a.push(c),a}function gp(n,t,e,i,s){let r=.15+s()*.12,o=new Xt(dp.clone(),pp);o.scale.set(.46,r,.46),o.position.set(n,t+r/2,e);let a=new Xt(ub.clone(),mb[i]),c=.05+s()*.043;return a.position.set(n,t+r,e),a.scale.set(c,c*.5,c),[o,a]}function xp(n,t,e,i,s){let r=new Xt(fb.clone(),fp[Math.floor(i*fp.length)]),o=.55+s()*.61;return r.position.set(n,t+.088*o,e),r.scale.set(.55,o,.6),r.rotation.set((s()-.5)*.47,s()*6,(s()-.5)*.43),r}var gb=new V(0,1,0),xb=Ie("#887357");function _p(n,t,e,i,s){let r=new Xt(new fn(.097,.124,s,8),xb);return r.position.set(n,t+.095,e),r.quaternion.setFromUnitVectors(gb,new V(Math.sin(i),.025,Math.cos(i)).normalize()),r.castShadow=r.receiveShadow=!0,r}var _b=[[-4.1,-1.4],[-4.18,-.45],[-4.09,.54],[-3.68,1.46],[-3.25,2.15],[-2.67,2.8],[-1.92,3.12]].map(([n,t])=>{let e=us([n,t]),i=us([n*1.25,t*1.25]);return{x:e.x,z:e.z,downX:i.x,downZ:i.z}}),yb=[76,80,84,88,92].map(n=>{let{x:t,z:e,dx:i,dz:s}=$n[n];return{x:t+s*1.2,z:e-i*1.2,downX:t+s*2.05,downZ:e-i*2.05}});function yp(n,t,e){return(Sn(n,t)?.distance??1/0)>Ja/2+.12&&!e.some(i=>Math.hypot(i.x-n,i.z-t)<i.radius+.16)}function vp(n,t){let e=[];for(let i of[_b,yb]){let s=[];for(let{x:r,z:o,downX:a,downZ:c}of i){let l=n(r,o),h=s.at(-1),u=yp(r,o,t),d=l-n(a,c);(!(!h||Math.abs(h.y-l)<=.65&&yp((h.x+r)/2,(h.z+o)/2,t))||d<.62||!u)&&s.length&&(s.length>=3&&e.push(s),s=[]),u&&d>=.62&&s.push({x:r,y:l,z:o})}s.length>=3&&e.push(s)}return e}var Mp=10;function bp(n,t,e){let i=new jt,s=new Map,r=new Map,o=new Set;for(let[u,d]of n.children.entries()){let{x:p,z:x}=d.position,g=`${Math.floor(p/Mp)},${Math.floor(x/Mp)}`;s.has(g)||s.set(g,{items:[],mesh:null});let m=s.get(g),f={id:u,item:d,x:p,z:x,chunk:m},y=e.get(d);y&&(y.sceneryId=u),m.items.push(f),r.set(u,f)}function a(u){u.mesh&&(i.remove(u.mesh),u.mesh.traverse(p=>p.geometry?.dispose()));let d=new jt;for(let{id:p,item:x}of u.items){if(o.has(p))continue;let g=x.clone();g.traverse(m=>{m.geometry&&(m.geometry=m.geometry.clone(),m.geometry.hasAttribute("color")&&(m.userData.dynamic=!0))}),d.add(g)}u.mesh=Ke(d),i.add(u.mesh)}for(let u of s.values())a(u);function c(u,d){let p=new Set;for(let x of u)!r.has(x)||o.has(x)===d||(d?o.add(x):o.delete(x),p.add(r.get(x).chunk));for(let x of p)a(x)}function l(u,d,p=[]){let x=new Set(u.map(ht)),g=new Set(p.map(ht)),m=new Map(d.map(({index:f,newY:y})=>[f,y]));return[...r.values()].filter(({id:f,x:y,z:_})=>{if(o.has(f))return!1;let M=ht({x:Math.floor(y),z:Math.floor(_)});return x.has(M)||g.has(M)&&Math.abs(t(y,_,m)-t(y,_))>.025}).map(f=>f.id)}function h(u){return u.map(d=>r.get(d)).filter(Boolean)}return{group:i,apply:c,removals:l,points:h,hidden:o}}var ec=kt.smoothstep,Vh=kt.lerp,Gh=[[15.2,-13.3,1.57,1.21,1.15,.48,93],[16.3,-11.65,1.41,1.06,1.32,-.62,36],[15.7,-10.5,.83,.81,.61,.38,59]];function vb(n,t,e,i,s,{riverX:r,riverWidth:o,waterfall:a}){let c=new jt,l=a.start,h=r(l),u=o(l),d=[[h-u-.75,l+.16,1.24,.96,1.25,.48,61],[h+u+.7,l+.22,1.25,.97,1.18,-.38,64],[h-u-1.03,l-.93,1.05,.76,.78,-.16,62],[h+u+.72,l-1.14,1.02,.83,.72,.62,63],[h-u-1.1,a.end+.32,1.65,1.17,2.4,.36,66],[h+u+1.13,a.end+.78,1.25,1.34,2.1,-.24,67],[-18.1,-8,1.63,1.05,1.18,.24,35],[-17.4,-6.78,1.11,.87,.64,.57,71],[-20.12,-4.32,1.89,1.1,1.45,-.23,13],...e?Gh.map((p,x)=>[[20.94,-12.18],[21.72,-11.15],[17.84,-14.72]][x].concat(p.slice(2))):Gh,[13.62,5.72,1.62,.93,.8,.47,53],[14.93,5.93,1.4,1.03,1.17,-.41,84]];for(let[p,x,g,m,f,y,_]of d){let M=Math.min(g,m)*.86;if(i(p,x,M))continue;n.push({x:p,z:x,radius:M});let b=up(g,m,f,_);b.position.set(p,t(p,x),x),b.rotation.y=y,c.add(b),s?.set(b,n.at(-1))}return c}function Mb(n,t,e,{riverX:i,riverWidth:s}){for(let[r,o]of[[-15.2,-1],[-12.9,1],[-9.82,-1],[-7.43,1],[-5.57,1],[-3.14,-1],[1.41,1],[4.87,-1],[7.46,1],[10.91,-1],[15.5,1]]){let a=i(r)+o*(s(r)+.47);for(let c=0;c<7;c++){let l=a+(t()-.5)*.52,h=r+(t()-.5)*.86;n.add(...mp(l,e(l,h),h,c%2===0,t))}}for(let[r,o,a]of[[-10.1,-7.2,3],[-10.6,-4.2,0],[-7.98,5.9,1],[-6.96,9.4,2],[-16.28,2.8,0],[-17.6,-1.53,1],[9.25,-7.85,1],[11.23,4.54,0],[10.14,10.9,2],[-2.9,-13.3,3],[-7.2,14.88,0]])for(let c=0;c<13;c++){let l=r+(t()-.5)*1.24,h=o+(t()-.5)*1.01;n.add(...gp(l,e(l,h),h,c%5?a:0,t))}}function bb(n,t,e,i,s,r){let{coastZ:o,inland:a,rapid:c,riverX:l,riverWidth:h,riverOffset:u}=r,d=new jt,p=mn(321),x=[],g=(_,M,b)=>e&&((Sn(_,M)?.distance??1/0)<.99+b||(zi(_,M)?.distance??1/0)<.51+b);function m(_,M,b,S){if(a(M,b)<2.1)return;let A=p()*Math.PI*2;if(g(M,b,.14+S*.17)||Gh.some(([E,v,w])=>Math.hypot(M-E,b-v)<w)||(x.push([M,b]),i(M,b,.19*S)))return;let P=ap(_,S,A);if(P.position.set(M,t(M,b)-.015,b),d.add(P),S>=.68&&_!=="bush"&&_!=="fern"){let E={x:M,z:b,radius:.19*S};n.push(E),s?.set(P,E)}}function f(_,M,b){if(a(_,M)<-.35)return;let S=hp(b,p);if(S.position.set(_,t(_,M)+b*.075,M),g(_,M,b*.78)||i(_,M,b*.75)){S.geometry.dispose();return}if(d.add(S),b>=.47){let A={x:_,z:M,radius:b*.75};n.push(A),s?.set(S,A)}}let y=[[-19.5,-17.6,6.8,4.6,11,["pine","spruce","golden"]],[-17,-4.6,3.7,4.1,8,["oak","birch","broadleaf"]],[-19.4,7.9,4.8,4.2,9,["spruce","umbrella","pine"]],[5.2,-17.2,6.5,3.6,9,["pine","spruce","golden"]],[17.8,-12.8,5.9,4.6,13,["pine","spruce","broadleaf"]],[19,2.6,4.6,5.1,10,["oak","pine","amber","birch"]],[10.8,15,6.9,4.6,10,["umbrella","golden","oak","spruce"]],[-5.8,17.4,4.8,3.4,7,["oak","amber","birch"]]];for(let[_,M,b,S,A,P]of y)for(let E=0,v=0;E<A*4&&v<A;E++){let w=p()*Math.PI*2,I=Math.sqrt(p()),N=_+Math.cos(w)*b*I,R=M+Math.sin(w)*S*I;u(N,R)<1.03||a(N,R)<2.1||x.some(([D,z])=>Math.hypot(D-N,z-R)<1.19)||(m(P[Math.floor(p()*P.length)],N,R,.74+p()*.67),v++)}for(let[_,M,b,S]of[["broadleaf",-7.7,-7,.98],["birch",-9.7,1.4,.84],["amber",-7.15,10.75,.93],["umbrella",10.4,4.6,1.03],["broadleaf",8,-10.5,.79],["golden",-4.8,-13.3,.92]])m(_,M,b,S);for(let _=0;_<138;_++){let M=-24+p()*49,b=_%2?1:-1,S=_<93,A=l(M)+b*(h(M)+(S?-.21+p()*1.15:2.1+p()*9));(S||p()<.35)&&f(A,M,.1+p()**2*(S?.53:.82)),_%9===0&&u(A,M)>.38&&m(_%18?"fern":"bush",A,M,.39+p()*.41)}for(let[_,M,b]of[[-17.6,-9.65,1.22],[-17.08,-9.14,.65],[-8.48,6.58,.76],[12.65,-15.1,1.13],[14.61,-15.78,.72],[15.7,-12.9,.86],[14.9,11.24,.86]])f(_,M,b);for(let[_,M,b]of[[c-.4,-1.02,.64],[c-.08,1.13,.56],[c+.45,-.97,.7],[c+.72,.76,.57],[c+.97,-1.15,.4],[c+1.45,1.16,.46]])f(l(_)+M,_,b);for(let[_,M,b]of[[-16.7,1.4,.64],[-15.85,.96,.33],[-11.9,1.21,.43],[-10.65,.71,.33],[-5.2,1.12,.34],[-4.77,1.69,.23],[-2.9,1.61,.56],[4.96,1.81,.56],[5.48,1.03,.31],[11.83,1.74,.77],[12.6,.99,.48]])f(_,o(_)-M,b);Mb(d,p,t,r);for(let _=0;_<140;_++){let M=-21+p()*43,b=_<84?l(M)+(_%2?1:-1)*(h(M)+.53+p()*2.6):-8.2+p()*26;if(u(b,M)<.27||a(b,M)<2.6)continue;let S=p();for(let A=0;A<3;A++){let P=b+(p()-.5)*.45,E=M+(p()-.5)*.45,v=xp(P,t(P,E),E,S,p);g(P,E,0)?v.geometry.dispose():d.add(v)}}for(let[_,M,b,S]of[[-7.8,6.8,.67,1.29],[-16.6,-3.6,1.92,1.11],[13.6,8.2,.76,1.24]])a(_,M)<1.3||d.add(_p(_,t(_,M),M,b,S));for(let[_,M,b,S]of[["pine",-32.3,10.5,1.1],["spruce",-34.1,9.1,.9],["golden",-30.8,12.4,.96],["bush",-30.2,10.6,.69],["birch",-24.3,-14.1,.9],["fern",-23.2,-13.6,.67],["oak",-21.7,-22.7,1.1],["pine",-23.7,-22,.88],["bush",-20.9,-21.6,.61],["spruce",-4.8,-34,.92],["pine",-5.6,-35.9,1.05],["amber",3.9,-36,.89],["bush",4.2,-34.9,.64]])m(_,M,b,S);for(let[_,M,b]of[[-31.9,11.3,.83],[-31.2,11,.46],[-32.4,12,.32],[-22.3,-22.1,.75],[-21.6,-21.8,.44],[-23.8,-13.4,.57],[-3.8,-33.9,.84],[-4.5,-33.2,.56],[3.7,-34.6,.66]])f(_,M,b);return s?d:Ke(d)}function Eb(n){let t=new bn([[1.35,9.25],[1.72,7.9],[1.4,6.6],[.56,5.4],[.12,4.32],[.05,3.52],[.18,2.35]].map(us)),e=[],i=[],s=[],r=[-1,-.74,0,.74,1],o=new _t("#bba271"),a=57;for(let l=0;l<=a;l++){let h=l/a,{x:u,z:d}=t.getPointAt(h),p=t.getTangentAt(h),x=(.48+.052*Math.sin(l*.49))*Vh(.46,1,ec(h,0,.17)*(1-ec(h,.86,1))),g=ec(h,0,.15)*(1-ec(h,.88,1));for(let[m,f]of r.entries()){let y=u+p.z*x*f,_=d-p.x*x*f;e.push(y,n(y,_)+.032,_);let M=.98+.05*Math.sin(l*.39+f);if(i.push(o.r*M,o.g*M,o.b*M,(1-Math.abs(f)**3)*g),l&&m){let b=(l-1)*r.length+m-1,S=b+r.length;s.push(b,S,b+1,b+1,S,S+1)}}}let c=new Xt(Ui(e,i,s,4),new Re({vertexColors:!0,roughness:.99,transparent:!0,depthWrite:!1,side:Pe}));return c.receiveShadow=!0,c}function Sb(n,t,e){let i=new jt,s=new jt;if(s.name="H\xE0ng r\xE0o an to\xE0n",t)for(let r of vp(n,e)){s.add(kh(r));for(let[o,a]of r.entries()){if(e.push({x:a.x,z:a.z,radius:.12,kind:"fence"}),!o)continue;let c=r[o-1];for(let l of[.25,.5,.75])e.push({x:Vh(c.x,a.x,l),z:Vh(c.z,a.z,l),radius:.12,kind:"fence"})}}else{i.add(Eb(n));let r=[[[-3.75,-1.45],[-3.88,-.12],[-3.54,1.42],[-2.72,2.53],[-1.66,3.25],[-.63,3.52]],[[.73,3.5],[1.97,3.2],[3.16,2.68]]];for(let o of r)s.add(kh(o.map(us).map(({x:a,z:c})=>({x:a,y:n(a,c),z:c}))))}return i.add(s),i}function Ep(n,{surfaceY:t,blockers:e,plannedHill:i,clearGround:s,editableScenery:r,showHillDetails:o,layout:a}){let c=r?new WeakMap:void 0,l=vb(e,t,i,s,c,a),h=bb(e,t,i,s,c,a);if(r)for(let d of[...l.children])d.position.z>=-25&&h.add(d);let u=r?bp(h,t,c):null;return n.add(l,u?.group??h),o&&n.add(Sb(t,i,e)),u}var wb=[[-36.5,-11.8,4.2,9.1,13.4],[-36.7,8.2,3.6,10.5,10],[8.5,-24,4.6,10.4,7],[18.6,-19.8,6.2,8.1,8.2],[26,-10,4.4,9.2,10.3],[23.6,10.9,3.6,7.6,9.1],[4.4,22,2.6,12.8,7.3],[-18.6,22,2.4,8,9.1]],Tb=[[-40,10,7.7,10.4,11.2],[-38.2,3.3,7.9,10.1,10],[-38,-4.8,7.1,9.8,10.2],[-34.4,-13.1,6.5,9.7,10.2],[-30.2,-21,5.6,9.3,9.4],[-24,-27.9,5.3,9,8.7],[-17.2,-33.1,4.4,8.8,7.5]],Zt=kt.smoothstep,xe=kt.lerp,On=-8.25,jn=-43,Ee={start:-36.45,end:-35.28,drop:6.4},fo=-1.54,Xh=n=>17.8-.72*n+1.7*Math.sin(n*.14+.65)-3.1*Math.exp(-(((n+6.1)/6.2)**2))+1.7*Math.exp(-(((n-9)/8)**2)),ps=(n,t)=>Xh(n)-t,Ab=n=>-12.4+1.9*Math.sin(.205*n+.74)+1.1*Math.sin(.094*n-.4)+7.3*Zt(n,9,24)+10.3*(1-Zt(n,-19.1,-10.9)),Fn=n=>xe(-.3+.59*(n-Ee.start),Ab(n),Zt(n,-36.5,-20)),Oi=n=>(1.25+.2*Math.sin(.23*n-.4)+.12*Math.sin(.57*n)+.49*Math.exp(-(((n-On-3)/2.8)**2))+.68*Zt(n,15,20)+.94*Math.exp(-(((n-Ee.start+3.25)/2.55)**2))+.47*Math.exp(-(((n-Ee.end-.9)/1.65)**2)))*xe(.25,1,Zt(n,jn,jn+1.5)),mi=n=>xe(-.51-.006*n-.65*Zt(n,On-.65,On+.72)-.13*Zt(n,8.5,10.4)+Ee.drop*(1-Zt(n,Ee.start,Ee.end)),fo+.012,Zt(n,14,21)),po=(n,t)=>Math.max(Math.abs(n-Fn(t))-Oi(t),jn-t),nc=(n,t)=>Math.min(po(n,t),ps(n,t)),Wh=[...Array.from({length:249},(n,t)=>(t-124)*.5),On-.93,On-.59,On-.23,On+.28,On+.61,On+.93,...Array.from({length:13},(n,t)=>xe(Ee.start-.2,Ee.end+.2,t/12))].sort((n,t)=>n-t),ds=Wh.filter(n=>n>=jn&&n<=25.5);function cn(n,t){if(ps(n,t)<=0)return{kind:"sea",y:fo-.012};if(t<ds[0]||t>ds.at(-1))return null;let e=0,i=ds.length-1;for(;i-e>1;){let l=e+i>>1;ds[l]<=t?e=l:i=l}let s=ds[e],r=ds[i],o=(t-s)/(r-s),a=xe(Fn(s),Fn(r),o);return Math.abs(n-a)>xe(Oi(s),Oi(r),o)?null:{kind:t>=Ee.start-.16&&t<=Ee.end+.33?"falls":"river",y:xe(mi(s),mi(r),o)}}var wp=(n,t)=>Zt(n,-9.65,-7.2)*(1-Zt(n,-4.6,-1.15))*Zt(t,-15.1,-6.8)*(1-Zt(t,6.8,11.7)),Tp=(n,t)=>Math.hypot((n-En.x)/6.9,(t-En.z)/6.1),Ap=(n,t)=>Zt(-qd(n,t),.83,1.85)*Zt(Yd(n,t),-1.3,.35),Rp=(n,t,e)=>{let i=Tp(n,t),s=1-Zt(i,.62,1.25);return e?xe(s,1-Zt(i,.65,.735),Ap(n,t)):s};function Cp(n,t){let e=0;for(let[i,s,r,o,a]of Tb){let c=(n-i)/o,l=(t-s)/a,h=Math.atan2(l,c),u=1+.13*Math.cos(h*5+.43)+.09*Math.sin(h*3-.27),d=Math.hypot(c,l)/u;e=Math.max(e,r*Math.max(0,1-d)**1.37)}return e}function Sp(n,t,e){let i=.11+.12*Math.sin(n*.24+t*.18)+.1*Math.cos(t*.32-n*.18);for(let[l,h,u,d,p]of wb){let x=((n-l)/d)**2+((t-h)/p)**2;i+=u*Math.exp(-x)}let s=Fn(t)-n-Oi(t),r=Zt(s,2.45,3.75)*(1-Zt(s,5.35,7.45))*Zt(t,-9.1,-5.4)*(1-Zt(t,7.4,11.5));i=xe(i,1.47+.08*Math.cos(t*.24),r*.89);let o=(Ee.drop+2.1)*Math.exp(-(((n-Fn(t))/7.5)**2))*Zt(t,jn-7.2,jn)*(1-Zt(t,Ee.start-.18,Ee.end+3.1));i+=o+1.65*wp(n,t)+Cp(n,t)+.13*Math.sin(n*.43+t*.37)*Zt(i,.45,2.6);let a=1-Zt(Math.hypot((n+17.8)/9.2,(t+17.9)/7.2),.58,1.18);if(i=xe(i,2.05+.21*Math.sin(t*.24),a),e&&(i=xe(i,.83,Jd(n,t))),i=xe(i,En.height,Rp(n,t,e)),!e)return i;let c=Sn(n,t);return c?xe(i,c.height-.055,1-Zt(c.distance,1.36,1.95)):i}function ic(n,t,e=!1){let i=po(n,t),s=ps(n,t);if(s<0)return fo-.1-1.36*Zt(-s,0,7.8);let r=fo-.1+s*.27;if(i<0)return Math.min(mi(t)-.04-.66*Zt(-i,0,1.2),xe(r,Sp(n,t,e),Zt(s,.55,5.2)));let o=xe(mi(t)-.04,Sp(n,t,e),Zt(i,0,3.35)),a=xe(r,o,Zt(s,.55,5.2));if(!e||i<.26)return a;let c=zi(n,t),l=Zd(n,t,a);return c?xe(l,c.height-.04,1-Zt(c.distance,.73,1.18)):l}function Rb(n,t,e){let i=[0,.4,.73,.94,1,1.16,1.37,1.62,1.95,2.35,2.83,3.36,3.95];for(let b=4.65;b<80;b+=.7)i.push(b),t&&b>10&&b<36&&i.push(b+.35);let s=[...i.slice(1).reverse().map(b=>-b),...i],r=[],o=[],a=[],c=new _t("#a4ad68"),l=new _t("#c0b878"),h=new _t("#6d9455"),u=new _t("#708e5c"),d=new _t("#c0a878"),p=new _t("#6b8e6a"),x=new _t("#d0be90"),g=new _t("#908880"),m=new _t("#b8ac98"),f=new _t,y=t?[...Wh,...Array.from({length:25},(b,S)=>-15.25+S*.5)].sort((b,S)=>b-S):Wh;for(let[b,S]of y.entries()){let A=Oi(S);for(let P=0;P<s.length;P++){let E=s[P],v=Math.abs(E),w=Fn(S)+Math.sign(E)*(v<=1?A*v:A+v-1),I=n(w,S),N=po(w,S),R=ps(w,S),D=Math.sin(w*.38+S*.27)*Math.cos(S*.23-w*.12);if(f.copy(c).lerp(l,.27+.18*D),f.lerp(h,Zt(I,.25,4.3)*.75),f.lerp(u,wp(w,S)*.23),f.lerp(l,Rp(w,S,t)*(.24+.08*D)),f.lerp(u,Zt(I,1.4,3.6)*(Math.sin(w*.46-S*.34)*.17+.19)),f.lerp(h,(1-Zt(N,1.05,5.7))*(.16+.12*D)),f.lerp(l,Zt(Math.sin(w*.41+S*.23)*Math.sin(S*.32-w*.19),.4,.85)*.19),N>=0?f.lerp(d,(1-Zt(N,.18,.91))*.88):f.copy(p),f.lerp(g,Zt(Cp(w,S),1.35,4.18)*.91),t&&Math.abs(w-En.x)<9&&Math.abs(S-En.z)<9){let z=Tp(w,S),H=Zt(z,.64,.67)*(1-Zt(z,.735,.78))*Ap(w,S),k=g.clone().lerp(m,.42+Math.sin(I*13+D)*.2);f.lerp(k,H*.94)}if(f.lerp(m,Zt(I,7.4,11.1)*.62),R<4.2&&f.lerp(x,(1-Zt(R,1.25,4.2))*.92),r.push(w,I,S),o.push(f.r,f.g,f.b),b&&P){let z=(b-1)*s.length+P-1,H=z+1,k=z+s.length,F=k+1;(b+P)%2?a.push(z,k,H,H,k,F):a.push(z,k,F,z,F,H)}}}let _=Ui(r,o,a);e==="earth"&&ip(_,po,ps);let M=new Xt(_,new Re({vertexColors:!0,roughness:.96}));return M.receiveShadow=!0,{mesh:M,vertexColumns:s.length,surfaceY:Cb(_.attributes.position,s.length,n)}}function Cb(n,t,e){function i(s,r,o){let a=0,c=s-1;for(;c-a>1;){let l=c+a>>1;r(l)<=o?a=l:c=l}return a}return(s,r,o)=>{let a=n.count/t,c=A=>n.getZ(A*t);if(r<c(0)||r>c(a-1))return e(s,r);let l=i(a,c,r),h=(r-c(l))/(c(l+1)-c(l)),u=A=>xe(n.getX(l*t+A),n.getX((l+1)*t+A),h);if(s<u(0)||s>u(t-1))return e(s,r);let d=i(t,u,s),p=l*t+d,x=p+1,g=p+t,m=g+1,f=A=>o?.get?.(A)??n.getY(A),y=(l+d)%2===1,_=y?xe(n.getX(x),n.getX(g),h):xe(n.getX(p),n.getX(m),h),M=y?xe(f(x),f(g),h):xe(f(p),f(m),h),b=u(s<=_?d:d+1),S=s<=_?xe(f(p),f(g),h):xe(f(x),f(m),h);return Math.abs(b-_)<1e-7?M:xe(M,S,(s-_)/(b-_))}}function Pb(){let n=[-1.17,-1,-.84,-.58,0,.58,.84,1,1.17],t=[],e=[],i=[],s=new _t("#82b5b2"),r=new _t("#549aa7"),o=new _t("#75aaaf"),a=new _t("#c2ded8"),c=new _t;for(let[h,u]of ds.entries())for(let[d,p]of n.entries()){let x=Fn(u)+p*Oi(u);c.copy(r).lerp(s,Zt(Math.abs(p),.47,1.08)*.91),c.lerp(s,(1-Zt(Math.abs(u-On),.24,1.12))*.51);let g=Zt(u,Ee.start-.13,Ee.start+.11)*(1-Zt(u,Ee.end,Ee.end+.48));c.lerp(a,g*(.71+.11*Math.cos(p*10))),c.lerp(o,Zt(u,15.2,21.3)*.86),c.multiplyScalar(.97+Math.sin(u*.39+p)*.036),t.push(x,mi(u),u);let m=-ps(x,u),f=1-Zt(m,.15,2.2),y=1-Zt(Math.abs(p),.63,1.16)*Zt(m,.08,.92);if(e.push(c.r,c.g,c.b,f*y*Zt(u,jn,jn+.42)),h&&d){let _=(h-1)*n.length+d-1,M=_+n.length;i.push(_,M,_+1,_+1,M,M+1)}}let l=new Xt(Ui(t,e,i,4),new Re({vertexColors:!0,roughness:.73,transparent:!0,depthWrite:!1}));return l.receiveShadow=!0,l.renderOrder=1,l}function Ib(){let n=[-.66,-.18,.18,.52,.9,1.34,2,3.1,4.8,7.4,12,22,46,81],t=[],e=[],i=[],s=new _t("#538b9f"),r=new _t("#90bfba"),o=new _t("#c4d4bf"),a=new _t;for(let l=0;l<=248;l++){let h=(l-124)*.62;for(let[u,d]of n.entries()){let p=Xh(h)+d;a.copy(r).lerp(s,Zt(d,.45,8.9));let x=(1-Zt(Math.abs(d-.55),.11,.73))*(.2+.12*Math.sin(h*.42));if(a.lerp(o,x),a.multiplyScalar(.98+.026*Math.sin(h*.46+d*.64)),t.push(h,fo-.012,p),e.push(a.r,a.g,a.b),l&&u){let g=(l-1)*n.length+u-1,m=g+n.length;i.push(g,g+1,m,g+1,m+1,m)}}}let c=new Xt(Ui(t,e,i),new Re({vertexColors:!0,roughness:.7}));return c.receiveShadow=!0,c}function Lb(){let n=new Uint8Array(2048);for(let e=0;e<32;e++)for(let i=0;i<16;i++){let s=Math.sin(Math.PI*i/15),r=Math.sin(Math.PI*e/31);n.set([255,255,255,Math.round(240*s*r**1.45)],(i+e*16)*4)}let t=new Ia(n,16,32);return t.magFilter=t.minFilter=hn,t.needsUpdate=!0,t}function Db(n,t){let e=mn(825),i=[{count:48,origin:Ee.end,span:20.8-Ee.end,whitewater:!1},{count:9,origin:jn+.6,span:Ee.start-jn-.6,whitewater:!1},{count:29,origin:On-.54,span:2.75,whitewater:!0},{count:26,origin:Ee.end-.04,span:2.15,whitewater:!0}].flatMap(({count:o,origin:a,span:c,whitewater:l})=>Array.from({length:o},()=>({start:e()*c,side:(e()-.5)*(l?1.64:1.82),width:.032+e()*(l?.135:.067),length:.12+e()**1.5*(l?.47:.84),yaw:(e()-.5)*(l?1.36:.46),speed:.24+e()*(l?1:.3),origin:a,span:c}))),s=new Zr(new nr().rotateX(-Math.PI/2),new nn({color:"#e0f0de",map:t,transparent:!0,opacity:.61,depthWrite:!1}),i.length);s.frustumCulled=!1,s.renderOrder=2,s.instanceMatrix.setUsage(cs),n.add(s);let r=new Be;return o=>{for(let[a,c]of i.entries()){let l=(c.start+o*c.speed)%c.span,h=c.origin+l,u=c.span>3?1:Math.sin(Math.PI*l/c.span)**.4;r.position.set(Fn(h)+c.side,mi(h)+.018,h),r.rotation.y=Math.atan2(Fn(h+.05)-Fn(h-.05),.1)+c.yaw,r.scale.set(c.width*u,1,c.length*u),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}s.instanceMatrix.needsUpdate=!0}}function Ub(n,t){let e=mn(342),i=Array.from({length:42},()=>({start:e(),side:(e()-.5)*1.72,speed:.7+e()*.62,width:.043+e()*.11,length:.42+e()*1.3})),s=new Zr(new nr,new nn({color:"#f0f8e9",map:t,transparent:!0,opacity:.78,depthWrite:!1,side:Pe}),i.length);s.frustumCulled=!1,s.renderOrder=3,s.instanceMatrix.setUsage(cs),n.add(s);let r=new Be,o=new V(0,1,0),a=new V;return c=>{for(let[l,h]of i.entries()){let u=(h.start+c*h.speed)%1,d=xe(Ee.start+.03,Ee.end,u),p=Math.sin(u*Math.PI)**.65;a.set(0,mi(d+.025)-mi(d-.025),.05).normalize(),r.quaternion.setFromUnitVectors(o,a),r.position.set(Fn(d)+h.side*Oi(d),mi(d)+.018,d+.042),r.scale.set(h.width*p,h.length*p,1),r.updateMatrix(),s.setMatrixAt(l,r.matrix)}s.instanceMatrix.needsUpdate=!0}}function mo({plannedHill:n=!1,clearGround:t=()=>!1,gradeGround:e=(a,c,l)=>l,showHillDetails:i=!0,editableScenery:s=!1,showScenery:r=!0,groundPalette:o}={}){let a=new jt,c=(f,y)=>e(f,y,ic(f,y,n)),{mesh:l,vertexColumns:h,surfaceY:u}=Rb(c,n,o),d=[];a.add(l,Pb(),Ib());let p=r?Ep(a,{surfaceY:u,blockers:d,plannedHill:n,clearGround:t,editableScenery:s,showHillDetails:i,layout:{coastZ:Xh,inland:ps,rapid:On,riverX:Fn,riverWidth:Oi,riverOffset:po,waterfall:Ee}}):null,x=Lb(),g=Db(a,x),m=Ub(a,x);return{group:a,ground:l,vertexColumns:h,surfaceY:u,waterAt:cn,blockers:d,scenery:p,updateWater(f){g(f),m(f)}}}var qh=(n,t,e)=>e.has(ht({x:Math.floor(n),z:Math.floor(t)})),ms=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),sc=(n,t)=>{let e=ms(n,t);return e>1e-9?[(t[0]-n[0])/e,(t[1]-n[1])/e]:[1,0]},sn=(n,t,e)=>[n[0]+t[0]*e,n[1]+t[1]*e],go=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function Pp(n,t,e,i){let s=t[0]*i[1]-t[1]*i[0];if(Math.abs(s)<1e-6)return[(n[0]+e[0])/2,(n[1]+e[1])/2];let r=e[0]-n[0],o=e[1]-n[1],a=(r*i[1]-o*i[0])/s;return[n[0]+t[0]*a,n[1]+t[1]*a]}function Nb(n,t,e,i){let s=t/2-.02,r=(_,M)=>[-_[1]*M,_[0]*M],o=[],a=[],c=[0];for(let _=1;_<n.length;_++)c.push(c[_-1]+ms(n[_-1],n[_]));let l=(_,M,b,S)=>{let A=_.at(-1);A&&ms(A,M)<1e-5||_.push([M[0],M[1],b,S])},h=sc(n[0],n[1]);l(o,sn(n[0],r(h,-1),s),0,0),l(a,sn(n[0],r(h,1),s),0,1);let u=[],d=0,p=0;for(let _=1;_<n.length-1;_++){let[M,b,S]=[n[_-1],n[_],n[_+1]],A=sc(M,b),P=sc(b,S),E=Math.atan2(A[0]*P[1]-A[1]*P[0],A[0]*P[0]+A[1]*P[1]),v=Math.abs(E);if(v<.05){d=0,p=0;continue}let w=Math.sign(E),I=-w,N=c[_],R=Pp(sn(b,r(A,I),s),A,sn(b,r(P,I),s),P),D=Pp(sn(b,r(A,w),s),A,sn(b,r(P,w),s),P),z=ms(M,b),H=ms(b,S),k=Math.tan(v/2),F=e*k;if(d+F>=z-.05||F>=H-.05)return null;let O=0;if(i.style==="arc"?O=i.radius*k:i.style==="bevel"&&(O=i.trim),p+O>=z-.05||O>=H-.05)return null;d=F,p=O;let G=I<0?o:a,Q=w<0?o:a,X=I<0?0:1,j=w<0?0:1,at=sn(R,A,-F);if(F>=.02){let $=sn(at,r(A,w),e),st=Math.atan2(at[1]-$[1],at[0]-$[0]),rt=Math.max(2,Math.ceil(v*e/.16));for(let lt=0;lt<=rt;lt++){let pt=lt/rt,Et=st+E*pt,B=sn($,[Math.cos(Et),Math.sin(Et)],e),xt=N+(pt-.5)*F*1.4;l(G,B,Math.max(0,xt),X)}}else l(G,R,N,X);if(i.style==="arc"&&O>=.02){let $=sn(D,A,-O),st=sn($,r(A,w),i.radius),rt=Math.atan2($[1]-st[1],$[0]-st[0]),lt=Math.max(2,Math.ceil(v*i.radius/.14));for(let pt=0;pt<=lt;pt++){let Et=pt/lt,B=rt+E*Et,xt=sn(st,[Math.cos(B),Math.sin(B)],i.radius),nt=N+(Et-.5)*Math.max(.05,O);l(Q,xt,Math.max(0,nt),j)}}else if(i.style==="bevel"&&O>=.02){let $=sn(D,A,-O),st=sn(D,P,O);l(Q,$,Math.max(0,N-O*.5),j),l(Q,st,N+O*.5,j)}else l(Q,D,N,j);u.push({outerRadius:e,innerStyle:i.style,innerRadius:i.radius??0,innerTrim:O})}let x=sc(n.at(-2),n.at(-1)),g=c.at(-1);l(o,sn(n.at(-1),r(x,-1),s),g,0),l(a,sn(n.at(-1),r(x,1),s),g,1);for(let _ of[o,a])for(let M=1;M<_.length;M++)_[M][2]<_[M-1][2]&&(_[M][2]=_[M-1][2]);let m=[],f=0,y=0;for(;f<o.length-1||y<a.length-1;){let _=f<o.length-1,M=y<a.length-1,b=o[f],S=a[y];if(_&&M){let A=o[f+1],P=a[y+1],E=A[2],v=P[2],w=-go(b,S,A),I=-go(b,S,P);if(E<=v+1e-4&&w>1e-6||I<=1e-6){if(w<=1e-6)return null;m.push(["L",f,"R",y,"L",f+1]),f++}else{if(I<=1e-6)return null;m.push(["L",f,"R",y,"R",y+1]),y++}}else if(_){let A=o[f+1];if(-go(b,S,A)<=1e-6)return null;m.push(["L",f,"R",y,"L",f+1]),f++}else{let A=a[y+1];if(-go(b,S,A)<=1e-6)return null;m.push(["L",f,"R",y,"R",y+1]),y++}}return{leftEdge:o,rightEdge:a,triangles:m,totalLength:g,corners:u}}function Lp(n,t,e){let{leftEdge:i,rightEdge:s,triangles:r}=n;if(!r.length)return!1;for(let a of[...i,...s])if(!qh(a[0],a[1],e))return!1;let o=(a,c)=>{let l=Math.max(1,Math.ceil(ms(a,c)/.25));for(let h=0;h<=l;h++){let u=h/l,d=a[0]+(c[0]-a[0])*u,p=a[1]+(c[1]-a[1])*u;if(!qh(d,p,e))return!1}return!0};for(let a=1;a<i.length;a++)if(!o(i[a-1],i[a]))return!1;for(let a=1;a<s.length;a++)if(!o(s[a-1],s[a]))return!1;for(let[a,c,l,h,u,d]of r){let p=a==="L"?i[c]:s[c],x=l==="L"?i[h]:s[h],g=u==="L"?i[d]:s[d];if(-go(p,x,g)<=1e-6||a!==l&&ms(p,x)<Math.max(.55,t*.72))return!1}return!0}function rc(n,t){if(!n)return!1;if(n.segments?.length)return n.segments.every(s=>rc(s,t));let e=new Set(t.map(ht));if(n.presentation==="rounded-grid")return n.cells.every(s=>e.has(s));if(n.leftEdge&&n.rightEdge&&n.triangles)return Lp(n,n.width,e);if(!n.points?.length)return!1;let i=Yn(n.points);for(let s of i)for(let r=-n.width/2+.045;r<=n.width/2-.045;r+=.11)if(!qh(s.x-s.dz*r,s.z+s.dx*r,e))return!1;return!0}function zb(n,t,e,i,s,r,o){let a=x=>[x.reduce((g,m)=>g+m.x+.5,0)/x.length,x.reduce((g,m)=>g+m.z+.5,0)/x.length],c=new Set;for(let x of n)for(let g of x)c.add(ht(g));for(let x of t)if(x.some(g=>c.has(ht(g))))for(let g of x)c.add(ht(g));let l=[...c].filter(x=>r.has(x));if(!l.length)return{visual:null,blockedCell:null};let h=[];for(let x of t)x.some(g=>c.has(ht(g)))&&h.push(a(x));let u=or([a(n[0]),...h,a(n.at(-1))],.12);if(u.length<2)return{visual:null,blockedCell:null};let d=u.length===2?[Math.max(.24,e*.45)]:[e*.85,e*.65,e*.48,.32],p=null;for(let x of d){let g=u.length===2?u:ro(u,x);if(!g)continue;let m=Yn(g),f=null;for(let y of m){for(let _=-e/2+.04;_<=e/2-.04;_+=.12){let M=y.x-y.dz*_,b=y.z+y.dx*_,S={x:Math.floor(M),z:Math.floor(b)},A=ht(S);if(!c.has(A)&&!o(S,M,b)){f=S;break}}if(f)break}if(!f)return{visual:{id:s,cells:l,points:g,width:e,material:i,radius:x,continuous:!0,presentation:"rounded-grid"},blockedCell:null};p??=f}return{visual:null,blockedCell:p}}function Ip(n,t,e,i,s,r,o=null,a=!1){let c=_=>[_.reduce((M,b)=>M+b.x+.5,0)/_.length,_.reduce((M,b)=>M+b.z+.5,0)/_.length],l=new Set;for(let _ of n)for(let M of _)l.add(ht(M));for(let _ of t)if(_.some(M=>l.has(ht(M))))for(let M of _)l.add(ht(M));let h=[...l].filter(_=>r.has(_));if(!h.length)return null;let u=[];for(let _ of t)_.some(M=>l.has(ht(M)))&&u.push(c(_));let d=or([c(n[0]),...u,c(n.at(-1))],.12);if(d.length<2)return null;let p=h.map(_=>{let[M,b]=_.split(",").map(Number);return{x:M,z:b}}),x=new Set(h);if(d.length>=3){let _=[e*.85,e*.68,e*.52,e*.36,.25],M=e>=2?[{style:"arc",radius:.3},{style:"arc",radius:.2},{style:"bevel",trim:.28},{style:"bevel",trim:.2},{style:"square",trim:0}]:[{style:"arc",radius:.25},{style:"bevel",trim:.2},{style:"square",trim:0}];for(let b of _)for(let S of M){let A=Nb(d,e,b,S);if(!A||!Lp(A,e,x))continue;let P={id:s,cells:h,points:d,width:e,material:i,radius:b,innerStyle:S.style,innerRadius:S.radius??0,presentation:"rounded-strip",...A};if(rc(P,p))return P}}if(a){let _=smoothOutlinePolygon(h,n,Math.max(.85,e*.72)),M={id:`${s}:corner`,cells:h,points:d,width:e,material:i,radius:Math.max(.24,e*.45),innerStyle:"bevel",outline:_,presentation:"rounded-grid"};return rc(M,p)?M:null}if(o){let{visual:_,blockedCell:M}=zb(n,t,e,i,s,r,o);if(_)return _;if(M){let b=smoothOutlinePolygon(h,n,Math.max(.85,e*.72));return{id:s,cells:h,points:d,width:e,material:i,radius:Math.max(.24,e*.45),innerStyle:"bevel",outline:b,overhangBlockedCell:M,presentation:"rounded-grid"}}}let g=Math.max(.24,e*.62),m=d.length===2?d:ro(d,g)??d,f=smoothOutlinePolygon(h,n,Math.max(.85,e*.72)),y={id:s,cells:h,points:m,width:e,material:i,radius:g,innerStyle:"bevel",outline:f,continuous:!0,presentation:"rounded-grid"};return rc(y,p)?y:null}function oc(n,{material:t="dirt",roads:e=null,existingRoads:i=null,obstacle:s=null,waterAt:r=null,cornerOnly:o=!1}={}){if(!n?.points||n.points.length<2||!n?.cells?.length||!n?.slices?.length)return null;let a=n.slices[0]?.length??1,c=g=>{let m=ht(g);if(i?.has(m))return!0;let f=e?.get(m);return!!(f&&(f.bridgeId||f.approachBridgeId||f.roadCurveId))},l=s||r?(g,m,f)=>!(r?.(m,f)||s?.(g)):null,h=[],u=[];for(let g of n.slices)g.some(c)?(u.length>=2&&h.push(u),u=[]):u.push(g);if(u.length>=2&&h.push(u),!h.length)return null;let d=new Set(n.cells.filter(g=>!c(g)).map(ht)),p=n.corners??[];if(h.length===1)return Ip(h[0],p,a,t,`rounded:${ht(n.cells[0])}:${ht(n.cells.at(-1))}`,d,l,o);let x=h.map((g,m)=>Ip(g,p,a,t,`rounded:${ht(n.cells[0])}:${ht(n.cells.at(-1))}:${m}`,d,l)).filter(Boolean);return x.length?x.length===1?x[0]:{id:`rounded:${ht(n.cells[0])}:${ht(n.cells.at(-1))}`,cells:x.flatMap(g=>g.cells),points:x[0].points,width:a,material:t,radius:Math.max(...x.map(g=>g.radius)),innerStyle:x[0].innerStyle,overhangBlockedCell:x.find(g=>g.overhangBlockedCell)?.overhangBlockedCell??null,presentation:"rounded-multi",segments:x}:null}function ac(n,t){if(!t)return n;let e=new Map(n);if(t.cells.map(r=>e.get(r)).some(r=>!r||r.bridgeId||r.approachBridgeId||r.roadCurveId))return n;for(let r of t.cells)e.set(r,{...e.get(r),roadVisualId:t.id});let s=t.cells[0];return e.set(s,{...e.get(s),roadVisual:t}),e}function Dp(n){let t=[];for(let e of n.values()){let i=e.roadVisual;!i||i.cells.some(s=>n.get(s)?.roadVisualId!==i.id)||t.push(i)}return t}var Up=1,Tn={left:-15,right:16,top:-15,bottom:12},$h=[{x:-1,z:-4,w:3,d:3,gate:{x:0,z:-1}},{x:2,z:-6,w:4,d:5,gate:{x:4,z:-1}},{x:-2,z:1,w:3,d:3,gate:{x:-1,z:0}},{x:1,z:1,w:3,d:3,gate:{x:2,z:0}},{x:4,z:2,w:3,d:4,gate:{x:5,z:1}},{x:-7,z:-4,w:3,d:4,gate:{x:-6,z:-5},future:!0},{x:-2,z:4,w:6,d:3,gate:{x:0,z:7},future:!0}],Ob=[0,.5,1].flatMap(n=>[0,.5,1].map(t=>[n,t])),Yh=new Map,Fb=(n,t)=>t.x>=n.x&&t.x<n.x+n.w&&t.z>=n.z&&t.z<n.z+n.d,gs=n=>$h.find(t=>Fb(t,n));function xo(n){let t=ht(n);if(Yh.has(t))return Yh.get(t);let{x:e,z:i}=n,s=Ob.map(([l,h])=>[e+l,i+h]),r=s.map(([l,h])=>ic(l,h,!0)),o=Math.min(...r),a=Math.max(...r),c={low:o,high:a,rise:a-o,clearance:Math.min(...s.map(([l,h])=>nc(l,h)))};return Yh.set(t,c),c}function Zh(n){let{x:t,z:e}=n,{rise:i,clearance:s}=xo(n);if(s<.12)return"water";if(s<.85)return"buffer";let r=t>=-4&&t<=11&&e>=-7&&e<=7,o=t>=-8&&t<=13&&e>=-13&&e<=9&&(t<4||e>=-9);return i>.72?"slope":i>.38?r||o?"terrace":"buffer":gs(n)?.future||t>=-6&&t<=-1&&e>=-10&&e<=-5?"expansion":r?"core":o?"expansion":"buffer"}function Jh(n,t=gs){let{x:e,z:i}=n;if(e<Tn.left||e>Tn.right||i<Tn.top||i>Tn.bottom)return"Ngo\xE0i khu v\u1EF1c quy ho\u1EA1ch.";if(t(n))return"\xD4 n\xE0y thu\u1ED9c l\xF4 c\xF4ng tr\xECnh.";let{rise:s,clearance:r}=xo(n);return r<.12?"\u0110\u01B0\u1EDDng kh\xF4ng \u0111i qua l\xF2ng su\u1ED1i ho\u1EB7c bi\u1EC3n.":r<.55?"Ch\u1EEBa kho\u1EA3ng \u0111\u1EC7m \u1EDF b\u1EDD n\u01B0\u1EDBc.":s>.8?"\xD4 qu\xE1 d\u1ED1c \u0111\u1EC3 v\u1EBD \u0111\u01B0\u1EDDng.":""}function Kh(n,t=(i,s)=>ic(i,s,!0),e=xo){for(let i of n){if(i.width===1)continue;let s=i.hi+1;for(let r of[0,.5,1]){let o=i.t+r,a=c=>i.axis===wt?t(o,c):t(c,o);if(Math.abs(a(i.lo)-a(s))/i.width>.18)return"M\u1EB7t \u0111\u01B0\u1EDDng xe b\u1ECB d\u1ED1c ngang qu\xE1 18%."}if(i.cells.some(r=>e(r).rise>.45))return"\u0110o\u1EA1n d\u1ED1c n\xE0y ph\xF9 h\u1EE3p v\u1EDBi l\u1ED1i \u0111i b\u1ED9 1\xD7."}return""}var Le=(n,t,e,i)=>[{x:n,z:t},{x:e,z:i}],Bb=[Le(-3,-1,11,-1),Le(-3,0,11,0),Le(7,-6,7,5),Le(8,-6,8,5),Le(6,-2,11,-2),Le(9,1,11,1),Le(5,0,5,1),Le(-3,-13,-3,0),Le(-7,-13,-3,-13),Le(-7,-13,-7,-5),Le(7,5,7,8),Le(8,5,8,8),Le(-3,7,8,7),Le(-2,8,8,8),Le(-3,0,-3,7),Le(5,6,5,7),Le(-3,-7,-3,0),Le(-2,-7,-2,0),Le(-7,-7,-2,-7),Le(-7,-6,-2,-6),Le(-7,-7,-7,-5),Le(-6,-7,-6,-5)];function kb(){let n=new Map;for(let[t,e]of Bb){let i=$a(n,t,e,"dirt",Jh);if(i.error)throw new Error(`${ht(t)} \u2192 ${ht(e)}: ${i.error}`);n=i.roads}return n}function Np(n){let t=kb();return n>=2&&(t=lr(t,[...t.values()].filter(({x:e,z:i})=>e>=1&&(e<=5||i>=2)),"stone")),n>=3&&(t=lr(t,[...t.values()].filter(({x:e,z:i})=>e>=6&&i<2),"asphalt")),t}function zp(n,t){let e=[...n.values()].filter(i=>Ni.indexOf(i.material)>=t);return e.length?lr(n,e,Ni[t-1]):n}var cc=[[-2.5,-7.5],[-2.5,-12.5],[-6.5,-12.5],[-6.5,-5.5]];function lc(n,t){if(t.material!=="asphalt"||!t.cells)return 0;for(let{x:e,z:i}of t.cells)for(let[s,r]of[[1,0],[-1,0],[0,1],[0,-1],[0,0]]){let o=n.get(ht({x:e+s,z:i+r}));if(o?.axes!==(wt|Jt))continue;let a=[wt,Jt].map(c=>Ye(n,o,c));if(a.every(c=>c.width>=2)&&a.some(c=>c.width>=3&&c.material==="asphalt"))return t.axis}return 0}function hc(n,t){let e=(n+(t===Jt?5:0))%10;return e<4?"green":e<4.7?"yellow":"red"}var xs=new Un;xs.moveTo(-.14,-.066);xs.lineTo(.15,-.066);xs.lineTo(.285,0);xs.lineTo(.15,.066);xs.lineTo(-.14,.066);xs.closePath();function Op(n,t=!1){let e=new jt;e.userData.arrows=n;let i=.67+.158*(n.length-1);zn(e,.096,i,.096,t?"#6d756f":"#876545",0,-.045,0,.013);for(let[s,{x:r,z:o}]of n.entries()){let a=new jt;a.position.y=.505+s*.158,a.rotation.y=Math.atan2(-o,r),e.add(a);let c=new rs(xs,{depth:.039,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1,steps:1});c.translate(0,0,-.0195);let l=new Xt(c,Ie(t?"#377f94":["#b38a5d","#c19a68","#aa8054"][s]));a.add(l);for(let h of[-1,1])if(t){de(a,.23,.028,.007,"#f5ead0",.035,0,h*.028);let u=de(a,.076,.022,.007,"#f5ead0",.15,0,h*.029);u.rotation.z=Math.PI/4;let d=de(a,.076,.022,.007,"#f5ead0",.15,0,h*.029);d.rotation.z=-Math.PI/4,u.position.y-=.022,d.position.y+=.022}else for(let u of[-.043,.043])de(a,.019,.019,.009,"#786650",u,-.0095,h*.029)}return Ke(e)}var gn=60,_o=([n,t],[e,i])=>Math.hypot(e-n,i-t),fc=n=>n.slice(1).reduce((t,e,i)=>t+_o(n[i],e),0);function dc(n,t){let e=[[0,t.left,1],[0,t.right+1,-1],[1,t.top,1],[1,t.bottom+1,-1]],i=Array.from({length:192},(s,r)=>{let o=r*Math.PI/96;return[n[0]+gn*Math.cos(o),n[1]+gn*Math.sin(o)]});for(let[s,r,o]of e){let a=c=>(c[s]-r)*o>=0;i=i.flatMap((c,l,h)=>{let u=h[(l+h.length-1)%h.length];if(a(u)===a(c))return a(c)?[c]:[];let d=(r-u[s])/(c[s]-u[s]),p=u.map((x,g)=>g===s?r:x+(c[g]-x)*d);return a(c)?[p,c]:[p]})}return{outline:i,contains:s=>s[0]>=t.left&&s[0]<t.right+1&&s[1]>=t.top&&s[1]<t.bottom+1&&Math.hypot(s[0]-n[0],s[1]-n[1])<=gn}}var uc=(n,t,e)=>n===wt?{x:t,z:e,axes:wt}:{x:e,z:t,axes:Jt},jh=(n,t)=>Math.ceil(n-t/2-.5-1e-9);function Qh(n,t,e){if(n.length<2)return n;n=or(n,.18);let i=fi(t),s=[...n];for(let[r,o]of[[0,1],[n.length-1,-1]]){let a=n[r],c=n[r+o],l=_o(a,c);if(l<.24)continue;let h=[(c[0]-a[0])/l,(c[1]-a[1])/l],u=.58,d=g=>{let m=_o(a,g);m<u&&_o(c,g)>=.24&&(u=m,s[r]=g)};for(let g of i.values())for(let[m,[f,y]]of ar(g))h[0]*f+h[1]*y>.76&&d(m);let p=Math.floor(a[0]),x=Math.floor(a[1]);for(let g=p-1;g<=p+1;g++)for(let m=x-1;m<=x+1;m++){let f=t.get(ht({x:g,z:m}));if(!f||f.bridgeId||f.approachBridgeId||f.roadCurveId||![wt,Jt].includes(f.axes))continue;let y=f.axes===wt?0:1;if(Math.abs(h[y])<.93)continue;let _=Ye(t,f,f.axes),M=Math.sign(h[y]);if(_.width!==e||_.cells.some(S=>t.get(ht(uc(f.axes,_.t+M,f.axes===wt?S.z:S.x)))?.axes&f.axes))continue;let b=(_.lo+_.hi+1)/2;d(f.axes===wt?[_.t+.5,b]:[b,_.t+.5])}}return s}function dr(n,t){let e=or(n.filter((h,u)=>!u||_o(n[u-1],h)>.001),.18),i=fc(e),s=[],r=[],o=[],a=new Map,c=h=>{for(let u of h){let d=ht(u);a.set(d,{...u,axes:u.axes|(a.get(d)?.axes??0)})}},l=h=>({points:e,length:i,slices:s,corners:r,steps:o,cells:[...a.values()],error:h});if(i<.24)return l("Ch\u1ECDn \u0111i\u1EC3m cu\u1ED1i kh\xE1c \u0111i\u1EC3m \u0111\u1EA7u.");if(i>gn+1e-9)return l("Tim tuy\u1EBFn d\xE0i qu\xE1 60 \u0111\u01A1n v\u1ECB.");if(!Number.isInteger(t)||t<1||t>4)return l("Ch\u1ECDn b\u1EC1 r\u1ED9ng t\u1EEB 1\xD7 \u0111\u1EBFn 4\xD7.");for(let h=1;h<e.length;h++){let[u,d]=e[h-1],[p,x]=e[h],g=p-u,m=x-d,f=Math.abs(g)>=Math.abs(m)?wt:Jt,[y,_,M,b]=f===wt?[u,p,d,m]:[d,x,u,g],S=Math.floor(y),A=Math.floor(_),P=Math.sign(A-S),E=null;for(let z=0;z<=Math.abs(A-S);z++){let H=S+z*P,k=Math.max(0,Math.min(1,(H+.5-y)/(_-y))),F=jh(M+k*b,t),O=Array.from({length:t},(Q,X)=>uc(f,H,F+X));s.push(O),c(O);let G={segment:h,point:[u+g*k,d+m*k],cells:O};if(o.push(G),t===1&&E!==null&&E!==F){let Q=Math.min(H,H-P),X=P>0?F:E,j=uc(f,Q,X),at=P>0?E:F,$=[j,uc(f,Q,at)].map(st=>({...st,axes:wt|Jt}));c($),G.cells=[...O,...$]}E=F}if(h===e.length-1)continue;let[v,w]=e[h+1];if(Math.abs(Math.atan2(g*(w-x)-m*(v-p),g*(v-p)+m*(w-x)))<Math.PI/3&&f===(Math.abs(v-p)>=Math.abs(w-x)?wt:Jt))continue;let N=jh(p,t),R=jh(x,t),D=[];for(let z=N;z<N+t;z++)for(let H=R;H<R+t;H++)D.push({x:z,z:H,axes:wt|Jt});r.push(D),c(D),o.push({segment:h,point:e[h],cells:D})}return l("")}function pc(n,t,e){let i=n.steps.findIndex(r=>r.cells.some(e));if(i<0)return null;let s=n.steps[i].cells.find(e);for(let r=i-1;r>=0;r--){let{segment:o,point:a}=n.steps[r],c=dr([...n.points.slice(0,o),a],t);if(c.error||c.cells.some(e))continue;let l=new Set(c.cells.map(ht));return{route:c,blocked:s,discarded:n.cells.filter(h=>!l.has(ht(h)))}}return{route:null,blocked:s,discarded:n.cells}}var De={bridgeLimit:6,deckThickness:.22,clearance:.3,crossSlope:.18,cutFill:.22,approachCut:.25,approachFill:.85,approachExtension:3,pillarHeight:4};var ln=(n,t)=>t===wt?n.x:n.z,$e=(n,t)=>t===wt?n.z:n.x,Ve=(n,t,e)=>n===wt?{x:t,z:e}:{x:e,z:t},pr=(n,t)=>n.x===t.x?Jt:wt,mr=n=>n===1?.35:.27,Hb=[[1,0],[-1,0],[0,1],[0,-1]],tu=(n,t)=>Math.abs(n.x-t.x)+Math.abs(n.z-t.z),eu=(n,t,e,i)=>Array.from({length:Math.abs(e-t)+1},(s,r)=>Ve(n,t+r*Math.sign(e-t),i));function Fi(n,t){if(!n.length)return[t];if(pi(n.at(-1),t))return n;let e=[...n],{x:i,z:s}=e.at(-1),r=Math.abs(t.x-i),o=Math.abs(t.z-s),a=Math.sign(t.x-i),c=Math.sign(t.z-s),l=0,h=0;for(;l<r||h<o;){l<r&&(h===o||(l+.5)*o<=(h+.5)*r)?(i+=a,l++):(s+=c,h++);let u={x:i,z:s};pi(u,e.at(-2))?e.pop():e.push(u)}return e}function nu(n,t,e){return Array.from({length:e},(i,s)=>Ve(t,ln(n,t),$e(n,t)+s))}function gc(n,t,e,i,s){let r=ln(n,t),o=$e(n,t),a=Ve(t,r+.5,o+e/2),c=({x:f,z:y})=>i(f,y),l=[],h=[],u=null,d=null,p=0;for(let f of[.02,.25,.5,.75,.98]){let y=[];for(let b=0;b<e;b++)for(let S of[.02,.25,.5,.75,.98]){let A=Ve(t,r+f,o+b+S),P=s(A.x,A.z);P&&P.kind!=="river"&&(d=P),P&&(!u||P.y>u.y)&&(u=P),y.push(c(A))}let _=c(Ve(t,r+f,o+.02)),M=c(Ve(t,r+f,o+e-.02));p=Math.max(p,Math.abs(_-M)/(e-.04)),l.push(...y),h.push({t:r+f,low:Math.min(...y),high:Math.max(...y)})}let x=[0,.25,.5,.75,1].map(f=>c(Ve(t,r+f,o+e/2))),g=[0,1].map(f=>Math.max(...Array.from({length:e*4+1},(y,_)=>c(Ve(t,r+f,o+_/4))))),m=Math.max(...x.slice(1).map((f,y)=>Math.abs(f-x[y])*4));return{...a,t:r,side:o,axis:t,water:u,prohibitedWater:d,maxCrossSlope:p,grade:m,profile:x,crossHeights:h,edgeCrown:g,y:c(a),low:Math.min(...l),high:Math.max(...l),cells:nu(n,t,e)}}function mc(n,t,e,i,s,r,o){let a=n[t-e]?.axis,c=n[t-e]?.side,l=[],h=!1;for(let u=t;u>=0&&u<n.length;u+=e){let d=n[u];if(d.axis!==a||d.side!==c||d.water||d.turn)break;l.push({station:d,i:u});let p=d.t+(d.t>=i?1:0),x=mr(r),g=p===d.t,m=d.profile[g?0:4],f=Math.abs(p-i)*x;if(Math.abs(m-s)>f+1e-6)continue;let y=Math.min(d.edgeCrown[g?0:1],m+.35,s+f),_=S=>s+(y-s)*((S-i)/(p-i)),M=[],b=!0;for(let S of l){let A=Math.max(...S.station.crossHeights.map(E=>E.high-_(E.t)));if(Math.max(...S.station.crossHeights.map(E=>_(E.t)-E.low))>De.approachFill||A>(o?De.approachCut:.05)){b=!1,h=!0;break}A>.05&&M.push(S.i)}if(b)return{heightAt:_,endIndex:u,requiredCuts:M}}return{terrainBlocked:h}}function Vb(n,t,e){let i=new Map,s=(r,o)=>{let a=ht(r);i.set(a,{...r,axes:(i.get(a)?.axes??0)|o})};for(let[r,o]of n.entries()){let a=e?.get(r),c=r?pr(n[r-1],o):null,l=r+1<n.length?pr(o,n[r+1]):null;if(c&&l&&c!==l)for(let h=0;h<t;h++)for(let u=0;u<t;u++)s({x:o.x+h,z:o.z+u},wt|Jt);else{let h=c??l??wt;for(let u of nu(a?.cell??o,h,a?.width??t))s(u,h)}}return i}function Gb(n,t,e){if(!t||n.length<3)return null;let i=(u,d)=>Math.abs(u.x-d.x)+Math.abs(u.z-d.z),s=n.reduce((u,d,p)=>i(d,t)<i(n[u],t)?p:u,0),r=Math.max(0,s-3),o=Math.min(n.length-1,s+3),a=n[r],c=n[o],l=[{cell:a,path:[a],distance:0,rank:i(a,c)}],h=new Map([[ht(a),0]]);for(let u=0;u<120&&l.length;u++){l.sort((p,x)=>x.rank-p.rank);let d=l.pop();if(pi(d.cell,c)){let p=[...n.slice(0,r),...d.path,...n.slice(o+1)];return xc({...e,cells:p,suggestDetour:!1}).error?null:p}for(let[p,x]of Hb){let g={x:d.cell.x+p,z:d.cell.z+x};if(i(g,t)>6)continue;let m=p?wt:Jt,f=gc(g,m,e.width,e.surfaceY,e.waterAt),y=e.width===1?.28:De.crossSlope,_=e.surfaceY(d.cell.x+(m===wt?.5:e.width/2),d.cell.z+(m===Jt?.5:e.width/2));if(f.water||f.cells.some(e.obstacle)||f.grade>mr(e.width)||Math.abs(f.y-_)>mr(e.width)||f.maxCrossSlope>y)continue;let M=d.distance+1,b=ht(g);M>=(h.get(b)??1/0)||(h.set(b,M),l.push({cell:g,path:[...d.path,g],distance:M,rank:M+i(g,c)}))}}return null}function Wb(n,t){let e=new Map;for(let i=1;i<n.length-1;i++){let s=n[i-1];if(s.turn||s.water)continue;let r;for(let o=i;o<Math.min(n.length-1,i+t);o++){let a=n[o];if(a.turn||a.water||a.axis!==s.axis||a.side!==s.side)break;let c=n[o+1];if(c.turn||c.water||c.axis!==s.axis||c.side!==s.side)continue;let l=n.slice(i,o+1),h=Math.min(s.y,c.y);l.every(u=>u.y<h-.05&&u.high<=h+.05)&&l.some(u=>u.low<h-.35)&&(r=o)}r!==void 0&&(e.set(i,r),i=r+1)}return e}function yo({roads:n,cells:t,width:e=1,material:i,surfaceY:s,waterAt:r,obstacle:o=()=>"",allowLeveling:a=!1,suggestDetour:c=!1,sections:l,elevated:h=!1,bridgeRetreat:u,readStation:d=(x,g,m)=>gc(x,g,m,s,r),sliced:p}){if(!t.length||!Number.isInteger(e)||e<1||e>4)return{roads:n,cells:[],error:"Ch\u1ECDn b\u1EC1 r\u1ED9ng \u0111\u01B0\u1EDDng t\u1EEB 1 \u0111\u1EBFn 4 \xF4.",errorCell:t[0]??null,bridges:[],gradeEdits:[],width:e};let x=p?.footprint??Vb(t,e,l),g=[...x.values()],m={roads:n,cells:g,error:"",errorCell:null,bridges:[],gradeEdits:[],width:e},f=(v,w,I=!1)=>({...m,error:v,errorCell:w,detour:I&&c?Gb(t,w,{roads:n,width:e,material:i,surfaceY:s,waterAt:r,obstacle:o,allowLeveling:a}):null}),y=new Set;for(let[v,w]of[[0,t[1]],[t.length-1,t.at(-2)]]){if(p)break;if(!w)continue;let I=l?.get(v),N=I?.cell??t[v],R=I?.width??e,D=pr(t[v],w),z=nu(N,D,R),H=n.get(ht(N));if(H?.approachBridgeId&&H.axes===D&&z.every(k=>n.get(ht(k))?.approachBridgeId===H.approachBridgeId)&&Ye(n,H,D).width===R)for(let k of z)y.add(ht(k))}for(let v of g){let w=ht(v),I=n.get(w);if(p?.preserved.has(w))continue;if(I?.bridgeId||I?.approachBridgeId&&(!y.has(w)||I.axes!==v.axes))return f("\u0110o\u1EA1n n\xE0y thu\u1ED9c c\u1EA7u ho\u1EB7c \u0111\u01B0\u1EDDng d\u1EABn \u0111ang c\xF3.",v);let N=o(v);if(N)return f(N,v,!0)}let _=p?.stations??t.map((v,w)=>{let I=w?pr(t[w-1],v):null,N=w+1<t.length?pr(v,t[w+1]):null,R=l?.get(w),D={...d(R?.cell??v,I??N??wt,R?.width??e)};D.width=R?.width??e;let z=ht(R?.cell??v);if(y.has(z)){let H=n.get(z);D.y=H.roadY,D.profile=D.profile.map((k,F)=>H.roadStartY+(H.roadEndY-H.roadStartY)*F/4),D.grade=Math.abs(H.roadEndY-H.roadStartY),D.maxCrossSlope=0}if(I&&N&&I!==N){D.turn=!0;for(let H of[wt,Jt])for(let k=0;k<e;k++){let F=Ve(H,ln(v,H)+k,$e(v,H)),O=d(F,H,e);O.water&&(!D.water||O.water.y>D.water.y)&&(D.water=O.water),O.prohibitedWater&&(D.prohibitedWater=O.prohibitedWater),D.maxCrossSlope=Math.max(D.maxCrossSlope,O.maxCrossSlope),D.grade=Math.max(D.grade,O.grade)}}return D}),M=new Map(n);for(let[v,w]of x){let I=n.get(v);p?.preserved.has(v)||I&&(I.axes&w.axes)===w.axes||M.set(v,{...I,...w,material:I?.material??i,axes:(I?.axes??0)|w.axes})}let b=new Map,S=[],A=[],P=h?Wb(_,De.bridgeLimit):new Map;for(let v=0;v<_.length;v++){let w=_[v],I=P.has(v);if(!w.water&&!I)continue;let N=P.get(v)??v;for(;!I&&_[N+1]?.water;)N++;let R=v,D=N;if(!I&&u&&!S.length){if(v-=u[0],N+=u[1],v<1||N>=_.length-1||N-v+1>De.bridgeLimit||_.slice(v,R).some(tt=>tt.water)||_.slice(D+1,N+1).some(tt=>tt.water))return f("Ch\u01B0a \u0111\u1EE7 \u0111\u1EA5t kh\xF4 \u0111\u1EC3 l\xF9i \u0111\u1EA7u c\u1EA7u.",t[R]);w=_[v]}let z=_.slice(v,N+1),H=z.find(tt=>tt.prohibitedWater);if(H)return f("Ch\u1EC9 b\u1EAFc c\u1EA7u qua l\xF2ng su\u1ED1i, ch\u1EEBa kho\u1EA3ng c\xE1ch v\u1EDBi th\xE1c v\xE0 bi\u1EC3n.",t[v+z.indexOf(H)]);if(z.some(tt=>tt.axis!==w.axis||tt.side!==w.side||tt.turn||tt.width!==e))return f("C\u1EA7u ph\u1EA3i \u0111i th\u1EB3ng qua s\xF4ng, h\xE3y r\u1EBD h\u01B0\u1EDBng sau khi l\xEAn b\u1EDD.",t[v]);if(!v||N===_.length-1)return f("K\xE9o t\u1EDBi b\u1EDD b\xEAn kia \u0111\u1EC3 xem c\u1EA7u.",t[v]);if(z.length>De.bridgeLimit)return f(`Nh\u1ECBp c\u1EA7u t\u1ED1i \u0111a ${De.bridgeLimit} \xF4.`,t[v]);let k=_[v-1],F=_[N+1];if(k.axis!==w.axis||k.side!==w.side||F.axis!==w.axis||F.side!==w.side||k.turn||F.turn)return f("C\u1EA7u ph\u1EA3i \u0111i th\u1EB3ng qua s\xF4ng, h\xE3y r\u1EBD h\u01B0\u1EDBng sau khi l\xEAn b\u1EDD.",t[v]);let O=w.t>k.t,G=w.t+(O?0:1),Q=_[N].t+(O?1:0),X=I?null:Math.max(...z.filter(tt=>tt.water).map(tt=>tt.water.y));for(let tt of z)for(let it of[tt.t,tt.t+1])for(let Mt=0;Mt<=e*4;Mt++){let et=Ve(tt.axis,it,tt.side+Mt/4),L=r(et.x,et.z);L?.kind==="river"&&(X=Math.max(X,L.y))}let j=z.filter(tt=>!tt.water).reduce((tt,it)=>Math.max(tt,Math.max(it.high,...it.edgeCrown)+De.deckThickness),-1/0),at=Math.max(k.y,F.y,j,I?-1/0:X+De.clearance+De.deckThickness),$=at,st=mc(_,v-1,-1,G,$,e,a),rt=mc(_,N+1,1,Q,$,e,a),lt=(tt,it)=>tt.heightAt&&it.heightAt?tt.requiredCuts.length+it.requiredCuts.length:1/0;for(let tt=1;tt<=12&&lt(st,rt);tt++){let it=at+tt*.025,Mt=mc(_,v-1,-1,G,it,e,a),et=mc(_,N+1,1,Q,it,e,a);lt(Mt,et)<lt(st,rt)&&($=it,st=Mt,rt=et)}if(!st.heightAt||!rt.heightAt){let tt=!st.heightAt,Mt=(tt?st:rt).terrainBlocked?"\u0110\u01B0\u1EDDng d\u1EABn c\u1EA7u b\u1ECB ch\xF4n ho\u1EB7c cao qu\xE1 so v\u1EDBi n\u1EC1n. Th\u1EED m\u1ED9t v\u1ECB tr\xED b\u1EDD kh\xE1c ho\u1EB7c san \u0111\u1EA5t.":tt?"L\xF9i \u0111i\u1EC3m b\u1EAFt \u0111\u1EA7u \u0111\u1EC3 \u0111\u1EE7 \u0111\u01B0\u1EDDng d\u1EABn l\xEAn c\u1EA7u.":"K\xE9o xa h\u01A1n \u0111\u1EC3 \u0111\u1EE7 \u0111\u01B0\u1EDDng d\u1EABn l\xEAn c\u1EA7u.";return f(Mt,t[tt?v-1:N+1])}if(z.some(tt=>$-De.deckThickness-tt.low>De.pillarHeight))return f("V\u1EF1c qu\xE1 s\xE2u, kh\xF4ng th\u1EC3 d\u1EF1ng tr\u1EE5 \u0111\u1EE1.",t[v]);let pt=z.flatMap(tt=>tt.cells),Et=Math.min(G,Q),B=Math.max(G,Q),xt=`bridge:${w.axis}:${w.side}:${Et}:${B}`,nt=new Set([...st.requiredCuts,...rt.requiredCuts]);for(let tt=st.endIndex;tt<=rt.endIndex;tt++){let it=_[tt],Mt=tt>=v&&tt<=N,et=Mt?()=>$:tt<v?st.heightAt:rt.heightAt;if(b.has(tt))return f("Hai \u0111\u01B0\u1EDDng d\u1EABn c\u1EA7u ch\u1ED3ng nhau. Ch\u1EEBa th\xEAm \u0111\u1EA5t gi\u1EEFa hai nh\u1ECBp.",t[tt]);b.set(tt,{yAt:et,wet:Mt});let L=et(it.t),C=et(it.t+.5),K=et(it.t+1);nt.has(tt)&&A.push({x:it.x,z:it.z,y:C,width:e,axis:it.axis,startY:L,endY:K,cutOnly:!0});for(let yt of it.cells){let gt=ht(yt);if(M.get(gt).axes!==it.axis)return f("Gi\u1EEF \u0111\u01B0\u1EDDng d\u1EABn v\xE0 m\u1EB7t c\u1EA7u th\u1EB3ng, \u0111\u1EB7t n\xFAt giao tr\xEAn b\u1EDD.",yt);let vt=n.get(gt);if(vt){if(Mt||Math.abs(it.y-C)>.02||Math.abs(it.profile[0]-L)>.02||Math.abs(it.profile[4]-K)>.02||vt.axes&~it.axis)return f("\u0110\u01B0\u1EDDng d\u1EABn c\u1EA7u ch\u1EA1m \u0111\u01B0\u1EDDng hi\u1EC7n c\xF3. H\xE3y ch\u1EEBa th\xEAm \u0111\u1EA5t \u1EDF \u0111\u1EA7u c\u1EA7u.",yt);continue}let Ut=Mt?{bridgeId:xt,bridgeY:$,...I?{bridgeKind:"viaduct"}:{}}:{approachBridgeId:xt};M.set(gt,{...M.get(gt),...Ut,roadY:C,roadStartY:L,roadEndY:K})}}S.push({id:xt,axis:w.axis,width:e,y:$,maxWaterY:X,cells:pt,...I?{kind:"viaduct"}:{},start:Ve(w.axis,Et,w.side+e/2),end:Ve(w.axis,B,w.side+e/2)}),v=N}let E=new Map;for(let[v,w]of _.entries()){let I=_[v-1];if(b.get(v))continue;let R=I&&(b.get(v-1)?.yAt(I.t+.5)??E.get(v-1)??I.y),D=I?Math.hypot(w.x-I.x,w.z-I.z):1,z=I&&D>.01?(w.y-R)/D:0,H=mr(w.width),k=w.width===1?.28:De.crossSlope,F=Math.max(Math.abs(z),w.grade),O=w.maxCrossSlope;if(F<=H&&O<=k)continue;let G=I&&Math.abs(z)>H?R+Math.sign(z)*H*D:w.y;if(a&&!w.turn&&!w.cells.some(Q=>n.has(ht(Q)))&&F<=H+.18&&O<=k+.15&&Math.max(Math.abs(w.low-G),Math.abs(w.high-G))<=De.cutFill)A.push({x:w.x,z:w.z,y:G,width:w.width,axis:w.axis}),E.set(v,G);else{let Q=O>k?`\u0110\u01B0\u1EDDng ${w.width}\xD7 nghi\xEAng ngang ${Math.round(O*100)}% t\u1EA1i \u0111\xE2y.`:`\u0110o\u1EA1n \u0111\u01B0\u1EDDng d\u1ED1c d\u1ECDc ${Math.round(F*100)}% t\u1EA1i \u0111\xE2y.`;return f(Q,t[v],!0)}}for(let v of g)for(let w of[wt,Jt]){if(p?.preserved.has(ht(v))||!(v.axes&w))continue;let I=Ye(M,M.get(ht(v)),w);if(I.width>4)return f("\u0110\u01B0\u1EDDng r\u1ED9ng t\u1ED1i \u0111a 4 \xF4.",v);if(I.cells.filter(R=>R.bridgeId||R.approachBridgeId).some(R=>(n.has(ht(R))?Ye(n,n.get(ht(R)),w).width:e)!==I.width))return f("Gi\u1EEF nguy\xEAn b\u1EC1 r\u1ED9ng m\u1EB7t c\u1EA7u v\xE0 \u0111\u01B0\u1EDDng d\u1EABn.",v)}for(let[v,w]of l??[]){if(!w.taper)continue;let I=_[v],{startCenter:N,endCenter:R,startWidth:D,endWidth:z}=w.taper,H=Math.floor(Math.min(N-D/2,R-z/2)),k=Math.ceil(Math.max(N+D/2,R+z/2)),F=d(Ve(I.axis,I.t,H),I.axis,k-H),O=F.cells.find(Q=>o(Q)||n.has(ht(Q))&&!I.cells.some(X=>pi(X,Q)));if(F.water||O)return f("Ch\u1EEBa th\xEAm \u0111\u1EA5t hai b\xEAn \u0111\u1EC3 n\u1ED1i \u0111\xFAng b\u1EC1 r\u1ED9ng c\u1EA7u.",O??t[v]);for(let Q of F.cells)x.has(ht(Q))||g.push({...Q,axes:I.axis});let G=_[v+1];if(v===_.length-2&&y.has(ht(G.cells[0]))){let Q=I.t<G.t,X=G.profile[Q?0:4],j=I.profile[Q?0:4];if(Math.abs(X-j)>mr(I.width))return f("\u0110\u1EA7u \u0111\u01B0\u1EDDng d\u1EABn cao qu\xE1 so v\u1EDBi n\u1EC1n.",t[v]);let at=Q?j:X,$=Q?X:j;for(let st of I.cells){let rt=ht(st);n.has(rt)||M.set(rt,{...M.get(rt),roadStartY:at,roadEndY:$,roadY:(at+$)/2})}}for(let Q of I.cells){let X=ht(Q);n.has(X)||M.set(X,{...M.get(X),taper:w.taper})}}return{...m,roads:M,bridges:S,gradeEdits:A,route:t}}function iu({route:n,roads:t,width:e,surfaceY:i,waterAt:s,...r}){let o=(x,g,m=!1)=>({roads:t,width:e,cells:n.cells,bridges:[],gradeEdits:[],error:x,errorCell:g,legacyBridge:m});if(n.error)return o(n.error);let a=new Set,c=fi(t);for(let x of n.cells){let g=ht(x),m=c.get(t.get(g)?.roadCurveId);if(!m)continue;if(!ar(m).some(([[y,_],[M,b]])=>(x.x+.5-y)*M+(x.z+.5-_)*b<-.7?!1:[[n.points[0],n.points[1]],[n.points.at(-1),n.points.at(-2)]].some(([A,P])=>Math.hypot(A[0]-y,A[1]-_)<=.58&&(P[0]-A[0])*M+(P[1]-A[1])*b>.76*Math.hypot(P[0]-A[0],P[1]-A[1]))))return o("N\u1ED1i \u0111\u01B0\u1EDDng t\u1EA1i \u0111\u1EA7u d\u1EA3i cong c\xF3 s\u1EB5n.",x);a.add(g)}let l=(x,g)=>gc(x,g,e,i,s),h=n.slices.map(([x])=>({...l(x,x.axes),width:e})),u=n.corners.flatMap(x=>[...x.filter(g=>g.z===x[0].z).map(g=>l(g,Jt)),...x.filter(g=>g.x===x[0].x).map(g=>l(g,wt))]);if([...h,...u].some(x=>x.water)||n.cells.some(x=>{let g=t.get(ht(x));return g?.bridgeId||g?.approachBridgeId||[.02,.5,.98].some(m=>[.02,.5,.98].some(f=>s(x.x+m,x.z+f)))}))return o("Th\u1EED c\u0103n c\u1EA7u theo tuy\u1EBFn hi\u1EC7n c\xF3.",void 0,!0);let d=u.find(x=>x.grade>mr(e)||x.maxCrossSlope>(e===1?.28:De.crossSlope));if(d)return o("G\xF3c cua qu\xE1 d\u1ED1c.",d.cells[0]);let p=new Map(n.cells.map(x=>[ht(x),x]));return yo({...r,roads:t,width:e,surfaceY:i,waterAt:s,cells:n.slices.map(x=>x[0]),sliced:{footprint:p,stations:h,preserved:a}})}function Bp(n,t){if(n.error||!n.route?.length)return n;let e=n.route.map(({x:s,z:r})=>[s+.5,r+.5]),i=Math.max(t.length,fc(e));return{...n,length:i,error:i>gn+1e-9?"Tuy\u1EBFn v\xE0 \u0111\u01B0\u1EDDng d\u1EABn d\xE0i qu\xE1 60 \u0111\u01A1n v\u1ECB.":""}}function Xb(n){let{roads:t,cells:e,width:i}=n;if(e.length<2)return[];let s=e.at(-1),r=[];for(let o=s.x-2;o<=s.x+2;o++)for(let a=s.z-2;a<=s.z+2;a++){let c=t.get(ht({x:o,z:a}));if(!c?.approachBridgeId||tu(s,c)>2)continue;let l=c.axes;if(l!==wt&&l!==Jt)continue;let h=Ye(t,c,l);if($e(c,l)!==h.lo)continue;let u=ln(c,l),d=$e(c,l);for(let p of[-1,1]){let x=t.get(ht(Ve(l,u-p,d)));if((x?.bridgeId??x?.approachBridgeId)!==c.approachBridgeId)continue;let g=t.get(ht(Ve(l,u+p,d)));if((g?.bridgeId??g?.approachBridgeId)===c.approachBridgeId)continue;let m=h.width,f=Math.abs(i-m),y=Math.floor((m-i)/2),_=Ve(l,u,d+y);for(let M=e.length-2;M>=Math.max(0,e.length-9);M--){let b=e[M];if((ln(b,l)-u)*p<=f||Math.abs($e(b,l)-$e(_,l))>2)continue;let A=Ve(l,ln(b,l),$e(_,l)),P=Fi(e.slice(0,M+1),A),E=eu(l,ln(A,l),u,$e(_,l)).slice(1),v=[...P,...E];if(new Set(v.map(ht)).size!==v.length)continue;let w=new Map;for(let I=0;I<f+1;I++){let N=v.length-1-I,R=m+Math.sign(i-m)*Math.min(I,f);w.set(N,{width:R,cell:Ve(l,ln(v[N],l),d+Math.floor((m-R)/2))})}for(let I=1;I<=f;I++){let N=v.length-1-I,R=w.get(N),D=w.get(N+1),[z,H]=p<0?[R,D]:[D,R];R.taper={startCenter:$e(z.cell,l)+z.width/2,endCenter:$e(H.cell,l)+H.width/2,startWidth:z.width,endWidth:H.width}}r.push({cells:v,sections:w,score:tu(s,c)+e.length-M})}}}return r.sort((o,a)=>o.score-a.score)}function qb(n){let{cells:t}=n,e=t[0],i=t.at(-1);if(!e||!i)return[];let s=Math.abs(e.x-i.x)>=Math.abs(e.z-i.z)?wt:Jt;return[s,s===wt?Jt:wt].flatMap(r=>Yb(n,r))}function Yb({cells:n,width:t,waterAt:e,readStation:i},s){let r=f=>{for(let y=0;y<t;y++)for(let _ of[.02,.5,.98]){let M=Ve(s,ln(f,s)+.5,$e(f,s)+y+_);if(e(M.x,M.z)?.kind==="river")return!0}return!1},o=n.findIndex(r),a=n.findLastIndex(r);if(o<1||a===n.length-1)return[];let c=n[o-1],l=n[a+1],h=$e(c,s),u=$e(l,s);if(Math.abs(h-u)>2)return[];if(n.slice(o,a+1).some(f=>Math.abs($e(f,s)-h)>2))return[];if(!Math.sign(ln(l,s)-ln(c,s)))return[];let p=[Math.max(0,o-4),0],x=[Math.min(n.length-1,a+4),n.length-1],g=[...new Set([h,u,Math.round((h+u)/2),h-1,h+1,h-2,h+2])],m=[];for(let f of g)for(let y=0;y<2;y++){let _=p[y],M=x[y];if(Math.abs($e(n[_],s)-f)>2||Math.abs($e(n[M],s)-f)>2)continue;let b=eu(s,ln(n[_],s),ln(n[M],s),f),S=v=>!i(v,s,t).water;if(!S(b[0])||!S(b.at(-1)))continue;let A=_?Fi(n.slice(0,_+1),b[0]):[b[0]],P=M<n.length-1?Fi([b.at(-1)],n[M]).slice(1).concat(n.slice(M+1)):[],E=[...A,...b.slice(1),...P];E.some((v,w)=>w&&tu(v,E[w-1])!==1)||new Set(E.map(ht)).size===E.length&&m.push(E)}return m}function Fp(n,t){let{cells:e}=n;if(!/đường dẫn lên cầu|Đường dẫn cầu bị chôn/.test(t.error)||e.length<2)return t;let i=(o,a,c)=>{let l=pr(o,a),h=ln(o,l),u=Math.sign(h-ln(a,l));return eu(l,h,h+c*u,$e(o,l)).slice(1)},s=o=>{for(let a=o?0:1;a<=De.approachExtension*2;a++)for(let c=0;c<=De.approachExtension;c++){let l=a-c;if(l<0||l>De.approachExtension)continue;let h=[...i(e[0],e[1],c).reverse(),...e,...i(e.at(-1),e.at(-2),l)];if(new Set(h.map(ht)).size!==h.length)continue;let u=yo({...n,cells:h,suggestDetour:!1,bridgeRetreat:o});if(!u.error&&u.bridges.length===1)return u}return null},r=s(void 0);if(r)return r;if(/bị chôn/.test(t.error))for(let o=1;o<=De.approachExtension;o++)for(let a=0;a<=o;a++){let c=s([a,o-a]);if(c)return c}return t}function xc(n){let t={width:1,...n};if(t.assisted){let i=new Map;t.readStation=(s,r,o)=>{let a=`${ht(s)}:${r}:${o}`;return i.has(a)||i.set(a,gc(s,r,o,t.surfaceY,t.waterAt)),i.get(a)}}let e=yo(t);if(!t.assisted||t.cells.length<2||!Number.isInteger(t.width)||t.width<1||t.width>4||!e.error&&e.bridges.length)return e;if(e.error){let i=Fp(t,e);if(!i.error)return i;if(/đi thẳng qua sông|đường dẫn lên cầu|Đường dẫn cầu bị chôn/.test(e.error))for(let s of qb(t)){let r={...t,cells:s,suggestDetour:!1},o=Fp(r,yo(r));if(!o.error&&o.bridges.length===1)return o}}for(let i of[t.cells,[...t.cells].reverse()])for(let s of Xb({...t,cells:i})){let r=yo({...t,...s,suggestDetour:!1});if(!r.error)return r}return e}var xn={dirt:["#c4a47b","#9e7b54","#dbc49c"],stone:["#77766c","#8b8778","#ded7c5"],asphalt:["#50575d","#8c8f87","#f9efd9"]},vo="#d9d6c8",_s=n=>n===4?[-.62,0,.62]:[0];var $b=new Re({color:"#9b815d",roughness:.86,side:Pe}),kp={dirt:"C\u1EA7u g\u1ED7",stone:"C\u1EA7u \u0111\xE1",asphalt:"C\u1EA7u b\xEA t\xF4ng"};function Hp(n){return n.every(t=>t.material==="asphalt")?"asphalt":n.some(t=>t.material==="dirt")?"dirt":"stone"}function Vp(n){return kp[Hp(n)]}function _c(n,t){return(e,i)=>{let s=Math.floor(e),r=Math.floor(i),o=n.get(ht({x:s,z:r}));if(Number.isFinite(o?.roadY)||(o=[[Math.floor(e-1e-7),r],[s,Math.floor(i-1e-7)],[Math.floor(e-1e-7),Math.floor(i-1e-7)]].map(([l,h])=>n.get(ht({x:l,z:h}))).find(l=>Number.isFinite(l?.roadY))),!Number.isFinite(o?.roadY))return t(e,i);if(!Number.isFinite(o.roadStartY)||!Number.isFinite(o.roadEndY))return o.roadY;let a=o.axes===wt?e-o.x:i-o.z;return kt.lerp(o.roadStartY,o.roadEndY,kt.clamp(a,0,1))}}function Gp(n,t,e,i){let s=[];for(let a of n.values())if(!(a.bridgeId||a.approachBridgeId||a.roadCurveId))for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]]){if(n.has(ht({x:a.x+c,z:a.z+l})))continue;let h=u=>{let d=a.x+(c?.5+c*.47:u),p=a.z+(l?.5+l*.47:u),x=d+c*.21,g=p+l*.21,m=t(d,p)+.034,f=e(x,g);return{top:[d,m,p],bottom:[x,Math.min(m,f-.025),g],cut:i(x,g)-f}};for(let u=0;u<4;u++){let d=h(u/4),p=h((u+1)/4);Math.max(d.cut,p.cut)<.035||Math.max(d.top[1]-d.bottom[1],p.top[1]-p.bottom[1])<.15||s.push(...d.top,...d.bottom,...p.top,...p.top,...d.bottom,...p.bottom)}}if(!s.length)return null;let r=new ae().setAttribute("position",new Gt(s,3));r.computeVertexNormals();let o=new Xt(r,$b);return o.receiveShadow=!0,o}function Wp(n,t){let e=new jt;e.name="C\u1EA7u ng\u01B0\u1EDDi ch\u01A1i";let i=new Map;for(let r of n.values())r.bridgeId&&(i.has(r.bridgeId)||i.set(r.bridgeId,[]),i.get(r.bridgeId).push(r));for(let r of i.values()){let o=new jt,a=Hp(r);o.name=kp[a];let c=r[0].axes,[l,h]=c===wt?["x","z"]:["z","x"],u=Math.min(...r.map(E=>E[l])),d=Math.max(...r.map(E=>E[l]))+1,p=Math.min(...r.map(E=>E[h])),x=Math.max(...r.map(E=>E[h]))+1,g=r[0].bridgeY+.035,m=g-De.deckThickness,f=d-u,y=x-p,_=(E,v,w,I,N,R,D)=>c===wt?de(o,E,v,w,I,N,R,D):de(o,w,v,E,I,D,R,N),M=r.filter(E=>E.material==="asphalt"),b=(p+x)/2,S=(u+d)/2;if(a==="stone"){let E=new Un;E.moveTo(u,g),E.lineTo(u,m);let v=f*8;for(let N=1;N<=v;N++){let R=N/v;E.lineTo(u+R*f,m+Math.sin(R*Math.PI)*.145)}E.lineTo(d,g),E.closePath();let w=new rs(E,{depth:y,bevelEnabled:!1});c===wt?w.translate(0,0,p):w.rotateY(-Math.PI/2).translate(x,0,0);let I=new Xt(w,Ie("#8f8c7e"));I.castShadow=I.receiveShadow=!0,o.add(I)}else _(f,De.deckThickness,y,a==="asphalt"?"#90958f":"#856145",S,m,b);for(let E of r){if(E.material==="dirt")for(let v=0;v<5;v++)_(.188,.021,.99,(v+E[l])%3?"#bb9063":"#af8056",E[l]+(v+.5)/5,g-.016,E[h]+.5);if(E.material==="stone")for(let v=0;v<5;v++)for(let w=0;w<4;w++){let I=["#a6a297","#8f8e83","#b4b0a4"][(v*2+w+Math.abs(E[l]))%3];_(.181,.021,.228,I,E[l]+(v+.5)/5,g,E[h]+(w+.5)/4)}}for(let E of M){let v=E[l]+.5,w=E[h];_(1,.012,1,xn.asphalt[0],v,g,w+.5),w===p&&_(1,.004,.038,vo,v,g+.013,p+.158),w===x-1&&_(1,.004,.038,vo,v,g+.013,x-.158)}if(y>=2){let E=new Map;for(let v of M)E.set(v[l],(E.get(v[l])??0)+1);for(let[v,w]of E)if(w===y)for(let I of _s(y))_(.54,.004,.055,xn.asphalt[2],v+.5,g+.014,b+I)}let A=(E,v)=>c===wt?t(E,v):t(v,E),P=(E,v,w,I,N)=>{let R=A(E,v);R<m&&_(w,m-R+.08,I,N,E,R-.08,v)};for(let E of[p+.08,x-.08]){if(a==="stone"){_(f,.18,.13,"#8e897b",S,g,E);for(let w=0;w<f*4;w++)_(.237,.051,.17,w%3?"#c1b9a7":"#aaa393",u+(w+.5)/4,g+.18,E);for(let w of[u+.14,d-.14])P(w,E,.27,.19,"#8f8c7e");continue}let v=a==="asphalt";_(f,.05,.055,v?"#b4c0bf":"#a3764d",S,g+.26,E),_(f,.038,.044,v?"#899a9b":"#946840",S,g+.13,E);for(let w=0;w<=f;w++){let I=kt.clamp(u+w,u+.07,d-.07),N=v?.063:.105;_(N,.32,N,v?"#6c7b7c":"#765135",I,g,E),!v&&(w%2||f===1)&&w<f&&P(I,E,.18,.18,"#755944")}}if(a==="asphalt")for(let E=u+Math.min(.65,f/2);E<d;E+=2.5)P(E,b,.28,y*.47,"#a2a59c");e.add(Ke(o))}let s=[];for(let r of n.values()){if(!r.approachBridgeId||!Number.isFinite(r.roadStartY)||!Number.isFinite(r.roadEndY))continue;let o=r.axes===wt;for(let a of[0,1]){if(n.get(ht({x:r.x+(o?0:a*2-1),z:r.z+(o?a*2-1:0)}))?.approachBridgeId===r.approachBridgeId)continue;let l=r.x+(o?0:a),h=r.z+(o?a:0);for(let u=0;u<4;u++){let d=g=>{let m=l+(o?g:0),f=h+(o?0:g),y=kt.lerp(r.roadStartY,r.roadEndY,g)+.032;return{top:[m,y,f],bottom:[m,Math.min(y,t(m,f)-.015),f]}},p=d(u/4),x=d((u+1)/4);s.push(...p.top,...p.bottom,...x.top,...x.top,...p.bottom,...x.bottom)}}}if(s.length){let r=new ae().setAttribute("position",new Gt(s,3));r.computeVertexNormals();let o=new Xt(r,Ie("#a68a60",{side:Pe}));o.castShadow=o.receiveShadow=!0,e.add(o)}return e}var xr=new _t(vo),yc=[[0,-1],[1,0],[0,1],[-1,0]],Zb=[[0,0],[1,0],[1,1],[0,1]],ru=new Re({vertexColors:!0,roughness:.94,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});function vc(n,t,e,i=ru,s=null){let r=new ae;r.setAttribute("position",new Gt(n,3)),r.setAttribute("color",new Gt(t,3)),s?.length&&r.setAttribute("uv",new Gt(s,2)),r.setIndex(e),r.computeVertexNormals();let o=new Xt(r,i);return o.receiveShadow=!0,o}function Mo(n,t,e,i,s,r,o=i,a=4){let{positions:c,colors:l,indices:h}=n,u=c.length/3,d=(x,g,m)=>{c.push(x,s(x,g)+r,g),l.push(m.r,m.g,m.b)};d(...e,i);let p=[];for(let[x,g]of t.entries()){let m=t[(x+1)%t.length];for(let f=0;f<a;f++){let y=f/a;p.push([kt.lerp(g[0],m[0],y),kt.lerp(g[1],m[1],y)])}}for(let[x,g]of p)d((x+e[0])/2,(g+e[1])/2,i);for(let[x,g]of p)d(x,g,o);for(let x=0;x<p.length;x++){let g=u+1+x,m=u+1+(x+1)%p.length,f=g+p.length,y=m+p.length;h.push(u,m,g,g,m,f,f,m,y)}}function ys(n,t,e,i,s,r,o,a){let c=Zb.map(([l,h])=>[t+(l-.5)*i,e+(h-.5)*s]);Mo(n,c,[t,e],r,o,a)}var qp=["#8d8c82","#9c9b90","#aaa79c","#b5b0a2","#96948b"],Jb=["#a38f72","#b7a589","#c1ac88"],Xp=["#78834c","#96974e","#6e7c46"],Kb=[[-.35,-.5],[.32,-.5],[.5,-.24],[.48,.28],[.26,.5],[-.36,.47],[-.5,.25],[-.49,-.24]];function ou(n,t,e,i,s,r,o,a,c,l,h){let u=new _t(a[Math.floor(h()*a.length)]),d=Kb.map(([p,x])=>{let g=(p+(h()-.5)*.07)*o,m=(x+(h()-.5)*.07)*r;return[t+g*i-m*s,e+g*s+m*i]});Mo(n,d,[t,e],u,l,c,u.clone().multiplyScalar(.72),1)}function jb(n,t,e,i,s,r){let o=i[0][0],a=i[1][0],c=i[0][1],l=i[2][1],h=5,u=(l-c)/h,d=(a-o)/4;for(let p=0;p<h;p++){let x=o-p%2*d/2;for(let g=0;g<5;g++){let m=Math.max(o,x+g*d),f=Math.min(a,x+(g+1)*d);f-m<.08||ou(n,t+(m+f)/2,e+c+(p+.5)*u,1,0,u-.025,f-m-.027,qp,.053+r()*.012,s,r)}}}function Yp(n,t,e,i,s,r,o,a=.05){if(ou(n,t,e,i,s,.036+o()*.034,.04+o()*.044,Jb,a,r,o),o()<.46)return;let c=new _t(Xp[Math.floor(o()*Xp.length)]),l=r(t,e)+a-.015;for(let h of[-1,0,1]){let u=o()*Math.PI*2,d=Math.cos(u)*.017,p=Math.sin(u)*.017,x=.065+o()*.07,g=n.positions.length/3,m=t+h*.018,f=[m-d,l,e-p,m+d,l,e+p,m+d*2+h*.023,l+x,e+p*2],y=[c.r*.68,c.g*.68,c.b*.68,c.r,c.g,c.b,c.r*1.15,c.g*1.15,c.b*1.15];n.positions.push(...f,...f),n.colors.push(...y,...y),n.indices.push(g,g+1,g+2,g+5,g+4,g+3)}}var Mc=()=>({positions:[],colors:[],indices:[],uvs:[]}),gr=(n,t,e)=>n.axis===wt?[t,e]:[e,t];function Ce(n,t,e,i,s,r,o){let a=n.positions.length/3,c=0;for(let[l,h]of t.entries()){l&&(c+=Math.hypot(h.x-t[l-1].x,h.z-t[l-1].z));for(let[u,d]of[e,i].entries()){let p=d*(h.scale??1),x=h.x-h.dz*p,g=h.z+h.dx*p;n.positions.push(x,(o?o(x,g,h):h.y)+r,g);let m=typeof s=="function"?s(x,g):s;n.colors.push(m.r,m.g,m.b),n.uvs&&n.uvs.push(c,u)}if(l){let u=a+(l-1)*2;n.indices.push(u,u+1,u+2,u+1,u+3,u+2)}}}function bc(n,t,e){let i=s=>kt.lerp(n[s],t[s],e);return{x:i("x"),z:i("z"),dx:i("dx"),dz:i("dz"),y:n.y===void 0?void 0:i("y"),scale:kt.lerp(n.scale??1,t.scale??1,e)}}function Qb(n,t,e){let i=0,s=t/2;for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],c=Math.hypot(a.x-o.x,a.z-o.z);if(c){for(;s<i+c;)e(bc(o,a,(s-i)/c)),s+=t;i+=c}}}function $p(n){let t=[n[0]];for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e],r=Math.ceil(Math.hypot(s.x-i.x,s.z-i.z)/.2);for(let o=1;o<=r;o++){let a=bc(i,s,o/r);(e<n.length-1||o<r)&&(a.scale=1+.026*Math.sin(a.x*6.7+a.z*8.3)+.016*Math.sin(a.x*11.3-a.z*5.6)),t.push(a)}}return t}function au(n,t,e,i,s,r){let{x:o,z:a}=t[0],c=mn(Math.round(o*173+a*271)>>>0),l=0;Qb(t,s==="stone"?.195:.31,h=>{let u=(f,y)=>i?i(f,y,h):h.y,{x:d,z:p,dx:x,dz:g}=h,m=e*h.scale/2;if(s==="stone"){let f=Math.ceil(m*2/.24),y=(m*2-.12)/f,_=-m+.06-l++%2*y/2;for(let M=0;M<=f;M++){let b=Math.max(_+M*y,-m+.06),S=Math.min(_+(M+1)*y,m-.06);if(S-b<.07)continue;let A=(b+S)/2;ou(n,d-g*A,p+x*A,x,g,S-b-.027,.17,qp,r+c()*.009,u,c)}}else for(let f of[-1,1]){if(c()<.47)continue;let y=f*(m-.04-c()*.09);Yp(n,d-g*y,p+x*y,x,g,u,c,r)}})}function Ec(n,t){let e=0;for(let i=1;i<n.length;i++){let s=n[i-1],r=n[i],o=Math.hypot(r.x-s.x,r.z-s.z);if(o){for(let a=Math.floor(e);a<e+o;a++){let c=Math.max(e,a+.23),l=Math.min(e+o,a+.77);c<l&&t([bc(s,r,(c-e)/o),bc(s,r,(l-e)/o)])}e+=o}}}function su(n,t,{points:e,width:i,material:s,continuous:r},o){let a=Yn(e),c=s==="dirt"?$p(a):a,[l,h,u]=xn[s].map(x=>new _t(x)),d=i/2-(r?0:.02);Ce(n,c,-d,d,l,.04,o);let p=(x,g,m,f)=>Ce(t,x,g-m/2,g+m/2,f,.055,o);for(let x of[-1,1])p(c,x*(d-.05),.1,s==="dirt"?l.clone().lerp(h,.46):h),s==="asphalt"&&p(c,x*(d-.14),.038,xr);if(s!=="asphalt"&&au(t,c,d*2,o,s,.062),!(i<2)){if(s==="dirt")for(let x of[-.39,.39])p(c,x,.08,h.clone().lerp(l,.5));s==="asphalt"&&Ec(c,x=>{for(let g of _s(i))p(x,g,.055,u)})}}function tE(n,t){let e=new Set(n),i=new Map,s=(d,p)=>i.set(`${d[0]},${d[1]}`,{from:d,to:p});for(let d of n){let[p,x]=d.split(",").map(Number);e.has(`${p},${x-1}`)||s([p,x],[p+1,x]),e.has(`${p+1},${x}`)||s([p+1,x],[p+1,x+1]),e.has(`${p},${x+1}`)||s([p+1,x+1],[p,x+1]),e.has(`${p-1},${x}`)||s([p,x+1],[p,x])}let r=i.values().next().value;if(!r)return null;let o=[r.from],a=r;for(;a&&(o.push(a.to),i.delete(`${a.from[0]},${a.from[1]}`),!(a.to[0]===o[0][0]&&a.to[1]===o[0][1]));)a=i.get(`${a.to[0]},${a.to[1]}`);if(o.length<4||o.at(-1)[0]!==o[0][0]||o.at(-1)[1]!==o[0][1])return null;o.pop();let c=o.reduce((d,p,x)=>{let g=o[(x+1)%o.length];return d+p[0]*g[1]-g[0]*p[1]},0),l=Math.sign(c)||1,h=o.map((d,p)=>{let x=o[(p+o.length-1)%o.length],g=o[(p+1)%o.length];if(((d[0]-x[0])*(g[1]-d[1])-(d[1]-x[1])*(g[0]-d[0]))*l<=1e-5)return{point:d,incoming:d,outgoing:d,round:!1};let f=[d[0]+(x[0]-d[0])*t,d[1]+(x[1]-d[1])*t],y=[d[0]+(g[0]-d[0])*t,d[1]+(g[1]-d[1])*t];return{point:d,incoming:f,outgoing:y,round:!0}}),u=new Un;u.moveTo(...h[0].outgoing);for(let d=1;d<h.length;d++){let p=h[d];u.lineTo(...p.incoming),p.round&&u.quadraticCurveTo(...p.point,...p.outgoing)}return u.lineTo(...h[0].incoming),h[0].round&&u.quadraticCurveTo(...h[0].point,...h[0].outgoing),u.closePath(),u}function eE(n,t,e,i){let s;if(e.outline?.length>=3){s=new Un,s.moveTo(...e.outline[0]);for(let b=1;b<e.outline.length;b++)s.lineTo(...e.outline[b]);s.closePath()}else s=tE(e.cells,e.radius);if(!s)return;let o=new Oa(s,4).toNonIndexed().attributes.position,a=[],c=(b,S,A,P,E,v,w=0)=>{let I=Math.hypot(A-b,P-S),N=Math.hypot(E-A,v-P),R=Math.hypot(b-E,S-v);if(w<3&&Math.max(I,N,R)>.65){let D=(b+A)/2,z=(S+P)/2,H=(A+E)/2,k=(P+v)/2,F=(E+b)/2,O=(v+S)/2;c(b,S,D,z,F,O,w+1),c(D,z,A,P,H,k,w+1),c(F,O,H,k,E,v,w+1),c(D,z,H,k,F,O,w+1);return}for(let[D,z]of[[b,S],[A,P],[E,v]])a.push(D,i(D,z)+.041,z)};for(let b=0;b<o.count;b+=3)c(o.getX(b),o.getY(b),o.getX(b+1),o.getY(b+1),o.getX(b+2),o.getY(b+2));let l=new ae;l.setAttribute("position",new Gt(a,3));let[h,u]=e.points,d=Math.hypot(u[0]-h[0],u[1]-h[1])||1,p=(u[0]-h[0])/d,x=(u[1]-h[1])/d,g=a.length/3,m=new Float32Array(g*2);for(let b=0;b<g;b++){let S=a[b*3],A=a[b*3+2],P=S-h[0],E=A-h[1];m[b*2]=P*p+E*x,m[b*2+1]=kt.clamp((-P*x+E*p)/e.width+.5,0,1)}l.setAttribute("uv",new Ae(m,2)),l.computeVertexNormals();let[f,y,_]=xn[e.material].map(b=>new _t(b)),M=new Xt(l,new Re({color:f,roughness:.94,side:Pe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));if(M.name="\u0110\u01B0\u1EDDng bo tr\xF2n theo \xF4",M.receiveShadow=!0,n.add(M),t&&e.points?.length>=2){let b=Yn(e.points);if(e.material==="dirt"&&e.width>=2){let S=y.clone().lerp(f,.5);for(let A of[-.34,.34])Ce(t,b,A-.04,A+.04,S,.055,i)}else e.material==="asphalt"&&e.width>=2&&Ec(b,S=>{for(let A of _s(e.width))Ce(t,S,A-.0275,A+.0275,_,.055,i)})}}function nE(n,t,e,i){let[s,r,o]=xn[e.material].map(f=>new _t(f)),{leftEdge:a,rightEdge:c,triangles:l,width:h,material:u}=e,p=n.positions.length/3;for(let[f,y,_,M]of a)n.positions.push(f,i(f,y)+.04,y),n.colors.push(s.r,s.g,s.b),n.uvs.push(_,M);let x=n.positions.length/3;for(let[f,y,_,M]of c)n.positions.push(f,i(f,y)+.04,y),n.colors.push(s.r,s.g,s.b),n.uvs.push(_,M);for(let[f,y,_,M,b,S]of l)n.indices.push((f==="L"?p:x)+y,(_==="L"?p:x)+M,(b==="L"?p:x)+S);let g=(f,y)=>f.map(([_,M],b)=>{let S=f[Math.max(0,b-1)],A=f[Math.min(f.length-1,b+1)],P=Math.hypot(A[0]-S[0],A[1]-S[1])||1,E=(A[0]-S[0])/P,v=(A[1]-S[1])/P;return{x:_,z:M,dx:E,dz:v,scale:y}}),m=u==="dirt"?s.clone().lerp(r,.46):r;if(Ce(t,g(a,1),0,.1,m,.055,i),Ce(t,g(c,1),-.1,0,m,.055,i),u==="asphalt"&&(Ce(t,g(a,1),.12,.158,xr,.055,i),Ce(t,g(c,1),-.158,-.12,xr,.055,i),h>=2)){let f=a.map(([y,_],M)=>{let b=c[Math.min(M,c.length-1)][0],S=c[Math.min(M,c.length-1)][1];return[(y+b)/2,(_+S)/2]});Ec(Yn(f),y=>{for(let _ of _s(h))Ce(t,y,_-.0275,_+.0275,o,.055,i)})}}function Zp(n,t,e,i,s="#fffdf5"){let r=Mc(),o=typeof e=="function"?e:new _t(e);Ce(r,n.stations,-n.width/2,n.width/2,o,.1,t);let a=new nn({vertexColors:!0,transparent:!0,opacity:i,depthWrite:!1}),c=vc(r.positions,r.colors,r.indices,a);c.renderOrder=5;let l=[];for(let d of[-n.width/2,n.width/2]){let p=n.stations.map(x=>{let g=x.x-x.dz*d,m=x.z+x.dx*d;return[g,t(g,m,x)+.105,m]});for(let x=1;x<p.length;x++)l.push(...p[x-1],...p[x]);if(d<0)for(let x of[n.stations[0],n.stations.at(-1)]){let g=x.x-x.dz*n.width/2,m=x.z+x.dx*n.width/2;l.push(x.x-x.dz*d,t(x.x-x.dz*d,x.z+x.dx*d,x)+.105,x.z+x.dx*d,g,t(g,m,x)+.105,m)}}let h=new ae().setAttribute("position",new Gt(l,3)),u=new Xn(h,new Ln({color:s,transparent:!0,opacity:.84,depthWrite:!1}));return u.renderOrder=7,new jt().add(c,u)}function iE(n,{x:t,z:e,radius:i,material:s},r){let o=(d,p)=>[t+Math.cos(d)*i*p,e+Math.sin(d)*i*p],a=d=>Array.from({length:32},(p,x)=>o(x*Math.PI/16,d)),c=new _t(s==="dirt"?"#aa875f":"#ccc4b0"),l=new _t("#82985a");if(Mo(n,a(.44),[t,e],c,r,.084),Mo(n,a(.34),[t,e],l,r,.098,l.clone().multiplyScalar(.87)),s!=="asphalt")return;let h=Math.max(8,Math.round(i*8)),u=new _t(xn.asphalt[2]);for(let d=0;d<h;d++){let p=Array.from({length:4},(x,g)=>{let m=(d+.2+.18*g)/h*Math.PI*2,[f,y]=o(m,.54);return{x:f,z:y,dx:-Math.sin(m),dz:Math.cos(m)}});Ce(n,p,-.026,.026,u,.056,r)}}function sE(n,t,e,i,s){let[r,o,a]=xn[e.material].map(l=>new _t(l)),c=Array.from({length:7},(l,h)=>{let u=h/6,d=kt.lerp(i.startCenter,i.endCenter,u),[p,x]=gr(e,e.t+u,d);return{x:p,z:x,dx:e.axis===wt?1:0,dz:e.axis===Jt?1:0,scale:kt.lerp(i.startWidth,i.endWidth,u)}});Ce(n,c,-.49,.49,r,.035,s);for(let l of[-1,1])Ce(t,c,l*.46-.027,l*.46+.027,o,.05,s),e.material==="asphalt"&&Ce(t,c,l*.4-.012,l*.4+.012,xr,.053,s);e.material==="asphalt"&&Math.min(i.startWidth,i.endWidth)>=2&&Ce(t,c.slice(2,5),-.015,.015,a,.055,s),e.material!=="asphalt"&&au(t,c,.98,s,e.material,.058)}function rE(n,t,e,i,s){if(!e)return;let[r,o,a]=xn[e].map(p=>new _t(p)),c=i.at(-1),l=[...i,{...c,x:c.x+c.dx*.52,z:c.z+c.dz*.52}],h=e==="dirt"?$p(l):l,u=Ja/2,d=s&&((p,x,g)=>Math.max(g.y,s(p,x)));Ce(n,h,-u,u,r,.059,d);for(let p of[-1,1]){let[x,g]=[p*(u-.09),p*u].sort((m,f)=>m-f);Ce(t,h,x,g,e==="dirt"?r.clone().lerp(o,.46):o,.065,d)}if(e==="asphalt"){for(let p of[-1,1]){let x=p*(u-.15);Ce(t,h,x-.019,x+.019,xr,.068,d)}Ec(h,p=>Ce(t,p,-.027,.027,a,.068,d))}if(e!=="asphalt"&&au(t,h,u*2,d,e,.073),e==="dirt"){let p=new _t("#be9a6c");for(let x of[-.34,.34])Ce(t,h,x-.055,x+.055,p,.063,d)}}function oE(n,t){let e=new _t("#c2a271");for(let i of[ja,Qa])Ce(n,i,-.45,.45,e,.052);aE(n,t,hr)}function aE(n,t,e){Ce(n,e,-.59,.59,new _t("#967151"),.035);for(let i=1;i<e.length;i++){let s=i%3===0?"#ad865f":i%3===1?"#ba9469":"#a88058";Ce(n,e.slice(i-1,i+1),-.56,.56,new _t(s),.043)}for(let i of[-1,1]){let s;for(let[r,o]of e.entries()){if(r%4)continue;let a=new V(o.x-o.dz*.56*i,o.y+.037,o.z+o.dx*.56*i);if(de(t,.085,.36,.085,"#8d6a49",a.x,a.y,a.z),r%8===0&&r>0&&r<e.length-1&&de(t,.13,a.y+1.57,.14,"#746149",a.x,-1.57,a.z),s){let c=a.clone().sub(s);de(t,c.length()+.02,.063,.065,"#ae865d",(a.x+s.x)/2,(a.y+s.y)/2+.25,(a.z+s.z)/2).quaternion.setFromUnitVectors(new V(1,0,0),c.normalize())}s=a}}}function cE(n,t,e,i,s,r){let o=new jt;o.name="Bi\u1EC3n ch\u1EC9 \u0111\u01B0\u1EDDng";for(let{cells:a,directions:c}of Oh(n,t)){if(c.length<3||a.some(M=>r.has(M.roadCurveId)))continue;let l=c.find(({x:M,z:b})=>!c.some(S=>S.x===-M&&S.z===-b))??c.find(({z:M})=>M===1),h=Math.min(...a.map(M=>M.x)),u=Math.max(...a.map(M=>M.x))+1,d=Math.min(...a.map(M=>M.z)),p=Math.max(...a.map(M=>M.z))+1,x=(h+u)/2+l.x*((u-h)/2+.34),g=(d+p)/2+l.z*((p-d)/2+.34),m=[];for(let M of[.36,.72])for(let b of[h-M,u+M])for(let S of[d-M,p+M])m.push({x:b,z:S});m.sort((M,b)=>Math.hypot(M.x-x,M.z-g)-Math.hypot(b.x-x,b.z-g));let f=({x:M,z:b})=>{if(i.some(A=>Math.hypot(M-A.x,b-A.z)<A.radius+.24))return!1;let S=e(M,b);return yc.every(([A,P])=>Math.abs(S-e(M+A*.24,b+P*.24))<.16)},y=m.find(({x:M,z:b})=>{let S={x:Math.floor(M),z:Math.floor(b)};return!n.has(ht(S))&&!s(S)&&f({x:M,z:b})});if(!y){let M=l.x?wt:Jt,b=a.map(S=>n.get(ht({x:S.x+l.x,z:S.z+l.z}))).find(S=>S?.axes===M&&Ye(n,S,M).width===1);b&&(y=[-.459,.459].map(S=>({x:b.x+.5-l.z*S,z:b.z+.5+l.x*S})).find(f))}if(!y)continue;let _=Op(c.filter(M=>M!==l),a.some(M=>M.material==="asphalt"));_.position.set(y.x,e(y.x,y.z),y.z),o.add(_)}return o}function cu(n,t,e=[],{terrainPaths:i=!0,hillRoute:s=i?$n:null,reserved:r=gs,groundY:o=t,preview:a=!1}={}){let c=new jt,l=[],h=Mc(),u=Mc(),d=new jt,p=hs(n);s&&rE(h,u,ho(n),s,i?void 0:t),i&&uo(n)&&oE(h,d);let x=lo(n),g=co(n,x),m=fi(n),f=Dp(n),y=new Set(f.map(v=>v.id)),_=v=>{v.presentation==="rounded-grid"?v.continuous&&v.points?.length>=2?su(h,u,v,t):eE(c,u,v,t):v.presentation==="rounded-strip"?nE(h,u,v,t):v.presentation==="rounded-multi"?v.segments.forEach(_):su(h,u,v,t)};for(let v of m.values())su(h,u,v,t);for(let v of f)_(v);for(let v of g.values())iE(u,v,t);let M=new Map;for(let v of p)for(let w of v.cells){let I=ht(w),N=M.get(I);(!N||v.width>N.width||v.width===N.width&&N.axis===Jt&&v.axis===wt)&&M.set(I,v)}let b=new Set;for(let v of p){let w=v.cells[0].taper;!w||v.junction||!v.cells.every(I=>I.taper&&I.axes===v.axis)||(b.add(v.id),sE(h,u,v,w,t))}let S=v=>v.axes===(wt|Jt)?M.get(ht(v)).material:v.material;for(let v of n.values()){if(v.bridgeId||v.curveOnly||m.has(v.roadCurveId)||y.has(v.roadVisualId))continue;let{x:w,z:I}=v,N=M.get(ht(v));if(b.has(N.id))continue;let R=S(v),[D,z]=xn[R].map(X=>new _t(X)),H=mn((Math.imul(w,73856093)^Math.imul(I,19349663))>>>0),k=yc.map(([X,j])=>n.get(ht({x:w+X,z:I+j}))),F=k.map(X=>X?0:N.width===1?.06:.02),O=[[F[3],F[0]],[1-F[1],F[0]],[1-F[1],1-F[2]],[F[3],1-F[2]]],G=[];for(let[X,j]of O.entries()){let at=O[(X+3)%4],$=O[(X+1)%4];if(!k[X]&&!k[(X+3)%4]){let st=N.axis===wt?k[1]||k[3]:k[0]||k[2],rt=R!=="dirt"?.14:N.width===1?.17:st?.29:.23;G.push([w+kt.lerp(j[0],at[0],rt),I+kt.lerp(j[1],at[1],rt)]),G.push([w+kt.lerp(j[0],$[0],rt),I+kt.lerp(j[1],$[1],rt)])}else G.push([w+j[0],I+j[1]]);if(R==="dirt"&&!k[X]){let[st,rt]=yc[X];for(let lt of[.31,.53,.72]){let pt=(H()-.5)*.066,Et=w+kt.lerp(j[0],$[0],lt)+st*pt,B=I+kt.lerp(j[1],$[1],lt)+rt*pt;G.push([Et,B]),H()<.36&&Yp(u,Et-st*.024,B-rt*.024,-rt,st,t,H)}}}let Q=R==="asphalt"?1:.98+.025*Math.sin(w*8.7+I*4.2);Mo(h,G,[w+.5,I+.5],D.clone().multiplyScalar(Q),t,.035,D.clone().lerp(z,R==="asphalt"?0:k.some(X=>!X)?.26:.07));for(let[X,j]of k.entries()){let[at,$]=yc[X];if(!j&&R==="asphalt"){let st=k[(X+3)%4]?0:.15,rt=k[(X+1)%4]?0:.15,lt=(st-rt)/2,pt=1-st-rt,Et=N.width===1?.397:.425;for(let[B,xt,nt,tt]of[[Et,.086,z,.048],[.342,.038,xr,.052]]){let it=w+.5+at*B-$*lt,Mt=I+.5+$*B+at*lt;ys(u,it,Mt,at?xt:pt,$?xt:pt,nt,t,tt)}}else if(!j&&R==="stone"){let st=w+.5+at*.413,rt=I+.5+$*.413;ys(u,st,rt,at?.082:.78,$?.082:.78,z,t,.048)}if(j&&S(j)!==R&&(at>0||$>0)){let st=new _t(xn[S(j)][0]);ys(u,w+.5+at*.5,I+.5+$*.5,at?.1:.91,$?.1:.91,D.clone().lerp(st,.5),t,.049)}}R==="stone"&&jb(u,w,I,O,t,H)}for(let v of p){let{axis:w,t:I,lo:N,hi:R,width:D,material:z,junction:H}=v;if(z!=="dirt"||H||D<2||b.has(v.id)||v.cells.some(F=>F.bridgeId||m.has(F.roadCurveId)||y.has(F.roadVisualId)))continue;let k=(N+R+1)/2;for(let F of[-.39,.39]){let[O,G]=gr(v,I+.5,k+F);ys(u,O,G,w===wt?1:.1,w===Jt?1:.1,new _t("#b09167"),t,.046)}}let A=new Set,P=new Set;for(let v of p)if(!(v.junction||v.cells.some(w=>w.bridgeId||m.has(w.roadCurveId))))for(let w of[-1,1]){let I=v.cells.map(G=>x.get(ht({x:G.x+(v.axis===wt?w:0),z:G.z+(v.axis===Jt?w:0)}))).find(Boolean),N=`${I}:${v.axis}:${w}`;if(!I||A.has(N))continue;A.add(N);let R=(v.lo+v.hi+1)/2,D=v.t+.5+w*.15;if(v.width>=2&&v.material!=="dirt"&&!b.has(v.id)){P.add(v.id);let G=new _t(xn[v.material][2]),Q=v.width*3,X=(v.width-.45)/Q;for(let j=0;j<Q;j++){let[at,$]=gr(v,D,R+(j+.5-Q/2)*X);ys(u,at,$,v.axis===wt?.26:X*.55,v.axis===wt?X*.55:.26,G,t,v.material==="stone"?.068:.056)}if(v.material==="asphalt"&&!g.has(I)){let j=v.width/2,[at,$]=gr(v,D-w*.27,R+w*j/2*(v.axis===wt?1:-1));ys(u,at,$,v.axis===wt?.062:j-.25,v.axis===wt?j-.25:.062,G,t,.056)}}let z=g.has(I)?null:lc(n,v);if(!z||a)continue;let H=[v.hi+1.11,v.lo-.11].map(G=>gr(v,D-w*.32,G)).find(([G,Q])=>{let X={x:Math.floor(G),z:Math.floor(Q)};return!r(X)&&!n.has(ht(X))});if(!H)continue;let[k,F]=H,O=t(k,F);pn(d,.082,.092,.055,"#827e70",k,O,F,8),pn(d,.026,.035,.69,"#646960",k,O,F,8),de(d,z===wt?.124:.155,.31,z===wt?.155:.124,"#303934",k,O+.59,F);for(let[G,[Q,X]]of[["green","#72ef9c"],["yellow","#f6bf4b"],["red","#f07859"]].entries()){let j=new Xt(new dn(.034,10,6),new nn);j.position.set(k,O+.643+G*.093,F),j.rotation.y=z===wt?Math.PI/2:0,j.scale.z=2.2,c.add(j),l.push({lamp:j,color:X,phase:Q,axis:z})}}let E=new _t(xn.asphalt[2]);for(let v of p){let{axis:w,t:I,lo:N,hi:R,width:D}=v;if(v.junction||D<2||b.has(v.id)||P.has(v.id)||!v.cells.every(H=>H.material==="asphalt"&&!H.bridgeId&&!m.has(H.roadCurveId)&&!y.has(H.roadVisualId)))continue;let z=(N+R+1)/2;for(let H of _s(D)){let[k,F]=gr(v,I+.5,z+H);ys(u,k,F,w===wt?.54:.055,w===Jt?.54:.055,E,t,.052)}}return c.add(vc(h.positions,h.colors,h.indices,ru,h.uvs),vc(u.positions,u.colors,u.indices,ru,u.uvs)),a||c.add(Ke(d),cE(n,x,t,e,r,m)),[...n.values()].some(v=>v.bridgeId)&&c.add(Wp(n,o)),{group:c,update(v){for(let{lamp:w,color:I,phase:N,axis:R}of l)w.material.color.set(hc(v,R)===N?I:"#555649")}}}function vs(n,t,e){let i=Mc(),s=5,r=s+1,o=e.grid?.045:0;for(let{x:l,z:h,color:u}of n){let d=new _t(u),p=i.positions.length/3;for(let x=0;x<=s;x++)for(let g=0;g<=s;g++){let m=l+kt.lerp(o,1-o,g/s),f=h+kt.lerp(o,1-o,x/s);if(i.positions.push(m,t(m,f)+(e.elevation??.029),f),i.colors.push(d.r,d.g,d.b),x&&g){let y=p+(x-1)*r+g-1,_=y+r;i.indices.push(y,_,y+1,y+1,_,_+1)}}}let a=new nn({vertexColors:!0,transparent:!0,opacity:e.opacity,depthWrite:!1}),c=vc(i.positions,i.colors,i.indices,a);return c.renderOrder=e.order??0,c}function Jp(n,t,e){let i=[],s=[],r=new Map,o=new _t("#fffdf5"),a=new _t("#ff322e");for(let{x:u,z:d}of n)for(let[p,x,g,m]of[[u,d,u+1,d],[u,d+1,u+1,d+1],[u,d,u,d+1],[u+1,d,u+1,d+1]])r.set(`${p},${x}:${g},${m}`,[p,x,g,m]);function c(u,d,p,x,g,m){for(let f=0;f<m;f++)for(let y of[f/m,(f+1)/m]){let _=kt.lerp(u,p,y),M=kt.lerp(d,x,y);i.push(_,e(_,M)+.095,M),s.push(g.r,g.g,g.b)}}for(let u of r.values())c(...u,o,8);for(let{x:u,z:d}of t)c(u+.2,d+.5,u+.8,d+.5,a,4),c(u+.5,d+.2,u+.5,d+.8,a,4);let l=new ae().setAttribute("position",new Gt(i,3)).setAttribute("color",new Gt(s,3)),h=new Xn(l,new Ln({vertexColors:!0,transparent:!0,opacity:.82,depthWrite:!1}));return h.renderOrder=7,h}function Sc(n,t,e,i=()=>!0){let s=[];for(let o of n.values())for(let a of o.links){let c=n.get(a.id);if(!(!c||!i(o,c)||a.crossing&&!o.id.startsWith("roundabout:")&&!c.id.startsWith("roundabout:")))for(let[l,h]of[[0,.25],[.4,.65],[.8,1]])for(let u of[l,h]){let d=kt.lerp(o.x,c.x,u),p=kt.lerp(o.z,c.z,u);s.push(d,t(d,p)+.075,p)}}let r=new ae().setAttribute("position",new Gt(s,3));return new Xn(r,new Ln({color:e,transparent:!0,opacity:.85}))}var{lerp:Ms,smoothstep:wc}=kt,lu=.4,Kp=2.25,jp=[-9.25,-5.8],Qp=[-18.5,-5.2],lE=[[[-1.86,-4.5],[-3.1,-4.7],[-4.3,-5.3],[-5.7,-5.65],[-7.6,-5.55],jp],[Qp,[-19.75,-5.75],[-21.45,-5.55],[-22.5,-4.75],[-22.4,-2],[-20.6,-.2],[-18.9,.3]],[[-5.7,-5.65],[-5.35,-4.7],[-4.85,-3.55],[-5.55,-2.3],[-7.1,-1.7],[-8.4,-.7]],[[-7.6,-5.55],[-7.9,-6.45],[-7.25,-7.6],[-5.4,-8],[-4.7,-8.9]],[[-21.45,-5.55],[-21.9,-6.7],[-22.1,-8.25],[-21.5,-9.5]],[[10.45,-14.12],[9.35,-14.05],[8.2,-13.65],[7.3,-13.35],[6.4,-14.2]],[[10.45,-14.12],[10,-15.5],[9.6,-16.7],[8.8,-17.58],[7.4,-17.62],[6.55,-17.85]]],hE=hu([jp,[-12.5,-5.67],[-15.2,-5.44],Qp]);function hu(n){return new bn(n.map(([t,e])=>new V(t,0,e)))}function uE(n,t,e){return Array.from({length:e},(i,s)=>{let r=s/(e-1),{x:o,z:a}=n.getPointAt(r),c=n.getTangentAt(r);return{x:o,z:a,y:t(o,a,r),dx:c.x,dz:c.z}})}var fE=hu([[8,-5.78],[8.3,-7.25],[9.2,-8.5],[10.65,-9.65],[12.05,-11.05],[12.45,-12.4],[11.95,-13.55],[11.15,-14],[10.45,-14.12]]),dE=uE(fE,(n,t,e)=>{let i=e-.02*Math.sin(2*Math.PI*e);return Ms(lu,Kp,i)},121),pE=lE.map(hu),zw=[...pE,hE].flatMap(n=>n.getSpacedPoints(Math.ceil(n.getLength()*5)));function bo(n,t,e,i,s,r,o){return 1-wc(Math.hypot(Math.max(e-n,0,n-i),Math.max(s-t,0,t-r)),0,o)}function tm(n,t,e){let i=wc(nc(n,t),1.1,3.5);if(!i)return e;let s=Ms(e,.67,i*bo(n,t,-9.4,-3,-9.2,1.4,3.3));if(s=Ms(s,.77,i*bo(n,t,-24.2,-18.5,-9.5,1.5,4)),s=Ms(s,lu,i*bo(n,t,-2.9,13.1,-6.2,9.9,3.1)),s=Ms(s,Kp,i*bo(n,t,4.7,10.8,-20.65,-10.6,4.5)),s=Ms(s,lu+.06,i*bo(n,t,-.45,3.9,-9.8,-6,1.85)),t>=-6)return s;let r=Sn(n,t,dE);if(!r)return s;let a=(1-wc(t,-7.3,-6))*(1-wc(r.distance,1.28,2.22));return Ms(s,r.height-.028,a)}function em({clearGround:n,editableScenery:t,showScenery:e,groundPalette:i}={}){return mo({clearGround:n,editableScenery:t,showScenery:e,groundPalette:i,gradeGround:tm,showHillDetails:!1})}function nm(n){let t=new Set(n.map(ht)),e=[];for(let{x:i,z:s}of n)for(let[r,o,...a]of[[-1,0,i,s,i,s+1],[1,0,i+1,s,i+1,s+1],[0,-1,i,s,i+1,s],[0,1,i,s+1,i+1,s+1]])t.has(ht({x:i+r,z:s+o}))||e.push(a);return e}function _r(n,[t,e,i,s],r,o,a=!1){for(let c=0;c<o;c+=a?2:1)for(let l of[c/o,(c+1)/o]){let h=kt.lerp(t,i,l),u=kt.lerp(e,s,l);n.push(h,r(h,u),u)}}function uu(n,t,e,i,s=Ks){let r=new ae().setAttribute("position",new Gt(n,3)),o=new Ln({color:t,transparent:!0,opacity:e,depthWrite:!1,depthFunc:s}),a=new Xn(r,o);return a.renderOrder=i,a}function im({core:n,transition:t,targetY:e,targetAt:i},s,r){let o=new jt;if(n.length){let a=i??(()=>e),c=vs(n.map(u=>({...u,color:"#76e8ff"})),a,{opacity:.22,elevation:0,order:4});c.material.polygonOffset=!0,c.material.polygonOffsetFactor=-1,c.material.polygonOffsetUnits=-1;let l=[],h=[];for(let u of nm(n))_r(l,u,a,i?8:1),_r(h,u,a,8,!0);o.add(c,uu(l,"#a3f5ff",.98,8),uu(h,"#a3f5ff",.7,8,Mh))}if(t.length){let a=[],c=(l,h)=>s(l,h)+.1;for(let l of nm(t))_r(a,l,c,8,!0);if(r)for(let{x:l,z:h}of t)_r(a,[l+.12,h+.56,l+.55,h+.13],c,4),_r(a,[l+.18,h+.87,l+.87,h+.18],c,5),_r(a,[l+.45,h+.87,l+.88,h+.44],c,4);o.add(uu(a,r?"#ffeb90":"#e7d6a6",r?.9:.6,7))}return o}var yr={grass:"#9fd486",grassDark:"#86c06c",dirt:"#b98a5e",dirtDark:"#8a6342",soil:"#d2b48c",road:"#5d6470",roadDirt:"#c9a37a",line:"#f4f1e8",sidewalk:"#e7dfd2",curb:"#cfc5b6",plaza:"#efe6d6",wallCream:"#f3e7d3",wallPeach:"#f2c9a8",wallMint:"#cfe7d6",wallSky:"#cfe0f0",wallBrick:"#d98c6a",wallWhite:"#f7f5f0",roofRed:"#d9654b",roofBlue:"#5f86b5",roofGreen:"#6aa36f",roofGray:"#8d96a3",trim:"#ffffff",wood:"#a8784d",woodDark:"#7a5534",glass:"#a9d6e5",door:"#8c5a3c",metal:"#9aa3ad",metalDark:"#5b6470",leaf:"#6fbf6a",leafDark:"#4f9d57",leafLight:"#93d27d",trunk:"#8b5e3c",flowerPink:"#f29bb8",flowerYellow:"#f7d35c",water:"#7cc6e6",sand:"#ecd9a6",busYellow:"#f4b740",carRed:"#e0604f",carBlue:"#5f8fd0",scaffold:"#e8a23a",crane:"#f2c14e"},sm=["#f9dcc4","#f1c7a5","#e3ad86","#c98f66","#9c6b4c"],rm=["#2b2522","#4a3426","#7a4b2a","#c98a4b","#e6c27a","#5b6b8c","#b05a6a"],om=["#e57373","#64b5f6","#81c784","#ffb74d","#ba68c8","#4db6ac","#f06292","#fff176","#90a4ae"],am=["#455a64","#5d4037","#3949ab","#6d4c41","#37474f","#8d6e63"];var fu=.28,Eo=(n,t)=>n[Math.floor(t()*n.length)];function cm(n=Math.random){return{skin:Eo(sm,n),hair:Eo(rm,n),shirt:Eo(om,n),pants:Eo(am,n),style:Eo(["short","long","bun","cap"],n),bag:n()<.35}}var Se={head:new dn(.2,20,14),hairCap:new dn(.215,20,10,0,Math.PI*2,0,Math.PI*.55),eye:new dn(.026,8,6),cheek:new dn(.03,8,6),torso:new jr(.13,.12,4,12),limb:new jr(.045,.1,4,8),hand:new dn(.048,8,6),shoe:new an(.09,.05,.14),bun:new dn(.08,10,8),bag:new an(.2,.2,.09),brim:new fn(.16,.16,.02,14),book:new an(.2,.14,.03),spike:new is(.055,.13,5),hatCrown:new fn(.16,.19,.13,14),hatBrim:new fn(.29,.29,.02,18),lens:new Fa(.045,.009,6,14),bridge:new an(.05,.012,.012)};function ye(n,t,e,i,s,r){let o=new Xt(t,Ie(e));return o.position.set(i,s,r),n.add(o),o}function Tc(n,t,e,i,s,r,o){let a=new jt;if(a.position.set(t,e,0),n.add(a),!r)return ye(a,Se.limb,i,0,-.09,0),ye(a,Se.hand,s,0,-.2,0),{joint:a};ye(a,Se.limb,o,0,-.07,0);let c=new jt;return c.position.y=-.13,a.add(c),ye(c,Se.limb,o,0,-.06,0),ye(c,Se.shoe,"#3a3f47",0,-.13,.02),{joint:a,knee:c}}function lm(n){let t=new jt;t.add(Lh(.22));let e=new jt;e.position.y=fu,t.add(e),ye(e,Se.torso,n.shirt,0,.16,0).scale.set(1,1,.78),ye(e,Se.torso,n.pants,0,.05,0).scale.set(1.02,.45,.8),n.bag&&ye(e,Se.bag,"#8d6e63",0,.2,-.12);let i=new jt;i.position.y=.33,e.add(i),ye(i,Se.head,n.skin,0,.18,0);let s=ye(i,Se.hairCap,n.style==="cap"?"#e05a4f":n.hair,0,.19,-.012);if(s.rotation.x=-.25,n.style==="long"&&ye(i,new an(.36,.26,.12),n.hair,0,.1,-.12),n.style==="bun"&&ye(i,Se.bun,n.hair,0,.38,-.08),n.style==="cap"&&ye(i,Se.brim,"#e05a4f",0,.27,.1).scale.set(1,1,.8),n.style==="spiky"){for(let d=0;d<6;d++){let p=d/6*Math.PI*2;ye(i,Se.spike,n.hair,Math.sin(p)*.09,.37,Math.cos(p)*.08-.03).rotation.set(Math.cos(p)*.55,0,-Math.sin(p)*.55)}ye(i,Se.spike,n.hair,0,.42,-.02)}if(n.accessory==="hat"&&(ye(i,Se.hatCrown,"#3f4a5a",0,.38,-.01),ye(i,Se.hatBrim,"#3f4a5a",0,.32,0),ye(i,Se.bridge,"#f4b740",0,.35,.17).scale.set(5.5,3,1)),n.accessory==="glasses"){for(let d of[-.07,.07])ye(i,Se.lens,"#2b2522",d,.17,.195);ye(i,Se.bridge,"#2b2522",0,.175,.2)}let r=[ye(i,Se.eye,"#2b2522",-.07,.17,.18),ye(i,Se.eye,"#2b2522",.07,.17,.18)];ye(i,Se.cheek,"#f4a3a3",-.12,.11,.16).scale.set(1,.6,.5),ye(i,Se.cheek,"#f4a3a3",.12,.11,.16).scale.set(1,.6,.5);let o=Tc(e,.17,.25,n.shirt,n.skin,!1,n.pants).joint,a=Tc(e,-.17,.25,n.shirt,n.skin,!1,n.pants).joint,c=Tc(e,.07,0,n.shirt,n.skin,!0,n.pants),l=Tc(e,-.07,0,n.shirt,n.skin,!0,n.pants),h=ye(e,Se.book,"#4a7bd0",0,.2,.2);h.rotation.x=-.5,h.visible=!1;let u=d=>r.includes(d)||d===h;for(let d of[e,i,o,a,c.joint,l.joint,c.knee,l.knee])Gd(d,u);return{root:t,hips:e,head:i,armL:o,armR:a,legL:c.joint,legR:l.joint,kneeL:c.knee,kneeR:l.knee,eyes:r,book:h}}var du=()=>({legL:0,legR:0,kneeL:0,kneeR:0,armL:0,armR:0,outL:.08,outR:.08,bob:0,lean:0,nod:0,turn:0,book:!1});function hm(n,t,e,i){let s=du();switch(s.turn=i,n){case"walk":{let r=Math.sin(e);s.legL=r*.6,s.legR=-r*.6,s.kneeL=Math.max(0,r)*.7,s.kneeR=Math.max(0,-r)*.7,s.armL=-r*.55,s.armR=r*.55,s.bob=Math.abs(Math.cos(e))*.025,s.lean=.06,s.turn=0;break}case"idle":s.bob=Math.sin(t*2)*.006,s.armL=Math.sin(t*2)*.04,s.armR=-s.armL;break;case"sit":s.legL=s.legR=-1.45,s.kneeL=s.kneeR=1.35,s.kneeL+=Math.sin(t*3)*.15,s.kneeR-=Math.sin(t*3)*.15,s.bob=.19,s.armL=s.armR=-.35;break;case"read":s.armL=s.armR=-1.05,s.outL=s.outR=-.25,s.nod=.28+Math.sin(t*.7)*.04,s.book=!0;break;case"wave":s.outR=2.5+Math.sin(t*9)*.35,s.armR=-.2,s.turn=0;break;case"celebrate":{let r=Math.abs(Math.sin(t*6));s.outL=s.outR=2.6,s.bob=r*.12,s.kneeL=s.kneeR=(1-r)*.4,s.legL=s.legR=-(1-r)*.2;break}case"talk":s.armR=-.6+Math.sin(t*4)*.25,s.outR=.3+Math.sin(t*3)*.2,s.nod=Math.sin(t*5)*.06;break}return s}var mE=(n,t,e)=>n+(t-n)*e;function um(n,t,e,i,s){let r=Math.min(1,i*(s?8:14));for(let o of Object.keys(e))o!=="book"&&(t[o]=mE(t[o],e[o],r));t.book=e.book,n.legL.rotation.x=t.legL,n.legR.rotation.x=t.legR,n.kneeL.rotation.x=t.kneeL,n.kneeR.rotation.x=t.kneeR,n.armL.rotation.x=t.armL,n.armR.rotation.x=t.armR,n.armL.rotation.z=t.outL,n.armR.rotation.z=-t.outR,n.hips.position.y=fu+t.bob,n.hips.rotation.x=t.lean,n.head.rotation.x=t.nod,n.head.rotation.y=t.turn,n.book.visible=t.book}function fm(n){let t=new jt;zn(t,.85,.38,1.55,n,0,.12,0,.12),zn(t,.72,.32,.85,n,0,.48,-.1,.1),de(t,.74,.22,.7,yr.glass,0,.52,-.1);for(let[e,i]of[[-.4,.5],[.4,.5],[-.4,-.5],[.4,-.5]]){let s=pn(t,.15,.15,.12,"#2d3138",e,0,i,10);s.rotation.z=Math.PI/2,s.position.y=.15}return de(t,.12,.08,.04,"#fff6c8",-.28,.3,.78),de(t,.12,.08,.04,"#fff6c8",.28,.3,.78),Ke(t)}function dm(){let n=new jt;zn(n,1.1,1.15,3,yr.busYellow,0,.15,0,.14),de(n,1.14,.38,2.5,"#3b4654",0,.75,-.1),de(n,1,.45,.05,yr.glass,0,.65,1.5),de(n,1.14,.1,3,yr.trim,0,.45,0);for(let[t,e]of[[-.5,1],[.5,1],[-.5,-1],[.5,-1]]){let i=pn(n,.2,.2,.14,"#2d3138",t,0,e,10);i.rotation.z=Math.PI/2,i.position.y=.2}return Ke(n)}var dT=2+.35;function pm(n){let t=new jt;for(let i of[-.125,.125]){let s=pn(t,.057,.057,.029,"#333637",0,.057,i,10);s.rotation.z=Math.PI/2}de(t,.105,.077,.25,n,0,.09,0),de(t,.079,.03,.125,"#454039",0,.145,-.057),de(t,.036,.085,.033,n,0,.14,.09),de(t,.147,.017,.022,"#494b47",0,.194,.096),de(t,.042,.032,.027,"#fff2c5",0,.148,.126),de(t,.09,.09,.059,"#566257",0,.192,-.045);let e=new Xt(new dn(.055,8,6),new Re({color:"#f1db9e"}));return e.position.set(0,.27,-.032),t.add(e),Ke(t)}var mm=(n,{x:t,z:e},i)=>n.x>t-i&&n.x<t+1+i&&n.z>e-i&&n.z<e+1+i,xm="east:turn",xE=["hill:turn","west:turn"];function gm(n,t,e,i,s){let r=[...n.values()].find(c=>c.section.axis===e&&c.section.t===i&&c.section.lo<=s&&c.section.hi>=s&&c.section.width>=2&&c.direction===1&&c.index===0&&!c.links.length);if(!r)return;let o=n.get(`${r.section.id}:-1:0`);if(!o?.links.length)return;let a={...r,id:t,links:[{id:o.id,crossing:!1}],x:(r.x+o.x)/2+(e===wt?.31:0),z:(r.z+o.z)/2+(e===Jt?.31:0)};n.set(t,a),r.links.push({id:t,crossing:!1})}function pu(n,t,e){if(!n.has(t)||!n.has(e))return null;let i=new Map([[t,null]]),s=[t];for(let r of s){if(r===e){let o=[];for(let a=e;a!==t;a=i.get(a))o.push(a);return o.reverse()}for(let o of n.get(r).links)i.has(o.id)||(i.set(o.id,r),s.push(o.id))}return null}function _E(n){gm(n,xm,wt,11,0),gm(n,"west:turn",Jt,-5,-6)}function _m(n,t){let e=new jt,i=mn(519),s=["walk","walk","walk","walk","walk","car","car","motorcycle","motorcycle"].map((m,f)=>{let y=m==="walk"?lm(cm(i)):null,_=m==="motorcycle",M=f===6,b=y?.root??(_?pm(f===7?"#4b8682":"#ab6256"):M?dm():fm("#5a8899"));return b.name=m,b.scale.setScalar(y?.38:_?1:.45),M&&b.scale.set(.36,.36,.23),b.visible=!1,e.add(b),{mode:m,model:b,rig:y,pose:y&&du(),index:f,node:null,next:null,speed:y?.79+i()*.22:_?1.16:1.28,radius:y?.135:_?.075:.25,wait:0,restartAt:0,stride:0,steps:0,junction:null,path:[],origin:xm,destination:xE[f-5],returning:!1}}),r={},o={},a=[],c=m=>{a=m},l=(m,f)=>a.some(y=>mm(m,y,f));function h(m,f,y,_=new Map){t||_E(y);let M=t?.(y);r={walk:f,car:y,motorcycle:_};for(let b of[y,_])for(let S of b.values())S.signal=S.roundaboutEntry?null:lc(m,S.section);o={walk:[...f.values()].filter(b=>b.links.length&&!b.section.junction).sort((b,S)=>b.section.width-S.section.width||S.z-b.z),motorcycle:[..._.values()].filter(b=>b.links.length&&!b.section.junction).sort((b,S)=>b.section.width-S.section.width||S.z-b.z)};for(let b of s){let S=r[b.mode];if(b.path=[],M&&b.mode==="car"&&Object.assign(b,M[b.index-5]),!S.has(b.node)||b.next&&!S.has(b.next)){if(b.node=b.next=null,b.junction=null,b.mode!=="car")b.model.visible=!1;else if(b.model.visible){let A=[...S.values()].find(P=>Math.hypot(P.x-b.model.position.x,P.z-b.model.position.z)<.12);b.node=A?.id??null}}}}function u(m,f,y){m.model.position.set(f,n(f,y)+.046,y)}function d(m){if(m.mode==="car"){if(m.model.visible)return;let _=r.car,M=pu(_,m.origin,m.destination);if(!M?.length||!pu(_,m.destination,m.origin))return;let b=_.get(m.origin);if(l(b,m.radius)||s.some(S=>S!==m&&S.model.visible&&Math.hypot(S.model.position.x-b.x,S.model.position.z-b.z)<.85))return;m.node=b.id,m.path=M,u(m,b.x,b.z),m.model.visible=!0;return}let f=o[m.mode]??[],y=Math.floor((m.index+m.steps*.63)*f.length/s.length);for(let _=0;_<f.length;_++){let M=f[(y+_)%f.length];if(!l(M,m.radius)&&!s.some(b=>b.model.visible&&Math.hypot(b.model.position.x-M.x,b.model.position.z-M.z)<.85)){u(m,M.x,M.z),m.node=M.id,m.model.visible=!0,m.wait=0;return}}}function p(m,f,y){if(m.mode==="car")return m.path.length||(m.path=pu(f,y.id,m.returning?m.origin:m.destination)??[]),m.path[0];if(t&&y.junction){let A=[{node:y,first:null}],P=new Set([y.id]);for(let{node:E,first:v}of A)for(let w of E.links){let I=f.get(w.id);if(!P.has(I.id)){if(P.add(I.id),I.junction===y.junction)A.push({node:I,first:v??I.id});else if(!s.some(N=>N!==m&&N.model.visible&&Math.hypot(N.model.position.x-I.x,N.model.position.z-I.z)<.42))return v??I.id}}}let _=y.links.filter(A=>!A.crossing),M=y.links.filter(A=>A.crossing),b=M.length&&(!_.length||(m.index+m.steps)%5===0)?M:_;if(b.length)return b[m.index%b.length].id;let S=`${y.section.id}:${-y.direction}:${y.index}`;return f.get(S)?.links.length?S:null}function x(m,f){for(let y of[...s].sort((_,M)=>M.wait-_.wait||+(_.mode==="car")-+(M.mode==="car"))){if(!y.node){m>=y.restartAt&&d(y);continue}if(m<y.restartAt)continue;let _=r[y.mode],M=_.get(y.node),b=y.next??p(y,_,M);if(!b){if(y.mode==="car")continue;y.node=null,y.junction=null,y.model.visible=!1,y.restartAt=m+1.4,y.steps++;continue}let S=_.get(b),A=S.junction&&M.junction!==S.junction,P=!y.next&&A&&M.signal&&hc(m,M.signal)!=="green",E=y.model.position,v=S.x-E.x,w=S.z-E.z,I=Math.hypot(v,w),N=y.mode!=="walk"&&M.section.material==="dirt"?.77:1,R=Math.min(I,f*y.speed*N),D=I>.001?E.x+v/I*R:S.x,z=I>.001?E.z+w/I*R:S.z,H=!l(E,y.radius)&&l(S,y.radius),k=A&&s.some(G=>G!==y&&G.junction===S.junction),F=s.some(G=>{if(G===y||!G.model.visible)return!1;let Q=G.model.position.x-E.x,X=G.model.position.z-E.z,j=v*Math.sin(G.model.rotation.y)+w*Math.cos(G.model.rotation.y)>I*.8,at=y.mode!=="walk"&&G.mode!=="walk"&&j&&Math.abs(Q*w-X*v)<.24*I,$=y.radius+G.radius+(at?.24:.025);return Q*v+X*w>0&&Math.hypot(G.model.position.x-D,G.model.position.z-z)<$}),O=P||F||H||k;O?y.wait+=f:(y.wait=0,y.next=b,y.junction=M.junction||S.junction,u(y,D,z),I>.001&&(y.model.rotation.y=Math.atan2(v,w)),y.stride+=R*14,I<=R+.001&&(y.node=b,y.next=null,y.junction=S.junction,y.steps++,y.mode==="car"&&(y.path[0]===b&&y.path.shift(),b===(y.returning?y.origin:y.destination)&&(y.returning=!y.returning,y.restartAt=m+1.2,y.junction=null)))),y.rig&&um(y.rig,y.pose,hm(O?"idle":"walk",m,y.stride,0),f,!1)}}function g(m){return s.some(({model:f,radius:y})=>f.visible&&m.some(_=>mm(f.position,_,y)))}return{group:e,setRoads:h,tick:x,busy:g,restrict:c}}var Ro=Vg(Eg());var Ao=({x:n,z:t})=>[n+.5,t+.5],Hi=([n,t],[e,i])=>Math.hypot(n-e,t-i);function Su({origin:n,end:t,width:e,bounds:i,obstacle:s,waterAt:r,surfaceY:o,autoGrade:a,tryRoute:c}){let l=di({x:n[0],z:n[1]}),h=di({x:t[0],z:t[1]}),u=({x:N,z:R})=>N>=i.left&&N<=i.right&&R>=i.top&&R<=i.bottom;if(!u(l)||!u(h)||Hi(n,t)>gn)return null;let d=new Map,p=N=>{let R=ht(N);return d.has(R)||d.set(R,!u(N)||s(N)||[.08,.5,.92].some(D=>[.08,.5,.92].some(z=>r(N.x+D,N.z+z)))),d.get(R)};if(p(l)||p(h))return null;let x=Math.max(i.left,Math.min(l.x,h.x)-gn),g=Math.max(i.top,Math.min(l.z,h.z)-gn),m=Math.min(i.right,Math.max(l.x,h.x)+gn),f=Math.min(i.bottom,Math.max(l.z,h.z)+gn),y=ht(l),_=ht(h),M=Math.floor(e/2),b=N=>{let R=new Ro.default.Grid(m-x+1,f-g+1);for(let D=g;D<=f;D++)for(let z=x;z<=m;z++){let H={x:z,z:D},k=ht(H);if(k===y||k===_)continue;let F=Hi(n,Ao(H))+Hi(Ao(H),t)<=gn+1.5,G=Math.min(Hi(Ao(H),n),Hi(Ao(H),t))<=e+1.25?0:N;for(let Q=-G;F&&Q<e+G;Q++)for(let X=-G;F&&X<e+G;X++)F=!p({x:z+Q-M,z:D+X-M});F||R.setWalkableAt(z-x,D-g,!1)}return R},S=new Ro.default.AStarFinder({diagonalMovement:Ro.default.DiagonalMovement.Never}),A=new Map,P=(N,R)=>{let D=R*(m-x+1)+N;return A.has(D)||A.set(D,o(N+x+.5,R+g+.5)),A.get(D)},E=N=>{let R=b(N),D=new Set;for(let z=0;z<8;z++){let H=R.clone(),k=H.getNeighbors.bind(H),F=a?z===0?.45:.9:e===1?.35:.27;H.getNeighbors=(st,rt)=>{let lt=P(st.x,st.y);return k(st,rt).filter(pt=>Math.abs(P(pt.x,pt.y)-lt)<=F)};let O=S.findPath(l.x-x,l.z-g,h.x-x,h.z-g,H);if(O.length<2)continue;let G=Ro.default.Util.compressPath(O).map(([st,rt])=>[st+x+.5,rt+g+.5]);G[0]=n,G[G.length-1]=t;let Q=dr(G,e);if(Q.error)continue;let X=c(Q);if(!X.error)return{route:Q,trial:X,clearance:N};let j=X.errorCell?Ao(X.errorCell):G[Math.floor(G.length/2)],$=O.slice(1,-1).filter(st=>!D.has(st.join(","))).sort((st,rt)=>Hi([st[0]+x+.5,st[1]+g+.5],j)-Hi([rt[0]+x+.5,rt[1]+g+.5],j))[0];$&&(D.add($.join(",")),R.setWalkableAt(...$,!1))}return null},v=Hi(n,t),w=E(1);if(w&&w.route.length<=v*1.15+2)return w;let I=E(0);return w&&I?w.route.length<=I.route.length*1.15+2?w:I:w??I??null}var{clamp:Zn,lerp:Jn,smoothstep:Co}=kt,bs=1.25,An=1e-5,wu=.35,Fc=12,Tu=20,Po=1.4,Bc="Qu\xE1 s\xE1t c\xF4ng tr\xECnh/\u0111\u01B0\u1EDDng hi\u1EC7n c\xF3.",Io="Ch\u1EEBa m\u1EB7t n\u01B0\u1EDBc v\xE0 l\xF2ng su\u1ED1i khi ch\u1EC9nh \u0111\u1ECBa h\xECnh.",kc=(n,t)=>({x:Math.floor(n),z:Math.floor(t)}),Hc=({x:n,z:t})=>({left:n,right:n+1,top:t,bottom:t+1}),wr=(n,t,e)=>Math.hypot(Math.max(n.left-t,t-n.right,0),Math.max(n.top-e,e-n.bottom,0));function Au(n,t){if(!n?.addUpdateRange||!t.size)return;let e=-1,i=-1;for(let s of[...t].sort((r,o)=>r-o))(e<0||s>i+2)&&(e>=0&&n.addUpdateRange(e*3,(i-e+1)*3),e=s),i=s;n.addUpdateRange(e*3,(i-e+1)*3)}function Sg({ground:n,surfaceY:t,waterAt:e=()=>null,vertexColumns:i}){let{geometry:s}=n,r=s.getAttribute("position"),o=s.getAttribute("color");r.setUsage(cs),s.getAttribute("normal")?.setUsage(cs),o?.setUsage(cs);let a=new Map,c=new Map,l=new _t("#a08b68");function h(P,E,v=bs){let w=P.left-v,I=P.right+v,N=P.top-v,R=P.bottom+v;if(!i){for(let D=0;D<r.count;D++){let z=r.getX(D),H=r.getZ(D);z>=w&&z<=I&&H>=N&&H<=R&&E(D,z,H)}return}for(let D=0;D<r.count;D+=i){let z=r.getZ(D);if(z<N)continue;if(z>R)break;let H=D,k=D+i;for(;H<k;){let F=H+k>>1;r.getX(F)<w?H=F+1:k=F}for(let F=H;F<D+i;F++){let O=r.getX(F);if(O>I)break;E(F,O,z)}}}function u(P){let E=new Map;function v(I,N,R){let D=ht({x:I,z:N});E.has(D)||E.set(D,new Set);for(let z of R)E.get(D).add(z)}let w=s.index;return h(P,(I,N,R)=>{if(!w||!i){v(Math.floor(N),Math.floor(R),[I]);return}let D=I%i,z=Math.floor(I/i);if(D===i-1||I+i+1>=r.count)return;let H=(z*(i-1)+D)*6;for(let k=0;k<6;k+=3){let F=[0,1,2].map(Q=>w.getX(H+k+Q)),O=F.map(Q=>r.getX(Q)),G=F.map(Q=>r.getZ(Q));for(let Q=Math.floor(Math.min(...O));Q<Math.max(...O)-An;Q++)for(let X=Math.floor(Math.min(...G));X<Math.max(...G)-An;X++)O.every((at,$)=>{let st=($+1)%3,rt=G[$]-G[st],lt=O[st]-at,pt=(Q-at)*rt+(X-G[$])*lt;return(O[($+2)%3]-at)*rt+(G[($+2)%3]-G[$])*lt>0?pt+Math.max(0,rt)+Math.max(0,lt)>An:pt+Math.min(0,rt)+Math.min(0,lt)<-An})&&v(Q,X,F)}},2),E}function d(P,E){let v=E?.(P);if(v)return typeof v=="string"?v:Bc;for(let w of[.02,.5,.98])for(let I of[.02,.5,.98])if(e(P.x+w,P.z+I))return Io;return""}function p(P,E,v,w,I){let N=[],R=[],D=new Set,z=new Set,H=u(P),k=new Map,F=I?2:1;for(let j=P.left-F;j<P.right+F;j++)for(let at=P.top-F;at<P.bottom+F;at++){let $={x:j,z:at},st=ht($),rt=d($,w);if(rt){k.set(st,rt);for(let lt of H.get(st)??[])z.add(lt)}}for(let j=P.left;j<P.right;j++)for(let at=P.top;at<P.bottom;at++){let $={x:j,z:at},st=ht($),rt=Hc($),lt=H.get(st),pt=k.get(st);!pt&&!lt?.size&&(pt="\xD4 n\u1EB1m ngo\xE0i ph\u1EA7n \u0111\u1ECBa h\xECnh c\xF3 th\u1EC3 ch\u1EC9nh.");for(let Et of lt??[]){if(pt)break;if(Math.abs(r.getY(Et)-E)<An)continue;let B=r.getX(Et),xt=r.getZ(Et),nt=v?.(B,xt);e(B,xt)?pt=Io:nt||z.has(Et)?pt=typeof nt=="string"?nt:Bc:wr(rt,B,xt)>=F&&(pt="M\xE9p \xF4 qu\xE1 r\u1ED9ng \u0111\u1EC3 san v\u1EDBi vi\u1EC1n chuy\u1EC3n ti\u1EBFp n\xE0y.")}if(pt)R.push({...$,reason:pt});else{N.push($);for(let Et of lt)D.add(Et)}}if(!N.length)return{changes:[],cells:[],core:N,transition:[],skipped:R,targetY:E,error:R[0]?.reason||"Kh\xF4ng c\xF3 \xF4 n\xE0o c\xF3 th\u1EC3 san \u1EDF \u0111\xE2y.",errorCell:R[0]};let O=[],G=new Map,Q=new Set(N.map(ht)),X=new Set(R.map(ht));return h(P,(j,at,$)=>{let st=D.has(j),rt=r.getY(j),lt=kc(at,$),pt=ht(lt),Et=F;if(!st){if(z.has(j)||X.has(pt)||e(at,$)||v?.(at,$))return;for(let xt=lt.x-F;xt<=lt.x+F;xt++)for(let nt=lt.z-F;nt<=lt.z+F;nt++){let tt={x:xt,z:nt};Q.has(ht(tt))&&(Et=Math.min(Et,wr(Hc(tt),at,$)))}if(Et>=F)return}let B=Math.fround(st?E:Jn(E,rt,Co(Et,0,F)));Math.abs(rt-B)<An||(O.push({index:j,oldY:rt,newY:B}),!Q.has(pt)&&!X.has(pt)&&G.set(pt,lt))},F),{changes:O,cells:[...N,...G.values()],core:N,transition:[...G.values()],skipped:R,targetY:E,error:""}}function x(P,E,v,w,I=!1){let N=[],R=new Map,D=new Map,z="",H;return h(P,(k,F,O)=>{if(z)return;let G=E(F,O);if(!G||G.distance>=bs)return;let Q=r.getY(k),X=G.cutOnly?Math.min(Q,G.y):G.y,j=Math.fround(Jn(X,Q,Co(G.distance,0,bs)));if(Math.abs(Q-j)<An)return;let at=kc(F,O),$=e(F,O);if($&&w&&G.distance>An)return;let st=v?.(F,O);if(st&&I&&G.distance>An){D.set(ht(at),at);return}if($||st){z=$?Io:typeof st=="string"?st:Bc,H=at;return}N.push({index:k,oldY:Q,newY:j}),R.set(ht(at),at)}),{changes:z?[]:N,error:z,errorCell:H,cells:[...R.values()],trimmed:[...D.values()]}}function g(P,E,v,w){let I=(at,$)=>({changes:[],cells:[],core:P,error:at,errorCell:$});if(P.length<2)return I("K\xE9o t\u1EEB \u0111\u1EA7u n\xE0y t\u1EDBi \u0111\u1EA7u kia c\u1EE7a d\u1ED1c.",P[0]);if(P.length>Tu)return I(`M\u1ED7i l\u1EA7n l\xE0m d\u1ED1c t\u1ED1i \u0111a ${Tu} \xF4.`,P[Tu]);let N=new Set,R=[],D=P[0],z=P.at(-1),H=t(D.x+.5,D.z+.5),k=t(z.x+.5,z.z+.5),F=0;for(let[at,$]of P.entries()){let st=ht($),rt=P[at-1];if(N.has(st))return I("N\xE9t l\xE0m d\u1ED1c b\u1ECB t\u1EF1 giao nhau.",$);if(N.add(st),!rt)continue;let lt=$.x-rt.x,pt=$.z-rt.z;if(Math.abs(lt)+Math.abs(pt)!==1)return I("N\xE9t l\xE0m d\u1ED1c ph\u1EA3i n\u1ED1i c\xE1c \xF4 li\u1EC1n c\u1EA1nh.",$);R.push({x:rt.x+.5,z:rt.z+.5,dx:lt,dz:pt,distance:F}),F+=Math.hypot(lt,pt)}let O=Math.abs(k-H)/F;if(O>wu)return I("K\xE9o d\xE0i n\xE9t v\u1EBD \u0111\u1EC3 d\u1ED1c tho\u1EA3i h\u01A1n.",z);for(let[at,$]of P.entries()){let st=d($,v);if(st)return I(st,$);for(let rt=0;rt<at-2;rt++){let lt=P[rt];if(Math.abs($.x-lt.x)+Math.abs($.z-lt.z)<=1)return I("Ch\u1EEBa \xEDt nh\u1EA5t m\u1ED9t \xF4 \u0111\u1EC7m gi\u1EEFa hai nh\xE1nh d\u1ED1c.",$)}}let G=P.map(Hc),Q={left:Math.min(...P.map(at=>at.x)),right:Math.max(...P.map(at=>at.x))+1,top:Math.min(...P.map(at=>at.z)),bottom:Math.max(...P.map(at=>at.z))+1},X=x(Q,(at,$)=>{let st=Math.min(...G.map(pt=>wr(pt,at,$)));if(st>=bs)return null;let rt=1/0,lt=0;for(let pt of R){let Et=Zn((at-pt.x)*pt.dx+($-pt.z)*pt.dz,0,1),B=Math.hypot(at-pt.x-Et*pt.dx,$-pt.z-Et*pt.dz);B<rt&&(rt=B,lt=(pt.distance+Et)/F)}return{y:Jn(H,k,lt),distance:st}},E,!0,w),j=X.cells.filter(at=>!N.has(ht(at)));return{...X,cells:[...P,...j],core:P,transition:j,grade:O,length:F,skipped:[]}}function m(P,E,v,w){let{cells:I,points:N,width:R}=P,D=N[0],z=N.at(-1),H=t(...D),k=t(...z),F=0,O=N.slice(1).map((rt,lt)=>{let[pt,Et]=N[lt],B=rt[0]-pt,xt=rt[1]-Et,nt=Math.hypot(B,xt),tt={x:pt,z:Et,dx:B,dz:xt,span:nt,at:F};return F+=nt,tt}),G=Math.abs(k-H)/F,Q=(rt,lt)=>({changes:[],cells:I,core:I,transition:[],grade:G,error:rt,errorCell:lt,ribbon:P});if(G>wu)return Q("K\xE9o d\xE0i n\xE9t v\u1EBD \u0111\u1EC3 d\u1ED1c tho\u1EA3i h\u01A1n.",kc(...z));for(let rt of I){let lt=d(rt,v);if(lt)return Q(lt,rt)}let X={left:Math.min(...I.map(rt=>rt.x)),right:Math.max(...I.map(rt=>rt.x))+1,top:Math.min(...I.map(rt=>rt.z)),bottom:Math.max(...I.map(rt=>rt.z))+1};function j(rt,lt){let pt=1/0,Et=0;for(let{x:Mt,z:et,dx:L,dz:C,span:K,at:yt}of O){let gt=Zn(((rt-Mt)*L+(lt-et)*C)/K**2,0,1),vt=Math.hypot(rt-Mt-gt*L,lt-et-gt*C);vt<pt&&([pt,Et]=[vt,(yt+gt*K)/F])}let B=O[0],xt=O.at(-1),nt=-((rt-D[0])*B.dx+(lt-D[1])*B.dz)/B.span,tt=((rt-z[0])*xt.dx+(lt-z[1])*xt.dz)/xt.span,it=Et===0?nt:Et===1?tt:0;return{y:Jn(H,k,Et),distance:Math.max(0,pt-R/2,it)}}let at=x(X,j,E,!0,w),$=new Set(I.map(ht)),st=at.cells.filter(rt=>!$.has(ht(rt)));return{...at,cells:[...I,...st],core:I,transition:st,grade:G,length:F,ribbon:P,targetAt:(rt,lt)=>j(rt,lt).y}}function f({mode:P,from:E,to:v,size:w,isLocked:I,lockCell:N,cells:R,ribbon:D,softEdges:z=!1,trimLockedShoulder:H=!1}){let k={left:Math.min(E.x,v.x),right:Math.max(E.x,v.x)+1,top:Math.min(E.z,v.z),bottom:Math.max(E.z,v.z)+1},F=E.x+.5,O=E.z+.5,G=t(F,O);if(P==="flatten"){if(e(F,O))return{changes:[],cells:[],core:[],error:"Ch\u1ECDn m\u1ED9t \xF4 \u0111\u1EA5t kh\xF4 l\xE0m cao \u0111\u1ED9 san.",errorCell:E};if(E.x===v.x&&E.z===v.z&&[1,3,4].includes(w)){let st=Math.floor((w-1)/2);k.left=v.x-st,k.top=v.z-st,k.right=k.left+w,k.bottom=k.top+w}let $={x:Zn(v.x,E.x-Fc+1,E.x+Fc-1),z:Zn(v.z,E.z-Fc+1,E.z+Fc-1)};return($.x!==v.x||$.z!==v.z)&&(k.left=Math.min(E.x,$.x),k.right=Math.max(E.x,$.x)+1,k.top=Math.min(E.z,$.z),k.bottom=Math.max(E.z,$.z)+1),{...p(k,G,I,N,z),capped:$.x!==v.x||$.z!==v.z}}if(D)return m(D,I,N,H);if(R)return g(R,I,N,H);let Q=v.x-E.x,X=v.z-E.z,j=Math.hypot(Q,X),at=t(v.x+.5,v.z+.5);return!j||Math.abs(at-G)/j>wu?{changes:[],cells:[],errorCell:v,error:j?"K\xE9o d\xE0i v\xF9ng ch\u1ECDn \u0111\u1EC3 d\u1ED1c tho\u1EA3i h\u01A1n.":"K\xE9o t\u1EEB \u0111\u1EA7u n\xE0y t\u1EDBi \u0111\u1EA7u kia c\u1EE7a d\u1ED1c."}:x(k,($,st)=>{let rt=Zn((($-F)*Q+(st-O)*X)/j**2,0,1);return{y:Jn(G,at,rt),distance:wr(k,$,st)}},I)}function y(P,E){if(!P.length)return{changes:[],error:"",cells:[]};let v=P.map(I=>{let{x:N,z:R,axis:D,width:z}=I,H=D===wt?.5:z/2,k=D===wt?z/2:.5;return{...I,left:N-H,right:N+H,top:R-k,bottom:R+k}}),w={left:Math.min(...v.map(I=>I.left)),right:Math.max(...v.map(I=>I.right)),top:Math.min(...v.map(I=>I.top)),bottom:Math.max(...v.map(I=>I.bottom))};return x(w,(I,N)=>{let R,D=1/0,z=0,H=0,k=1/0,F=1/0;for(let O of v){let G=wr(O,I,N);if(G>=bs)continue;let Q=O.axis===wt?I-O.x:N-O.z,X=Jn(O.startY??O.y,O.endY??O.y,Zn(Q+.5,0,1));G<D&&(R=X,D=G),O.cutOnly?k=Math.min(k,G):F=Math.min(F,G);let j=Math.max(0,1-Math.abs(Q))*(1-Co(G,0,bs));z+=X*j,H+=j}return R===void 0?null:{y:H?z/H:R,distance:D,cutOnly:k<=F}},E,!0)}function _(P,{mode:E,width:v,isLocked:w,shoulder:I=bs}){let N=P.cells,R=(nt,tt)=>({error:nt,errorCell:tt,changes:[],cells:[],core:N,transition:[]});if(P.error||!N.length)return R(P.error||"Ch\u1ECDn m\u1ED9t tuy\u1EBFn tr\xEAn \u0111\u1EA5t kh\xF4.");let D=N.find(nt=>d(nt));if(D)return R(Io,D);let z=[],H=0;for(let[[nt,tt],[it,Mt]]of P.points.slice(1).map((et,L)=>[P.points[L],et])){let et=it-nt,L=Mt-tt,C=Math.hypot(et,L);C&&(z.push({x:nt,z:tt,dx:et,dz:L,span:C,start:H}),H+=C)}let k=[];for(let{x:nt,z:tt,dx:it,dz:Mt,span:et,start:L}of z){let C=Math.ceil(et/.65);for(let K=0;K<C;K++)k.push({s:L+et*K/C,y:t(nt+it*K/C,tt+Mt*K/C)})}k.push({s:H,y:t(...P.points.at(-1))});let F=k[0].y,O=k.at(-1).y,G=v===1?.31:.23,Q=k.map(nt=>nt.y).sort((nt,tt)=>nt-tt);if(E==="slope"){let nt=G*H,tt=Math.abs(O-F)<=nt?F:Zn(F,O-nt/2-Po*.75,O+nt/2+Po*.75),it=Zn(O,tt-nt,tt+nt);if(Math.abs(tt-F)>Po||Math.abs(it-O)>Po)return R("Hai \u0111\u1EA7u tuy\u1EBFn ch\xEAnh cao qu\xE1 l\u1EDBn. K\xE9o d\xE0i \u0111\u01B0\u1EDDng ho\u1EB7c \u0111i v\xF2ng.",N.at(-1));k[0].y=tt,k[k.length-1].y=it;for(let Mt of k){let et=H-Mt.s;Mt.y=Zn(Mt.y,Math.max(tt-G*Mt.s,it-G*et),Math.min(tt+G*Mt.s,it+G*et))}for(let Mt=1;Mt<k.length-1;Mt++){let et=k[Mt-1],L=k[Mt],C=G*(L.s-et.s);L.y=Zn(L.y,et.y-C,et.y+C)}}function X(nt,tt){if(E==="flatten")return Q[Math.floor(Q.length/2)];let it=1/0,Mt=0;for(let K of z){let yt=nt-K.x,gt=tt-K.z,vt=Zn((yt*K.dx+gt*K.dz)/K.span**2,0,1),Ut=(yt-vt*K.dx)**2+(gt-vt*K.dz)**2;Ut>=it||(it=Ut,Mt=K.start+vt*K.span)}let et=k.findIndex(K=>K.s>=Mt);if(et<0)return k.at(-1).y;if(et<=0)return k[0].y;let L=k[et-1],C=k[et];return Jn(L.y,C.y,(Mt-L.s)/(C.s-L.s))}let j={left:Math.min(...N.map(nt=>nt.x)),right:Math.max(...N.map(nt=>nt.x))+1,top:Math.min(...N.map(nt=>nt.z)),bottom:Math.max(...N.map(nt=>nt.z))+1},at=u(j),$=new Set,st=new Set(N.map(ht)),rt=new Map,lt=[];for(let nt of st)for(let tt of at.get(nt)??[])$.add(tt);let pt,Et,B=0,xt=0;return h(j,(nt,tt,it)=>{let Mt=kc(tt,it),et=ht(Mt),L=$.has(nt)?0:I;if(L)for(let vt=Mt.x-Math.ceil(I);vt<=Mt.x+Math.ceil(I);vt++)for(let Ut=Mt.z-Math.ceil(I);Ut<=Mt.z+Math.ceil(I);Ut++){let It={x:vt,z:Ut};st.has(ht(It))&&(L=Math.min(L,wr(Hc(It),tt,it)))}if(L>=I)return;let C=r.getY(nt),K=Math.fround(Jn(X(tt,it),C,Co(L,0,I))),yt=Math.abs(K-C);if(yt<An)return;let gt=e(tt,it)?Io:w?.(tt,it);if(gt){L||(Et??={cell:Mt,reason:typeof gt=="string"?gt:Bc});return}if(yt>Po){pt??=Mt;return}lt.push({index:nt,oldY:C,newY:K}),B=Math.max(B,yt),xt+=yt,st.has(et)||rt.set(et,Mt)},I),pt?R("Ph\u1EA3i \u0111\xE0o ho\u1EB7c \u0111\u1EAFp qu\xE1 s\xE2u. Th\u1EED k\xE9o d\xE0i tuy\u1EBFn ho\u1EB7c \u0111i v\xF2ng.",pt):!lt.length&&Et?R(Et.reason,Et.cell):{error:"",changes:lt,core:N,cells:[...N,...rt.values()],transition:[...rt.values()],targetAt:X,maxChange:B,movedHeight:xt,blocked:Et}}function M(P,E){if(!i){E(P);return}let v=P%i;for(let w=-1;w<=1;w++)for(let I=-1;I<=1;I++){if(v+I<0||v+I>=i)continue;let N=P+w*i+I;N>=0&&N<r.count&&E(N)}}function b(P,E=!0){if(!P.length)return;let v=new Set,w=new Set;for(let{index:N,oldY:R,newY:D}of P)a.has(N)||a.set(N,R),r.setY(N,E?D:R),v.add(N),M(N,z=>w.add(z));Au(r,v),r.needsUpdate=!0,s.computeVertexNormals();let I=s.getAttribute("normal");if(Au(I,w),o){let N=new Set;for(let R of w){let D=!1;if(M(R,O=>{let G=a.get(O);D||=G!==void 0&&Math.abs(r.getY(O)-G)>=An}),!D&&!c.has(R))continue;c.has(R)||c.set(R,[o.getX(R),o.getY(R),o.getZ(R)]);let[z,H,k]=c.get(R),F=D?(1-Co(I.getY(R),.48,.85))*.86:0;o.setXYZ(R,Jn(z,l.r,F),Jn(H,l.g,F),Jn(k,l.b,F)),N.add(R)}Au(o,N),N.size&&(o.needsUpdate=!0)}s.boundingBox=null,s.boundingSphere=null}function S(){let P=[];for(let[E,v]of a){let w=r.getY(E);Math.abs(w-v)>=An&&P.push({index:E,oldY:v,newY:w})}return P}function A(P){if(!Array.isArray(P)||P.length>r.count)return!1;let E=new Set;for(let v of P){if(!v)return!1;let{index:w,oldY:I,newY:N}=v;if(!Number.isInteger(w)||w<0||w>=r.count||E.has(w)||!Number.isFinite(I)||!Number.isFinite(N)||!Number.isFinite(Math.fround(N))||Math.abs(r.getY(w)-I)>=An||e(r.getX(w),r.getZ(w)))return!1;E.add(w)}return b(P),!0}return{planBrush:f,planRoad:y,planRoadCorridor:_,apply:b,heightDeltas:S,restoreDeltas:A}}var Es=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),Tr=(n,t,e)=>(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0]);function Ru(n){if(n.length<3)return n;let t=n[0],e=n.at(-1),i=0,s=.18;for(let r=1;r<n.length-1;r++){let o=n[r],a=Es(t,e),c=a?Math.max(0,Math.min(1,((o[0]-t[0])*(e[0]-t[0])+(o[1]-t[1])*(e[1]-t[1]))/a**2)):0,l=Es(o,[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c]);l>s&&([i,s]=[r,l])}return i?[...Ru(n.slice(0,i+1)).slice(0,-1),...Ru(n.slice(i))]:[t,e]}function BE(n,t,e){return n.every((i,s)=>{let r=n[(s+1)%4],o=i[1]-r[1],a=r[0]-i[0];return(t-i[0])*o+(e-i[1])*a+Math.max(0,o)+Math.max(0,a)>1e-7})}function wg(n){for(let t=0;t<n.length;t++){let e=n[t],i=n[(t+1)%n.length];for(let s=t+2;s<n.length;s++){if(t===0&&s===n.length-1)continue;let r=n[s],o=n[(s+1)%n.length];if(!(Math.max(e[0],i[0])<Math.min(r[0],o[0])||Math.max(r[0],o[0])<Math.min(e[0],i[0])||Math.max(e[1],i[1])<Math.min(r[1],o[1])||Math.max(r[1],o[1])<Math.min(e[1],i[1]))&&Tr(e,i,r)*Tr(e,i,o)<=0&&Tr(r,o,e)*Tr(r,o,i)<=0)return!0}}return!1}function Tg(n,t){return n.slice(1,-1).some((e,i)=>{let s=n[i],r=n[i+2],o=Math.abs(Tr(s,e,r));return o>1e-7&&Es(s,e)*Es(e,r)*Es(s,r)<2*o*t*.6})}function Ag(n,t,e=0){let i=n.filter((p,x)=>x===0||Es(p,n[x-1])>.001);if(i.length<2)return{error:"K\xE9o d\xE0i n\xE9t \u0111\u1EC3 t\u1EA1o tuy\u1EBFn."};let s=Ru(i),r=new bn(s.map(([p,x])=>new V(p,0,x)),!1,"centripetal"),o=r.getLength();if(o<.24)return{error:"K\xE9o d\xE0i n\xE9t \u0111\u1EC3 t\u1EA1o tuy\u1EBFn."};if(o>20)return{error:"M\u1ED7i n\xE9t d\xE0i t\u1ED1i \u0111a 20 \u0111\u01A1n v\u1ECB. Chia tuy\u1EBFn th\xE0nh nhi\u1EC1u \u0111o\u1EA1n."};let a=r.getSpacedPoints(Math.ceil(o/.2)).map(({x:p,z:x})=>[p,x]);if(Tg(a,t)){if(a=ro(s,t*.64),!a||Tg(a,t))return{error:"Kh\xFAc cua qu\xE1 g\u1EAFt v\u1EDBi b\u1EC1 r\u1ED9ng n\xE0y. H\xE3y v\u1EBD cua r\u1ED9ng h\u01A1n."};o=a.slice(1).reduce((p,x,g)=>p+Es(x,a[g]),0)}let c=Yn(a),l=p=>c.map(({x,z:g,dx:m,dz:f})=>[x-f*p,g+m*p]),h=l(-t/2),u=l(t/2);if(wg([...h,...[...u].reverse()]))return{error:"D\u1EA3i v\u1EBD b\u1ECB ch\u1ED3ng l\xEAn ch\xEDnh n\xF3."};if(e&&wg([...l(-(t+e)/2),...l((t+e)/2).reverse()]))return{error:"Ch\u1EEBa th\xEAm kho\u1EA3ng \u0111\u1EA5t gi\u1EEFa hai nh\xE1nh d\u1ED1c."};let d=new Map;for(let p=1;p<a.length;p++){let x=[h[p-1],h[p],u[p],u[p-1]];if(x.some((f,y)=>Tr(f,x[(y+1)%4],x[(y+2)%4])<=0))return{error:"Kh\xFAc cua qu\xE1 g\u1EAFt v\u1EDBi b\u1EC1 r\u1ED9ng n\xE0y. H\xE3y v\u1EBD cua r\u1ED9ng h\u01A1n."};let g=x.map(([f])=>f),m=x.map(([,f])=>f);for(let f=Math.floor(Math.min(...g));f<Math.ceil(Math.max(...g));f++)for(let y=Math.floor(Math.min(...m));y<Math.ceil(Math.max(...m));y++)BE(x,f,y)&&d.set(`${f},${y}`,{x:f,z:y})}return{points:a,stations:c,cells:[...d.values()],width:t,length:o,error:""}}var kE={core:"#92c67a",expansion:"#e2c672",terrace:"#dfcf9c",slope:"#ae775a",buffer:"#c5a880",water:"#5699ae"},HE={core:"L\xF5i c\xF3 th\u1EC3 x\xE2y",expansion:"V\xF9ng m\u1EDF r\u1ED9ng",terrace:"\u0110\u1EA5t chuy\u1EC3n cao \u0111\u1ED9",slope:"S\u01B0\u1EDDn d\u1ED1c",buffer:"V\xF9ng \u0111\u1EC7m c\u1EA3nh quan",water:"M\u1EB7t n\u01B0\u1EDBc"},Lo={dirt:"\u0110\u1EA5t",stone:"\u0110\xE1 l\xE1t",asphalt:"Nh\u1EF1a"},Vc={level:new _t("#00e5ff"),fill:new _t("#ffffff"),shallowCut:new _t("#ffab87"),deepCut:new _t("#ff5722")};function Rg(n){return Math.abs(n)<=.025?Vc.level:n<0?Vc.fill:Vc.shallowCut.clone().lerp(Vc.deepCut,kt.clamp((n-.025)/.775,0,1))}var Fe={left:-24,right:22,top:-25,bottom:20};function Cg({scene:n,canvas:t,surfaceY:e,blockers:i,town:s}){let r=s?"linguacity-demo-built-town-v1":"linguacity-demo-planning-v3",o=s?s.roadSample:Np,a=T=>s?Kh(T,e,s.measure):Kh(T),c=document.querySelector("#planning-controls"),l=document.querySelector("#planning-status"),h=document.querySelector("#bus-level"),u=document.querySelector("#road-surface"),d=document.querySelector("#apply-surface"),p=[...document.querySelectorAll("[data-plan-mode]")],x=document.querySelector("#show-zones"),g=document.querySelector("#show-lanes"),m=document.querySelector("#traffic-legend"),f=document.querySelector("#show-grid"),y=document.querySelector("#road-width"),_=document.querySelector("#auto-level"),M=document.querySelector("#flatten-size"),b=document.querySelector("#suggest-detour"),S=document.querySelector("#undo-edit"),A=document.querySelector("#redo-edit"),P=document.querySelector("#stroke-mode"),E=document.querySelector("#road-gesture"),v=null,w=null,I=document.querySelector("#edit-options"),N=document.querySelector("#edit-option-list"),R=s&&Sg(s.terrain),D=s?.terrain.scenery,z=new Set(i.filter(T=>Number.isInteger(T.sceneryId)).map(T=>T.sceneryId)),H=[],k=[],F=new jt,O=e,G=(T,W)=>{let Y=s&&O(T,W);if(s&&Math.abs(Y-e(T,W))>1e-5)return Y;let q=ho($)&&Sn(T,W,s?.hillRoute);if(q&&q.distance<=1)return(s?Math.max(q.height,e(T,W)):q.height)+.016;if(s)return s.landscape.height(T,W);if(uo($)){let J=Kd(T,W);if(J!==null)return J;let ot=zi(T,W);if(ot&&ot.distance<=.45)return ot.height-.01}return e(T,W)},Q=_m(G,s?.trips);F.add(Q.group),n.add(F),c.hidden=!1,s&&(x.checked=!1,x.closest("label").hidden=!0,f.closest("label").hidden=!0,c.querySelector(".planning-legend").hidden=!0);let X=[];for(let T=Tn.top;!s&&T<=Tn.bottom;T++)for(let W=Tn.left;W<=Tn.right;W++){let Y={x:W,z:T},q=Zh(Y);if(q==="water")continue;let J=gs(Y),ot=i.some(mt=>Ut(Y,mt));q==="buffer"&&!J&&!ot||X.push({...Y,color:J?J.future?"#f5ce68":"#ffda91":kE[ot?"buffer":q]})}let j=[];for(let{x:T,z:W,w:Y,d:q}of s?[]:$h)for(let[J,ot,mt,Nt]of[[T,W,T+Y,W],[T+Y,W,T+Y,W+q],[T+Y,W+q,T,W+q],[T,W+q,T,W]]){let St=4*Math.hypot(mt-J,Nt-ot);for(let Wt=0;Wt<St;Wt++)for(let Vt of[Wt/St,(Wt+1)/St]){let At=kt.lerp(J,mt,Vt),Ft=kt.lerp(ot,Nt,Vt);j.push(At,e(At,Ft)+.055,Ft)}}let at=new Xn(new ae().setAttribute("position",new Gt(j,3)),new Ln({color:"#968054",transparent:!0,opacity:.72,depthWrite:!1}));at.renderOrder=5,F.add(at);let $,st,rt=Up,lt="inspect",pt,Et,B,xt,nt,tt,it,Mt,et,L,C,K,yt,gt,vt=0;function Ut(T,W){return Math.hypot(Math.max(T.x-W.x,0,W.x-T.x-1),Math.max(T.z-W.z,0,W.z-T.z-1))<W.radius}let It=T=>!D?.hidden.has(T.sceneryId);function Ot(T){if(s&&(T.x<Tn.left||T.x>Tn.right||T.z<Tn.top||T.z>Tn.bottom))return"Ngo\xE0i ph\u1EA1m vi ch\u1EC9nh \u0111\u01B0\u1EDDng c\u1EE7a b\u1EA3n \u0111\u1ED3.";let W=s?s.error(T):Jh(T);if(W)return W;let Y=i.find(ot=>Ut(T,ot));return Y?Y.kind==="fence"?"Ch\u1EEBa h\xE0ng r\xE0o \u1EDF m\xE9p d\u1ED1c.":"Gi\u1EEF kho\u1EA3ng c\xE1ch v\u1EDBi c\xE2y ho\u1EB7c c\u1EE5m \u0111\xE1.":s?"":!((T.x===7||T.x===8)&&(T.z===-6||T.z===-5))&&(Sn(T.x+.5,T.z+.5)?.distance??1/0)<1.52?"Ch\u1EEBa h\xE0nh lang c\u1EE7a \u0111\u01B0\u1EDDng xe l\xEAn \u0111\u1ED3i.":!(T.z===-13&&T.x>=-7&&T.x<=-5)&&(zi(T.x+.5,T.z+.5)?.distance??1/0)<.65?"Ch\u1EEBa l\u1ED1i xu\u1ED1ng c\u1EA7u ven su\u1ED1i.":""}function Ht(T){return T.x<Fe.left||T.x>Fe.right||T.z<Fe.top||T.z>Fe.bottom?"Ngo\xE0i ph\u1EA1m vi ch\u1EC9nh \u0111\u01B0\u1EDDng c\u1EE7a b\u1EA3n \u0111\u1ED3.":s.overlaps(T)?"\u0110\u01B0\u1EDDng ch\u1EA1m c\xF4ng tr\xECnh hi\u1EC7n c\xF3.":$.get(ht(T))?.roadCurveId?"N\u1ED1i \u0111\u01B0\u1EDDng t\u1EA1i \u0111\u1EA7u d\u1EA3i cong c\xF3 s\u1EB5n.":s.landscape.bridge.some(q=>Ut(T,{...q,radius:.58}))||T.z<-6&&s.protectedPath(T.x+.5,T.z+.5,.12)&&Sn(T.x+.5,T.z+.5,s.hillRoute)?.distance<1.12?"Ch\u1EEBa kho\u1EA3ng tr\u1ED1ng cho \u0111\u01B0\u1EDDng \u0111\u1ED3i ho\u1EB7c c\u1EA7u c\xF3 s\u1EB5n.":i.some(q=>!Number.isInteger(q.sceneryId)&&Ut(T,q))?"\u0110\u01B0\u1EDDng ch\u1EA1m c\u1EA3nh quan \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7.":""}function te(T){return T.x<Fe.left||T.x>Fe.right||T.z<Fe.top||T.z>Fe.bottom?"V\xF9ng san ch\u1EA1m r\xECa b\u1EA3n \u0111\u1ED3.":$.has(ht(T))||s.overlaps(T)||s.protectedPath(T.x+.5,T.z+.5,.07)?"V\xF9ng san ch\u1EA1m c\xF4ng tr\xECnh ho\u1EB7c l\u1ED1i c\xF3 s\u1EB5n.":!1}function bt(T,W,Y=!0){if(T<Fe.left||T>Fe.right+1||W<Fe.top||W>Fe.bottom+1)return"V\xF9ng ch\u1EC9nh \u0111\u1ECBa h\xECnh ch\u1EA1m r\xECa b\u1EA3n \u0111\u1ED3.";if(cn(T,W)||s.protectedPath(T,W,.07))return"Qu\xE1 s\xE1t m\u1EB7t n\u01B0\u1EDBc ho\u1EB7c l\u1ED1i c\xF3 s\u1EB5n.";for(let q of[T-.001,T+.001])for(let J of[W-.001,W+.001]){let ot=di({x:q,z:J});if($.has(ht(ot))||s.overlaps(ot))return"Qu\xE1 s\xE1t c\xF4ng tr\xECnh ho\u1EB7c \u0111\u01B0\u1EDDng hi\u1EC7n c\xF3.";if(Y&&i.some(mt=>It(mt)&&Ut(ot,mt)))return"Qu\xE1 s\xE1t c\xE2y ho\u1EB7c c\u1EE5m \u0111\xE1."}return!1}function ce(){try{let T=JSON.parse(localStorage.getItem(r));if(!T||!Array.isArray(T.roads)||![1,2,3].includes(T.level))return!1;let W=new Map;for(let q of T.roads){if(!Number.isInteger(q.x)||!Number.isInteger(q.z)||![wt,Jt,wt|Jt].includes(q.axes)&&!(q.axes===0&&q.curveOnly&&typeof q.roadCurveId=="string")||!Ni.includes(q.material)||!s&&Ot(q)||s&&(q.x<Fe.left||q.x>Fe.right||q.z<Fe.top||q.z>Fe.bottom||s.overlaps(q)||["roadY","roadStartY","roadEndY","bridgeY"].some(J=>q[J]!==void 0&&!Number.isFinite(q[J]))||q.bridgeId!==void 0&&(typeof q.bridgeId!="string"||!Number.isFinite(q.bridgeY)||q.axes===(wt|Jt))))return!1;W.set(ht(q),q)}let Y=hs(W);return Y.some(q=>q.width>4)||!s&&a(Y)||R&&T.terrain&&!R.restoreDeltas(T.terrain)?!1:(D&&Array.isArray(T.hiddenScenery)&&D.apply(T.hiddenScenery,!0),$=W,rt=T.level,!0)}catch{return!1}}function ne(){try{localStorage.setItem(r,JSON.stringify({roads:[...$.values()],level:rt,terrain:R?.heightDeltas(),hiddenScenery:D&&[...D.hidden]}))}catch{l.textContent+=" Tr\xECnh duy\u1EC7t ch\u1EC9 gi\u1EEF c\xE1c thay \u0111\u1ED5i trong phi\xEAn n\xE0y."}}function $t(T){T&&(F.remove(T),T.traverse(W=>W.geometry?.dispose()))}function qt(){st=zp($,rt),O=s?_c(st,e):e,pt&&(pt.group.children.filter(J=>J.material?.isMeshBasicMaterial).forEach(J=>J.material.dispose()),$t(pt.group)),Et&&(Et.children.forEach(J=>J.material.dispose()),$t(Et));for(let J of[C,K])J?.material.dispose(),$t(J);let T=X.filter(J=>{if($.has(ht(J)))return!1;let ot=J.x+.5,mt=J.z+.5;return(Sn(ot,mt)?.distance??1/0)>=1.35&&(zi(ot,mt)?.distance??1/0)>=.83});C=vs(T,e,{opacity:.3,order:4}),K=vs(T,e,{opacity:.42,order:4,grid:!0}),F.add(C,K);let W=Za(st,"walk",G),Y=Za(st,"car",G),q=Za(st,"motorcycle",G);if(Ka(Y,st,"car",s?.hillRoute),Ka(q,st,"motorcycle",s?.hillRoute),s?s.landscape.connect(W):(Ka(W,st,"walk"),jd(W,st)),pt=cu(st,O,D?i.filter(It):i,s?{terrainPaths:!1,hillRoute:s.hillRoute,reserved:s.overlaps,groundY:e}:void 0),s){let J=new Map(R.heightDeltas().map(({index:ot,oldY:mt})=>[ot,mt]));if(J.size){let ot=Gp(st,O,e,(mt,Nt)=>e(mt,Nt,J));ot&&pt.group.add(ot)}}Et=new jt,Q.setRoads(st,W,Y,q),Et.add(Sc(W,G,"#237c64"),Sc(Y,G,"#344f9e"),Sc(q,G,"#af4826",(J,ot)=>(!J.id.startsWith("roundabout:")||!ot.id.startsWith("roundabout:"))&&([1,3].includes(J.section.width)||[1,3].includes(ot.section.width)))),F.add(pt.group,Et),Bt()}function Bt(){C.visible=x.checked&&!f.checked,K.visible=x.checked&&f.checked,at.visible=x.checked,Et.visible=g.checked,m&&(m.hidden=!g.checked)}function Yt(T,W,Y=O,q=.61){xt?.material.dispose(),$t(xt),xt=null,T.length&&(xt=vs(T.map(J=>({...J,color:J.color??W})),Y,{opacity:q,grid:!0,elevation:.081,order:5}),F.add(xt))}function re(){h.value=String(rt);for(let[T,W]of[...u.options].entries())W.disabled=T>=rt;u.selectedIndex>=rt&&(u.value="dirt"),d.disabled=!B?.length,s&&(S.disabled=!H.length||!!L||!!et||!!gt,A.disabled=!k.length||!!L||!!et||!!gt)}function pe(){Yt([],""),nt?.material.dispose(),$t(nt),nt=null,tt?.material.dispose(),$t(tt),tt=null,it?.traverse(T=>T.material?.dispose()),$t(it),it=null,Mt&&(Mt.traverse(T=>T.material?.dispose()),$t(Mt),Mt=null)}function ie(){gt=null,I.hidden=!0,N.replaceChildren(),pe()}function Ct(){v=null,w?.traverse(T=>T.material?.dispose()),$t(w),w=null}function Z(T){Ct(),v={origin:T,...dc(T,Fe)},w=new jt;let W=[],{outline:Y}=v;for(let[ot,mt]of Y.entries()){let Nt=Y[(ot+1)%Y.length],St=Math.max(1,Math.ceil(Math.hypot(Nt[0]-mt[0],Nt[1]-mt[1])/.5));for(let Wt=0;Wt<St;Wt++)for(let Vt of[Wt/St,(Wt+1)/St]){let At=kt.lerp(mt[0],Nt[0],Vt),Ft=kt.lerp(mt[1],Nt[1],Vt);W.push(At,Math.max(e(At,Ft),cn(At,Ft)?.y??-1/0)+.14,Ft)}}let q=new Xn(new ae().setAttribute("position",new Gt(W,3)),new Ln({color:"#72edff",transparent:!0,opacity:.85,depthTest:!1})),J=new Xt(new no(.28,.41,24),new nn({color:"#72edff",depthTest:!1,side:Pe}));J.rotation.x=-Math.PI/2,J.position.set(T[0],Math.max(e(...T),cn(...T)?.y??-1/0)+.16,T[1]),q.renderOrder=J.renderOrder=8,w.add(q,J),F.add(w)}function Pt(T){L=null,Q.restrict([]),lt=T,B=null,s?(ie(),Ct(),et=null,M.closest("label").hidden=T!=="flatten",E&&(E.closest("label").hidden=T!=="draw"),P.closest("label").hidden=T!=="slope"&&(T!=="draw"||E?.value==="points"),yt=null,b.hidden=!0):Yt([],"");for(let W of p)W.setAttribute("aria-pressed",String(W.dataset.planMode===lt));t.dataset.planMode=lt,re(),l.textContent={inspect:s?"K\xE9o \u0111\u1EC3 xem b\u1EA3n \u0111\u1ED3. B\u1EA5m c\xF4ng tr\xECnh ho\u1EB7c \u0111\u01B0\u1EDDng \u0111\u1EC3 xem th\xF4ng tin.":"K\xE9o \u0111\u1EC3 xem b\u1EA3n \u0111\u1ED3. B\u1EA5m m\u1ED9t l\xF4 ho\u1EB7c \u0111o\u1EA1n \u0111\u01B0\u1EDDng \u0111\u1EC3 ki\u1EC3m tra.",draw:s?E?.value==="points"?"Ch\u1EA5m A, r\u1ED3i ch\u1EA5m B trong ph\u1EA1m vi 60 \u0111\u01A1n v\u1ECB. K\xE9o \u0111\u1EC3 d\u1ECBch camera.":"Ch\u1ECDn b\u1EC1 r\u1ED9ng r\u1ED3i k\xE9o. Tim tuy\u1EBFn d\xE0i t\u1ED1i \u0111a 60 \u0111\u01A1n v\u1ECB.":"K\xE9o m\u1ED9t d\u1EA3i th\u1EB3ng. V\u1EBD d\u1EA3i song song s\xE1t b\xEAn \u0111\u1EC3 t\u0103ng b\u1EC1 r\u1ED9ng.",erase:s?"K\xE9o qua \u0111o\u1EA1n mu\u1ED1n x\xF3a. Ch\u1EA1m m\u1ED9t ph\u1EA7n c\u1EA7u \u0111\u1EC3 x\xF3a c\u1EA3 c\u1EA7u v\xE0 \u0111\u01B0\u1EDDng d\u1EABn.":"K\xE9o qua d\u1EA3i mu\u1ED1n x\xF3a. C\xE1c d\u1EA3i li\u1EC1n k\u1EC1 s\u1EBD t\xEDnh l\u1EA1i b\u1EC1 r\u1ED9ng.",upgrade:"B\u1EA5m \u0111o\u1EA1n c\u1EA7n \u0111\u1ED5i m\u1EB7t, ch\u1ECDn v\u1EADt li\u1EC7u r\u1ED3i b\u1EA5m \xC1p d\u1EE5ng.",flatten:"Ch\u1EA1m \u0111\u1EC3 d\xF9ng c\u1EE1 v\xF9ng san, ho\u1EB7c k\xE9o m\u1ED9t v\xF9ng t\u1ED1i \u0111a 12\xD712. \xD4 \u0111\u1EA7u quy\u1EBFt \u0111\u1ECBnh cao \u0111\u1ED9.",slope:"Ch\u1ECDn b\u1EC1 r\u1ED9ng r\u1ED3i k\xE9o t\u1EEB ch\xE2n l\xEAn \u0111\u1EC9nh ho\u1EB7c ng\u01B0\u1EE3c l\u1EA1i. Ch\u1ECDn V\u1EBD t\u1EF1 do \u0111\u1EC3 u\u1ED1n quanh s\u01B0\u1EDDn \u0111\u1ED3i."}[lt]}function Dt(T){let W=[];for(let J=T.z;J<T.z+T.d;J++)for(let ot=T.x;ot<T.x+T.w;ot++)W.push({x:ot,z:J});Yt([...W,T.gate],"#fed98c");let Y=st.get(ht(T.gate)),q=Y?Qt(Y)>=2?"Ti\u1EBFp c\u1EADn b\u1EB1ng \u0111\u01B0\u1EDDng xe.":"Ti\u1EBFp c\u1EADn b\u1EB1ng l\u1ED1i \u0111i b\u1ED9.":"L\u1ED1i v\xE0o \u0111ang thi\u1EBFu \u0111\u01B0\u1EDDng n\u1ED1i.";l.textContent=`L\xF4 tr\u1ED1ng \xB7 ${T.w} \xD7 ${T.d} \xF4. ${q}`}function Qt(T){if(T.roadCurveId){let W=[...st.values()].find(Y=>Y.roadCurve?.id===T.roadCurveId)?.roadCurve;if(W)return W.width}return Math.max(1,...[wt,Jt].filter(W=>T.axes&W).map(W=>Ye($,T,W).width))}function Kt(T,W){if(!T)return;let Y=st.get(ht(T));if(lt==="upgrade")B=zh(st,T),Yt(B,"#ffd071"),re(),l.textContent=B.length?`\u0110\xE3 ch\u1ECDn ${B.length} \xF4 \u0111\u01B0\u1EDDng ${Lo[Y.material].toLowerCase()}. Ch\u1ECDn v\u1EADt li\u1EC7u \u0111\u1EC3 \xE1p d\u1EE5ng.`:"Ch\u1ECDn m\u1ED9t nh\xE1nh gi\u1EEFa hai n\xFAt giao, ho\u1EB7c m\u1ED9t \u0111o\u1EA1n t\u1EDBi \u0111\u1EA7u c\u1EE5t.";else if(W)Yt([],""),l.textContent=W.name;else if(Y){Yt(zh(st,T),"#ffd071");let q=Qt(Y),J={1:"\u0110i b\u1ED9 v\xE0 xe m\xE1y",2:"\u0110i b\u1ED9 v\xE0 l\xE0n chung \xF4 t\xF4, xe m\xE1y",3:"\u0110i b\u1ED9, xe m\xE1y b\xEAn ph\u1EA3i v\xE0 \xF4 t\xF4 ri\xEAng"}[q]??"\u0110i b\u1ED9 v\xE0 xe c\u01A1 gi\u1EDBi",ot=Y.bridgeId?Vp([...st.values()].filter(mt=>mt.bridgeId===Y.bridgeId)):Lo[Y.material];l.textContent=`${ot} \xB7 ${q}\xD7 \xB7 ${J}.`}else if(s)Yt([],""),l.textContent="K\xE9o \u0111\u1EC3 xem b\u1EA3n \u0111\u1ED3. B\u1EA5m c\xF4ng tr\xECnh ho\u1EB7c \u0111\u01B0\u1EDDng \u0111\u1EC3 xem th\xF4ng tin.";else{let q=gs(T);if(q)Dt(q);else{let J=Zh(T),ot=xo(T),mt=Ot(T);Yt([T],mt?"#d78769":"#e3d582");let Nt=J==="terrace"?" Ki\u1EC3m tra \u0111\u1ED9 ch\xEAnh to\xE0n l\xF4 tr\u01B0\u1EDBc khi ch\u1ECDn m\xF3ng b\u1EADc.":"";l.textContent=`${HE[J]} \xB7 Cao \u0111\u1ED9 ${ot.low.toFixed(2)}\u2013${ot.high.toFixed(2)}.${Nt} ${mt}`}}}function le(T){if(!T)return;let W=et.from;!et.axis&&!pi(W,T)&&(et.axis=Math.abs(T.x-W.x)>=Math.abs(T.z-W.z)?wt:Jt);let Y=et.axis??wt,q=Y===wt?{x:T.x,z:W.z}:{x:W.x,z:T.z},J=lt==="erase"?"erase":u.value,ot=$a($,W,q,J,Ot,Y),mt=At=>At.cells.some(Ft=>ot.cells.some(Tt=>pi(Ft,Tt))),Nt=ot.error?[]:hs(ot.roads).filter(mt),St=!ot.error&&lt==="erase"?hs($).filter(mt):[],Wt=ot.error||a(Nt),Vt=[...new Map([...ot.cells,...[...Nt,...St].flatMap(At=>At.cells)].map(At=>[ht(At),At])).values()];et.trial={...ot,error:Wt,affected:Vt},Yt(Vt,Wt?"#db7d60":lt==="erase"?"#dbbc81":"#e4d575"),l.textContent=Wt||(lt==="erase"?`X\xF3a ${ot.cells.length} \xF4 theo n\xE9t k\xE9o.`:`Xem tr\u01B0\u1EDBc \xB7 r\u1ED9ng t\u1EDBi ${ot.width}\xD7.`)}function he(T){let W=new Set(T.map(J=>{let ot=$.get(ht(J));return ot?.bridgeId??ot?.approachBridgeId}).filter(Boolean)),Y=new Map(T.map(J=>[ht(J),J]));for(let[J,ot]of $)W.has(ot.bridgeId??ot.approachBridgeId)&&Y.set(J,ot);let q=new Map(Wd($,[...Y.keys()]));for(let[J,ot]of $)q.has(J)||Y.set(J,ot);for(let J of Y.keys())q.delete(J);return{roads:q,cells:[...Y.values()],changes:[],error:"",width:1}}function we(T,W=T.cells,Y=[],q=!1){let J=new Set(T.error?[]:D.removals(W,T.changes,Y));if(q&&!T.error)for(let ot of i)Number.isInteger(ot.sceneryId)&&It(ot)&&W.some(mt=>Ut(mt,ot))&&J.add(ot.sceneryId);return{...T,scenery:[...J].map(ot=>({id:ot,hidden:!0}))}}function Ne(T,{centerline:W,...Y}={}){let q={roads:$,cells:T,width:Number(y.value),material:u.value,surfaceY:e,waterAt:cn,obstacle:Ht,allowLeveling:_.checked,assisted:!0,...Y},J=At=>{if(!W)return xc(At);if(!At.elevated){let Ft=iu({...At,route:W});if(!Ft.legacyBridge)return{...Ft,length:W.length}}return{...Bp(xc(At),W),legacyBridge:!0}},ot=J(q);if(ot.error||!ot.gradeEdits.length)return we({...ot,changes:[]},ot.cells,[],!0);let mt=R.planRoad(ot.gradeEdits,(At,Ft)=>bt(At,Ft,!1));if(mt.error)return{...ot,error:mt.error,errorCell:mt.errorCell,changes:[]};let Nt=new Map(mt.changes.map(({index:At,newY:Ft})=>[At,Ft])),St=J({...q,cells:ot.route??T,surfaceY:(At,Ft)=>e(At,Ft,Nt),allowLeveling:!1});if(St.error)return{...St,changes:[]};let Wt=St.cells.filter(At=>!St.roads.get(ht(At))?.bridgeId),Vt=new Set(Wt.map(ht));return we({...St,core:Wt,transition:mt.cells.filter(At=>!Vt.has(ht(At))),changes:mt.changes},St.cells,mt.cells,!0)}function ue(T,W){let Y=Number(y.value),q;for(let J of[1.25,2.25]){let ot=R.planRoadCorridor(T,{mode:W,width:Y,shoulder:J,isLocked:(St,Wt)=>bt(St,Wt,!1)});if(ot.error||!ot.changes.length)return ot;let mt=new Map(ot.changes.map(({index:St,newY:Wt})=>[St,Wt])),Nt=iu({roads:$,route:T,width:Y,material:u.value,surfaceY:(St,Wt)=>e(St,Wt,mt),waterAt:cn,obstacle:Ht});if(!Nt.error)return we({...ot,...Nt,length:T.length},Nt.cells,ot.transition,!0);q={...Nt,error:ot.blocked?.reason??Nt.error,errorCell:ot.blocked?.cell??Nt.errorCell,changes:[]}}return q}function Ue({cells:T,centerline:W}){let Y=Ne(T,{centerline:W}),q=mt=>W&&!mt.legacyBridge?{...mt,visualRoute:W}:mt;Y=q(Y);let J=[];if(Y.error||J.push({trial:Y,kind:Y.bridges?.length?"bridge":Y.changes.length?"light-grade":"flat",label:Y.bridges?.length?"\u0110\u01B0\u1EDDng v\xE0 c\u1EA7u":Y.changes.length?"L\xE0m d\u1ED1c nh\u1EB9 theo \u0111\u01B0\u1EDDng":"\u0110\u01B0\u1EDDng theo \xF4"}),_.checked&&W&&!W.error&&!Y.legacyBridge&&!Y.bridges?.length&&!W.cells.some(mt=>Ht(mt)&&!$.get(ht(mt))?.roadCurveId)){let Nt=(W.length<=24?["slope","flatten"]:["slope"]).map(St=>({kind:St,label:St==="flatten"?"San ph\u1EB3ng":"L\xE0m d\u1ED1c",trial:q(ue(W,St))}));for(let St of Nt)!St.trial.error&&St.trial.changes.length&&J.push(St);if(!J.length){let St=Nt.find(Wt=>Wt.trial.error)?.trial;St?.error&&St.error!==Y.error&&(Y={...Y,note:St.error})}}return{trial:Y,candidates:J}}function Ge(T,W=!1,Y=!1){pe();let q=lt==="flatten",J=q||lt==="slope"||lt==="draw"&&T.core&&T.changes.length,ot=new Map((T.skipped??[]).map(Ft=>[ht(Ft),Ft]));q&&T.errorCell&&ot.set(ht(T.errorCell),T.errorCell);let mt=new Map(T.changes.map(({index:Ft,newY:Tt})=>[Ft,Tt])),Nt=(Ft,Tt)=>e(Ft,Tt,mt),St=new Map((T.cells??[]).map(Ft=>[ht(Ft),{...Ft,color:T.roads?.get(ht(Ft))?.bridgeId?"#80cbe4":T.changes.length?"#edc368":"#a0db87"}]));if(T.core){for(let Ft of T.transition??[])St.set(ht(Ft),{...Ft,color:"#c6b47f"});for(let Ft of T.core){let Tt=Ft.x+.5,ee=Ft.z+.5,ze=T.targetAt?.(Tt,ee)??T.targetY??Nt(Tt,ee),je=J?Rg(e(Tt,ee)-ze):"#83cd93";St.set(ht(Ft),{...Ft,color:je})}}T.errorCell&&!q&&St.set(ht(T.errorCell),{...T.errorCell,color:"#d66c58"});let Wt=(Ft,Tt)=>Math.max(e(Ft,Tt),e(Ft,Tt,mt)),Vt=lt==="erase"?O:T.roads?_c(T.roads,Wt):Wt,At=(Ft,Tt)=>Math.max(Vt(Ft,Tt),cn(Ft,Tt)?.y??-1/0);if(T.ribbon){T.errorCell&&Yt([T.errorCell],"#ff5722",e,.25);let Ft=(ze,je)=>Math.max(e(ze,je),cn(ze,je)?.y??-1/0),Tt=T.error?"#ff5722":T.targetAt?(ze,je)=>Rg(e(ze,je)-T.targetAt(ze,je)):"#00e5ff",ee=W&&lt==="draw"?.1:.25;it=Zp(T.ribbon,Ft,Tt,ee,T.error?"#ff7665":"#fffdf5"),F.add(it)}else if(J){let Ft=[...St.values()].filter(ee=>!ot.has(ht(ee))),Tt=(ee,ze)=>Math.max(e(ee,ze),cn(ee,ze)?.y??-1/0);if(Yt(Ft,"#a0db87",Tt,.25),Ft.length||ot.size){let ee=W?T.core??[]:Ft;tt=Jp(ee,ot.values(),Tt),F.add(tt)}}else Yt([...St.values()],"#a0db87",At,W?T.roadVisual?.12:.35:.61);if(J&&W&&T.core?.length&&!T.error){let Ft=q?T:{...T,targetAt:Nt},Tt=im(Ft,Nt,Y||!q);it?it.add(Tt):(it=Tt,F.add(it))}if(T.discarded?.length&&(nt=vs(T.discarded.map(Ft=>({...Ft,color:"#eb645b"})),At,{opacity:.28,grid:!0,elevation:.085,order:5}),F.add(nt)),W&&lt==="draw"&&!T.error){let Ft=new Map(T.cells.map(Tt=>[ht(Tt),T.roads.get(ht(Tt))]).filter(([,Tt])=>Tt));if(T.junctionStyle){for(let Tt of T.roads.values())if(Tt.junctionStyle&&Tt.junctionStyle!==$.get(ht(Tt))?.junctionStyle)for(let ee=-1;ee<=1;ee++)for(let ze=-1;ze<=1;ze++){let je=ht({x:Tt.x+ee,z:Tt.z+ze}),ws=T.roads.get(je);ws&&Ft.set(je,ws)}}Mt=cu(Ft,_c(T.roads,(Tt,ee)=>e(Tt,ee,mt)),[],{terrainPaths:!1,groundY:e,preview:!0}).group,Mt.traverse(Tt=>{if(!Tt.material)return;let ee=Tt.material.clone();Tt.material.isMeshBasicMaterial&&Tt.material.dispose(),Tt.material=ee,ee.transparent=!0,ee.opacity=T.roadVisual?.92:.62,ee.depthWrite=!1,Tt.castShadow=!1,Tt.renderOrder=6}),F.add(Mt)}if(W&&T.scenery?.length)for(let Ft of D.points(T.scenery.map(Tt=>Tt.id).filter(Tt=>z.has(Tt)))){let Tt=new Xt(new no(.16,.22,12),new nn({color:"#c8574e",transparent:!0,opacity:.8,depthTest:!1}));Tt.rotation.x=-Math.PI/2,Tt.position.set(Ft.x,e(Ft.x,Ft.z)+.08,Ft.z),Tt.renderOrder=7,Mt||(Mt=new jt,F.add(Mt)),Mt.add(Tt)}l.textContent=T.error?`${T.error}${T.errorCell?` \xB7 \xD4 (${T.errorCell.x}, ${T.errorCell.z})`:""}${T.note?` ${T.note}`:""}`:lt==="draw"?`Xem tr\u01B0\u1EDBc \xB7 ${T.width}\xD7${Number.isFinite(T.length)?` \xB7 ${T.length.toLocaleString("vi-VN",{maximumFractionDigits:1})}/60 \u0111\u01A1n v\u1ECB`:""}${T.bridges?.length?` \xB7 ${T.bridges.length} c\u1EA7u`:""}${T.changes.length?" \xB7 c\xF3 ch\u1EC9nh n\u1EC1n":""}.${T.note?` ${T.note}`:""}`:lt==="erase"?`Xem tr\u01B0\u1EDBc x\xF3a ${T.cells.length} \xF4.`:lt==="slope"?`D\u1ED1c ${Math.round((T.grade??0)*100)}% \xB7 ${T.ribbon?`r\u1ED9ng ${T.ribbon.width}\xD7 \xB7 `:""}${T.core?.length??0} \xF4.`:T.core?`San ${T.core.length} \xF4 \xB7 vi\u1EC1n ${T.transition.length} \xF4${T.skipped?.length?` \xB7 b\u1ECF qua ${T.skipped.length} \xF4`:""}${T.capped?" \xB7 gi\u1EDBi h\u1EA1n 12\xD712":""}.`:`Xem tr\u01B0\u1EDBc \xB7 ${T.changes.length} \u0111\u1EC9nh \u0111\u1ECBa h\xECnh thay \u0111\u1ED5i.`}function Ss({from:T,cells:W},Y,q={}){let J=R.planBrush({mode:lt,from:T,to:Y,size:Number(M.value),cells:lt==="slope"?W:void 0,isLocked:(ot,mt)=>bt(ot,mt,!1),lockCell:te,...q});return we({...J,roads:$},J.core??[],J.transition)}function Uo(T,W={}){let Y=Ag(T.points,Number(y.value),1);return Y.error?{changes:[],cells:[],error:Y.error}:Ss(T,T.last,{ribbon:Y,...W})}function Gi(T){let W=Number(y.value),Y=dr(Qh(T,$,W),W);return Wi(Y)}function Wi(T){let W=T.points.reduce((Y,[q,J])=>Fi(Y,di({x:q,z:J})),[]);return{centerline:T,cells:W}}function Xi(T,W){if(T.centerline?.error||!T.centerline)return null;let Y=pc(T.centerline,Number(y.value),mt=>s.overlaps(mt));if(!Y)return null;let q=Y.route?Ue(Wi(Y.route)):{candidates:[]},J=`\xD4 (${Y.blocked.x}, ${Y.blocked.z})`,ot=W?`${J} v\u01B0\u1EDBng c\xF4ng tr\xECnh. Ch\u01B0a n\u1ED1i t\u1EDBi B.`:`${J} v\u01B0\u1EDBng c\xF4ng tr\xECnh. Ch\u1EC9 x\xE2y \u0111o\u1EA1n ph\xEDa tr\u01B0\u1EDBc.`;return{...Y,candidates:q.candidates.map(({trial:mt,label:Nt})=>({label:Nt==="\u0110\u01B0\u1EDDng theo \xF4"?"\u0110\u1EBFn tr\u01B0\u1EDBc c\xF4ng tr\xECnh":Nt,trial:{...mt,discarded:Y.discarded,errorCell:Y.blocked,note:ot}}))}}function No(T){if(!T)return;let W=[T.x,T.z];if(!v){if(!dc(W,Fe).contains(W)){l.textContent="Ch\u1ECDn A trong ph\u1EA1m vi ch\u1EC9nh \u0111\u01B0\u1EDDng.";return}Z(W),l.textContent="\u0110\xE3 ch\u1ECDn A. Ch\u1EA5m B trong v\xF9ng vi\u1EC1n xanh, c\xE1ch A t\u1ED1i \u0111a 60 \u0111\u01A1n v\u1ECB.";return}if(!v.contains(W)){l.textContent="Ch\u1ECDn B trong ph\u1EA1m vi ch\u1EC9nh \u0111\u01B0\u1EDDng v\xE0 c\xE1ch A t\u1ED1i \u0111a 60 \u0111\u01A1n v\u1ECB.";return}let Y=Gi([v.origin,W]),q=Ue(Y);if(q.candidates.length){Ct(),xi(q.candidates);return}if(Y.centerline.error){Ge(q.trial);return}let J;if(Su({origin:v.origin,end:W,width:Number(y.value),bounds:Fe,obstacle:Ht,waterAt:cn,surfaceY:e,autoGrade:_.checked,tryRoute:St=>{let Wt=Ue(Wi(St));return Wt.candidates.length&&(J=Wt.candidates),Wt.candidates[0]?.trial??Wt.trial}})&&J){Ct(),xi(J.map(({label:St,trial:Wt})=>({label:St==="\u0110\u01B0\u1EDDng theo \xF4"?"\u0110i v\xF2ng t\u1EDBi B":`\u0110i v\xF2ng \xB7 ${St}`,trial:{...Wt,note:"Tuy\u1EBFn \u0111i v\xF2ng \u0111\xE3 n\u1ED1i t\u1EDBi B."}})));return}let mt=Xi(Y,!0);if(mt?.candidates.length){xi(mt.candidates);return}let Nt=q.trial;Ge({...Nt,note:`${Nt.note?Nt.note+" ":""}Ch\u01B0a t\xECm \u0111\u01B0\u1EE3c \u0111\u01B0\u1EDDng v\xF2ng h\u1EE3p l\u1EC7 trong 60 \u0111\u01A1n v\u1ECB. Ch\u1ECDn l\u1EA1i B.`})}function Rr(T,W){if(lt==="draw"){let Y=Math.abs(W.x-et.origin.x),q=Math.abs(W.z-et.origin.z),ot=P.value==="snap"&&Math.min(Y,q)<=Math.max(Y,q)*Math.tan(Math.PI/12)&&et.points.every(([Vt,At])=>Y>=q?Math.abs(At-et.origin.z)<=1:Math.abs(Vt-et.origin.x)<=1)&&et.points.length>1?[et.points[0],Y>=q?[W.x,et.origin.z]:[et.origin.x,W.z]]:et.points;Object.assign(et,Gi(ot));let{centerline:mt}=et,Nt=mt.steps.find(Vt=>Vt.cells.some(At=>s.overlaps(At))),St=Nt?.cells.find(Vt=>s.overlaps(Vt))??mt.cells.find(Vt=>!$.get(ht(Vt))?.roadCurveId&&Ht(Vt)),Wt=Nt?pc(mt,Number(y.value),Vt=>s.overlaps(Vt))?.discarded:[];et.trial={...mt,width:Number(y.value),changes:[],error:ot.length>1?mt.error||(St?Ht(St):""):"",errorCell:St,discarded:Wt}}else if(lt==="flatten")et.trial=Ss(et,T);else{if(lt==="erase")et.cells=Fi(et.cells,T);else{let Y=et.raw.at(-1);et.raw.push(...Fi([Y],T).slice(1,21-et.raw.length));let q=Math.abs(W.x-et.origin.x),J=Math.abs(W.z-et.origin.z),ot=P.value==="snap"&&et.raw.every(mt=>Math.abs(q>=J?mt.z-et.from.z:mt.x-et.from.x)<=1)&&Math.min(q,J)<=Math.max(q,J)*Math.tan(Math.PI/12)&&new Set(et.raw.map(ht)).size===et.raw.length;if(et.cells=ot?Fi([et.from],q>=J?{x:T.x,z:et.from.z}:{x:et.from.x,z:T.z}):et.raw,et.useRibbon=!0,ot){let[mt,Nt]=et.points[0];et.slopePoints=[et.points[0],q>=J?[W.x,Nt]:[mt,W.z]]}else et.slopePoints=null}et.trial=et.useRibbon?Uo(et.slopePoints?{...et,points:et.slopePoints}:et):et.cells.length>20?{cells:et.cells.slice(0,20),changes:[],error:"M\u1ED7i n\xE9t t\u1ED1i \u0111a 20 \xF4. Chia tuy\u1EBFn th\xE0nh nhi\u1EC1u \u0111o\u1EA1n."}:he(et.cells)}Ge(et.trial)}function zo(T){return[...new Set([...$.keys(),...T.keys()])].filter(Y=>$.get(Y)!==T.get(Y)).map(Y=>({key:Y,before:$.get(Y),after:T.get(Y)}))}function xi(T){let Y=T.filter(({trial:q})=>q&&!q.error).flatMap(q=>{let{trial:J}=q;if(lt!=="draw")return[q];let ot=Xd($,J.roads,J.cells);return ot.length?ot.map(({style:mt,roads:Nt})=>({...q,label:mt==="roundabout"?"V\xF2ng xoay":"Giao c\xF9ng m\u1EE9c",trial:{...J,roads:Nt,junctionStyle:mt}})):[q]}).flatMap(q=>{if(lt!=="draw"||!q.trial.visualRoute||q.trial.legacyBridge)return[q];let J=oc(q.trial.visualRoute,{material:u.value,roads:q.trial.roads,existingRoads:$,obstacle:s?Ht:null,waterAt:cn}),ot=oc(q.trial.visualRoute,{material:u.value,roads:q.trial.roads,existingRoads:$,obstacle:s?Ht:null,waterAt:cn,cornerOnly:!0}),mt=q.kind,Nt=mt==="slope"?"L\xE0m d\u1ED1c":mt==="flatten"?"San ph\u1EB3ng":mt==="light-grade"?"L\xE0m d\u1ED1c nh\u1EB9":`${q.label} \xB7 \xD4 vu\xF4ng`;if(!J)return[{...q,label:Nt}];let St=[{...q,label:Nt}];ot&&q.trial.visualRoute.corners?.length&&St.push({...q,label:mt==="flatten"?"L\xE0m \u0111\u01B0\u1EDDng cong \u1EDF g\xF3c (San ph\u1EB3ng)":mt==="slope"?"L\xE0m \u0111\u01B0\u1EDDng cong \u1EDF g\xF3c (L\xE0m d\u1ED1c)":"L\xE0m \u0111\u01B0\u1EDDng cong \u1EDF g\xF3c",trial:{...q.trial,roads:ac(q.trial.roads,ot),roadVisual:ot}});let Wt=mt==="flatten"?"L\xE0m \u0111\u01B0\u1EDDng cong san ph\u1EB3ng":mt==="slope"?"K\u1EBFt h\u1EE3p l\xE0m \u0111\u01B0\u1EDDng cong bo tr\xF2n (L\xE0m d\u1ED1c)":"K\u1EBFt h\u1EE3p l\xE0m \u0111\u01B0\u1EDDng cong bo tr\xF2n";if(St.push({...q,label:Wt,trial:{...q.trial,roads:ac(q.trial.roads,J),roadVisual:J}}),s&&J.overhangBlockedCell&&q.trial.visualRoute.points?.length>=2){let Vt=q.trial.visualRoute.points,At=null;if(Su({origin:Vt[0],end:Vt.at(-1),width:Number(y.value),bounds:Fe,obstacle:Tt=>Tt.x===J.overhangBlockedCell.x&&Tt.z===J.overhangBlockedCell.z||Ht(Tt),waterAt:cn,surfaceY:e,autoGrade:_.checked,tryRoute:Tt=>{let ee=Ue(Wi(Tt));return ee.candidates.length&&(At=ee.candidates),ee.candidates[0]?.trial??ee.trial}})&&At?.length){let Tt=At[0].trial,ee=oc(Tt.visualRoute,{material:u.value,roads:Tt.roads,existingRoads:$,obstacle:Ht,waterAt:cn});ee&&!ee.overhangBlockedCell&&St.push({label:"\u0110i v\xF2ng n\xE9 c\xF4ng tr\xECnh \xB7 \u0110\u01B0\u1EDDng cong bo tr\xF2n",trial:{...Tt,roads:ac(Tt.roads,ee),roadVisual:ee}})}}return St});return Y.length?(gt={options:Y,current:0},N.replaceChildren(),Y.forEach(({label:q,trial:J},ot)=>{let mt=document.createElement("button");mt.type="button";let Nt=document.createElement("strong"),St=document.createElement("small");Nt.textContent=q;let Wt=J.scenery?.filter(At=>z.has(At.id)).length??0,Vt=(lt==="draw"?J.cells.filter(At=>!$.has(ht(At))).length:0)+(J.bridges?.length??0)*3+Math.ceil(J.changes.length/4)+Wt;if(St.textContent=lt==="erase"?`${J.cells.length} \xF4`:`${lt==="draw"?`${J.cells.length} \xF4${J.bridges?.length?` \xB7 ${J.bridges.length} c\u1EA7u`:""} \xB7 `:""}\u01AF\u1EDBc t\xEDnh ${Vt} \u0111i\u1EC3m${Wt?` \xB7 d\u1ECDn ${Wt}`:""}`,mt.append(Nt),lt==="flatten"){let At=document.createElement("small");At.textContent=`San ${J.core.length} \xF4 \xB7 Taluy ${J.transition.length} \xF4`,mt.append(At)}if(lt==="draw"&&J.changes.length){let At=document.createElement("small"),Ft=new Set([...J.core??[],...J.transition??[]].map(ht)),Tt=J.maxChange??J.changes.reduce((ee,ze)=>Math.max(ee,Math.abs(ze.newY-ze.oldY)),0);At.textContent=`V\xF9ng ch\u1EC9nh n\u1EC1n ${Ft.size} \xF4 \xB7 cao \u0111\u1ED9 \u0111\u1ED5i t\u1ED1i \u0111a ${Tt.toLocaleString("vi-VN",{maximumFractionDigits:2})}`,mt.append(At)}mt.append(St),mt.addEventListener("click",()=>Oo(ot)),N.append(mt)}),I.hidden=!1,Oo(0),re(),!0):!1}function Oo(T){gt.current=T;for(let[q,J]of[...N.children].entries())J.setAttribute("aria-pressed",String(q===T));let{trial:W,softShoulder:Y}=gt.options[T];Ge(W,!0,Y)}function U(){if(!gt)return;let{trial:T,label:W}=gt.options[gt.current];ie(),Ct();let Y=new Map(T.cells.map(J=>[ht(J),J]));if(T.roads!==$)for(let{key:J,before:ot,after:mt}of zo(T.roads))Y.set(J,ot??mt);let q=T.scenery?.filter(J=>z.has(J.id)).length??0;ut(T.roads,[...Y.values()],`\u0110\xE3 \xE1p d\u1EE5ng ${W.toLocaleLowerCase("vi")}${q?` v\xE0 d\u1ECDn ${q} c\xE2y \u0111\xE1`:""}.`,T.changes,T.scenery),re()}function ct(T,W){let{cells:Y,last:q}=T;if(re(),W){pe();return}let J=T.centerline?.points.length>1?T.centerline:void 0,ot=lt==="draw"?Ue({cells:Y,centerline:J}):null,mt=ot?.trial??T.trial,Nt=[];if(ot){let St=!ot.candidates.length&&Xi(T,!1);if(St){xi(St.candidates)||Ge({...mt,discarded:St.discarded,errorCell:St.blocked});return}if(Nt.push(...ot.candidates),!J?.error&&Y.length>=3&&Y.length<=20){let Wt=Ne(Y,{centerline:J,elevated:!0});!Wt.error&&Wt.bridges?.some(Vt=>Vt.kind==="viaduct")&&Nt.push({label:"\u0110\u01B0\u1EDDng tr\xEAn tr\u1EE5",trial:Wt})}}else{if(Nt.push({label:{flatten:"San ph\u1EB3ng",slope:"L\xE0m d\u1ED1c",erase:"X\xF3a \u0111o\u1EA1n \u0111\u01B0\u1EDDng"}[lt],trial:mt}),lt==="flatten"&&!mt.error&&mt.changes.length&&mt.core.length>1){let St=Ss(T,q,{softEdges:!0}),Wt=new Map(mt.changes.map(Vt=>[Vt.index,Vt.newY]));!St.error&&(St.changes.length!==Wt.size||St.changes.some(Vt=>Vt.newY!==Wt.get(Vt.index)))&&Nt.push({label:"San v\xE0 chuy\u1EC3n ti\u1EBFp tho\u1EA3i",trial:St,softShoulder:!0})}if(lt==="slope"&&mt.error&&mt.ribbon){let St=Uo(T.slopePoints?{...T,points:T.slopePoints}:T,{trimLockedShoulder:!0});!St.error&&St.trimmed?.length&&Nt.push({label:"L\xE0m d\u1ED1c, gi\u1EEF n\u1EC1n b\xEAn c\u1EA1nh",trial:St})}}xi(Nt)||(Ge(mt),lt==="draw"&&!J?.error&&Y.length>1&&Y.length<=20&&(yt=Y,b.hidden=!1))}function ft(T,W=!0){for(let Y of[!1,!0])D.apply(T.filter(q=>(W?q.hidden:!q.hidden)===Y).map(q=>q.id),Y)}function dt(T,W,Y=[],q=rt,J=[]){if(s){let ot={roads:zo(T),terrain:Y,scenery:J,beforeLevel:rt,afterLevel:q};(ot.roads.length||Y.length||J.length||rt!==q)&&(H.push(ot),H.length>40&&H.shift(),k.length=0),R.apply(Y),ft(J)}$=T,rt=q,qt(),l.textContent=W,ne(),re()}function ut(T,W,Y,q=[],J=[]){if(Q.busy(W)){L={next:T,cells:W,message:Y,changes:q,sceneryEdits:J},Q.restrict(W),l.textContent="\u0110ang \u0111\u1EE3i ng\u01B0\u1EDDi v\xE0 xe r\u1EDDi \u0111o\u1EA1n \u0111\u01B0\u1EDDng. \u0110\u1ED5i ch\u1EBF \u0111\u1ED9 \u0111\u1EC3 h\u1EE7y.",re();return}dt(T,Y,q,rt,J)}function zt(T,W,Y){if(L||et||gt||!T.length)return;let q=T.at(-1),J=q.roads.map(ot=>ot.after??ot.before);if(Q.busy(J)){l.textContent="\u0110\u1EE3i ng\u01B0\u1EDDi v\xE0 xe r\u1EDDi \u0111o\u1EA1n n\xE0y r\u1ED3i th\u1EED l\u1EA1i.";return}T.pop(),W.push(q),R.apply(q.terrain,Y),ft(q.scenery,Y);for(let ot of q.roads){let mt=Y?ot.after:ot.before;mt?$.set(ot.key,mt):$.delete(ot.key)}rt=Y?q.afterLevel:q.beforeLevel,Pt("inspect"),qt(),l.textContent=Y?"\u0110\xE3 l\xE0m l\u1EA1i thao t\xE1c.":"\u0110\xE3 ho\xE0n t\xE1c.",ne()}for(let T of p)T.addEventListener("click",()=>Pt(T.dataset.planMode));for(let T of[x,g,f])T.addEventListener("change",Bt);if(h.addEventListener("change",()=>{if(s){let T=Number(h.value);Pt(lt),dt($,`B\u1EBFn xe Lv${T} \xB7 m\u1EDF ${Ni.slice(0,T).map(W=>Lo[W]).join(", ")}.`,[],T);return}rt=Number(h.value),B=null,Yt([],""),re(),qt(),l.textContent=`B\u1EBFn xe Lv${rt} \xB7 m\u1EDF ${Ni.slice(0,rt).map(T=>Lo[T]).join(", ")}.`,ne()}),d.addEventListener("click",()=>{!B?.length||L||Ni.indexOf(u.value)>=rt||ut(lr($,B,u.value),B,`\u0110\xE3 \u0111\u1ED5i ${B.length} \xF4 sang ${Lo[u.value].toLowerCase()}.`)}),document.querySelector("#load-sample").addEventListener("click",()=>{if(s){Pt("inspect");let T=R.heightDeltas().map(({index:Y,oldY:q,newY:J})=>({index:Y,oldY:J,newY:q})),W=[...D.hidden].map(Y=>({id:Y,hidden:!1}));dt(o(rt),`\u0110\xE3 n\u1EA1p m\u1EA1ng \u0111\u01B0\u1EDDng m\u1EABu theo c\u1EA5p b\u1EBFn xe Lv${rt}.`,T,rt,W);return}$=o(rt),qt(),Pt("inspect"),l.textContent=`\u0110\xE3 n\u1EA1p m\u1EA1ng \u0111\u01B0\u1EDDng m\u1EABu theo c\u1EA5p b\u1EBFn xe Lv${rt}.`,ne()}),s){document.querySelector("#confirm-edit").addEventListener("click",U),document.querySelector("#cancel-edit").addEventListener("click",()=>Pt(lt)),document.addEventListener("keydown",T=>{!gt&&!v||T.ctrlKey||T.metaKey||T.altKey||(T.key==="Escape"&&Pt(lt),T.key.toLowerCase()==="v"&&U())}),S.addEventListener("click",()=>zt(H,k,!1)),A.addEventListener("click",()=>zt(k,H,!0)),b.addEventListener("click",()=>{if(lt!=="draw"||L||et||gt||!yt)return;let T=Ne(yt,{suggestDetour:!0}).detour;if(!T?.length){l.textContent="Ch\u01B0a t\xECm \u0111\u01B0\u1EE3c \u0111\u01B0\u1EDDng v\xF2ng ng\u1EAFn quanh n\xE9t k\xE9o. Th\u1EED \u0111\u1ED5i \u0111i\u1EC3m \u0111\u1EA7u ho\u1EB7c \u0111i\u1EC3m cu\u1ED1i.";return}let W=Ne(T);xi([{label:"\u0110\u01B0\u1EDDng v\xF2ng",trial:W}])?b.hidden=!0:Ge(W)});for(let T of[u,y,_,M,P,E].filter(Boolean))T.addEventListener("change",()=>{!L&&!et&&Pt(lt)})}return s||VE(e),ce()||($=o(rt)),qt(),Pt("inspect"),{begin(T,W){if(!T||L||gt||W.shiftKey||!["draw","erase","flatten","slope"].includes(lt)||lt==="draw"&&E?.value==="points")return!1;let Y=di(T);return et={from:Y,origin:T,cells:[Y],raw:[Y],last:Y,points:[[T.x,T.z]]},s?(yt=null,b.hidden=!0,re(),Rr(Y,T)):le(et.from),!0},move(T){if(!et||!T)return;let W=di(T);if(s){if(lt==="draw"||lt==="slope"){let Y=et.points.at(-1);if(Math.hypot(T.x-Y[0],T.z-Y[1])<.18)return;let q=lt==="draw"?512:96;et.points.length>=q?et.points[q-1]=[T.x,T.z]:et.points.push([T.x,T.z])}else if(pi(W,et.last))return;et.last=W,Rr(W,T)}else le(W)},finish(T){if(!et)return;let W=et,{trial:Y}=W;if(et=null,s){ct(W,T);return}Yt([],""),!(T||Y.error)&&ut(Y.roads,Y.affected,lt==="erase"?"\u0110\xE3 x\xF3a d\u1EA3i \u0111\u01B0\u1EDDng.":`\u0110\xE3 v\u1EBD d\u1EA3i \u0111\u01B0\u1EDDng \xB7 r\u1ED9ng t\u1EDBi ${Y.width}\xD7.`)},inspect(T,W){lt==="draw"&&E?.value==="points"&&!L&&!gt&&No(T),T&&["inspect","upgrade"].includes(lt)&&Kt(di(T),W)},pickRoad(T,W){if(!s||!["inspect","draw","erase","upgrade"].includes(lt))return W?.point;let Y=pt.group.getObjectByName("C\u1EA7u ng\u01B0\u1EDDi ch\u01A1i"),q=Y&&T.intersectObject(Y,!0)[0];return q&&(!W||q.distance<W.distance)?q.point:W?.point},update(T,W){pt.update(T);let Y=Math.min(.05,T-vt);if(W&&Q.tick(T,Y),L&&!Q.busy(L.cells)){let{next:q,message:J,changes:ot,sceneryEdits:mt}=L;L=null,Q.restrict([]),dt(q,J,ot,rt,mt)}vt=T}}}function VE(n){let t=[];for(let h=1;h<cc.length;h++){let[u,d]=cc[h-1],[p,x]=cc[h],g=Math.hypot(p-u,x-d)*4;for(let m=h===1?0:1;m<=g;m++)t.push(n(u+(p-u)*m/g,d+(x-d)*m/g))}let e=t.at(-1)-t[0],i=Math.max(...t.slice(1).map((h,u)=>Math.abs(h-t[u])*4));document.querySelector("#terrace-profile").textContent=`L\u1ED1i b\u1ED9 1\xD7 men \u0111\u1EA7u th\u1EC1m \xB7 d\xE0i ${((t.length-1)/4).toFixed(0)} \xF4 \xB7 ch\xEAnh cao ${e.toFixed(2)} \xB7 d\u1ED1c d\u1ECDc l\u1EDBn nh\u1EA5t ${(i*100).toFixed(0)}%.`;let s=Math.max(...$n.slice(1).map((h,u)=>{let d=$n[u];return(h.y-d.y)/Math.hypot(h.x-d.x,h.z-d.z)}));document.querySelector("#hill-profile").textContent=`\u0110\u01B0\u1EDDng xe 2\xD7 l\xEAn \u0111\u1ED3i \xB7 d\xE0i ${$d.toFixed(1)} \xF4 \xB7 ch\xEAnh cao ${($n.at(-1).y-$n[0].y).toFixed(2)} \xB7 d\u1ED1c d\u1ECDc l\u1EDBn nh\u1EA5t ${(s*100).toFixed(0)}% theo t\u1EF7 l\u1EC7 demo.`;let r=document.querySelector("#terrace-chart").getContext("2d"),o=r.canvas.height,a=r.canvas.width,c=Math.min(...t),l=Math.max(...t);r.strokeStyle="#557247",r.lineWidth=2,r.beginPath();for(let[h,u]of t.entries())r.lineTo(4+h/(t.length-1)*(a-8),o-4-(u-c)/(l-c)*(o-8));r.stroke()}var Ar={x:-7.7,y:.32,z:-2.5},Vi=new V(36,34.68,36),Lg=Vi.y/(Vi.length()*Math.SQRT2),GE=Math.hypot(Vi.x,Vi.z)/Vi.length(),Bn={left:-33.72,right:36.3,bottom:-19.83,top:22.1},WE=Bn.right-Bn.left,Cu=Bn.top-Bn.bottom,Pg=(Bn.left+Bn.right)/(2*Math.SQRT2),Ig=(Bn.bottom+Bn.top)/(4*Lg),XE={overview:{x:Ar.x+Pg-Ig,z:Ar.z-Pg-Ig,span:Cu,minWidth:0},bank:{x:-10.5,z:.55,span:11.8,minWidth:16},rapid:{x:-14.35,z:-7.2,span:9.9,minWidth:13.4},waterfall:{x:-.7,y:3.45,z:-37.25,span:15,minWidth:18.8},hill:{x:10.2,y:3.1,z:-12.45,span:12.8,minWidth:17.6},slope:{x:-14.4,z:6.4,span:18.4,minWidth:25},coast:{x:-5.7,z:17.3,span:13.8,minWidth:20}};function Dg({createTerrain:n,mountLayers:t,views:e={},initialView:i="overview"}){let s=document.querySelector("#status");try{qE(n,t,{...XE,...e},i,s)}catch(r){console.error(r),s.textContent="Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c \u0111\u1ECBa h\xECnh 3D. H\xE3y th\u1EED Chrome ho\u1EB7c Edge c\xF3 WebGL."}}function qE(n,t,e,i,s){let r=document.querySelector("#terrain"),o=[...document.querySelectorAll("[data-camera]")].filter(O=>e[O.dataset.camera]),a=matchMedia("(prefers-reduced-motion: reduce)"),c=new Yr({canvas:r,antialias:!0});c.setPixelRatio(Math.min(devicePixelRatio,1.5)),c.shadowMap.enabled=!0,c.shadowMap.type=vh,c.toneMapping=bh;let l=new Pa;l.background=new _t("#b5b88a");let h=new ka("#fff1d3","#7c937c",1.92),u=new Ha("#ffebc8",2.11);u.position.set(-18,26,16),u.castShadow=!0,u.shadow.mapSize.set(1536,1536),Object.assign(u.shadow.camera,{left:-35,right:35,top:33,bottom:-33,near:1,far:90}),u.shadow.normalBias=.045;let d=n(),{group:p,updateWater:x,ground:g}=d;l.add(h,u,p);let m=new ir(-20,20,12,-12,.1,200),f=new V,y=new Va,_=new Rt,{controls:M,pickBuilding:b}=t?.({scene:l,canvas:r,terrain:d})??{},S={...e[i]},A=null,P=S.span,E=Lg,v=0,w=0;function I(O){let G=r.getBoundingClientRect();_.set((O.clientX-G.left)/G.width*2-1,1-(O.clientY-G.top)/G.height*2),y.setFromCamera(_,m);let Q=y.intersectObject(g,!1)[0];return M?.pickRoad?M.pickRoad(y,Q):Q?.point}function N(){let O=r.clientWidth/Math.max(1,r.clientHeight);if(!O)return;let G=Math.min(Cu,WE/O);P=Math.min(Math.max(S.span,S.minWidth/O),G);let Q=P/2,X=Q*O;m.left=-X,m.right=X,m.top=Q,m.bottom=-Q,m.updateProjectionMatrix();let j=S.y??Ar.y,at=S.elevation?new V(Vi.x,S.elevation,Vi.z):Vi;E=at.y/(at.length()*Math.SQRT2);let $=S.elevation?Math.hypot(at.x,at.z)/at.length():GE,st=S.x-Ar.x,rt=S.z-Ar.z,lt=(st-rt)/Math.SQRT2,pt=(j-Ar.y)*$-(st+rt)*E,Et=kt.clamp(lt,Bn.left+X,Bn.right-X),B=kt.clamp(pt,Bn.bottom+Q,Bn.top-Q),xt=(Et-lt)/Math.SQRT2,nt=(B-pt)/(2*E);f.set(S.x+xt-nt,j,S.z-xt-nt),m.position.copy(f).add(at),m.lookAt(f),m.updateMatrixWorld()}function R(){c.setSize(r.clientWidth,r.clientHeight,!1),N()}function D(O){for(let G of o)G.setAttribute("aria-pressed",String(G.dataset.camera===O))}D(i);function z(O){S.x=f.x,S.z=f.z,S.span=kt.clamp(P*O,8.5,Cu),S.minWidth=0,D(null),N()}for(let O of o)O.addEventListener("click",()=>{S={...e[O.dataset.camera]},D(O.dataset.camera),N()});document.querySelector("#zoom-in").addEventListener("click",()=>z(.84)),document.querySelector("#zoom-out").addEventListener("click",()=>z(1.19)),r.addEventListener("wheel",O=>{O.preventDefault(),z(O.deltaY<0?.91:1.1)},{passive:!1});let H=document.querySelector("#edit-cursor");function k(O){if(!H||O.pointerType!=="touch")return;let G=r.getBoundingClientRect();H.style.left=`${O.clientX-G.left}px`,H.style.top=`${Math.max(12,O.clientY-G.top-44)}px`,H.hidden=!1}r.addEventListener("pointerdown",O=>{if(!O.isPrimary||O.button!==0)return;let G=M?.begin(I(O),O);A={id:O.pointerId,x:O.clientX,y:O.clientY,editing:G,moved:!1},G&&k(O),r.setPointerCapture(O.pointerId)}),r.addEventListener("pointermove",O=>{if(!A||A.id!==O.pointerId)return;if(A.editing){k(O),M.move(I(O));return}if(!A.moved&&Math.hypot(O.clientX-A.x,O.clientY-A.y)<4)return;A.moved=!0;let G=P/Math.max(1,r.clientHeight),Q=(O.clientX-A.x)*G/Math.SQRT2,X=(O.clientY-A.y)*G/(2*E);S.x=f.x-Q-X,S.z=f.z+Q-X,A.x=O.clientX,A.y=O.clientY,D(null),N()});for(let O of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(O,G=>{if(A?.id===G.pointerId){if(A.editing)H&&(H.hidden=!0),O==="pointerup"&&M.move(I(G)),M.finish(O!=="pointerup");else if(O==="pointerup"&&!A.moved&&M){let Q=I(G),X=r.dataset.planMode==="inspect"?b?.(y):void 0;M.inspect(Q,X)}A=null}});function F(O){a.matches||(v+=Math.min(.05,w?(O-w)/1e3:.016)),w=O,x(v),M?.update(v,!a.matches),c.render(l,m),requestAnimationFrame(F)}new ResizeObserver(R).observe(r),R(),s.textContent="K\xE9o \u0111\u1EC3 d\u1ECBch g\xF3c nh\xECn. Cu\u1ED9n ho\u1EB7c d\xF9ng + v\xE0 \u2212 \u0111\u1EC3 thu ph\xF3ng.",document.documentElement.dataset.ready="true",requestAnimationFrame(F)}var Ug=new URLSearchParams(location.search),Gc=Ug.get("dia-hinh")==="1",Do=!Gc&&Ug.get("quy-hoach")==="1";document.querySelector("#terrain-link").hidden=Gc;Do&&(document.querySelector("#planning-profile").hidden=!1,document.querySelector('[data-camera="plan"]').hidden=!1,document.querySelector('[data-camera="bridge"]').hidden=!1,document.querySelector("h1").textContent="Duy\u1EC7t quy ho\u1EA1ch",document.title="LinguaCity \xB7 Duy\u1EC7t quy ho\u1EA1ch");Dg({createTerrain:Do?()=>mo({plannedHill:!0}):()=>(Gc?mo:em)({showScenery:!1,groundPalette:"earth"}),initialView:Do?"plan":"overview",views:Do?{plan:{x:.6,z:-2.4,span:16.2,minWidth:25.5},bridge:{x:-8.8,y:.3,z:-4.85,span:12.1,minWidth:17.3},hill:{x:13.6,y:2.55,z:-10.2,span:13.7,minWidth:20.8}}:Gc?{}:{hill:{x:9.7,y:1.75,z:-13.35,span:13.9,minWidth:21}},mountLayers:Do?({scene:n,canvas:t,terrain:e})=>({controls:Cg({scene:n,canvas:t,surfaceY:e.surfaceY,blockers:e.blockers})}):void 0});})();
