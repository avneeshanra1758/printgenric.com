(function () {
  // Free Tawk.to chat integration
  // 1) Create account at https://www.tawk.to/
  // 2) Replace the values below with your Property ID and Widget ID
  // 3) Keep this same file included on all pages
  var TAWK_PROPERTY_ID = "YOUR_PROPERTY_ID";
  var TAWK_WIDGET_ID = "YOUR_WIDGET_ID";

  if (
    !TAWK_PROPERTY_ID ||
    !TAWK_WIDGET_ID ||
    TAWK_PROPERTY_ID === "YOUR_PROPERTY_ID" ||
    TAWK_WIDGET_ID === "YOUR_WIDGET_ID"
  ) {
    console.warn(
      "Live chat not initialized. Set TAWK_PROPERTY_ID and TAWK_WIDGET_ID in /js/free-live-chat.js"
    );
    return;
  }

  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();

  var script = document.createElement("script");
  script.async = true;
  script.src =
    "https://embed.tawk.to/" + TAWK_PROPERTY_ID + "/" + TAWK_WIDGET_ID;
  script.charset = "UTF-8";
  script.setAttribute("crossorigin", "*");

  var firstScript = document.getElementsByTagName("script")[0];
  if (firstScript && firstScript.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }
})();
