import { deriveKey, maxBackupBytes, newSalt, readVault, seal, unseal } from './journal-crypto.js';

const $ = id => document.getElementById(id);
const storageKey = 'upfront-art-password-journal-v1';
const avatars = { artist: ['🧑', '‍🎨'], dreamer: ['🧚', ''], explorer: ['🧑', '‍🚀'], star: ['🧑', '‍🎤'] };
const tones = { light: '🏻', 'medium-light': '🏼', medium: '🏽', 'medium-dark': '🏾', dark: '🏿' };
const animals = { cat: '🐈', fox: '🦊', bunny: '🐇', owl: '🦉', butterfly: '🦋' };
const defaults = { nickname: '', avatar: 'artist', tone: 'medium', animal: 'cat', style: 'violet' };
const styles = new Set(['violet', 'cherry', 'mint']);
const status = $('status');
const cover = document.querySelector('.journal');
const clasp = $('clasp');
const password = $('password');
const repeat = $('repeat');
let raw = null;
let pendingRestore = null;
let session = null;
let selected = null;
let busy = false;
let entryBaseline = null;
let coverBaseline = null;
let generation = 0;
let pageTurn;

function setStatus(message) { status.textContent = message; }

function refreshLockScreen() {
 const creating = raw === null && pendingRestore === null;
 $('auth-title').textContent = creating ? 'Set up your journal' : pendingRestore ? 'Open your backup' : 'Open your journal';
 $('auth-help').textContent = creating
  ? 'Choose a passphrase with at least 12 characters. Keep it safe. A forgotten passphrase cannot be recovered.'
  : pendingRestore
   ? 'Enter the original passphrase. The backup will be saved on this device after it opens.'
   : 'Enter your passphrase to open this device’s journal.';
 repeat.hidden = $('repeat-label').hidden = !creating;
 repeat.required = creating;
 $('restore-label').hidden = raw !== null;
 $('cancel-restore').hidden = pendingRestore === null;
 $('open').textContent = creating ? 'Create journal' : pendingRestore ? 'Restore journal' : 'Unlock journal';
}

function setBusy(value) {
 busy = value;
 document.querySelectorAll('button, input, textarea, select').forEach(control => { control.disabled = value; });
}

async function writeVault(value, previous) {
 const commit = () => {
  if (localStorage.getItem(storageKey) !== previous) throw new Error('The journal changed in another tab. Back up or copy any unsaved text, then reopen it.');
  localStorage.setItem(storageKey, value);
 };
 if (navigator.locks?.request) await navigator.locks.request(storageKey, commit);
 else commit();
 raw = value;
}

function validateJournal(value) {
 const profile = value?.profile;
 if (!profile || typeof profile.nickname !== 'string' || !Object.hasOwn(avatars, profile.avatar) ||
     !Object.hasOwn(animals, profile.animal) || !styles.has(profile.style) || !Array.isArray(value.entries) ||
     !value.entries.every(entry => entry && ['id', 'title', 'body', 'mood', 'updated'].every(field => typeof entry[field] === 'string') &&
      (entry.secret === undefined || typeof entry.secret === 'string'))) {
  throw new Error('Invalid journal');
 }
 return { ...value, profile: { ...profile, tone: Object.hasOwn(tones, profile.tone) ? profile.tone : defaults.tone } };
}

function entryFields() {
 return { title: $('entry-title').value, mood: $('mood').value, body: $('entry-body').value, secret: $('ink-message').value };
}

function coverFields() {
 return { nickname: $('nickname').value, avatar: $('avatar').value, tone: $('tone').value, animal: $('animal').value, style: $('style').value };
}

function showCover() {
 const { profile } = session.contents;
 for (const field of Object.keys(defaults)) $(field).value = profile[field];
 coverBaseline = JSON.stringify(coverFields());
 cover.dataset.style = profile.style;
 const [avatar, detail] = avatars[profile.avatar];
 $('profile-icons').textContent = avatar + tones[profile.tone] + detail + ' ' + animals[profile.animal];
 $('profile-name').textContent = profile.nickname ? profile.nickname + '’s journal' : 'My journal';
}

