import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const tokens = JSON.parse(await readFile(new URL('../packages/tokens/tokens.json', import.meta.url)));
function luminance(hex) { const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4); return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]; }
function contrast(a,b) { const [x,y]=[luminance(a),luminance(b)].sort((a,b)=>b-a); return (x+.05)/(y+.05); }
test('tekst i przycisk spełniają kontrast 4.5:1',()=> { assert.ok(contrast(tokens['semantic-text-primary'],tokens['semantic-background-page'])>=4.5); assert.ok(contrast(tokens['component-button-foreground'],tokens['component-button-background'])>=4.5); });
test('wynik nie zawiera nierozwiązanych odwołań',()=> { for (const v of Object.values(tokens)) assert.doesNotMatch(v, /[{}]/); });
