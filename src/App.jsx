import { useState } from "react";
import { INFO, FEEDBACK, CHECKS, OPTIONS, PHOTO_GROUPS, blank } from "./fields";
import { shrink } from "./image";
import { buildPdf } from "./pdf";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

const DEFAULT_LOGO = import.meta.env.BASE_URL + "logo.png";
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage is optional */ } };
const noPhotos = () => PHOTO_GROUPS.map(() => []);

export default function App() {
  const [f, setF] = useState(blank);
  const [company, setCompany] = useState(read("company") || "Supreme Renewables");
  const [logo, setLogo] = useState(read("logo") ?? DEFAULT_LOGO);
  const [photos, setPhotos] = useState(noPhotos);
  const [msg, say] = useState("");
  const [round, setRound] = useState(0);

  const set = (k) => (e) => { const v = e.target.value; setF((p) => ({ ...p, [k]: v })); };
  const field = ([k, label, type]) => <label key={k}>{label}<input type={type || "text"} value={f[k]} onChange={set(k)} /></label>;
  const changeLogo = (v) => { setLogo(v); write("logo", v); };

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try { changeLogo((await shrink(file, 600, "image/png")).d); }
    catch { say("That logo could not be read. Use a PNG or JPG."); }
  };
  const addPhotos = async (i, files) => {
    try {
      const list = await Promise.all([...files].map((x) => shrink(x, 1200, "image/jpeg")));
      setPhotos((p) => p.map((old, n) => (n === i ? list : old)));
    } catch { say("A photo could not be read. Use JPG or PNG."); }
  };
  const reset = () => { setF(blank()); setPhotos(noPhotos()); setRound((r) => r + 1); say(""); };
  const download = async () => {
    try {
      let image = logo;
      if (logo === DEFAULT_LOGO) image = (await shrink(await (await fetch(logo)).blob(), 600, "image/png")).d;
      buildPdf({ f, company, logo: image, photos }).save((f.no || "service-report").replace(/[^\w-]+/g, "-") + ".pdf");
      say("PDF downloaded. Saving the record…");
      addDoc(collection(db, "serviceReports"), { ...f, company, savedAt: serverTimestamp() })
        .then(() => say("PDF downloaded and record saved."))
        .catch((e) => say("PDF downloaded, but the record was not saved: " + e.message));
    } catch (e) { say("The PDF was not created: " + e.message); }
  };

  return (
    <main>
      <h1>Service report generator</h1>
      <section><h2>Company and logo</h2>
        <div className="g">
          <label>Company name<input value={company} onChange={(e) => { setCompany(e.target.value); write("company", e.target.value); }} /></label>
          <label>Attach a different logo<input type="file" accept="image/*" onChange={upload} /></label>
        </div>
        {logo && <p><img src={logo} alt="Current logo" /></p>}
        <button className="s" onClick={() => changeLogo(DEFAULT_LOGO)}>Use Solaristic logo</button>{" "}
        <button className="s" onClick={() => changeLogo("")}>No logo</button>
      </section>
      <section><h2>Customer and system</h2><div className="g">{INFO.map(field)}</div></section>
      <section><h2>Inspection checklist</h2>
        {CHECKS.map((c, i) => (
          <label className="row" key={c}>{c}
            <select value={f["c" + i]} onChange={set("c" + i)}>{OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
        ))}
      </section>
      <section><h2>Findings and feedback</h2>
        <label>Issues identified<textarea value={f.issues} onChange={set("issues")} /></label>
        <label>Recommendations<textarea value={f.recs} onChange={set("recs")} /></label>
        <div className="g">{FEEDBACK.map(field)}</div>
      </section>
      <section key={round}><h2>Photos</h2>
        {PHOTO_GROUPS.map((g, i) => (
          <div key={g}>
            <label>{g}<input type="file" accept="image/*" multiple onChange={(e) => addPhotos(i, e.target.files)} /></label>
            <p>{photos[i].map((p, n) => <img key={n} src={p.d} alt={`${g} ${n + 1}`} />)}</p>
          </div>
        ))}
      </section>
      <button onClick={download}>Download PDF</button>{" "}
      <button className="s" onClick={() => confirm("Clear the form?") && reset()}>Clear for next report</button>
      <p role="status">{msg}</p>
    </main>
  );
}
