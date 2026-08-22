(function () {
  var KEY = "USER_PORTRAIT";
  try {
    var saved = sessionStorage.getItem(KEY);
    if (saved) window.PORTRAIT_SRC = saved;
  } catch (e) {}

  window.savePortrait = function (dataUrl) {
    try { sessionStorage.setItem(KEY, dataUrl); } catch (e) {}
    window.PORTRAIT_SRC = dataUrl;
  };

  window.hasPortrait = function () {
    try { return !!sessionStorage.getItem(KEY); } catch (e) { return !!window.PORTRAIT_SRC; }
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
        var max = 1100;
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
        resolve(c.toDataURL("image/jpeg", 0.84));
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("load"));
      };
      img.src = url;
    });
  };
})();
