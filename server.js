const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DB = path.join(__dirname, "links.json");

app.use(express.json());

let links = [];
try {
  if (fs.existsSync(DB)) {
    links = JSON.parse(fs.readFileSync(DB, "utf8"));
  }
} catch {
  links = [];
}

function saveLinks() {
  fs.writeFileSync(DB, JSON.stringify(links, null, 2));
}

function makeCode() {
  return Math.random().toString(36).substring(2, 8);
}

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
<head>
<title>Smart URL Shortener</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{font-family:Arial;background:#101827;color:white;
display:flex;justify-content:center;padding:35px 15px}
main{width:650px;max-width:100%}
h1{color:#60a5fa;text-align:center}
.card{background:#1e293b;padding:22px;border-radius:14px;margin:18px 0}
input{box-sizing:border-box;width:100%;padding:14px;
border-radius:8px;border:0;margin:10px 0}
button{background:#2563eb;color:white;border:0;padding:12px;
border-radius:8px;cursor:pointer;margin:5px}
.item{background:#334155;padding:12px;margin:10px 0;border-radius:8px;
overflow-wrap:anywhere}
small{color:#cbd5e1}
</style>
</head>
<body>
<main>
<h1>Smart URL Shortener</h1>
<div class="card">
<h2>Shorten your URL</h2>
<input id="url" type="url" placeholder="Paste your long URL here">
<button onclick="shorten()">Generate Short Link</button>
<div id="result"></div>
</div>
<div class="card">
<h2>Link History & Analytics</h2>
<button onclick="loadLinks()">Refresh History</button>
<div id="history"></div>
</div>
</main>
<script>
async function shorten(){
 const url=document.getElementById("url").value.trim();
 const result=document.getElementById("result");
 if(!url){result.textContent="Enter a URL first.";return;}
 result.textContent="Creating...";
 try{
  const r=await fetch("/api/links",{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({url})
  });
  const data=await r.json();
  if(!r.ok)throw new Error(data.message);
  result.innerHTML="<p>Your short link:</p><a id='short' href='"+data.shortUrl+"' target='_blank'>"+data.shortUrl+"</a><br><button onclick='copyLink()'>Copy Link</button>";
  loadLinks();
 }catch(e){result.textContent=e.message;}
}
async function copyLink(){
 const link=document.getElementById("short").textContent;
 await navigator.clipboard.writeText(link);
 alert("Link copied!");
}
async function loadLinks(){
 const box=document.getElementById("history");
 const r=await fetch("/api/links");
 const data=await r.json();
 box.innerHTML="";
 data.forEach(item=>{
  const div=document.createElement("div");
  div.className="item";
  const original=document.createElement("div");
  original.textContent=item.originalUrl;
  const short=document.createElement("a");
  short.href=item.shortUrl;
  short.textContent=item.shortUrl;
  short.target="_blank";
  const stats=document.createElement("small");
  stats.textContent="Clicks: "+item.clicks+" | Created: "+new Date(item.createdAt).toLocaleString();
  div.append(original,document.createElement("br"),short,document.createElement("br"),stats);
  box.appendChild(div);
 });
}
loadLinks();
</script>
</body>
</html>`);
});

app.post("/api/links", (req, res) => {
  let { url } = req.body || {};

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw Error();
    url = parsed.href;
  } catch {
    return res.status(400).json({ message: "Enter a valid HTTP or HTTPS URL." });
  }

  let code;
  do {
    code = makeCode();
  } while (links.some(item => item.code === code));

  const link = {
    code,
    originalUrl: url,
    shortUrl: `http://localhost:${PORT}/${code}`,
    clicks: 0,
    createdAt: new Date().toISOString()
  };

  links.unshift(link);
  saveLinks();

  res.status(201).json({
    message: "Short URL created successfully",
    ...link
  });
});

app.get("/api/links", (req, res) => {
  res.json(links);
});

app.get("/:code", (req, res) => {
  const link = links.find(item => item.code === req.params.code);

  if (!link) {
    return res.status(404).send("Short URL not found");
  }

  link.clicks++;
  saveLinks();
  res.redirect(link.originalUrl);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});