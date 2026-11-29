// =====================================================
// ACCESS: the password for locked essays and experiments.
// Put `locked: true` on an essay or experiment (essays.js, experiments.js) and opening it asks for the password,
// from anywhere: the Knowledge lists, a link in an essay, a Consume page, or a pasted link.
// It stays unlocked until the page is reloaded, like the Amazon Music case study.
//
// Lightweight presentation gate only, same as js/password-gate.js: this password and the essays themselves are visible in
// client-side code, so this must not protect confidential data.
// =====================================================
const PASSWORD = 'cd mymind';
let unlocked = false;

// Asks for the password the first time. Returns true when the page may open; a cancelled prompt does nothing,
// a wrong password says so, the same as the case study gate.
export function unlock() {
  if (unlocked) return true;
  const entered = window.prompt('Please enter password:');
  if (entered === null) return false;
  if (entered === PASSWORD) { unlocked = true; return true; }
  window.alert('Incorrect password. Please try again.');
  return false;
}
