(() => {
 'use strict';
 const config = window.EGYPTHEREUM || {};
 const toast = document.getElementById('toast');
 let timer;
 const notify = message => {
   toast.textContent = message;
   toast.classList.add('visible');
   clearTimeout(timer);
   timer = setTimeout(() => toast.classList.remove('visible'), 3500);
 };
 document.querySelectorAll('[data-config]').forEach(el => {
   if (typeof config[el.dataset.config] === 'string') el.textContent = config[el.dataset.config];
 });
 const ca = document.getElementById('contract-address');
 const address = /^0x[0-9a-fA-F]{40}$/.test(config.contractAddress || '') ? config.contractAddress : '';
 ca.textContent = address || 'Coming Soon';
 ca.classList.toggle('is-address', Boolean(address));
 const copy = document.getElementById('copy-ca');
 const copyStatus = document.getElementById('copy-status');
 copy.addEventListener('click', async () => {
   const value = ca.textContent;
   try {
     if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
     else {
       const input = document.createElement('textarea');
       input.value = value; input.style.position = 'fixed'; input.style.opacity = '0';
       document.body.append(input); input.select();
       const ok = document.execCommand('copy'); input.remove();
       if (!ok) throw new Error('Clipboard unavailable');
     }
     copy.querySelector('span').textContent = 'Copied!';
     copyStatus.textContent = address ? 'Contract address copied' : 'Coming Soon copied; no contract address published yet';
     notify(copyStatus.textContent);
     setTimeout(() => {copy.querySelector('span').textContent = 'Copy';}, 1800);
   } catch { notify('Copy unavailable. Select and copy the displayed text manually.'); }
 });
 document.querySelectorAll('[data-social]').forEach(link => {
   const key = link.dataset.social;
   let url;
   try { const parsed = new URL(config[key]); if (parsed.protocol === 'https:' && (key === 'x' ? ['x.com','twitter.com','www.x.com','www.twitter.com'].includes(parsed.hostname) : ['t.me','telegram.me'].includes(parsed.hostname))) url = parsed.href; } catch {}
   if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
   else link.addEventListener('click', e => {e.preventDefault(); notify(`Official ${key === 'x' ? 'X' : 'Telegram'} link coming soon.`);});
 });
 const nav = document.getElementById('navigation');
 const toggle = document.querySelector('.menu-toggle');
 const close = () => {nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation');};
 toggle.addEventListener('click', () => { const opened = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded',String(opened)); toggle.setAttribute('aria-label',opened ? 'Close navigation' : 'Open navigation'); });
 document.addEventListener('keydown', e => {if(e.key==='Escape') close();});
 const links = [...nav.querySelectorAll('a')];
 links.forEach(link => link.addEventListener('click', () => { links.forEach(a => a.classList.toggle('active', a === link)); close(); }));
 const sections = [...document.querySelectorAll('main section[id]')];
 const updateNav = () => {
   const marker = window.innerHeight * .35;
   let active = sections[0].id;
   for (const section of sections) if (section.getBoundingClientRect().top <= marker) active = section.id;
   if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = sections.at(-1).id;
   links.forEach(a => a.classList.toggle('active', a.hash === '#' + active));
 };
 window.addEventListener('scroll', updateNav, {passive:true});
 window.addEventListener('resize', updateNav);
 document.getElementById('year').textContent = new Date().getFullYear();
})();
