/* Merrowfield HubSpot demo hub (hub-chassis 1.7.0, key-gated). Identity, tokens, labels and the one ordered file list.
 * Menu and words: data/core.js. Generated: data/account.js (tools/hub/build-data.mjs). */
window.HUB_CONFIG = {
  id: 'merrowfield',
  title: 'Merrowfield Legal · HubSpot demo',
  lang: 'en',
  locale: 'en-US',
  currency: 'USD',
  home: '/overview',
  theme: 'auto',
  brand: { name: 'Merrowfield Legal', sub: 'HubSpot demo' },
  chips: [{ text: 'Invented firm, sample data', kind: 'warn' }],
  tokens: { accent: '#1f5c4d', accentSoft: '#e6efec', bar: '#14302a', onBar: '#eef4f2', onBarMute: '#b2c7c1', barLine: '#1f463d', barCtl: '#1f463d', barHover: '#2a574c' },
  tokensDark: { accent: '#8fc9b7', accentSoft: '#1d342e' },
  skin: 'skin.css?v=79a46d6d65',
  storage: { prefix: 'merrowfield-hub' },
  modules: ['tables', 'charts'],
  gate: { scripts: ['firebase-config.js?v=a6ac08f836', 'chassis/gate-store.js'], keyDoc: 'hubs/merrowfield/meta/gate', roles: ['admin', 'guest'] },
  data: ['data/core.js', 'data/account.js'],
  dataOptional: [],
  views: ['views.js'],
  labels: {
    /* the sign-in gate: the only words a signed-out visitor sees, so they live here, not in the bundle */
    gateTitle: 'Merrowfield Legal · HubSpot demo',
    gatePrompt: 'Sign in with the email address you were invited with. We send you a one-time link; open it in this browser and the demo opens.',
    gateEmail: 'Your email', gateSend: 'Email me a sign-in link', gateSending: 'Sending…',
    gateSent: 'Check your inbox for a sign-in link (look in spam if it does not arrive) and open it in this browser.',
    gateNotListed: 'That address has not been invited yet.', gateSendFailed: 'The link could not be sent. Try again.',
    gateLinkFailed: 'That sign-in link did not work. It may have expired or been used already. Ask for a new one below.',
    gateNoAccess: 'Signed in as {email}, but this account has no access to the demo.',
    gateOpenFailed: 'The demo could not be opened. Reload the page to try again.', gateUnavailable: 'The demo is not available right now.',
    gateSignOut: 'Sign out', gateSignedIn: 'Signed in as {email}', gateConfirmEmail: 'Confirm your email address to finish signing in',
    filter: 'Filter the menu'
  }
};
