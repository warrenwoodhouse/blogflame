/* Tiny Markdown renderer for the Blogflame editor preview.
   Supports headings, bold, italic, links, images, lists, quotes, code. */
window.BlogflameMarkdown = (function () {
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function inline(s) {
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" style="max-width:100%">');
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    return s;
  }
  function render(md) {
    var lines = String(md || "").split(/\r?\n/);
    var out = [];
    var inList = false;
    var inCode = false;
    var code = [];
    function closeList() { if (inList) { out.push("</ul>"); inList = false; } }
    lines.forEach(function (line) {
      if (/^```/.test(line)) {
        if (inCode) { out.push("<pre>" + esc(code.join("\n")) + "</pre>"); code = []; inCode = false; }
        else { closeList(); inCode = true; }
        return;
      }
      if (inCode) { code.push(line); return; }
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) { closeList(); out.push("<h" + h[1].length + ">" + inline(h[2]) + "</h" + h[1].length + ">"); return; }
      if (/^>\s?/.test(line)) { closeList(); out.push("<blockquote>" + inline(line.replace(/^>\s?/, "")) + "</blockquote>"); return; }
      if (/^[-*]\s+/.test(line)) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push("<li>" + inline(line.replace(/^[-*]\s+/, "")) + "</li>");
        return;
      }
      closeList();
      if (!line.trim()) return;
      out.push("<p>" + inline(line) + "</p>");
    });
    closeList();
    if (inCode) out.push("<pre>" + esc(code.join("\n")) + "</pre>");
    return out.join("\n");
  }
  return { render: render, escape: esc };
})();
