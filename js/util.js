firebase.initializeApp(firebaseConfig);
const db = firebase.database(), auth = firebase.auth(), app = document.getElementById('app');
const disk = id => firebase.storage().ref('videos/' + id);
let videos = {}, views = {}, tab = 'new', q = '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const val = async p => (await db.ref(p).get()).val();
const yt = u => (u || '').match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/)?.[1];
const thumb = v => yt(v.url) ? `https://img.youtube.com/vi/${yt(v.url)}/mqdefault.jpg` : /^data:image\/jpeg;base64,[\w+/=]+$/.test(v.thumb) ? v.thumb : '';
const user = async () => auth.currentUser || (await auth.signInAnonymously()).user;
const card = ([id, v]) => `<div class="v" onclick="location.hash='v-${esc(id)}'"><div class="th" style="background-image:url('${thumb(v)}')"><span>${esc(v.dur || '▶')}</span></div><h3>${esc(v.title)}</h3><small>◉ ${views[id] || 0} views</small></div>`;

