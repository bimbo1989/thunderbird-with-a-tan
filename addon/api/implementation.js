/* global ExtensionCommon, Services, Cc, Ci */
"use strict";

// Registers tan.css as a user style sheet while the add-on is enabled.
var tanStyle = class extends ExtensionCommon.ExtensionAPI {
  get sheetService() {
    return Cc["@mozilla.org/content/style-sheet-service;1"].getService(
      Ci.nsIStyleSheetService
    );
  }

  onStartup() {
    this.sheetURI = Services.io.newURI(this.extension.getURL("tan.css"));
    const sss = this.sheetService;
    if (!sss.sheetRegistered(this.sheetURI, sss.USER_SHEET)) {
      sss.loadAndRegisterSheet(this.sheetURI, sss.USER_SHEET);
    }
  }

  onShutdown(isAppShutdown) {
    if (isAppShutdown || !this.sheetURI) {
      return;
    }
    const sss = this.sheetService;
    if (sss.sheetRegistered(this.sheetURI, sss.USER_SHEET)) {
      sss.unregisterSheet(this.sheetURI, sss.USER_SHEET);
    }
  }

  getAPI() {
    return { tanStyle: {} };
  }
};
