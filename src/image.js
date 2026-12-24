export const shrink = (file, max, type) => new Promise((ok, no) => {
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = img.width * s; c.height = img.height * s;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    ok({ d: c.toDataURL(type, 0.8), w: c.width, h: c.height });
  };
  img.onerror = no;
  img.src = url;
});
