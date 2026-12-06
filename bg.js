importScripts("rule.js");
chrome.runtime.onInstalled.addListener(async () => {
  if (!(await getHost())) await setHost(DEFAULT_HOST);
});
