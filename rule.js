const DEFAULT_HOST = "xnotme.com";
const RULE_ID = 1;

function validHost(h) {
  try { return h.length > 0 && new URL(`https://${h}/`).host === h.toLowerCase(); }
  catch { return false; }
}

async function getHost() {
  const [r] = await chrome.declarativeNetRequest.getDynamicRules();
  return r ? new URL(r.action.redirect.regexSubstitution.replace("\\1", "")).host : null;
}

async function setHost(h) {
  if (!validHost(h)) throw new Error(`invalid host: ${h}`);
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: [{
      id: RULE_ID,
      priority: 1,
      action: { type: "redirect", redirect: { regexSubstitution: `https://${h}/\\1` } },
      condition: { regexFilter: "^https://x\\.com/(.*)$", resourceTypes: ["main_frame", "sub_frame"] }
    }]
  });
}
