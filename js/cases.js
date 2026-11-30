(function () {
  var tabsEl = document.getElementById("caseTabs");
  var contentEl = document.getElementById("caseContent");
  var data = window.BaziCases || [];
  var currentIndex = 0;

  var GAN = "甲乙丙丁戊己庚辛壬癸";
  var ZHI_WX = { 子: 4, 丑: 2, 寅: 0, 卯: 0, 辰: 2, 巳: 1, 午: 1, 未: 2, 申: 3, 酉: 3, 戌: 2, 亥: 4 };
  var CANG = { 子: "癸", 丑: "己癸辛", 寅: "甲丙戊", 卯: "乙", 辰: "戊乙癸", 巳: "丙戊庚", 午: "丁己",
               未: "己丁乙", 申: "庚壬戊", 酉: "辛", 戌: "戊辛丁", 亥: "壬甲" };
  // 依 (他五行 - 日主五行) 決定關係；同陰陽取前者
  var GOD = [["比", "劫"], ["食", "傷"], ["才", "財"], ["殺", "官"], ["卩", "印"]];
  var WX_NAME = ["木", "火", "土", "金", "水"];

  function wxOf(ch) {
    var i = GAN.indexOf(ch);
    return i >= 0 ? Math.floor(i / 2) : ZHI_WX[ch];
  }

  function godOf(day, s) {
    var a = GAN.indexOf(day), b = GAN.indexOf(s);
    var rel = (Math.floor(b / 2) - Math.floor(a / 2) + 5) % 5;
    return GOD[rel][(a % 2) === (b % 2) ? 0 : 1];
  }

  function cells(arr, cls) {
    return arr.map(function (x) { return "<div class=\"" + cls + "\">" + x + "</div>"; }).join("");
  }

  function bigCells(str) {
    return str.split("").map(function (ch) {
      return "<div class=\"case-big wx" + wxOf(ch) + "\">" + ch + "</div>";
    }).join("");
  }

  function hiddenCell(items) {
    return "<span>" + items.map(function (x) {
      return "<em class=\"wx" + wxOf(x.charAt(0)) + "\">" + x + "</em>";
    }).join("<br>") + "</span>";
  }

  function boardHtml(c) {
    var day = c.stems.charAt(1);
    var h = "<div class=\"case-board\"><div class=\"case-grid case-grid4\">";
    h += cells(c.gods.map(function (g) { return g === "日元" ? "元" + c.sex : g; }), "case-label");
    h += bigCells(c.stems);
    h += bigCells(c.branches);
    h += cells(c.hidden.map(hiddenCell), "case-hidden");
    h += "</div><div class=\"case-start\">---" + c.start + "---</div><div class=\"case-grid case-grid6\">";
    h += cells(c.ages.map(function (a) { return a + "歲"; }), "case-label");
    h += cells(c.lgods, "case-label case-label-sm");
    h += bigCells(c.lstems);
    h += bigCells(c.lbranches);
    h += cells(c.lbranches.split("").map(function (z) {
      return hiddenCell(CANG[z].split("").map(function (s) { return s + godOf(day, s); }));
    }), "case-hidden");
    h += "</div><div class=\"case-wx-legend\">" + WX_NAME.map(function (n, i) {
      return "<b class=\"wx" + i + "\">" + n + "</b>";
    }).join("") + "</div></div>";
    return h;
  }

  function notesHtml(c) {
    return "<dl class=\"case-notes\">" + c.notes.map(function (n) {
      return "<dt>" + n.label + "</dt><dd>" + n.lines.map(function (l) { return "<p>" + l + "</p>"; }).join("") + "</dd>";
    }).join("") + "</dl>";
  }

  if (window.BaziEnableDragScroll) window.BaziEnableDragScroll(tabsEl);

  function renderTabs() {
    tabsEl.innerHTML = "";
    data.forEach(function (c, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ref-tab" + (i === currentIndex ? " active" : "");
      btn.textContent = c.title;
      btn.addEventListener("click", function () {
        currentIndex = i;
        renderTabs();
        renderContent();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderContent() {
    var c = data[currentIndex];
    contentEl.innerHTML = c ? "<div class=\"ref-section\">" + boardHtml(c) + notesHtml(c) + "</div>" : "";
  }

  window.BaziCasesInit = function () {
    renderTabs();
    renderContent();
  };
})();
