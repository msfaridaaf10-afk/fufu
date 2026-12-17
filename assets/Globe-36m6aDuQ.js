import{$ as e,X as t,l as n,q as r,s as i,u as a}from"./index-6J7Co8Xl.js";import{B as o,G as s,N as c,O as l,Q as u,V as d,X as f,at as p,et as m,h,it as g,j as _,k as v,l as ee,m as y,n as b,p as x,r as te,rt as S,s as C,st as ne,t as w,u as T,v as E,w as D,z as re}from"./constants-CHuXU6um.js";var O=w>=125?`uv1`:`uv2`,k=new x,A=new g,j=class extends l{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new D([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new D([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new v(t,6,1);return this.setAttribute(`instanceStart`,new _(n,3,0)),this.setAttribute(`instanceEnd`,new _(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new v(n,t*2,1);return this.setAttribute(`instanceColorStart`,new _(r,t,0)),this.setAttribute(`instanceColorEnd`,new _(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ne(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new x);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),k.setFromBufferAttribute(t),this.boundingBox.union(k))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new u),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)A.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(A)),A.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(A));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},M=class extends j{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},N=class extends f{constructor(e){super({type:`LineMaterial`,uniforms:m.clone(m.merge([T.common,T.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new S(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${w>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},P=new p,F=new g,ie=new g,I=new p,L=new p,R=new p,z=new g,B=new o,V=new c,H=new g,U=new x,W=new u,G=new p,K,q;function J(e,t,n){return G.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),G.multiplyScalar(1/G.w),G.x=q/n.width,G.y=q/n.height,G.applyMatrix4(e.projectionMatrixInverse),G.multiplyScalar(1/G.w),Math.abs(Math.max(G.x,G.y))}function ae(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){V.start.fromBufferAttribute(i,r),V.end.fromBufferAttribute(a,r),V.applyMatrix4(n);let o=new g,s=new g;K.distanceSqToSegment(V.start,V.end,s,o),s.distanceTo(o)<q*.5&&t.push({point:s,pointOnLine:o,distance:K.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[O]:null})}}function oe(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;K.at(1,R),R.w=1,R.applyMatrix4(t.matrixWorldInverse),R.applyMatrix4(r),R.multiplyScalar(1/R.w),R.x*=i.x/2,R.y*=i.y/2,R.z=0,z.copy(R),B.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(I.fromBufferAttribute(s,t),L.fromBufferAttribute(c,t),I.w=1,L.w=1,I.applyMatrix4(B),L.applyMatrix4(B),I.z>u&&L.z>u)continue;if(I.z>u){let e=I.z-L.z,t=(I.z-u)/e;I.lerp(L,t)}else if(L.z>u){let e=L.z-I.z,t=(L.z-u)/e;L.lerp(I,t)}I.applyMatrix4(r),L.applyMatrix4(r),I.multiplyScalar(1/I.w),L.multiplyScalar(1/L.w),I.x*=i.x/2,I.y*=i.y/2,L.x*=i.x/2,L.y*=i.y/2,V.start.copy(I),V.start.z=0,V.end.copy(L),V.end.z=0;let o=V.closestPointToPointParameter(z,!0);V.at(o,H);let l=re.lerp(I.z,L.z,o),d=l>=-1&&l<=1,f=z.distanceTo(H)<q*.5;if(d&&f){V.start.fromBufferAttribute(s,t),V.end.fromBufferAttribute(c,t),V.start.applyMatrix4(a),V.end.applyMatrix4(a);let r=new g,i=new g;K.distanceSqToSegment(V.start,V.end,i,r),n.push({point:i,pointOnLine:r,distance:K.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[O]:null})}}}var Y=class extends d{constructor(e=new j,t=new N({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)F.fromBufferAttribute(t,e),ie.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+F.distanceTo(ie);let i=new v(r,2,1);return e.setAttribute(`instanceDistanceStart`,new _(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new _(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;K=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;q=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),W.copy(o.boundingSphere).applyMatrix4(a),c=n?q*.5:J(r,Math.max(r.near,W.distanceToPoint(K.origin)),s.resolution),W.radius+=c,K.intersectsSphere(W)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),U.copy(o.boundingBox).applyMatrix4(a),l=n?q*.5:J(r,Math.max(r.near,U.distanceToPoint(K.origin)),s.resolution),U.expandByScalar(l),K.intersectsBox(U)!==!1&&(n?ae(this,t):oe(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(P),this.material.uniforms.resolution.value.set(P.z,P.w))}},se=class extends Y{constructor(e=new M,t=new N({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},X=e(t()),Z=e(t(),1),ce=X.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=ee(e=>e.size),d=X.useMemo(()=>a?new Y:new se,[a]),[f]=X.useState(()=>new N),m=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,h=X.useMemo(()=>{let r=a?new j:new M,i=e.map(e=>{let t=Array.isArray(e);return e instanceof g||e instanceof p?[e.x,e.y,e.z]:e instanceof S?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof E?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,a,n,m]);return X.useLayoutEffect(()=>{d.computeLineDistances()},[e,d]),X.useLayoutEffect(()=>{o?f.defines.USE_DASH=``:delete f.defines.USE_DASH,f.needsUpdate=!0},[o,f]),X.useEffect(()=>()=>{h.dispose(),f.dispose()},[h]),X.createElement(`primitive`,b({object:d,ref:c},s),X.createElement(`primitive`,{object:h,attach:`geometry`}),X.createElement(`primitive`,b({object:f,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:m===4},s)))}),le=new g,ue=X.forwardRef(function({start:e=[0,0,0],end:t=[0,0,0],mid:n,segments:r=20,...i},a){let o=X.useRef(null);X.useImperativeHandle(a,()=>o.current);let[c]=X.useState(()=>new s(void 0,void 0,void 0)),l=X.useCallback((e,t,n,r=20)=>(e instanceof g?c.v0.copy(e):c.v0.set(...e),t instanceof g?c.v2.copy(t):c.v2.set(...t),n instanceof g?c.v1.copy(n):Array.isArray(n)?c.v1.set(...n):c.v1.copy(c.v0.clone().add(c.v2.clone().sub(c.v0)).add(le.set(0,c.v0.y-c.v2.y,0))),c.getPoints(r)),[]);X.useLayoutEffect(()=>{o.current.setPoints=(e,t,n)=>{let r=l(e,t,n);o.current.geometry&&o.current.geometry.setPositions(r.map(e=>e.toArray()).flat())}},[]);let u=X.useMemo(()=>l(e,t,n,r),[e,t,n,r]);return X.createElement(ce,b({ref:o,points:u},i))}),Q=r(),$=(e,t,n=1)=>{let r=(90-t)*(Math.PI/180),i=(e+180)*(Math.PI/180);return new g(-n*Math.sin(r)*Math.cos(i),n*Math.cos(r),n*Math.sin(r)*Math.sin(i))},de={none:new E(`#3a3d44`),lead:new E(`#FF2E88`),safe:new E(`#2FCB89`),home:new E(`#FF6A1A`)};function et({to:e,delay:t,live:n}){let r=Z.useRef(null),[i,o,s]=Z.useMemo(()=>{let t=$(a[0],a[1],1.01),n=$(e[0],e[1],1.01),r=t.clone().add(n).multiplyScalar(.5);return r.normalize().multiplyScalar(1+t.distanceTo(n)*.45),[t,n,r]},[e]);return C(e=>{r.current&&(r.current.material.dashOffset=-e.clock.elapsedTime*.6+t,r.current.material.opacity+=(+!!n-r.current.material.opacity)*.06)}),Q.jsx(ue,{ref:r,start:i,end:o,mid:s,color:`#FF8A3D`,lineWidth:2,dashed:!0,dashSize:.08,gapSize:.05,transparent:!0,opacity:0})}function tt({states:e,arcs:t,spin:n,focusLon:r,onHover:o}){let s=Z.useRef(null),c=Z.useRef(null),{geo:l,ids:u}=Z.useMemo(()=>{let e=new Float32Array(i.length*3),t=new Float32Array(i.length*3);i.forEach(([n,r],i)=>{$(n,r,1.002).toArray(e,i*3),de.none.toArray(t,i*3)});let n=new h;return n.setAttribute(`position`,new y(e,3)),n.setAttribute(`color`,new y(t,3)),{geo:n,ids:i.map(e=>e[2])}},[]),d=Z.useMemo(()=>new f({transparent:!0,depthWrite:!1,uniforms:{uPR:{value:Math.min(2,window.devicePixelRatio)}},vertexShader:`attribute vec3 color; varying vec3 vC; varying float vF; uniform float uPR;
      void main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); vec3 n = normalize((modelViewMatrix*vec4(position,0.0)).xyz);
      vF = smoothstep(-0.15, 0.35, dot(n, vec3(0.0,0.0,1.0))); gl_Position = projectionMatrix*mv; gl_PointSize = 7.0*uPR*(2.6/-mv.z); }`,fragmentShader:`varying vec3 vC; varying float vF; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.25,d); if(a<0.01||vF<0.01) discard; gl_FragColor=vec4(vC, a*vF); }`}),[]),p=Z.useMemo(()=>i.map(()=>new E(`#3a3d44`)),[]);return C((t,i)=>{if(r?.current!=null){let e=-(r.current+90)*Math.PI/180-s.current.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e)),s.current.rotation.y+=e*.04}else n&&(s.current.rotation.y+=i*.12);let a=l.attributes.color,o=!1;for(let t=0;t<u.length;t++){let n=de[e.current[u[t]]??`none`],r=p[t];Math.abs(r.r-n.r)+Math.abs(r.g-n.g)+Math.abs(r.b-n.b)>.004&&(r.lerp(n,.07),r.toArray(a.array,t*3),o=!0)}o&&(a.needsUpdate=!0)}),Q.jsxs(`group`,{ref:s,rotation:[.35,-(a[0]+90)*Math.PI/180,0],children:[Q.jsxs(`mesh`,{onPointerMove:t=>{if(!o)return;let n=s.current.worldToLocal(t.point.clone()).normalize(),r=90-Math.acos(n.y)*180/Math.PI,a=Math.atan2(n.z,-n.x)*180/Math.PI-180;a<-180&&(a+=360);let c=-1,l=9;for(let e=0;e<i.length;e++){let t=i[e][0]-a,n=i[e][1]-r,o=t*t+n*n;o<l&&(l=o,c=e)}let u=c>=0&&l<16?i[c][2]:null;o(u&&(e.current[u]??`none`)!==`none`?u:null,t.nativeEvent.clientX,t.nativeEvent.clientY)},onPointerOut:()=>o?.(null,0,0),children:[Q.jsx(`sphereGeometry`,{args:[.995,64,64]}),Q.jsx(`meshBasicMaterial`,{color:`#0f1013`})]}),Q.jsxs(`mesh`,{scale:1.06,children:[Q.jsx(`sphereGeometry`,{args:[1,48,48]}),Q.jsx(`shaderMaterial`,{transparent:!0,side:1,depthWrite:!1,vertexShader:`varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vN; void main(){ float i = pow(0.75 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(1.0,0.42,0.1,1.0)*i*0.9; }`})]}),Q.jsx(`points`,{ref:c,geometry:l,material:d}),t.map((e,t)=>Q.jsx(et,{to:e.to,delay:t*.3,live:e.live},t))]})}function nt(e){return Q.jsx(te,{className:e.className,dpr:[1,1.75],camera:{position:[0,0,3.35],fov:40},gl:{antialias:!0,alpha:!0},children:Q.jsx(tt,{states:e.states,arcs:e.arcs??[],spin:e.spin??!0,focusLon:e.focusLon,onHover:e.onHover})})}export{n as GHANA,nt as default};