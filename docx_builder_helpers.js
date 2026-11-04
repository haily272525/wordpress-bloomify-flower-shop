const fs = require('fs');

function escapeXml(unsafe) {
    if (unsafe === undefined || unsafe === null) return '';
    return String(unsafe)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function p(text, opts = {}) {
    const align = opts.align || 'both'; // both = justified
    const size = opts.size || 26; // 13pt
    const color = opts.color || '1E293B';
    const bold = opts.bold ? '<w:b/>' : '';
    const italic = opts.italic ? '<w:i/>' : '';
    const underline = opts.underline ? '<w:u w:val="single"/>' : '';
    const before = opts.before !== undefined ? opts.before : 60;
    const after = opts.after !== undefined ? opts.after : 60;
    const line = opts.line || 360; // 1.5 line spacing (360 twips)
    const firstLine = opts.firstLine !== undefined ? opts.firstLine : (opts.noIndent ? 0 : 720); // 1.25 cm
    const indTag = firstLine > 0 ? `<w:ind w:firstLine="${firstLine}"/>` : (opts.leftIndent ? `<w:ind w:left="${opts.leftIndent}"/>` : '');

    return `
    <w:p>
      <w:pPr>
        <w:jc w:val="${align}"/>
        <w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>
        ${indTag}
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          ${bold}
          ${italic}
          ${underline}
          <w:color w:val="${color}"/>
          <w:sz w:val="${size}"/>
          <w:szCs w:val="${size}"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(text)}</w:t>
      </w:r>
    </w:p>`;
}

function h1(title) {
    return `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Heading1"/>
        <w:pageBreakBefore/>
        <w:jc w:val="left"/>
        <w:spacing w:before="360" w:after="180" w:line="360" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:b/>
          <w:color w:val="881337"/>
          <w:sz w:val="34"/>
          <w:szCs w:val="34"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(title)}</w:t>
      </w:r>
    </w:p>`;
}

function h2(title) {
    return `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Heading2"/>
        <w:jc w:val="left"/>
        <w:spacing w:before="240" w:after="120" w:line="360" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:b/>
          <w:color w:val="BE185D"/>
          <w:sz w:val="30"/>
          <w:szCs w:val="30"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(title)}</w:t>
      </w:r>
    </w:p>`;
}

function h3(title) {
    return `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Heading3"/>
        <w:jc w:val="left"/>
        <w:spacing w:before="180" w:after="80" w:line="360" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:b/>
          <w:color w:val="1E293B"/>
          <w:sz w:val="26"/>
          <w:szCs w:val="26"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(title)}</w:t>
      </w:r>
    </w:p>`;
}

function h4(title) {
    return `
    <w:p>
      <w:pPr>
        <w:jc w:val="left"/>
        <w:spacing w:before="120" w:after="60" w:line="360" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:b/>
          <w:i/>
          <w:color w:val="334155"/>
          <w:sz w:val="24"/>
          <w:szCs w:val="24"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(title)}</w:t>
      </w:r>
    </w:p>`;
}

function bullet(text, level = 0) {
    const leftIndent = 720 + (level * 360);
    return `
    <w:p>
      <w:pPr>
        <w:jc w:val="both"/>
        <w:spacing w:before="40" w:after="40" w:line="320" w:lineRule="auto"/>
        <w:ind w:left="${leftIndent}" w:hanging="360"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:color w:val="BE185D"/>
          <w:sz w:val="24"/>
        </w:rPr>
        <w:t xml:space="preserve">• </w:t>
      </w:r>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:color w:val="1E293B"/>
          <w:sz w:val="26"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(text)}</w:t>
      </w:r>
    </w:p>`;
}

function callout(title, text) {
    return `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="9200" w:type="dxa"/>
        <w:jc w:val="center"/>
        <w:tblBorders>
          <w:top w:val="none"/>
          <w:left w:val="single" w:sz="24" w:space="0" w:color="E11D48"/>
          <w:bottom w:val="none"/>
          <w:right w:val="none"/>
        </w:tblBorders>
        <w:tblCellMar>
          <w:top w:w="140" w:type="dxa"/>
          <w:left w:w="200" w:type="dxa"/>
          <w:bottom w:w="140" w:type="dxa"/>
          <w:right w:w="200" w:type="dxa"/>
        </w:tblCellMar>
      </w:tblPr>
      <w:tr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="9200" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="FFF1F2"/>
          </w:tcPr>
          <w:p>
            <w:pPr>
              <w:spacing w:before="60" w:after="40"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
                <w:b/>
                <w:color w:val="9F1239"/>
                <w:sz w:val="26"/>
              </w:rPr>
              <w:t xml:space="preserve">💡 ${escapeXml(title)}</w:t>
            </w:r>
          </w:p>
          <w:p>
            <w:pPr>
              <w:spacing w:before="40" w:after="60"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
                <w:color w:val="334155"/>
                <w:sz w:val="24"/>
              </w:rPr>
              <w:t xml:space="preserve">${escapeXml(text)}</w:t>
            </w:r>
          </w:p>
        </w:tc>
      </w:tr>
    </w:tbl>
    <w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr></w:p>`;
}

function table(headers, rows, widths = null, alignOptions = null) {
    const totalW = 9200;
    const numCols = headers.length;
    const colW = widths || Array(numCols).fill(Math.floor(totalW / numCols));

    let xml = `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="${totalW}" w:type="dxa"/>
        <w:jc w:val="center"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        </w:tblBorders>
        <w:tblCellMar>
          <w:top w:w="120" w:type="dxa"/>
          <w:left w:w="140" w:type="dxa"/>
          <w:bottom w:w="120" w:type="dxa"/>
          <w:right w:w="140" w:type="dxa"/>
        </w:tblCellMar>
      </w:tblPr>`;

    // Header Row
    xml += `
      <w:tr>
        <w:trPr>
          <w:tblHeader/>
          <w:cantSplit/>
        </w:trPr>`;
    headers.forEach((h, i) => {
        const w = colW[i] || Math.floor(totalW / numCols);
        xml += `
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${w}" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="881337"/>
            <w:vAlign w:val="center"/>
          </w:tcPr>
          <w:p>
            <w:pPr>
              <w:jc w:val="center"/>
              <w:spacing w:before="80" w:after="80"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
                <w:b/>
                <w:color w:val="FFFFFF"/>
                <w:sz w:val="24"/>
              </w:rPr>
              <w:t xml:space="preserve">${escapeXml(h)}</w:t>
            </w:r>
          </w:p>
        </w:tc>`;
    });
    xml += `</w:tr>`;

    // Data Rows
    rows.forEach((row, rIdx) => {
        const bg = (rIdx % 2 === 1) ? 'F8FAFC' : 'FFFFFF';
        xml += `
      <w:tr>
        <w:trPr>
          <w:cantSplit/>
        </w:trPr>`;
        row.forEach((cell, cIdx) => {
            const w = colW[cIdx] || Math.floor(totalW / numCols);
            const align = (alignOptions && alignOptions[cIdx]) || (cIdx === 0 ? 'center' : 'left');
            xml += `
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${w}" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>
            <w:vAlign w:val="center"/>
          </w:tcPr>
          <w:p>
            <w:pPr>
              <w:jc w:val="${align}"/>
              <w:spacing w:before="60" w:after="60"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
                <w:color w:val="1E293B"/>
                <w:sz w:val="22"/>
              </w:rPr>
              <w:t xml:space="preserve">${escapeXml(cell)}</w:t>
            </w:r>
          </w:p>
        </w:tc>`;
        });
        xml += `</w:tr>`;
    });

    xml += `</w:tbl><w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr></w:p>`;
    return xml;
}

function pageBreak() {
    return `
    <w:p>
      <w:r>
        <w:br w:type="page"/>
      </w:r>
    </w:p>`;
}

module.exports = {
    escapeXml,
    p,
    h1,
    h2,
    h3,
    h4,
    bullet,
    callout,
    table,
    pageBreak
};

