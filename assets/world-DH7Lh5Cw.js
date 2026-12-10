import{A as e,B as t,C as n,F as r,H as i,J as a,K as o,L as s,N as c,P as l,Q as u,R as d,S as f,U as p,V as m,W as h,X as g,Z as _,at as v,b as y,c as b,ct as x,f as S,g as ee,h as C,i as w,it as T,j as E,k as D,l as te,lt as ne,m as O,n as re,nt as ie,o as k,ot as A,p as j,q as ae,rt as oe,s as M,st as se,u as ce,v as le,w as ue,x as N,y as de,z as fe}from"./three.module-B40_VGr1.js";var pe=new x;function P(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pe.copy(t),pe[r]=0,pe.normalize();let l=.5*o/(o+s),u=1-pe.angleTo(e)/c;return Math.sign(pe[n])===1?u*l:s/(o+s)+l+l*(1-u)}var me=class e extends w{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new x,c=new x,l=new x(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new x,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-P(m,c,`z`,`y`,i,n),f[a+1]=1-P(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=P(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-P(m,c,`x`,`z`,i,e),f[a+1]=1-P(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=P(m,c,`x`,`y`,i,e),f[a+1]=1-P(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},he={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ge=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_e=new s(-1,1,1,-1,0,1),ve=new class extends k{constructor(){super(),this.setAttribute(`position`,new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new de([0,2,0,0,2,0],2))}},ye=class{constructor(t){this._mesh=new e(ve,t)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_e)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},be=class extends ge{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=T.clone(e.uniforms),this.material=new _({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ye(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xe=class extends ge{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},F=class extends ge{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Se=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:N}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new be(he),this.copyPass.material.blending=0,this.timer=new ie}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}xe!==void 0&&(r instanceof xe?n=!0:r instanceof F&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ce=class extends ge{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},I={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new D},cameraProjectionMatrixInverse:{value:new D},cameraWorldMatrix:{value:new D},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new x(-1,-1,-1)},sceneBoxMax:{value:new x(1,1,1)}},vertexShader:`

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

		}`},L={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Te(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ee(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new x(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new j(i,t,t);return a.wrapS=ae,a.wrapT=ae,a.needsUpdate=!0,a}function Ee(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var De={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Oe(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new D},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Oe(e,t,n){let r=ke(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function ke(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new x(Math.cos(a),Math.sin(a),o))}return r}var Ae=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,ee=this.perm[x+this.perm[S]]%12,C=this.perm[x+h+this.perm[S+g]]%12,w=this.perm[x+1+this.perm[S+1]]%12,T=.5-p*p-m*m;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[ee],p,m));let E=.5-_*_-v*v;E<0?r=0:(E*=E,r=E*E*this._dot(this.grad3[C],_,v));let D=.5-y*y-b*b;return D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[w],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,ee,C;g>=_?_>=v?(y=1,b=0,x=0,S=1,ee=1,C=0):g>=v?(y=1,b=0,x=0,S=1,ee=0,C=1):(y=0,b=0,x=1,S=1,ee=0,C=1):_<v?(y=0,b=0,x=1,S=0,ee=1,C=1):g<v?(y=0,b=1,x=0,S=0,ee=1,C=1):(y=0,b=1,x=0,S=1,ee=1,C=0);let w=g-y+d,T=_-b+d,E=v-x+d,D=g-S+2*d,te=_-ee+2*d,ne=v-C+2*d,O=g-1+3*d,re=_-1+3*d,ie=v-1+3*d,k=c&255,A=l&255,j=u&255,ae=this.perm[k+this.perm[A+this.perm[j]]]%12,oe=this.perm[k+y+this.perm[A+b+this.perm[j+x]]]%12,M=this.perm[k+S+this.perm[A+ee+this.perm[j+C]]]%12,se=this.perm[k+1+this.perm[A+1+this.perm[j+1]]]%12,ce=.6-g*g-_*_-v*v;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[ae],g,_,v));let le=.6-w*w-T*T-E*E;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[oe],w,T,E));let ue=.6-D*D-te*te-ne*ne;ue<0?a=0:(ue*=ue,a=ue*ue*this._dot3(this.grad3[M],D,te,ne));let N=.6-O*O-re*re-ie*ie;return N<0?o=0:(N*=N,o=N*N*this._dot3(this.grad3[se],O,re,ie)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,ee=v-y,C=e-b,w=t-x,T=n-S,E=r-ee,D=C>w?32:0,te=C>T?16:0,ne=w>T?8:0,O=C>E?4:0,re=w>E?2:0,ie=+(T>E),k=D+te+ne+O+re+ie,A=+(a[k][0]>=3),j=+(a[k][1]>=3),ae=+(a[k][2]>=3),oe=+(a[k][3]>=3),M=+(a[k][0]>=2),se=+(a[k][1]>=2),ce=+(a[k][2]>=2),le=+(a[k][3]>=2),ue=+(a[k][0]>=1),N=+(a[k][1]>=1),de=+(a[k][2]>=1),fe=+(a[k][3]>=1),pe=C-A+c,P=w-j+c,me=T-ae+c,he=E-oe+c,ge=C-M+2*c,_e=w-se+2*c,ve=T-ce+2*c,ye=E-le+2*c,be=C-ue+3*c,xe=w-N+3*c,F=T-de+3*c,Se=E-fe+3*c,Ce=C-1+4*c,I=w-1+4*c,we=T-1+4*c,L=E-1+4*c,Te=h&255,Ee=g&255,De=_&255,Oe=v&255,ke=o[Te+o[Ee+o[De+o[Oe]]]]%32,Ae=o[Te+A+o[Ee+j+o[De+ae+o[Oe+oe]]]]%32,je=o[Te+M+o[Ee+se+o[De+ce+o[Oe+le]]]]%32,Me=o[Te+ue+o[Ee+N+o[De+de+o[Oe+fe]]]]%32,Ne=o[Te+1+o[Ee+1+o[De+1+o[Oe+1]]]]%32,R=.6-C*C-w*w-T*T-E*E;R<0?l=0:(R*=R,l=R*R*this._dot4(i[ke],C,w,T,E));let z=.6-pe*pe-P*P-me*me-he*he;z<0?u=0:(z*=z,u=z*z*this._dot4(i[Ae],pe,P,me,he));let Pe=.6-ge*ge-_e*_e-ve*ve-ye*ye;Pe<0?d=0:(Pe*=Pe,d=Pe*Pe*this._dot4(i[je],ge,_e,ve,ye));let Fe=.6-be*be-xe*xe-F*F-Se*Se;Fe<0?f=0:(Fe*=Fe,f=Fe*Fe*this._dot4(i[Me],be,xe,F,Se));let B=.6-Ce*Ce-I*I-we*we-L*L;return B<0?p=0:(B*=B,p=B*B*this._dot4(i[Ne],Ce,I,we,L)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},je=class e extends ge{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Te(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ne(this.width,this.height,{type:N,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new _({defines:Object.assign({},I.defines),uniforms:T.clone(I.uniforms),vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new c,this.normalMaterial.blending=0,this.pdMaterial=new _({defines:Object.assign({},De.defines),uniforms:T.clone(De.uniforms),vertexShader:De.vertexShader,fragmentShader:De.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new _({defines:Object.assign({},we.defines),uniforms:T.clone(we.uniforms),vertexShader:we.vertexShader,fragmentShader:we.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _({uniforms:T.clone(he.uniforms),vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new _({uniforms:T.clone(L.uniforms),vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new ye(null),this._originalClearColor=new te,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new C;e.format=O,e.type=A,this.normalRenderTarget=new ne(this.width,this.height,{minFilter:r,magFilter:r,type:N,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Oe(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ae,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new j(r,e,e,p,v);return i.wrapS=ae,i.wrapT=ae,i.needsUpdate=!0,i}};je.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Me={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ne=class extends ge{constructor(){super(),this.isOutputPass=!0,this.uniforms=T.clone(Me.uniforms),this.material=new h({name:Me.name,uniforms:this.uniforms,vertexShader:Me.vertexShader,fragmentShader:Me.fragmentShader}),this._fsQuad=new ye(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},R=x,z=36,Pe=z/2,Fe=-8,B=1.75,Ie=3.9,Le=4.65,Re=-1.1,ze=18.42,Be=1.65,Ve=`"Fraunces", Georgia, serif`,V=`"DM Sans", system-ui, sans-serif`,He=`"DM Mono", ui-monospace, monospace`,H=`#14213D`,Ue=`#FBF6EA`,U=(e,t={})=>new l({color:e,roughness:.85,...t}),We=(e,t,n)=>Math.min(n,Math.max(t,e)),Ge=e=>e*e*(3-2*e),Ke=(e,t,n)=>new te(e).lerp(new te(t),n);function W(t,n,r,i,a,o=0,s=0,c=0,l=0){let u=l>0?new me(n,r,i,3,Math.min(l,n/2-.001,r/2-.001,i/2-.001)):new w(n,r,i),d=new e(u,a);return d.position.set(o,s,c),d.castShadow=!0,d.receiveShadow=!0,t.add(d),d}function qe(e,t,n,r,i,a,o,s,c,l){let u=[,,,,,,].fill(i);return u[a]=o,W(e,t,n,r,u,s,c,l)}function G(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new M(r);return i.colorSpace=a,i.anisotropy=8,i}function K(n,r,i,a,o,s,c,l=0){let u=new e(new t(r,i),new E({map:a}));return u.position.set(o,s,c),u.rotation.y=l,n.add(u),u}function Je(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Ye(e,t,n,r,i,a,o=7){let s=Je(o),c=G(512,512,i=>{i.fillStyle=t,i.fillRect(0,0,512,512);let a=512/n;for(let t=0;t<n;t++)for(let o=0;o<n;o++)i.fillStyle=`#`+Ke(e,s()>.5?`#ffffff`:`#000000`,s()*r).getHexString(),i.beginPath(),i.roundRect(o*a+2,t*a+2,a-4,a-4,5),i.fill()});return c.wrapS=c.wrapT=ae,c.repeat.set(i,a),c}function Xe(e,t,n,r){let i=[],a=``;for(let r of String(t).split(/\s+/)){let t=a?a+` `+r:r;e.measureText(t).width>n&&a?(i.push(a),a=r):a=t}return a&&i.push(a),i.length>r&&(i.length=r,i[r-1]=i[r-1].replace(/[\s,.;:]+$/,``)+`…`),i}function Ze(e,t){`letterSpacing`in e&&(e.letterSpacing=t+`px`)}function Qe(e,t,n,r,i,a){e.fillStyle=Ue,e.fillRect(0,0,t,n);let o=Math.round(n*.44);e.fillStyle=r.color,e.fillRect(0,0,t,o),e.save(),e.beginPath(),e.rect(0,0,t,o),e.clip(),e.strokeStyle=r.text,e.globalAlpha=.13,e.lineWidth=14;for(let n=70;n<620;n+=58)e.beginPath(),e.arc(t+10,o+30,n,0,Math.PI*2),e.stroke();e.globalAlpha=.95,e.fillStyle=r.text,e.font=`600 190px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(String(a+1).padStart(2,`0`),34,o-28),e.restore(),e.fillStyle=r.text,e.font=`500 21px ${He}`,Ze(e,3),e.fillText((i.eyebrow||``).toUpperCase(),38,56),Ze(e,0),e.fillStyle=H;let s=62,c,l=()=>c.some(n=>e.measureText(n).width>t-70);do s-=4,e.font=`600 ${s}px ${Ve}`,c=Xe(e,i.title,t-76,9);while((c.length>3||l())&&s>28);let u=o+34+s;for(let t of c.slice(0,3))e.fillText(t,38,u),u+=(s+4)*1.12;let d=i.sub||i.teaser||(i.meta||[]).join(` · `);if(d){e.fillStyle=`#5b6275`,e.font=`500 24px ${V}`,u+=4;for(let r of Xe(e,d,t-76,2)){if(u>n-108)break;e.fillText(r,38,u),u+=32}}e.fillStyle=H,e.fillRect(38,n-86,t-76,2),e.font=`500 19px ${He}`,Ze(e,2),e.fillText(`READ MORE`,38,n-44),e.textAlign=`right`,e.fillText(`→`,t-38,n-44),e.textAlign=`left`,Ze(e,0)}function $e(e,t,n,r){e.fillStyle=Ue,e.beginPath(),e.roundRect(0,0,t,n,n/2),e.fill(),e.fillStyle=r.color,e.beginPath(),e.arc(n/2,n/2,n*.3,0,7),e.fill(),e.fillStyle=H,e.textBaseline=`middle`,e.textAlign=`center`;let i=76;do e.font=`600 ${i}px ${Ve}`,i-=4;while(e.measureText(r.name).width>t-n*2&&i>30);e.fillText(r.name,t/2+n*.15,n/2+4)}function et(e,t,n,r,i){e.fillStyle=`#171c2b`,e.fillRect(0,0,t,n),e.textBaseline=`middle`,e.fillStyle=`#fff`,e.font=`600 58px ${V}`,e.fillText(`←  Exit`,48,n/2+3),e.textAlign=`center`,e.font=`500 34px ${He}`,Ze(e,5),e.fillStyle=`#f5b301`,e.fillText(`PLATFORM 1`,t/2,n/2+3),Ze(e,0),e.textAlign=`right`,e.fillStyle=`#fff`,e.font=`600 58px ${V}`,e.fillText(i.name+`  →`,t-48,n/2+3);let a=e.measureText(i.name+`  →`).width;e.fillStyle=i.color,e.beginPath(),e.arc(t-48-a-44,n/2,20,0,7),e.fill()}function tt(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.font=`500 44px ${He}`,e.fillText(`1  `+r.name.toUpperCase(),30,n*.32),e.textAlign=`right`,e.fillText(`2 MIN`,t-30,n*.32),e.textAlign=`left`,e.fillStyle=`#7a5a10`,e.font=`500 30px ${He}`,e.fillText(`KAVISH MISTRY LINE · ALL STOPS`,30,n*.74),e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function nt(e,t,n,r,i){e.fillStyle=Ue,e.fillRect(0,0,t,n),e.fillStyle=H,e.font=`600 64px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(`Kavish Mistry Line`,60,110),e.font=`500 24px ${He}`,Ze(e,4),e.fillStyle=`#5b6275`,e.fillText(`SIX STOPS · ONE PERSON`,62,152),Ze(e,0);let a=n*.62,o=t-110;e.strokeStyle=H,e.lineWidth=14,e.lineCap=`round`,e.beginPath(),e.moveTo(110,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=110+(o-110)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?30:22,0,7),e.fill(),e.strokeStyle=Ue,e.lineWidth=6,e.stroke(),e.fillStyle=H,e.textAlign=`center`,e.font=`${t===i?700:500} 26px ${V}`,e.fillText(t.name,s,a+74)}),e.textAlign=`left`}function rt(e,t,n,r){e.fillStyle=`#eef3f6`,e.fillRect(0,0,t,n),e.fillStyle=r,e.fillRect(0,0,t,54),e.fillStyle=`#fff`,e.font=`700 30px ${V}`,e.textBaseline=`middle`,e.fillText(`DRINKS`,20,29);let i=[`#e4572e`,`#f5b301`,`#2f8f8a`,`#3b6fd4`,`#8c4bb8`,`#1b9a59`];for(let n=0;n<4;n++){e.fillStyle=`#cfd8de`,e.fillRect(12,150+n*104,t-24,6);for(let t=0;t<5;t++)e.fillStyle=i[(n*2+t)%i.length],e.beginPath(),e.roundRect(22+t*44,78+n*104,30,72,9),e.fill(),e.fillStyle=`rgba(255,255,255,.35)`,e.fillRect(27+t*44,86+n*104,6,50)}}function it(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${Math.round(n*.3)}px ${V}`,e.fillText(r,t/2,n*.4),e.font=`500 ${Math.round(n*.13)}px ${He}`,e.fillText(i,t/2,n*.74)}function at(e,t){let n=new Date,r=t/2;e.fillStyle=Ue,e.beginPath(),e.arc(r,r,r,0,7),e.fill(),e.strokeStyle=H,e.lineCap=`round`;for(let t=0;t<12;t++){let n=t*Math.PI/6;e.lineWidth=t%3?5:10,e.beginPath(),e.moveTo(r+Math.sin(n)*r*.74,r-Math.cos(n)*r*.74),e.lineTo(r+Math.sin(n)*r*.86,r-Math.cos(n)*r*.86),e.stroke()}let i=(t,n,i,a)=>{e.strokeStyle=a,e.lineWidth=i,e.beginPath(),e.moveTo(r,r),e.lineTo(r+Math.sin(t)*n,r-Math.cos(t)*n),e.stroke()};i((n.getHours()%12+n.getMinutes()/60)*(Math.PI/6),r*.48,14,H),i(n.getMinutes()*(Math.PI/30),r*.7,9,H),e.fillStyle=`#dd3b30`,e.beginPath(),e.arc(r,r,12,0,7),e.fill()}function ot(e,t,n){e.fillStyle=`#17181d`,e.fillRect(0,0,t,n),e.fillStyle=`#1f2128`,e.fillRect(0,n*.72,t,n*.28),e.fillStyle=`#262933`,e.fillRect(0,0,26,n),e.fillRect(t/2,0,14,n),e.fillStyle=`#0d0e12`;for(let r of[.6,.63,.66])e.fillRect(0,n*r,t,5);e.fillStyle=`#c8a24a`,e.fillRect(0,n*.715,t,4);for(let r of[t*.25,t*.75]){let t=e.createRadialGradient(r,n*.5,4,r,n*.5,150);t.addColorStop(0,`rgba(255,226,170,.75)`),t.addColorStop(1,`rgba(255,226,170,0)`),e.fillStyle=t,e.fillRect(r-150,n*.5-150,300,300),e.fillStyle=`#fff3d6`,e.fillRect(r-34,n*.5-7,68,14)}}function st(e,t,n,r){e.fillStyle=r.bg,e.fillRect(0,0,t,n),e.fillStyle=r.fg,e.textBaseline=`middle`,e.font=`600 ${Math.round(n*.5)}px ${Ve}`,e.fillText(r.title,n*.4,n*.52),r.sub&&t>700&&(e.textAlign=`right`,e.font=`500 ${Math.round(n*.24)}px ${He}`,Ze(e,2),e.fillText(r.sub.toUpperCase(),t-n*.4,n*.54),Ze(e,0),e.textAlign=`left`)}function ct(e,t,n,r,i){e.fillStyle=Ue,e.fillRect(0,0,t,n);let a=n*.4,o=t-90;e.strokeStyle=H,e.lineWidth=10,e.lineCap=`round`,e.beginPath(),e.moveTo(90,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=90+(o-90)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?26:17,0,7),e.fill(),e.strokeStyle=t===i?H:Ue,e.lineWidth=5,e.stroke(),e.fillStyle=H,e.textAlign=`center`,e.font=`${t===i?700:500} 30px ${V}`,e.fillText(t.name,s,a+78)}),e.textAlign=`left`}function lt(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.textAlign=`center`;let i=n*.56;do e.font=`500 ${i}px ${He}`,i-=3;while(e.measureText(r).width>t-30&&i>12);e.fillText(r,t/2,n/2+2),e.textAlign=`left`,e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function ut(r,{stations:a,onPick:s,onMode:c,onBoard:p,onExit:h,lite:_=!1}){let v=new re({canvas:r,antialias:!0,powerPreference:`high-performance`}),x=1.5;v.setPixelRatio(Math.min(window.devicePixelRatio||1,x)),v.shadowMap.enabled=!0,v.shadowMap.type=1,v.toneMapping=7;let C=[new fe(new R(-1,0,0),ze),new fe(new R(1,0,0),ze)];v.clippingPlanes=C;let T=new g;T.background=new te(`#efe6d3`);let O=new d(26,1,.2,400),ie=new f(`#fff8ec`,`#b7a48c`,1.25);T.add(ie);let k=new ee(`#fff0da`,2.3);k.position.set(-14,26,16),k.target.position.set(0,0,-2),k.castShadow=!0,k.shadow.mapSize.set(_?1024:2048,_?1024:2048),Object.assign(k.shadow.camera,{left:-26,right:26,top:18,bottom:-18,near:1,far:80}),k.shadow.bias=-4e-4,k.shadow.normalBias=.04,k.shadow.radius=5,T.add(k,k.target);let A={main:U(`#2B3A67`),dark:U(`#1c2644`),glow:new E({color:`#2B3A67`})},j={cream:U(`#f2ead9`),white:U(`#fbf8f1`),stone:U(`#d9cfbd`),slab:U(`#2c3040`),dark:U(`#272b38`),metal:U(`#8d95a3`,{roughness:.4,metalness:.6}),steel:U(`#c9ced6`,{roughness:.35,metalness:.5}),teal:U(`#2f8f8a`),tealDark:U(`#226a66`),yellow:U(`#f5b301`),black:U(`#0c0d12`),glass:U(`#22344c`,{roughness:.15,metalness:.3,emissive:`#8fc4ff`,emissiveIntensity:.06}),train:U(`#f4f0e7`,{roughness:.5}),door:U(`#dfd9cc`,{roughness:.5}),orange:U(`#d9803c`),leafA:U(`#3f9b5c`,{flatShading:!0}),leafB:U(`#57b36b`,{flatShading:!0}),pot:U(`#e9e2d2`),light:new E({color:`#fff6e0`})},M=e=>new te(e),ce=M(`#fff8ec`),de=M(`#7f95d8`),pe=M(`#b7a48c`),P=M(`#2a2f4a`),me=M(`#fff0da`),he=M(`#9fb6ff`),ge=M(`#8fc4ff`),_e=M(`#ffd27a`),ve=M(`#efe6d3`),ye=M(`#0c1226`),be=!1,xe=0,F=new y;T.add(F);let I=new y;F.add(I);let we=[],L=(e,t,n,r)=>we.push([e-n/2-.3,e+n/2+.3,t-r/2-.3,t+r/2+.3]),Te=new e(new t(240,240),new u({opacity:.16}));Te.rotation.x=-Math.PI/2,Te.position.y=-2.31,Te.receiveShadow=!0,F.add(Te);let Ee=U(`#fff`,{map:Ye(`#55504a`,`#4a4640`,16,.25,12,2,3)});qe(F,36.8,1.2,13.1,j.slab,2,Ee,0,-1.7000000000000002,-4.1/2);let De=U(`#fff`,{map:Ye(`#e9dfca`,`#cbbfa6`,4,.07,z/4,2)});qe(F,z,1.1,8,j.stone,2,De,0,Re/2,Fe/2),W(F,z,.03,.42,j.yellow,0,.012,-.95),W(F,z,.03,.14,j.white,0,.012,-.12),W(F,z,.16,.06,A.main,0,-.2,.03);let Oe=new ue(new w(.24,.12,2.5),U(`#3b352f`),52),ke=new D;for(let e=0;e<52;e++)ke.setPosition(-17.65+e*.69,-1.04,B),Oe.setMatrixAt(e,ke);Oe.receiveShadow=!0,F.add(Oe);for(let e of[-1,1])W(F,36.8,.14,.09,j.metal,0,-.9100000000000001,B+e*.75);let Ae=U(`#fff`,{map:Ye(`#f4eddc`,`#d8cdb6`,4,.045,z/1.6,3.3,11)}),Me=5.75,Ve=3.5500000000000003/2;qe(F,36.8,Me,.4,j.cream,4,Ae,0,Ve,-8.2),W(F,z,.36,.05,A.main,0,3.92,-7.975),W(F,z,.5,.06,A.dark,0,.25,-7.97);let V=[-1,1].map(e=>{let t=new y;F.add(t);let n=e*18.2;return W(t,.4,Me,8.2,j.cream,n,Ve,Fe/2-.1),W(t,.4,1.1500000000000004,4.3,j.cream,n,8.15/2,2.15),W(t,.4,Me,.4,j.cream,n,Ve,4.1),t.userData.mouth=W(t,.08,4.6,Ie,j.black,n+e*.12,2.4/2,Ie/2),W(t,.05,.36,8,A.main,n-e*.21,3.92,Fe/2),t}),He=U(`#fff`,{map:Ye(`#4f6a72`,`#3f575e`,4,.06,z/1.6,3.6,5)});qe(I,36.8,Me,.4,j.dark,5,He,0,Ve,4.1),W(I,36.8,.3,11.9+.8,U(`#fbf6ea`,{emissive:`#fff1dc`,emissiveIntensity:.42}),0,4.800000000000001,-4.1/2).castShadow=!1;let H=[-13,-4.5,4.5,13].map(e=>{let t=new m(`#ffe2b8`,0,18,1.7);return t.position.set(e,3.9,-1.6),F.add(t),t});for(let e=-15;e<=15;e+=5)for(let t of[-2.2,-6])W(I,3.2,.06,.45,j.light,e,4.62,t).castShadow=!1;let Ue=[-10,10].map(e=>(W(I,7.3,2.5,.1,j.black,e,2.3,3.85),K(I,7,2.2,null,e,2.3,3.79,Math.PI)));for(let e of[-12,-4,4,12])W(F,.5,Le,.5,j.white,e,Le/2,-3.2,.07),W(F,.56,.3,.56,A.main,e,1.35,-3.2,.05),W(F,.66,.16,.66,j.stone,e,.08,-3.2,.04),L(e,-3.2,.5,.5);W(F,z,.22,.26,j.white,0,4.2,-3.2);for(let e of[-16,-8,0,8,16])W(F,2.2,.05,.16,j.light,e,4.07,-3.2).castShadow=!1;let Je=(e,t)=>{for(let n of[-1,1])W(F,.04,.5,.04,j.metal,e+n*(t/2-.2),3.86,-3.2)},Xe=[];for(let e of[-8,8])Je(e,3.4),W(F,3.4,.56,.12,j.dark,e,3.34,-3.2,.04),Xe.push(K(F,3.3,.47,null,e,3.34,-3.135),K(F,3.3,.47,null,e,3.34,-3.265,Math.PI));Je(2.6,2.4),W(F,2.4,.66,.14,j.black,2.6,3.3,-3.2,.04);let Ze=[K(F,2.28,.54,null,2.6,3.3,-3.125),K(F,2.28,.54,null,2.6,3.3,-3.275,Math.PI)];W(F,.05,.42,.05,j.metal,0,3.9,-3.2);let ut=new e(new S(.46,.46,.16,40),j.dark);ut.rotation.x=Math.PI/2,ut.position.set(0,3.28,-3.2),ut.castShadow=!0,F.add(ut);let dt=G(256,256,e=>at(e,256));for(let t of[-1,1]){let n=new e(new b(.41,40),new E({map:dt}));n.position.set(0,3.28,-3.2+t*.085),t<0&&(n.rotation.y=Math.PI),F.add(n)}let ft=setInterval(()=>{at(dt.image.getContext(`2d`),256),dt.needsUpdate=!0},2e4);for(let e of[-8,8]){let t=new y;t.position.set(e,0,-3.2),F.add(t),W(t,2.7,.07,.1,j.dark,0,.4,0);for(let e of[-1,1])W(t,.08,.4,.5,j.dark,e*1.15,.2,0,.02),W(t,.3,.04,.6,j.dark,e*1.15,.02,0);for(let e=0;e<4;e++){let n=(e-1.5)*.66;W(t,.58,.09,.52,j.teal,n,.48,.02,.04);let r=W(t,.58,.5,.08,j.teal,n,.82,-.25,.04);r.rotation.x=-.12}L(e,-3.2,2.7,.6)}let pt=new n(1,1),mt=(t,n)=>{W(F,.9,.55,.9,j.pot,t,.275,n,.08),W(F,.74,.04,.74,U(`#4a3b2e`),t,.55,n),[[0,.95,0,.48,j.leafA],[.22,.8,.12,.34,j.leafB],[-.2,.84,-.1,.36,j.leafB],[.02,1.28,.03,.3,j.leafB]].forEach(([r,i,a,o,s])=>{let c=new e(pt,s);c.position.set(t+r,i,n+a),c.scale.setScalar(o),c.rotation.set(r*9,i*5,a*7),c.castShadow=!0,F.add(c)}),L(t,n,.9,.9)};[[-10.4,-3.2],[-5.6,-3.2],[5.6,-3.2],[10.4,-3.2],[-17.2,-1.9],[13.3,-7.3]].forEach(([e,t])=>mt(e,t)),[[`#dd3b30`,-16.4],[`#2b6fd4`,-15.2]].forEach(([e,t])=>{W(F,1.05,2.05,.8,U(e),t,1.025,-7.58,.06),K(F,.86,1.5,G(256,512,(t,n,r)=>rt(t,n,r,e)),t,1.2,-7.17),W(F,.7,.2,.04,j.black,t,.27,-7.17)}),L(-15.8,-7.58,2.3,.8);let ht=new e(new S(.26,.22,.75,24),j.dark);ht.position.set(-14.1,.375,-7.6),ht.castShadow=!0,F.add(ht),W(F,.56,.08,.56,A.main,-14.1,.72,-7.6,.03);for(let e of[11.1,12.2]){W(F,.9,1.75,.6,j.tealDark,e,.875,-7.68,.06);let t=K(F,.62,.46,G(256,192,(e,t,n)=>it(e,t,n,`TICKETS`,`TAP TO START`,`#2b6fd4`)),e,1.3,-7.36);t.rotation.x=-.18,W(F,.62,.3,.04,j.black,e,.75,-7.37)}L(11.65,-7.68,2,.6);let gt=-6.8,_t=2.4;for(let e=0;e<8;e++)W(F,.42,(e+1)*.3,_t,j.stone,14.6+e*.4,(e+1)*.15,gt);W(F,.39999999999999947,2.4,_t,j.stone,35.6/2,1.2,gt);for(let e=0;e<8;e++)W(F,.06,.03,_t,j.yellow,14.43+e*.4,(e+1)*.3+.01,gt);let vt=W(F,4.3,.95,.09,U(`#bfd6da`,{roughness:.2,transparent:!0,opacity:.55}),16.15,1.72,-5.55);vt.rotation.z=Math.atan2(2.4,3.2),vt.castShadow=!1;let yt=W(F,4.4,.07,.11,j.steel,15.85,2.12,-5.55);yt.rotation.z=Math.atan2(2.4,3.2),W(F,.06,2.15,1.7,j.black,17.98,3.5,gt),K(F,1.5,.42,G(384,108,(e,t,n)=>it(e,t,n,`EXIT  ↗`,``,`#1b9a59`)),14.38,3.1,gt,-Math.PI/2),W(F,.1,.5,1.6,j.dark,14.44,3.1,gt),W(F,.06,.9,.06,j.metal,14.44,3.8,gt),we.push([14.1,Pe,Fe,-5.6+.4]);let bt=[-12.5,0,12.5].map(e=>K(F,3.4,.3,null,e,3.92,-7.944));bt.forEach(e=>{e.material.transparent=!0});let xt=new y;F.add(xt);let St=[],Ct=new y;Ct.position.set(0,0,B),F.add(Ct);let wt=[],Tt=new S(.36,.36,.14,20);[-1,1].forEach(t=>{let n=new y;n.position.x=t*8.75,Ct.add(n),W(n,17,2.95,2.9,j.train,0,1.6,0,.32),W(n,16.3,.6,2.6,j.dark,0,-.15,0,.05),W(n,17.03,.26,2.93,A.main,0,.62,0,.1),W(n,16.2,.07,2.93,A.main,0,2.84,0);for(let t of[-5.6,5.6]){W(n,2.7,.45,2.1,j.black,t,-.6,0,.05);for(let r of[-.85,.85])for(let i of[-.82,.82]){let a=new e(Tt,j.metal);a.rotation.x=Math.PI/2,a.position.set(t+r,-.58,i),n.add(a)}}for(let e of[-4,4])W(n,3.2,.22,1.7,j.steel,e,3.14,0,.06);for(let e of[-1,1]){let t=e*1.46;for(let[e,r]of[[-7.45,1.3],[-2.8,3.3],[2.8,3.3],[7.45,1.3]])W(n,r,1.02,.05,j.glass,e,1.86,t,.02).castShadow=!1;for(let t of[-5.6,0,5.6]){W(n,1.5,2.1,.03,j.orange,t,1.2,e*1.452).castShadow=!1;for(let r of[-1,1]){let i=new y;i.position.set(t+r*.375,1.2,e*1.475),n.add(i),W(i,.75,2.1,.05,j.door,0,0,0,.02).castShadow=!1,W(i,.46,.95,.06,j.glass,0,.38,0,.02).castShadow=!1,wt.push({leaf:i,x:t+r*.375,dir:r})}}}W(n,.05,1.15,2.2,j.glass,t*8.5,1.95,0,.02);for(let e of[-.95,.95])W(n,.06,.16,.42,j.light,t*8.5,.95,e,.02);W(n,.06,.3,1.5,j.black,t*8.5,2.72,0)}),W(Ct,.6,2.4,2.2,j.black,0,1.45,0);let Et=13,Dt=new y;Dt.visible=!1,F.add(Dt);let Ot=G(1024,512,ot);Ot.wrapS=ae,Ot.repeat.set(30,1);let kt=new E({map:Ot}),At=new E({color:`#121318`});for(let n of[-1,1]){let r=n*138.4,i=new e(new t(240,7.1),kt);i.position.set(r,2.45,-.15),Dt.add(i);let a=new e(new t(240,7.1),kt);a.position.set(r,2.45,Ie),a.rotation.y=Math.PI,Dt.add(a);let o=new e(new t(240,4.05),At);o.rotation.x=-Math.PI/2,o.position.set(r,Re,3.75/2),Dt.add(o)}let q=new y;q.position.set(0,0,B),q.visible=!1,T.add(q);let J={wall:U(`#f5f1e7`),floor:U(`#cdc2ad`),seat:U(`#ea7a2a`,{roughness:.95}),base:U(`#8d8881`),steel:U(`#cfd4db`,{roughness:.3,metalness:.6}),strap:U(`#2b6fd4`,{roughness:.5}),belt:U(`#e3e6ec`),door:U(`#d9dcdf`,{roughness:.45}),dark:U(`#30343f`),glass:new l({color:`#bfe0ee`,transparent:!0,opacity:.13,roughness:.1,depthWrite:!1})},Y=(...e)=>{let t=W(q,...e);return t.castShadow=!1,t},jt=1.34,Mt=8.3;Y(Mt*2,.1,jt*2,J.floor,0,.06999999999999999,0),Y(Mt*2,.1,2.8800000000000003,J.wall,0,2.5999999999999996,0),Y(Mt*2-1,.02,.3,J.dark,0,2.542,0);for(let e of[-.55,.55])for(let t=-6.6;t<=6.61;t+=3.3)Y(2.5,.03,.2,j.light,t,2.536,e);let Nt=[-5.5,0,5.5].map(e=>{let t=new m(`#fff1dc`,9,8,1.8);return t.position.set(e,2.25,0),q.add(t),t}),Pt=G(640,100,(e,t,n)=>lt(e,t,n,``)),Ft=e=>{lt(Pt.image.getContext(`2d`),640,100,e),Pt.needsUpdate=!0};for(let e of[-1,1])Y(.1,2.4299999999999997,jt*2,J.wall,e*Mt,2.67/2,0),Y(.04,1.95,.9,J.door,e*8.24,1.095,0),Y(.05,.8,.5,j.glass,e*8.23,1.55,0),Y(.05,.26,1.5,j.black,e*8.24,2.3,0),K(q,1.4,.2,Pt,e*8.21,2.3,0,-e*Math.PI/2);let It=[{bg:`#1b9a59`,fg:`#fff`,title:`DealPulse`,sub:`14+ publications · one daily deal feed`},{bg:`#14213d`,fg:`#f5b301`,title:`Mind the gap`,sub:`between engineering and finance`},{bg:`#e89b00`,fg:`#14213d`,title:`Black belt`,sub:`12+ years · 60+ career medals`},{bg:`#0b57b7`,fg:`#fff`,title:`CAD portfolio`,sub:`Parts and assemblies in Fusion 360`}],Lt=It.map(e=>G(1500,120,(t,n,r)=>st(t,n,r,e))),Rt=It.map(e=>G(520,120,(t,n,r)=>st(t,n,r,e))),zt=new S(.02,.02,2.4299999999999997,10),Bt=[[-8.2,-6.35],[-4.85,-.75],[.75,4.85],[6.35,8.2]],Vt=[-5.6,0,5.6],Ht=[],Ut=[],Wt=[],Gt=0;for(let t of[-1,1]){let n=t*jt,r=t>0?Math.PI:0;Y(Mt*2,.4099999999999997,.1,J.wall,0,4.6899999999999995/2,n);for(let[i,a]of Bt){let o=a-i,s=(i+a)/2,c=o>2;Y(o,.98,.1,J.wall,s,.61,n);for(let e of[i+.11,a-.11])Y(.22,1.06,.1,J.wall,e,1.62,n);Y(o-.44,1.04,.02,J.glass,s,1.62,n);let l=Math.max(1,Math.round((o-.3)/.52)),u=(o-.3)/l;Y(o-.3,.36,.46,J.base,s,.3,t*1.04);for(let e=0;e<l;e++){let n=i+.15+u*(e+.5);Y(u-.03,.12,.5,J.seat,n,.54,t*1.03,.04),Y(u-.03,.46,.1,J.seat,n,.88,t*1.24,.04)}for(let n of[i+.06,a-.06]){if(Math.abs(n)>8)continue;Y(.04,.78,.56,J.steel,n,.74,t*1.03);let r=new e(zt,J.steel);r.position.set(n,2.67/2,t*.7400000000000001),q.add(r)}Y(o-.3,.03,.3,J.steel,s,2.1,t*1.1400000000000001),K(q,o-.5,.28,(c?Lt:Rt)[Gt++%4],s,2.35,n-t*.06,r),Y(o-.2,.03,.03,J.steel,s,2.24,t*.62);for(let e=i+.3;e<a-.2;e+=.46)Wt.push([e,t])}for(let e of Vt){Y(1.5,.012,.26,j.yellow,e,.126,t*1.1900000000000002);let i=K(q,1.44,.27,null,e,2.35,n-t*.06,r);Ut.push(i);for(let r of[-1,1]){let i=new y;i.position.set(e+r*.375,.12,n),q.add(i);let a=(e,t,n,r,a,o)=>{W(i,e,t,n,r,a,o,0).castShadow=!1};a(.75,1.02,.06,J.door,0,.51),a(.75,.14,.06,J.door,0,1.96),a(.08,.87,.06,J.door,-.335,1.455),a(.08,.87,.06,J.door,.335,1.455),a(.6,.87,.02,J.glass,0,1.455),t<0&&Ht.push({leaf:i,x:e+r*.375,dir:r})}}}let Kt=[-1,1].map(e=>{let t=new y;t.position.set(0,2.24,e*.62),q.add(t);let n=Wt.filter(t=>t[1]===e),r=new ue(new w(.035,.2,.012),J.belt,n.length),i=new oe(.062,.013,8,20);i.rotateY(Math.PI/2);let a=new ue(i,J.strap,n.length);return n.forEach(([e],t)=>{ke.makeTranslation(e,-.1,0),r.setMatrixAt(t,ke),ke.makeTranslation(e,-.26,0),a.setMatrixAt(t,ke)}),t.add(r,a),t}),qt=new E({visible:!1,side:2}),Jt=Vt.map(n=>{let r=new e(new t(1.5,2),qt);return r.position.set(n,1.12,-1.34),q.add(r),r}),X=null,Yt=1,Xt=0,Zt=0,Qt=[];function $t(e){let t=a[(a.indexOf(e)+1)%a.length];A.main.color.set(e.color),A.glow.color.set(e.color),A.dark.color.copy(Ke(e.color,`#0a0d18`,.45)),ve.copy(Ke(`#f7edd8`,e.color,.08)),ye.copy(Ke(`#0c1226`,e.color,.1)),Qt.forEach(e=>e.dispose()),Qt=[];let n=e=>(Qt.push(e),e),r=n(G(1024,96,(t,n,r)=>$e(t,n,r,e)));bt.forEach(e=>{e.material.map=r,e.material.needsUpdate=!0});let i=n(G(1408,200,(n,r,i)=>et(n,r,i,e,t)));Xe.forEach(e=>{e.material.map=i,e.material.needsUpdate=!0});let o=n(G(768,180,(e,n,r)=>tt(e,n,r,t)));Ze.forEach(e=>{e.material.map=o,e.material.needsUpdate=!0});let s=n(G(1400,440,(t,n,r)=>nt(t,n,r,a,e)));Ue.forEach(e=>{e.material.map=s,e.material.needsUpdate=!0});let c=n(G(1400,262,(t,n,r)=>ct(t,n,r,a,e)));Ut.forEach(e=>{e.material.map=c,e.material.needsUpdate=!0}),Ft(`THIS STOP  `+e.name.toUpperCase()),xt.clear(),St=[];let l=e.exhibits.length;e.exhibits.forEach((t,r)=>{let i=(r-(l-1)/2)*3.3,a=new y;a.position.set(i,2.05,-7.93),xt.add(a),W(a,2.3,3.06,.14,j.dark,0,0,0,.05);let o=K(a,2.14,2.9,n(G(512,698,(n,i,a)=>Qe(n,i,a,e,t,r))),0,0,.075);o.userData.id=t.id,W(a,2.5,.07,.3,j.steel,0,1.66,.1,.03),St.push({id:t.id,mesh:o,frame:a,x:i,hover:0})})}let Z={mode:`overview`,az:-.5,azT:-.5,zoom:1,zoomT:1,intro:1,introT:1,pos:new R(-2,Be,-1.5),yaw:-.45,pitch:0,walkTo:null,lookTo:null,trans:null,bob:0,keys:{}},Q={pos:new R,quat:new i,fov:26},en=new le(0,0,0,`YXZ`),tn=new D,nn=new R,rn=new R(0,1,0),an=1,on=1;function sn(){if(Z.mode===`overview`){let e=.56,t=an/on,n=60/Math.min(1,t/1.55)*Z.zoom*(1+.3*Z.intro),r=t>1.15?Z.intro*9.5:0;nn.set(-Math.cos(Z.az)*r,.9-(t>1.15?0:Z.intro*n*.14),-2.5+Math.sin(Z.az)*r),Q.pos.set(nn.x+n*Math.sin(Z.az)*Math.cos(e),nn.y+n*Math.sin(e),nn.z+n*Math.cos(Z.az)*Math.cos(e)),Q.quat.setFromRotationMatrix(tn.lookAt(Q.pos,nn,rn)),Q.fov=26}else{let e=Z.mode===`car`,t=e?Xt:0;Q.pos.set(Z.pos.x+Math.sin(Zt*7.3)*.006*t,Be+(e?.14:0)+Math.sin(Z.bob)*.03+Math.sin(Zt*11)*.007*t,Z.pos.z),en.set(Z.pitch,Z.yaw,Math.sin(Zt*1.7)*.006*t),Q.quat.setFromEuler(en),Q.fov=an/on<1?80:e?70:62}}function cn(e,t){if(Z.mode===`car`)return ln(),Z.mode=e,Z.trans=null,Z.walkTo=null,Z.lookTo=null,Z.pos.set(0,Be,-1.6),Z.yaw=0,Z.pitch=0,I.visible=e===`foot`,c?.(e);t&&(Z.pos.set(t.x,Be,t.z),Z.walkTo=null),e!==Z.mode&&(Z.trans={t:0,pos:O.position.clone(),quat:O.quaternion.clone(),fov:O.fov},Z.mode=e,Z.walkTo=null,e===`overview`&&(I.visible=!1),c?.(e))}function ln(){q.visible=!1,Dt.visible=!1,F.position.x=0,X=null,Xt=0,Yt=1,v.clippingPlanes=C,V.forEach(e=>{e.userData.mouth.visible=!0}),Et=7}function un(){Z.mode!==`car`&&(Z.mode=`car`,Z.trans=null,Z.walkTo=null,Z.lookTo=null,Z.pos.set(2.4,Be,1.87),Z.yaw=1.27,Z.pitch=0,q.visible=!0,Dt.visible=!0,Ct.visible=!1,I.visible=!0,v.clippingPlanes=[],V.forEach(e=>{e.visible=!0,e.userData.mouth.visible=!1}),c?.(`car`))}let dn=4.2,fn=4.6;function pn(e,t,n){Z.mode!==`car`||X||(X={t:0,to:e,dir:t,done:n,swapped:!1},Ft(`NEXT  `+e.name.toUpperCase()))}function mn(e){let t=X;t.t+=e;let n=t.t;if(n<1)Yt=1-Ge(We(n/.9,0,1)),Xt=0;else if(n<5.2){let e=(n-1)/dn;F.position.x=-t.dir*170*e*e,Xt=e,Yt=0}else{t.swapped||(t.swapped=!0,$t(t.to),Ft(`ARRIVING  `+t.to.name.toUpperCase()));let e=Math.min(1,(n-1-dn)/fn);if(F.position.x=t.dir*170*(1-e)*(1-e),Xt=1-e,e>=1){let e=n-1-dn-fn;Yt=Ge(We(e,0,1)),e>=1&&(X=null,F.position.x=0,Ft(`THIS STOP  `+t.to.name.toUpperCase()),t.done?.())}}}let hn=()=>Ct.visible&&Et>5.2&&Et<20.5;function gn(e,t){return Z.mode===`car`?Math.abs(e)<7.7&&Math.abs(t-B)<.42:e<-17.5||e>17.5||t<-7.4||t>-.75?!1:!we.some(([n,r,i,a])=>e>n&&e<r&&t>i&&t<a)}function _n(e){let t=St.find(t=>t.id===e);if(!t)return;let n={x:We(t.x+(an/on>1.15?.95:0),-17,17),z:-4.3};Z.mode===`overview`?(Z.yaw=0,Z.pitch=.05,cn(`foot`,n)):(Z.walkTo=new R(n.x,0,n.z),Z.walkDirect=!0,Z.lookTo={yaw:0,pitch:.05})}let vn=new o,yn=new se,bn=new fe(rn,0),xn=new fe(rn,-.12),Sn=new R,Cn=e=>{let t=r.getBoundingClientRect();yn.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),vn.setFromCamera(yn,O)},wn=e=>{Cn(e);let t=vn.intersectObjects(St.map(e=>e.mesh),!1)[0];return t?t.object.userData.id:null},Tn=null,En=null,Dn=e=>{Tn={x:e.clientX,y:e.clientY,moved:!1};try{r.setPointerCapture(e.pointerId)}catch{}},On=e=>{if(!Tn){let t=!1;Z.mode===`car`?(Cn(e),En=null,t=!X&&vn.intersectObjects(Jt,!1).length>0):(En=Z.trans?null:wn(e),t=!!En||Z.mode===`foot`&&hn()&&vn.intersectObject(Ct,!0).length>0),r.style.cursor=t?`pointer`:`grab`;return}let t=e.clientX-Tn.x,n=e.clientY-Tn.y;!Tn.moved&&Math.hypot(t,n)<5||(Tn.moved=!0,Tn.x=e.clientX,Tn.y=e.clientY,r.style.cursor=`grabbing`,Z.mode===`overview`?Z.azT=We(Z.azT-t*.004,-.95,.95):(Z.lookTo=null,Z.yaw+=t*.0034,Z.pitch=We(Z.pitch+n*.0028,-.55,.55)))},kn=e=>{let t=Tn;if(Tn=null,r.style.cursor=`grab`,!t||t.moved||Z.trans)return;if(Z.mode===`car`){if(Cn(e),!X&&vn.intersectObjects(Jt,!1).length)return h?.();vn.ray.intersectPlane(xn,Sn)&&Math.abs(Sn.x)<8.2&&Math.abs(Sn.z-B)<1.3&&(Z.walkTo=new R(We(Sn.x,-7.5,7.5),0,We(Sn.z,1.37,2.13)),Z.walkDirect=!1,Z.lookTo=null);return}let n=wn(e);if(n)return s?.(n);if(Z.mode===`foot`&&hn()&&vn.intersectObject(Ct,!0).length)return p?.();if(!vn.ray.intersectPlane(bn,Sn))return;let i=We(Sn.x,-17.4,17.4),a=We(Sn.z,-7.3,-.8);Math.abs(Sn.x)>Pe||Sn.z<Fe||Sn.z>.3||(Z.mode===`overview`?gn(i,a)&&(Z.yaw=0,Z.pitch=0,cn(`foot`,{x:i,z:a})):(Z.walkTo=new R(i,0,a),Z.walkDirect=!1,Z.lookTo=null))},An=e=>{Z.mode===`overview`&&(e.preventDefault(),Z.zoomT=We(Z.zoomT+e.deltaY*8e-4,.55,1.25))},jn={w:`f`,arrowup:`f`,s:`b`,arrowdown:`b`,a:`l`,d:`r`,arrowleft:`tl`,arrowright:`tr`},Mn=e=>{let t=jn[e.key.toLowerCase()];!t||e.metaKey||e.ctrlKey||/input|textarea/i.test(e.target.tagName)||(Z.keys[t]=e.type===`keydown`,Z.mode!==`overview`&&e.type===`keydown`&&e.preventDefault())};r.addEventListener(`pointerdown`,Dn),r.addEventListener(`pointermove`,On),r.addEventListener(`pointerup`,kn),r.addEventListener(`pointercancel`,()=>{Tn=null}),r.addEventListener(`wheel`,An,{passive:!1}),window.addEventListener(`keydown`,Mn),window.addEventListener(`keyup`,Mn),r.style.cursor=`grab`,r.style.touchAction=`none`;function Nn(e){let t=Z.keys;t.tl&&(Z.yaw+=1.9*e),t.tr&&(Z.yaw-=1.9*e);let n=+!!t.f-!!t.b,r=+!!t.r-!!t.l,i=0,a=0;if(n||r){Z.walkTo=null,Z.lookTo=null;let t=Math.sin(Z.yaw),o=Math.cos(Z.yaw),s=Math.hypot(n,r);i=(-t*n+o*r)/s*4.4*e,a=(-o*n-t*r)/s*4.4*e}else if(Z.walkTo){let t=Z.walkTo.x-Z.pos.x,n=Z.walkTo.z-Z.pos.z,r=Math.hypot(t,n),o=Math.min(r,5*e);r<.04?Z.walkTo=null:(i=t/r*o,a=n/r*o)}if(i||a){let t=Z.walkDirect&&Z.walkTo,n=!1;(t||gn(Z.pos.x+i,Z.pos.z))&&(Z.pos.x+=i,n=!0),(t||gn(Z.pos.x,Z.pos.z+a))&&(Z.pos.z+=a,n=!0),n?Z.bob+=e*9:Z.walkTo=null}if(Z.lookTo){let t=1-Math.exp(-e*5);Z.yaw+=Math.atan2(Math.sin(Z.lookTo.yaw-Z.yaw),Math.cos(Z.lookTo.yaw-Z.yaw))*t,Z.pitch+=(Z.lookTo.pitch-Z.pitch)*t}}function Pn(e){Et=(Et+e)%32;let t=Et,n,r=0;t<5?n=-48*(1-t/5)**3:t<21?(n=0,r=We(Math.min(t-6,19.5-t)/1.1,0,1)):n=t<26.5?48*((t-21)/5.5)**3:60,Ct.position.x=n,Ct.visible=t<26.5;let i=Ge(r)*.72;for(let e of wt)e.leaf.position.x=e.x+e.dir*i}let $=null;if(!_)try{$=new Se(v,new ne(1,1,{type:N,samples:4})),$.addPass(new Ce(T,O));let e=new je(T,O,1,1);e.updateGtaoMaterial({radius:.7,distanceExponent:1.3,thickness:1.2,scale:1.1,samples:16}),e.blendIntensity=.85,$.addPass(e),$.addPass(new Ne)}catch{$=null}function Fn(){an=r.clientWidth||1,on=r.clientHeight||1,v.setPixelRatio(Math.min(window.devicePixelRatio||1,x)),v.setSize(an,on,!1),$&&($.setPixelRatio(v.getPixelRatio()),$.setSize(an,on)),O.aspect=an/on,O.updateProjectionMatrix()}let In=new ResizeObserver(Fn);In.observe(r),Fn();let Ln=!1,Rn=performance.now(),zn=16.7,Bn=0,Vn=0,Hn=()=>{Rn=performance.now()};[`pointermove`,`pointerdown`,`wheel`,`keydown`,`touchstart`].forEach(e=>window.addEventListener(e,Hn,{passive:!0}));function Un(){Vn++,Bn=0,zn=16.7,Vn===1?(x=1,Fn()):Vn===2&&$?($.dispose?.(),$=null):Vn===3&&(v.shadowMap.autoUpdate=!1,v.shadowMap.needsUpdate=!0)}let Wn=0,Gn=performance.now(),Kn=0;function qn(e){Wn=requestAnimationFrame(qn);let t=e-Gn;if(Ln){Gn=e;return}let n=e-Rn>4e3&&!Z.trans&&!X&&!Z.walkTo;if(Kn+=t,n&&Kn<1e3/31)return;let r=Math.min(1.5,(e-Gn)/1e3);for(Gn=e,Kn=0;r>5e-4;){let e=Math.min(.04,r);Jn(e),r-=e}$?$.render():v.render(T,O),!n&&t<120&&!document.hidden&&(zn+=(t-zn)*.05,++Bn>120&&zn>24&&Vn<3&&Un())}function Jn(e){let t=1-Math.exp(-e*5);Z.az+=(Z.azT-Z.az)*t,Z.zoom+=(Z.zoomT-Z.zoom)*t,Z.intro+=(Z.introT-Z.intro)*(1-Math.exp(-e*2.5)),Zt+=e,xe+=(+!!be-xe)*(1-Math.exp(-e*2.2));let n=xe;T.background.copy(ve).lerp(ye,n),ie.intensity=1.25-.97*n,ie.color.copy(ce).lerp(de,n),ie.groundColor.copy(pe).lerp(P,n),k.intensity=2.3-1.85*n,k.color.copy(me).lerp(he,n);let r=Math.max(n*1.15,Z.mode!==`overview`&&(!Z.trans||I.visible)?1:0);for(let e of H)e.intensity=34*r;for(let e of Nt)e.intensity=9+6*n;if(j.glass.emissiveIntensity=.06+.75*n,j.glass.emissive.copy(ge).lerp(_e,n),Z.mode!==`overview`&&!Z.trans&&Nn(e),Z.mode===`car`){X&&mn(e);for(let e of Ht)e.leaf.position.x=e.x+e.dir*.72*Yt;let t=Math.sin(Zt*2.3)*.08*Xt+Math.sin(Zt*.9)*.008;Kt.forEach(e=>{e.rotation.x=t})}else Pn(e);if(sn(),Z.trans){let t=Z.trans;t.t=Math.min(1,t.t+e/1.7);let n=Ge(t.t);O.position.lerpVectors(t.pos,Q.pos,n),O.quaternion.slerpQuaternions(t.quat,Q.quat,n),O.fov=t.fov+(Q.fov-t.fov)*n,Z.mode===`foot`&&(I.visible=t.t>.62),t.t>=1&&(Z.trans=null)}else O.position.copy(Q.pos),O.quaternion.copy(Q.quat),O.fov=Q.fov,I.visible=Z.mode!==`overview`;O.updateProjectionMatrix();let i=Z.mode===`overview`||Z.trans&&!I.visible;V[0].visible=!i||Z.az>-.08,V[1].visible=!i||Z.az<.08;for(let t of St)t.hover+=(+(t.id===En)-t.hover)*(1-Math.exp(-e*10)),t.frame.scale.setScalar(1+t.hover*.035)}return $t(a[0]),sn(),O.position.copy(Q.pos),O.quaternion.copy(Q.quat),I.visible=!1,Wn=requestAnimationFrame(qn),{setStation:$t,setMode:cn,focusExhibit:_n,enterCar:un,startRide:pn,setNight(e,t){be=!!e,t&&(xe=+!!be)},setPaused(e){Ln=!!e},skipRide(){X&&X.t<9.5&&(X.t<5.2&&(X.t=5.2),X.swapped||(X.swapped=!0,$t(X.to)),X.t=9.5)},setIntro(e){Z.introT=+!!e},resetWalk(){Z.pos.set(-2,Be,-1.5),Z.yaw=-.45,Z.pitch=0,Z.walkTo=null,Z.lookTo=null},dispose(){cancelAnimationFrame(Wn),clearInterval(ft),In.disconnect(),[`pointermove`,`pointerdown`,`wheel`,`keydown`,`touchstart`].forEach(e=>window.removeEventListener(e,Hn)),window.removeEventListener(`keydown`,Mn),window.removeEventListener(`keyup`,Mn),r.removeEventListener(`pointerdown`,Dn),r.removeEventListener(`pointermove`,On),r.removeEventListener(`pointerup`,kn),r.removeEventListener(`wheel`,An),Qt.forEach(e=>e.dispose()),v.dispose()}}}export{ut as createWorld};