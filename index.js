// @ts-check

class DOMTokenList extends Array {

  static get [Symbol.species]() {
    return Array;
  }

  /** @type {((token: string) => boolean) | undefined} */
  #supports;

  /**
   * @param {string} values
   */
  constructor(values = '') {
    super(0);
    if (values) this.add(...values.split(/\s+/));
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.add} */
  add(...values) {
    let i = values.length;
    while (i--) {
      const value = values[i].trim();
      if (!value || super.includes(value))
        values.splice(i, 1);
    }
    super.push(...values);
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.contains} */
  contains(value) {
    return super.includes(value);
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.item} */
  item(index) {
    return super.at(index) ?? null;
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.remove} */
  remove(...values) {
    let length = values.length;
    while (length--) {
      const value = values[length].trim();
      if (value) {
        const i = super.indexOf(value);
        if (-1 < i) super.splice(i, 1);
      }
    }
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.replace} */
  replace(oldToken, newToken) {
    const i = super.indexOf(oldToken);
    const found = -1 < i;
    if (found) this[i] = newToken;
    return found;
  }

  /**
   * Custom method to add support for custom tokens
   * @param {(token: string) => boolean} supports
   * @returns
   */
  supporting(supports) {
    this.#supports = supports;
    return this;
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.supports} */
  supports(token) {
    return this.#supports?.(token) ?? false;
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.toggle} */
  toggle(token, force = void 0) {
    const i = super.indexOf(token);
    const notFound = i < 0;
    if (force === void 0) {
      // @ts-ignore
      if ((force = notFound)) super.push(token);
      else super.splice(i, 1);
    }
    else if (force && notFound) super.push(token);
    else if (!force && !notFound) super.splice(i, 1);
    return !!force;
  }

  /** @type {typeof globalThis.DOMTokenList.prototype.toString} */
  toString() {
    return this.value;
  }

  /** @type {string} */
  get value() {
    return super.join(' ');
  }
};

export default /** @type {typeof DOMTokenList & { new (values?: string): DOMTokenList } & { supporting: (supports: (token: string) => boolean) => DOMTokenList }} */ (DOMTokenList);
