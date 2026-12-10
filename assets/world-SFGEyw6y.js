import{$ as e,A as t,B as n,C as r,F as i,G as a,H as o,I as s,J as c,M as l,P as u,Q as d,R as f,S as p,T as m,U as ee,V as h,W as g,Y as _,Z as v,_ as y,at as b,b as x,c as S,ct as C,d as w,dt as T,g as E,h as D,i as te,it as ne,j as O,l as re,lt as ie,m as k,n as ae,o as A,ot as j,p as oe,q as se,s as M,st as ce,tt as le,u as N,ut as P,w as ue,x as F,y as de,z as fe}from"./three.module-vNKHu8We.js";var pe=new P;function I(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pe.copy(t),pe[r]=0,pe.normalize();let l=.5*o/(o+s),u=1-pe.angleTo(e)/c;return Math.sign(pe[n])===1?u*l:s/(o+s)+l+l*(1-u)}var me=class e extends te{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,ee=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*ee,c.y-=Math.sign(c.y)*ee,c.z-=Math.sign(c.z)*ee,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=I(m,c,`z`,`y`,i,n),f[a+1]=1-I(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-I(m,c,`z`,`y`,i,n),f[a+1]=1-I(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-I(m,c,`x`,`z`,i,e),f[a+1]=I(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-I(m,c,`x`,`z`,i,e),f[a+1]=1-I(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-I(m,c,`x`,`y`,i,e),f[a+1]=1-I(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=I(m,c,`x`,`y`,i,e),f[a+1]=1-I(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},he={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ge=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_e=new f(-1,1,1,-1,0,1),ve=new class extends A{constructor(){super(),this.setAttribute(`position`,new x([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new x([0,2,0,0,2,0],2))}},ye=class{constructor(e){this._mesh=new O(ve,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_e)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},be=class extends ge{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof d?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=j.clone(e.uniforms),this.material=new d({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ye(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xe=class extends ge{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},L=class extends ge{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Se=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new T(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:p}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new be(he),this.copyPass.material.blending=0,this.timer=new ne}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}xe!==void 0&&(r instanceof xe?n=!0:r instanceof L&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ce=class extends ge{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new N}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},R={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new t},cameraProjectionMatrixInverse:{value:new t},cameraWorldMatrix:{value:new t},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},we={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},z={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Te(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ee(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new P(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new k(i,t,t);return a.wrapS=c,a.wrapT=c,a.needsUpdate=!0,a}function Ee(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var De={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Oe(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraProjectionMatrixInverse:{value:new t},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Oe(e,t,n){let r=ke(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function ke(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new P(Math.cos(a),Math.sin(a),o))}return r}var Ae=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,ee,h;p>m?(ee=1,h=0):(ee=0,h=1);let g=p-ee+l,_=m-h+l,v=p-1+2*l,y=m-1+2*l,b=s&255,x=c&255,S=this.perm[b+this.perm[x]]%12,C=this.perm[b+ee+this.perm[x+h]]%12,w=this.perm[b+1+this.perm[x+1]]%12,T=.5-p*p-m*m;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[S],p,m));let E=.5-g*g-_*_;E<0?r=0:(E*=E,r=E*E*this._dot(this.grad3[C],g,_));let D=.5-v*v-y*y;return D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[w],v,y)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,ee=u-f,h=e-p,g=t-m,_=n-ee,v,y,b,x,S,C;h>=g?g>=_?(v=1,y=0,b=0,x=1,S=1,C=0):h>=_?(v=1,y=0,b=0,x=1,S=0,C=1):(v=0,y=0,b=1,x=1,S=0,C=1):g<_?(v=0,y=0,b=1,x=0,S=1,C=1):h<_?(v=0,y=1,b=0,x=0,S=1,C=1):(v=0,y=1,b=0,x=1,S=1,C=0);let w=h-v+d,T=g-y+d,E=_-b+d,D=h-x+2*d,te=g-S+2*d,ne=_-C+2*d,O=h-1+3*d,re=g-1+3*d,ie=_-1+3*d,k=c&255,ae=l&255,A=u&255,j=this.perm[k+this.perm[ae+this.perm[A]]]%12,oe=this.perm[k+v+this.perm[ae+y+this.perm[A+b]]]%12,se=this.perm[k+x+this.perm[ae+S+this.perm[A+C]]]%12,M=this.perm[k+1+this.perm[ae+1+this.perm[A+1]]]%12,ce=.6-h*h-g*g-_*_;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[j],h,g,_));let le=.6-w*w-T*T-E*E;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[oe],w,T,E));let N=.6-D*D-te*te-ne*ne;N<0?a=0:(N*=N,a=N*N*this._dot3(this.grad3[se],D,te,ne));let P=.6-O*O-re*re-ie*ie;return P<0?o=0:(P*=P,o=P*P*this._dot3(this.grad3[M],O,re,ie)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,ee=Math.floor(e+m),h=Math.floor(t+m),g=Math.floor(n+m),_=Math.floor(r+m),v=(ee+h+g+_)*c,y=ee-v,b=h-v,x=g-v,S=_-v,C=e-y,w=t-b,T=n-x,E=r-S,D=C>w?32:0,te=C>T?16:0,ne=w>T?8:0,O=C>E?4:0,re=w>E?2:0,ie=+(T>E),k=D+te+ne+O+re+ie,ae=+(a[k][0]>=3),A=+(a[k][1]>=3),j=+(a[k][2]>=3),oe=+(a[k][3]>=3),se=+(a[k][0]>=2),M=+(a[k][1]>=2),ce=+(a[k][2]>=2),le=+(a[k][3]>=2),N=+(a[k][0]>=1),P=+(a[k][1]>=1),ue=+(a[k][2]>=1),F=+(a[k][3]>=1),de=C-ae+c,fe=w-A+c,pe=T-j+c,I=E-oe+c,me=C-se+2*c,he=w-M+2*c,ge=T-ce+2*c,_e=E-le+2*c,ve=C-N+3*c,ye=w-P+3*c,be=T-ue+3*c,xe=E-F+3*c,L=C-1+4*c,Se=w-1+4*c,Ce=T-1+4*c,R=E-1+4*c,we=ee&255,z=h&255,Te=g&255,Ee=_&255,De=o[we+o[z+o[Te+o[Ee]]]]%32,Oe=o[we+ae+o[z+A+o[Te+j+o[Ee+oe]]]]%32,ke=o[we+se+o[z+M+o[Te+ce+o[Ee+le]]]]%32,Ae=o[we+N+o[z+P+o[Te+ue+o[Ee+F]]]]%32,je=o[we+1+o[z+1+o[Te+1+o[Ee+1]]]]%32,B=.6-C*C-w*w-T*T-E*E;B<0?l=0:(B*=B,l=B*B*this._dot4(i[De],C,w,T,E));let Me=.6-de*de-fe*fe-pe*pe-I*I;Me<0?u=0:(Me*=Me,u=Me*Me*this._dot4(i[Oe],de,fe,pe,I));let V=.6-me*me-he*he-ge*ge-_e*_e;V<0?d=0:(V*=V,d=V*V*this._dot4(i[ke],me,he,ge,_e));let H=.6-ve*ve-ye*ye-be*be-xe*xe;H<0?f=0:(H*=H,f=H*H*this._dot4(i[Ae],ve,ye,be,xe));let Ne=.6-L*L-Se*Se-Ce*Ce-R*R;return Ne<0?p=0:(Ne*=Ne,p=Ne*Ne*this._dot4(i[je],L,Se,Ce,R)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},je=class e extends ge{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Te(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new T(this.width,this.height,{type:p,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new d({defines:Object.assign({},R.defines),uniforms:j.clone(R.uniforms),vertexShader:R.vertexShader,fragmentShader:R.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new u,this.normalMaterial.blending=0,this.pdMaterial=new d({defines:Object.assign({},De.defines),uniforms:j.clone(De.uniforms),vertexShader:De.vertexShader,fragmentShader:De.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new d({defines:Object.assign({},we.defines),uniforms:j.clone(we.uniforms),vertexShader:we.vertexShader,fragmentShader:we.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new d({uniforms:j.clone(he.uniforms),vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new d({uniforms:j.clone(z.uniforms),vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new ye(null),this._originalClearColor=new N,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new E;e.format=D,e.type=C,this.normalRenderTarget=new T(this.width,this.height,{minFilter:s,magFilter:s,type:p,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Oe(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ae,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new k(r,e,e,g,ce);return i.wrapS=c,i.wrapT=c,i.needsUpdate=!0,i}};je.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var B={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Me=class extends ge{constructor(){super(),this.isOutputPass=!0,this.uniforms=j.clone(B.uniforms),this.material=new a({name:B.name,uniforms:this.uniforms,vertexShader:B.vertexShader,fragmentShader:B.fragmentShader}),this._fsQuad=new ye(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},w.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},V=P,H=36,Ne=H/2,Pe=-8,Fe=1.75,Ie=3.9,Le=4.65,Re=-1.1,ze=18.42,Be=1.65,Ve=`"Fraunces", Georgia, serif`,He=`"DM Sans", system-ui, sans-serif`,Ue=`"DM Mono", ui-monospace, monospace`,We=`#14213D`,Ge=`#FBF6EA`,U=(e,t={})=>new i({color:e,roughness:.85,...t}),W=(e,t,n)=>Math.min(n,Math.max(t,e)),Ke=e=>e*e*(3-2*e),qe=(e,t,n)=>new N(e).lerp(new N(t),n);function G(e,t,n,r,i,a=0,o=0,s=0,c=0){let l=c>0?new me(t,n,r,3,Math.min(c,t/2-.001,n/2-.001,r/2-.001)):new te(t,n,r),u=new O(l,i);return u.position.set(a,o,s),u.castShadow=!0,u.receiveShadow=!0,e.add(u),u}function Je(e,t,n,r,i,a,o,s,c,l){let u=[,,,,,,].fill(i);return u[a]=o,G(e,t,n,r,u,s,c,l)}function K(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new M(r);return i.colorSpace=_,i.anisotropy=8,i}function q(e,t,n,r,i,a,o,s=0){let c=new O(new h(t,n),new l({map:r}));return c.position.set(i,a,o),c.rotation.y=s,e.add(c),c}function Ye(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Xe(e,t,n,r,i,a,o=7){let s=Ye(o),l=K(512,512,i=>{i.fillStyle=t,i.fillRect(0,0,512,512);let a=512/n;for(let t=0;t<n;t++)for(let o=0;o<n;o++)i.fillStyle=`#`+qe(e,s()>.5?`#ffffff`:`#000000`,s()*r).getHexString(),i.beginPath(),i.roundRect(o*a+2,t*a+2,a-4,a-4,5),i.fill()});return l.wrapS=l.wrapT=c,l.repeat.set(i,a),l}function Ze(e,t,n,r){let i=[],a=``;for(let r of String(t).split(/\s+/)){let t=a?a+` `+r:r;e.measureText(t).width>n&&a?(i.push(a),a=r):a=t}return a&&i.push(a),i.length>r&&(i.length=r,i[r-1]=i[r-1].replace(/[\s,.;:]+$/,``)+`…`),i}function Qe(e,t){`letterSpacing`in e&&(e.letterSpacing=t+`px`)}function $e(e,t,n,r,i,a){e.fillStyle=Ge,e.fillRect(0,0,t,n);let o=Math.round(n*.44);e.fillStyle=r.color,e.fillRect(0,0,t,o),e.save(),e.beginPath(),e.rect(0,0,t,o),e.clip(),e.strokeStyle=r.text,e.globalAlpha=.13,e.lineWidth=14;for(let n=70;n<620;n+=58)e.beginPath(),e.arc(t+10,o+30,n,0,Math.PI*2),e.stroke();e.globalAlpha=.95,e.fillStyle=r.text,e.font=`600 190px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(String(a+1).padStart(2,`0`),34,o-28),e.restore(),e.fillStyle=r.text,e.font=`500 21px ${Ue}`,Qe(e,3),e.fillText((i.eyebrow||``).toUpperCase(),38,56),Qe(e,0),e.fillStyle=We;let s=62,c,l=()=>c.some(n=>e.measureText(n).width>t-70);do s-=4,e.font=`600 ${s}px ${Ve}`,c=Ze(e,i.title,t-76,9);while((c.length>3||l())&&s>28);let u=o+34+s;for(let t of c.slice(0,3))e.fillText(t,38,u),u+=(s+4)*1.12;let d=i.sub||i.teaser||(i.meta||[]).join(` · `);if(d){e.fillStyle=`#5b6275`,e.font=`500 24px ${He}`,u+=4;for(let r of Ze(e,d,t-76,2)){if(u>n-108)break;e.fillText(r,38,u),u+=32}}e.fillStyle=We,e.fillRect(38,n-86,t-76,2),e.font=`500 19px ${Ue}`,Qe(e,2),e.fillText(`READ MORE`,38,n-44),e.textAlign=`right`,e.fillText(`→`,t-38,n-44),e.textAlign=`left`,Qe(e,0)}function et(e,t,n,r){e.fillStyle=Ge,e.beginPath(),e.roundRect(0,0,t,n,n/2),e.fill(),e.fillStyle=r.color,e.beginPath(),e.arc(n/2,n/2,n*.3,0,7),e.fill(),e.fillStyle=We,e.textBaseline=`middle`,e.textAlign=`center`;let i=76;do e.font=`600 ${i}px ${Ve}`,i-=4;while(e.measureText(r.name).width>t-n*2&&i>30);e.fillText(r.name,t/2+n*.15,n/2+4)}function tt(e,t,n,r,i){e.fillStyle=`#171c2b`,e.fillRect(0,0,t,n),e.textBaseline=`middle`,e.fillStyle=`#fff`,e.font=`600 58px ${He}`,e.fillText(`←  Exit`,48,n/2+3),e.textAlign=`center`,e.font=`500 34px ${Ue}`,Qe(e,5),e.fillStyle=`#f5b301`,e.fillText(`PLATFORM 1`,t/2,n/2+3),Qe(e,0),e.textAlign=`right`,e.fillStyle=`#fff`,e.font=`600 58px ${He}`,e.fillText(i.name+`  →`,t-48,n/2+3);let a=e.measureText(i.name+`  →`).width;e.fillStyle=i.color,e.beginPath(),e.arc(t-48-a-44,n/2,20,0,7),e.fill()}function nt(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.font=`500 44px ${Ue}`,e.fillText(`1  `+r.name.toUpperCase(),30,n*.32),e.textAlign=`right`,e.fillText(`2 MIN`,t-30,n*.32),e.textAlign=`left`,e.fillStyle=`#7a5a10`,e.font=`500 30px ${Ue}`,e.fillText(`KAVISH MISTRY LINE · ALL STOPS`,30,n*.74),e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function rt(e,t,n,r,i){e.fillStyle=Ge,e.fillRect(0,0,t,n),e.fillStyle=We,e.font=`600 64px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(`Kavish Mistry Line`,60,110),e.font=`500 24px ${Ue}`,Qe(e,4),e.fillStyle=`#5b6275`,e.fillText(`SIX STOPS · ONE PERSON`,62,152),Qe(e,0);let a=n*.62,o=t-110;e.strokeStyle=We,e.lineWidth=14,e.lineCap=`round`,e.beginPath(),e.moveTo(110,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=110+(o-110)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?30:22,0,7),e.fill(),e.strokeStyle=Ge,e.lineWidth=6,e.stroke(),e.fillStyle=We,e.textAlign=`center`,e.font=`${t===i?700:500} 26px ${He}`,e.fillText(t.name,s,a+74)}),e.textAlign=`left`}function it(e,t,n,r){e.fillStyle=`#eef3f6`,e.fillRect(0,0,t,n),e.fillStyle=r,e.fillRect(0,0,t,54),e.fillStyle=`#fff`,e.font=`700 30px ${He}`,e.textBaseline=`middle`,e.fillText(`DRINKS`,20,29);let i=[`#e4572e`,`#f5b301`,`#2f8f8a`,`#3b6fd4`,`#8c4bb8`,`#1b9a59`];for(let n=0;n<4;n++){e.fillStyle=`#cfd8de`,e.fillRect(12,150+n*104,t-24,6);for(let t=0;t<5;t++)e.fillStyle=i[(n*2+t)%i.length],e.beginPath(),e.roundRect(22+t*44,78+n*104,30,72,9),e.fill(),e.fillStyle=`rgba(255,255,255,.35)`,e.fillRect(27+t*44,86+n*104,6,50)}}function at(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${Math.round(n*.3)}px ${He}`,e.fillText(r,t/2,n*.4),e.font=`500 ${Math.round(n*.13)}px ${Ue}`,e.fillText(i,t/2,n*.74)}function ot(e,t){let n=new Date,r=t/2;e.fillStyle=Ge,e.beginPath(),e.arc(r,r,r,0,7),e.fill(),e.strokeStyle=We,e.lineCap=`round`;for(let t=0;t<12;t++){let n=t*Math.PI/6;e.lineWidth=t%3?5:10,e.beginPath(),e.moveTo(r+Math.sin(n)*r*.74,r-Math.cos(n)*r*.74),e.lineTo(r+Math.sin(n)*r*.86,r-Math.cos(n)*r*.86),e.stroke()}let i=(t,n,i,a)=>{e.strokeStyle=a,e.lineWidth=i,e.beginPath(),e.moveTo(r,r),e.lineTo(r+Math.sin(t)*n,r-Math.cos(t)*n),e.stroke()};i((n.getHours()%12+n.getMinutes()/60)*(Math.PI/6),r*.48,14,We),i(n.getMinutes()*(Math.PI/30),r*.7,9,We),e.fillStyle=`#dd3b30`,e.beginPath(),e.arc(r,r,12,0,7),e.fill()}function st(e,t,n){e.fillStyle=`#17181d`,e.fillRect(0,0,t,n),e.fillStyle=`#1f2128`,e.fillRect(0,n*.72,t,n*.28),e.fillStyle=`#262933`,e.fillRect(0,0,26,n),e.fillRect(t/2,0,14,n),e.fillStyle=`#0d0e12`;for(let r of[.6,.63,.66])e.fillRect(0,n*r,t,5);e.fillStyle=`#c8a24a`,e.fillRect(0,n*.715,t,4);for(let r of[t*.25,t*.75]){let t=e.createRadialGradient(r,n*.5,4,r,n*.5,150);t.addColorStop(0,`rgba(255,226,170,.75)`),t.addColorStop(1,`rgba(255,226,170,0)`),e.fillStyle=t,e.fillRect(r-150,n*.5-150,300,300),e.fillStyle=`#fff3d6`,e.fillRect(r-34,n*.5-7,68,14)}}function ct(e,t,n,r){e.fillStyle=r.bg,e.fillRect(0,0,t,n),e.fillStyle=r.fg,e.textBaseline=`middle`,e.font=`600 ${Math.round(n*.5)}px ${Ve}`,e.fillText(r.title,n*.4,n*.52),r.sub&&t>700&&(e.textAlign=`right`,e.font=`500 ${Math.round(n*.24)}px ${Ue}`,Qe(e,2),e.fillText(r.sub.toUpperCase(),t-n*.4,n*.54),Qe(e,0),e.textAlign=`left`)}function lt(e,t,n,r,i){e.fillStyle=Ge,e.fillRect(0,0,t,n);let a=n*.4,o=t-90;e.strokeStyle=We,e.lineWidth=10,e.lineCap=`round`,e.beginPath(),e.moveTo(90,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=90+(o-90)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?26:17,0,7),e.fill(),e.strokeStyle=t===i?We:Ge,e.lineWidth=5,e.stroke(),e.fillStyle=We,e.textAlign=`center`,e.font=`${t===i?700:500} 30px ${He}`,e.fillText(t.name,s,a+78)}),e.textAlign=`left`}function ut(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.textAlign=`center`;let i=n*.56;do e.font=`500 ${i}px ${Ue}`,i-=3;while(e.measureText(r).width>t-30&&i>12);e.fillText(r,t/2,n/2+2),e.textAlign=`left`,e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function dt(a,{stations:s,onPick:u,onMode:d,onBoard:f,onExit:g,lite:_=!1}){let x=new ae({canvas:a,antialias:!0,powerPreference:`high-performance`}),C=1.5;x.setPixelRatio(Math.min(window.devicePixelRatio||1,C)),x.shadowMap.enabled=!0,x.shadowMap.type=1,x.toneMapping=7;let w=[new n(new V(-1,0,0),ze),new n(new V(1,0,0),ze)];x.clippingPlanes=w;let E=new v;E.background=new N(`#efe6d3`);let D=new fe(26,1,.2,400),ne=new r(`#fff8ec`,`#b7a48c`,1.25);E.add(ne);let k=new y(`#fff0da`,2.3);k.position.set(-14,26,16),k.target.position.set(0,0,-2),k.castShadow=!0,k.shadow.mapSize.set(_?1024:2048,_?1024:2048),Object.assign(k.shadow.camera,{left:-26,right:26,top:18,bottom:-18,near:1,far:80}),k.shadow.bias=-4e-4,k.shadow.normalBias=.04,k.shadow.radius=5,E.add(k,k.target);let A={main:U(`#2B3A67`),dark:U(`#1c2644`),glow:new l({color:`#2B3A67`})},j={cream:U(`#f2ead9`),white:U(`#fbf8f1`),stone:U(`#d9cfbd`),slab:U(`#2c3040`),dark:U(`#272b38`),metal:U(`#8d95a3`,{roughness:.4,metalness:.6}),steel:U(`#c9ced6`,{roughness:.35,metalness:.5}),teal:U(`#2f8f8a`),tealDark:U(`#226a66`),yellow:U(`#f5b301`),black:U(`#0c0d12`),glass:U(`#22344c`,{roughness:.15,metalness:.3,emissive:`#8fc4ff`,emissiveIntensity:.06}),train:U(`#f4f0e7`,{roughness:.5}),door:U(`#dfd9cc`,{roughness:.5}),orange:U(`#d9803c`),leafA:U(`#3f9b5c`,{flatShading:!0}),leafB:U(`#57b36b`,{flatShading:!0}),pot:U(`#e9e2d2`),light:new l({color:`#fff6e0`})},M=e=>new N(e),ce=M(`#fff8ec`),P=M(`#7f95d8`),pe=M(`#b7a48c`),I=M(`#2a2f4a`),me=M(`#fff0da`),he=M(`#9fb6ff`),ge=M(`#8fc4ff`),_e=M(`#ffd27a`),ve=M(`#efe6d3`),ye=M(`#0c1226`),be=!1,xe=0,L=new F;E.add(L);let R=new F;L.add(R);let we=[],z=(e,t,n,r)=>we.push([e-n/2-.3,e+n/2+.3,t-r/2-.3,t+r/2+.3]),Te=new O(new h(240,240),new e({opacity:.16}));Te.rotation.x=-Math.PI/2,Te.position.y=-2.31,Te.receiveShadow=!0,L.add(Te);let Ee=U(`#fff`,{map:Xe(`#55504a`,`#4a4640`,16,.25,12,2,3)});Je(L,36.8,1.2,13.1,j.slab,2,Ee,0,-1.7000000000000002,-4.1/2);let De=U(`#fff`,{map:Xe(`#e9dfca`,`#cbbfa6`,4,.07,H/4,2)});Je(L,H,1.1,8,j.stone,2,De,0,Re/2,Pe/2),G(L,H,.03,.42,j.yellow,0,.012,-.95),G(L,H,.03,.14,j.white,0,.012,-.12),G(L,H,.16,.06,A.main,0,-.2,.03);let Oe=new m(new te(.24,.12,2.5),U(`#3b352f`),52),ke=new t;for(let e=0;e<52;e++)ke.setPosition(-17.65+e*.69,-1.04,Fe),Oe.setMatrixAt(e,ke);Oe.receiveShadow=!0,L.add(Oe);for(let e of[-1,1])G(L,36.8,.14,.09,j.metal,0,-.9100000000000001,Fe+e*.75);let Ae=U(`#fff`,{map:Xe(`#f4eddc`,`#d8cdb6`,4,.045,H/1.6,3.3,11)}),B=5.75,Ve=3.5500000000000003/2;Je(L,36.8,B,.4,j.cream,4,Ae,0,Ve,-8.2),G(L,H,.36,.05,A.main,0,3.92,-7.975),G(L,H,.5,.06,A.dark,0,.25,-7.97);let He=[-1,1].map(e=>{let t=new F;L.add(t);let n=e*18.2;return G(t,.4,B,8.2,j.cream,n,Ve,Pe/2-.1),G(t,.4,1.1500000000000004,4.3,j.cream,n,8.15/2,2.15),G(t,.4,B,.4,j.cream,n,Ve,4.1),t.userData.mouth=G(t,.08,4.6,Ie,j.black,n+e*.12,2.4/2,Ie/2),G(t,.05,.36,8,A.main,n-e*.21,3.92,Pe/2),t}),Ue=U(`#fff`,{map:Xe(`#4f6a72`,`#3f575e`,4,.06,H/1.6,3.6,5)});Je(R,36.8,B,.4,j.dark,5,Ue,0,Ve,4.1),G(R,36.8,.3,11.9+.8,U(`#fbf6ea`,{emissive:`#fff1dc`,emissiveIntensity:.42}),0,4.800000000000001,-4.1/2).castShadow=!1;let We=[-13,-4.5,4.5,13].map(e=>{let t=new o(`#ffe2b8`,0,18,1.7);return t.position.set(e,3.9,-1.6),L.add(t),t});for(let e=-15;e<=15;e+=5)for(let t of[-2.2,-6])G(R,3.2,.06,.45,j.light,e,4.62,t).castShadow=!1;let Ge=[-10,10].map(e=>(G(R,7.3,2.5,.1,j.black,e,2.3,3.85),q(R,7,2.2,null,e,2.3,3.79,Math.PI)));for(let e of[-12,-4,4,12])G(L,.5,Le,.5,j.white,e,Le/2,-3.2,.07),G(L,.56,.3,.56,A.main,e,1.35,-3.2,.05),G(L,.66,.16,.66,j.stone,e,.08,-3.2,.04),z(e,-3.2,.5,.5);G(L,H,.22,.26,j.white,0,4.2,-3.2);for(let e of[-16,-8,0,8,16])G(L,2.2,.05,.16,j.light,e,4.07,-3.2).castShadow=!1;let Ye=(e,t)=>{for(let n of[-1,1])G(L,.04,.5,.04,j.metal,e+n*(t/2-.2),3.86,-3.2)},Ze=[];for(let e of[-8,8])Ye(e,3.4),G(L,3.4,.56,.12,j.dark,e,3.34,-3.2,.04),Ze.push(q(L,3.3,.47,null,e,3.34,-3.135),q(L,3.3,.47,null,e,3.34,-3.265,Math.PI));Ye(2.6,2.4),G(L,2.4,.66,.14,j.black,2.6,3.3,-3.2,.04);let Qe=[q(L,2.28,.54,null,2.6,3.3,-3.125),q(L,2.28,.54,null,2.6,3.3,-3.275,Math.PI)];G(L,.05,.42,.05,j.metal,0,3.9,-3.2);let dt=new O(new oe(.46,.46,.16,40),j.dark);dt.rotation.x=Math.PI/2,dt.position.set(0,3.28,-3.2),dt.castShadow=!0,L.add(dt);let ft=K(256,256,e=>ot(e,256));for(let e of[-1,1]){let t=new O(new re(.41,40),new l({map:ft}));t.position.set(0,3.28,-3.2+e*.085),e<0&&(t.rotation.y=Math.PI),L.add(t)}let pt=setInterval(()=>{ot(ft.image.getContext(`2d`),256),ft.needsUpdate=!0},2e4);for(let e of[-8,8]){let t=new F;t.position.set(e,0,-3.2),L.add(t),G(t,2.7,.07,.1,j.dark,0,.4,0);for(let e of[-1,1])G(t,.08,.4,.5,j.dark,e*1.15,.2,0,.02),G(t,.3,.04,.6,j.dark,e*1.15,.02,0);for(let e=0;e<4;e++){let n=(e-1.5)*.66;G(t,.58,.09,.52,j.teal,n,.48,.02,.04);let r=G(t,.58,.5,.08,j.teal,n,.82,-.25,.04);r.rotation.x=-.12}z(e,-3.2,2.7,.6)}let mt=new ue(1,1),ht=(e,t)=>{G(L,.9,.55,.9,j.pot,e,.275,t,.08),G(L,.74,.04,.74,U(`#4a3b2e`),e,.55,t),[[0,.95,0,.48,j.leafA],[.22,.8,.12,.34,j.leafB],[-.2,.84,-.1,.36,j.leafB],[.02,1.28,.03,.3,j.leafB]].forEach(([n,r,i,a,o])=>{let s=new O(mt,o);s.position.set(e+n,r,t+i),s.scale.setScalar(a),s.rotation.set(n*9,r*5,i*7),s.castShadow=!0,L.add(s)}),z(e,t,.9,.9)};[[-10.4,-3.2],[-5.6,-3.2],[5.6,-3.2],[10.4,-3.2],[-17.2,-1.9],[13.3,-7.3]].forEach(([e,t])=>ht(e,t)),[[`#dd3b30`,-16.4],[`#2b6fd4`,-15.2]].forEach(([e,t])=>{G(L,1.05,2.05,.8,U(e),t,1.025,-7.58,.06),q(L,.86,1.5,K(256,512,(t,n,r)=>it(t,n,r,e)),t,1.2,-7.17),G(L,.7,.2,.04,j.black,t,.27,-7.17)}),z(-15.8,-7.58,2.3,.8);let gt=new O(new oe(.26,.22,.75,24),j.dark);gt.position.set(-14.1,.375,-7.6),gt.castShadow=!0,L.add(gt),G(L,.56,.08,.56,A.main,-14.1,.72,-7.6,.03);for(let e of[11.1,12.2]){G(L,.9,1.75,.6,j.tealDark,e,.875,-7.68,.06);let t=q(L,.62,.46,K(256,192,(e,t,n)=>at(e,t,n,`TICKETS`,`TAP TO START`,`#2b6fd4`)),e,1.3,-7.36);t.rotation.x=-.18,G(L,.62,.3,.04,j.black,e,.75,-7.37)}z(11.65,-7.68,2,.6);let _t=-6.8,vt=2.4;for(let e=0;e<8;e++)G(L,.42,(e+1)*.3,vt,j.stone,14.6+e*.4,(e+1)*.15,_t);G(L,.39999999999999947,2.4,vt,j.stone,35.6/2,1.2,_t);for(let e=0;e<8;e++)G(L,.06,.03,vt,j.yellow,14.43+e*.4,(e+1)*.3+.01,_t);let yt=G(L,4.3,.95,.09,U(`#bfd6da`,{roughness:.2,transparent:!0,opacity:.55}),16.15,1.72,-5.55);yt.rotation.z=Math.atan2(2.4,3.2),yt.castShadow=!1;let bt=G(L,4.4,.07,.11,j.steel,15.85,2.12,-5.55);bt.rotation.z=Math.atan2(2.4,3.2),G(L,.06,2.15,1.7,j.black,17.98,3.5,_t),q(L,1.5,.42,K(384,108,(e,t,n)=>at(e,t,n,`EXIT  ↗`,``,`#1b9a59`)),14.38,3.1,_t,-Math.PI/2),G(L,.1,.5,1.6,j.dark,14.44,3.1,_t),G(L,.06,.9,.06,j.metal,14.44,3.8,_t),we.push([14.1,Ne,Pe,-5.6+.4]);let xt=(()=>{let e=[`#dd3b30`,`#2b6fd4`,`#f5b301`,`#1b9a59`,`#7a3fb0`,`#e8723a`,`#2f8f8a`,`#f2ead9`,`#14213d`,`#c94f7c`],n=[`#272b38`,`#3b4a6b`,`#5b4636`,`#2c3040`,`#6b7280`],r=[`#f1c7a5`,`#d9a27c`,`#b07850`,`#8a5a3b`,`#5e3d2a`],i=[`#1d1a17`,`#3b2a1e`,`#6b4a2b`,`#a87b4f`,`#2b2b2b`],a=U(`#fff`,{roughness:.8}),o=new S(.075,.62,3,8);o.translate(0,-.385,0);let s=new S(.055,.46,3,8);s.translate(0,-.27,0);let c=[new S(.19,.42,4,10),new le(.13,14,10),new le(.138,14,8,0,Math.PI*2,0,Math.PI*.55),o,o,s,s],l=[],u=7,d=()=>(u=u*16807%2147483647)/2147483647,f=e=>e[Math.floor(d()*e.length)],p=[{a:-1.25,b:-1.8,x0:-15.6,x1:15.6,lo:-2.55,hi:-.95},{a:-5.35,b:-5.95,x0:-13.6,x1:13.2,lo:-6.7,hi:-4.6}];for(let e=0;e<8;e++){let t=p[e%2],n=e%4<2?1:-1;l.push({walk:!0,lane:t,dir:n,x:t.x0+d()*(t.x1-t.x0),z:n>0?t.a:t.b,speed:.95+d()*.4,wait:0,phase:d()*6})}[[-6.4,-1.1,0],[2.1,-1.15,.2],[9.6,-1.2,-.25],[-2.6,-6.6,Math.PI],[4.3,-6.7,Math.PI+.3],[-9.5,-6.7,Math.PI-.2]].forEach(([e,t,n])=>l.push({walk:!1,x:e,z:t,h:n,phase:d()*6}));let h=l.length,g=c.map(e=>{let t=new m(e,a,h);return t.castShadow=!0,t.frustumCulled=!1,L.add(t),t});l.forEach((t,a)=>{t.s=.88+d()*.14,t.h=t.h??(t.dir>0?Math.PI/2:-Math.PI/2);let o=M(f(n)),s=M(f(e));[s,M(f(r)),M(f(i)),o,o,s,s].forEach((e,t)=>g[t].setColorAt(a,e))}),g.forEach(e=>{e.instanceColor.needsUpdate=!0});let _=new t,v=new t,y=new ee,b=new de,x=new V,C=new V,w=new V(1,1,1),T=(e,t,n,r,i)=>{v.compose(x.set(n,r,0),y.setFromEuler(b.set(i,0,0)),w),g[e].setMatrixAt(t,v.premultiply(_))};function E(e,t){l.forEach((n,r)=>{let i=0,a=0;if(n.walk){let r=n.lane,o=n.dir>0?r.a:r.b;t&&Math.abs(t.x-n.x)<2&&Math.abs(o-t.z)<.95&&(o=W(t.z-.95>=r.lo?t.z-.95:t.z+.95,r.lo,r.hi)),n.wait>0?n.wait-=e:t&&Math.abs(t.z-n.z)<.55&&(t.x-n.x)*n.dir>0&&Math.abs(t.x-n.x)<.9||(n.x+=n.dir*n.speed*e,n.phase+=e*n.speed*6.2,i=Math.sin(n.phase)*.55,a=Math.abs(Math.sin(n.phase))*.035,(n.x>r.x1||n.x<r.x0)&&(n.x=W(n.x,r.x0,r.x1),n.dir*=-1,n.wait=1+d()*2.5)),n.z+=(o-n.z)*(1-Math.exp(-e*3.5));let s=n.dir>0?Math.PI/2:-Math.PI/2;n.h+=Math.atan2(Math.sin(s-n.h),Math.cos(s-n.h))*(1-Math.exp(-e*6))}else n.phase+=e,a=Math.sin(n.phase*1.3)*.006;_.compose(x.set(n.x,0,n.z),y.setFromEuler(b.set(0,n.h,0)),C.setScalar(n.s)),T(0,r,0,1.18+a,0),T(1,r,0,1.7+a,0),T(2,r,0,1.715+a,0),T(3,r,-.09,.8+a,i),T(4,r,.09,.8+a,-i),T(5,r,-.235,1.44+a,-i*.7),T(6,r,.235,1.44+a,i*.7)}),g.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}return E(0,null),{update:E,setShadows(e){g.forEach(t=>{t.castShadow=e})}}})(),St=[-12.5,0,12.5].map(e=>q(L,3.4,.3,null,e,3.92,-7.944));St.forEach(e=>{e.material.transparent=!0});let Ct=new F;L.add(Ct);let wt=[],Tt=new F;Tt.position.set(0,0,Fe),L.add(Tt);let Et=[],Dt=new oe(.36,.36,.14,20);[-1,1].forEach(e=>{let t=new F;t.position.x=e*8.75,Tt.add(t),G(t,17,2.95,2.9,j.train,0,1.6,0,.32),G(t,16.3,.6,2.6,j.dark,0,-.15,0,.05),G(t,17.03,.26,2.93,A.main,0,.62,0,.1),G(t,16.2,.07,2.93,A.main,0,2.84,0);for(let e of[-5.6,5.6]){G(t,2.7,.45,2.1,j.black,e,-.6,0,.05);for(let n of[-.85,.85])for(let r of[-.82,.82]){let i=new O(Dt,j.metal);i.rotation.x=Math.PI/2,i.position.set(e+n,-.58,r),t.add(i)}}for(let e of[-4,4])G(t,3.2,.22,1.7,j.steel,e,3.14,0,.06);for(let e of[-1,1]){let n=e*1.46;for(let[e,r]of[[-7.45,1.3],[-2.8,3.3],[2.8,3.3],[7.45,1.3]])G(t,r,1.02,.05,j.glass,e,1.86,n,.02).castShadow=!1;for(let n of[-5.6,0,5.6]){G(t,1.5,2.1,.03,j.orange,n,1.2,e*1.452).castShadow=!1;for(let r of[-1,1]){let i=new F;i.position.set(n+r*.375,1.2,e*1.475),t.add(i),G(i,.75,2.1,.05,j.door,0,0,0,.02).castShadow=!1,G(i,.46,.95,.06,j.glass,0,.38,0,.02).castShadow=!1,Et.push({leaf:i,x:n+r*.375,dir:r})}}}G(t,.05,1.15,2.2,j.glass,e*8.5,1.95,0,.02);for(let n of[-.95,.95])G(t,.06,.16,.42,j.light,e*8.5,.95,n,.02);G(t,.06,.3,1.5,j.black,e*8.5,2.72,0)}),G(Tt,.6,2.4,2.2,j.black,0,1.45,0);let Ot=13,kt=new F;kt.visible=!1,L.add(kt);let At=K(1024,512,st);At.wrapS=c,At.repeat.set(30,1);let jt=new l({map:At}),Mt=new l({color:`#121318`});for(let e of[-1,1]){let t=e*138.4,n=new O(new h(240,7.1),jt);n.position.set(t,2.45,-.15),kt.add(n);let r=new O(new h(240,7.1),jt);r.position.set(t,2.45,Ie),r.rotation.y=Math.PI,kt.add(r);let i=new O(new h(240,4.05),Mt);i.rotation.x=-Math.PI/2,i.position.set(t,Re,3.75/2),kt.add(i)}let J=new F;J.position.set(0,0,Fe),J.visible=!1,E.add(J);let Y={wall:U(`#f5f1e7`),floor:U(`#cdc2ad`),seat:U(`#ea7a2a`,{roughness:.95}),base:U(`#8d8881`),steel:U(`#cfd4db`,{roughness:.3,metalness:.6}),strap:U(`#2b6fd4`,{roughness:.5}),belt:U(`#e3e6ec`),door:U(`#d9dcdf`,{roughness:.45}),dark:U(`#30343f`),glass:new i({color:`#bfe0ee`,transparent:!0,opacity:.13,roughness:.1,depthWrite:!1})},X=(...e)=>{let t=G(J,...e);return t.castShadow=!1,t},Nt=1.34,Pt=8.3;X(Pt*2,.1,Nt*2,Y.floor,0,.06999999999999999,0),X(Pt*2,.1,2.8800000000000003,Y.wall,0,2.5999999999999996,0),X(Pt*2-1,.02,.3,Y.dark,0,2.542,0);for(let e of[-.55,.55])for(let t=-6.6;t<=6.61;t+=3.3)X(2.5,.03,.2,j.light,t,2.536,e);let Ft=[-5.5,0,5.5].map(e=>{let t=new o(`#fff1dc`,9,8,1.8);return t.position.set(e,2.25,0),J.add(t),t}),It=K(640,100,(e,t,n)=>ut(e,t,n,``)),Lt=e=>{ut(It.image.getContext(`2d`),640,100,e),It.needsUpdate=!0};for(let e of[-1,1])X(.1,2.4299999999999997,Nt*2,Y.wall,e*Pt,2.67/2,0),X(.04,1.95,.9,Y.door,e*8.24,1.095,0),X(.05,.8,.5,j.glass,e*8.23,1.55,0),X(.05,.26,1.5,j.black,e*8.24,2.3,0),q(J,1.4,.2,It,e*8.21,2.3,0,-e*Math.PI/2);let Rt=[{bg:`#1b9a59`,fg:`#fff`,title:`DealPulse`,sub:`14+ publications · one daily deal feed`},{bg:`#14213d`,fg:`#f5b301`,title:`Mind the gap`,sub:`between engineering and finance`},{bg:`#e89b00`,fg:`#14213d`,title:`Black belt`,sub:`12+ years · 60+ career medals`},{bg:`#0b57b7`,fg:`#fff`,title:`CAD portfolio`,sub:`Parts and assemblies in Fusion 360`}],zt=Rt.map(e=>K(1500,120,(t,n,r)=>ct(t,n,r,e))),Bt=Rt.map(e=>K(520,120,(t,n,r)=>ct(t,n,r,e))),Vt=new oe(.02,.02,2.4299999999999997,10),Ht=[[-8.2,-6.35],[-4.85,-.75],[.75,4.85],[6.35,8.2]],Ut=[-5.6,0,5.6],Wt=[],Gt=[],Kt=[],qt=0;for(let e of[-1,1]){let t=e*Nt,n=e>0?Math.PI:0;X(Pt*2,.4099999999999997,.1,Y.wall,0,4.6899999999999995/2,t);for(let[r,i]of Ht){let a=i-r,o=(r+i)/2,s=a>2;X(a,.98,.1,Y.wall,o,.61,t);for(let e of[r+.11,i-.11])X(.22,1.06,.1,Y.wall,e,1.62,t);X(a-.44,1.04,.02,Y.glass,o,1.62,t);let c=Math.max(1,Math.round((a-.3)/.52)),l=(a-.3)/c;X(a-.3,.36,.46,Y.base,o,.3,e*1.04);for(let t=0;t<c;t++){let n=r+.15+l*(t+.5);X(l-.03,.12,.5,Y.seat,n,.54,e*1.03,.04),X(l-.03,.46,.1,Y.seat,n,.88,e*1.24,.04)}for(let t of[r+.06,i-.06]){if(Math.abs(t)>8)continue;X(.04,.78,.56,Y.steel,t,.74,e*1.03);let n=new O(Vt,Y.steel);n.position.set(t,2.67/2,e*.7400000000000001),J.add(n)}X(a-.3,.03,.3,Y.steel,o,2.1,e*1.1400000000000001),q(J,a-.5,.28,(s?zt:Bt)[qt++%4],o,2.35,t-e*.06,n),X(a-.2,.03,.03,Y.steel,o,2.24,e*.62);for(let t=r+.3;t<i-.2;t+=.46)Kt.push([t,e])}for(let r of Ut){X(1.5,.012,.26,j.yellow,r,.126,e*1.1900000000000002);let i=q(J,1.44,.27,null,r,2.35,t-e*.06,n);Gt.push(i);for(let n of[-1,1]){let i=new F;i.position.set(r+n*.375,.12,t),J.add(i);let a=(e,t,n,r,a,o)=>{G(i,e,t,n,r,a,o,0).castShadow=!1};a(.75,1.02,.06,Y.door,0,.51),a(.75,.14,.06,Y.door,0,1.96),a(.08,.87,.06,Y.door,-.335,1.455),a(.08,.87,.06,Y.door,.335,1.455),a(.6,.87,.02,Y.glass,0,1.455),e<0&&Wt.push({leaf:i,x:r+n*.375,dir:n})}}}let Jt=[-1,1].map(e=>{let t=new F;t.position.set(0,2.24,e*.62),J.add(t);let n=Kt.filter(t=>t[1]===e),r=new m(new te(.035,.2,.012),Y.belt,n.length),i=new b(.062,.013,8,20);i.rotateY(Math.PI/2);let a=new m(i,Y.strap,n.length);return n.forEach(([e],t)=>{ke.makeTranslation(e,-.1,0),r.setMatrixAt(t,ke),ke.makeTranslation(e,-.26,0),a.setMatrixAt(t,ke)}),t.add(r,a),t}),Yt=new l({visible:!1,side:2}),Xt=Ut.map(e=>{let t=new O(new h(1.5,2),Yt);return t.position.set(e,1.12,-1.34),J.add(t),t}),Z=null,Zt=1,Qt=0,$t=0,en=[];function tn(e){let t=s[(s.indexOf(e)+1)%s.length];A.main.color.set(e.color),A.glow.color.set(e.color),A.dark.color.copy(qe(e.color,`#0a0d18`,.45)),ve.copy(qe(`#f7edd8`,e.color,.08)),ye.copy(qe(`#0c1226`,e.color,.1)),en.forEach(e=>e.dispose()),en=[];let n=e=>(en.push(e),e),r=n(K(1024,96,(t,n,r)=>et(t,n,r,e)));St.forEach(e=>{e.material.map=r,e.material.needsUpdate=!0});let i=n(K(1408,200,(n,r,i)=>tt(n,r,i,e,t)));Ze.forEach(e=>{e.material.map=i,e.material.needsUpdate=!0});let a=n(K(768,180,(e,n,r)=>nt(e,n,r,t)));Qe.forEach(e=>{e.material.map=a,e.material.needsUpdate=!0});let o=n(K(1400,440,(t,n,r)=>rt(t,n,r,s,e)));Ge.forEach(e=>{e.material.map=o,e.material.needsUpdate=!0});let c=n(K(1400,262,(t,n,r)=>lt(t,n,r,s,e)));Gt.forEach(e=>{e.material.map=c,e.material.needsUpdate=!0}),Lt(`THIS STOP  `+e.name.toUpperCase()),Ct.clear(),wt=[];let l=e.exhibits.length;e.exhibits.forEach((t,r)=>{let i=(r-(l-1)/2)*3.3,a=new F;a.position.set(i,2.05,-7.93),Ct.add(a),G(a,2.3,3.06,.14,j.dark,0,0,0,.05);let o=q(a,2.14,2.9,n(K(512,698,(n,i,a)=>$e(n,i,a,e,t,r))),0,0,.075);o.userData.id=t.id,G(a,2.5,.07,.3,j.steel,0,1.66,.1,.03),wt.push({id:t.id,mesh:o,frame:a,x:i,hover:0})})}let Q={mode:`overview`,az:-.5,azT:-.5,zoom:1,zoomT:1,intro:1,introT:1,pos:new V(-2,Be,-1.5),yaw:-.45,pitch:0,walkTo:null,lookTo:null,trans:null,bob:0,keys:{}},$={pos:new V,quat:new ee,fov:26},nn=new de(0,0,0,`YXZ`),rn=new t,an=new V,on=new V(0,1,0),sn=1,cn=1;function ln(){if(Q.mode===`overview`){let e=.56,t=sn/cn,n=60/Math.min(1,t/1.55)*Q.zoom*(1+.3*Q.intro),r=t>1.15?Q.intro*9.5:0;an.set(-Math.cos(Q.az)*r,.9-(t>1.15?0:Q.intro*n*.14),-2.5+Math.sin(Q.az)*r),$.pos.set(an.x+n*Math.sin(Q.az)*Math.cos(e),an.y+n*Math.sin(e),an.z+n*Math.cos(Q.az)*Math.cos(e)),$.quat.setFromRotationMatrix(rn.lookAt($.pos,an,on)),$.fov=26}else{let e=Q.mode===`car`,t=e?Qt:0;$.pos.set(Q.pos.x+Math.sin($t*7.3)*.006*t,Be+(e?.14:0)+Math.sin(Q.bob)*.03+Math.sin($t*11)*.007*t,Q.pos.z),nn.set(Q.pitch,Q.yaw,Math.sin($t*1.7)*.006*t),$.quat.setFromEuler(nn),$.fov=sn/cn<1?80:e?70:62}}function un(e,t){if(Q.mode===`car`)return dn(),Q.mode=e,Q.trans=null,Q.walkTo=null,Q.lookTo=null,Q.pos.set(0,Be,-1.6),Q.yaw=0,Q.pitch=0,R.visible=e===`foot`,d?.(e);t&&(Q.pos.set(t.x,Be,t.z),Q.walkTo=null),e!==Q.mode&&(Q.trans={t:0,pos:D.position.clone(),quat:D.quaternion.clone(),fov:D.fov},Q.mode=e,Q.walkTo=null,e===`overview`&&(R.visible=!1),d?.(e))}function dn(){J.visible=!1,kt.visible=!1,L.position.x=0,Z=null,Qt=0,Zt=1,x.clippingPlanes=w,He.forEach(e=>{e.userData.mouth.visible=!0}),Ot=7}function fn(){Q.mode!==`car`&&(Q.mode=`car`,Q.trans=null,Q.walkTo=null,Q.lookTo=null,Q.pos.set(2.4,Be,1.87),Q.yaw=1.27,Q.pitch=0,J.visible=!0,kt.visible=!0,Tt.visible=!1,R.visible=!0,x.clippingPlanes=[],He.forEach(e=>{e.visible=!0,e.userData.mouth.visible=!1}),d?.(`car`))}let pn=4.2,mn=4.6;function hn(e,t,n){Q.mode!==`car`||Z||(Z={t:0,to:e,dir:t,done:n,swapped:!1},In?.chime(),Lt(`NEXT  `+e.name.toUpperCase()))}function gn(e){let t=Z;t.t+=e;let n=t.t;if(n<1)Zt=1-Ke(W(n/.9,0,1)),Qt=0;else if(n<5.2){let e=(n-1)/pn;L.position.x=-t.dir*170*e*e,Qt=e,Zt=0}else{t.swapped||(t.swapped=!0,tn(t.to),Lt(`ARRIVING  `+t.to.name.toUpperCase()));let e=Math.min(1,(n-1-pn)/mn);if(L.position.x=t.dir*170*(1-e)*(1-e),Qt=1-e,e>=1){let e=n-1-pn-mn;Zt=Ke(W(e,0,1)),e>=1&&(Z=null,L.position.x=0,Lt(`THIS STOP  `+t.to.name.toUpperCase()),t.done?.())}}}let _n=()=>Tt.visible&&Ot>5.2&&Ot<20.5;function vn(e,t){return Q.mode===`car`?Math.abs(e)<7.7&&Math.abs(t-Fe)<.42:e<-17.5||e>17.5||t<-7.4||t>-.75?!1:!we.some(([n,r,i,a])=>e>n&&e<r&&t>i&&t<a)}function yn(e){let t=wt.find(t=>t.id===e);if(!t)return;let n={x:W(t.x+(sn/cn>1.15?.95:0),-17,17),z:-4.3};Q.mode===`overview`?(Q.yaw=0,Q.pitch=.05,un(`foot`,n)):(Q.walkTo=new V(n.x,0,n.z),Q.walkDirect=!0,Q.lookTo={yaw:0,pitch:.05})}let bn=new se,xn=new ie,Sn=new n(on,0),Cn=new n(on,-.12),wn=new V,Tn=e=>{let t=a.getBoundingClientRect();xn.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),bn.setFromCamera(xn,D)},En=e=>{Tn(e);let t=bn.intersectObjects(wt.map(e=>e.mesh),!1)[0];return t?t.object.userData.id:null},Dn=null,On=null,kn=e=>{Dn={x:e.clientX,y:e.clientY,moved:!1};try{a.setPointerCapture(e.pointerId)}catch{}},An=e=>{if(!Dn){let t=!1;Q.mode===`car`?(Tn(e),On=null,t=!Z&&bn.intersectObjects(Xt,!1).length>0):(On=Q.trans?null:En(e),t=!!On||Q.mode===`foot`&&_n()&&bn.intersectObject(Tt,!0).length>0),a.style.cursor=t?`pointer`:`grab`;return}let t=e.clientX-Dn.x,n=e.clientY-Dn.y;!Dn.moved&&Math.hypot(t,n)<5||(Dn.moved=!0,Dn.x=e.clientX,Dn.y=e.clientY,a.style.cursor=`grabbing`,Q.mode===`overview`?Q.azT=W(Q.azT-t*.004,-.95,.95):(Q.lookTo=null,Q.yaw+=t*.0034,Q.pitch=W(Q.pitch+n*.0028,-.55,.55)))},jn=e=>{let t=Dn;if(Dn=null,a.style.cursor=`grab`,!t||t.moved||Q.trans)return;if(Q.mode===`car`){if(Tn(e),!Z&&bn.intersectObjects(Xt,!1).length)return g?.();bn.ray.intersectPlane(Cn,wn)&&Math.abs(wn.x)<8.2&&Math.abs(wn.z-Fe)<1.3&&(Q.walkTo=new V(W(wn.x,-7.5,7.5),0,W(wn.z,1.37,2.13)),Q.walkDirect=!1,Q.lookTo=null);return}let n=En(e);if(n)return u?.(n);if(Q.mode===`foot`&&_n()&&bn.intersectObject(Tt,!0).length)return f?.();if(!bn.ray.intersectPlane(Sn,wn))return;let r=W(wn.x,-17.4,17.4),i=W(wn.z,-7.3,-.8);Math.abs(wn.x)>Ne||wn.z<Pe||wn.z>.3||(Q.mode===`overview`?vn(r,i)&&(Q.yaw=0,Q.pitch=0,un(`foot`,{x:r,z:i})):(Q.walkTo=new V(r,0,i),Q.walkDirect=!1,Q.lookTo=null))},Mn=e=>{Q.mode===`overview`&&(e.preventDefault(),Q.zoomT=W(Q.zoomT+e.deltaY*8e-4,.55,1.25))},Nn={w:`f`,arrowup:`f`,s:`b`,arrowdown:`b`,a:`l`,d:`r`,arrowleft:`tl`,arrowright:`tr`},Pn=e=>{let t=Nn[e.key.toLowerCase()];!t||e.metaKey||e.ctrlKey||/input|textarea/i.test(e.target.tagName)||(Q.keys[t]=e.type===`keydown`,Q.mode!==`overview`&&e.type===`keydown`&&e.preventDefault())};a.addEventListener(`pointerdown`,kn),a.addEventListener(`pointermove`,An),a.addEventListener(`pointerup`,jn),a.addEventListener(`pointercancel`,()=>{Dn=null}),a.addEventListener(`wheel`,Mn,{passive:!1}),window.addEventListener(`keydown`,Pn),window.addEventListener(`keyup`,Pn),a.style.cursor=`grab`,a.style.touchAction=`none`;function Fn(e){let t=Q.keys;t.tl&&(Q.yaw+=1.9*e),t.tr&&(Q.yaw-=1.9*e);let n=+!!t.f-!!t.b,r=+!!t.r-!!t.l,i=0,a=0;if(n||r){Q.walkTo=null,Q.lookTo=null;let t=Math.sin(Q.yaw),o=Math.cos(Q.yaw),s=Math.hypot(n,r);i=(-t*n+o*r)/s*4.4*e,a=(-o*n-t*r)/s*4.4*e}else if(Q.walkTo){let t=Q.walkTo.x-Q.pos.x,n=Q.walkTo.z-Q.pos.z,r=Math.hypot(t,n),o=Math.min(r,5*e);r<.04?Q.walkTo=null:(i=t/r*o,a=n/r*o)}if(i||a){let t=Q.walkDirect&&Q.walkTo,n=!1;(t||vn(Q.pos.x+i,Q.pos.z))&&(Q.pos.x+=i,n=!0),(t||vn(Q.pos.x,Q.pos.z+a))&&(Q.pos.z+=a,n=!0),n?Q.bob+=e*9:Q.walkTo=null}if(Q.lookTo){let t=1-Math.exp(-e*5);Q.yaw+=Math.atan2(Math.sin(Q.lookTo.yaw-Q.yaw),Math.cos(Q.lookTo.yaw-Q.yaw))*t,Q.pitch+=(Q.lookTo.pitch-Q.pitch)*t}}let In=null;function Ln(e){let t=Ot,n=Tt.position.x;Ot=(Ot+e)%32;let r=Ot,i,a=0;if(r<5?i=-48*(1-r/5)**3:r<21?(i=0,a=W(Math.min(r-6,19.5-r)/1.1,0,1)):i=r<26.5?48*((r-21)/5.5)**3:60,Tt.position.x=i,Tt.visible=r<26.5,In&&e>0){let a=Math.abs(i-n)/e;In.train(Tt.visible?W(a/18,0,1)*W(1-Math.abs(i)/55,0,1)+(i===0?.05:0):0),t<18&&r>=18&&In.chime()}let o=Ke(a)*.72;for(let e of Et)e.leaf.position.x=e.x+e.dir*o}let Rn=null;if(!_)try{Rn=new Se(x,new T(1,1,{type:p,samples:4})),Rn.addPass(new Ce(E,D));let e=new je(E,D,1,1);e.updateGtaoMaterial({radius:.7,distanceExponent:1.3,thickness:1.2,scale:1.1,samples:16}),e.blendIntensity=.85,Rn.addPass(e),Rn.addPass(new Me)}catch{Rn=null}function zn(){sn=a.clientWidth||1,cn=a.clientHeight||1,x.setPixelRatio(Math.min(window.devicePixelRatio||1,C)),x.setSize(sn,cn,!1),Rn&&(Rn.setPixelRatio(x.getPixelRatio()),Rn.setSize(sn,cn)),D.aspect=sn/cn,D.updateProjectionMatrix()}let Bn=new ResizeObserver(zn);Bn.observe(a),zn();let Vn=!1,Hn=performance.now(),Un=16.7,Wn=0,Gn=0,Kn=()=>{Hn=performance.now()};[`pointermove`,`pointerdown`,`wheel`,`keydown`,`touchstart`].forEach(e=>window.addEventListener(e,Kn,{passive:!0}));function qn(){Gn++,Wn=0,Un=16.7,Gn===1?(C=1,zn()):Gn===2&&Rn?(Rn.dispose?.(),Rn=null):Gn===3&&(xt.setShadows(!1),x.shadowMap.autoUpdate=!1,x.shadowMap.needsUpdate=!0)}let Jn=0,Yn=performance.now(),Xn=0;function Zn(e){Jn=requestAnimationFrame(Zn);let t=e-Yn;if(Vn){Yn=e;return}let n=e-Hn>4e3&&!Q.trans&&!Z&&!Q.walkTo;if(Xn+=t,n&&Xn<1e3/31)return;let r=Math.min(1.5,(e-Yn)/1e3);for(Yn=e,Xn=0;r>5e-4;){let e=Math.min(.04,r);Qn(e),r-=e}Rn?Rn.render():x.render(E,D),!n&&t<120&&!document.hidden&&(Un+=(t-Un)*.05,++Wn>120&&Un>24&&Gn<3&&qn())}function Qn(e){let t=1-Math.exp(-e*5);Q.az+=(Q.azT-Q.az)*t,Q.zoom+=(Q.zoomT-Q.zoom)*t,Q.intro+=(Q.introT-Q.intro)*(1-Math.exp(-e*2.5)),$t+=e,xe+=(+!!be-xe)*(1-Math.exp(-e*2.2));let n=xe;E.background.copy(ve).lerp(ye,n),ne.intensity=1.25-.97*n,ne.color.copy(ce).lerp(P,n),ne.groundColor.copy(pe).lerp(I,n),k.intensity=2.3-1.85*n,k.color.copy(me).lerp(he,n);let r=Math.max(n*1.15,Q.mode!==`overview`&&(!Q.trans||R.visible)?1:0);for(let e of We)e.intensity=34*r;for(let e of Ft)e.intensity=9+6*n;if(j.glass.emissiveIntensity=.06+.75*n,j.glass.emissive.copy(ge).lerp(_e,n),Q.mode!==`overview`&&!Q.trans&&Fn(e),xt.update(e,Q.mode===`foot`?Q.pos:null),Q.mode===`car`){Z&&gn(e),In?.train(.12+Qt*.7);for(let e of Wt)e.leaf.position.x=e.x+e.dir*.72*Zt;let t=Math.sin($t*2.3)*.08*Qt+Math.sin($t*.9)*.008;Jt.forEach(e=>{e.rotation.x=t})}else Ln(e);if(ln(),Q.trans){let t=Q.trans;t.t=Math.min(1,t.t+e/1.7);let n=Ke(t.t);D.position.lerpVectors(t.pos,$.pos,n),D.quaternion.slerpQuaternions(t.quat,$.quat,n),D.fov=t.fov+($.fov-t.fov)*n,Q.mode===`foot`&&(R.visible=t.t>.62),t.t>=1&&(Q.trans=null)}else D.position.copy($.pos),D.quaternion.copy($.quat),D.fov=$.fov,R.visible=Q.mode!==`overview`;D.updateProjectionMatrix();let i=Q.mode===`overview`||Q.trans&&!R.visible;He[0].visible=!i||Q.az>-.08,He[1].visible=!i||Q.az<.08;for(let t of wt)t.hover+=(+(t.id===On)-t.hover)*(1-Math.exp(-e*10)),t.frame.scale.setScalar(1+t.hover*.035)}return tn(s[0]),ln(),D.position.copy($.pos),D.quaternion.copy($.quat),R.visible=!1,Jn=requestAnimationFrame(Zn),{setStation:tn,setMode:un,focusExhibit:yn,enterCar:fn,startRide:hn,setNight(e,t){be=!!e,t&&(xe=+!!be)},setPaused(e){Vn=!!e,Vn&&In?.train(0)},setSound(e){In=e},skipRide(){Z&&Z.t<9.5&&(Z.t<5.2&&(Z.t=5.2),Z.swapped||(Z.swapped=!0,tn(Z.to)),Z.t=9.5)},setIntro(e){Q.introT=+!!e},resetWalk(){Q.pos.set(-2,Be,-1.5),Q.yaw=-.45,Q.pitch=0,Q.walkTo=null,Q.lookTo=null},dispose(){cancelAnimationFrame(Jn),clearInterval(pt),Bn.disconnect(),[`pointermove`,`pointerdown`,`wheel`,`keydown`,`touchstart`].forEach(e=>window.removeEventListener(e,Kn)),window.removeEventListener(`keydown`,Pn),window.removeEventListener(`keyup`,Pn),a.removeEventListener(`pointerdown`,kn),a.removeEventListener(`pointermove`,An),a.removeEventListener(`pointerup`,jn),a.removeEventListener(`wheel`,Mn),en.forEach(e=>e.dispose()),x.dispose()}}}export{dt as createWorld};