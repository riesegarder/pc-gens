(() => {
  const V = 17;
  const LIGHT = document.contentType === 'text/plain' || /\/robots\.txt$/.test(location.pathname);
  const API = 'https://api.tungsten.run/v1', FPK = '__tgFp';
  try { const o0 = XMLHttpRequest.prototype.setRequestHeader; if (!o0.__tg) { const w = function (k, v) { if (/^x-fingerprint$/i.test(k) && v) { try { localStorage.setItem(FPK, String(v)); localStorage.setItem(FPK + 'T', String(Date.now())); } catch (e) { } } return o0.apply(this, arguments); }; w.__tg = 1; XMLHttpRequest.prototype.setRequestHeader = w; } } catch (e) { }
  const wpReq = w => { try { const c = w.webpackChunk_N_E; if (!c || !c.push) return null; let req = null; c.push([['tgfp' + Date.now() + Math.random()], {}, r => { req = r; }]); return req; } catch (e) { return null; } };
  const fpOf = async w => {
    const req = wpReq(w); if (!req || !req.m) return null; let id = null;
    for (const k of Object.keys(req.m)) { const mm = /new\(\w+\((\d+)\)\)\.th\(\)\.get\(\)\.then\(\w+=>\w+\.thumbmark\)/.exec(String(req.m[k])); if (mm) { id = mm[1]; break; } }
    if (!id) for (const k of Object.keys(req.m)) { const src = String(req.m[k]); if (/"thumbmark"/.test(src) && /th:function/.test(src)) { id = k; break; } }
    if (!id) return null; const T = req(id) && req(id).th; if (!T) return null;
    const r = await new T().get(); return r && r.thumbmark ? String(r.thumbmark) : null;
  };
  const fpSave = v => { try { localStorage.setItem(FPK, v); localStorage.setItem(FPK + 'T', String(Date.now())); } catch (e) { } };
  const fpStored = () => { try { const v = localStorage.getItem(FPK), t = Number(localStorage.getItem(FPK + 'T') || 0); return v && Date.now() - t < 3 * 864e5 ? v : null; } catch (e) { return null; } };
  let fpJob = null;
  const getFp = () => {
    const have = fpStored(); if (have) return Promise.resolve(have);
    if (fpJob) return fpJob;
    fpJob = (async () => {
      if (!LIGHT) { const v = await fpOf(window).catch(() => null); if (v) { fpSave(v); return v; } }
      const f = document.createElement('iframe'); f.src = '/generator'; f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;left:-9999px;top:0;width:400px;height:700px;border:0;opacity:0;pointer-events:none';
      document.body.append(f); relayLast = 'reading Tungsten\'s device ID…'; if (LIGHT) drawRelay();
      try {
        for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 500)); let v = null; try { if (f.contentWindow && f.contentWindow.webpackChunk_N_E) v = await fpOf(f.contentWindow); } catch (e) { } if (v) { fpSave(v); return v; } }
        try { const v = f.contentWindow.localStorage.getItem(FPK); if (v) return v; } catch (e) { }
        return null;
      } finally { f.remove(); }
    })().finally(() => { fpJob = null; });
    return fpJob;
  };
  let relayN = 0, relayLast = '';
  const api = async m => {
    const u = new URL(API + String(m.path || '/'));
    for (const [k, v] of Object.entries(m.params || {})) if (v != null && v !== '') (Array.isArray(v) ? v : [v]).forEach(x => u.searchParams.append(k, String(x)));
    const o = { method: m.method || 'GET', credentials: 'include', headers: {} };
    if (m.upload && m.upload.blob instanceof Blob) { const fd = new FormData(); fd.append('file', new File([m.upload.blob], m.upload.name || 'image.png', { type: m.upload.blob.type || 'image/png' })); o.body = fd; }
    else if (m.body !== undefined) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(m.body); }
    if (m.fp) { const fp = await getFp(); if (!fp) return { ok: false, status: 0, data: { detail: 'Could not read Tungsten\'s device ID. Open tungsten.run/generator once, tap the helper bookmark there, then try again.' }, headers: {} }; o.headers['x-fingerprint'] = fp; }
    const r = await fetch(u.href, o); const txt = await r.text(); let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt.slice(0, 2000); }
    const headers = {}; for (const k of ['x-next-cursor', 'x-next-page', 'x-total', 'x-total-pages', 'x-page']) { const v = r.headers.get(k); if (v != null) headers[k] = v; }
    relayN++; relayLast = (o.method + ' ' + m.path).slice(0, 60) + ' → ' + r.status; if (LIGHT) drawRelay();
    return { ok: r.ok, status: r.status, data, headers };
  };
  if (window.__tgPaste) { if (window.__tgPaste.dataset.v === String(V)) { window.__tgPaste.style.display = ''; return; } window.__tgPaste.style.display = 'none'; }
  const LIMIT = 2 * 1024 * 1024 - 20000;
  const say = (t, bad, warn) => {
    msg.textContent = t; msg.style.color = bad ? '#f48771' : warn ? '#e2c08d' : '#89d185'; msg.style.opacity = '1'; msg.style.visibility = 'visible'; place();
    clearTimeout(say.t); say.t = setTimeout(() => { msg.style.opacity = '0'; setTimeout(() => { if (msg.style.opacity === '0') msg.style.visibility = 'hidden'; }, 300); }, bad || warn ? 7000 : 3500);
  };
  const fit = async blob => {
    if (blob.size <= LIMIT && /image\/(png|webp)/.test(blob.type)) return { b: blob, how: blob.type === 'image/png' ? 'PNG, lossless' : 'WebP' };
    const img = await createImageBitmap(blob);
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const enc = (cv, q) => new Promise(r => cv.toBlob(r, 'image/webp', q));
    const okb = b => b && b.type === 'image/webp' && b.size <= LIMIT;
    let b = await enc(c, 1);
    if (okb(b)) return { b, how: 'WebP, lossless' };
    const orig = g.getImageData(0, 0, c.width, c.height);
    const c2 = document.createElement('canvas'); c2.width = c.width; c2.height = c.height; const g2 = c2.getContext('2d');
    for (const step of [2, 4, 8, 16]) {
      const d = new ImageData(new Uint8ClampedArray(orig.data), c.width, c.height); const px = d.data;
      for (let i = 0; i < px.length; i += 4) { px[i] = Math.round(px[i] / step) * step; px[i + 1] = Math.round(px[i + 1] / step) * step; px[i + 2] = Math.round(px[i + 2] / step) * step; }
      g2.putImageData(d, 0, 0); b = await enc(c2, 1);
      if (okb(b)) return { b, how: `WebP, colours within ${step / 2}/255`, lossy: step > 4 };
    }
    for (const q of [0.95, 0.9, 0.85, 0.75]) {
      b = await enc(c, q);
      if (okb(b)) return { b, how: `WebP ${Math.round(q * 100)}% (lossy): too big for Tungsten otherwise`, lossy: true };
    }
    throw new Error('image too large for Tungsten (2 MB) even as WebP');
  };
  const shown = e => !!e && e.getClientRects().length > 0;
  const target = label => {
    const lab = [...document.querySelectorAll('div,p,span,label')].find(e => e.childElementCount === 0 && e.textContent.trim() === label && shown(e));
    if (!lab) return null;
    return [...document.querySelectorAll('input[type=file]')].find(i => shown(i.parentElement) && (lab.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING)) || null;
  };
  const fiberOf = el => { const k = Object.keys(el).find(x => x.startsWith('__reactFiber$')); return k ? el[k] : null; };
  const isSrc = pr => pr && typeof pr === 'object' && typeof pr.onChange === 'function' && 'uploadInputs' in pr && 'data' in pr;
  const liveOf = f => {
    if (!f.alternate) return f;
    let r = f; for (let i = 0; r.return && i < 3000; i++) r = r.return;
    const root = r.stateNode && r.stateNode.current; if (!root) return f;
    const st = [root]; let n = 0;
    while (st.length && n++ < 100000) { const x = st.pop(); if (!x) continue; if (x === f || x === f.alternate) return x; st.push(x.sibling, x.child); }
    return f;
  };
  const srcProps = () => {
    const lab = [...document.querySelectorAll('div,p,span,label')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Image Source' && shown(e));
    if (!lab) return null;
    const near = [...document.querySelectorAll('input[type=file],img,button')].filter(e => (shown(e) || shown(e.parentElement)) && (lab.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING)).slice(0, 12);
    for (const el of near) {
      let f = fiberOf(el);
      for (let i = 0; f && i < 40; i++, f = f.return) if (isSrc(f.memoizedProps)) return liveOf(f).memoizedProps;
    }
    return null;
  };
  const MK = '__tgPasteMask';
  const recall = () => { try { return JSON.parse(localStorage.getItem(MK) || 'null'); } catch (e) { return null; } };
  const remember = m => { try { localStorage.setItem(MK, JSON.stringify(m)); } catch (e) { } };
  const dataUrl = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  const getBlob = async src => {
    if (/^(data|blob):/.test(src)) return (await fetch(src)).blob();
    let last = null;
    for (const credentials of /(^|\.)tungsten\.run$/.test(new URL(src, location.href).hostname) ? ['include', 'omit'] : ['omit', 'include']) {
      try { const r = await fetch(src, { mode: 'cors', cache: 'no-cache', credentials }); if (!r.ok) throw new Error('HTTP ' + r.status); const b = await r.blob(); if (b.type.startsWith('image/') || b.size > 2000) return b; last = new Error('not a picture (' + b.type + ')'); }
      catch (e) { last = e; }
    }
    throw last;
  };
  const imgEl = (src, cors) => new Promise((ok, no) => { const i = new Image(); if (cors) i.crossOrigin = cors === true ? 'anonymous' : cors; i.onload = () => ok(i); i.onerror = () => no(new Error('could not load the picture')); i.src = src; });
  const loadImg = async src => {
    try { const b = await getBlob(src); const u = URL.createObjectURL(b); try { return await imgEl(u); } finally { setTimeout(() => URL.revokeObjectURL(u), 2000); } }
    catch (e) { try { return await imgEl(src, 'use-credentials'); } catch (e2) { return imgEl(src, 'anonymous'); } }
  };
  const STACK = [[19, 167, 240], [240, 19, 122]];
  const split = async blob => {
    const img = await createImageBitmap(blob); const W = img.width, T = img.height;
    if (W < 16 || T < 12 || (T - 8) % 2) return null; const H = (T - 8) / 2;
    const c = document.createElement('canvas'); c.width = W; c.height = 8; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, -2 * H);
    const row = g.getImageData(0, 4, W, 1).data; const n = Math.min(Math.floor(W / 8), 16);
    for (let i = 0; i < n; i++) { const k = (i * 8 + 4) * 4, want = STACK[i % 2]; if (want.some((v, j) => Math.abs(row[k + j] - v) > 40)) return null; }
    const pic = document.createElement('canvas'); pic.width = W; pic.height = H; pic.getContext('2d').drawImage(img, 0, 0);
    const mask = document.createElement('canvas'); mask.width = W; mask.height = H; const mg = mask.getContext('2d'); mg.drawImage(img, 0, -H);
    const id = mg.getImageData(0, 0, W, H); const a = id.data; let any = false;
    for (let i = 0; i < a.length; i += 4) { const v = Math.max(a[i], a[i + 1], a[i + 2]); a[i] = 20; a[i + 1] = 60; a[i + 2] = 255; a[i + 3] = v; if (v) any = true; }
    mg.putImageData(id, 0, 0);
    return { pic: await new Promise(r => pic.toBlob(r, 'image/png')), mask: any ? mask : null, W, H };
  };
  const putWithMask = async (st) => {
    const P = srcProps();
    if (!P) { await put(st.pic, 'Image Source', true); return say('Picture in, but the mask could not be set (Tungsten\'s page changed): draw it with Inpaint', false, true); }
    const { b, how, lossy } = await fit(st.pic);
    const imageUri = await dataUrl(b); const maskUri = st.mask.toDataURL('image/webp', 1);
    const denoise = P.data?.denoise || Number(localStorage.getItem(MK + 'D')) || 1;
    P.onChange({ imageUri, imageUUID: undefined, maskUri, maskUUID: undefined, width: st.W, height: st.H, denoise });
    if (P.onImageSizeDetect) P.onImageSizeDetect(st.W, st.H);
    remember({ uri: maskUri, uuid: null, w: st.W, h: st.H }); seen = maskUri;
    say('Picture + mask in Image Source (' + Math.round(b.size / 1024) + ' KB, ' + how + ')', false, lossy);
  };
  const reuseMask = async () => {
    const P = srcProps(), m = recall();
    if (!m) return say('No mask yet: paste one from Studio or draw one with Inpaint', true);
    if (!P) return say('Could not reach Image Source (Tungsten\'s page changed)', true);
    const d = P.data; if (!d || !d.imageUri) return say('Put a picture in Image Source first', true);
    if (m.uuid && m.w === d.width && m.h === d.height) { P.onChange({ ...d, maskUri: m.uri, maskUUID: m.uuid }); seen = m.uri; return say('Mask reused'); }
    const img = await loadImg(m.uri);
    const c = document.createElement('canvas'); c.width = d.width || img.naturalWidth; c.height = d.height || img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const uri = c.toDataURL('image/webp', 1); P.onChange({ ...d, maskUri: uri, maskUUID: undefined }); seen = uri;
    say('Mask reused' + (img.naturalWidth && Math.abs(img.naturalWidth / img.naturalHeight - c.width / c.height) > 0.02 ? ' (stretched: the picture has another shape)' : ''));
  };
  let seen = null;
  const watch = () => {
    if (linked() && Date.now() - (watch.t || 0) > 5000) { watch.t = Date.now(); toStudioPost({ type: 'here' }); }
    if (bar.style.display === 'none') return;
    const P = srcProps(); const d = P && P.data;
    if (d && d.denoise) try { localStorage.setItem(MK + 'D', String(d.denoise)); } catch (e) { }
    if (d && d.maskUri && d.maskUri !== seen) { seen = d.maskUri; remember({ uri: d.maskUri, uuid: d.maskUUID || null, w: d.width, h: d.height }); }
    reuse.style.display = recall() && d && d.imageUri && !d.maskUri ? '' : 'none';
    dot.style.display = linked() ? '' : 'none'; if (menu.style.display !== 'none') place();
  };
  const boxUnder = name => {
    const lab = [...document.querySelectorAll('div,p,span,label')].find(e => e.childElementCount === 0 && e.textContent.trim() === name && shown(e));
    let ta = lab && lab.parentElement && lab.parentElement.parentElement && (lab.parentElement.querySelector('textarea') || lab.parentElement.parentElement.querySelector('textarea'));
    if (!ta && name === 'Negative Prompt') ta = document.querySelector('textarea[placeholder^="Enter negative prompt"]');
    return ta || null;
  };
  const modelProps = () => {
    const lab = [...document.querySelectorAll('div,p,span,label')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Model' && shown(e));
    const el = lab && lab.nextElementSibling; if (!el) return null;
    const nodes = [el, ...el.querySelectorAll('*')].slice(0, 30);
    for (const n of nodes) {
      let f = fiberOf(n);
      for (let i = 0; f && i < 30; i++, f = f.return) {
        const pr = f.memoizedProps;
        if (pr && typeof pr === 'object' && typeof pr.onCheckpointChange === 'function' && Array.isArray(pr.loras)) return liveOf(f).memoizedProps;
      }
    }
    return null;
  };
  const mvName = mv => mv ? [mv.model_name, mv.name].filter(Boolean).filter((x, j, a) => a.indexOf(x) === j).join(' · ') : '';
  const modelInfo = () => {
    const pr = modelProps(); if (!pr) return null;
    return { model: mvName(pr.checkpoint), loras: pr.loras.map(l => ({ name: mvName(l.mv), weight: l.weight, triggers: (l.mv && l.mv.extra && l.mv.extra.trigger_words) || [] })) };
  };
  const formState = () => {
    const ta = boxUnder('Prompt'); let f = ta && fiberOf(ta);
    for (let i = 0; f && i < 80; i++, f = f.return) {
      for (const g of [f, f.alternate]) {
        let hk = g && g.memoizedState;
        for (let j = 0; hk && typeof hk === 'object' && j < 200; j++, hk = hk.next) {
          const q = hk.queue, st = q && q.lastRenderedState;
          if (st && typeof st === 'object' && 'negative_prompt' in st && 'loras' in st && 'model_version_uuid' in st && typeof q.dispatch === 'function') return { values: st, set: q.dispatch };
        }
      }
    }
    return null;
  };
  const SETS = ['width', 'height', 'steps', 'cfg', 'sampler', 'scheduler', 'clip_skip', 'vae'];
  const readAll = () => {
    const r = readPrompts(), F = formState(), P = modelProps();
    const settings = {}; if (F) for (const k of SETS) if (F.values[k] !== undefined) settings[k] = F.values[k];
    const clean = a => (a || []).map(l => ({ mv: l.mv, weight: l.weight }));
    return { ...r, settings, ck: P ? P.checkpoint || null : null, loraMv: P ? clean(P.loras) : [], embMv: P ? clean(P.embeddings) : [], form: !!F };
  };
  const tick = ms => new Promise(r => setTimeout(r, ms));
  const applyStyle = async m => {
    let P = modelProps(), F = formState();
    if (!P || !F) throw new Error('Could not reach Tungsten\'s form (open tungsten.run/generator; its page may have changed)');
    if (m.ck && m.ck.uuid && F.values.model_version_uuid !== m.ck.uuid) { P.onCheckpointChange(m.ck); await tick(250); P = modelProps(); F = formState(); }
    if (Array.isArray(m.loras)) { P.onLoraChange(m.loras.filter(l => l && l.mv && l.mv.uuid)); await tick(60); }
    if (Array.isArray(m.embeddings) && P.onEmbeddingChange) { P.onEmbeddingChange(m.embeddings.filter(l => l && l.mv && l.mv.uuid)); await tick(60); }
    const patch = {}; for (const k of SETS) if (m.settings && m.settings[k] !== undefined) patch[k] = m.settings[k];
    if (typeof m.positive === 'string') patch.prompt = m.positive;
    if (typeof m.negative === 'string') patch.negative_prompt = m.negative;
    formState().set(cur => ({ ...cur, ...patch }));
    await tick(350);
    const now = readAll(), off = [];
    if (m.ck && m.ck.uuid && formState().values.model_version_uuid !== m.ck.uuid) off.push('model');
    if (Array.isArray(m.loras)) { const have = new Map((formState().values.loras || []).map(l => [l.model_version_uuid, l.weight])); for (const l of m.loras) if (have.get(l.mv.uuid) !== l.weight) off.push('LoRA ' + mvName(l.mv)); }
    for (const k of Object.keys(patch)) if (k !== 'prompt' && k !== 'negative_prompt' && formState().values[k] !== patch[k]) off.push(k);
    say(off.length ? 'Style plugged in, but Tungsten changed: ' + off.join(', ') : 'Style plugged in from Studio', false, !!off.length);
    return { ...now, off };
  };
  const genOf = pr => { if (!pr || typeof pr !== 'object') return null; for (const k of ['image', 'currentImage']) { const im = pr[k]; if (im && typeof im === 'object' && im.generation && typeof im.generation === 'object' && (im.generation.data || im.generation.origin_data)) return im; } return null; };
  const openGen = () => {
    const starts = [];
    for (const d of document.querySelectorAll('[role="dialog"], .mantine-Modal-content, section')) if (shown(d)) { const t = [...d.querySelectorAll('button')].find(b => /^\s*Tweak\s*$/.test(b.textContent) && shown(b)); if (t) starts.push(t); }
    const big = bigImg(); if (big) starts.push(big);
    for (const el of starts) {
      let f = fiberOf(el);
      for (let i = 0; f && i < 60; i++, f = f.return) { const im = genOf(f.memoizedProps); if (im) return im; }
    }
    return null;
  };
  const genStyle = im => {
    const g = im.generation, d = g.origin_data || g.data || {};
    const mvs = [...(g.model_versions || []), ...(g.stashes || [])], byId = id => mvs.find(m => m && m.uuid === id) || null;
    const ck = byId(d.model_version_uuid) || mvs.find(m => /checkpoint/i.test(String(m && m.model_type))) || null;
    const pick = list => (list || []).map(l => ({ mv: byId(l.model_version_uuid), weight: l.weight })), lo = pick(d.loras), em = pick(d.embeddings);
    const settings = {}; for (const k of SETS) if (d[k] !== undefined && d[k] !== null) settings[k] = d[k];
    if (settings.width == null && im.width) { settings.width = im.width; settings.height = im.height; }
    return { positive: d.prompt || '', negative: d.negative_prompt == null ? null : d.negative_prompt, settings, ck, loraMv: lo.filter(x => x.mv), embMv: em.filter(x => x.mv),
      missing: lo.filter(x => !x.mv).length + em.filter(x => !x.mv).length, form: true, gen: { uuid: im.uuid || null, type: g.type || null } };
  };
  const asked = new Map();
  const askStudio = (m, ms = 6000) => new Promise((ok, no) => {
    const id = 'q' + Date.now() + Math.random().toString(36).slice(2, 6);
    const t = setTimeout(() => { asked.delete(id); no(new Error('Studio did not answer: is its tab still open? (A refresh of Studio cuts the link: link the Tungsten tab again from Studio.)')); }, ms);
    asked.set(id, r => { clearTimeout(t); asked.delete(id); r.error ? no(new Error(r.error)) : ok(r); });
    if (!toStudioPost({ ...m, id })) { clearTimeout(t); asked.delete(id); no(new Error('Not linked to Studio: open Tungsten from Studio (Link the Tungsten tab), then tap the bookmark here')); }
  });
  const GROUPS = [['character', 'Character'], ['object', 'Object'], ['background', 'Background'], ['final', 'Final pass']];
  const tagLabel = t => (GROUPS.find(g => g[0] === t) || [0, '#' + t])[1];
  const normTag = t => String(t || '').trim().toLowerCase().replace(/^#+/, '').replace(/\s+/g, ' ').slice(0, 32);
  let sheet = null;
  const saveGen = async () => {
    if (!linked()) return say('Not linked to Studio: open Tungsten from Studio (Link the Tungsten tab), then tap the bookmark here', true);
    const im = openGen(); if (!im) return say('Open a generation first (tap a picture in Workspace or Library), then tap this', true);
    const st = genStyle(im); if (!st.ck) return say('This picture has no model in its settings (an upload?): nothing to save', true);
    let meta = { chars: [], styles: [], list: [] }; try { meta = await askStudio({ type: 'styleMeta' }); } catch (e) { return say(e.message, true); }
    const saved = meta.list || (meta.styles || []).map(n => ({ name: n, use: 'general', pics: 0 }));
    const shownImg = bigImg(), srcs = [im.original_url, im.url, im.image_url, shownImg && (shownImg.currentSrc || shownImg.src)].filter(x => typeof x === 'string' && x);
    const picP = (async () => { let last = null; for (const u of srcs) { try { return await picBlob(u); } catch (e) { last = e; } } throw last || new Error('no picture'); })();
    picP.catch(() => { });
    if (sheet) sheet.remove();
    const css = 'box-sizing:border-box;width:100%;min-height:38px;padding:7px 10px;border-radius:10px;border:1px solid #3c3c3c;background:#1b1b1c;color:#e7e7e7;font:14px Inter,system-ui,sans-serif';
    sheet = document.createElement('div');
    sheet.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:12px;width:min(360px,calc(100vw - 20px));max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;padding:14px;border-radius:14px;background:#252526;border:1px solid #333336;box-shadow:0 8px 30px #000c;display:flex;flex-direction:column;gap:9px;color:#cccccc;font:13px Inter,system-ui,sans-serif;pointer-events:auto';
    const el = (tag, props, ...kids) => { const e = document.createElement(tag); Object.assign(e, props || {}); e.append(...kids.filter(k => k != null)); return e; };
    const lab = t => el('div', { textContent: t, style: 'font-size:12px;color:#9d9d9d;margin-bottom:-4px' });
    const lw = st.loraMv.map(l => mvName(l.mv) + ' ' + l.weight).join(', ');
    const thumb = el('img', { alt: '', style: 'width:64px;height:86px;object-fit:cover;border-radius:8px;background:#1b1b1c;flex:none' });
    if (shownImg) thumb.src = shownImg.currentSrc || shownImg.src;
    const picNote = el('div', { textContent: 'Picture: reading…', style: 'font-size:11px;color:#9d9d9d' });
    picP.then(b => { picNote.textContent = 'Picture: ' + Math.round(b.size / 1024) + ' KB, goes along'; picNote.style.color = '#89d185'; }, e => { picNote.textContent = 'Picture: could not read it (' + (e && e.message || e) + '), the style is saved without it'; picNote.style.color = '#e2c08d'; });
    const info = el('div', { style: 'font-size:12px;line-height:1.4;color:#9d9d9d;min-width:0' });
    info.textContent = mvName(st.ck) + (lw ? ' · ' + lw : '') + (st.settings.steps ? ` · ${st.settings.steps} steps` : '') + (st.settings.cfg != null ? `, CFG ${st.settings.cfg}` : '') + (st.missing ? ` · ${st.missing} LoRA / embedding not found in this picture's record (left out)` : '');
    let mode = 'new';
    const tab = (t, v) => el('button', { textContent: t, style: 'flex:1;min-height:36px;border:0;border-radius:0;font:600 13px Inter,system-ui,sans-serif;cursor:pointer' });
    const tNew = tab('New style'), tAdd = tab('Add to a style');
    const tabs = el('div', { style: 'display:flex;border:1px solid #4a4a4d;border-radius:10px;overflow:hidden' }, tNew, tAdd);
    const name = el('input', { type: 'text', placeholder: 'e.g. Mira, Painterly bg', style: css });
    const tags = []; const tagBox = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center' });
    const chipCss = on => 'min-height:34px;padding:0 12px;border-radius:17px;font:13px Inter,system-ui,sans-serif;cursor:pointer;border:1px solid ' + (on ? '#1d4f78;background:#10304a;color:#4daafc' : '#3c3c3c;background:#2d2d30;color:#cccccc');
    const drawTags = () => {
      const pool = [...new Set([...GROUPS.map(g => g[0]), ...(meta.tags || []), ...tags])].filter(t => t && t !== 'general');
      const inp = el('input', { type: 'text', placeholder: '+ tag', style: 'width:96px;min-height:34px;padding:0 12px;border-radius:17px;border:1px solid #3c3c3c;background:#1b1b1c;color:#e7e7e7;font:13px Inter,system-ui,sans-serif;box-sizing:border-box' });
      const addT = () => { const t = normTag(inp.value); if (t && t !== 'general' && !tags.includes(t)) tags.push(t); inp.value = ''; drawTags(); tagsChanged(); };
      inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === ',') { ev.preventDefault(); addT(); } });
      inp.addEventListener('change', addT);
      tagBox.replaceChildren(...pool.map(t => { const on = tags.includes(t); const b = el('button', { textContent: (on ? '✓ ' : '') + tagLabel(t), style: chipCss(on) }); b.onclick = () => { const i = tags.indexOf(t); if (i >= 0) tags.splice(i, 1); else tags.push(t); drawTags(); tagsChanged(); }; return b; }), inp);
    };
    let tagsChanged = () => { };
    const chr = el('select', { style: css }); chr.append(el('option', { value: '', textContent: 'All characters' })); for (const c of meta.chars || []) chr.append(el('option', { value: c.id, textContent: c.name }));
    const chrWrap = el('div', { style: 'display:none;flex-direction:column;gap:9px' }, lab('Character'), chr);
    const withP = el('input', { type: 'checkbox', checked: true, style: 'width:18px;height:18px;margin:0' });
    const note = el('div', { style: 'font-size:12px;color:#e2c08d;display:none' });
    const check = () => { const k = name.value.trim().toLowerCase(); const hit = k && saved.some(x => x.name.toLowerCase() === k); note.style.display = hit ? '' : 'none'; note.textContent = hit ? 'A style with this name exists: Save updates its settings and adds this picture.' : ''; };
    name.oninput = check;
    tagsChanged = () => { chrWrap.style.display = tags.includes('character') ? 'flex' : 'none'; }; drawTags();
    chr.onchange = () => { if (!name.value.trim() && chr.value) { name.value = chr.options[chr.selectedIndex].textContent; check(); } };
    const newBox = el('div', { style: 'display:flex;flex-direction:column;gap:9px' }, lab('Name'), name, lab('Tags'), tagBox, chrWrap,
      el('label', { style: 'display:flex;align-items:center;gap:8px;min-height:32px' }, withP, el('span', { textContent: 'Include its prompt and negative' })), note);
    const pick = el('select', { style: css });
    for (const x of saved) { const tg = (x.tags || (x.use && x.use !== 'general' ? [x.use] : [])).map(tagLabel).join(', '); pick.append(el('option', { value: x.name, textContent: x.name + (tg ? ' · ' + tg : '') + (x.pics ? ` (${x.pics} pic${x.pics > 1 ? 's' : ''})` : '') })); }
    const upd = el('input', { type: 'checkbox', checked: false, style: 'width:18px;height:18px;margin:0' });
    const addBox = el('div', { style: 'display:none;flex-direction:column;gap:9px' }, saved.length ? lab('Style') : null, saved.length ? pick : el('div', { textContent: 'No styles saved in Studio yet: make a new one.', style: 'color:#9d9d9d' }),
      el('label', { style: 'display:flex;align-items:center;gap:8px;min-height:32px' }, upd, el('span', { textContent: 'Also take this picture\'s settings (model, LoRAs, prompts)' })));
    const bt = (t, main) => el('button', { textContent: t, style: 'min-height:38px;padding:0 16px;border-radius:10px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;' + (main ? 'background:#0078d4;color:#fff;border:1px solid #0078d4' : 'background:#2d2d30;color:#cccccc;border:1px solid #3c3c3c') });
    const cancel = bt('Cancel'), save = bt('Save to Studio', true);
    const setMode = m => {
      mode = m; for (const [b, on] of [[tNew, m === 'new'], [tAdd, m === 'add']]) { b.style.background = on ? '#0078d4' : 'transparent'; b.style.color = on ? '#fff' : '#cccccc'; }
      newBox.style.display = m === 'new' ? 'flex' : 'none'; addBox.style.display = m === 'add' ? 'flex' : 'none'; save.textContent = m === 'new' ? 'Save to Studio' : 'Add the picture'; save.disabled = m === 'add' && !saved.length;
    };
    tNew.onclick = () => setMode('new'); tAdd.onclick = () => setMode('add');
    cancel.onclick = () => { sheet.remove(); sheet = null; };
    save.onclick = async () => {
      let msg;
      if (mode === 'new') {
        const nm = name.value.trim() || (tags.includes('character') && chr.value ? chr.options[chr.selectedIndex].textContent : ''); if (!nm) { name.focus(); return say('Give it a name', true); }
        msg = { type: 'saveStyle', name: nm, use: GROUPS.map(g => g[0]).find(t => tags.includes(t)) || 'general', tags: tags.slice(), charId: tags.includes('character') ? chr.value || null : null, withPrompt: withP.checked, style: { ...st, gen: undefined } };
      } else {
        const x = saved.find(y => y.name === pick.value); if (!x) return say('Pick a style', true);
        msg = upd.checked ? { type: 'saveStyle', name: x.name, use: x.use, withPrompt: true, keepMeta: true, style: { ...st, gen: undefined } } : { type: 'saveStyle', name: x.name, picOnly: true };
      }
      save.disabled = true; const was = save.textContent; save.textContent = 'Saving…';
      let pic = null; try { pic = await picP; } catch (e) { if (msg.picOnly) { save.disabled = false; save.textContent = was; return say('Could not read the picture: ' + (e && e.message || e), true); } }
      try {
        const r = await askStudio({ ...msg, pic }, 20000);
        sheet.remove(); sheet = null;
        say(r.picOnly ? `Added the picture to "${r.name}" in Studio (${r.pics} now)` : `${r.updated ? 'Updated' : 'Saved'} "${r.name}" in Studio (${r.group})${pic ? ' with the picture' : ''}`);
      } catch (e) { save.disabled = false; save.textContent = was; say(e.message, true); }
    };
    for (const e of [name, chr, withP, pick, upd, save, cancel]) e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' && e === name) save.click(); if (ev.key === 'Escape') cancel.click(); });
    sheet.append(el('div', { textContent: 'Save this generation to Studio', style: 'font-weight:600;color:#e7e7e7;font-size:14px' }),
      el('div', { style: 'display:flex;gap:10px;align-items:flex-start' }, thumb, el('div', { style: 'display:flex;flex-direction:column;gap:4px;min-width:0' }, info, picNote)),
      tabs, newBox, addBox, el('div', { style: 'display:flex;gap:8px;justify-content:flex-end' }, cancel, save));
    setMode('new');
    for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'click']) sheet.addEventListener(ev, e => e.stopPropagation());
    bar.append(sheet); setTimeout(() => name.focus(), 60);
  };
  const readPrompts = () => {
    const p = boxUnder('Prompt'), n = boxUnder('Negative Prompt');
    if (!p) throw new Error('No Prompt box on this page (open tungsten.run/generator)');
    let mi = null; try { mi = modelInfo(); } catch (e) { }
    return { positive: p.value, negative: n ? n.value : null, max: p.maxLength > 0 ? p.maxLength : null, ...(mi || {}) };
  };
  const typeInto = (ta, text) => {
    if (ta.maxLength > 0 && text.length > ta.maxLength) throw new Error('Too long for Tungsten: ' + text.length + ' characters, the box takes ' + ta.maxLength);
    const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    set.call(ta, text); ta.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const writePrompts = async m => {
    const p = boxUnder('Prompt'), n = boxUnder('Negative Prompt');
    if (!p) throw new Error('No Prompt box on this page (open tungsten.run/generator)');
    if (typeof m.negative === 'string' && !n) throw new Error('This model has no Negative Prompt box');
    if (typeof m.positive === 'string') typeInto(p, m.positive);
    if (typeof m.negative === 'string') typeInto(n, m.negative);
    await new Promise(r => setTimeout(r, 120));
    const now = readPrompts();
    if ((typeof m.positive === 'string' && now.positive !== m.positive) || (typeof m.negative === 'string' && now.negative !== m.negative)) throw new Error('Tungsten did not take the text (its page changed?)');
    say((typeof m.positive === 'string' && typeof m.negative === 'string' ? 'Prompt and negative' : typeof m.positive === 'string' ? 'Prompt' : 'Negative') + ' filled in from Studio');
    return now;
  };
  const fromStudio = o => /^https:\/\/([a-z0-9-]+\.)*perchance\.org$/.test(o);
  let studio = null, studioOrigin = null, studioTop = null;
  const live = w => { try { return !!w && !w.closed; } catch (e) { return false; } };
  const grabTop = w => { try { const t = w && w.top; if (t && t !== window.top && live(t)) studioTop = t; } catch (e) { } };
  grabTop(window.opener);
  const studioFrames = () => { const out = []; try { if (!live(studioTop)) return out; const walk = (w, d) => { for (let i = 0; i < Math.min(w.length, 12); i++) { const f = w[i]; out.push(f); if (d < 2) walk(f, d + 1); } }; walk(studioTop, 0); } catch (e) { } return out; };
  const linked = () => live(studio) || live(window.opener) || (!!studioOrigin && live(studioTop));
  const toStudioPost = m => {
    const msg = { studio: 1, ...m };
    const w = live(studio) ? studio : live(window.opener) ? window.opener : null;
    if (w) { try { w.postMessage(msg, w === studio ? studioOrigin : '*'); return true; } catch (e) { } }
    if (!studioOrigin) return false; const fs = studioFrames(); if (!fs.length) return false;
    for (const f of fs) { try { f.postMessage(msg, studioOrigin); } catch (e) { } }
    return true;
  };
  const hello = () => { if (document.visibilityState === 'visible' && linked()) { watch.t = Date.now(); toStudioPost({ type: 'here' }); } };
  document.addEventListener('visibilitychange', hello); addEventListener('focus', hello); addEventListener('pageshow', hello);
  window.addEventListener('message', async e => {
    if (!fromStudio(e.origin) || !e.data || e.data.studio !== 1) return;
    studio = e.source; studioOrigin = e.origin; grabTop(e.source); toS.style.display = '';
    const m = e.data;
    if (m.type === 'answer') { const w = asked.get(m.id); if (w) w(m); return; }
    if (LIGHT) drawRelay();
    if (m.type === 'api') { try { toStudioPost({ type: 'prompt', id: m.id, ...(await api(m)) }); } catch (er) { toStudioPost({ type: 'prompt', id: m.id, error: 'could not reach Tungsten (' + (er && er.message || er) + ')' }); } return; }
    if (m.type === 'fetchBlob') { try { const b = await picBlob(m.url); relayN++; if (LIGHT) drawRelay(); toStudioPost({ type: 'prompt', id: m.id, blob: b }); } catch (er) { toStudioPost({ type: 'prompt', id: m.id, error: 'could not read the picture (' + (er && er.message || er) + ')' }); } return; }
    if (m.type === 'relayInfo') { const fp = fpStored(); toStudioPost({ type: 'prompt', id: m.id, v: V, light: LIGHT, fp: !!fp, page: location.pathname }); return; }
    if (m.type === 'getPrompt' || m.type === 'setPrompt' || m.type === 'getAll' || m.type === 'applyStyle') {
      try { toStudioPost({ type: 'prompt', id: m.id, ...(m.type === 'setPrompt' ? await writePrompts(m) : m.type === 'applyStyle' ? await applyStyle(m) : m.type === 'getAll' ? readAll() : readPrompts()) }); }
      catch (er) { if (m.type === 'setPrompt' || m.type === 'applyStyle') say(er.message, true); toStudioPost({ type: 'prompt', id: m.id, error: er.message }); }
      return;
    }
    if (m.type !== 'image' || !(m.blob instanceof Blob)) return;
    try {
      if (m.mask instanceof Blob) {
        const bm = await createImageBitmap(m.mask), pb = await createImageBitmap(m.blob);
        const c = document.createElement('canvas'); c.width = pb.width; c.height = pb.height; c.getContext('2d').drawImage(bm, 0, 0, pb.width, pb.height);
        await putWithMask({ pic: m.blob, mask: c, W: pb.width, H: pb.height });
      } else await put(m.blob, 'Image Source');
      toStudioPost({ type: 'got', id: m.id, mask: !!m.mask });
    } catch (er) { say(er.message, true); toStudioPost({ type: 'got', id: m.id, error: er.message }); }
  });
  const bigImg = () => {
    let best = null, A = 0;
    for (const i of document.images) {
      if (bar.contains(i) || !i.naturalWidth) continue; const r = i.getBoundingClientRect();
      const a = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
      if (a > A) { A = a; best = i; }
    }
    return best;
  };
  const picBlob = async src => {
    let blob = null, gerr = null; try { blob = await getBlob(src); } catch (e) { gerr = e; }
    if (blob && blob.type.startsWith('image/')) return blob;
    const i2 = await loadImg(src).catch(e => { throw gerr || e; });
    const c = document.createElement('canvas'); c.width = i2.naturalWidth; c.height = i2.naturalHeight; c.getContext('2d').drawImage(i2, 0, 0);
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('could not read the picture')), 'image/png'));
  };
  const sendToStudio = async () => {
    if (!linked()) return say('Not linked to Studio: open Tungsten from Studio (Image editor → Open the linked Tungsten tab)', true);
    const img = bigImg(); if (!img) return say('No picture on screen: open one first', true);
    const src = img.currentSrc || img.src; let blob = null;
    let gerr = null; try { blob = await getBlob(src); } catch (e) { gerr = e; }
    if (!blob || !blob.type.startsWith('image/')) {
      let i2; try { i2 = await loadImg(src); } catch (e) { console.warn('tg paste', src, e); return say('Could not read that picture from ' + (new URL(src, location.href).host) + ' (' + ((gerr || e) && (gerr || e).message || e) + '). Long-press it → Copy image instead', true); }
      const c = document.createElement('canvas'); c.width = i2.naturalWidth; c.height = i2.naturalHeight; c.getContext('2d').drawImage(i2, 0, 0);
      blob = await new Promise(r => c.toBlob(r, 'image/png'));
    }
    if (!toStudioPost({ type: 'image', id: 't' + Date.now(), blob, name: 'From Tungsten' })) return say('Studio tab is gone: open Tungsten from Studio again', true);
    try { (live(studio) ? studio : live(window.opener) ? window.opener : studioTop).focus(); } catch (e) { }
    say('Sent to Studio (' + Math.round(blob.size / 1024) + ' KB): switch to the Studio tab');
  };
  const take = async (blob, label) => {
    if (label === 'Image Source') { const st = await split(blob); if (st && st.mask) return putWithMask(st); if (st) return put(st.pic, label); }
    return put(blob, label);
  };
  const put = async (blob, label) => {
    const input = target(label);
    if (!input) return say(label === 'Image Reference' ? 'No Image Reference box here (this model may not have one)' : 'Could not find the ' + label + ' box on this page', true);
    const { b, how, lossy } = await fit(blob);
    const file = new File([b], 'pasted.' + (b.type.split('/')[1] || 'png'), { type: b.type });
    const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    say('Pasted into ' + label + ' (' + Math.round(b.size / 1024) + ' KB, ' + how + ')', false, lossy);
  };
  const fromClipboard = async label => {
    try {
      const items = await navigator.clipboard.read();
      for (const it of items) { const t = it.types.find(x => x.startsWith('image/')); if (t) return take(await it.getType(t), label).catch(er => say(er.message, true)); }
      say('No image on the clipboard', true);
    } catch (e) { say('Clipboard blocked: allow it for this site, or press Ctrl+V', true); }
  };
  const SVG = p => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  const IC = {
    paste: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 10v7M9 14l3 3 3-3"/>',
    ref: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    studio: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    mask: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
    hide: '<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6C3.9 8.3 2 12 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/>',
    open: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    save: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><path d="M12 7v6M9 10h6"/>',
  };
  const bar = document.createElement('div'); bar.dataset.v = String(V);
  bar.style.cssText = 'position:fixed;z-index:2147483647;left:0;top:0;width:0;height:0;font:13px Inter,system-ui,sans-serif;color:#cccccc';
  const round = (main) => 'width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;border:1px solid ' + (main ? '#0078d4' : '#3c3c40') + ';background:' + (main ? '#0078d4' : '#2d2d30') + ';color:' + (main ? '#fff' : '#e7e7e7') + ';box-shadow:0 4px 14px #0009';
  const tip = document.createElement('div'); tip.style.cssText = 'position:fixed;padding:5px 10px;border-radius:8px;background:#252526;border:1px solid #333336;color:#e7e7e7;font-size:12px;white-space:nowrap;pointer-events:none;display:none;box-shadow:0 4px 14px #0009';
  const btn = (label, ic, fn, main) => {
    const b = document.createElement('button'); b.innerHTML = SVG(IC[ic]); b.setAttribute('aria-label', label); b.title = label; b.style.cssText = round(main);
    let tm = 0, held = false;
    b.addEventListener('pointerdown', () => { held = false; clearTimeout(tm); tm = setTimeout(() => { held = true; const r = b.getBoundingClientRect(); tip.textContent = label; tip.style.display = ''; const w = tip.offsetWidth; tip.style.left = Math.max(6, r.left - w - 8) + 'px'; tip.style.top = (r.top + 12) + 'px'; }, 420); });
    const end = () => { clearTimeout(tm); setTimeout(() => { tip.style.display = 'none'; }, held ? 900 : 0); };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('pointerleave', end);
    b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('click', e => { e.stopPropagation(); if (held) { held = false; return; } close(); fn(); });
    return b;
  };
  const menu = document.createElement('div'); menu.style.cssText = 'position:fixed;display:none;flex-direction:column;gap:8px';
  const reuse = btn('Reuse the last mask (Alt+M)', 'mask', () => reuseMask().catch(er => say(er.message, true))); reuse.style.display = 'none';
  const toS = btn('Send the picture on screen to Studio (Ctrl+Q)', 'studio', () => sendToStudio().catch(er => say(er.message, true)));
  const toStyle = btn('Save the open generation to Studio (as a style, or a picture for one)', 'save', () => saveGen().catch(er => say(er.message, true)));
  menu.append(toStyle, toS, reuse, btn('Paste → Image Reference (Ctrl+Shift+V)', 'ref', () => fromClipboard('Image Reference')), btn('Paste → Image Source (Ctrl+V)', 'paste', () => fromClipboard('Image Source'), true),
    btn('Hide (Alt+H, or tap the bookmark, brings it back)', 'hide', () => { bar.style.display = 'none'; }));
  const ver = document.createElement('div'); ver.textContent = 'v' + V; ver.style.cssText = 'align-self:center;font-size:11px;color:#9d9d9d;background:#252526;border:1px solid #333336;border-radius:8px;padding:1px 6px;pointer-events:none';
  menu.append(ver);
  const bub = document.createElement('button'); bub.setAttribute('aria-label', 'Paste helper'); bub.style.cssText = round(true) + ';width:48px;height:48px;position:fixed;opacity:.92'; bub.innerHTML = SVG(IC.open);
  const dot = document.createElement('span'); dot.style.cssText = 'position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#89d185;border:2px solid #1b1b1c'; dot.style.display = window.opener ? '' : 'none'; bub.append(dot);
  const msg = document.createElement('div'); msg.style.cssText = 'position:fixed;max-width:min(260px,calc(100vw - 80px));padding:7px 11px;border-radius:10px;background:#252526;border:1px solid #333336;font-size:12px;line-height:1.35;box-shadow:0 4px 14px #0009;pointer-events:none;transition:opacity .3s;opacity:0;visibility:hidden';
  bar.append(menu, bub, msg, tip);
  const PK = '__tgPasteBubble';
  let pos = (() => { try { return JSON.parse(localStorage.getItem(PK)) || null; } catch (e) { return null; } })() || { fx: 1, fy: 0.78 };
  const place = () => {
    const W = innerWidth, H = innerHeight, x = Math.min(W - 30, Math.max(30, pos.fx * W)), y = Math.min(H - 30, Math.max(30, pos.fy * H));
    bub.style.left = (x - 24) + 'px'; bub.style.top = (y - 24) + 'px';
    const left = x > W / 2;
    menu.style.left = (x - 22) + 'px'; menu.style.top = ''; menu.style.bottom = '';
    if (menu.style.display !== 'none') { const mh = menu.offsetHeight, up = y - 34 - mh >= 6; menu.style.flexDirection = up ? 'column' : 'column-reverse'; menu.style.top = (up ? y - 34 - mh : y + 34) + 'px'; }
    msg.style.top = (y - 18) + 'px'; msg.style.left = ''; msg.style.right = '';
    if (left) msg.style.right = (W - x + 34) + 'px'; else msg.style.left = (x + 34) + 'px';
  };
  const open = () => { menu.style.display = 'flex'; bub.innerHTML = SVG(IC.x); bub.append(dot); place(); };
  const close = () => { if (menu.style.display === 'none') return; menu.style.display = 'none'; bub.innerHTML = SVG(IC.open); bub.append(dot); };
  let drag = null;
  bub.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: false }; try { bub.setPointerCapture(e.pointerId); } catch (er) { } });
  bub.addEventListener('pointermove', e => {
    if (!drag) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    if (!drag.moved) { drag.moved = true; close(); }
    pos = { fx: e.clientX / innerWidth, fy: e.clientY / innerHeight }; place();
  });
  bub.addEventListener('pointerup', () => {
    if (!drag) return; const d = drag; drag = null;
    if (d.moved) { try { localStorage.setItem(PK, JSON.stringify(pos)); } catch (er) { } return; }
    menu.style.display === 'none' ? open() : close();
  });
  bub.addEventListener('pointercancel', () => { drag = null; });
  bub.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('pointerdown', e => { if (!bar.contains(e.target)) close(); }, true);
  addEventListener('resize', place); place();
  document.body.append(bar); window.__tgPaste = bar; bar.__props = srcProps; bar.__open = open; setInterval(watch, 1200);
  const KEYS = 'Ctrl+V → Image Source · Ctrl+Shift+V → Image Reference · Ctrl+Q → Studio · Alt+M reuse mask · Alt+H hide/show';
  let pasteTo = null, pasteT = 0;
  const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && document.activeElement.type !== 'file' || document.activeElement?.isContentEditable;
  document.addEventListener('keydown', e => {
    if (window.__tgPaste !== bar) return;
    const c = e.code;
    if (e.altKey && !e.ctrlKey && !e.metaKey && c === 'KeyH') { e.preventDefault(); bar.style.display = bar.style.display === 'none' ? '' : 'none'; if (bar.style.display !== 'none') say('Paste helper v' + V + ': back'); return; }
    if (bar.style.display === 'none' || typing()) return;
    if (e.ctrlKey && !e.altKey && c === 'KeyQ') { e.preventDefault(); sendToStudio().catch(er => say(er.message, true)); return; }
    if (e.altKey && !e.ctrlKey && !e.metaKey && c === 'KeyM') { e.preventDefault(); reuseMask().catch(er => say(er.message, true)); return; }
    if ((e.ctrlKey || e.metaKey) && c === 'KeyV') { pasteTo = e.shiftKey ? 'Image Reference' : 'Image Source'; clearTimeout(pasteT); pasteT = setTimeout(() => { pasteTo = null; }, 1500); }
  });
  document.addEventListener('paste', e => {
    if (window.__tgPaste !== bar || bar.style.display === 'none') return;
    const f = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith('image/'));
    if (!f || typing()) return;
    const to = pasteTo || 'Image Source'; pasteTo = null;
    e.preventDefault(); take(f, to).catch(er => say(er.message, true));
  });
  bub.title = 'Paste helper v' + V + ' · ' + KEYS;
  let card = null, who = '…';
  function drawRelay() {
    if (!card) return; const ok = linked();
    card.innerHTML = '';
    const line = (t, c, b) => { const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'color:' + (c || '#cccccc') + (b ? ';font-weight:600;font-size:16px' : ';font-size:13px;line-height:1.45'); card.append(d); };
    line('Studio relay (helper v' + V + ')', '#e7e7e7', true);
    line(ok ? '● Linked to Studio' : '○ Not linked: open this from Studio (Tungsten → Link), then tap the bookmark here', ok ? '#89d185' : '#e2c08d');
    line('Tungsten login: ' + who, /^not/.test(who) ? '#f48771' : '#cccccc');
    line(relayN ? relayN + ' request' + (relayN === 1 ? '' : 's') + ' relayed. Last: ' + relayLast : 'No requests yet.', '#9d9d9d');
    line('Leave this tab open and switch back to Studio: everything happens there. If Android closes this tab, Studio opens it again; tap the bookmark once.', '#9d9d9d');
  }
  if (LIGHT) {
    bar.style.display = 'none';
    document.documentElement.style.cssText = 'background:#1b1b1c;color-scheme:dark';
    document.body.innerHTML = ''; document.body.style.cssText = 'margin:0;padding:16px;background:#1b1b1c;font:14px Inter,system-ui,sans-serif';
    card = document.createElement('div'); card.style.cssText = 'max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:14px;background:#252526;border:1px solid #333336';
    document.body.append(card); document.title = 'Studio relay';
    api({ path: '/user' }).then(r => { who = r.ok && r.data ? (r.data.username || r.data.display_name || 'yes') : r.status === 401 ? 'not logged in: log in on tungsten.run in this browser, then reload this page and tap the bookmark' : 'unknown (' + r.status + ')'; relayN = 0; relayLast = ''; drawRelay(); if (r.ok) getFp().then(v => { relayLast = v ? 'device ID ready' : 'device ID not found (open tungsten.run/generator once and tap the bookmark)'; drawRelay(); }); }, () => { who = 'not reachable'; drawRelay(); });
    setInterval(drawRelay, 5000); drawRelay();
  }
  if (window.opener) toStudioPost({ type: 'ping' });
  if (!LIGHT) fpOf(window).then(v => { if (v) fpSave(v); }, () => { });
  if (!LIGHT) say('Paste helper v' + V + (window.opener ? ': ready, linked to Studio' : ': ready, tap the bubble') + (matchMedia('(any-pointer: fine)').matches ? '. Keys: ' + KEYS : ''));
})();
