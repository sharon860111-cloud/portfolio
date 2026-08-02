/**
 * 貨號查詢 - Google Apps Script 網頁應用程式
 * 資料來源：試算表「連結查詢表」分頁（欄位標題：貨號 / LINK）
 */

var SHEET_ID = '16k3AEa0KJV2UpEdIvSVyucGyzkdxY79SJA86XCGxz5o';
var SHEET_NAME = '連結查詢表';
var CODE_HEADER = '貨號';
var LINK_HEADER = 'LINK';

function doGet(e) {
  var code = (e && e.parameter && e.parameter.code) ? String(e.parameter.code).trim() : '';

  if (code) {
    var link = lookupLink(code);
    if (link) {
      return redirectPage(link);
    }
    return renderPage(code, '查無「' + code.toUpperCase() + '」這個貨號，請確認代碼是否正確，或私訊我們協助查詢');
  }

  return renderPage('', '');
}

/** 讀取試算表，回傳對應連結（找不到回傳 null） */
function lookupLink(code) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) return null;

  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return null;

  var headers = values[0];
  var codeIdx = -1, linkIdx = -1;
  for (var i = 0; i < headers.length; i++) {
    var h = String(headers[i]).trim();
    if (h === CODE_HEADER) codeIdx = i;
    if (h === LINK_HEADER) linkIdx = i;
  }
  if (codeIdx === -1 || linkIdx === -1) return null;

  var target = normalize(code);
  for (var r = 1; r < values.length; r++) {
    var rowCode = normalize(values[r][codeIdx]);
    if (!rowCode) continue;
    if (rowCode === target) {
      var link = String(values[r][linkIdx]).trim();
      return link ? link : null;
    }
  }
  return null;
}

function normalize(s) {
  return String(s === null || s === undefined ? '' : s).trim().toUpperCase().replace(/\s+/g, '');
}

/** 跳轉頁 */
function redirectPage(link) {
  var safe = link.replace(/"/g, '&quot;');
  var html =
    '<!doctype html><html lang="zh-Hant"><head><meta charset="UTF-8">' +
    '<title>前往賣場中…</title>' +
    '<style>' + baseCss() + '</style>' +
    '</head><body><div class="card">' +
    '<div class="hole"></div>' +
    '<header><h1>找到了</h1><p class="sub">正在帶你前往賣場…</p></header>' +
    '<a class="cta" href="' + safe + '" target="_top">直接前往賣場 →</a>' +
    '<footer><a class="back" href="?" target="_top">查詢其他貨號</a></footer>' +
    '</div>' +
    '<script>setTimeout(function(){ top.location.href = "' + safe + '"; }, 300);<\/script>' +
    '</body></html>';

  return HtmlService.createHtmlOutput(html)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** 查詢主頁 */
function renderPage(prefill, errorMsg) {
  var val = String(prefill || '').replace(/"/g, '&quot;');
  var msg = errorMsg
    ? '<div class="msg error">' + errorMsg + '</div>'
    : '<div class="msg hint">輸入貨號後按查詢</div>';

  var html =
    '<!doctype html><html lang="zh-Hant"><head><meta charset="UTF-8">' +
    '<title>貨號查詢｜找賣場連結</title>' +
    '<style>' + baseCss() + '</style>' +
    '</head><body><div class="card">' +
    '<div class="hole"></div>' +
    '<header><h1>貨號查詢</h1><p class="sub">輸入貨號，馬上帶你到賣場</p></header>' +
    '<hr class="stitch">' +
    '<label for="code">貨號</label>' +
    '<div class="input-row">' +
    '<input type="text" id="code" value="' + val + '" placeholder="例如 A001" autocomplete="off" autocapitalize="characters" enterkeyhint="search">' +
    '<button id="go" type="button">查詢</button>' +
    '</div>' +
    msg +
    '<footer>連結即時同步</footer>' +
    '</div>' +
    '<script>' +
    'var input=document.getElementById("code");' +
    'var btn=document.getElementById("go");' +
    'function go(){var v=input.value.trim();if(!v){input.focus();return;}' +
    'var base=window.location.href.split("?")[0];' +
    'top.location.href=base+"?code="+encodeURIComponent(v);}' +
    'btn.addEventListener("click",go);' +
    'input.addEventListener("keydown",function(ev){if(ev.key==="Enter")go();});' +
    '<\/script>' +
    '</body></html>';

  return HtmlService.createHtmlOutput(html)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function baseCss() {
  return [
    ':root{--bg:#24312B;--bg-deep:#182019;--card:#F3ECDA;--card-edge:#DED0AB;--ink:#2A2118;--ink-soft:#6B5F4E;--accent-deep:#8C6530;--error:#A6483B;}',
    '*{box-sizing:border-box;}',
    'body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px 20px;',
    'background:radial-gradient(circle at 50% -10%,var(--bg) 0%,var(--bg-deep) 100%);',
    'font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif;color:var(--ink);}',
    '.card{position:relative;width:100%;max-width:400px;background:var(--card);border-radius:24px;',
    'padding:44px 32px 32px;box-shadow:0 24px 60px rgba(0,0,0,.35);}',
    '.hole{position:absolute;top:-11px;left:50%;transform:translateX(-50%);width:22px;height:22px;',
    'border-radius:50%;background:var(--bg-deep);}',
    'header{text-align:center;margin-bottom:22px;}',
    'h1{font-weight:900;font-size:26px;letter-spacing:.06em;margin:0 0 6px;}',
    '.sub{font-size:13px;color:var(--ink-soft);margin:0;}',
    '.stitch{border:none;border-top:2px dashed var(--card-edge);margin:22px 0;}',
    'label{display:block;font-size:11px;letter-spacing:.18em;color:var(--ink-soft);margin-bottom:8px;}',
    '.input-row{display:flex;gap:10px;}',
    'input[type=text]{flex:1;min-width:0;font-family:ui-monospace,Menlo,monospace;font-size:18px;letter-spacing:.06em;',
    'text-transform:uppercase;padding:14px;border:2px solid var(--card-edge);border-radius:12px;background:#fff;color:var(--ink);outline:none;}',
    'input[type=text]:focus{border-color:var(--accent-deep);}',
    'button{font-family:inherit;font-weight:700;font-size:15px;padding:0 22px;border:none;border-radius:12px;',
    'background:var(--accent-deep);color:#F3ECDA;cursor:pointer;}',
    '.msg{margin-top:16px;font-size:13.5px;line-height:1.6;min-height:20px;}',
    '.msg.hint{color:var(--ink-soft);}',
    '.msg.error{color:var(--error);}',
    '.cta{display:block;margin-top:14px;text-align:center;padding:14px;border-radius:12px;',
    'background:var(--ink);color:var(--card);font-weight:700;text-decoration:none;}',
    'footer{margin-top:26px;text-align:center;font-size:11px;color:var(--card-edge);}',
    '.back{color:var(--ink-soft);font-size:12px;text-decoration:underline;}'
  ].join('');
}