function updateClasp(open) {
 cover.dataset.open = String(open);
 clasp.setAttribute('aria-label', open ? 'Lock journal clasp' : 'Open journal clasp');
 clasp.setAttribute('aria-controls', open ? 'unlocked' : 'locked');
 clasp.querySelector('.clasp-word').textContent = open ? 'Open' : 'Locked';
}
function revealInk(active) {
 const control = $('reveal-ink');
 control.setAttribute('aria-pressed', String(active));
 $('secret-sheet').hidden = !active;
 $('secret-hint').textContent = active ? 'Turn off the light to conceal this message on the page.' :
  $('ink-message').value ? 'A hidden message is on this page.' : 'Turn on the reveal light to write a hidden message.';
}
$('reveal-ink').onclick = () => {
 const active = $('reveal-ink').getAttribute('aria-pressed') !== 'true';
 revealInk(active);
 if (active) $('ink-message').focus();
};

function showEntry(id = null) {
 selected = id;
 const entry = session.contents.entries.find(item => item.id === id);
 $('entry-title').value = entry?.title ?? '';
 $('entry-body').value = entry?.body ?? '';
 $('ink-message').value = entry?.secret ?? '';
 revealInk(false);
 $('mood').value = entry?.mood ?? '';
 $('delete-entry').hidden = !entry;
 $('entry-heading').textContent = entry ? 'Edit journal entry' : 'Your journal page';
 const date = new Date(entry?.updated ?? Date.now());
 $('page-date').textContent = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, { dateStyle: 'long' });
 $('page-date').dateTime = Number.isNaN(date.getTime()) ? '' : date.toISOString();
 const index = session.contents.entries.indexOf(entry);
 $('previous-page').hidden = !session.contents.entries[index + 1];
 $('next-page').hidden = index < 1;
 entryBaseline = JSON.stringify(entryFields());
 const entries = session.contents.entries.map(item => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = item.title;
  if (item.id === selected) button.setAttribute('aria-current', 'true');
  const description = document.createElement('small');
  const date = new Date(item.updated);
  description.textContent = (Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString()) + (item.mood ? ' · ' + item.mood : '');
  button.append(description);
  button.onclick = () => changeEntry(item.id);
  return button;
 });
 $('entries').replaceChildren(...entries);
 if (!entries.length) $('entries').textContent = 'Your saved entries will appear here.';
}

