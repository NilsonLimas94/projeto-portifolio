import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../src/presentation/utils/dom.js';

test('escapeHtml neutraliza caracteres especiais prevenindo XSS', () => {
  const entradaMaliciosa = `<img src="x" onerror='alert("xss")'> & teste`;
  const esperado = '&lt;img src=&quot;x&quot; onerror=&#39;alert(&quot;xss&quot;)&#39;&gt; &amp; teste';
  assert.equal(escapeHtml(entradaMaliciosa), esperado);
});
