import DOMTokenList from './index.js';

const list = new DOMTokenList('foo bar baz');
console.log(list, 'list');
console.log(list.toString(), 'toString');
console.log(list.value, 'value');
console.log(list.contains('bar'), 'contains');
console.log(list.entries(), 'entries');
list.forEach(console.log);
console.assert(list.item(1) === 'bar', 'item');
console.assert(list.item(9) === null, 'item');
console.log(list.keys(), 'keys');
console.log(list.remove('bar'), 'remove');
console.assert(list.replace('baz', 'qux'), 'replace');
console.assert(!list.replace('baz', 'qux'), 'replace');
console.assert(!list.supports('foo'), 'supports');
console.assert(list.supporting(token => token === 'any').supports('any'), 'supports');

console.assert(list.value === 'foo qux', 'value');
console.assert(!list.toggle('qux'), 'toggle');
console.assert(list.value === 'foo', 'value');
console.assert(list.toggle('qux'), 'toggle');
console.assert(list.value === 'foo qux', 'value');
console.assert(!list.toggle('qux', false), 'toggle');
console.assert(list.value === 'foo', 'value');
console.assert(list.toggle('qux', true), 'toggle');
console.assert(list.value === 'foo qux', 'value');
console.assert(list.toggle('qux', true), 'toggle');
console.assert(list.value === 'foo qux', 'value');

