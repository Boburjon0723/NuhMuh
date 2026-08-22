(function () {
  var KEY = "USER_PORTRAIT";

  function readStored() {
    try {
      return localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || "";
    } catch (e) {
      return "";
    }
  }

  function applyStored() {
    var saved = readStored();
    if (saved) window.PORTRAIT_SRC = saved;
    return saved;
  }

  applyStored();

  window.getPortrait = function () {
    return readStored() || window.PORTRAIT_SRC || "";
  };

  window.savePortrait = function (dataUrl) {
    window.PORTRAIT_SRC = dataUrl;
    try { localStorage.setItem(KEY, dataUrl); } catch (e1) {
      try { sessionStorage.setItem(KEY, dataUrl); } catch (e2) {}
    }
  };

  window.hasPortrait = function () {
    return !!readStored();
  };

  window.compressPortraitFile = function (file) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf("image/") !== 0) {
        reject(new Error("image"));
        return;
      }
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 900;
        var w = img.naturalWidth;
        var h = img.naturalHeight;
        var s = Math.min(1, max / Math.max(w, h));
        w = Math.max(1, Math.round(w * s));
        h = Math.max(1, Math.round(h * s));
        var c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        var out = c.toDataURL("image/jpeg", 0.72);
        resolve(out);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("load"));
      };
      img.src = url;
    });
  };

  window.addEventListener("DOMContentLoaded", applyStored);
})();