function changeEntry(id) {
 if (busy || !session || id === selected) return;
 if (entryBaseline !== JSON.stringify(entryFields()) &&
     !confirm('Discard unsaved edits to this entry?')) return;
 showEntry(id);
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  pageTurn?.cancel();
  pageTurn = $('paper').animate([{ transform: 'perspective(1000px) rotateY(-9deg)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 270, easing: 'ease-out' });
 }
 $('entry-title').focus();
}

async function saveContents(contents, activeSession) {
 const { key, salt } = activeSession;
 const encrypted = await seal(key, salt, contents);
 if (activeSession !== session) return;
 await writeVault(encrypted, raw);
 activeSession.contents = contents;
}

$('auth').onsubmit = async event => {
 event.preventDefault();
 if (busy) return;
 const passphrase = password.value;
 const confirmation = repeat.value;
 const previous = raw;
 const source = previous ?? pendingRestore;
 if (source === null && (passphrase.length < 12 || passphrase !== confirmation)) {
  setStatus(passphrase.length < 12 ? 'Use at least 12 characters.' : 'The passphrases do not match.');
  return;
 }
 const attempt = ++generation;
 setBusy(true);
 setStatus(source === null ? 'Creating your journal…' : 'Opening your journal…');
 password.value = repeat.value = '';
 try {
  const vault = source === null ? null : readVault(source);
  const salt = vault?.salt ?? newSalt();
  const key = await deriveKey(passphrase, salt);
  const contents = vault ? validateJournal(await unseal(key, vault)) : { profile: { ...defaults }, entries: [] };
  if (attempt !== generation) return;
  if (raw !== previous) throw new Error('The journal changed in another tab');
  if (previous === null) {
   const encrypted = source ?? await seal(key, salt, contents);
   if (attempt !== generation) return;
   await writeVault(encrypted, null);
  }
  if (attempt !== generation) return;
  pendingRestore = null;
  session = { key, salt, contents };
  $('locked').hidden = true;
  $('unlocked').hidden = $('lock').hidden = $('backup').hidden = false;
  updateClasp(true);
  showCover();
  showEntry(contents.entries[0]?.id);
  setStatus('Open on this device.');
 } catch (error) {
  if (attempt !== generation) return;
  setStatus(error.name === 'QuotaExceededError' ? 'Device storage is full. Free some space and try again.' :
   'The journal could not open. Check the passphrase, backup, and device storage.');
 } finally {
  setBusy(false);
  if (attempt === generation) (session ? $('entry-title') : password).focus();
 }
};

async function saveChanges(contents, afterSave, message) {
 if (busy || !session) return;
 const activeSession = session;
 setBusy(true);
 try {
  await saveContents(contents, activeSession);
  if (activeSession !== session) return;
  afterSave();
  setStatus(message);
 } catch (error) {
  if (activeSession !== session) return;
  setStatus(error.name === 'QuotaExceededError' ? 'Device storage is full. Your edits are still on screen.' :
   error.message || 'Changes could not be saved. Your edits are still on screen.');
 } finally { setBusy(false); }
}

$('entry').onsubmit = event => {
 event.preventDefault();
 const fields = entryFields();
 const title = fields.title.trim();
 if (!session || !title) return;
 const id = selected ?? crypto.randomUUID();
 const entry = { ...fields, id, title, updated: new Date().toISOString() };
 const contents = { ...session.contents, entries: [entry, ...session.contents.entries.filter(item => item.id !== id)] };
 saveChanges(contents, () => showEntry(id), 'Entry saved and encrypted on this device.');
};

$('profile').onsubmit = event => {
 event.preventDefault();
 if (!session) return;
 const profile = coverFields();
 profile.nickname = profile.nickname.trim();
 saveChanges({ ...session.contents, profile }, showCover, 'Cover saved.');
};

$('new-entry').onclick = () => {
 if (selected === null) { $('entry-title').focus(); return; }
 changeEntry(null);
};

function turnPage(direction) {
 if (!session) return;
 const index = session.contents.entries.findIndex(item => item.id === selected);
 const target = session.contents.entries[index + direction];
 if (target) changeEntry(target.id);
}
$('previous-page').onclick = () => turnPage(1);
$('next-page').onclick = () => turnPage(-1);

$('delete-entry').onclick = () => {
 if (busy || !session || !selected || !confirm('Permanently delete this saved journal entry?')) return;
 const entries = session.contents.entries.filter(item => item.id !== selected);
 saveChanges({ ...session.contents, entries }, () => showEntry(entries[0]?.id), 'Entry deleted.');
};

function lockJournal() {
 try { raw = localStorage.getItem(storageKey); } catch {}
 session = selected = entryBaseline = coverBaseline = null;
 $('entry').reset();
 $('profile').reset();
 $('entries').replaceChildren();
 $('profile-icons').textContent = $('profile-name').textContent = $('page-date').textContent = '';
 $('page-date').removeAttribute('datetime');
 revealInk(false);
 cover.dataset.style = defaults.style;
 updateClasp(false);
 $('unlocked').hidden = $('lock').hidden = $('backup').hidden = true;
 $('locked').hidden = false;
 refreshLockScreen();
 setStatus('Journal locked.');
}

function closeClasp() {
 if (busy || (entryBaseline !== JSON.stringify(entryFields()) || coverBaseline !== JSON.stringify(coverFields())) &&
     !confirm('Lock the journal and discard any unsaved edits?')) return;
 lockJournal();
 password.focus();
}
$('lock').onclick = closeClasp;
clasp.onclick = () => {
 if (session) closeClasp();
 else password.focus();
};

window.addEventListener('pagehide', () => {
 generation++;
 if (session) lockJournal();
 $('auth').reset();
});

$('backup').onclick = () => {
 if (!session || !raw) return;
 const objectUrl = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
 const download = document.createElement('a');
 download.href = objectUrl;
 download.download = 'upfront-art-journal-encrypted.json';
 download.click();
 setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
};

$('cancel-restore').onclick = () => {
 pendingRestore = null;
 refreshLockScreen();
 setStatus('');
 password.focus();
};

$('restore').onchange = async event => {
 const input = event.target;
 const file = input.files[0];
 input.value = '';
 if (!file || raw !== null || busy) return;
 setBusy(true);
 try {
  if (file.size > maxBackupBytes) throw new Error();
  const candidate = await file.text();
  readVault(candidate);
  pendingRestore = candidate;
  setStatus('');
 } catch {
  pendingRestore = null;
  setStatus('Choose an encrypted Upfront Art Studio journal backup.');
 } finally {
  setBusy(false);
  refreshLockScreen();
  password.focus();
 }
};

try {
 if (!globalThis.crypto?.subtle) throw new Error();
 raw = localStorage.getItem(storageKey);
 refreshLockScreen();
 $('auth').hidden = false;
 clasp.disabled = false;
 if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
 window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  if (session) {
   setStatus('The saved journal changed in another tab. Reopen this journal before editing.');
   return;
  }
  raw = event.newValue;
  refreshLockScreen();
 });
} catch {
 $('auth-help').textContent = 'Open this journal over HTTPS in a browser with device storage enabled.';
}
