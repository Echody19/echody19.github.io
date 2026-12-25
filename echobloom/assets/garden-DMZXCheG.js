import"./page-audio-tNwLgQp2.js";import"./flower-store-Dii8ybvP.js";import{C as e,S as t,T as n,_ as r,a as i,b as a,d as o,f as s,g as c,h as l,l as u,m as d,n as f,o as ee,p,r as te,s as ne,t as m,u as h,v as g,w as _,x as v,y as re}from"./GLTFLoader-C0lM5fJn.js";var y=document.querySelector(`#garden-sidebar-content`),b=document.querySelector(`[data-garden-view="echo"]`),x=document.querySelector(`[data-garden-view="today"]`),ie=document.querySelector(`#garden-brand`),ae=document.querySelector(`#garden-welcome`),oe=document.querySelector(`#back-home-button`),S=document.querySelector(`.garden-layout`),se=document.querySelector(`.garden-sidebar`),C=document.querySelector(`#garden-sidebar-toggle`),ce=document.querySelector(`#garden-sidebar-resizer`),w=window.localStorage.getItem(`garden-username`)||`Echody`,T=window.localStorage.getItem(`garden-sidebar-width`),E=T===null?null:Number(T),D=[`坚持`,`比赛`,`遗憾`,`继续`,`朋友`,`练习`,`成长`,`调整`];E!==null&&Number.isFinite(E)&&F(E);function le(e=D){return e.map(e=>`<li>${N(e)}</li>`).join(``)}function O(){let e=document.createElement(`span`),t=document.createElement(`span`),n=document.createElement(`span`);e.textContent=`欢迎来到`,t.className=`garden-username`,t.textContent=w,n.textContent=`的花园`,ae.replaceChildren(e,t,n)}function k(){let e=A();I(!1),P(x),y.innerHTML=`
    <article class="today-flower" aria-labelledby="today-flower-heading">
      <h2 id="today-flower-heading">今日花事</h2>

      <section class="flower-card" aria-labelledby="flower-name-title">
        <h3 id="flower-name-title">今日花名</h3>
        <p>${N(e.flowerName)}</p>
      </section>

      <section class="flower-card" aria-labelledby="flower-date-title">
        <h3 id="flower-date-title">生成日期</h3>
        <p>${function(e){let t=e?new Date(e):new Date;return Number.isNaN(t.getTime())?new Date().toLocaleDateString(`zh-CN`):t.toLocaleDateString(`zh-CN`,{year:`numeric`,month:`2-digit`,day:`2-digit`})}(e.generatedAt)}</p>
      </section>

      <section class="flower-card" aria-labelledby="flower-language-title">
        <h3 id="flower-language-title">今日花语</h3>
        <p>${N(e.flowerLanguage)}</p>
      </section>

      <section class="flower-card" aria-labelledby="flower-stats-title">
        <h3 id="flower-stats-title">花朵特征</h3>
        <ul class="flower-stats">
          ${n(e)}
        </ul>
      </section>

      <section class="flower-card" aria-labelledby="flower-observation-title">
        <h3 id="flower-observation-title">花灵观察</h3>
        ${j(e.observation)}
      </section>

      <section class="flower-card" aria-labelledby="flower-download-title">
        <h3 id="flower-download-title">模型下载</h3>
        <button type="button">下载 STL</button>
      </section>
    </article>
  `}function A(){return window.EchoBloomFlowerStore?.getLatestGardenFlower()||window.EchoBloomFlowerStore?.getFallbackFlower()}function ue(e){let t=e.flatMap(e=>e.keywords||[]).map(e=>String(e||``).trim()).filter(Boolean);if(!t.length)return D;let n=new Map;return t.forEach(e=>{n.set(e,(n.get(e)||0)+1)}),[...n.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>e).slice(0,8)}function de(e,t){if(!e.length)return[`这段时间的花园还在等待新的花朵。`,`和花灵聊完后，把今日花朵放进花园，这里就会开始记录你的变化。`];let n=tt(t);return[`这段时间，花园里已经留下 ${e.length===1?`1 朵花`:`${e.length} 朵花`}。`,`${n.label}最明显，平均值是 ${n.value}，它正在成为这片花园当前最清晰的底色。`]}function et(e,t){let n=t[0];if(!e.length)return[`第一朵真正放入花园的花，会成为这里的起点。`,`它不需要很完美，只需要诚实地记录今天的你。`];let r=function(e){return M(e)[0]||``}(n.observation);return[`最近开放的是「${n.flowerName}」。`,r||`花灵已经把最近的心事收进了花里，等你慢慢回看。`]}function tt(e){let t=window.EchoBloomFlowerStore?.dimensions||[],n={label:`成长感`,value:0};return!t.length||!e.length?n:t.map(t=>({label:t.label,value:Math.round(e.reduce((e,n)=>e+(Number(n.traits?.[t.key])||0),0)/e.length)})).sort((e,t)=>t.value-e.value)[0]||n}function j(e){return M(e).map(e=>`<p>${N(e)}</p>`).join(``)}function M(e){return(Array.isArray(e)?e:String(e||``).split(/\n+/)).map(e=>e.trim()).filter(Boolean).slice(0,4)}function N(e){return String(e||``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function P(e){[b,x].forEach(t=>{t.toggleAttribute(`aria-current`,t===e)})}function F(e){let t=Math.min(Math.max(e,340),840);S.style.setProperty(`--garden-sidebar-width`,`${t}px`),window.localStorage.setItem(`garden-sidebar-width`,String(t))}function I(e){S.classList.toggle(`is-sidebar-content-collapsed`,e),C.textContent=`×`,C.setAttribute(`aria-label`,e?`展开侧栏内容`:`收起侧栏内容`),y.toggleAttribute(`hidden`,e)}b.addEventListener(`click`,function(){let e=window.EchoBloomFlowerStore?.getGardenFlowers()||[],t=e.length?e:[A()],n=ue(t),r=de(e,t),i=et(e,t);I(!1),P(b),y.innerHTML=`
    <article class="today-flower" aria-labelledby="garden-echo-heading">
      <h2 id="garden-echo-heading">花园回响</h2>

      <section class="flower-card" aria-labelledby="time-range-title">
        <h3 id="time-range-title">时间切换</h3>
        <label class="time-select">
          <span>查看范围</span>
          <select name="time-range">
            <option>本周</option>
            <option>本月</option>
            <option>本季</option>
            <option>本年</option>
          </select>
        </label>
      </section>

      <section class="flower-card" aria-labelledby="garden-impression-title">
        <h3 id="garden-impression-title">花园印象</h3>
        ${j(r)}
      </section>

      <section class="flower-card" aria-labelledby="stage-keywords-title">
        <h3 id="stage-keywords-title">阶段关键词</h3>
        <ul class="keyword-list">
          ${le(n)}
        </ul>
      </section>

      <section class="flower-card" aria-labelledby="garden-spirit-echo-title">
        <h3 id="garden-spirit-echo-title">花灵回响</h3>
        ${j(i)}
      </section>
    </article>
  `}),x.addEventListener(`click`,k),ie.addEventListener(`dblclick`,function(){let e=window.prompt(`请输入新的用户名`,w);if(!e)return;let t=e.trim();t&&(w=t,window.localStorage.setItem(`garden-username`,w),O())}),oe.addEventListener(`click`,function(){window.location.href=`index.html`}),C.addEventListener(`click`,function(){I(!S.classList.contains(`is-sidebar-content-collapsed`))}),ce.addEventListener(`pointerdown`,function(e){let t=e.clientX,n=se.getBoundingClientRect().width;function r(e){F(n+e.clientX-t)}function i(){document.body.classList.remove(`is-resizing-sidebar`),window.removeEventListener(`pointermove`,r),window.removeEventListener(`pointerup`,i)}document.body.classList.add(`is-resizing-sidebar`),window.addEventListener(`pointermove`,r),window.addEventListener(`pointerup`,i),e.preventDefault()}),O(),k();var L=document.querySelector(`#garden-stage-model`),nt=document.querySelector(`#garden-stage-model-status`),rt=`./models/hua.glb`,it=[`instance_0`,`instance_36`,`instance_37`,`instance_63`,`instance_64`,`instance_65`,`instance_66`,`instance_67`,`instance_68`,`instance_69`,`instance_70`,`instance_71`],R=78.74016,z=7,at=.2,ot=.48,st=.72,ct=new _(0,1,0),B=new a,V={columns:3,rows:4,cellColumns:7,cellRows:5,frameY:.35,paddingX:.08,paddingZ:.06,minBedWidth:.4,minBedDepth:.28};L&&function(e,n){let r=new t,i=new re(36,1,.1,200);i.position.set(0,6,10);let a=new te({antialias:!0,alpha:!0});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.setClearColor(0,0),a.outputColorSpace=v,a.shadowMap.enabled=!0,a.shadowMap.type=1,e.append(a.domElement);let s=new f(i,a.domElement);s.enableDamping=!0,s.dampingFactor=.06,s.target.set(0,.55,0),s.enablePan=!0,s.screenSpacePanning=!0,s.minDistance=.25,s.maxDistance=12,s.minPolarAngle=0,s.maxPolarAngle=Math.PI,s.panSpeed=1.25,s.rotateSpeed=.85,s.zoomSpeed=1.8,`zoomToCursor`in s&&(s.zoomToCursor=!0),s.mouseButtons={LEFT:l.ROTATE,MIDDLE:l.DOLLY,RIGHT:l.PAN};let c=new o;r.add(c),lt(r),d(),window.addEventListener(`resize`,d);let u=[];new m().loadAsync(rt).then(e=>{let t=e.scene;u.push(...dt(t,i)),rn(t),cn(t),c.add(t),sn(t,i,s),nn(u,i),n&&(n.hidden=!0)}).catch(e=>{console.error(e);let t=ut();cn(t),c.add(t),sn(t,i,s),n&&(n.hidden=!0)}),a.setAnimationLoop(function(){s.update(),u.forEach(e=>on(e,i)),a.render(r,i)});function d(){let t=Math.max(e.clientWidth,1),n=Math.max(e.clientHeight,1);i.aspect=t/n,i.updateProjectionMatrix(),a.setSize(t,n,!1)}}(L,nt);function lt(e){e.add(new s(`#ffffff`,`#d8e7c9`,2.4));let t=new h(`#fff1d8`,3);t.position.set(3.6,6,4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),e.add(t);let n=new h(`#d9ddff`,1.1);n.position.set(-4,3,-2.5),e.add(n)}function ut(){let t=new o,n=new g({color:`#d9edc8`,roughness:.82}),i=new g({color:`#5f9856`,roughness:.72}),a=[`#f4a5bf`,`#f1d26f`,`#8db9eb`,`#e8a85b`],s=new r(new ee(6.6,.08,4.6),n);s.name=`fallback garden ground`,t.add(s);for(let n=0;n<V.rows;n+=1)for(let o=0;o<V.columns;o+=1){let s=(o-1)*1.8,c=(n-1.5)*.92,l=new r(new u(.025,.035,.38,10),i);l.name=`fallback stem`,l.position.set(s,.24,c),t.add(l);let d=new g({color:a[(n+o)%a.length],roughness:.64}),f=new r(new e(.14,14,8),d);f.name=`hua fallback bloom`,f.position.set(s,.48,c),f.scale.set(1.25,.55,1.25),t.add(f)}return t}function dt(e,t){let n=[];return e.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material],r=t.some(U);e.castShadow=!r,e.receiveShadow=!0,t.forEach(e=>{if(!e)return;let t=U(e);e.side=2,e.depthWrite=t,t&&(e.transparent=!1,e.alphaTest=.08,e.opacity=1,e.map&&(e.map.colorSpace=v,e.map.needsUpdate=!0)),e.needsUpdate=!0}),r&&(e.matrixAutoUpdate=!0,e.frustumCulled=!1,n.push(e))}),en(n)}function en(e){let t=new Map;return e.forEach(e=>{if(!e.parent)return;let n=`${e.parent.uuid}:${H(e.name)}`,r=t.get(n)||[];r.push(e),t.set(n,r)}),[...t.values()].map(tn)}function H(e=``){return e.replace(/\.\d+$/,``)}function tn(e){let t=e[0].parent,n=new i;t.updateMatrixWorld(!0),e.forEach(e=>{e.updateMatrixWorld(!0),n.union(new i().setFromObject(e))});let r=n.getCenter(new _),a=new o;return a.name=`${H(e[0].name)} billboard pivot`,a.position.copy(t.worldToLocal(r.clone())),t.add(a),e.forEach(e=>{a.attach(e)}),a}function nn(e,t){t.updateMatrixWorld(!0),e.forEach(e=>{e.updateMatrixWorld(!0);let n=q(e,t);e.userData.faceCameraInitialYaw=J(n),e.userData.faceCameraInitialQuaternion=e.quaternion.clone()})}function U(e){return e?e.name?.toLowerCase().includes(`hua`)||!!e.map:!1}function rn(e){let t=new p({color:`#111111`,transparent:!0,opacity:.92,depthWrite:!1}),n=0;if(it.forEach(r=>{let i=e.getObjectByName(r);i&&!i.getObjectByName(`hua-original-plot-frame`)&&(i.add(W(t)),n+=1)}),n>0)return;let r=e.getObjectByName(`SketchUp`)||e,i=new o;i.name=`hua-original-plot-frames-fallback`,[[0,-78.74016],[629.9213,-78.74016],[1259.843,-78.74016],[0,393.7008],[629.9213,393.7008],[1259.843,393.7008],[0,866.1417],[629.9213,866.1417],[1259.843,866.1417],[0,1338.583],[629.9213,1338.583],[1259.843,1338.583]].forEach(([e,n])=>{let r=W(t);r.position.set(e,0,-n),i.add(r)}),r.add(i)}function W(e){let t=new d(new ne().setFromPoints(an()),e);return t.name=`hua-original-plot-frame`,t.renderOrder=3,t}function an(){let e=[],t=z*R,n=R,r=6*R;for(let t=0;t<=z;t+=1){let i=t*R;G(e,i,n,i,r)}for(let n=1;n<=6;n+=1){let r=n*R;G(e,0,r,t,r)}return e}function G(e,t,n,r,i){e.push(K(t,n),K(r,i))}function K(e,t){return new _(e,at,-t)}function q(e,t){let n=new _,r=new _,i=new a,o=new _;return e.getWorldPosition(n),t.getWorldPosition(r),e.parent?.getWorldQuaternion(i),o.copy(r).sub(n),o.y=0,o.lengthSq()<=1e-4?o.set(0,0,1):o.normalize().applyQuaternion(i.invert())}function J(e){return Math.atan2(e.x,e.z)}function on(e,t){let n=q(e,t),r=e.userData.faceCameraInitialQuaternion,i=e.userData.faceCameraInitialYaw;if(!r||i===void 0)return;let a=J(n)-i;B.setFromAxisAngle(ct,a),e.quaternion.copy(r).premultiply(B),e.updateMatrix()}function sn(e,t,n){let r=new i().setFromObject(e),a=r.getSize(new _),o=r.getCenter(new _),s=Math.max(a.length()*.5,1),l=c.degToRad(t.fov),u=2*Math.atan(Math.tan(l/2)*t.aspect),d=Math.max(s/Math.sin(l/2),s/Math.sin(u/2)),f=new _(o.x,r.min.y+a.y*.2,o.z+a.z*.08),ee=new _(.04,.58,.82).normalize(),p=d*ot;n.target.copy(f),t.position.copy(f).addScaledVector(ee,p),t.near=Math.max(p/180,.01),t.far=Math.max(p*18,100),t.updateProjectionMatrix(),n.minDistance=Math.max(p*.08,.18),n.maxDistance=Math.max(d*st,p*1.02),n.update()}function cn(e){let t=new i().setFromObject(e),n=t.getSize(new _),r=t.getCenter(new _),a=Math.max(n.x,n.z)||1,o=n.y||1,s=Math.min(7.2/a,2.6/o);e.scale.setScalar(s),e.position.set(-r.x*s,-r.y*s,-r.z*s);let c=new i().setFromObject(e);e.position.y-=c.min.y,e.position.y-=.08}var Y=document.querySelector(`#garden-sidebar-content`),ln=document.querySelectorAll(`[data-garden-view]`),un=e=>`./${e}`,X=`models/meigui.glb`,dn=un(X),Z={loaded:!1,error:``,meshCount:0,materialCount:0,partCounts:{stem:0,petal:0,leaf:0,sepal:0,head:0},maxPetalLayer:1},er=[{key:`growth`,label:`Growth`,meaning:`成长感`,target:`花瓣层数。低值只显示外层花瓣，高值逐步显示完整花瓣层。`},{key:`hope`,label:`Hope`,meaning:`希望感`,target:`朝向。控制玫瑰整体面向左侧、正前或右侧。`},{key:`connection`,label:`Connection`,meaning:`连接感`,target:`叶片展开。叶片向外舒展，枝叶连接感更强。`},{key:`resilience`,label:`Resilience`,meaning:`韧性`,target:`茎干高度。轻微拉高花茎，同时花头/花瓣整体随茎顶上移。`},{key:`calm`,label:`Calm`,meaning:`平静感`,target:`左右摇摆。数值越高，风中摆动越小、越稳定。`},{key:`curiosity`,label:`Curiosity`,meaning:`探索欲`,target:`花瓣收拢。数值越高，花瓣越向内收。`},{key:`acceptance`,label:`Acceptance`,meaning:`自我接纳`,target:`颜色灰度。数值越高颜色越饱满，数值越低越灰。`},{key:`doubt`,label:`Doubt`,meaning:`自我怀疑`,target:`低头姿态。当前先控制整株玫瑰微微低头。`}];Y&&(Q(),async function(){try{let e=await new m().loadAsync(dn),t=new Set;e.scene.traverse(e=>{let n=ar(e),r=or(e);n in Z.partCounts&&(Z.partCounts[n]+=1),r&&(Z.maxPetalLayer=Math.max(Z.maxPetalLayer,r)),e.isMesh&&(Z.meshCount+=1,cr(e.material).forEach(e=>t.add(e)))}),Z.materialCount=t.size,Z.loaded=!0}catch(e){console.error(e),Z.error=`模型信息读取失败`}Q()}(),ln.forEach(e=>{e.addEventListener(`click`,()=>{window.requestAnimationFrame(Q)})}));function Q(){Y.querySelector(`[data-garden-model-panel]`)?.remove();let e=document.createElement(`article`);e.className=`today-flower garden-model-panel`,e.dataset.gardenModelPanel=`true`,e.innerHTML=`
    <h2>模型预览</h2>

    <section class="flower-card garden-model-card" aria-labelledby="garden-model-status-title">
      <h3 id="garden-model-status-title">模型状态</h3>
      <dl class="garden-model-stats">
        <div>
          <dt>文件</dt>
          <dd>${X}</dd>
        </div>
        <div>
          <dt>网格 / 材质</dt>
          <dd>${Z.loaded?`${Z.meshCount} / ${Z.materialCount}`:`读取中`}</dd>
        </div>
        <div>
          <dt>可识别部件</dt>
          <dd>${rr()}</dd>
        </div>
      </dl>
      ${ir()}
    </section>

    <section class="flower-card garden-model-card" aria-labelledby="garden-model-mapping-title">
      <h3 id="garden-model-mapping-title">八维映射</h3>
      <div class="garden-mapping-list">
        ${er.map(tr).join(``)}
      </div>
    </section>

  `,Y.append(e)}function tr(e){let t=nr(e.key);return`
    <article class="garden-mapping-row">
      <div class="garden-mapping-title">
        <strong>${e.label}</strong>
        <span>${e.meaning}</span>
      </div>
      <p>${e.target}</p>
      <span class="binding-pill ${t.ok?`is-ok`:`is-limited`}">${t.text}</span>
    </article>
  `}function nr(e){let{partCounts:t,maxPetalLayer:n,materialCount:r}=Z;return{growth:t.petal?{ok:!0,text:`已绑定：${n} 层花瓣 / ${t.petal} 个花瓣`}:{ok:!1,text:`受限：未找到花瓣`},hope:{ok:!0,text:`已绑定：整株朝向`},connection:t.leaf?{ok:!0,text:`已绑定：${t.leaf} 个叶片/叶组`}:{ok:!1,text:`受限：未找到叶片`},resilience:t.stem?{ok:!0,text:`已绑定：${t.stem} 个花茎 + 花头上移`}:{ok:!1,text:`受限：未找到花茎`},calm:{ok:!0,text:`已绑定：左右摇摆幅度`},curiosity:t.petal?{ok:!0,text:`已绑定：${t.petal} 个花瓣收拢`}:{ok:!1,text:`受限：未找到花瓣`},acceptance:r?{ok:!0,text:`已绑定：${r} 个材质灰度`}:{ok:!1,text:`受限：未找到材质`},doubt:{ok:!0,text:`已绑定：整株低头姿态`}}[e]}function rr(){if(Z.error)return Z.error;if(!Z.loaded)return`读取中`;let{partCounts:e}=Z;return[`花茎 ${e.stem}`,`花瓣 ${e.petal}`,`叶片 ${e.leaf}`,`花托 ${e.sepal}`].join(` / `)}function ir(){if(Z.error)return`<p class="garden-model-warning">${Z.error}</p>`;if(!Z.loaded)return``;let e=[],{partCounts:t}=Z;return t.petal||e.push(`没有识别到花瓣对象，Growth/Curiosity 不能控制花瓣层数和收拢。`),e.length?`<p class="garden-model-warning">${e.join(` `)}</p>`:``}function ar(e){let t=dr(e.name),n=dr(lr(e));return $(t,[`petal`,`花瓣`,`花瓣层`,`layer`])||ur(t)?`petal`:$(t,[`stem`,`stalk`,`花茎`,`花枝`])?`stem`:$(t,[`sepal`,`calyx`,`花托`,`萼片`])?`sepal`:$(t,[`head`,`flowerhead`,`flower_head`,`花头`,`花朵`])?`head`:$(t,[`leaf`,`leaves`,`叶子`,`叶片`])?`leaf`:$(n,[`petal`,`花瓣`,`花瓣层`,`layer`])||ur(n)?`petal`:$(n,[`leaf`,`leaves`,`叶子`,`叶片`])?`leaf`:$(n,[`stem`,`stalk`,`花茎`,`花枝`])?`stem`:$(n,[`sepal`,`calyx`,`花托`,`萼片`])?`sepal`:`unknown`}function or(e){let t=`${e.name} ${lr(e)}`,n=t.match(/花瓣第([一二三四五六七八九十0-9]+)层/)??t.match(/第([一二三四五六七八九十0-9]+)层/);return n?sr(n[1]):null}function sr(e){let t={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10};if(/^\d+$/.test(e))return Number(e);if(e===`十`)return 10;if(e.includes(`十`)){let[n,r]=e.split(`十`);return(n?t[n]:1)*10+(r?t[r]:0)}return t[e]??null}function cr(e){return Array.isArray(e)?e:[e]}function lr(e){let t=[],n=e;for(;n;)n.name&&t.push(n.name),n=n.parent;return t.join(`/`)}function $(e,t){return t.some(t=>e.includes(t.toLowerCase()))}function ur(e){return/花瓣第[一二三四五六七八九十0-9]+层/.test(e)||/第[一二三四五六七八九十0-9]+层/.test(e)}function dr(e){return String(e||``).toLowerCase()}