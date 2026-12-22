(() => {
  const V = 4;
  if (window.__tgPaste) { if (window.__tgPaste.dataset.v === String(V)) { window.__tgPaste.style.display = ''; return; } window.__tgPaste.style.display = 'none'; }
  const LIMIT = 2 * 1024 * 1024 - 20000;
  const say = (t, bad, warn) => { msg.textContent = t; msg.style.color = bad ? '#f48771' : warn ? '#e2c08d' : '#89d185'; clearTimeout(say.t); say.t = setTimeout(() => { msg.textContent = ''; }, warn ? 8000 : 4000); };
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
  const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => no(new Error('could not load the mask')); i.src = src; });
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
    if (bar.style.display === 'none') return;
    const P = srcProps(); const d = P && P.data;
    if (d && d.denoise) try { localStorage.setItem(MK + 'D', String(d.denoise)); } catch (e) { }
    if (d && d.maskUri && d.maskUri !== seen) { seen = d.maskUri; remember({ uri: d.maskUri, uuid: d.maskUUID || null, w: d.width, h: d.height }); }
    reuse.style.display = recall() && d && d.imageUri && !d.maskUri ? '' : 'none';
  };
  const fromStudio = o => /^https:\/\/([a-z0-9-]+\.)*perchance\.org$/.test(o);
  let studio = null, studioOrigin = null;
  const toStudioPost = m => { const w = studio || window.opener; if (!w) return false; try { w.postMessage({ studio: 1, ...m }, studio ? studioOrigin : '*'); return true; } catch (e) { return false; } };
  window.addEventListener('message', async e => {
    if (!fromStudio(e.origin) || !e.data || e.data.studio !== 1) return;
    studio = e.source; studioOrigin = e.origin; toS.style.display = '';
    const m = e.data; if (m.type !== 'image' || !(m.blob instanceof Blob)) return;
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
  const sendToStudio = async () => {
    if (!studio && !window.opener) return say('Not linked to Studio: open Tungsten from Studio (Image editor → Open the linked Tungsten tab)', true);
    const img = bigImg(); if (!img) return say('No picture on screen: open one first', true);
    const src = img.currentSrc || img.src; let blob = null;
    try { const r = await fetch(src); if (r.ok) blob = await r.blob(); } catch (e) { }
    if (!blob || !blob.type.startsWith('image/')) {
      const i2 = await loadImg(src); const c = document.createElement('canvas'); c.width = i2.naturalWidth; c.height = i2.naturalHeight; c.getContext('2d').drawImage(i2, 0, 0);
      blob = await new Promise(r => c.toBlob(r, 'image/png'));
    }
    if (!toStudioPost({ type: 'image', id: 't' + Date.now(), blob, name: 'From Tungsten' })) return say('Studio tab is gone: open Tungsten from Studio again', true);
    try { (studio || window.opener).focus(); } catch (e) { }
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
  const bar = document.createElement('div');
  bar.dataset.v = String(V);
  bar.style.cssText = 'position:fixed;z-index:2147483647;left:50%;transform:translateX(-50%);bottom:12px;max-width:calc(100vw - 16px);box-sizing:border-box;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px;background:#252526;border:1px solid #333336;border-radius:14px;box-shadow:0 6px 24px #0008;font:13px Inter,system-ui,sans-serif;color:#cccccc';
  const btn = (t, fn, main) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'min-height:36px;padding:0 12px;border-radius:10px;border:1px solid ' + (main ? '#0078d4' : '#3c3c40') + ';background:' + (main ? '#0078d4' : '#2d2d30') + ';color:' + (main ? '#fff' : '#cccccc') + ';font:inherit;cursor:pointer'; b.onclick = fn; return b; };
  const msg = document.createElement('span'); msg.style.cssText = 'max-width:180px;font-size:12px';
  const reuse = btn('Reuse mask', () => reuseMask().catch(er => say(er.message, true))); reuse.style.display = 'none';
  const toS = btn('→ Studio', () => sendToStudio().catch(er => say(er.message, true))); toS.style.display = window.opener ? '' : 'none';
  bar.append(btn('Paste → Source', () => fromClipboard('Image Source'), true), btn('→ Reference', () => fromClipboard('Image Reference')), toS, reuse, msg, btn('×', () => { bar.style.display = 'none'; }));
  document.body.append(bar); window.__tgPaste = bar; bar.__props = srcProps; setInterval(watch, 1200);
  document.addEventListener('paste', e => {
    if (bar.style.display === 'none') return;
    const f = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith('image/'));
    if (!f || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) && document.activeElement.type !== 'file') return;
    e.preventDefault(); take(f, 'Image Source').catch(er => say(er.message, true));
  });
  if (window.opener) toStudioPost({ type: 'ping' });
  say(window.opener ? 'Ready, linked to Studio' : 'Ready: copy an image, then tap Paste');
})();
