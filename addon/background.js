// Applies the Code with a tan colors (theme.json) to every Thunderbird window.
// The rest of the look (tan.css) is registered by the tanStyle experiment at startup.
// Thunderbird takes the theme away by itself when the add-on is disabled.
(async () => {
  const response = await fetch(browser.runtime.getURL("theme.json"));
  const theme = await response.json();
  await browser.theme.update(theme);
})();
