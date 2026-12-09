import{A as e,B as t,C as n,F as r,H as i,J as a,K as o,L as s,N as c,P as l,Q as u,R as d,S as f,U as p,V as m,W as h,X as g,Z as _,at as v,b as y,c as b,ct as x,f as S,g as ee,h as C,i as w,it as T,j as E,k as D,l as te,lt as ne,m as re,n as ie,nt as O,o as k,ot as A,p as j,q as ae,rt as oe,s as se,st as ce,u as le,v as ue,w as de,x as fe,y as pe,z as me}from"./three.module-B40_VGr1.js";var he=new x;function M(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;he.copy(t),he[r]=0,he.normalize();let l=.5*o/(o+s),u=1-he.angleTo(e)/c;return Math.sign(he[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ge=class e extends w{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new x,c=new x,l=new x(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new x,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=M(m,c,`z`,`y`,i,n),f[a+1]=1-M(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-M(m,c,`z`,`y`,i,n),f[a+1]=1-M(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-M(m,c,`x`,`z`,i,e),f[a+1]=M(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-M(m,c,`x`,`z`,i,e),f[a+1]=1-M(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-M(m,c,`x`,`y`,i,e),f[a+1]=1-M(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=M(m,c,`x`,`y`,i,e),f[a+1]=1-M(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},_e={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ve=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ye=new s(-1,1,1,-1,0,1),be=new class extends k{constructor(){super(),this.setAttribute(`position`,new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new pe([0,2,0,0,2,0],2))}},xe=class{constructor(t){this._mesh=new e(be,t)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ye)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Se=class extends ve{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=T.clone(e.uniforms),this.material=new _({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xe(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},N=class extends ve{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},P=class extends ve{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ce=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fe}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Se(_e),this.copyPass.material.blending=0,this.timer=new O}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}N!==void 0&&(r instanceof N?n=!0:r instanceof P&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},we=class extends ve{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new te}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Te={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new D},cameraProjectionMatrixInverse:{value:new D},cameraWorldMatrix:{value:new D},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new x(-1,-1,-1)},sceneBoxMax:{value:new x(1,1,1)}},vertexShader:`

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
		}`},F={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ee={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function De(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Oe(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new x(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new j(i,t,t);return a.wrapS=ae,a.wrapT=ae,a.needsUpdate=!0,a}function Oe(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var I={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:L(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraProjectionMatrixInverse:{value:new D},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function L(e,t,n){let r=ke(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function ke(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new x(Math.cos(a),Math.sin(a),o))}return r}var Ae=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,ee=this.perm[x+this.perm[S]]%12,C=this.perm[x+h+this.perm[S+g]]%12,w=this.perm[x+1+this.perm[S+1]]%12,T=.5-p*p-m*m;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[ee],p,m));let E=.5-_*_-v*v;E<0?r=0:(E*=E,r=E*E*this._dot(this.grad3[C],_,v));let D=.5-y*y-b*b;return D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[w],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,ee,C;g>=_?_>=v?(y=1,b=0,x=0,S=1,ee=1,C=0):g>=v?(y=1,b=0,x=0,S=1,ee=0,C=1):(y=0,b=0,x=1,S=1,ee=0,C=1):_<v?(y=0,b=0,x=1,S=0,ee=1,C=1):g<v?(y=0,b=1,x=0,S=0,ee=1,C=1):(y=0,b=1,x=0,S=1,ee=1,C=0);let w=g-y+d,T=_-b+d,E=v-x+d,D=g-S+2*d,te=_-ee+2*d,ne=v-C+2*d,re=g-1+3*d,ie=_-1+3*d,O=v-1+3*d,k=c&255,A=l&255,j=u&255,ae=this.perm[k+this.perm[A+this.perm[j]]]%12,oe=this.perm[k+y+this.perm[A+b+this.perm[j+x]]]%12,se=this.perm[k+S+this.perm[A+ee+this.perm[j+C]]]%12,ce=this.perm[k+1+this.perm[A+1+this.perm[j+1]]]%12,le=.6-g*g-_*_-v*v;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[ae],g,_,v));let ue=.6-w*w-T*T-E*E;ue<0?i=0:(ue*=ue,i=ue*ue*this._dot3(this.grad3[oe],w,T,E));let de=.6-D*D-te*te-ne*ne;de<0?a=0:(de*=de,a=de*de*this._dot3(this.grad3[se],D,te,ne));let fe=.6-re*re-ie*ie-O*O;return fe<0?o=0:(fe*=fe,o=fe*fe*this._dot3(this.grad3[ce],re,ie,O)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,ee=v-y,C=e-b,w=t-x,T=n-S,E=r-ee,D=C>w?32:0,te=C>T?16:0,ne=w>T?8:0,re=C>E?4:0,ie=w>E?2:0,O=+(T>E),k=D+te+ne+re+ie+O,A=+(a[k][0]>=3),j=+(a[k][1]>=3),ae=+(a[k][2]>=3),oe=+(a[k][3]>=3),se=+(a[k][0]>=2),ce=+(a[k][1]>=2),le=+(a[k][2]>=2),ue=+(a[k][3]>=2),de=+(a[k][0]>=1),fe=+(a[k][1]>=1),pe=+(a[k][2]>=1),me=+(a[k][3]>=1),he=C-A+c,M=w-j+c,ge=T-ae+c,_e=E-oe+c,ve=C-se+2*c,ye=w-ce+2*c,be=T-le+2*c,xe=E-ue+2*c,Se=C-de+3*c,N=w-fe+3*c,P=T-pe+3*c,Ce=E-me+3*c,we=C-1+4*c,Te=w-1+4*c,F=T-1+4*c,Ee=E-1+4*c,De=h&255,Oe=g&255,I=_&255,L=v&255,ke=o[De+o[Oe+o[I+o[L]]]]%32,Ae=o[De+A+o[Oe+j+o[I+ae+o[L+oe]]]]%32,je=o[De+se+o[Oe+ce+o[I+le+o[L+ue]]]]%32,Me=o[De+de+o[Oe+fe+o[I+pe+o[L+me]]]]%32,Ne=o[De+1+o[Oe+1+o[I+1+o[L+1]]]]%32,R=.6-C*C-w*w-T*T-E*E;R<0?l=0:(R*=R,l=R*R*this._dot4(i[ke],C,w,T,E));let z=.6-he*he-M*M-ge*ge-_e*_e;z<0?u=0:(z*=z,u=z*z*this._dot4(i[Ae],he,M,ge,_e));let Pe=.6-ve*ve-ye*ye-be*be-xe*xe;Pe<0?d=0:(Pe*=Pe,d=Pe*Pe*this._dot4(i[je],ve,ye,be,xe));let Fe=.6-Se*Se-N*N-P*P-Ce*Ce;Fe<0?f=0:(Fe*=Fe,f=Fe*Fe*this._dot4(i[Me],Se,N,P,Ce));let B=.6-we*we-Te*Te-F*F-Ee*Ee;return B<0?p=0:(B*=B,p=B*B*this._dot4(i[Ne],we,Te,F,Ee)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},je=class e extends ve{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=De(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ne(this.width,this.height,{type:fe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new _({defines:Object.assign({},Te.defines),uniforms:T.clone(Te.uniforms),vertexShader:Te.vertexShader,fragmentShader:Te.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new c,this.normalMaterial.blending=0,this.pdMaterial=new _({defines:Object.assign({},I.defines),uniforms:T.clone(I.uniforms),vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new _({defines:Object.assign({},F.defines),uniforms:T.clone(F.uniforms),vertexShader:F.vertexShader,fragmentShader:F.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _({uniforms:T.clone(_e.uniforms),vertexShader:_e.vertexShader,fragmentShader:_e.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new _({uniforms:T.clone(Ee.uniforms),vertexShader:Ee.vertexShader,fragmentShader:Ee.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new xe(null),this._originalClearColor=new te,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new C;e.format=re,e.type=A,this.normalRenderTarget=new ne(this.width,this.height,{minFilter:r,magFilter:r,type:fe,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=L(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ae,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new j(r,e,e,p,v);return i.wrapS=ae,i.wrapT=ae,i.needsUpdate=!0,i}};je.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Me={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ne=class extends ve{constructor(){super(),this.isOutputPass=!0,this.uniforms=T.clone(Me.uniforms),this.material=new h({name:Me.name,uniforms:this.uniforms,vertexShader:Me.vertexShader,fragmentShader:Me.fragmentShader}),this._fsQuad=new xe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},R=x,z=36,Pe=z/2,Fe=-8,B=1.75,Ie=3.9,Le=4.65,Re=-1.1,ze=18.42,Be=1.65,Ve=`"Fraunces", Georgia, serif`,He=`"DM Sans", system-ui, sans-serif`,Ue=`"DM Mono", ui-monospace, monospace`,V=`#14213D`,We=`#FBF6EA`,H=(e,t={})=>new l({color:e,roughness:.85,...t}),U=(e,t,n)=>Math.min(n,Math.max(t,e)),Ge=e=>e*e*(3-2*e),Ke=(e,t,n)=>new te(e).lerp(new te(t),n);function W(t,n,r,i,a,o=0,s=0,c=0,l=0){let u=l>0?new ge(n,r,i,3,Math.min(l,n/2-.001,r/2-.001,i/2-.001)):new w(n,r,i),d=new e(u,a);return d.position.set(o,s,c),d.castShadow=!0,d.receiveShadow=!0,t.add(d),d}function qe(e,t,n,r,i,a,o,s,c,l){let u=[,,,,,,].fill(i);return u[a]=o,W(e,t,n,r,u,s,c,l)}function G(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new se(r);return i.colorSpace=a,i.anisotropy=8,i}function K(n,r,i,a,o,s,c,l=0){let u=new e(new t(r,i),new E({map:a}));return u.position.set(o,s,c),u.rotation.y=l,n.add(u),u}function Je(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Ye(e,t,n,r,i,a,o=7){let s=Je(o),c=G(512,512,i=>{i.fillStyle=t,i.fillRect(0,0,512,512);let a=512/n;for(let t=0;t<n;t++)for(let o=0;o<n;o++)i.fillStyle=`#`+Ke(e,s()>.5?`#ffffff`:`#000000`,s()*r).getHexString(),i.beginPath(),i.roundRect(o*a+2,t*a+2,a-4,a-4,5),i.fill()});return c.wrapS=c.wrapT=ae,c.repeat.set(i,a),c}function Xe(e,t,n,r){let i=[],a=``;for(let r of String(t).split(/\s+/)){let t=a?a+` `+r:r;e.measureText(t).width>n&&a?(i.push(a),a=r):a=t}return a&&i.push(a),i.length>r&&(i.length=r,i[r-1]=i[r-1].replace(/[\s,.;:]+$/,``)+`…`),i}function q(e,t){`letterSpacing`in e&&(e.letterSpacing=t+`px`)}function Ze(e,t,n,r,i,a){e.fillStyle=We,e.fillRect(0,0,t,n);let o=Math.round(n*.44);e.fillStyle=r.color,e.fillRect(0,0,t,o),e.save(),e.beginPath(),e.rect(0,0,t,o),e.clip(),e.strokeStyle=r.text,e.globalAlpha=.13,e.lineWidth=14;for(let n=70;n<620;n+=58)e.beginPath(),e.arc(t+10,o+30,n,0,Math.PI*2),e.stroke();e.globalAlpha=.95,e.fillStyle=r.text,e.font=`600 190px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(String(a+1).padStart(2,`0`),34,o-28),e.restore(),e.fillStyle=r.text,e.font=`500 21px ${Ue}`,q(e,3),e.fillText((i.eyebrow||``).toUpperCase(),38,56),q(e,0),e.fillStyle=V;let s=62,c,l=()=>c.some(n=>e.measureText(n).width>t-70);do s-=4,e.font=`600 ${s}px ${Ve}`,c=Xe(e,i.title,t-76,9);while((c.length>3||l())&&s>28);let u=o+34+s;for(let t of c.slice(0,3))e.fillText(t,38,u),u+=(s+4)*1.12;let d=i.sub||i.teaser||(i.meta||[]).join(` · `);if(d){e.fillStyle=`#5b6275`,e.font=`500 24px ${He}`,u+=4;for(let r of Xe(e,d,t-76,2)){if(u>n-108)break;e.fillText(r,38,u),u+=32}}e.fillStyle=V,e.fillRect(38,n-86,t-76,2),e.font=`500 19px ${Ue}`,q(e,2),e.fillText(`READ MORE`,38,n-44),e.textAlign=`right`,e.fillText(`→`,t-38,n-44),e.textAlign=`left`,q(e,0)}function Qe(e,t,n,r){e.fillStyle=We,e.beginPath(),e.roundRect(0,0,t,n,n/2),e.fill(),e.fillStyle=r.color,e.beginPath(),e.arc(n/2,n/2,n*.3,0,7),e.fill(),e.fillStyle=V,e.textBaseline=`middle`,e.textAlign=`center`;let i=76;do e.font=`600 ${i}px ${Ve}`,i-=4;while(e.measureText(r.name).width>t-n*2&&i>30);e.fillText(r.name,t/2+n*.15,n/2+4)}function $e(e,t,n,r,i){e.fillStyle=`#171c2b`,e.fillRect(0,0,t,n),e.textBaseline=`middle`,e.fillStyle=`#fff`,e.font=`600 58px ${He}`,e.fillText(`←  Exit`,48,n/2+3),e.textAlign=`center`,e.font=`500 34px ${Ue}`,q(e,5),e.fillStyle=`#f5b301`,e.fillText(`PLATFORM 1`,t/2,n/2+3),q(e,0),e.textAlign=`right`,e.fillStyle=`#fff`,e.font=`600 58px ${He}`,e.fillText(i.name+`  →`,t-48,n/2+3);let a=e.measureText(i.name+`  →`).width;e.fillStyle=i.color,e.beginPath(),e.arc(t-48-a-44,n/2,20,0,7),e.fill()}function et(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.font=`500 44px ${Ue}`,e.fillText(`1  `+r.name.toUpperCase(),30,n*.32),e.textAlign=`right`,e.fillText(`2 MIN`,t-30,n*.32),e.textAlign=`left`,e.fillStyle=`#7a5a10`,e.font=`500 30px ${Ue}`,e.fillText(`KAVISH MISTRY LINE · ALL STOPS`,30,n*.74),e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function tt(e,t,n,r,i){e.fillStyle=We,e.fillRect(0,0,t,n),e.fillStyle=V,e.font=`600 64px ${Ve}`,e.textBaseline=`alphabetic`,e.fillText(`Kavish Mistry Line`,60,110),e.font=`500 24px ${Ue}`,q(e,4),e.fillStyle=`#5b6275`,e.fillText(`SIX STOPS · ONE PERSON`,62,152),q(e,0);let a=n*.62,o=t-110;e.strokeStyle=V,e.lineWidth=14,e.lineCap=`round`,e.beginPath(),e.moveTo(110,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=110+(o-110)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?30:22,0,7),e.fill(),e.strokeStyle=We,e.lineWidth=6,e.stroke(),e.fillStyle=V,e.textAlign=`center`,e.font=`${t===i?700:500} 26px ${He}`,e.fillText(t.name,s,a+74)}),e.textAlign=`left`}function nt(e,t,n,r){e.fillStyle=`#eef3f6`,e.fillRect(0,0,t,n),e.fillStyle=r,e.fillRect(0,0,t,54),e.fillStyle=`#fff`,e.font=`700 30px ${He}`,e.textBaseline=`middle`,e.fillText(`DRINKS`,20,29);let i=[`#e4572e`,`#f5b301`,`#2f8f8a`,`#3b6fd4`,`#8c4bb8`,`#1b9a59`];for(let n=0;n<4;n++){e.fillStyle=`#cfd8de`,e.fillRect(12,150+n*104,t-24,6);for(let t=0;t<5;t++)e.fillStyle=i[(n*2+t)%i.length],e.beginPath(),e.roundRect(22+t*44,78+n*104,30,72,9),e.fill(),e.fillStyle=`rgba(255,255,255,.35)`,e.fillRect(27+t*44,86+n*104,6,50)}}function rt(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${Math.round(n*.3)}px ${He}`,e.fillText(r,t/2,n*.4),e.font=`500 ${Math.round(n*.13)}px ${Ue}`,e.fillText(i,t/2,n*.74)}function it(e,t){let n=new Date,r=t/2;e.fillStyle=We,e.beginPath(),e.arc(r,r,r,0,7),e.fill(),e.strokeStyle=V,e.lineCap=`round`;for(let t=0;t<12;t++){let n=t*Math.PI/6;e.lineWidth=t%3?5:10,e.beginPath(),e.moveTo(r+Math.sin(n)*r*.74,r-Math.cos(n)*r*.74),e.lineTo(r+Math.sin(n)*r*.86,r-Math.cos(n)*r*.86),e.stroke()}let i=(t,n,i,a)=>{e.strokeStyle=a,e.lineWidth=i,e.beginPath(),e.moveTo(r,r),e.lineTo(r+Math.sin(t)*n,r-Math.cos(t)*n),e.stroke()};i((n.getHours()%12+n.getMinutes()/60)*(Math.PI/6),r*.48,14,V),i(n.getMinutes()*(Math.PI/30),r*.7,9,V),e.fillStyle=`#dd3b30`,e.beginPath(),e.arc(r,r,12,0,7),e.fill()}function at(e,t,n){e.fillStyle=`#17181d`,e.fillRect(0,0,t,n),e.fillStyle=`#1f2128`,e.fillRect(0,n*.72,t,n*.28),e.fillStyle=`#262933`,e.fillRect(0,0,26,n),e.fillRect(t/2,0,14,n),e.fillStyle=`#0d0e12`;for(let r of[.6,.63,.66])e.fillRect(0,n*r,t,5);e.fillStyle=`#c8a24a`,e.fillRect(0,n*.715,t,4);for(let r of[t*.25,t*.75]){let t=e.createRadialGradient(r,n*.5,4,r,n*.5,150);t.addColorStop(0,`rgba(255,226,170,.75)`),t.addColorStop(1,`rgba(255,226,170,0)`),e.fillStyle=t,e.fillRect(r-150,n*.5-150,300,300),e.fillStyle=`#fff3d6`,e.fillRect(r-34,n*.5-7,68,14)}}function ot(e,t,n,r){e.fillStyle=r.bg,e.fillRect(0,0,t,n),e.fillStyle=r.fg,e.textBaseline=`middle`,e.font=`600 ${Math.round(n*.5)}px ${Ve}`,e.fillText(r.title,n*.4,n*.52),r.sub&&t>700&&(e.textAlign=`right`,e.font=`500 ${Math.round(n*.24)}px ${Ue}`,q(e,2),e.fillText(r.sub.toUpperCase(),t-n*.4,n*.54),q(e,0),e.textAlign=`left`)}function st(e,t,n,r,i){e.fillStyle=We,e.fillRect(0,0,t,n);let a=n*.4,o=t-90;e.strokeStyle=V,e.lineWidth=10,e.lineCap=`round`,e.beginPath(),e.moveTo(90,a),e.lineTo(o,a),e.stroke(),r.forEach((t,n)=>{let s=90+(o-90)*n/(r.length-1);e.fillStyle=t.color,e.beginPath(),e.arc(s,a,t===i?26:17,0,7),e.fill(),e.strokeStyle=t===i?V:We,e.lineWidth=5,e.stroke(),e.fillStyle=V,e.textAlign=`center`,e.font=`${t===i?700:500} 30px ${He}`,e.fillText(t.name,s,a+78)}),e.textAlign=`left`}function ct(e,t,n,r){e.fillStyle=`#0b0d12`,e.fillRect(0,0,t,n),e.fillStyle=`#ffb000`,e.textBaseline=`middle`,e.textAlign=`center`;let i=n*.56;do e.font=`500 ${i}px ${Ue}`,i-=3;while(e.measureText(r).width>t-30&&i>12);e.fillText(r,t/2,n/2+2),e.textAlign=`left`,e.fillStyle=`rgba(0,0,0,.28)`;for(let r=0;r<n;r+=5)e.fillRect(0,r,t,1.5)}function lt(r,{stations:a,onPick:s,onMode:c,onBoard:p,onExit:h,lite:_=!1}){let v=new ie({canvas:r,antialias:!0,powerPreference:`high-performance`});v.setPixelRatio(Math.min(window.devicePixelRatio||1,_?1.5:2)),v.shadowMap.enabled=!0,v.shadowMap.type=1,v.toneMapping=7;let x=[new me(new R(-1,0,0),ze),new me(new R(1,0,0),ze)];v.clippingPlanes=x;let C=new g;C.background=new te(`#efe6d3`);let T=new d(26,1,.2,400),re=new f(`#fff8ec`,`#b7a48c`,1.25);C.add(re);let O=new ee(`#fff0da`,2.3);O.position.set(-14,26,16),O.target.position.set(0,0,-2),O.castShadow=!0,O.shadow.mapSize.set(_?1024:2048,_?1024:2048),Object.assign(O.shadow.camera,{left:-26,right:26,top:18,bottom:-18,near:1,far:80}),O.shadow.bias=-4e-4,O.shadow.normalBias=.04,O.shadow.radius=5,C.add(O,O.target);let k={main:H(`#2B3A67`),dark:H(`#1c2644`),glow:new E({color:`#2B3A67`})},A={cream:H(`#f2ead9`),white:H(`#fbf8f1`),stone:H(`#d9cfbd`),slab:H(`#2c3040`),dark:H(`#272b38`),metal:H(`#8d95a3`,{roughness:.4,metalness:.6}),steel:H(`#c9ced6`,{roughness:.35,metalness:.5}),teal:H(`#2f8f8a`),tealDark:H(`#226a66`),yellow:H(`#f5b301`),black:H(`#0c0d12`),glass:H(`#22344c`,{roughness:.15,metalness:.3,emissive:`#8fc4ff`,emissiveIntensity:.06}),train:H(`#f4f0e7`,{roughness:.5}),door:H(`#dfd9cc`,{roughness:.5}),orange:H(`#d9803c`),leafA:H(`#3f9b5c`,{flatShading:!0}),leafB:H(`#57b36b`,{flatShading:!0}),pot:H(`#e9e2d2`),light:new E({color:`#fff6e0`})},j=e=>new te(e),se=j(`#fff8ec`),le=j(`#7f95d8`),pe=j(`#b7a48c`),he=j(`#2a2f4a`),M=j(`#fff0da`),ge=j(`#9fb6ff`),_e=j(`#8fc4ff`),ve=j(`#ffd27a`),ye=j(`#efe6d3`),be=j(`#0c1226`),xe=!1,Se=0,N=new y;C.add(N);let P=new y;N.add(P);let Te=[],F=(e,t,n,r)=>Te.push([e-n/2-.3,e+n/2+.3,t-r/2-.3,t+r/2+.3]),Ee=new e(new t(240,240),new u({opacity:.16}));Ee.rotation.x=-Math.PI/2,Ee.position.y=-2.31,Ee.receiveShadow=!0,N.add(Ee);let De=H(`#fff`,{map:Ye(`#55504a`,`#4a4640`,16,.25,12,2,3)});qe(N,36.8,1.2,13.1,A.slab,2,De,0,-1.7000000000000002,-4.1/2);let Oe=H(`#fff`,{map:Ye(`#e9dfca`,`#cbbfa6`,4,.07,z/4,2)});qe(N,z,1.1,8,A.stone,2,Oe,0,Re/2,Fe/2),W(N,z,.03,.42,A.yellow,0,.012,-.95),W(N,z,.03,.14,A.white,0,.012,-.12),W(N,z,.16,.06,k.main,0,-.2,.03);let I=new de(new w(.24,.12,2.5),H(`#3b352f`),52),L=new D;for(let e=0;e<52;e++)L.setPosition(-17.65+e*.69,-1.04,B),I.setMatrixAt(e,L);I.receiveShadow=!0,N.add(I);for(let e of[-1,1])W(N,36.8,.14,.09,A.metal,0,-.9100000000000001,B+e*.75);let ke=H(`#fff`,{map:Ye(`#f4eddc`,`#d8cdb6`,4,.045,z/1.6,3.3,11)}),Ae=5.75,Me=3.5500000000000003/2;qe(N,36.8,Ae,.4,A.cream,4,ke,0,Me,-8.2),W(N,z,.36,.05,k.main,0,3.92,-7.975),W(N,z,.5,.06,k.dark,0,.25,-7.97);let Ve=[-1,1].map(e=>{let t=new y;N.add(t);let n=e*18.2;return W(t,.4,Ae,8.2,A.cream,n,Me,Fe/2-.1),W(t,.4,1.1500000000000004,4.3,A.cream,n,8.15/2,2.15),W(t,.4,Ae,.4,A.cream,n,Me,4.1),t.userData.mouth=W(t,.08,4.6,Ie,A.black,n+e*.12,2.4/2,Ie/2),W(t,.05,.36,8,k.main,n-e*.21,3.92,Fe/2),t}),He=H(`#fff`,{map:Ye(`#4f6a72`,`#3f575e`,4,.06,z/1.6,3.6,5)});qe(P,36.8,Ae,.4,A.dark,5,He,0,Me,4.1),W(P,36.8,.3,11.9+.8,H(`#fbf6ea`,{emissive:`#fff1dc`,emissiveIntensity:.42}),0,4.800000000000001,-4.1/2).castShadow=!1;let Ue=[-13,-4.5,4.5,13].map(e=>{let t=new m(`#ffe2b8`,0,18,1.7);return t.position.set(e,3.9,-1.6),N.add(t),t});for(let e=-15;e<=15;e+=5)for(let t of[-2.2,-6])W(P,3.2,.06,.45,A.light,e,4.62,t).castShadow=!1;let V=[-10,10].map(e=>(W(P,7.3,2.5,.1,A.black,e,2.3,3.85),K(P,7,2.2,null,e,2.3,3.79,Math.PI)));for(let e of[-12,-4,4,12])W(N,.5,Le,.5,A.white,e,Le/2,-3.2,.07),W(N,.56,.3,.56,k.main,e,1.35,-3.2,.05),W(N,.66,.16,.66,A.stone,e,.08,-3.2,.04),F(e,-3.2,.5,.5);W(N,z,.22,.26,A.white,0,4.2,-3.2);for(let e of[-16,-8,0,8,16])W(N,2.2,.05,.16,A.light,e,4.07,-3.2).castShadow=!1;let We=(e,t)=>{for(let n of[-1,1])W(N,.04,.5,.04,A.metal,e+n*(t/2-.2),3.86,-3.2)},Je=[];for(let e of[-8,8])We(e,3.4),W(N,3.4,.56,.12,A.dark,e,3.34,-3.2,.04),Je.push(K(N,3.3,.47,null,e,3.34,-3.135),K(N,3.3,.47,null,e,3.34,-3.265,Math.PI));We(2.6,2.4),W(N,2.4,.66,.14,A.black,2.6,3.3,-3.2,.04);let Xe=[K(N,2.28,.54,null,2.6,3.3,-3.125),K(N,2.28,.54,null,2.6,3.3,-3.275,Math.PI)];W(N,.05,.42,.05,A.metal,0,3.9,-3.2);let q=new e(new S(.46,.46,.16,40),A.dark);q.rotation.x=Math.PI/2,q.position.set(0,3.28,-3.2),q.castShadow=!0,N.add(q);let lt=G(256,256,e=>it(e,256));for(let t of[-1,1]){let n=new e(new b(.41,40),new E({map:lt}));n.position.set(0,3.28,-3.2+t*.085),t<0&&(n.rotation.y=Math.PI),N.add(n)}let ut=setInterval(()=>{it(lt.image.getContext(`2d`),256),lt.needsUpdate=!0},2e4);for(let e of[-8,8]){let t=new y;t.position.set(e,0,-3.2),N.add(t),W(t,2.7,.07,.1,A.dark,0,.4,0);for(let e of[-1,1])W(t,.08,.4,.5,A.dark,e*1.15,.2,0,.02),W(t,.3,.04,.6,A.dark,e*1.15,.02,0);for(let e=0;e<4;e++){let n=(e-1.5)*.66;W(t,.58,.09,.52,A.teal,n,.48,.02,.04);let r=W(t,.58,.5,.08,A.teal,n,.82,-.25,.04);r.rotation.x=-.12}F(e,-3.2,2.7,.6)}let dt=new n(1,1),ft=(t,n)=>{W(N,.9,.55,.9,A.pot,t,.275,n,.08),W(N,.74,.04,.74,H(`#4a3b2e`),t,.55,n),[[0,.95,0,.48,A.leafA],[.22,.8,.12,.34,A.leafB],[-.2,.84,-.1,.36,A.leafB],[.02,1.28,.03,.3,A.leafB]].forEach(([r,i,a,o,s])=>{let c=new e(dt,s);c.position.set(t+r,i,n+a),c.scale.setScalar(o),c.rotation.set(r*9,i*5,a*7),c.castShadow=!0,N.add(c)}),F(t,n,.9,.9)};[[-10.4,-3.2],[-5.6,-3.2],[5.6,-3.2],[10.4,-3.2],[-17.2,-1.9],[13.3,-7.3]].forEach(([e,t])=>ft(e,t)),[[`#dd3b30`,-16.4],[`#2b6fd4`,-15.2]].forEach(([e,t])=>{W(N,1.05,2.05,.8,H(e),t,1.025,-7.58,.06),K(N,.86,1.5,G(256,512,(t,n,r)=>nt(t,n,r,e)),t,1.2,-7.17),W(N,.7,.2,.04,A.black,t,.27,-7.17)}),F(-15.8,-7.58,2.3,.8);let pt=new e(new S(.26,.22,.75,24),A.dark);pt.position.set(-14.1,.375,-7.6),pt.castShadow=!0,N.add(pt),W(N,.56,.08,.56,k.main,-14.1,.72,-7.6,.03);for(let e of[11.1,12.2]){W(N,.9,1.75,.6,A.tealDark,e,.875,-7.68,.06);let t=K(N,.62,.46,G(256,192,(e,t,n)=>rt(e,t,n,`TICKETS`,`TAP TO START`,`#2b6fd4`)),e,1.3,-7.36);t.rotation.x=-.18,W(N,.62,.3,.04,A.black,e,.75,-7.37)}F(11.65,-7.68,2,.6);let mt=-6.8,ht=2.4;for(let e=0;e<8;e++)W(N,.42,(e+1)*.3,ht,A.stone,14.6+e*.4,(e+1)*.15,mt);W(N,.39999999999999947,2.4,ht,A.stone,35.6/2,1.2,mt);for(let e=0;e<8;e++)W(N,.06,.03,ht,A.yellow,14.43+e*.4,(e+1)*.3+.01,mt);let gt=W(N,4.3,.95,.09,H(`#bfd6da`,{roughness:.2,transparent:!0,opacity:.55}),16.15,1.72,-5.55);gt.rotation.z=Math.atan2(2.4,3.2),gt.castShadow=!1;let _t=W(N,4.4,.07,.11,A.steel,15.85,2.12,-5.55);_t.rotation.z=Math.atan2(2.4,3.2),W(N,.06,2.15,1.7,A.black,17.98,3.5,mt),K(N,1.5,.42,G(384,108,(e,t,n)=>rt(e,t,n,`EXIT  ↗`,``,`#1b9a59`)),14.38,3.1,mt,-Math.PI/2),W(N,.1,.5,1.6,A.dark,14.44,3.1,mt),W(N,.06,.9,.06,A.metal,14.44,3.8,mt),Te.push([14.1,Pe,Fe,-5.6+.4]);let vt=[-12.5,0,12.5].map(e=>K(N,3.4,.3,null,e,3.92,-7.944));vt.forEach(e=>{e.material.transparent=!0});let yt=new y;N.add(yt);let bt=[],xt=new y;xt.position.set(0,0,B),N.add(xt);let St=[],Ct=new S(.36,.36,.14,20);[-1,1].forEach(t=>{let n=new y;n.position.x=t*8.75,xt.add(n),W(n,17,2.95,2.9,A.train,0,1.6,0,.32),W(n,16.3,.6,2.6,A.dark,0,-.15,0,.05),W(n,17.03,.26,2.93,k.main,0,.62,0,.1),W(n,16.2,.07,2.93,k.main,0,2.84,0);for(let t of[-5.6,5.6]){W(n,2.7,.45,2.1,A.black,t,-.6,0,.05);for(let r of[-.85,.85])for(let i of[-.82,.82]){let a=new e(Ct,A.metal);a.rotation.x=Math.PI/2,a.position.set(t+r,-.58,i),n.add(a)}}for(let e of[-4,4])W(n,3.2,.22,1.7,A.steel,e,3.14,0,.06);for(let e of[-1,1]){let t=e*1.46;for(let[e,r]of[[-7.45,1.3],[-2.8,3.3],[2.8,3.3],[7.45,1.3]])W(n,r,1.02,.05,A.glass,e,1.86,t,.02).castShadow=!1;for(let t of[-5.6,0,5.6]){W(n,1.5,2.1,.03,A.orange,t,1.2,e*1.452).castShadow=!1;for(let r of[-1,1]){let i=new y;i.position.set(t+r*.375,1.2,e*1.475),n.add(i),W(i,.75,2.1,.05,A.door,0,0,0,.02).castShadow=!1,W(i,.46,.95,.06,A.glass,0,.38,0,.02).castShadow=!1,St.push({leaf:i,x:t+r*.375,dir:r})}}}W(n,.05,1.15,2.2,A.glass,t*8.5,1.95,0,.02);for(let e of[-.95,.95])W(n,.06,.16,.42,A.light,t*8.5,.95,e,.02);W(n,.06,.3,1.5,A.black,t*8.5,2.72,0)}),W(xt,.6,2.4,2.2,A.black,0,1.45,0);let wt=13,Tt=new y;Tt.visible=!1,N.add(Tt);let Et=G(1024,512,at);Et.wrapS=ae,Et.repeat.set(30,1);let Dt=new E({map:Et}),Ot=new E({color:`#121318`});for(let n of[-1,1]){let r=n*138.4,i=new e(new t(240,7.1),Dt);i.position.set(r,2.45,-.15),Tt.add(i);let a=new e(new t(240,7.1),Dt);a.position.set(r,2.45,Ie),a.rotation.y=Math.PI,Tt.add(a);let o=new e(new t(240,4.05),Ot);o.rotation.x=-Math.PI/2,o.position.set(r,Re,3.75/2),Tt.add(o)}let J=new y;J.position.set(0,0,B),J.visible=!1,C.add(J);let Y={wall:H(`#f5f1e7`),floor:H(`#cdc2ad`),seat:H(`#ea7a2a`,{roughness:.95}),base:H(`#8d8881`),steel:H(`#cfd4db`,{roughness:.3,metalness:.6}),strap:H(`#2b6fd4`,{roughness:.5}),belt:H(`#e3e6ec`),door:H(`#d9dcdf`,{roughness:.45}),dark:H(`#30343f`),glass:new l({color:`#bfe0ee`,transparent:!0,opacity:.13,roughness:.1,depthWrite:!1})},X=(...e)=>{let t=W(J,...e);return t.castShadow=!1,t},kt=1.34,At=8.3;X(At*2,.1,kt*2,Y.floor,0,.06999999999999999,0),X(At*2,.1,2.8800000000000003,Y.wall,0,2.5999999999999996,0),X(At*2-1,.02,.3,Y.dark,0,2.542,0);for(let e of[-.55,.55])for(let t=-6.6;t<=6.61;t+=3.3)X(2.5,.03,.2,A.light,t,2.536,e);let jt=[-5.5,0,5.5].map(e=>{let t=new m(`#fff1dc`,9,8,1.8);return t.position.set(e,2.25,0),J.add(t),t}),Mt=G(640,100,(e,t,n)=>ct(e,t,n,``)),Nt=e=>{ct(Mt.image.getContext(`2d`),640,100,e),Mt.needsUpdate=!0};for(let e of[-1,1])X(.1,2.4299999999999997,kt*2,Y.wall,e*At,2.67/2,0),X(.04,1.95,.9,Y.door,e*8.24,1.095,0),X(.05,.8,.5,A.glass,e*8.23,1.55,0),X(.05,.26,1.5,A.black,e*8.24,2.3,0),K(J,1.4,.2,Mt,e*8.21,2.3,0,-e*Math.PI/2);let Pt=[{bg:`#1b9a59`,fg:`#fff`,title:`DealPulse`,sub:`14+ publications · one daily deal feed`},{bg:`#14213d`,fg:`#f5b301`,title:`Mind the gap`,sub:`between engineering and finance`},{bg:`#e89b00`,fg:`#14213d`,title:`Black belt`,sub:`12+ years · 60+ career medals`},{bg:`#0b57b7`,fg:`#fff`,title:`CAD portfolio`,sub:`Parts and assemblies in Fusion 360`}],Ft=Pt.map(e=>G(1500,120,(t,n,r)=>ot(t,n,r,e))),It=Pt.map(e=>G(520,120,(t,n,r)=>ot(t,n,r,e))),Lt=new S(.02,.02,2.4299999999999997,10),Rt=[[-8.2,-6.35],[-4.85,-.75],[.75,4.85],[6.35,8.2]],zt=[-5.6,0,5.6],Bt=[],Vt=[],Ht=[],Ut=0;for(let t of[-1,1]){let n=t*kt,r=t>0?Math.PI:0;X(At*2,.4099999999999997,.1,Y.wall,0,4.6899999999999995/2,n);for(let[i,a]of Rt){let o=a-i,s=(i+a)/2,c=o>2;X(o,.98,.1,Y.wall,s,.61,n);for(let e of[i+.11,a-.11])X(.22,1.06,.1,Y.wall,e,1.62,n);X(o-.44,1.04,.02,Y.glass,s,1.62,n);let l=Math.max(1,Math.round((o-.3)/.52)),u=(o-.3)/l;X(o-.3,.36,.46,Y.base,s,.3,t*1.04);for(let e=0;e<l;e++){let n=i+.15+u*(e+.5);X(u-.03,.12,.5,Y.seat,n,.54,t*1.03,.04),X(u-.03,.46,.1,Y.seat,n,.88,t*1.24,.04)}for(let n of[i+.06,a-.06]){if(Math.abs(n)>8)continue;X(.04,.78,.56,Y.steel,n,.74,t*1.03);let r=new e(Lt,Y.steel);r.position.set(n,2.67/2,t*.7400000000000001),J.add(r)}X(o-.3,.03,.3,Y.steel,s,2.1,t*1.1400000000000001),K(J,o-.5,.28,(c?Ft:It)[Ut++%4],s,2.35,n-t*.06,r),X(o-.2,.03,.03,Y.steel,s,2.24,t*.62);for(let e=i+.3;e<a-.2;e+=.46)Ht.push([e,t])}for(let e of zt){X(1.5,.012,.26,A.yellow,e,.126,t*1.1900000000000002);let i=K(J,1.44,.27,null,e,2.35,n-t*.06,r);Vt.push(i);for(let r of[-1,1]){let i=new y;i.position.set(e+r*.375,.12,n),J.add(i);let a=(e,t,n,r,a,o)=>{W(i,e,t,n,r,a,o,0).castShadow=!1};a(.75,1.02,.06,Y.door,0,.51),a(.75,.14,.06,Y.door,0,1.96),a(.08,.87,.06,Y.door,-.335,1.455),a(.08,.87,.06,Y.door,.335,1.455),a(.6,.87,.02,Y.glass,0,1.455),t<0&&Bt.push({leaf:i,x:e+r*.375,dir:r})}}}let Wt=[-1,1].map(e=>{let t=new y;t.position.set(0,2.24,e*.62),J.add(t);let n=Ht.filter(t=>t[1]===e),r=new de(new w(.035,.2,.012),Y.belt,n.length),i=new oe(.062,.013,8,20);i.rotateY(Math.PI/2);let a=new de(i,Y.strap,n.length);return n.forEach(([e],t)=>{L.makeTranslation(e,-.1,0),r.setMatrixAt(t,L),L.makeTranslation(e,-.26,0),a.setMatrixAt(t,L)}),t.add(r,a),t}),Gt=new E({visible:!1,side:2}),Kt=zt.map(n=>{let r=new e(new t(1.5,2),Gt);return r.position.set(n,1.12,-1.34),J.add(r),r}),Z=null,qt=1,Jt=0,Yt=0,Xt=[];function Zt(e){let t=a[(a.indexOf(e)+1)%a.length];k.main.color.set(e.color),k.glow.color.set(e.color),k.dark.color.copy(Ke(e.color,`#0a0d18`,.45)),ye.copy(Ke(`#f7edd8`,e.color,.08)),be.copy(Ke(`#0c1226`,e.color,.1)),Xt.forEach(e=>e.dispose()),Xt=[];let n=e=>(Xt.push(e),e),r=n(G(1024,96,(t,n,r)=>Qe(t,n,r,e)));vt.forEach(e=>{e.material.map=r,e.material.needsUpdate=!0});let i=n(G(1408,200,(n,r,i)=>$e(n,r,i,e,t)));Je.forEach(e=>{e.material.map=i,e.material.needsUpdate=!0});let o=n(G(768,180,(e,n,r)=>et(e,n,r,t)));Xe.forEach(e=>{e.material.map=o,e.material.needsUpdate=!0});let s=n(G(1400,440,(t,n,r)=>tt(t,n,r,a,e)));V.forEach(e=>{e.material.map=s,e.material.needsUpdate=!0});let c=n(G(1400,262,(t,n,r)=>st(t,n,r,a,e)));Vt.forEach(e=>{e.material.map=c,e.material.needsUpdate=!0}),Nt(`THIS STOP  `+e.name.toUpperCase()),yt.clear(),bt=[];let l=e.exhibits.length;e.exhibits.forEach((t,r)=>{let i=(r-(l-1)/2)*3.3,a=new y;a.position.set(i,2.05,-7.93),yt.add(a),W(a,2.3,3.06,.14,A.dark,0,0,0,.05);let o=K(a,2.14,2.9,n(G(512,698,(n,i,a)=>Ze(n,i,a,e,t,r))),0,0,.075);o.userData.id=t.id,W(a,2.5,.07,.3,A.steel,0,1.66,.1,.03),bt.push({id:t.id,mesh:o,frame:a,x:i,hover:0})})}let Q={mode:`overview`,az:-.5,azT:-.5,zoom:1,zoomT:1,intro:1,introT:1,pos:new R(-2,Be,-1.5),yaw:-.45,pitch:0,walkTo:null,lookTo:null,trans:null,bob:0,keys:{}},$={pos:new R,quat:new i,fov:26},Qt=new ue(0,0,0,`YXZ`),$t=new D,en=new R,tn=new R(0,1,0),nn=1,rn=1;function an(){if(Q.mode===`overview`){let e=.56,t=nn/rn,n=60/Math.min(1,t/1.55)*Q.zoom*(1+.3*Q.intro),r=t>1.15?Q.intro*9.5:0;en.set(-Math.cos(Q.az)*r,.9-(t>1.15?0:Q.intro*n*.14),-2.5+Math.sin(Q.az)*r),$.pos.set(en.x+n*Math.sin(Q.az)*Math.cos(e),en.y+n*Math.sin(e),en.z+n*Math.cos(Q.az)*Math.cos(e)),$.quat.setFromRotationMatrix($t.lookAt($.pos,en,tn)),$.fov=26}else{let e=Q.mode===`car`,t=e?Jt:0;$.pos.set(Q.pos.x+Math.sin(Yt*7.3)*.006*t,Be+(e?.14:0)+Math.sin(Q.bob)*.03+Math.sin(Yt*11)*.007*t,Q.pos.z),Qt.set(Q.pitch,Q.yaw,Math.sin(Yt*1.7)*.006*t),$.quat.setFromEuler(Qt),$.fov=nn/rn<1?80:e?70:62}}function on(e,t){if(Q.mode===`car`)return sn(),Q.mode=e,Q.trans=null,Q.walkTo=null,Q.lookTo=null,Q.pos.set(0,Be,-1.6),Q.yaw=0,Q.pitch=0,P.visible=e===`foot`,c?.(e);t&&(Q.pos.set(t.x,Be,t.z),Q.walkTo=null),e!==Q.mode&&(Q.trans={t:0,pos:T.position.clone(),quat:T.quaternion.clone(),fov:T.fov},Q.mode=e,Q.walkTo=null,e===`overview`&&(P.visible=!1),c?.(e))}function sn(){J.visible=!1,Tt.visible=!1,N.position.x=0,Z=null,Jt=0,qt=1,v.clippingPlanes=x,Ve.forEach(e=>{e.userData.mouth.visible=!0}),wt=7}function cn(){Q.mode!==`car`&&(Q.mode=`car`,Q.trans=null,Q.walkTo=null,Q.lookTo=null,Q.pos.set(2.4,Be,1.87),Q.yaw=1.27,Q.pitch=0,J.visible=!0,Tt.visible=!0,xt.visible=!1,P.visible=!0,v.clippingPlanes=[],Ve.forEach(e=>{e.visible=!0,e.userData.mouth.visible=!1}),c?.(`car`))}let ln=4.2,un=4.6;function dn(e,t,n){Q.mode!==`car`||Z||(Z={t:0,to:e,dir:t,done:n,swapped:!1},Nt(`NEXT  `+e.name.toUpperCase()))}function fn(e){let t=Z;t.t+=e;let n=t.t;if(n<1)qt=1-Ge(U(n/.9,0,1)),Jt=0;else if(n<5.2){let e=(n-1)/ln;N.position.x=-t.dir*170*e*e,Jt=e,qt=0}else{t.swapped||(t.swapped=!0,Zt(t.to),Nt(`ARRIVING  `+t.to.name.toUpperCase()));let e=Math.min(1,(n-1-ln)/un);if(N.position.x=t.dir*170*(1-e)*(1-e),Jt=1-e,e>=1){let e=n-1-ln-un;qt=Ge(U(e,0,1)),e>=1&&(Z=null,N.position.x=0,Nt(`THIS STOP  `+t.to.name.toUpperCase()),t.done?.())}}}let pn=()=>xt.visible&&wt>5.2&&wt<20.5;function mn(e,t){return Q.mode===`car`?Math.abs(e)<7.7&&Math.abs(t-B)<.42:e<-17.5||e>17.5||t<-7.4||t>-.75?!1:!Te.some(([n,r,i,a])=>e>n&&e<r&&t>i&&t<a)}function hn(e){let t=bt.find(t=>t.id===e);if(!t)return;let n={x:U(t.x+(nn/rn>1.15?.95:0),-17,17),z:-4.3};Q.mode===`overview`?(Q.yaw=0,Q.pitch=.05,on(`foot`,n)):(Q.walkTo=new R(n.x,0,n.z),Q.walkDirect=!0,Q.lookTo={yaw:0,pitch:.05})}let gn=new o,_n=new ce,vn=new me(tn,0),yn=new me(tn,-.12),bn=new R,xn=e=>{let t=r.getBoundingClientRect();_n.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),gn.setFromCamera(_n,T)},Sn=e=>{xn(e);let t=gn.intersectObjects(bt.map(e=>e.mesh),!1)[0];return t?t.object.userData.id:null},Cn=null,wn=null,Tn=e=>{Cn={x:e.clientX,y:e.clientY,moved:!1};try{r.setPointerCapture(e.pointerId)}catch{}},En=e=>{if(!Cn){let t=!1;Q.mode===`car`?(xn(e),wn=null,t=!Z&&gn.intersectObjects(Kt,!1).length>0):(wn=Q.trans?null:Sn(e),t=!!wn||Q.mode===`foot`&&pn()&&gn.intersectObject(xt,!0).length>0),r.style.cursor=t?`pointer`:`grab`;return}let t=e.clientX-Cn.x,n=e.clientY-Cn.y;!Cn.moved&&Math.hypot(t,n)<5||(Cn.moved=!0,Cn.x=e.clientX,Cn.y=e.clientY,r.style.cursor=`grabbing`,Q.mode===`overview`?Q.azT=U(Q.azT-t*.004,-.95,.95):(Q.lookTo=null,Q.yaw+=t*.0034,Q.pitch=U(Q.pitch+n*.0028,-.55,.55)))},Dn=e=>{let t=Cn;if(Cn=null,r.style.cursor=`grab`,!t||t.moved||Q.trans)return;if(Q.mode===`car`){if(xn(e),!Z&&gn.intersectObjects(Kt,!1).length)return h?.();gn.ray.intersectPlane(yn,bn)&&Math.abs(bn.x)<8.2&&Math.abs(bn.z-B)<1.3&&(Q.walkTo=new R(U(bn.x,-7.5,7.5),0,U(bn.z,1.37,2.13)),Q.walkDirect=!1,Q.lookTo=null);return}let n=Sn(e);if(n)return s?.(n);if(Q.mode===`foot`&&pn()&&gn.intersectObject(xt,!0).length)return p?.();if(!gn.ray.intersectPlane(vn,bn))return;let i=U(bn.x,-17.4,17.4),a=U(bn.z,-7.3,-.8);Math.abs(bn.x)>Pe||bn.z<Fe||bn.z>.3||(Q.mode===`overview`?mn(i,a)&&(Q.yaw=0,Q.pitch=0,on(`foot`,{x:i,z:a})):(Q.walkTo=new R(i,0,a),Q.walkDirect=!1,Q.lookTo=null))},On=e=>{Q.mode===`overview`&&(e.preventDefault(),Q.zoomT=U(Q.zoomT+e.deltaY*8e-4,.55,1.25))},kn={w:`f`,arrowup:`f`,s:`b`,arrowdown:`b`,a:`l`,d:`r`,arrowleft:`tl`,arrowright:`tr`},An=e=>{let t=kn[e.key.toLowerCase()];!t||e.metaKey||e.ctrlKey||/input|textarea/i.test(e.target.tagName)||(Q.keys[t]=e.type===`keydown`,Q.mode!==`overview`&&e.type===`keydown`&&e.preventDefault())};r.addEventListener(`pointerdown`,Tn),r.addEventListener(`pointermove`,En),r.addEventListener(`pointerup`,Dn),r.addEventListener(`pointercancel`,()=>{Cn=null}),r.addEventListener(`wheel`,On,{passive:!1}),window.addEventListener(`keydown`,An),window.addEventListener(`keyup`,An),r.style.cursor=`grab`,r.style.touchAction=`none`;function jn(e){let t=Q.keys;t.tl&&(Q.yaw+=1.9*e),t.tr&&(Q.yaw-=1.9*e);let n=+!!t.f-!!t.b,r=+!!t.r-!!t.l,i=0,a=0;if(n||r){Q.walkTo=null,Q.lookTo=null;let t=Math.sin(Q.yaw),o=Math.cos(Q.yaw),s=Math.hypot(n,r);i=(-t*n+o*r)/s*4.4*e,a=(-o*n-t*r)/s*4.4*e}else if(Q.walkTo){let t=Q.walkTo.x-Q.pos.x,n=Q.walkTo.z-Q.pos.z,r=Math.hypot(t,n),o=Math.min(r,5*e);r<.04?Q.walkTo=null:(i=t/r*o,a=n/r*o)}if(i||a){let t=Q.walkDirect&&Q.walkTo,n=!1;(t||mn(Q.pos.x+i,Q.pos.z))&&(Q.pos.x+=i,n=!0),(t||mn(Q.pos.x,Q.pos.z+a))&&(Q.pos.z+=a,n=!0),n?Q.bob+=e*9:Q.walkTo=null}if(Q.lookTo){let t=1-Math.exp(-e*5);Q.yaw+=Math.atan2(Math.sin(Q.lookTo.yaw-Q.yaw),Math.cos(Q.lookTo.yaw-Q.yaw))*t,Q.pitch+=(Q.lookTo.pitch-Q.pitch)*t}}function Mn(e){wt=(wt+e)%32;let t=wt,n,r=0;t<5?n=-48*(1-t/5)**3:t<21?(n=0,r=U(Math.min(t-6,19.5-t)/1.1,0,1)):n=t<26.5?48*((t-21)/5.5)**3:60,xt.position.x=n,xt.visible=t<26.5;let i=Ge(r)*.72;for(let e of St)e.leaf.position.x=e.x+e.dir*i}let Nn=null;if(!_)try{Nn=new Ce(v,new ne(1,1,{type:fe,samples:4})),Nn.addPass(new we(C,T));let e=new je(C,T,1,1);e.updateGtaoMaterial({radius:.7,distanceExponent:1.3,thickness:1.2,scale:1.1,samples:16}),e.blendIntensity=.85,Nn.addPass(e),Nn.addPass(new Ne)}catch{Nn=null}function Pn(){nn=r.clientWidth||1,rn=r.clientHeight||1,v.setSize(nn,rn,!1),Nn&&(Nn.setPixelRatio(v.getPixelRatio()),Nn.setSize(nn,rn)),T.aspect=nn/rn,T.updateProjectionMatrix()}let Fn=new ResizeObserver(Pn);Fn.observe(r),Pn();let In=0,Ln=performance.now();function Rn(e){In=requestAnimationFrame(Rn);let t=Math.min(1.5,(e-Ln)/1e3);for(Ln=e;t>5e-4;){let e=Math.min(.04,t);zn(e),t-=e}Nn?Nn.render():v.render(C,T)}function zn(e){let t=1-Math.exp(-e*5);Q.az+=(Q.azT-Q.az)*t,Q.zoom+=(Q.zoomT-Q.zoom)*t,Q.intro+=(Q.introT-Q.intro)*(1-Math.exp(-e*2.5)),Yt+=e,Se+=(+!!xe-Se)*(1-Math.exp(-e*2.2));let n=Se;C.background.copy(ye).lerp(be,n),re.intensity=1.25-.97*n,re.color.copy(se).lerp(le,n),re.groundColor.copy(pe).lerp(he,n),O.intensity=2.3-1.85*n,O.color.copy(M).lerp(ge,n);let r=Math.max(n*1.15,Q.mode!==`overview`&&(!Q.trans||P.visible)?1:0);for(let e of Ue)e.intensity=34*r;for(let e of jt)e.intensity=9+6*n;if(A.glass.emissiveIntensity=.06+.75*n,A.glass.emissive.copy(_e).lerp(ve,n),Q.mode!==`overview`&&!Q.trans&&jn(e),Q.mode===`car`){Z&&fn(e);for(let e of Bt)e.leaf.position.x=e.x+e.dir*.72*qt;let t=Math.sin(Yt*2.3)*.08*Jt+Math.sin(Yt*.9)*.008;Wt.forEach(e=>{e.rotation.x=t})}else Mn(e);if(an(),Q.trans){let t=Q.trans;t.t=Math.min(1,t.t+e/1.7);let n=Ge(t.t);T.position.lerpVectors(t.pos,$.pos,n),T.quaternion.slerpQuaternions(t.quat,$.quat,n),T.fov=t.fov+($.fov-t.fov)*n,Q.mode===`foot`&&(P.visible=t.t>.62),t.t>=1&&(Q.trans=null)}else T.position.copy($.pos),T.quaternion.copy($.quat),T.fov=$.fov,P.visible=Q.mode!==`overview`;T.updateProjectionMatrix();let i=Q.mode===`overview`||Q.trans&&!P.visible;Ve[0].visible=!i||Q.az>-.08,Ve[1].visible=!i||Q.az<.08;for(let t of bt)t.hover+=(+(t.id===wn)-t.hover)*(1-Math.exp(-e*10)),t.frame.scale.setScalar(1+t.hover*.035)}return Zt(a[0]),an(),T.position.copy($.pos),T.quaternion.copy($.quat),P.visible=!1,In=requestAnimationFrame(Rn),{setStation:Zt,setMode:on,focusExhibit:hn,enterCar:cn,startRide:dn,setNight(e,t){xe=!!e,t&&(Se=+!!xe)},skipRide(){Z&&Z.t<9.5&&(Z.t<5.2&&(Z.t=5.2),Z.swapped||(Z.swapped=!0,Zt(Z.to)),Z.t=9.5)},setIntro(e){Q.introT=+!!e},resetWalk(){Q.pos.set(-2,Be,-1.5),Q.yaw=-.45,Q.pitch=0,Q.walkTo=null,Q.lookTo=null},dispose(){cancelAnimationFrame(In),clearInterval(ut),Fn.disconnect(),window.removeEventListener(`keydown`,An),window.removeEventListener(`keyup`,An),r.removeEventListener(`pointerdown`,Tn),r.removeEventListener(`pointermove`,En),r.removeEventListener(`pointerup`,Dn),r.removeEventListener(`wheel`,On),Xt.forEach(e=>e.dispose()),v.dispose()}}}export{lt as createWorld};